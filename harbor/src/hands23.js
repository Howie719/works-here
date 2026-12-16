// One-line encounters. Use the same marks for the same verb on every object.
function controls23(long=false){
 if(matchMedia('(pointer:coarse)').matches)return long?'Left thumb · walk   /   Right · look   /   Tap · use':'Left to walk   ·   Right to look   ·   Tap to use'
 return long?'WASD · Z slow · Shift quick · Drag or arrows to look · E use · M map · Esc back':'WASD   ·   Drag to look   ·   E to use'
}
function voyageMark23(n){
 const x=8+Math.min(n,20)*3
 return '<svg viewBox="0 0 83 36" width="83" height="36" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path opacity=".7" d="M4 25 q3 4 6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0"/><path stroke-width="1.55" d="M76 20l1-11 3 10m-5-8h6M77 7h2"/><path transform="translate('+x+' 22)" fill="currentColor" d="M-7-4L7-6L4-1H-4ZM-4-6V-9H1V-7M-2-9V-12"/></svg>'
}
function restMark23(button,id,time){
 const q={dawn:'M9 9L14 3L19 9M14 3V15',evening:'M9 10L14 16L19 10M14 4V16',late:'M18 3A10 10 0 1 0 25 18A12 12 0 0 1 18 3Z'}[id]
 return button(id,'<svg viewBox="0 0 29 29" fill="none" width="24" height="24" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="'+q+(id==='late'?'':' M2 23H26M6 23A8 8 0 0 1 22 23')+'"/></svg>'+time,'aria-label="Rest until '+time+'"')
}
function swatch23(button,id,name){
 return button('rag-'+id,'<svg width="46" height="44" viewBox="0 0 46 44" aria-hidden="true"><path d="M8 3L41 7L37 43L35 39L30 41L24 38L19 40L6 36L3 38Z" stroke="#bfc8bb" fill="'+(id==='sun'?'#e2be84':'#405e9f')+'"/><path stroke="'+(id==='sun'?'#6c5849':'#c3d8e5')+'" stroke-width="1.8" fill="none" d="M7 30l30 4m-30-1 27 4M13 5l-3 29M27 13l5 7-6 5-6-6zM24 18l3 2"/></svg>','aria-label="Tie '+name+'"')
}
function mark23(button,k,verb,label,inside=''){
 return button(k,inside||reach22(verb),'class="verb23" aria-label="'+escapeText(label)+'"')
}
// A two-sided impression. A drag turns the actual leaf; a tap flips it too.
function impression23(canvas,print){
 const g=canvas.getContext('2d'),w=canvas.width,h=canvas.height
 let x0,y0,delta=0,back=false
 const tilt=(a,b=0)=>{
  canvas.style.transform='perspective(950px) rotateZ(-4deg) rotateY('+a+'deg) rotateX('+b+'deg)'
 }
 function draw(){
  g.clearRect(0,0,w,h)
  g.save()
  if(back){g.translate(w,0);g.scale(-1,1)}
  saltPrint(g,w,h,print)
  g.restore()
  if(back){
   g.fillStyle='rgba(223,215,184,.89)';g.fillRect(0,0,w,h)
   g.fillStyle='#284e52'
   g.save();g.translate(112,142);g.rotate(-.19)
   g.font='32px Voice';g.fillText('Fish St.',25,8)
   g.lineWidth=2.5;g.strokeStyle='#284e52'
   g.beginPath();g.moveTo(0,28);g.quadraticCurveTo(65,15,163,23);g.stroke()
   g.restore()
   g.translate(436,107);g.rotate(.14)
   g.strokeStyle=g.fillStyle='#487a70'
   for(let r of [53,49]){g.beginPath();g.arc(0,0,r,.1,6.1);g.stroke()}
   g.lineWidth=4.2;g.beginPath()
   for(let i=0;i<3;i++){g.moveTo(-34,3+9*i);g.bezierCurveTo(-17,-10+9*i,16,17+9*i,34,3+9*i)}
   g.stroke();g.font='bold 20px WharfText';g.textAlign='center';g.fillText('S P',0,-12)
   g.resetTransform();g.textAlign='start'
  }
  const tone=g.createLinearGradient(0,0,w,h*.33)
  for(const [f,c] of [[0,'#06243022'],[.47,'#eaf2dd13'],[.49,'#392a202b'],[.496,'#fffee958'],[.57,'#d9e6bc05'],[1,'#07272d44']])tone.addColorStop(f,c)
  g.fillStyle=tone;g.fillRect(0,0,w,h)
  let seed=132
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  for(let i=0;i<7000;i++){
   g.fillStyle=i%2?'#fff5d72c':'#11293218'
   g.fillRect(w*rand(),h*rand(),3.8*rand(),1.7*rand())
  }
 }
 const turn=()=>{back=!back;play('folio');draw();tilt(4);canvas.setAttribute('aria-pressed',String(back))}
 canvas.onpointerdown=e=>{
  x0=e.clientX;y0=e.clientY;delta=0;canvas.setPointerCapture(e.pointerId)
 }
 canvas.onpointermove=e=>{
  if(!canvas.hasPointerCapture(e.pointerId))return
  delta=(e.clientX-x0)/canvas.getBoundingClientRect().width
  if(!reduce)tilt(Math.max(-65,Math.min(65,delta*122)),Math.max(-18,Math.min(18,(y0-e.clientY)*.28)))
 }
 canvas.onpointerup=e=>{
  if(Math.abs(delta)>.17||Math.hypot(e.clientX-x0,e.clientY-y0)<6)turn()
  else tilt(4)
 }
 canvas.onpointercancel=()=>tilt(4)
 canvas.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!e.repeat)turn()}}
 draw();tilt(4)
}
