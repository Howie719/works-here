// Runs in an opaque, scripts-only document. Keep inputs, canvas and audio local.
function harborCabinet(options){
 const send=(action,value)=>parent.postMessage({cabinet:action,value},'*')
 let mixer,ctx,prepare,held34=false,closed=false,muted=options.muted
 function unlock(){
  if(closed||held34||muted||document.hidden||!options.level||!window.AudioContext)return
  if(!ctx){
   ctx=new AudioContext()
   mixer=ctx.createGain()
   mixer.gain.value=options.level
   mixer.connect(ctx.destination)
   prepare?.(ctx)
  }
  if(ctx.state==='suspended')ctx.resume().catch(()=>{})
 }
 function rest(){
  if(!ctx||closed)return
  mixer.gain.value=held34||muted||document.hidden?0:options.level
  if(held34||muted||document.hidden)ctx.suspend().catch(()=>{})
  else unlock()
 }
 function shutdown(){
  if(closed)return
  closed=true
  if(ctx){mixer.disconnect();ctx.close().catch(()=>{})}
 }
 addEventListener('pagehide',shutdown)
 document.addEventListener('visibilitychange',rest)
 addEventListener('pointerdown',unlock,true)
 addEventListener('keydown',e=>{
  if(e.code==='KeyP'||e.key==='Pause'){e.stopImmediatePropagation();e.preventDefault();if(!e.repeat)send('pause34');return}
  if(e.key==='Escape'){
   e.preventDefault()
   e.stopImmediatePropagation()
   shutdown()
   send('leave')
  }else unlock()
 },true)
 addEventListener('message',e=>{
  if(e.source!==parent)return
  if(e.data?.cabinet==='hold34'){held34=!!e.data.value;clock34.pause(held34);rest()}
  if(e.data?.cabinet==='leave')shutdown()
  if(e.data?.cabinet==='mute'){muted=!!e.data.value;rest()}
 })
 // Excite a few inharmonic modes with one brief, irregular burst. Decay
 // times are seconds to 1/e. A cap hitting porcelain should outlast the
 // same cap skidding over a board. Build one small buffer per material.
 const materials={
  board: [.003, .045, [[162,.024,1],[459,.013,.8],[997,.007,.35]]],
  brass: [.001, .023, [[938,.023,.75],[2113,.018,1],[3896,.011,.35]]],
  cap:   [.002, .035, [[611,.017,.6],[1533,.022,1],[2837,.014,.65],[4012,.009,.4]]],
  cup:   [.001, .017, [[1268,.074,1],[2227,.044,.63],[3877,.035,.41]]],
  spring:[.004, .032, [[319,.029,.7],[742,.021,1],[1698,.014,.55]]],
  cloth: [.009, .017, [[112,.034,1],[288,.025,.48],[534,.009,.18]]],
  rail:  [.006, .035, [[214,.018,.9],[536,.014,.7],[1156,.012,.48]]]
 }
 const buffers=new Map()
 function strike(kind,level=1,pan=0){
  if(!ctx||muted||closed||document.hidden)return
  let buffer=buffers.get(kind)
  if(!buffer){
   const [contact,noise,modes]=materials[kind],rate=ctx.sampleRate
   const length=Math.ceil(rate*6*Math.max(...modes.map(m=>m[1])))
   buffer=ctx.createBuffer(1,length,rate)
   const samples=buffer.getChannelData(0)
   let envelope=1,fade=Math.exp(-1/(contact*rate)),low=0,peak=0
   for(let i=0;i<length;i++){
    low=.5*(low+Math.random()*2-1)
    samples[i]=low*envelope
    envelope*=fade
   }
   // Damped two-pole resonators share the same physical contact.
   const drive=samples.slice()
   for(const [hz,decay,weight] of modes){
    const r=Math.exp(-1/(rate*decay)),a=2*r*Math.cos(Math.PI*2*hz/rate)
    let u=0,v=0
    for(let i=0;i<length;i++){
     const y=drive[i]+a*u-r*r*v
     v=u;u=y
     samples[i]+=y*weight*noise
    }
   }
   for(const v of samples)peak=Math.max(peak,Math.abs(v))
   for(let i=0;i<length;i++)samples[i]*=.157/(peak||1)
   buffers.set(kind,buffer)
  }
  const src=ctx.createBufferSource(),gain=ctx.createGain()
  src.buffer=buffer;src.playbackRate.value=.976+Math.random()*.048
  gain.gain.value=level
  src.connect(gain)
  if(ctx.createStereoPanner){
   const p=ctx.createStereoPanner()
   p.pan.value=Math.max(-.86,Math.min(.86,pan))
   gain.connect(p).connect(mixer)
  }else gain.connect(mixer)
  src.start()
 }
 return {send,strike,night:options.night,reduce:options.reduce,dual:options.dual,sound(fn){prepare=fn},get output(){return mixer}}
}

