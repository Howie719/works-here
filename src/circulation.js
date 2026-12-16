// wh1 is a frozen catalogue. Only rule IDs and the game's own commands travel.
// No code from the address or an imported file is executed.
const catalog=['intake','route','check']
const defaultStore='works-here:trilogy:1'
let selectedArchive=null
let incoming=null,branch=null,exportNight=0,sourceKey='',copyText=''
function packRules(r){return catalog.map(k=>Object.keys(rules[k]).indexOf(r[k])).join('')}
function unpackRules(code){
 if(typeof code!=='string'||!/^[012][01][012]$/.test(code))throw Error('Unknown rule set.')
 return Object.fromEntries(catalog.map((k,i)=>[k,Object.keys(rules[k])[Number(code[i])]]))
}
function packCommands(cc){return cc.map(([op,arg])=>op==='publish'?[op,packRules(arg)]:arg===undefined?[op]:[op,arg])}
function readLog(raw){
 if(!Array.isArray(raw)||raw.length>90)throw Error('Invalid ledger.')
 const commands=raw.map(c=>{
  if(!Array.isArray(c)||c.length>2||c.length===0||typeof c[0]!=='string')throw Error('Unknown entry.')
  const [op,arg]=c
  if(op==='publish')return [op,unpackRules(arg)]
  if(c.length===2&&!['string','number'].includes(typeof arg))throw Error('Unknown entry.')
  return c
 })
 return Ledger.restore(commands)
}
function makeCode(obj){
 const bytes=new TextEncoder().encode(JSON.stringify(obj))
 return (obj[1].some(row=>/^[FC]/.test(row[1]))?'wh2.':'wh1.')+btoa(Array.from(bytes,b=>String.fromCharCode(b)).join('')).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
}
function parseCopy(input){
 const key=input.trim().split('#').at(-1)
 if(!/^wh[12]\.[A-Za-z0-9_-]{1,16384}$/.test(key))throw Error('Use a Works Here code starting with wh1 or wh2.')
 const bytes=Uint8Array.from(atob(key.slice(4).replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))
 const a=JSON.parse(new TextDecoder().decode(bytes))
 if(!Array.isArray(a)||!['page','shift'].includes(a[0])||a.length!==3)throw Error('Unknown format.')
 const [kind,chain,log]=a
 if(!Array.isArray(chain)||chain.length<1||chain.length>100)throw Error('Invalid history.')
 for(const v of chain){
  if(!Array.isArray(v)||v.length!==3||![1,2,3].includes(v[0])||typeof v[2]!=='string'||v[2].length>28)throw Error('Invalid page.')
  if(typeof v[1]!=='string')throw Error('Bad edition.')
  if(!/^[FC][0-3]$/.test(v[1]))unpackRules(v[1])
 }
 const [night,id]=chain.at(-1)
 if(/^[FC]/.test(id)){
  const {chapter,selected}=decodeLater(id)
  const snapshot=kind==='shift'?readLog(log.first):standardBook()
  const more=kind==='shift'?Passage.restore(snapshot,log.after):sample(snapshot,chapter)
  if(more.chapter!==chapter||(kind==='shift'&&!samePlan(more.selected,selected)))throw Error('Wrong edition.')
  return {kind,chain,night,chapter,selection:selected,snapshot,more,key}
 }
 const r=unpackRules(id)
 const snapshot=kind==='shift'?readLog(log):Ledger.restore([['publish',sets.market],['print'],['check'],['handover','protect'],['read']])
 if(kind==='shift'&&!equal(snapshot.live,r)&&!(snapshot.night===2&&!snapshot.published&&snapshot.taught==='none'&&equal(r,sets.market)))throw Error('The ledger and rules do not match.')
 return {kind,chain,night,r,snapshot,key}
}
function describeVersion(v){
 const [n,id,by]=v
 if(/^[FC]/.test(id)){
  const q=decodeLater(id)
  return '<li><b>'+escapeText(by||'Unsigned')+'</b> · '+Passage.edition(q.chapter,q.selected)+'<p>'+titles[q.chapter]+' · '+descriptionOf(q)+'</p></li>'
 }
 const r=unpackRules(id)
 return '<li><b>'+escapeText(by||'Unsigned')+'</b> · '+nameOf(r,n)+' / '+id+'<p>'+catalog.map(k=>ruleInfo(r,k)[0]).join(' · ')+'</p></li>'
}
function family(chain){
 return '<ol class="family">'+chain.map(describeVersion).join('')+'</ol>'
}
function share(n,archive=null){
 selectedArchive=archive
 if((passage&&!n)||archive)return laterShare()
 exportNight=Number(n)||0
 const v=s.versions.find(a=>a.night===exportNight)
 const r=v?.live||s.live
 const name=v?.edition||s.edition
 dialog('share','Copies & handover',
  '<p>Each copy gets a separate ledger. Nothing is posted online. The last rule and every earlier signature travel with the copy.</p>'+
  (branch?'<div class="revision">'+label('Received from')+family(branch.chain)+btn('home','Return to my own desk','secondary','back')+'</div>':'')+
  '<div class="sourceBlock">'+label(name+' / '+packRules(r))+'<h3>'+title(r)+'</h3><p>'+catalog.map(k=>ruleInfo(r,k)[0]).join(' · ')+'</p></div>'+
  '<label for="author">Sign this copy <small>Optional · visible to recipients</small></label><input type="text" maxlength="28" id="author" placeholder="Stall name or initials">'+
  '<div class="menuList">'+btn('make-page','Copy rules only','menuBtn','copy')+
  '<p>Test this page on the same two orders in night 02. No personal save travels.</p>'+
  (!v?btn('make-shift','Pass this shift on','menuBtn','share')+'<p>Include the action history through night 0'+s.night+' at '+clock(s.time)+'. The next person continues on their own copy.</p>':'')+
  btn('paste','Open a copy','menuBtn','more')+'</div>', 'Local exchange  /  Build '+build)
}
function createCopy(kind){
 if(passage&&!exportNight||selectedArchive){
  const v=selectedArchive||passage
  const chain=[...(branch?.chain||[]),[v.round,laterCode(v),$('#author').value.trim()]]
  return showCopy(kind,chain,kind==='shift'?{first:packCommands(s.commands),after:passage.commands}:[])
 }
 const picked=s.versions.find(a=>a.night===exportNight)
 const r=picked?.live||s.live
 const chain=[...(branch?.chain||[]),[picked?.night||s.night,packRules(r),$('#author').value.trim()]]
 return showCopy(kind,chain,kind==='shift'?packCommands(s.commands):[])
}
function showCopy(kind,chain,records){
 const code=makeCode([kind,chain,records])
 let data
 try{data=parseCopy(code)}catch{return importError()}
 sourceKey=code
 copyText=location.protocol.startsWith('http')?location.href.split('#')[0].split('?')[0]+'#'+code:code
 dialog('made',kind==='page'?'Rule copy ready':'Handover ready',
  family([chain.at(-1)])+
  '<p>'+ copySummary(data)+' Changes stay in separate games.</p>'+
  '<label class="copyField">Link or import code<textarea id="copyCode" rows="3" readonly spellcheck="false">'+escapeText(copyText)+'</textarea></label>'+
  '<p class="help">This address only works where the same game is available. For another device, save the playable HTML or paste the code in Copies &amp; handover.</p>'+
  row(action('clip','Copy to clipboard')+btn('download','Save playable HTML','secondary','share'))+
  '<p role="status" id="copyStatus"></p>'+row(btn('previewCopy','Inspect this copy','quiet','more')+btn('share','Back','quiet','back')),
  'Offline copy  /  No live sync')
}
function downloadCopy(){
 const page=document.documentElement.cloneNode(true)
 page.querySelector('head meta[name=wh-copy]')?.remove()
 const meta=document.createElement('meta')
 meta.name='wh-copy'
 meta.content=sourceKey
 page.querySelector('head').append(meta)
 for(const selector of ['#main','#dialog','#notice','#mark','#menu','#ledger','#audio'])page.querySelector(selector).innerHTML=''
 page.querySelector('dialog').removeAttribute('open')
 const src='<!doctype html>\n'+page.outerHTML
 const blob=new Blob([src],{type:'text/html;charset=utf-8'})
 const url=URL.createObjectURL(blob)
 const a=document.createElement('a')
 a.href=url
 a.download='Works-Here-'+parseCopy(sourceKey).kind+'-'+parseCopy(sourceKey).chain.at(-1)[1]+'.html'
 a.click()
 setTimeout(()=>URL.revokeObjectURL(url),4000)
 $('#copyStatus').textContent='HTML prepared. It includes the whole game and this copy.'
}
function importError(){
 dialog('badcopy','This copy won’t open.','<p>Use the complete wh1 or wh2 code or a link from this chapter. Your local ledger hasn’t changed.</p>'+row(btn('paste','Try again','secondary')+goBack()),'Import  /  No changes')
}
function inspectCopy(text){
 try{incoming=parseCopy(text)}catch{return importError()}
 const a=incoming,d=a.snapshot,kind=a.kind==='page'
 const hasSave=safeStorage.get(defaultStore+'#'+a.key)
 dialog('inspectCopy',kind?'A borrowed page':'A shift to take over',
  '<p>'+ copySummary(a)+' Your regular desk stays saved separately.</p>'+
  family(a.chain)+
  (hasSave?'<p>There’s a local save for this copy. Starting from the original will reset only this copy.</p>':'')+
  row(hasSave?action('resumeCopy','Resume this copy')+btn('acceptCopy','Reset this copy','secondary'):action('acceptCopy',kind?'Try this page':'Take over shift'))+row(goBack()),
  'Independent copy  /  '+a.chain.length+(a.chain.length===1?' signature':' signatures'))
}
function checkImport(){
 const hash=location.hash.slice(1)
 const src=/^wh[12]\./.test(hash)?hash:(!hash?$('meta[name=wh-copy]')?.content:null)
 if(src)inspectCopy(src)
}
function openCopy(resume){
 const a=incoming
 let next=a.snapshot,later=a.more||null
 const key=defaultStore+'#'+a.key
 if(resume){
  try{const r=decodeProgress(safeStorage.get(key));next=r.first;later=r.more}catch{return importError()}
 }
 dismiss()
 clearNotice()
 storeKey=key
 branch=a
 s=next;passage=later
 Coast.shift()
 try{history.replaceState(null,'','#'+a.key)}catch{}
 save()
 render()
 scrollTo(0,0)
 if(passage){if(passage.phase==='draft'&&a.kind==='page')compose();return}
 if(s.stage==='draft'&&s.night===2&&a.kind==='page')startEdit()
}
async function circulation(x){
 const [act,arg]=x.split('-')
 switch(act){
 case 'share':return share(arg)
 case 'vshare':return share(0,passage.versions[Number(arg)])
 case 'make':return createCopy(arg)
 case 'clip':
  try{await navigator.clipboard.writeText(copyText);$('#copyStatus').textContent='Copied. No message sent.'}
  catch{$('#copyCode').focus();$('#copyCode').select();$('#copyStatus').textContent='Text selected. Use your device’s Copy command.'}
  return
 case 'download':return downloadCopy()
 case 'paste':return dialog('paste','Open a copy','<label>Paste a link or copy code<textarea id="paste" rows="4" spellcheck="false" maxlength="18000"></textarea></label>'+row(action('openCode','Inspect copy')),'Local import')
 case 'previewCopy':return inspectCopy(sourceKey)
 case 'openCode':return inspectCopy($('#paste').value)
 case 'acceptCopy':case 'resumeCopy':return openCopy(act==='resumeCopy')
 case 'home':
  dismiss()
  branch=null
  storeKey=defaultStore
  try{history.replaceState(null,'','#desk')}catch{}
  resumeProgress(safeStorage.get(defaultStore)??safeStorage.get('works-here:chapter-1:desk-v1'))
  render()
  scrollTo(0,0)
  Coast.shift()
  notify('Back at your own desk')
  return
 }
}
addEventListener('hashchange',checkImport)
// wh2 adds the two later catalogues. wh1 receipts continue to use the same IDs.
function laterCode(v){
 const n=Passage.presets(v.chapter).findIndex(a=>samePlan(a.selected,v.selected))
 return (v.chapter===2?'F':'C')+n
}
function decodeLater(id){
 const chapter=id[0]==='F'?2:3
 return {chapter,selected:Passage.presets(chapter)[+id[1]].selected}
}
function copySummary(a){
 const heading=a.more?titles[a.chapter]+' · shift '+(a.kind==='page'?1:a.more.round):'Night 0'+a.snapshot.night
 if(a.kind==='page')return heading+' · Rules only. Test on a fixed batch.'
 return heading+' at '+(a.more?Passage.view(a.more).time:clock(a.snapshot.time))+' · A frozen ledger. No live sync.'
}
function laterShare(){
 exportNight=0
 const a=selectedArchive||passage
 dialog('share','Copies & handover',
  '<p>Make a separate playable copy. The old desk keeps its own ledger and nothing is posted online.</p>'+
  (branch?'<div class="revision">'+label('Received from')+family(branch.chain)+btn('home','Return to my own desk','secondary','back')+'</div>':'')+
  '<div class="sourceBlock">'+label(titles[a.chapter]+' · '+a.edition)+'<h3>'+descriptionOf(a)+'</h3></div>'+
  '<label for="author">Sign this copy <small>Optional · visible to recipients</small></label><input type="text" maxlength="28" id="author" placeholder="Stall name or initials">'+
  '<div class="menuList">'+btn('make-page','Copy rules only','menuBtn','copy')+'<p>Use the first shift of this chapter as a test batch.</p>'+
  (!selectedArchive?btn('make-shift','Pass this shift on','menuBtn','share')+'<p>Include the ledger through '+Passage.view(a).time+', with every earlier shift.</p>':'')+
  btn('paste','Open a copy','menuBtn','more')+'</div>','Local exchange / '+build)
}
function standardBook(){
 return Ledger.restore([['publish',sets.market],['print'],['check'],['handover','protect'],['read'],
  ['publish',sets.mix],['book','S'],['check'],['wait',5],['handover','protect'],
  ['publish',{...sets.mix,check:'relay'}],['book','S'],['call'],['check'],['wait',3],['close']])
}
function sample(first,chapter){
 let p=Passage.start(first)
 while(p.chapter<chapter){
  const command=p.phase==='draft'?['publish',Passage.presets(2)[1].selected]:[Passage.view(p).actions[0].key]
  p=Passage.apply(p,command)
 }
 return p
}
function demo(c){
 const first=c===1?Ledger.initial():standardBook(),p=c===1?null:sample(first,c)
 const book=packCommands(first.commands)
 const chain=[[1,p?laterCode(p):packRules(first.live),'Salt Pier · Chapter '+c]]
 inspectCopy(makeCode(['shift',chain,p?{first:book,after:p.commands}:book]))
}
