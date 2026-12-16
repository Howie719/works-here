// The original book stays closed. Later pages have their own command log.
// The first chapter can still be restored directly from a 0.2.2 save.
const names={...people,mei:'Mei'}
const titles=['','The Old Receipt','The Last Crossing','Carbon Paper']
let plan,referencePlan,testedPlan,previewed=null
function decodeProgress(raw){
 const data=JSON.parse(raw||'[]')
 const first=Ledger.restore(Array.isArray(data)?data:data.first)
 const more=data.after?Passage.restore(first,data.after):null
 return {first,more}
}
function resumeProgress(raw){
 const {first,more}=decodeProgress(raw)
 s=first;passage=more
}
function chapterTheme(p){
 const index=Passage.presets(p.chapter).findIndex(v=>samePlan(v.selected,p.selected))
 return index===0?'city':index===1?'market':'mix'
}
function samePlan(r,a){return r&&a&&Object.keys(r).every(k=>r[k]===a[k])}
function partOf(q,sel){return q.options.find(o=>o.key===sel[q.key])}
function descriptionOf(p){
 return Passage.presets(p.chapter).find(a=>samePlan(a.selected,p.selected))?.label||'Local copy'
}
function oldReceipt(text,kind){
 return passage.archive?btn('receipt',text,kind,'receipt'):''
}
function chapterSheet(v){
 const mode=passage.phase==='draft'
 return '<aside class="sheet '+chapterTheme(passage)+'" aria-label="Page rules">'+
 '<div class="sheetTop">'+label(mode?'Starting page':'Current page')+stamped(v.edition)+'</div><h2>'+descriptionOf(passage)+'</h2>'+
 '<div class="ruleList">'+v.rules.map(rule=>{
  const part=partOf(rule,v.selected)
  return btn('part-'+rule.key,'<span>'+rule.label+'</span><b>'+part.title+'<small>'+part.source+'</small></b>','lineBtn','more','data-origin="'+(part.source.startsWith('City')?'city':'market')+'"')
 }).join('')+'</div><div class="sheetFoot">'+oldReceipt('M-017','text')+btn('versions','Page history','text','arrow')+'</div></aside>'
}
function sheetName(){return passage.chapter===2?'Tide sheet':'Slip tray'}
function chipped(id){
 return '<b class="imprint '+(id[0]==='M'?'chipped':'')+'">'+id+'</b>'
}
function imprint(i){
 const p=passage,t=p.batch[i]
 const same=p.batch.filter(a=>a.run===t.run&&a.id===t.id)
 const owner=names[t.who],market=t.sample||t.id[0]==='M'
 const early=t.old&&t.id==='F-017'
 const result=t.sample?'This test print cannot claim a door.':t.old?(early?(p.rounds[2].status.mei==='stored'?'Collected before the evening run.':p.debt?'Callback due at the kiosk.':'Callback closed at the ice house.'):'Three market nights, now closed.'):
  Passage.view(p).people.find(a=>a.id===t.who).status+'.'
 const info=t.sample?'The ferry sent F-017 twice. Only that crate needs storage.':same.length>1?'Two transmissions carry this exact print. Only one door can be claimed.':'One print in this batch.'
 dialog('imprint',owner+' · '+t.id,
  '<div class="inkProof">'+chipped(t.id)+'<small>'+t.run+'</small></div><p class="lead">'+(t.sample?'Yan tested the market stamp on this sheet. Nobody placed an order.':market?'A chip in the left edge of the M. The brass stamp fell off Yan’s counter last winter.':'A clean F, cut into the roller on Mei’s ferry printer.')+'</p>'+
  '<div class="sourceBlock">'+label((market?'Market':'Ferry')+' / '+t.run)+'<p>'+info+'</p><p>'+result+'</p></div>'+
  row((market?oldReceipt('Unfold M-017','secondary'):'')+btn('field','Slip tray','quiet','back')+goBack()),'Print run / '+t.run,'paperModal')
 play('hand')
}
function fieldSheet(v,inspect=true){
 const ferry=passage.chapter===2
 const board=ferry?'<div class="tideBoard">'+v.people.map(a=>'<div><b>'+a.due+'</b><span>'+a.name+'</span><small>'+a.status+'</small></div>').join('')+'</div>':
  '<div class="slips" role="group" aria-label="Inspect each imprint">'+passage.batch.map((a,i)=>{
   const repeated=passage.batch.findIndex(x=>x.id===a.id&&x.run===a.run)<i
   const status=a.sample?'Test only':a.old?'Filed':passage.checked&&repeated?'Repeat':names[a.who]
   const face=label(a.run)+chipped(a.id)+'<small>'+status+'</small>'
   const kind=a.old||a.sample?'filed':passage.checked&&repeated?'repeat':'fresh'
   return inspect?btn('imprint-'+i,face,kind):'<div class="'+kind+'">'+face+'</div>'
  }).join('')+'</div>'
 return '<section class="fieldNotes">'+board+v.conditions.map(c=>'<p>'+c+'</p>').join('')+'</section>'
}
function fieldDialog(){
 const v=Passage.view(passage)
 dialog('field',sheetName(),fieldSheet(v)+row(goBack()),v.location+' / '+v.time,'paperModal')
 play('hand')
}
function passenger(a,short){ 
 const ferry=passage.chapter===2
 const cutoff=a.status==='Old slip only'?'Filed':(short?'':ferry?'Sails ':'By ')+a.due
 const position=ferry&&passage.phase==='draft'?(a.id===passage.last?'First in line':'Second in line'):a.status
 return '<article class="voice '+(short?'compact':'')+'">'+art(a.id)+'<div><div class="person"><h3>'+a.name+'</h3><span class="deadline">'+cutoff+'</span></div><small>'+a.role+' · '+position+'</small>'+(short?'':'<p>'+a.quote+'</p>')+'</div></article>'
}
function laterTimeline(records){
 return '<ol class="timeline">'+records.map(e=>'<li><div>'+mono('CH '+e.chapter+' · '+e.time)+mono(e.edition)+'</div><p>'+(e.who?'<b>'+names[e.who]+'</b> &nbsp;':'')+e.note+'</p><small>'+e.cause+'</small></li>').join('')+'</ol>'
}
function chapterDesk(v){
 const p=passage
 const entries=p.events.filter(e=>e.chapter===p.chapter&&e.round===p.round)
 const leads=heading(v.roundTitle)
 const actions=v.actions.map((a,i)=>'<div class="workAction">'+btn('do-'+a.key,'<span>'+a.label+'</span>'+(a.cost?'<small>+'+a.cost+'</small>':''),i===0?'primary':'secondary',i===0?'arrow':'')+'<p>'+a.description+'</p></div>').join('')
 if(p.phase==='end')return finale(v)
 if(p.phase==='report')return heading(v.report.title)+
  '<div class="closedReport">'+v.report.lines.map(t=>'<p>'+t+'</p>').join('')+'</div>'+actions+
  row(btn('ledger','Check the ledger','quiet','book')+btn('retry','Replay shift','quiet','back'))
 if(p.phase==='draft')return leads+'<p class="intro">'+v.intro+'</p>'+
  (p.chapter===2?[...v.people].reverse():v.people).map(a=>passenger(a,false)).join('')+
  row(action('compose','Borrow & test')+oldReceipt('Old receipt · M-017','quiet'))
 const last=entries.at(-1)
 const explanation=last?.cause.startsWith('Original ')?entries.at(-2):last
 return leads+'<div class="pair">'+v.people.map(a=>passenger(a,true)).join('')+'</div>'+
  (explanation?note(explanation.note+' <small>'+explanation.cause+'</small>'):'')+
  '<div class="actionStack">'+actions+'</div>'+row(btn('retry','Replay shift','quiet','back')+btn('ledger','Ledger','quiet','book'))
}
function finale(v){
 const p=passage
 const returned=p.rounds.slice(0,2).flatMap(r=>Object.values(r.status)).filter(a=>a==='late').length
 const visits=s.shifts.filter(r=>r.min==='stored').length
 const market=p.archive?'M-017 · '+visits+' of 3 nights on ice. '+(visits===3?'The stamp is starting to fade.':'Ah Min remembers the walk back.'):
  'The market desk stayed closed on night one. Mr Leung stored '+s.shifts.filter(r=>r.leung==='stored').length+' of 2 loads on the following nights.'
 const final=p.rounds.at(-1)
 const missed=Object.entries(final.status).filter(([k,x])=>x!=='stored').map(([k])=>names[k])
 const shared=final.selected.credit==='shared'
 return heading('The last copy')+
  (p.archive?'<div class="lastWords">'+art('min')+'<p>“Keep this half. I know which counter to take the other half to.”</p></div>':
   '<div class="lastWords">'+art('yan')+'<p>“That triangle on T-017? I was testing the stamp.”</p></div>')+
  (branch?'':'<p class="intro">Two slips stuck together. There’s writing on the back.</p>')+
  '<details class="closedReport"'+(branch?' open':'')+'><summary>Shift book</summary><p>'+market+'</p>'+
  '<p>'+(returned?returned+' of 4 ferry loads missed the ramp.':'All four ferry loads made it across.')+' '+(p.bag?'One bag of ice stays under the till.':'An empty ice bag hangs on the railing.')+'</p>'+
  '<p>'+(missed.length?'Still to call · '+missed.join(' and ')+'.':'Both fresh numbers have a door.')+' '+(shared?'Mei and Yan keep the local index.':'Dispatch keeps the index.')+'</p>'+
  '<p>'+(p.defaults==='pair'?'The city now checks the stamp with the number.':'City readers will still group matching numbers first.')+'</p></details>'+
  row((branch?'':action('letter3','Close up with Yan'))+btn('share','Pass on a copy','quiet')+(p.archive?oldReceipt('Trace M-017','secondary'):'')+btn('ledger','Ledger','quiet','book')+btn('replay','New game','quiet','back'))
}
function chapterSources(k,archived){
 const v=Passage.view(passage)
 if(archived)Object.assign(v,{edition:archived.edition,selected:archived.selected,rules:Passage.parts(archived.chapter)})
 dialog('sources',v.edition,v.rules.filter(r=>!k||r.key===k).map(r=>{
  const a=partOf(r,v.selected)
  return '<section class="sourceBlock">'+label(r.label+' / '+a.source)+'<h3>'+a.title+'</h3><p>'+a.description+'</p></section>'
 }).join('')+row(goBack()+(archived?btn('versions','Page history','secondary','book'):passage.phase==='draft'?action('compose','Edit page'):'')),titles[archived?.chapter||passage.chapter])
}
function compose(reset=true){
 const v=Passage.view(passage),list=Passage.presets(passage.chapter)
 if(reset){
  const copied=branch?.kind==='page'&&branch?.chapter===passage.chapter&&passage.round===1
  plan={...(copied?branch.selection:v.selected)}
  referencePlan=list.findIndex(a=>!samePlan(a.selected,plan))
 }
 const tabs=list.map((a,i)=>btn('plan-'+i,a.label,'tab','','aria-pressed="'+samePlan(plan,a.selected)+'"')).join('')
 dialog('edit',v.roundTitle,'<p>'+v.intro+'</p><details class="fieldFold"><summary>'+sheetName()+' · Local conditions</summary>'+fieldSheet(v,false)+'</details><div class="tabs">'+tabs+'</div><div id="editor"></div>'+
  row(action('rehearse','Test & compare')+goBack()),v.location+' / Change the rules','wide')
 drawPlan()
}
function drawPlan(){
 const v=Passage.view(passage)
 $('#editor').innerHTML=v.rules.map(r=>{
  const picked=partOf(r,plan),old=partOf(r,v.selected)
  const changed=picked.key!==old.key
  return '<section class="editLine"><div><label for="part-'+r.key+'">'+r.label+'</label><select id="part-'+r.key+'" data-part="'+r.key+'">'+
  r.options.map(o=>'<option value="'+o.key+'" '+(o.key===picked.key?'selected':'')+'>'+o.title+'</option>').join('')+
  '</select></div><div>'+(changed?'<del>'+old.title+'</del> → ':'')+'<b>'+picked.source+'</b><p>'+picked.description+'</p></div></section>'
 }).join('')
 document.querySelectorAll('.tab').forEach((b,i)=>b.setAttribute('aria-pressed',samePlan(Passage.presets(passage.chapter)[i].selected,plan)))
}
function rehearse(){
 const list=Passage.presets(passage.chapter)
 if(samePlan(list[referencePlan]?.selected,plan))referencePlan=list.findIndex(a=>!samePlan(a.selected,plan))
 dialog('test','Same shift, two pages',
  '<div class="comparePick"><label for="reference">Compare with</label><select id="reference">'+list.map((a,i)=>'<option '+(i===referencePlan?'selected':'')+' value="'+i+'">'+a.label+'</option>').join('')+'</select></div>'+
  '<p class="explain">The test takes the first action each time. After release you can take a different route.</p>'+
  '<div id="results" aria-live="polite"></div><div id="testActions">'+row(action('release','Publish draft',1)+btn('revise','Edit draft','secondary','edit'))+'</div>',
  'Rehearsal / Book unchanged','wide')
 laterResults()
}
function laterResults(){
 const choices=Passage.presets(passage.chapter)
 function card(selected,caption){
  const t=Passage.trial(passage,selected)
  return '<section class="testCard">'+label(caption)+'<h3>'+descriptionOf({chapter:passage.chapter,selected})+'</h3><small>'+t.edition+' · '+t.time+'</small><p class="effort">'+t.cost+'</p>'+
   t.lines.map(x=>'<div class="result">'+x+'</div>').join('')+'</section>'
 }
 $('#results').innerHTML=card(plan,'Your draft')+card(choices[referencePlan].selected,'Comparison')
 testedPlan={...plan}
}
function cross(cmd){
 if(!Coast.checkShift())return
 const old=passage
 const a=old&&Passage.view(old).actions.find(r=>r.key===cmd[0])
 const next=old?Passage.apply(old,cmd):Passage.start(s)
 dismiss();clearNotice();passage=next;save();render(true)
 if(!old||old.chapter!==next.chapter||old.round!==next.round){
  scrollTo(0,0)
  play(next.chapter===2?'ferry':'radio')
 }else{
  play(cmd[0]==='publish'?'publish':cmd[0]==='file'?'stamp':cmd[0]==='scan'?'radio':cmd[0]==='split'?'chalk':cmd[0]==='gate'?'arrive':cmd[0]==='finish'?'turn':a?.sound||'hand')
  const v=Passage.view(next)
  notify(v.time+' · '+(next.phase==='report'||next.phase==='end'?v.report.title:cmd[0]==='publish'?v.edition+' is live':a?.label||'Recorded'))
 }
 $('#desk').classList.add('animate')
 Coast.transfer(cmd[0])
}
function rewindLater(){
 const n=passage.commands.findLastIndex(a=>a[0]==='next')+1
 passage=Passage.restore(s,passage.commands.slice(0,n))
 dismiss();save();render(true);scrollTo(0,0);play('turn')
}
function contents(){
 dialog('contents','Three chapters',
  '<p>Play straight through to carry your decisions forward. Opening a chapter here uses a separate example ledger.</p><div class="menuList">'+
  titles.slice(1).map((t,i)=>btn('demo-'+(i+1),'0'+(i+1)+'　'+t,'menuBtn','arrow')).join('')+
  '</div>'+row(goBack()),'Works Here / Chapters')
}
function handleChapter(act,arg,x){
 switch(act){
 case 'letter3':if(passage?.phase==='end'&&!branch)Coast.exit();return
 case 'continue':return Coast.continueToDock()
 case 'contents':return contents()
 case 'vsrc':return chapterSources('',passage.versions[Number(arg)])
 case 'part':return chapterSources(arg)
 case 'compose':return compose()
 case 'plan':plan={...Passage.presets(passage.chapter)[Number(arg)].selected};drawPlan();play('chalk');return
 case 'rehearse':play('turn');return rehearse()
 case 'revise':return compose(false)
 case 'release':
  if(dialogName!=='test'||!samePlan(testedPlan,plan))throw Error('Test this edition first.')
  return cross(['publish',plan])
 case 'do':return cross([x.slice(3)])
 case 'demo':return demo(Number(arg))
 default:return circulation(x)
 }
}
