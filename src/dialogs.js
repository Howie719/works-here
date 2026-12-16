function dialog(kind,heading,content,category=passage?titles[passage.chapter]:'Salt Pier  /  Night 0'+s.night,cls=''){
 if(!dlg.open)previousFocus=document.activeElement
 dialogName=kind
 dlg.className=cls
 dlg.dataset.kind=kind
 dlg.innerHTML='<div class="modalHead"><div>'+label(category)+'<h2 id="dtitle" tabindex="-1">'+heading+'</h2></div>'+btn('dismiss',icon('close',22),'exit','','aria-label="Close dialog"')+'</div><div class="modalBody">'+content+'</div>'
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
 $('#dtitle').focus({preventScroll:true})
}
function dismiss(){
 if(dlg.open)dlg.close()
 dialogName=''
 if(previousFocus&&previousFocus.isConnected)previousFocus.focus({preventScroll:true})
}
function goBack(){return btn('dismiss','Back to desk','quiet')}
function timeline(events){
 return '<ol class="timeline">'+events.map(e=>'<li><div>'+mono('N'+e.night+' · '+clock(e.at))+' '+mono(e.edition)+'</div><p>'+(e.who?'<b>'+people[e.who]+'</b> &nbsp;':'')+e.note+'</p><small>'+e.cause+'</small></li>').join('')+'</ol>'
}
function receipt(isMin=true,advance=false){
 const b=isMin?s.book:s.online.at(-1)
 const info=isMin?b.condition:'Online deposit by 23:40. Once assigned, only the named locker will open.'
 const text=isMin?b.promise:'An online request has no assigned door until confirmed.'
 dialog('receipt',b.id+' · '+people[b.owner],
 '<div class="terms">'+stamped(b.origin)+(isMin?'<div class="inkProof">'+chipped(b.id)+'<small>MARKET 04</small></div>':'')+label('Original terms')+'<p>'+info+'</p><strong>'+text+'</strong></div>'+
 (isMin&&s.night>=2&&!passage&&s.live.check==='scan'?'<div class="revision">'+label('Changed by City 2.0')+'<p><del>Match paper in person</del> → <b>Scan a code</b></p>The city copied the number. The promise on M-017 still needs a person, unless Ah Min agrees to a change.</div>':'')+
 (advance?row(action('read','Edit tonight’s page')):'')+
 '<h3>Entries on this slip</h3>'+timeline(b.history)+(passage&&isMin?laterTimeline(passage.events.filter(e=>e.note.includes('M-017')||e.cause.includes('M-017'))):'')+row(goBack()+(advance?action('read','Edit tonight’s page'):'')),
 'Receipt  /  Issued '+(isMin?'14 OCT · '+clock(b.issued):nights[s.night].date+' · '+clock(b.history[0].at)),'paperModal')
}
function ledger(){
 dialog('ledger','Shift ledger',row((s.book?btn('receipt','M-017 · Ah Min','secondary','receipt'):'')+(s.online.length?btn('online',s.online.at(-1).id+' · Mr Leung','secondary','receipt'):'')+btn('versions','Page history','secondary','book'))+
  (passage?laterTimeline(passage.events.slice().reverse()):'')+(s.events.length?timeline(s.events.slice().reverse()):'<p>The book is empty. Test the first rule, then publish the page to take a real request.</p>')+row(goBack()),'One ledger  /  All pages')
}
function versions(){
 dialog('versions','Page history','<p>Published pages use one book in this run. A copy starts its own ledger.</p>'+
  (passage?passage.versions.slice().reverse().map(v=>'<section class="sourceBlock">'+label(titles[v.chapter]+' · '+v.time)+'<h3>'+v.edition+' · '+descriptionOf(v)+'</h3>'+row(btn('vsrc-'+passage.versions.indexOf(v),'See sources','quiet','more')+btn('vshare-'+passage.versions.indexOf(v),'Copy page','quiet','share'))+'</section>').join(''):'')+
  [...s.versions].reverse().map((a,i)=>'<section class="sourceBlock">'+label('N'+a.night+' · '+clock(a.at)+' · '+a.edition)+'<h3>'+title(a.live)+'</h3><p>'+Object.keys(rules).map(k=>ruleInfo(a.live,k)[0]).join(' / ')+'</p>'+row(btn('history-'+a.night,'See sources','quiet','more')+(copying?btn('share-'+a.night,'Copy page','quiet','share'):''))+'</section>').join('')+
  '<p>NM 1.0 · Yan started the market page with City 1.0 online intake and a handwritten counter check.</p>'+row(btn('ledger','Back to ledger','secondary')), 'Edition archive')
}
function sources(r=s.live,key='',night=s.night){
 dialog('sources',key?stages[key]:title(r),
  Object.keys(rules).filter(k=>!key||k===key).map(k=>{
   const [t,source,author,how]=ruleInfo(r,k)
   return '<section class="sourceBlock">'+label(stages[k]+' / '+source)+'<h3>'+t+'</h3><p>'+how+'</p><small>Maintained by '+author+'</small>'+(k==='intake'&&r[k]==='sync'&&s.taught!=='none'?'<p>Mei’s kiosk → Night Market 1.1 → Dispatch. The city added a text code.</p>':'')+'</section>'
  }).join('')+
  row(goBack()+(s.stage==='draft'?editorButton():btn('versions','Page history','secondary'))),
  'Rule sources / '+nameOf(r,night))
}
function update(){
 dialog('update','They kept the number.',
  '<p class="lead">Dispatch linked Station 12 this morning. Their new page can print a slip without a signal, just like yours.</p>'+
  '<div class="bulletin">'+label('Adoption rule · 2 of 2 met')+
  '<p>'+icon('tick')+' One shared page with a matched offline slip.</p><p>'+icon('tick')+' No second claim when that slip synced.</p></div>'+
  '<p>Mei’s kiosk → your night market page → City 2.0. Dispatch now maintains a copy and adds a text code.</p>'+
  '<div class="revision">'+label('New default')+'<p>Paper check → <b>Code scan</b></p>Ah Min is holding yesterday’s paper. There’s no code on it.</div>'+
  row(action('inspect','Unfold old receipt')), 'Dispatch bulletin  /  City 2.0','cityModal')
}
function handover(){
 dialog('handover','Leave a counter note',
  '<p class="lead">Tomorrow’s shift will read this with M-017. The morning pickup clears both doors at 05:00.</p>'+
  '<div class="choices"><label><input type="radio" name="hold" value="protect" checked><div><strong>Set Market 04 aside through 23:30.</strong><p>Give Ah Min time for the paper check. Other people may have to walk or wait.</p></div></label>'+
  '<label><input type="radio" name="hold" value="open"><div><strong>Leave Market 04 open.</strong><p>First confirmed order gets it. A paper slip could arrive at a full counter.</p></div></label></div>'+
  (s.night===1?'<p>The neighborhood exchange gets a copy of your rules and the sync count. This happens inside the story.</p>':'')+
  row(action('handoff',s.night===1?'Sign & share in town':'Hand over the book')),'Handover  /  Night 0'+s.night,'paperModal')
}
function startEdit(reset=true){
 if(reset){
  draft={...(s.night===2?(branch?.kind==='page'&&branch.r?branch.r:s.live):s.live)}
  compare=s.night===2?'market':'city'
  priority='leung'
  staff=s.until
  trialKey=''
 }
 if(s.night===1){
  const ready=draft.intake==='paper'
  dialog('edit','Borrow a rule',
   '<p class="lead">Mei prints ferry numbers when the pier loses signal. Her page still works tonight.</p>'+
   '<div class="sourceBlock">'+label('From  /  Ferry kiosk 0.8 · Mei')+'<h3>Offline slip</h3><p>'+rules.intake.paper[3]+'</p></div>'+
   '<div class="patchLine">'+icon('intake')+' Intake <del>Online only</del> '+icon('arrow')+'<strong>Offline slip</strong></div>'+
   (ready?'<p class="good">'+icon('tick')+' Borrowed. Only the draft has changed.</p>':'<p>Keep the market’s own door and the in-person check.</p>')+
   row(ready?action('try','Test draft'):action('borrow','Borrow offline slip')), 'Night Market  /  Intake')
  return
 }
 const tabs=['city','market','mix'].map(k=>btn('preset-'+k,title(sets[k]),'tab','','aria-pressed="'+equal(draft,sets[k])+'"')).join('')
 dialog('edit','Edit tonight’s page',
  '<p>Choose a starting page, then borrow individual rules. Your ledger stays put until you publish.</p>'+
  (branch?.kind==='page'&&branch.r&&s.night===2?row(btn('borrowed','Restore borrowed page · '+packRules(branch.r),'quiet','copy')):'')+
  '<div class="tabs" aria-label="Starting pages">'+tabs+'</div>'+
  '<div id="editor"></div>'+row(action('try','Test & compare')+goBack()),'Draft  /  Night 0'+s.night,'wide')
 redrawEditor()
}
function redrawEditor(){
 const e=$('#editor')
 if(!e)return
 e.innerHTML=Object.keys(rules).map(k=>{
  const [text,source,author,how]=ruleInfo(draft,k)
  return '<section class="editLine"><div><label for="choose-'+k+'">'+icon(k)+stages[k]+'</label><select id="choose-'+k+'" data-field="'+k+'">'+
   Object.entries(rules[k]).map(([key,a])=>'<option value="'+key+'" '+(key===draft[k]?'selected':'')+'>'+a[0]+'</option>').join('')+
   '</select></div><div>'+(draft[k]!==s.live[k]?'<del>'+ruleInfo(s.live,k)[0]+'</del> → ':'')+'<b>'+source+' · '+author+'</b><p>'+how+'</p></div></section>'
 }).join('')
 document.querySelectorAll('.tab').forEach(el=>el.setAttribute('aria-pressed',equal(draft,sets[el.dataset.act.split('-')[1]])))
}
function runCard(r,caption){
 const result=Ledger.trial(s,r,staff,priority)
 const q=result.s
 function line(who){
  const ok=q[who]==='stored'
  let explanation=result[who]
  if(!ok&&who==='leung'&&q.live.route==='local'){
   explanation=(q.lock.M?'Market 04 is full.':'Market 04 set aside.')+' Station unlinked.'
  }
  if(!ok&&who==='min'&&q.lock.M)explanation='Mr Leung took Market 04 first.'
  const at=ok?clock(q.events.filter(e=>e.who===who&&e.night===q.night).at(-1).at):''
  return '<div class="result"><b>'+people[who]+'</b><p class="'+(ok?'good':'warn')+'">'+(ok?icon('tick',16)+at:icon('clock',16)+'Waiting')+'</p>'+explanation+'</div>'
 }
 return '<section class="testCard '+variant(r)+'">'+label(caption)+'<h3>'+title(r)+'</h3><small>'+Object.keys(rules).map(k=>ruleInfo(r,k)[0]).join(' / ')+'</small>'+
  '<p class="effort">'+q.work+' min manual work</p>'+line('min')+line('leung')+'</section>'
}
function testDraft(){
 if(s.night===1){
  const a=Ledger.trial(s,draft)
  dialog('test','A slip is not a booking.',
   '<p>Same stall, same weak signal. This is a rehearsal. The real book is still empty.</p>'+
   '<div class="trialSteps"><div>'+mono('23:15')+'<p><strong>Publish the borrowed rule.</strong><br>The desk can take an offline request.</p></div>'+
   '<div>'+mono(clock(a.s.book.issued))+'<p><strong>Print a slip.</strong><br>One paper number. Market 04 stays free.</p></div>'+
   '<div>'+mono(clock(a.s.time))+'<p><strong>Match it with Yan’s book.</strong><br>Three minutes of work. One confirmed door.</p></div></div>'+
   row(action('publish','Publish v1.1',1)+btn('backedit','Edit draft','quiet')), 'Test run  /  No changes saved')
 }else{
  if(equal(draft,sets[compare]))compare=equal(draft,sets.city)?'market':'city'
  const pick=(id,name,options,val)=>'<label>'+name+'<select id="'+id+'">'+options.map(([v,t])=>'<option value="'+v+'" '+(val===v?'selected':'')+'>'+t+'</option>').join('')+'</select></label>'
  dialog('test','Same orders, two pages',
   '<div class="pickers">'+pick('compare','Compare with',['city','market','mix'].map(k=>[k,title(sets[k])]),compare)+
   pick('staff','Yan leaves',[[30,'23:30 · Normal'],[19,'23:19 · Early']],staff)+pick('priority','Try first',[['leung','Mr Leung'],['min','Ah Min']],priority)+'</div>'+
   '<p class="explain">Market first. No amendments or callbacks. '+(s.held?'Market 04 is set aside.':'Market 04 is open.')+'</p>'+
   '<div id="results" aria-live="polite"></div><div id="testActions"></div>', 'Trial only  /  Ledger untouched','wide')
  redrawResults()
 }
 trialKey=JSON.stringify(draft)
}
function redrawResults(){
 $('#results').innerHTML=runCard(draft,'Your draft')+runCard(sets[compare],'Comparison')
 const same=staff===s.until
 $('#testActions').innerHTML=(!same?note('The real shift ends for Yan at '+clock(s.until)+'. Switch back to test the live conditions.','alert'):'')+
 row((same?action('publish','Publish draft',1):action('actual','Test actual staffing'))+btn('backedit','Edit draft','secondary','edit'))
}
function waitDialog(){
 const delays=[s.arrival&&s.arrival-s.time,1,30-s.time,31-s.time,40-s.time,41-s.time]
 dialog('wait','Advance the clock',
  '<p>Check the cutoff before waiting. Market checks must finish by 23:30. Mr Leung needs nine minutes to book and reach Station 12 by 23:40.</p>'+
  '<div class="menuList">'+[...new Set(delays.filter(d=>d>0))].sort((a,b)=>a-b).map(d=>btn('delay-'+d,'Wait to '+clock(s.time+d)+' · +'+d+' min'+(s.time+d===s.arrival?' · Cart arrives':''),'menuBtn','clock')).join('')+'</div>', 'Action  /  '+clock(s.time))
}
function ask(){
 dialog('ask','Change the check?',
  '<p>Ask Ah Min to accept a text code on someone else’s phone. Asking takes two minutes. She can refuse, and the old terms stay in place.</p>'+
  note(s.night===2?'Ah Min’s phone is dead. Her bus leaves at 23:32.':'The tea stall’s phone is free at 23:26. If she agrees, you’ll wait for it. A scan takes one more minute.')+
  '<p>This page '+(s.live.intake==='sync'?'can':'cannot')+' issue a text code. The deadline stays at 23:30.</p>'+
  row(action('agree','Ask Ah Min',willAccept(s)?Math.max(26-s.time,2):2)+goBack()),'Amendment  /  M-017')
}
function menu(){
 dialog('menu','Game menu','<div class="menuList">'+btn('guide','How to play','menuBtn','info')+btn('contents','Chapters','menuBtn','book')+
 btn('versions','Page history','menuBtn','book')+
 (copying?btn('share','Copies & handover','menuBtn','share'):'')+
 (!passage&&s.night===1&&s.stage==='live'&&s.book&&s.min==='paper'?btn('leaveEarly','Leave on the last bus','menuBtn','back'):'')+
 (!passage&&s.night===1&&s.stage==='draft'?btn('closeEarly','Close without an order','menuBtn','back'):'')+
 btn('retry',passage?'Replay this shift':'Replay this night','menuBtn','back')+btn('pause34','Pause','menuBtn','clock')+btn('replay','Start over','menuBtn','back')+
 (finished34()?btn('credits','Credits','menuBtn','more'):'')+'</div>'+
 '<div class="settings"><label><input type="checkbox" id="showPins" '+(document.body.classList.contains('guidePins')?'checked':'')+'> Action labels · H</label><label><input type="checkbox" id="reduce" '+(reduce?'checked':'')+'> Reduce motion</label><label>Volume<input type="range" min="0" max="100" value="'+Math.round(level*100)+'" id="volume"></label>'+btn('sound',muted?'Enable sound':'Mute sound','secondary')+'</div>'+
 '','Works Here  /  '+build)
}
function guide(){
 dialog('guide','You keep the cold lockers.',
  '<p class="lead">It’s closing time at Salt Pier. Vendors need somewhere cold until the morning boats arrive. You look after the market’s booking page.</p>'+
  '<ol class="guide"><li><b>Read the requests.</b> You have one market door. The station is eight minutes away and only a linked page can use it.</li><li><b>Borrow, test, publish.</b> Make a working page from rules used up and down the pier. Reading and testing cost no time. Publishing takes a minute.</li><li><b>Work the counter.</b> A paper number is a promise to check. A confirmed order takes a door. Each door fits one order.</li><li><b>Leave a note.</b> The next shift inherits your terms. Follow the same slip in the ledger, or replay a night to compare.</li></ol>'+
  row(goBack()),'Chapter 01  /  The Old Receipt')
}
function credits(){
 if(!finished34())return
 dialog('credits','Works Here',
 '<p>Salt Pier, its people and all three chapters are fictional. An invention travels the waterfront.</p><p>Modelled harbor, cut lettering and articulated vector props. Steps include CC0 recordings by TinyWorlds and Fantozzi. Wood and paper recordings by Ogrebane and Luckius (CC0). Winding mechanism by ezwa (public domain). </p><p>Salt Pier Cut was drawn for Works Here. Newsreader, Libre Franklin, IBM Plex Mono and Kalam are included under the SIL Open Font License, with notices inside the HTML.</p>'+row(goBack()),'Works Here  /  '+build)
}
function confirmReset(all){
 dialog('reset',all?'Restart the seven shifts?':passage?'Replay this shift?':'Replay night 0'+s.night+'?',
 '<p>'+(all?'Start with the same people, lockers and deadlines. Your current ledger will be replaced. Your workshop, street and borrowed inventions stay as they are.':'Return to the start of this shift with the same handover. Only this shift’s actions will be undone.')+'</p>'+
 row(action(all?'restart':'rewind',all?'Start again':passage?'Replay this shift':'Replay this night')+goBack()),'Restart  /  Local save')
}

function laterGuide(){
 const ferry=passage.chapter===2
 dialog('guide',ferry?'One door, two boats':'Read both stamps',
 '<p class="lead">'+(ferry?'The cart at the front can be booked on the later boat. Check the sailing marks before loading.':'Each desk prints its own numbers. A repeated message and a second customer can look alike.')+'</p>'+
 '<ol class="guide">'+(ferry?
 '<li>Only one crate fits in D8. The gate takes it at the horn and needs three minutes to dry.</li><li>Borrow a runner to take a crate out earlier. Their shift at the stall still costs time.</li><li>The ice bag travels with a crate. You get one across both sailings.</li>':
 '<li>Check the desk stamp as well as the printed number. Keep closed claims closed.</li><li>Place each new claim once before its truck leaves. A callback keeps the slip in the book.</li><li>Decide whether Dispatch or the people at the two desks keep the index. Tomorrow’s default depends on what worked.</li>')+'</ol>'+row(goBack()),titles[passage.chapter])
}
