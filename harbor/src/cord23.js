// Shipyard. All grips, rope eyes and guides live in the same frame as the
// actual tool. Only the fitting and the strokes are saved, never the cursor.
const cord23={X:8.22,Y:1.34,Z:3.34,pulse:0,until:0,drag:null,
 knot:[-.084,.026,.202],upper:[.254,.176,.192],lower:[.254,-.176,.192]}
function buildCord23(H){
 const {group:G,box:B,cyl:C,rod:R,torus:O,move:M,sign:S,face:F}=H
 const q=cord23,pi=Math.PI,L=pi/2
 const base=G(H.root,q.X,q.Y,q.Z,-L)
 const ink='#102532',dark='#213844',steel='#658485',enamel='#287575',jade='#65b9a9',
  rust='#844731',brass='#cf975b',light='#efc788',cream='#f4e6bd',rope='#e5c998'
 const disc=(g,x,y,z,r,h,c,n=24)=>{const a=C(g,x,y,z,r,r,h,c,n);a.rotation.x=L;return a}
 const bolt=(g,x,y,z,r=.011,c=brass)=>{
  disc(g,x,y,z,r*1.32,.006,ink,10);disc(g,x,y,z+.006,r,.008,c,7)
  B(g,x,y,z+.0105,r*1.5,.002,.0015,ink).rotation.z=5*x+9*y
 }
 const X=.305,Y=.006
 // Old boat boards, nail holes and grime cast by the wheel mounts.
 B(base,0,0,.012,1.15,.689,.063,ink)
 S(base,0,0,.046,1.147,.681,(g,w,h)=>{
  let seed=162
  const r=()=>((seed=seed*16807%2147483647)/2147483647)
  g.fillStyle='#1e3039';g.fillRect(0,0,w,h)
  for(let j=0;j<7;j++){
   const y=j*h/7
   g.fillStyle=['#6d493c','#795540','#6e4c40','#825441'][j%4];g.fillRect(0,y,w,h/7-3)
   g.fillStyle='#cb94677d';g.fillRect(0,y,w,2)
   for(let i=0;i<120;i++){
    const x=w*r(),v=y+r()*h/7
    g.beginPath();g.strokeStyle=r()>.4?'#321e224f':'#ffddac33';g.lineWidth=.5+1.8*r()
    g.moveTo(x,v);g.bezierCurveTo(x+42,v+3,x+111,v-2,x+124*r()+25,v+2);g.stroke()
   }
  }
  for(let i of [-1,1]){
   const x=w*(.493+i*X/1.147),y=h*.545
   const grad=g.createRadialGradient(x,y,40,x,y,w*.245)
   grad.addColorStop(0,'#0b151ff5');grad.addColorStop(.73,'#101724bc');grad.addColorStop(1,'#14293600')
   g.fillStyle=grad;g.fillRect(0,0,w,h)
  }
 },896,528)
 for(const i of [-1,1]){
  B(base,.555*i,0,.047,.045,.714,.062,dark)
  B(base,.537*i,0,.071,.006,.651,.011,steel)
  B(base,0,.329*i,.059,1.081,.049,.038,dark)
  B(base,0,.315*i,.078,1.044,.003,.004,steel)
  B(base,0,.344*i,.054,1.18,.016,.084,enamel)
  B(base,.455*i,-.825,.017,.039,1.013,.058,dark)
  for(let j=0;j<3;j++){
   B(base,.455*i,-.473-j*.36,.04,.085,.037,.038,steel)
   bolt(base,.455*i,-.473-j*.36,.06)
  }
  for(const j of [-1,1]){
   F(base,[[i*.525,j*.306,.06],[i*.42,j*.306,.06],[i*.525,j*.189,.06]],steel)
   bolt(base,i*.551,j*.321,.079,.012);bolt(base,i*.497,j*.273,.065,.009)
  }
 }
 // A lift bar bridges the two latch pawls. The slotted holes below it reveal travel.
 const bar=G(base,0,.246,.109)
 for(const i of [-1,1]){
  B(base,.091*i,.23,.065,.048,.14,.035,ink)
  B(bar,.091*i,-.032,0,.016,.083,.019,light)
  B(base,.091*i,.203,.13,.049,.02,.022,steel)
  bolt(base,.091*i,.203,.143,.005)
 }
 B(bar,0,0,0,.236,.028,.026,brass);B(bar,0,.011,.013,.221,.003,.004,cream)
 B(bar,0,0,.018,.055,.037,.016,enamel);bolt(bar,0,0,.025,.008)
 B(base,0,.32,.09,.127,.034,.053,ink)
 for(const i of [-1,1]){
  const p=G(base,i*X,Y,0),c=i===1?brass:enamel,edge=i===1?light:jade,hub=i===1?enamel:brass
  // One old fixed gauge behind each take-up drum.
  disc(p,0,0,.069,.205,.036,ink,40)
  disc(p,0,0,.09,.195,.009,dark,40)
  O(p,0,0,.096,.189,.004,steel,40)
  for(let j=0;j<17;j++){
   const a=.19*j-.1,n=G(p,i*.207*Math.sin(a),.207*Math.cos(a),.074)
   n.rotation.z=-i*a;B(n,0,0,0,.005,j%4?.016:.034,.005,j%4?steel:cream)
  }
  const gear=G(p,0,0,.103)
  O(gear,0,0,.013,.145,.024,ink,40)
  O(gear,0,0,.028,.148,.021,c,40)
  O(gear,0,0,.044,.149,.005,edge,40)
  O(gear,0,0,.039,.132,.005,ink,36)
  for(let j=0;j<6;j++){
   const a=G(gear)
   a.rotation.z=j*pi/3+.19*i
   B(a,0,.088,.023,.033,.112,.032,c)
   B(a,-.01,.098,.04,.006,.087,.0026,edge)
   B(a,0,.131,.03,.049,.028,.024,c)
   bolt(a,0,.143,.05,.008,i===1?steel:light)
  }
  disc(gear,0,0,.041,.06,.042,ink)
  disc(gear,0,0,.067,.055,.026,hub)
  O(gear,0,0,.079,.047,.004,i===1?jade:light)
  // Hand-polished pear grips, cold riveted crank and washers.
  B(gear,i*.064,0,.085,.145,.031,.02,i===1?steel:brass)
  disc(gear,0,0,.099,.024,.025,ink,6)
  bolt(gear,0,0,.111,.014,steel)
  const xx=i*.126
  disc(gear,xx,0,.09,.025,.03,dark)
  disc(gear,xx,0,.116,.017,.054,light)
  for(const [z,r0,r1,h,c] of [[.146,.026,.022,.018,rust],[.178,.034,.026,.048,'#ad5a3e'],[.208,.033,.034,.012,'#dc9055'],[.22,.031,.033,.012,'#ad5a3e'],[.229,.024,.031,.006,brass]])
   C(gear,xx,0,z,r0,r1,h,c,14).rotation.x=L
  disc(gear,xx,0,.233,.02,.004,rust)
  bolt(gear,xx,0,.238,.009,light)
  // The ivory stroke makes rotation legible without sound or a HUD.
  F(gear,[[-.012,.15,.05],[.012,.15,.05],[0,.166,.05]],cream)
  M(gear,(t,dt,f)=>{
   const a=f.windlass||{},cross=a.belt==='cross'||f.salvaged
   const rest=f.salvaged?1.06:cross?(+!!a.near + +!!a.far)*.45:a.far?-.33:a.near?.48:0
   const torque=rest+q.pulse*(q.side===1&&!cross?-.47:.45)
   gear.rotation.z=(i===1?.47:-.47)+(cross?i:-1)*torque
   q[i===1?'right':'left']=[i*(X+.126*Math.cos(gear.rotation.z)),Y+xx*Math.sin(gear.rotation.z),.343]
  })
 }
 // Two bronze guide pins, each collar worn back to bright metal.
 for(const sign of [-1,1]){
  const [x,y,z]=sign===1?q.upper:q.lower
  disc(base,x,y,.121,.017,.133,steel,10)
  disc(base,x,y,z,.019,.008,brass,12)
  disc(base,x,y,z+.008,.012,.01,light,12)
  disc(base,x,y,z+.015,.005,.008,ink,6)
 }
 // Twisted flax with diagonal dark flecks. Each span is one articulated chain.
 // Batches are retained and re-posed during a drag, not rebuilt per frame.
 function line(){
  const parts=[]
  for(let j=0;j<21;j++){
   const seg=G(base);M(seg,()=>{});parts.push(seg)
   C(seg,0,0,0,.011,.011,1.09,rope,6)
   B(seg,0,0,.0106,.018,.12,.0013,j%4?'#93633f':'#674536').rotation.z=.21
   B(seg,0,.13,.0107,.015,.087,.0013,'#f7dfa5').rotation.z=.21
  }
  const axis=new THREE.Vector3(0,1,0),dir=new THREE.Vector3()
  let last
  return (start,end,sag,over)=>{
   if(last && last[0]===end[0]&&last[1]===end[1]&&last[2]===end[2]&&last[3]===sag&&last[4]===over)return
   last=[...end,sag,over]
   const at=(k)=>start.map((p,i)=>p+(end[i]-p)*k+4*k*(1-k)*(i===1?-sag:i===2?over:0))
   let a=start
   parts.forEach((seg,j)=>{
    const b=at((j+1)/parts.length)
    dir.set(b[0]-a[0],b[1]-a[1],b[2]-a[2])
    seg.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2)
    seg.scale.y=dir.length();seg.quaternion.setFromUnitVectors(axis,dir.normalize())
    a=b
   })
  }
 }
 const run=line(),back=line(),end=G(base)
 M(end,()=>{})
 O(end,0,0,0,.032,.008,brass,18)
 O(end,0,0,.004,.03,.004,light,18)
 B(end,-.036,0,0,.034,.03,.026,rust)
 for(let i=0;i<3;i++)B(end,-.026-i*.009,0,0,.004,.031,.029,light)
 for(let i of [-1,1]){
  // Rope wraps the fixed arc of the outside groove.
  let a=[i*X,.176,.141]
  for(let j=1;j<=17;j++){
   let t=pi*j/17,b=[i*(X+.173*Math.sin(t)),Y+.17*Math.cos(t),.141]
   R(base,a,b,.011,i<0?rope:'#b89975');a=b
  }
 }
 M(bar,(t,dt,f)=>{
  const a=f.windlass||{}
  const u=Math.min(1,Math.max(0,(q.until-performance.now())/610))
  q.pulse=f.reduce?0:Math.sin(Math.PI*u)
  const cross=f.salvaged||a.belt==='cross',loose=!f.salvaged&&(!a.belt||a.belt==='loose')
  const height=f.salvaged?1:cross?(+!!a.near + +!!a.far)*.5:a.far?0:a.near?.43:0
  bar.position.y=.246+.046*height+.009*q.pulse
  const eye=q.drag||(loose?q.knot:cross?q.lower:q.upper)
  end.position.set(...eye)
  const slack=!cross&&a.far?.151:0
  run([-X,.176,.141],[eye[0]-.042,eye[1],eye[2]],q.drag?.018:loose?.028:.004+slack,cross?.042:.009)
  back([-X,-.164,.141],[X,cross&&!q.drag?.176:-.164,.141],loose||q.drag?.109:.012+slack*.64,.003)
 })
}