// These buttons belong to the player. The instruments beneath them keep
// their own lettering and controls, in the metal, paper or cloth.
function activityTools22(back,api,changed){
 const audio=document.createElement('button')
 const icon=d=>'<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>'
 const name=(el,text)=>{el.title=text;el.setAttribute('aria-label',text)}
 back.classList.add('whCabExit')
 back.innerHTML=icon('M5 5.5L19 18.5M5.5 19L18.5 5')
 name(back,'Leave · Esc')
 back.after(audio)
 audio.type='button'
 audio.className='whCabAudio'
 const pause=document.createElement('button')
 pause.type='button';pause.className='pauseCab34';pause.innerHTML=icon('M9 5V19M15 5V19')
 name(pause,'Pause · P');audio.after(pause);pause.onclick=()=>Pause34.open()
 let muted=api.muted||api.level===0
 function paint(){
   name(audio,muted?'Turn sound on':'Mute sound')
   audio.setAttribute('aria-pressed',String(!muted))
   audio.innerHTML=typeof brush==='function'?brush(muted?'mute':'sound',23):icon('M3 9h4l5-4v14l-5-4H3Z '+(muted?'M16 10l5 5m0-5l-5 5':'M15.5 9q3 3 0 6M18.5 6q6 6 0 12'))
 }
 paint()
 audio.disabled=api.level===0||(!api.sound&&(muted||!changed))
 audio.onclick=async()=>{
   muted=api.sound ? !await api.sound() : !muted
   if(!audio.isConnected)return
   paint()
   changed?.(muted)
 }
}

function mountArcade(host,api){
 const {id,data,save,exit,muted,level,reduce}=api
 const toys=['Puffer','Crab','Sailor cat','Cuttlefish'],bays=['Star','Boat','Moon','Fish','Lamp']
 const title={crane:'Night Ferry · Claw',pins:'Pin Tide · Pin table',caps:'One more tea · Bottle caps',skip:'Low tide · Stone skipping'}[id]
 const panel=document.createElement('section')
 panel.className='whArcade';panel.dataset.game=id
 panel.innerHTML='<div class="arcStrip"><button type="button" title="Leave · Esc">×</button><output aria-live="polite"></output></div>'
 const back=panel.querySelector('button'),note=panel.querySelector('output')
 const frame=document.createElement('iframe')
 frame.title=title
 frame.setAttribute('sandbox','allow-scripts')
 frame.setAttribute('allow','autoplay')
 const volume=Number.isFinite(level)?Math.max(0,Math.min(1,level)):1
 const options={night:api.minute<380||api.minute>1080,muted:!!muted||!volume,level:volume,reduce:!!reduce,dual:!!data.dual}
 const script='const clock34=('+makeTownClock34.toString()+')();\nconst whCab=('+harborCabinet.toString()+')('+JSON.stringify(options)+');\n'
 const code=new TextDecoder().decode(Uint8Array.from(atob(saltArcade[id]),c=>c.charCodeAt(0)))
 const room=id==='skip'?'':document.getElementById('studio33').textContent+'\n;const workshop33=('+workshop33.toString()+');\n'
 frame.srcdoc=code.replace('<script>',()=>'<script>'+room+script)
 let closed=false
 function list(key,names){
  return Array.isArray(data[key])?data[key].filter(n=>names.includes(n)):[]
 }
 function record(){
  const prizes=list('prizes',toys),caught=list('bays',bays)
  const saved={
   crane:prizes.length?prizes.join(' · '):null,
   pins:caught.length?'Bays   '+caught.map(n=>'ABCDE'[bays.indexOf(n)]).join(' · '):null,
   caps:data.plays?'Closest to centre · '+data.best:null,
   skip:data.plays?'Best · '+data.best+' skips  /  '+data.farthest+' m':null
  }
  note.textContent=saved[id]||''
 }
 function receive(e){
  if(closed||e.source!==frame.contentWindow||!e.data)return
  const {cabinet:action,value:v}=e.data
  if(action==='pause34'){Pause34.open();return}
  if(action==='leave'){exit();return}
  function add(key){data[key]=(Number(data[key])||0)+1}
  if(id==='crane'&&action==='catch'&&toys[v]){
   add('catches')
   data.prizes=[...new Set([...list('prizes',toys),toys[v]])]
   data.last=toys[v]
  }else if(id==='crane'&&action==='drop')add('plays')
  else if(id==='pins'&&action==='land'&&bays[v[0]]){
   add('plays')
   data.last=bays[v[0]]
   data.bays=[...new Set([...list('bays',bays),data.last])]
   data.best=Math.max(data.best||0,v[1])
  }else if(id==='caps'&&action==='round'){
   add('plays')
   if(!v[2]&&v[0]<v[1])add('wins')
   data.last=v.slice(0,2)
   data.best=Math.min(data.best??Infinity,v[2]?Math.min(v[0],v[1]):v[0])
  }else if(id==='caps'&&action==='dual')data.dual=!!v
  else if(id==='skip'&&action==='splash'){
   add('plays')
   data.last=v
   data.best=Math.max(data.best||0,v[0])
   data.farthest=Math.max(data.farthest||0,v[1])
  }else return
  record()
  save()
 }
 function escape(e){
  if(!closed&&e.key==='Escape'){
   e.preventDefault();e.stopImmediatePropagation();exit()
  }
 }
 activityTools22(back,{muted,level:volume,sound:api.sound},silent=>{
  options.muted=silent
  frame.contentWindow?.postMessage({cabinet:'mute',value:silent},'*')
  frame.focus()
 })
 back.onclick=()=>exit()
 frame.onload=()=>{if(!closed)frame.focus()}
 record()
 window.addEventListener('message',receive)
 window.addEventListener('keydown',escape,true)
 panel.append(frame)
 host.replaceChildren(panel)
 return ()=>{
  if(closed)return
  closed=true
  window.removeEventListener('message',receive)
  window.removeEventListener('keydown',escape,true)
  frame.contentWindow?.postMessage({cabinet:'leave'},'*')
  panel.remove()
 }
}
