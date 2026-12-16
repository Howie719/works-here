// Salt Pier. Move through the working book without advancing its clock.
function makeWalk(stage){
 function reachKind(a){
  if(['min','mei','leung','clerk'].includes(a.id))return 'talk'
  if(a.action==='lift'||a.card!=null)return 'lift'
  if(a.id==='key'||a.id==='ice')return 'take'
  if(a.action==='book')return 'read'
  if(a.action==='jam'||(a.action==='crank'&&a.id==='press')||a.id==='roller')return 'turn'
  if(['tray','sails','bay','seal','tower'].includes(a.id))return 'read'
  return 'touch'
 }
 const T=THREE,canvas=document.createElement('canvas')
 const gl=pierContext(canvas)
 stage.dataset.renderer=gl?'webgl':'software'
 const ext=gl&&gl.getExtension('WEBGL_debug_renderer_info')
 const slow=!gl||ext&&/swiftshader|llvmpipe|software/i.test(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL))
 const renderer=gl?new T.WebGLRenderer({canvas,context:gl,alpha:false}):null
 renderer?.setPixelRatio(1)
 const world=new T.Scene(),eye=new T.PerspectiveCamera(52,1,.038,335),fx=gl?inkPass(renderer):softPier(canvas)
 world.background=new T.Color('#194650')
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
 const view={x:0,y:1.65,z:5.35,yaw:0,pitch:-.014},keys=new Set()
 let framing='',H,flags={},c=0,targets=[],labels=[],selected='',travel=null,drag=null
 let w=0,h=0,t=0,prior=0,painted=0,active=true,dirty=true,changed=0,quality=0
 const pinLayer=stage.querySelector('.pins'),lens=stage.querySelector('.lens')
 canvas.setAttribute('aria-label','Harbor view. Drag to turn. Step back with W A S D. Press Home to return.')
 canvas.tabIndex=0
 stage.prepend(canvas)
 const canDraw=()=>active&&document.body.classList.contains('walking')&&!document.hidden
 function intro(){
  // Leave space for the held work sheet, below on phones and to the right on desks.
  const work=!task,tall=h>=w
  const side=work&&!tall?clamp((eye.aspect-1.05)*2.9,.36,1):0
  const dip=work&&tall?Math.atan(.33*Math.tan(eye.fov*Math.PI/360)):0
  return {x:clamp((.93-eye.aspect)*.6,0,.28)+side,y:1.67,z:5.36+clamp((1.58-eye.aspect)*2.72,0,3.25)+side*1.45,yaw:side*.029,pitch:-.017-dip}
 }
 function resize(){
  if(!canDraw())return
  const width=stage.clientWidth,height=stage.clientHeight
  if(!width||!height||width===w&&height===h)return
  const home=!selected&&!travel&&view.z>5&&Math.abs(view.x)<=1.01&&Math.abs(view.yaw)<.06
  w=width;h=height
  eye.aspect=w/h
  eye.fov=Math.max(clamp(51+(1.8-eye.aspect)*10,44,68),Math.min(99,360/Math.PI*Math.atan(.383/eye.aspect)));eye.updateProjectionMatrix()
  if(framing&&target(framing))frame(framing,true)
  else if(home)Object.assign(view,intro())
  quality=0;dirty=true
 }
 function level(low){
  const cap=low?(slow?196000:1320000):slow?1024000:2970000
  const ratio=Math.min(Math.sqrt(cap/(w*h)),devicePixelRatio,1.7)
  const W=Math.round(w*ratio),V=Math.round(h*ratio)
  if(quality!==W*V){
   renderer?.setSize(W,V,false);fx.resize(W,V);quality=W*V
  }
 }
 function load(k,shift){
  H?.dispose()
  H=printShop(k,world)
  H.shift=shift
  H.gl=!!gl
  H.paint=window.saltPaint
  buildBay(H);buildPier(H)
  if(k===1)buildStall(H);else buildSite(H)
  if(k<3)buildLocker(H,2.71,-.16,-.575)
  function actor(id,x,z,angle,show){
   const model=buildPerson(H,id,x,z,angle)
   H.move(model,(t,d,f)=>{model.visible=show(f)})
  }
  actor('min',-1.24,.33,.37,()=>true)
  if(k===1)actor('yan',-2.8,-.99,1.25,f=>f.yan)
  if(k!==1)actor('mei',k===3?1.4:-1.64,k===3?.3:-1.6,k===3?-.5:.7,f=>k===2||f.round===1)
  else actor('mei',-2.72,-.86,1.22,f=>f.mei)
  actor('leung',1.12,-1.18,-.32,f=>f.leung)
  if(k===1){buildMachine(H);buildKey(H)}
  if(k===2)buildDock(H)
  if(k===3)buildTray(H)
  H.bake()
 }
 function target(id){return targets.find(a=>a.id===id)}
 function refresh(v,items,next){
  const first=c!==v,shift=flags.night!==next.night||flags.round!==next.round||H?.paint!==window.saltPaint
  const old=flags
  resize()
  if(first||shift){load(v,v===1?next.night:next.round);c=v}
  targets=items;flags=next
  const guide=task?.pick?'tray':task?.goals[0]?.id||(c<3?'locker':'tower')
  pinLayer.innerHTML=items.map(a=>{
   const match=a.card!=null
   const chosen=match&&hand.first===a.card
   const near=guide===a.id&&!!a.action
   const active=task?.goals.find(g=>g.key===a.action)
   const title=match?'Pick '+a.name:a.action?active?.label||'See slips':'Approach '+a.name
   const hint=title+(active?.cost?' · +'+active.cost+' min':'')+(active?.risk?' · '+active.tip:'')
   const kind=match?'paperPin'+(chosen?' chosen':''):near?'keyPoint':a.action?'sidePoint':''
   const cardMark=chosen?'<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M4 15L11 22L24 5" stroke="currentColor" fill="none" stroke-width="3"/></svg>':reach22('lift')
   return '<button data-point="'+a.id+'" aria-label="'+escapeText(hint)+'" class="'+kind+(active?.risk?' atRisk':'')+'"'+(match?' aria-pressed="'+chosen+'"':'')+'>'+(match?'<i>'+cardMark+'</i>':reach22(reachKind(a)))+'<span>'+escapeText(title)+'</span></button>'
  }).join('')
  labels=Array.from(pinLayer.children)
  if(first||shift||(selected&&!target(selected)))home(true)
  showLens()
  if(first||shift||Object.keys(next).some(k=>old[k]!==next[k])){
   changed=t;dirty=true
  }
  stage.dataset.place=String(c)
  stage.dataset.filled=String(next.stored)
  project()
 }
 function showLens(){
  const a=target(selected)
  lens.hidden=!a
  stage.dataset.focus=a?.id||framing||'pier'
  const tag=c===1&&a?.id==='locker'&&flags.doorNote?doorButton():''
  lens.classList.toggle('tagged',!!tag)
  const direct=a&&(/\+|\d+\s*min\b/i.test(a.verb)||a.action&&task?.goals.some(g=>g.key===a.action&&g.cost))
  lens.innerHTML=a?'<div><b>'+escapeText(a.name)+'</b> '+escapeText(a.info||'')+'</div>'+tag+
    '<button data-activate="'+a.id+'" aria-label="'+escapeText(a.verb||a.name)+'">'+reach22(reachKind(a))+
    '<span'+(direct?' class="commit22"':'')+'>'+escapeText(a.verb||a.name)+'</span></button>':''
  stage.classList.toggle('near',!!a)
  for(let i=0;i<labels.length;i++)labels[i].classList.toggle('aim',itemsAt(i)?.id===selected)
 }
 const itemsAt=i=>targets[i]
 function project(){
  eye.position.set(view.x,view.y,view.z)
  eye.rotation.set(view.pitch,-view.yaw,0,'YXZ');eye.updateMatrixWorld()
  window.HarborSound?.listener?.({x:view.x,z:view.z,yaw:view.yaw})
  const marked=[]
  const working=!!task&&!document.body.classList.contains("folded")
  const over=['#desk .options','#desk .speech','#desk:not(:has(.solo))','#watch','.mast nav','.wander','#places','#toQuay','#whOff'].map(q=>$(q)?.getBoundingClientRect()).filter(r=>r?.width)
  const blocked=(x,y)=>over.some(rect=>x>rect.left-17&&x<rect.right+17&&y>rect.top-17&&y<rect.bottom+17)
  for(let i=0;i<targets.length;i++){
   const a=targets[i],p=new T.Vector3(...a.point).project(eye)
   const paper=task?.pick&&framing==='tray'
   const x=(p.x+1)*.5*w
   let y=(1-p.y)*.5*h
   const b=labels[i]
   b.hidden=!!a.unmarked||p.z>1||p.z<0||x<21||x>w-21||y<20||y>h-57||!!selected
   if(paper&&a.card==null||a.card!=null&&!paper||!paper&&!a.action&&working&&(framing||c===1&&flags.night===1))b.hidden=true
   if(!b.hidden){
    // Maintain distinct touch areas for the two people queued at the kiosk.
    const clear=pick=>marked.every(([X,Y])=>Math.abs(X-x)>=45||Math.abs(Y-pick)>=45)
    if(!clear(y)){
     const alt=[-45,45,-90,90,-135,135].map(d=>y+d).find(q=>q>21&&q<h-60&&clear(q))
     if(alt)y=alt
    }
    if(a.card==null&&blocked(x,y)){b.hidden=true;continue}
    marked.push([x,y])
    a.screen=[x,y]
    b.style.transform='translate('+Math.round(x-20)+'px,'+Math.round(y-20)+'px)'
    b.classList.toggle('leftward',x>w*.62)
   }
  }
 }
 function moveTo(end,now=false){
  dirty=true
  if(now||reduce){Object.assign(view,end);travel=null;project();return}
  travel={start:{...view},end,began:performance.now(),duration:clamp(360+Math.hypot(end.x-view.x,end.z-view.z)*78,400,930)}
 }
 function home(now=false){
  framing='';selected='';keys.clear();showLens();foldWork(false);moveTo(intro(),now)
 }
 function frame(id,immediate=false){
  selected='';keys.clear();showLens();mapOpen(false);foldWork(false)
  const a=target(id)
  if(!a){framing='';stage.dataset.focus='pier';moveTo(intro(),immediate);return}
  if(id==='tray'){
   const deal=traySpots(eye.aspect,passage.round)
   Object.assign(a,deal.tray)
   targets.forEach(obj=>{if(obj.card!=null)Object.assign(obj,deal.tickets[obj.card])})
  }
  if(id==='sails'&&h>=w){
   // The lower line of the timetable must clear the tallest paper prompt.
   const edge=($('#desk .speech')?.getBoundingClientRect().top||h)-12
   const slope=Math.tan(eye.fov*Math.PI/360)
   const cameraHeight=clamp(1.47-(.68-edge/h)*3.5,.93,1.47)
   const pitch=Math.min(-.16,Math.atan2(.20-cameraHeight,2.47)+Math.atan((2*edge/h-1)*slope))
   const stable=framing===id
   framing=id;stage.dataset.focus=id
   moveTo({x:0,y:cameraHeight,z:-3.54,yaw:0,pitch},immediate||stable)
   return
  }
  if(id==='min'&&c===1&&flags.night>1&&flags.rig){
   // Fit the old paper and its holder between the HUD and dialogue. Use the
   // available pixels, including short phones, zoom and the current line wraps.
   const distance=Math.tan(eye.fov*Math.PI/360)
   const ceiling=w<h?Math.min(.20,88/h):.065
   const floor=Math.min(.88,Math.max(.39,(($('#desk .speech')?.getBoundingClientRect().top||h)-13)/h))
   const hi=Math.atan((1-2*ceiling)*distance),lo=Math.atan((1-2*floor)*distance)
   const yaw=-.51, y=1.43
   for(let r=.94;r<3.4;r+=.035){
    const x=-1.24-r*Math.sin(yaw),z=.33+r*Math.cos(yaw)
    const crown=Math.atan2(1.80-y,r),edge=Math.atan2(1.005-y,r-.494)
    if(crown-edge>hi-lo&&r<3.36)continue
    framing=id;stage.dataset.focus=id
    moveTo({x,y,z,yaw,pitch:(crown-hi+edge-lo)/2},immediate)
    return
   }
  }
  const stable=framing===id
  framing=id;stage.dataset.focus=id
  const [x,y,z,X,Y,Z]=a.cam
  const yaw=Math.atan2(X-x,z-Z)
  const pitch=Math.atan2(Y-y,Math.hypot(X-x,Z-z))-(id==="station"&&h>w?Math.max(0,Math.min(.21,(800-h)/1000)):0)
  // In landscape the lower-right corner is occupied by the hand of tags.
  // Slide sideways to keep both rows of names and both sailing ranks visible.
  const papers=id==='sails'?$('#desk .options')?.getBoundingClientRect():null
  const scale=h/(2*Math.tan(eye.fov*Math.PI/360)*2.44)
  const slide=papers&&papers.top<h*.82?clamp(.94+(w*.5-papers.left)/scale,0,.96):0
  moveTo({x:x+slide,y,z,yaw,pitch},immediate||stable&&!travel)
 }
 function use(id){
  const obj=target(id)
  if(!obj)return
  if(obj.card!=null||obj.action){
   if(dlg.open)return
   if(selected){selected='';showLens();foldWork(false)}
   obj.go()
  }else visit(id)
 }
 function visit(id){
  framing=''

  const a=target(id)
  if(!a)return
  const [x,y,z,X,Y,Z]=a.cam
  const yaw=Math.atan2(X-x,z-Z),pitch=Math.atan2(Y-y,Math.hypot(X-x,Z-z))
  selected=a.id;showLens();mapOpen(false);foldWork(true)
  if(document.activeElement?.matches('button:focus-visible')){
   lens.tabIndex=-1;lens.focus({preventScroll:true})
  }
  moveTo({x,y,z,yaw,pitch})
  // The eye leans to the work surface. The feet stay on the same floor.
 }
 function manual(){
  framing='';stage.dataset.focus='pier'
  if(selected){selected='';showLens()}
  travel=null;dirty=true
  if(!document.body.classList.contains("folded"))foldWork(true)
 }
 function keydown(e){
  if(!canDraw()||dlg.open||e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,select,textarea'))return
  const k=e.key.toLowerCase()
  if(e.defaultPrevented)return
  if(k==='escape'&&selected){e.preventDefault();home();return}
  if(k==='escape'||['w','a','s','d'].includes(k)){e.preventDefault();keys.clear();Coast.exit();return}
  if(k==='home'||k==='r'){home();e.preventDefault();return}
  if(k==='e'&&!e.repeat){
   // E and Enter should operate the same focused tool, even in a folded view.
   if(e.target.matches('[data-point]:not([hidden])')){use(e.target.dataset.point);return}
   if(e.target.matches('[data-fieldplay]')&&e.target.getClientRects().length){e.target.click();return}
   const center=targets.filter((a,i)=>!labels[i].hidden).sort((a,b)=>Math.abs(a.screen[0]-w/2)-Math.abs(b.screen[0]-w/2))[0]
   if(!selected&&task?.pick){if(e.target.matches('.paperPin'))use(e.target.dataset.point);else playHere('look');return}
   if(!selected&&task?.goals.length&&!document.body.classList.contains('folded')){playHere(task.goals[0].key);return}
   if(selected)lens.querySelector('[data-activate]')?.click()
   else {
    const keyPoint=targets.find((a,i)=>labels[i].classList.contains('keyPoint')&&(!labels[i].hidden||!document.body.classList.contains('folded')))
    if(keyPoint||center)use((keyPoint||center).id)
   }
   return
  }
  if(e.target.matches('.paperPin')&&['arrowleft','arrowright'].includes(k)){
   const cards=labels.filter(el=>el.classList.contains('paperPin')).sort((a,b)=>a.getBoundingClientRect().x-b.getBoundingClientRect().x)
   cards[(cards.indexOf(e.target)+(k==='arrowleft'?2:1))%3]?.focus({preventScroll:true})
   play('choice');e.preventDefault();return
  }
  if(!['w','s','a','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k))return
  // Only yield to a panel when it can actually scroll.
  const sheet=e.target.closest('#desk,#places')
  if(sheet&&['arrowup','arrowdown'].includes(k)&&sheet.scrollHeight>sheet.clientHeight)return
  e.preventDefault();manual()
  if(reduce){if(!e.repeat){keys.add(k);advance(.21);keys.clear();project()}}
  else keys.add(k)
 }
 function advance(d){
  const key=k=>Number(keys.has(k))
  view.yaw=clamp(view.yaw+(key('arrowright')-key('arrowleft'))*d*1.46,-1.37,1.37)
  view.pitch=clamp(view.pitch+(key('arrowup')-key('arrowdown'))*d*.86,-.83,.48);dirty=true
 }
 document.addEventListener('keydown',keydown)
 document.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()))
 let slipDrag=null
 function putDown(){
  if(drag?.pin)drag.pin.style.translate=''
  for(const b of labels)b.classList.remove('receiving')
  slipDrag=null;dirty=true
 }
 function slideCard(ev){
  const card=target(drag.pin.dataset.point)?.card
  if(card==null)return
  const ray=new T.Raycaster(),surface=new T.Plane(new T.Vector3(0,1,0),-.895)
  function onBoard(x,y){
   ray.setFromCamera({x:x/w*2-1,y:1-y/h*2},eye)
   return ray.ray.intersectPlane(surface,new T.Vector3())
  }
  const from=onBoard(drag.x,drag.y),to=onBoard(ev.clientX,ev.clientY)
  if(!from||!to)return
  if(!slipDrag)play('lift')
  slipDrag={card,dx:clamp(to.x-from.x,-1,1),dz:clamp(to.z-from.z,-.6,.6)}
  const next=dropSite(card,ev)
  labels.forEach(el=>el.classList.toggle('receiving',el.dataset.point===next?.id))
  dirty=true
 }
 function dropSite(source,ev){
  const dest=targets.filter(a=>a.card!=null&&a.card!==source&&a.screen)
  return dest.find(a=>{
   const box=labels[targets.indexOf(a)].getBoundingClientRect()
   return ev.clientX>=box.left-9&&ev.clientX<=box.right+9&&ev.clientY>=box.top-10&&ev.clientY<=box.bottom+34
  })
 }
 window.addEventListener('blur',()=>{keys.clear();putDown();drag=null})
 // A drag may begin right on top of a marker. Only a tap on the object should activate it.
 let draggedPin=null
 stage.addEventListener('pointerdown',e=>{
  const pin=e.target.closest('[data-point]')
  if(e.button!==0||!e.isPrimary||(!pin&&e.target!==canvas))return
  draggedPin=null
  ;(pin||canvas).setPointerCapture(e.pointerId)
  drag={pin,x:e.clientX,y:e.clientY,yaw:view.yaw,pitch:view.pitch,id:e.pointerId,moved:false}
 })
 stage.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(!drag.moved&&Math.hypot(dx,dy)<5)return
  drag.moved=true
  if(drag.pin?.classList.contains('paperPin')){slideCard(e);drag.pin.style.translate='calc(-50% + '+dx+'px) calc(-50% + '+dy+'px)';return}
  manual()
  view.yaw=clamp(drag.yaw-dx/(h*.92),-1.37,1.37)
  view.pitch=clamp(drag.pitch+dy/h,-.72,.48)
  if(reduce)project()
 })
 stage.addEventListener('pointercancel',e=>{if(e.pointerId===drag?.id){putDown();drag=null}})
 stage.addEventListener('pointerup',e=>{
  if(!drag||e.pointerId!==drag.id)return
  const {pin,moved}=drag;drag=null
  if(pin&&moved)draggedPin=pin
  if(pin&&moved&&pin.classList.contains('paperPin')){
   pin.style.translate=''
   const source=target(pin.dataset.point)?.card
   const destination=dropSite(source,e)
   putDown()
   if(destination&&source!=null){hand.first=source;chooseTicket(destination.card)}
   else play('undo')
   return
  }
  if(moved||pin)return
  if(travel&&task?.pick)return
  const bounds=canvas.getBoundingClientRect(),x=e.clientX-bounds.left,y=e.clientY-bounds.top
  const ray=new T.Raycaster()
  ray.setFromCamera({x:x/w*2-1,y:1-y/h*2},eye)
  if(c===1&&flags.doorNote){
   const note=world.getObjectByName('door-note')
   if(note&&note.parent.visible&&ray.intersectObject(note,false).length){
    if(selected==='locker'||framing==='locker')noteOnDoor()
    else visit('locker')
    return
   }
  }
  const aim=new T.Vector3(),dests=[]
  if(framing==='sails'&&target('sun')?.action&&target('wave')?.action){
   if(ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,0,1),5.984),aim)&&Math.abs(aim.x)<.84&&aim.y>.29&&aim.y<.835){
    const person=aim.y>.56?passage.first:passage.last
    use(person==='min'?'sun':'wave');return
   }
  }
  for(const a of targets){
   if(a.card!=null&&framing!=='tray'||framing==='tray'&&task?.pick&&a.card==null)continue
   if(framing==='sails'&&target('sun')&&['bay','sails'].includes(a.id))continue
   const point=new T.Vector3(...(a.hit||a.point))
   const limits=new T.Box3().setFromCenterAndSize(point,new T.Vector3(...a.size))
   if(ray.ray.intersectBox(limits,aim))dests.push([aim.distanceTo(eye.position),a.id])
  }
  if(dests.length){use(dests.sort((a,b)=>a[0]-b[0])[0][1]);return}
  // Empty pavement is inert. Use the door, Esc or manual input to leave.
 })
 canvas.addEventListener('wheel',e=>{
  e.preventDefault();manual()
  view.pitch=clamp(view.pitch-Math.sign(e.deltaY)*.08,-.83,.48)
 },{passive:false})
 stage.addEventListener('click',e=>{
  const button=e.target.closest('button')
  if(!button)return
  const {point,activate}=button.dataset
  if(point&&e.detail&&button===draggedPin){draggedPin=null;return}
  if(point)use(point)
  if(activate)target(activate)?.go()
 })
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();active=false;notify('Restoring the pier. Your shift is saved.')})
 canvas.addEventListener('webglcontextrestored',()=>{if(!active){active=true;dirty=true;requestAnimationFrame(tick)}})
 new ResizeObserver(resize).observe(stage)
 function tick(now){
  if(!active)return
  requestAnimationFrame(tick)
  const gap=now-prior,d=Math.min(.12,gap*.001);prior=now
  if(!canDraw()||!H||!w)return
  if(dlg.open){keys.clear();if(!dirty)return}
  t+=Math.min(.4,gap*.001)
  if(keys.size)advance(d)
  if(travel){
   let f=reduce?1:clamp((now-travel.began)/travel.duration,0,1)
   f=f*f*(3-2*f)
   for(const k in view)view[k]=travel.start[k]*(1-f)+travel.end[k]*f
   if(f>=1)travel=null
   dirty=true
  }
  const action=travel||drag?.moved||keys.size
  const low=!!slow&&!reduce&&(!!action||t-changed<1.47&&changed>0&&flags.stored)
  const interval=reduce?Infinity:!gl?(t-changed<1.7?82:1350):slow?(t-changed<1.7?168:870):1000/30
  if(!dirty&&now-painted<interval)return
  painted=now;dirty=false
  project();level(low);H.update(t,d,{...flags,reduce,focus:selected||framing,slipDrag,eye:eye.position});fx.draw(world,eye)
 }
 requestAnimationFrame(tick)
 return {refresh,home,visit,frame,invalidate(){dirty=true},get points(){return targets}}
}
