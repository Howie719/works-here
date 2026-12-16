// Manual movement. The player supplies a direction and holds it; tapping a
// destination, zooming or reading a map never supplies a route.
let saltGround={boat:{},sail:1,gate:false}
const atSea=()=>saltGround.sail<1
const deckPlace=a=>!!a&&a.z>=17&&Math.abs(a.x)<10
// Additional footprints measured on the assembled geometry, before batching.
// [west,north,east,south] in the same frame as eastBuildings. Both a shoulder
// sweep and a sight line must clear the repair-room walls and street pillars.
const saltWalls=[
 [-10.42,-3.445,-5.42,1.945],[-10.42,1.835,-5.42,7.195],
 [-10.165,-23.13,-5.135,-18.13],[-10.42,-23.275,-5.42,-17.885],[-10.42,-33.80,-5.42,-28.405],
 [-11.87,-11.2,-11.67,-1.2],[-10.275,-9.895,-5.825,-9.705],
 [-11.90,-1.96,-5.70,-1.72],[-5.64,-3.64,-5.32,-3.32],[-5.64,-9.08,-5.32,-8.76],
 [-8.91,-9.61,-8.745,-8.82],[-5.94,-9.82,-5.773,-9.028],[-5.178,1.997,-4.92,2.763],
 [-20.63,-35.15,-20.58,-33.75],
 [-5.33,1.49,-5.17,1.63],[-5.33,-18.35,-5.17,-18.20],[-5.33,-28.86,-5.17,-28.73]
]
function saltSight(x,z,X,Z){
 if(x>50&&typeof tide33Sight==='function'&&!tide33Sight(x,z,X,Z,saltGround.boat))return false
 if(x>50&&typeof grove33Sight==='function'&&!grove33Sight(x,z,X,Z,saltGround.boat))return false
 if(typeof district32Sight==='function'&&!district32Sight(x,z,X,Z,saltGround.journey))return false
 const u=X-x||1e-10,v=Z-z||1e-10
 for(const [a,b,c,d] of saltWalls){
  const x0=(a-x)/u,x1=(c-x)/u,z0=(b-z)/v,z1=(d-z)/v
  if(Math.max(0,Math.min(x0,x1),Math.min(z0,z1))<Math.min(1,Math.max(x0,x1),Math.max(z0,z1)))return false
 }
 return true
}
// Radius includes clearance for a shoulder. Tubs are small enough to walk
// around, but are solid, just like the masts, posts and pier furniture.
const saltRounds=[

 [-4.70,6.13,.625],[-3.89,-3.08,.62],[-4.86,-18.55,.62],[-2.2,-30,.72],[2.63,-30.1,.72],[-.945,-30.37,.72],
 [-14.43,-16.94,.64],[-18.54,-12.06,.60],[9.92,-16.8,.62],[-20.96,-17.23,.53],
 [2.28,5.22,.31],[-2.22,-16.49,.31],[2.74,-23.4,.31],
 [3.72,-2.62,1.22],[-4.28,2.5,.69],[15.1,-8.24,.48],[15.17,-8.87,.42],
 ...[5.84,-3.36,-10,-19.6,-27].map(z=>[5.48,z,.38])
]
function saltFurniture(x,z){
 for(const [a,b,c,d] of saltWalls){
  if(x<a-.235||x>c+.235||z<b-.235||z>d+.235)continue
  const dx=Math.max(a-x,0,x-c),dz=Math.max(b-z,0,z-d)
  if(dx*dx+dz*dz<.235*.235)return true
 }
 for(const [a,b,r] of saltRounds)if((a-x)*(a-x)+(b-z)*(b-z)<r*r)return true
 return false
}
function saltFree(x,z){
 if(!Number.isFinite(x+z))return false
 if(atSea()&&z<17.28)return false
 if(x>24.1)return !atSea()&&ferryFree(x,z,saltGround.boat)
 if(z<=6.92&&saltFurniture(x,z))return false
 if(saltGround.clerk3&&Math.hypot(x-8.53,z+15.81)<.54)return false
 if(Math.abs(x-.615)<1.29&&z> -30.316&&z< -28.836)return false
 if(x>=5.54&&x<=23.4&&z<=-17.7&&typeof district32Free==='function')return district32Free(x,z,saltGround.journey)
 if(x>=5.54&&z>=-11&&z<=7){
  // Six folded leaves still project into each side of the open passage.
  if(saltGround.gate&&Math.abs(z-1.695)>.49&&Math.abs(z-1.695)<1.14&&
      (Math.abs(x-8.39)<.30||Math.abs(x-12.81)<.30))return false
  return eastFree(x,z,saltGround.gate,ferryHome(saltGround.boat))
 }
 if(x<=-5.25&&z< -18.1)return lanternFree(x,z)&&Math.hypot(x+16.88,z+31.65)>.62

 if(!((z>=17.28&&z<=24.95&&Math.abs(x)<8.49&&!(Math.abs(x)>3&&z>20.59&&z<21.83))||
 (z>=6.22&&z<17.36&&Math.abs(x)<1.21)||
 (z>=-31.29&&z<=6.63&&x> -5.25&&x<5.54)||
 (z>=-17.4&&z<=-11.72&&x>=-22.06&&x<=15.51)||
 (x>=-11.36&&x<=-4.4&&z>=-9.43&&z<=-2.23)||
 (x>=-11.36&&x<-10.11&&z>=-11.85&&z<=-8.79)))return false
 if((z>22.25&&z<22.75&&Math.abs(x)>1.9&&Math.abs(x-2.32*Math.round(x/2.32))<.34))return false
 if(z>=17.28){
  if(Math.hypot(Math.abs(x)-7.8,z-17.56)<.33||Math.hypot(Math.abs(x)-1.59,z-17.16)<.37)return false
 }
 if(z<=6.5&&z>=-31.1){
  if(x< -7.71&&z> -3.97&&z<0)return false
 }
 for(let a of saltPlaces){
  if(a.reach||a.id==='light')continue
  let dx=x-a.x,dz=z-a.z
  if(Math.abs(dx)>2||Math.abs(dz)>2)continue
  const u=dx*Math.cos(a.ry)-dz*Math.sin(a.ry),v=dz*Math.cos(a.ry)+dx*Math.sin(a.ry)
  if(['bell','loom','wake'].includes(a.id)?Math.hypot(dx,dz)<.76:Math.abs(u)<(a.id==='dock'?1.68:1.52)&&Math.abs(v)<(a.id==='press'?.33:a.id==='dock'?1.19:1.05))return false
 }
 return true
}
// Old paths occasionally stopped a few centimetres into a corner's shoulder
// margin. Keep the heading and find the nearest free spot on this pavement.
function saltRestore(view,start){
 for(const field of ['yaw','pitch'])if(!Number.isFinite(view[field]))view[field]=start[field]
 const {x,z}=view
 if(saltFree(x,z))return
 if(Number.isFinite(x+z))for(const radius of [.001,.005,.01,.02,.04,.08,.12,.16,.22,.31,.4,.5,.63,.79,.94,1.1,1.3,1.6,1.95,2.4,3]){
  for(let i=0;i<16;i++){
   const a=i*Math.PI/8,X=x+radius*Math.cos(a),Z=z+radius*Math.sin(a)
   if(saltFree(X,Z)){view.x=X;view.z=Z;return}
  }
 }
 const boat=saltGround.boat
 if(!atSea()&&(ferryAway(boat)||boat.moving))Object.assign(view,ferryPosition(boat))
 else Object.assign(view,start)
}
// QA-only reachability check, independent of game input and state updates.
const track21={key:'',cell:new Map,edge:new Map}
function saltPath(from,to){
 if(!Number.isFinite(from.x+from.z+to.x+to.z))return []
 // Reuse the topology, never the route or player position. Throw it away as
 // soon as a real barrier opens, a launch leaves or the gangway comes down.
 const b=saltGround.boat,j=saltGround.journey||{},key=[atSea(),saltGround.gate,b.side,b.moving,b.moving?b.progress:0,j.home,j.cartReady,j.atShelter,j.cartSeen,j.returnedToShelter].join('/')
 if(track21.key!==key){track21.key=key;track21.cell.clear();track21.edge.clear()}
 const cells=track21.cell,edges=track21.edge

 const len=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
 function clear(a,b){
  if(!saltFree(b.x,b.z))return false
  // Probe both sides of the centre line. A diagonal grazing a corner can
  // easily pass between two centre samples while clipping the pavement.
  const d=len(a,b),n=Math.ceil(d/.09)
  if(n<2)return true
  const dx=b.x-a.x,dz=b.z-a.z,ox=.046*dz/d,oz=-.046*dx/d
  for(let j=1;j<n;j++){
   const x=a.x+dx*j/n,z=a.z+dz*j/n
   if(!saltFree(x,z)||!saltFree(x+ox,z+oz)||!saltFree(x-ox,z-oz))return false
  }
  return true
 }
 if(clear(from,to))return [to]
 // Half-metre flood, useful when diagnosing an unreachable landing.
 let todo=[from],seen=new Set(),best=from
 for(let n=0;n<todo.length;n++){
  const c=todo[n]
  if(len(c,to)<len(best,to))best=c
  if(len(c,to)<.42&&clear(c,to)){best={x:to.x,z:to.z,prev:c};break}
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   let x=Math.round(c.x*2)*.5+i*.5,z=Math.round(c.z*2)*.5+j*.5,k=x*2048+z
   if(seen.has(k))continue
   if(!cells.has(k))cells.set(k,saltFree(x,z))
   if(!cells.get(k))continue
   // k uses half metres, so consecutive cells must leave nine free slots
   // for offsets -4 through +4, including the two opposite diagonals.
   const edge=k*32+3*i+j
   if(!n){if(!clear(c,{x,z}))continue}
   else{
    if(!edges.has(edge))edges.set(edge,clear(c,{x,z}))
    if(!edges.get(edge))continue
   }
   seen.add(k);todo.push({x,z,prev:c})
  }
 }
 let points=[]
 for(let c=best;c!==from;c=c.prev){
  if(points.length&&clear(c.prev,points[0]))continue
  points.unshift(c)
 }
 return points
}
async function saltWalk(canvas,state,actions){
 saltGround=state
 const T=THREE,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),gl=pierContext(canvas)
 const ext=gl?.getExtension('WEBGL_debug_renderer_info'),slow=!gl||ext&&/swiftshader|llvmpipe|software/i.test(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL))
 const renderer=gl?new T.WebGLRenderer({canvas,context:gl,alpha:false}):null
 const scene=new T.Scene(),eye=new T.PerspectiveCamera(56,1,.041,410)
 scene.background=new T.Color('#0c192c');scene.fog=new T.FogExp2('#768591',.012)
 const fx=gl?inkPass(renderer):softPier(canvas),H=printShop(1,scene)
 const images={}
 await Promise.all(Object.entries(saltImages).map(async ([key,src])=>{const img=new Image();img.src=src;try{await img.decode();images[key]=img}catch{console.warn('Unable to decode',key)}}))
 window.saltPaint=images
 paintHarbor(H,images,!!gl,!slow)
 const view=state.view,keys=new Set()
 let scopeView=false,glassPower=1,beforeScope=null
 let time=0,kicked={},ring=-20,width=0,height=0,phase=0,prior=0,painted=0
 let dirty=true,moving=false,drag=null,stick=null,focus='',quality=0,hover=null,stride=0,bob=0
 let pose=null,blend=null,baseFov=55,lastInput=0
 const ui=(kind)=>{
  const m=document.createElement('i')
  m.className=kind;m.hidden=true;m.setAttribute('aria-hidden','true')
  canvas.parentNode.append(m);return m
 }
 const thumb=ui('whThumb'),dot=ui('whLook')
 // An icon can be under the first thumb while aiming. Suppress click after
 // a drag or a changed target, also when the browser retargets a touch.
 const pin=document.getElementById('whPin')
 let press=null
 pin?.addEventListener('pointerdown',e=>{
  press={x:e.clientX,y:e.clientY,id:e.pointerId,at:pin.dataset.salt}
 })
 pin?.addEventListener('pointermove',e=>{
  if(press?.id===e.pointerId&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>8)press.moved=true
 })
 pin?.addEventListener('pointercancel',()=>press=null)
 pin?.addEventListener('click',e=>{
  if(e.detail&&press&&(press.moved||press.at!==pin.dataset.salt))e.stopPropagation()
  press=null
 })
 const start={x:.01,z:23.46,yaw:-.07,pitch:-.091},dest=id=>saltPlaces.find(a=>a.id===id)
 saltRestore(view,start)
 const wrap=q=>Math.atan2(Math.sin(q),Math.cos(q))
 const feet=()=>saltHeight(view.z,view.x)
 // Face the person when she is here. Keep the approach position on
 // the public path. At closing time attention returns to the shutter.
 function attention22(a){
  // The conversation follows his hands on the bar. Nothing changes the
  // visitor’s heading, including on a narrow phone in portrait orientation.
  const j=state.journey
  if((a.id==='shelter32'&&j?.cartReady&&!j.atShelter&&!j.cartSeen)||
     (a.id==='station32'&&j?.cartSeen&&!j.returnedToShelter)){
   const person=a.id==='shelter32'?{x:20.76,z:-19.71,y:1.18}:{x:20.77,z:-29.20,y:1.18}
   const limit=.94*Math.atan(Math.tan(eye.fov*Math.PI/360)*width/height)
   const offset=q=>Math.abs(wrap(Math.atan2(q.x-view.x,view.z-q.z)-view.yaw))
   // Keep the locker or umbrella rack available if he is outside the frame.
   return offset(person)>limit&&offset(a)<limit?a:person
  }
  // A person and the counter beside her are both valid ways of opening
  // the conversation. Retain the counter as a target on narrow screens.
  if(a.id==='light'||a.id==='dock'&&actions.north3?.()){
   const person=a.id==='light'?{x:.365,z:-29.45,y:1.06}:{x:8.53,z:-15.81,y:1.28}
   const diff=q=>Math.abs(wrap(Math.atan2(q.x-view.x,view.z-q.z)-view.yaw))
   if(diff(person)<diff(a)+.06||Math.hypot(a.x-view.x,a.z-view.z)>3.19)return person
   return a
  }
  if(a.id==='mei'&&!actions.north3?.())return {x:a.x-.314*Math.cos(a.ry)-.111*Math.sin(a.ry),z:a.z+.314*Math.sin(a.ry)-.111*Math.cos(a.ry),y:1.28}
  if(a.id!=='market'||!actions.marketGuest?.())return a
  return {x:a.x+.36,z:a.z+.86,y:1.27}
 }
 function resize(){
  if(!width||width!==innerWidth||height!==innerHeight){
   width=innerWidth;height=innerHeight;eye.aspect=width/height
   eye.fov=baseFov=scopeView==='seat'?clamp(61+(1.65-eye.aspect)*15,55,78):scopeView?32/glassPower:clamp(55+(1.75-eye.aspect)*13,51,77);eye.updateProjectionMatrix();dirty=true;quality=0
  }
 }
 function fidelity(low){
  const cap=low?slow?196000:1340000:slow?850000:2530000
  let ratio=Math.min(Math.sqrt(cap/(width*height)),devicePixelRatio,1.6),W=Math.round(width*ratio),h=Math.round(height*ratio)
  if(W*h!==quality){renderer?.setSize(W,h,false);fx.resize(W,h);quality=W*h}
 }
 function halt(){
  keys.clear();drag=null;stick=null;thumb.hidden=true;hover=null;moving=false
  stride=0;bob=0;dirty=true;canvas.style.cursor='grab'
 }
 function advance(dt){
  const k=s=>Number(keys.has(s))
  view.yaw=wrap(view.yaw+dt*1.47*(k('arrowright')-k('arrowleft')))
  view.pitch=clamp(view.pitch+dt*(k('i')-k('k')),-1.08,.86)
  const f=k('w')+k('arrowup')-k('s')-k('arrowdown'),s=k('d')-k('a')
  const rate=(k('z')?.93:k('shift')?3.68:1.96)/Math.max(1,Math.hypot(f,s))
  let forward=f*rate,side=s*rate
  if(stick?.moved){forward=stick.forward;side=stick.side}
  if(typeof haven3!=='undefined'&&haven3.steer(state.boat,dt,forward,side)){dirty=true;return 0}
  const sin=Math.sin(view.yaw),cos=Math.cos(view.yaw)
  return step(dt*(side*cos+forward*sin),dt*(side*sin-forward*cos))
 }
 function step(dx,dz){
  // Sweep in short substeps, rejecting any transition to a separate floor
  // (e.g. from below the laundry platform onto a far step) before sliding.
  const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.044))
  const clear=(x,z)=>saltFree(x,z)&&Math.abs(saltHeight(z,x)-feet())<.09
  const x0=view.x,z0=view.z
  for(let i=0;i<n;i++){
   if(dx&&clear(view.x+dx/n,view.z))view.x+=dx/n
   if(dz&&clear(view.x,view.z+dz/n))view.z+=dz/n
  }
  dirty=true
  return Math.hypot(view.x-x0,view.z-z0)
 }
 function key(e){
  const k=e.key.toLowerCase()
  if(pose||blend||actions.still())return
  if(k===' '||k==='spacebar'||e.code==='Space'){
   if(e.target?.tagName==='BUTTON')return
   e.preventDefault();e.stopImmediatePropagation()
   if(!e.repeat)halt()
   return true
  }
  if(k==='e'&&focus&&!scopeView){
   // A single E may open the counter. Its listener lives on this very
   // document, so stop the event before activating the outdoor station.
   e.preventDefault();e.stopImmediatePropagation()
   if(!e.repeat)activate(focus)
   return true
  }
  if(['w','s','a','d','i','k','z','shift','arrowup','arrowdown','arrowleft','arrowright'].includes(k)){
   e.preventDefault();e.stopImmediatePropagation()
   if(scopeView&&!['i','k','arrowleft','arrowright'].includes(k))return true
   // Held keys surviving a modal dismissal must not restart movement.
   if(e.repeat&&!keys.has(k))return true
   if(!keys.size&&!stick?.moved)lastInput=performance.now()
   keys.add(k);if(k!=='shift'&&k!=='z')actions.move()
   return true
  }
 }
 const reachable=a=>{
  if(!a||atSea()&&!deckPlace(a)||state.boat.moving&&!state.boat.call)return false
  const {x,z}=view
  const target=attention22(a)
  if(!actions.canGo(a.id)||Math.hypot(x-target.x,z-target.z)>Math.max(a.reach||0,a.id==='light'?4.43:3.10)+.13)return false
  if(!island33(a.id)&&x>=100.26&&z>=42&&typeof gardens31Sight==='function'&&!gardens31Sight(x,z,target.x,target.z,state.boat))return false
  if(!island33(a.id)&&x>50&&typeof upper3Sight==='function'&&!upper3Sight(x,z,target.x,target.z,state.boat))return false
  if(!eastSight(x,z,target.x,target.z,state.gate)||!lanternSight(x,z,target.x,target.z)||!saltSight(x,z,target.x,target.z))return false
  if(a.id==='market'&&x<12.96||a.id==='gate'&&x>8.27)return false
  if(a.id==='loft'&&lanternHeight(x,z)<2.9)return false
  return true
 }
 function activate(id){
  const a=dest(id)
  if(scopeView||pose||blend||!actions.active()||actions.still()||!a?.screen||!reachable(a)||!actions.canGo(id))return
  halt();actions.move();focus=id;actions.save();actions.enter(id)
 }
 function pick(X,Y){
  let best=1e6,id=''
  for(const a of saltPlaces){
   if(!a.screen)continue
   const face=a.atPerson3&&a.id.endsWith('32')||islandIcon33(a.id,state)==='talk'||a.id==='market'&&actions.marketGuest?.()||a.id==='mei'||a.id==='dock'&&actions.north3?.();const dist=Math.hypot(X-a.screen[0],(Y-a.screen[1])*(face?.68:1))
   const range=clamp((a.id.endsWith('32')?.53:face?.5:['bell','press','gate','boarding'].includes(a.id)?.26:.40)*height/a.screen[2],25,face?174:a.id.endsWith('32')?137:105)
   if(dist<=range&&dist/range<best){best=dist/range;id=a.id}
  }
  return id
 }
 function cancel(id){
  if(stick?.id===id){stick=null;thumb.hidden=true}
  if(drag?.id===id)drag=null
  dirty=true
 }
 function readyToLook(){return actions.active()&&!actions.still()&&!pose&&!blend}
 canvas.addEventListener('pointerdown',e=>{
  if(e.button||!readyToLook())return
  const x=e.clientX,y=e.clientY,id=e.pointerId
  const drive=e.pointerType==='touch'&&!scopeView&&x<width*.44&&y>height*.42
  if(drive?stick:drag)return
  actions.move();canvas.focus({preventScroll:true});canvas.setPointerCapture(id)
  const tap={id,x,y,moved:false,hit:pick(x,y)}
  if(drive){
   stick={...tap,forward:0,side:0,r:clamp(Math.min(width,height)*.135,36,66)}
  }else drag={...tap,yaw:view.yaw,pitch:view.pitch}
  dirty=true
 })
 canvas.addEventListener('pointermove',e=>{
  if(!readyToLook())return
  const x=e.clientX,y=e.clientY,id=e.pointerId
  if(stick?.id===id){
   const {r}=stick,dx=x-stick.x,dy=y-stick.y,d=Math.hypot(dx,dy)
   if(!stick.moved&&d<9)return
   if(!stick.moved)lastInput=performance.now()
   stick.moved=true;hover=null;thumb.hidden=false
   const reach=clamp((d-8)/(r-8),0,1),k=reach*(1.35+2.33*reach)/Math.max(.01,d)
   stick.side=dx*k;stick.forward=-dy*k
   const s=.68*r*reach/Math.max(.01,d)
   thumb.style.cssText='left:'+stick.x+'px;top:'+stick.y+'px;width:'+2*r+'px;--tx:'+dx*s+'px;--ty:'+dy*s+'px'
   return
  }
  if(!drag){
   if(scopeView||e.pointerType==='touch')return
   const hit=pick(x,y)
   if(hit!==hover){hover=hit;canvas.style.cursor=hover?'pointer':'grab';dirty=true}
   return
  }
  if(drag.id!==id)return
  const dx=x-drag.x,dy=y-drag.y
  if(!drag.moved&&Math.hypot(dx,dy)<5)return
  drag.moved=true;hover=null
  const gain=scopeView?.61/glassPower:1
  view.yaw=wrap(drag.yaw-gain*dx/Math.min(width*.66,height*.81))
  view.pitch=clamp(drag.pitch+gain*dy/(height*.87),-1.04,.86);dirty=true
 })
 canvas.addEventListener('pointerup',e=>{
  const tap=drag?.id===e.pointerId?drag:stick?.id===e.pointerId?stick:null
  if(!tap)return
  cancel(e.pointerId);actions.save()
  if(tap.moved||scopeView||!tap.hit||!readyToLook()||Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>8)return
  if(tap.hit===pick(e.clientX,e.clientY))activate(tap.hit)
 })
 for(const kind of ['pointercancel','lostpointercapture'])canvas.addEventListener(kind,e=>cancel(e.pointerId))
 canvas.addEventListener('pointerleave',()=>{hover=null;canvas.style.cursor='grab';dirty=true})
 canvas.addEventListener('wheel',e=>{if(!e.ctrlKey)e.preventDefault()},{passive:false})
 window.addEventListener('keyup',e=>{
  const k=e.key.toLowerCase()
  if(!keys.has(k))return
  // Do not lose a short keypress between frames on slower software devices.
  const stamp=performance.now()
  if(!stick?.moved&&readyToLook()&&lastInput>0)advance(clamp((stamp-lastInput)/1000,0,.09))
  lastInput=stamp;keys.delete(k);actions.save()
 })
 window.addEventListener('blur',()=>{halt();actions.save()})
 document.addEventListener('visibilitychange',()=>{if(document.hidden)halt()})
 // Close work is a camera move, never a change in the persisted body position.
 function lean(at,look,yFov,onFrame){
  halt()
  blend={time:performance.now(),position:eye.position.clone(),rotation:eye.quaternion.clone(),fov:eye.fov}
  pose=at?{at,look,yFov,onFrame}:null
 }
 function framePose(now){
  eye.fov=baseFov
  if(pose){
   eye.position.set(...pose.at);eye.lookAt(...pose.look)
   eye.fov=pose.yFov||baseFov
  }
  if(blend){
   const p=reduce?1:clamp((now-blend.time)/265,0,1),w=p*p*(3-2*p)
   eye.position.lerp(blend.position,1-w);eye.quaternion.slerp(blend.rotation,1-w)
   eye.fov+=(blend.fov-eye.fov)*(1-w)
   if(p>=1)blend=null;else dirty=true
  }
  eye.updateProjectionMatrix();eye.updateMatrixWorld()
  pose?.onFrame?.()
 }
 function screenOf(x,y,z){
  const p=new T.Vector3(x,y,z).project(eye)
  return [(1+p.x)*width*.5,(1-p.y)*height*.5]
 }
 function project(now){
  const offset=linerOffset(state.sail)
  // Hold the glasses at the forward rail, clear of their own stand.
  if(scopeView==='ridge')eye.position.set(127.967,9.87,-22.127)
  else if(scopeView==='loweye')eye.position.set(69.746,6.64,53.143)
  else if(scopeView==='seat')eye.position.set(-7.22+offset.x,4.14,21.02+offset.z)
  else if(scopeView)eye.position.set(-7.14+offset.x,4.62,16.81+offset.z)
  else eye.position.set(view.x+offset.x,feet()+1.64+bob,view.z+offset.z)
  const watching=actions.watching(),holding=watching&&width>=760
  eye.rotation.set(view.pitch-(watching&&!holding?.22:0),-view.yaw-(holding?.151:0),0,'YXZ');framePose(now)
  let nearest='',score=Infinity
  for(let a of saltPlaces){
   const aim=attention22(a)
   const p=new T.Vector3(aim.x+(deckPlace(a)?offset.x:0),saltHeight(a.z,a.x)+aim.y,aim.z+(deckPlace(a)?offset.z:0)).applyMatrix4(eye.matrixWorldInverse)
   const d=-p.z
   a.screen=null
   if(scopeView||pose||blend||d<.16||!reachable(a))continue
   p.applyMatrix4(eye.projectionMatrix)
   if(Math.abs(p.x)>.97||Math.abs(p.y)>(a.id==='market'&&actions.marketGuest?.()?1.13:.95))continue
   let x=(1+p.x)*width/2,y=(1-p.y)*height/2
   a.screen=[x,y,d];a.atPerson3=aim!==a
   const alignment=Math.hypot(p.x*width/height,p.y*.75)
   const person=a.atPerson3&&a.id.endsWith('32')||islandIcon33(a.id,state)==='talk'||a.id==='market'&&actions.marketGuest?.()||a.id==='mei'||a.id==='dock'&&actions.north3?.()||a.id==='light'
   const v=hover===a.id?-2:alignment*3+d*.15-(person?.45:0)
   if((person||alignment<(a.id==='market'?1.01:a.id.endsWith('32')?.83:.65)||hover===a.id)&&v<score){nearest=a.id;score=v}
  }
  if(hover&&!dest(hover)?.screen){hover=null;canvas.style.cursor='grab'}
  focus=nearest
  actions.pin(nearest&&dest(nearest),false)
  dot.hidden=!focus||!!hover||!readyToLook()
  if(focus){
   const [x,y]=dest(focus).screen
   dot.classList.toggle('near',Math.hypot(x-width/2,y-height/2)<32)
  }
  if(view.z<6.5&&!state.ashore){state.ashore=true;actions.landed()}
 }
 function tick(now){
  requestAnimationFrame(tick)
  let dt=Math.min(slow?.21:.14,(now-prior)*.001);prior=now
  if(document.hidden)return
  if(actions.pulse(now,dt))dirty=true
  if(!actions.active())return
  resize()
  if(!actions.still()||actions.watching())time+=dt
  const walking=keys.size||stick?.moved
  const stamp=performance.now()
  const d=walking&&!actions.still()&&!pose&&!blend?advance(clamp((stamp-lastInput)/1000,0,dt)):0
  lastInput=stamp
  // Distance, not key state, drives the eye. A blocked foot or a turn
  // supplies no bob. Ease into rest without adding body displacement.
  const stairs=view.z< -34.37&&view.x> -20.5&&view.x< -14.2
  phase+=d*(stairs?8.976:4.56)
  const next=Math.min(1,d/Math.max(.001,dt*2.1))
  stride+=(next-stride)*(1-Math.exp(-dt*16))
  if(stride<.01)stride=0
  bob=reduce?0:stride*(stairs?.027:.015)*Math.sin(phase)
  actions.audio(dt)
  const motion=!!(walking||drag?.moved||stride||blend)
  if(motion!==moving||stride){moving=motion;dirty=true}
  const flowing=atSea()||state.boat.moving||actions.flowing()
  if(!dirty&&now-painted<(flowing?(slow?115:33):reduce?1100:actions.still()&&!actions.watching()?720:slow?330:33))return
  painted=now;dirty=false
  project(now)
  fidelity(slow&&(moving||flowing&&!pose))
  const skyState34=sky34(state)
  scene.fog.density=.0117+.024*skyState34.mist+.0078*skyState34.wet
  scene.fog.color.set('#768591').lerp(new T.Color('#b6cbc7'),skyState34.mist*(.34+.66*calendar21.daylight(state.minute)))
  H.update(reduce?0:time,dt,{...state,...actions.flags(),focus,kicked,ring,reduce,muted,eye:eye.position,ferryHome:ferryHome(state.boat)})
  fx.draw(scene,eye)
  actions.ready(gl)
 }
 requestAnimationFrame(tick)
 return {
  zoom(value){
   halt()
   if(value&&!scopeView){
    beforeScope={yaw:view.yaw,pitch:view.pitch}
    view.yaw=value==='ridge'?-1.839:value==='loweye'?-.774:value==='seat'?-.98:-.67
    view.pitch=value==='ridge'?-.727:value==='loweye'?-.061:value==='seat'?.028:-.045
   }else if(!value&&beforeScope){Object.assign(view,beforeScope);beforeScope=null}
   scopeView=value;glassPower=1;canvas.style.cursor='grab';width=0;dirty=true
  },
  get posture(){return beforeScope},
  magnify(){glassPower=glassPower===1?2:1;width=0;dirty=true;return glassPower},
  lean,project:screenOf,key,activate,halt,kick(id){kicked[id]=time;dirty=true},ring(){ring=time;dirty=true},refresh(){dirty=true},reset(){halt();window.HarborSound?.resetStride?.();Object.assign(view,start);actions.save()},get focus(){return focus},get auto(){return false}}
}