function playCord23(d,page,walk,save,exit,hint,flow){
 const a=d.windlass??={belt:'loose',near:false,far:false},q=cord23
 const labels={eye:'Take the rope eye',up:'Upper guide',down:'Lower guide',left:'Turn left grip',right:'Turn right grip',teach:'Ask the shipwright to try',help:'Hint',close:'Step back'}
 const icons={eye:reach22('touch'),left:reach22('turn'),right:reach22('turn'),help:'?',close:'×',teach:reach22('talk')}
 const ring='<svg viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="11" fill="none" stroke="currentColor" stroke-width="1.7" stroke-dasharray="24 4 7 6 19 9"/></svg>'
 const area=document.createElement('div'),msg=document.createElement('span'),parts={}
 const project=([x,y,z])=>walk.project(q.X-z,q.Y+y,q.Z+x)
 let hand=false,drag=null,lesson=0,lastNote,delayed,active=true,justDragged=false
 function say(line){
  clearTimeout(lastNote);msg.textContent=line
  lastNote=setTimeout(()=>{msg.textContent=''},3500)
 }
 const fitted=()=>a.belt==='wrap'||a.belt==='cross'
 const solved=()=>a.belt==='cross'&&a.near&&a.far
 const eye=()=>fitted()?a.belt==='cross'?q.lower:q.upper:q.knot
 const drop=()=>{hand=false;drag=q.drag=null;walk.refresh()}
 function shake(){
  flow(660);q.until=performance.now()+610
 }
 function pick(key){
  clearTimeout(delayed)
  if(key==='close'){exit();return}
  if(key==='help'){
   const clue=(!fitted()||hand)?hand?'Both pins fit.':'The brass eye lifts.':
     a.belt==='wrap'&&a.far?(d.gifts.foundry?'The fish turned its wheels opposite ways.':lesson++?'Try the other pin.':'One turn undoes the other.'):
     solved()?'Two grips. We need a second pair of hands.':a.near?'Try the other grip.':a.far?'The left one, too.':'The two wooden grips turn.'
   say(clue);return
  }
  msg.textContent=''
  if(key==='teach'&&solved()){
   d.salvaged=true;save();drop();exit();play('wind')
   hint('“A landing plate. Under the street.”',3300)
   return
  }
  if(key==='eye'){
   if(hand)drop()
   else{
    hand=true
    q.drag=fitted()?[.052,eye()[1]*.67,.215]:[-.05,.067,.216]
    play('lift')
   }
  }else if((key==='up'||key==='down')&&hand){
   a.belt=key==='up'?'wrap':'cross'
   a.near=a.far=false;play('fit');drop()
  }else if(key==='left'||key==='right'){
   if(hand)drop()
   q.side=key==='left'?-1:1
   if(!fitted()){
    play('turn');say('The rope hangs free.')
   }else{
    shake();play('wind')
    if(key==='left')a.near=true
    else a.far=true
    const slack=a.far&&a.belt==='wrap'
    delayed=setTimeout(()=>{if(active)play(slack?'tuck':solved()?'lock':'turn')},332)
    if(slack)say('The rope goes slack.')
    else if(!solved()&&document.body.classList.contains('assist22'))say('The sling lifts a little.')
   }
  }
  save();walk.refresh();sync()
 }
 function sync(){
  parts.up.hidden=parts.down.hidden=!hand
  parts.teach.hidden=hand||!solved()
  parts.eye.setAttribute('aria-pressed',String(hand))
  parts.eye.setAttribute('aria-label',hand?'Put back':labels.eye)
  area.classList.toggle('lifting',hand)
  render()
 }
 function anchor(key,p,size){
  if(!p)return
  const b=parts[key],[x,y]=project(p)
  b.style.left=x+'px';b.style.top=y+'px'
  if(size)b.style.width=b.style.height=size+'px'
 }
 function render(){
  if(!active)return
  const dz=Math.abs(project([.10,0,.2])[0]-project([0,0,.2])[0])
  const handleSize=Math.max(52,1.65*dz),guideSize=Math.max(44,dz*.94)
  anchor('left',q.left,handleSize);anchor('right',q.right,handleSize)
  anchor('up',q.upper,guideSize);anchor('down',q.lower,guideSize)
  anchor('eye',q.drag||eye(),guideSize)
 }
 area.className='cordScene';page.replaceChildren(area)
 for(const key of Object.keys(labels)){
  const b=parts[key]=document.createElement('button')
  b.type='button';b.dataset.cord=key;b.setAttribute('aria-label',labels[key])
  b.innerHTML=icons[key]||ring
  b.addEventListener('click',e=>{
   e.stopPropagation()
   if(justDragged&&e.detail)return
   pick(key)
   if(key==='eye'&&hand&&!e.detail)parts.up.focus({preventScroll:true})
   if((key==='up'||key==='down')&&!e.detail)parts.left.focus({preventScroll:true})
  })
  area.append(b)
 }
 msg.role='status';area.append(msg)
 function place(e){
  const p=[0,0,.214]
  for(let i=0;i<2;i++){
   const [x,y]=project(p),kx=project([p[0]+.1,p[1],p[2]])[0]-x,ky=project([p[0],p[1]+.1,p[2]])[1]-y
   p[0]=Math.max(-.19,Math.min(.48,p[0]+.1*(e.clientX-x)/kx))
   p[1]=Math.max(-.26,Math.min(.26,p[1]+.1*(e.clientY-y)/ky))
  }
  q.drag=p;walk.refresh()
  for(const k of ['up','down']){
   const [x,y]=project(k==='up'?q.upper:q.lower)
   parts[k].classList.toggle('hooked',Math.hypot(x-e.clientX,y-e.clientY)<Math.max(31,parts[k].offsetWidth*.7))
  }
 }
 const ebtn=parts.eye
 ebtn.addEventListener('pointerdown',e=>{
  if(e.button||drag)return
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false}
  ebtn.setPointerCapture(e.pointerId)
 })
 ebtn.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return
  if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5)return
  if(!drag.moved&&!hand)pick('eye')
  drag.moved=true;place(e)
 })
 ebtn.addEventListener('pointerup',e=>{
  if(!drag||drag.id!==e.pointerId)return
  // A tap must commit on click. Moving the eye on pointerup lets phones
  // dispatch the synthetic click directly onto the pin now underneath it.
  if(!drag.moved){drag=null;return}
  justDragged=true
  place(e);drag=null
  const k=['up','down'].find(v=>parts[v].classList.contains('hooked'))
  if(k)pick(k)
  else{drop();sync()}
  for(const v of ['up','down'])parts[v].classList.remove('hooked')
 })
 ebtn.addEventListener('pointercancel',()=>{drop();sync()})
 area.addEventListener('keydown',e=>{
  if(e.key.startsWith('Arrow')){
   e.preventDefault()
   const k={ArrowUp:hand?'up':'eye',ArrowDown:hand?'down':solved()?'teach':'eye',ArrowLeft:'left',ArrowRight:'right'}[e.key]
   parts[k]?.focus({preventScroll:true})
  }
 })
 area.addEventListener('pointerdown',e=>{justDragged=false;if(e.target===area&&hand){drop();sync()}},true)
 const frame=()=>{
  const aspect=innerWidth/innerHeight
  const dist=Math.min(1.49,Math.max(1.08,.87/Math.max(.4,aspect)+.23))
  const v=Math.max(.896,1.347/aspect)
  walk.lean([q.X-dist,q.Y+.126,q.Z-.038],[q.X-.127,q.Y-.012,q.Z],2*Math.atan(.5*v/(dist-.128))*180/Math.PI,render)
 }
 frame();sync();ebtn.focus({preventScroll:true})
 window.addEventListener('resize',frame)
 page._putDown=()=>{
  active=false;clearTimeout(lastNote);clearTimeout(delayed)
  window.removeEventListener('resize',frame)
  drop();walk.lean();save()
 }
}
