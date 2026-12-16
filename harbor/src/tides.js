// Tickets can be bought for any port. Buildings only enter the model after
// a landing, even if the player spent the entire evening tracing a course.
function tideKnown33(d,i){
 return !i||!!d?.chart33?.ports?.some(a=>a.i===i)
}
function tidePort33(a){
 if(a.kind==='island'||a.kind==='annex'&&a.z<0)return 4
 if(a.kind==='wall'&&a.x===66.9||a.kind==='annex'&&a.z>0)return 3
 return 0
}
// A carved scale model on the pier. Front legs finish on the boards,
// rather than under the table, and a cantilever leaves the walk clear.
function paintBoathouse3(H){
 const {root,box:B,group:G,cyl:C,rod:R,ball:E,move:M}=H
 const p=G(root,19.7,0,1.05)
 const coal='#102b38',slate='#2c4557',jade='#24726e',eau='#658e87',brass='#d19b60',oak='#985e43',ivory='#e3d8b8',lamp='#ffdc8b',clay='#cc6445'
 for(const d of [-1,1]){
  const x=d*1.22
  B(p,x,1.33,-.392,.114,2.66,.126,jade)
  B(p,x,.145,-.392,.16,.29,.16,coal)
  for(let y of [.3,.83,1.5,2.1,2.56])B(p,x,y,-.392,.13,.048,.144,y===1.5?ivory:brass)
  R(p,[x,1.98,-.376],[x,2.484,.507],.041,slate)
  R(p,[x,2.606,-.56],[x,2.464,.61],.048,oak)
  for(const z of [.215,-.29]){
   B(p,x,.443,z,.121,.89,.126,oak)
   B(p,x,.075,z,.136,.15,.142,coal)
   B(p,x,.68,z,.136,.052,.14,jade)
  }
  B(p,x,.285,-.03,.092,.085,.613,jade)
 }
 B(p,0,.251,-.22,2.43,.095,.09,oak)
 B(p,0,2.576,-.415,2.89,.102,.122,slate)
 B(p,0,2.464,.631,2.91,.07,.089,jade)
 for(let k=0;k<26;k++){
  const x=(k-12.5)*.112
  B(p,x,2.587,.044,.112,.039,1.326,k%7===1?'#3d6068':k%3?slate:'#365661').rotation.x=.119
  R(p,[x-.055,2.685,-.611],[x-.055,2.53,.704],.012,eau)
  B(p,x,2.485,.698,.113,.074,.036,k%6<2?ivory:jade)
 }
 for(let x of [-.62,.62])R(p,[x,2.55,-.356],[x,2.284,-.284],.008,coal)
 B(p,0,2.282,-.284,1.36,.071,.118,coal)
 C(p,0,2.236,-.284,.032,.032,1.27,lamp,8).rotation.z=Math.PI*.5
 B(p,0,.843,-.036,2.623,.125,.755,coal)
 B(p,0,.902,-.036,2.638,.055,.766,jade)
 B(p,0,.928,-.036,2.57,.016,.72,'#558787')
 for(let side of [-1,1]){
  B(p,0,.955,-.036+side*.367,2.638,.064,.046,oak)
  B(p,side*1.294,.955,-.036,.051,.064,.693,oak)
  for(let x of [-1.24,-.62,0,.62,1.24])C(p,x,.991,-.036+side*.367,.01,.01,.009,brass,8)
 }
 // The same arch numbers, striped beacon and lantern posts are visible
 // here, on the close-up model, and ahead when leaving the jetty.
 const X=z=>z*.0152,Z=x=>(62.1-x)*.00757-.036
 // A local frame keeps the raised relief entirely within the teak lip.
 const relief=G(p,0,.936*(1-.73),-.036)
 relief.scale.set(.49,.73,.36)
 const projectZ=x=>(62.1-x)*.021
 const projectX=z=>z*.031
 {
 const p=relief,X=projectX,Z=projectZ
 const rz=Z(haven3.solids[0].x)
 const towns=haven3.ports.map((_,i)=>{
  if(!i)return relief
  const g=G(relief)
  return M(g,(t,dt,f)=>g.visible=tideKnown33(f,i))
 })
 for(const a of haven3.solids){
  if(Math.abs(a.z)+a.d/2>81||Math.abs(62.1-a.x)+a.w/2>38.1)continue
  const w=a.d*.029,d=a.w*.021,x=X(a.z),z=Z(a.x)
  const p=towns[tidePort33(a)]
  B(relief,x,.949,z,w,.03,d,slate)
  if(a.x===35.8&&(a.kind==='house'||a.kind==='pier')){
   const room=a.kind==='house'
   if(room){
    B(p,x,1.003,z,w*.94,.08,d*.92,jade)
    B(p,x,1.013,z,w,.008,d*.96,ivory)
    for(let j of [-1,1])B(p,x+.22*j*w,.99,z+.47*d,.017,.024,.008,coal)
    for(let i of [-1,1])for(let j=-2;j<=2;j++)
     B(p,x+i*.475*w,.987,z+j*.164*d,.006,.022,.013,j===0?lamp:slate)
   }else{
    for(let i of [-1,1]){
     B(p,x+i*.3*w,1.003,z,.018,.08,.022,eau)
     for(let j of [-1,1])R(p,[x+i*.3*w,.964,z+j*.47*d],[x+i*.3*w,1.043,z],.005,eau)
    }
   }
   for(let i of [-1,1])B(p,x,1.003,z+i*.47*d,w,.08,.011,room?jade:slate)
  }else if(a.kind==='wall'&&a.x===66.9){
   B(p,x,.97,z,w,.013,d,'#7a8462')
   for(let j=0;j<5;j++)C(p,x,.989+.025*j,z,.035-.003*j,.038-.003*j,.025,j%2?clay:ivory,8)
   C(p,x,1.103,z,.033,.033,.01,coal,8)
   C(p,x,1.122,z,.018,.018,.028,lamp,8)
   C(p,x,1.148,z,.004,.026,.027,jade,8)
   B(p,x+.013,.99,z+.059,.064,.027,.04,oak)
   B(p,x+.013,1.007,z+.059,.07,.009,.046,clay)
  }else if(a.kind==='house'){
   B(p,x,1.016,z,w-.006,.11,d-.014,jade)
   B(p,x,1.079,z,w+.012,.021,d+.008,clay)
   for(let j=-3;j<=3;j++)B(p,x+j*w*.132,1.018,z+d*.49,.032,.05,.011,j===1?lamp:coal)
  }else if(a.kind==='island'){
   B(p,x,.97,z,w-.008,.016,d-.008,'#8f8a63')
   B(p,x,.982,Z(68),.238,.009,.181,ivory)
   B(p,x,.988,Z(68),.212,.008,.158,'#186377')
   for(let j=0;j<4;j++)B(p,x-.077+j*.05,.994,Z(68),.006,.005,.134,eau)
   for(const i of [-1,1]){
    B(p,x+i*.265,1.019,z,.123,.088,.149,ivory)
    B(p,x+i*.265,1.075,z,.152,.031,.174,clay)
    for(let k=-1;k<2;k++)B(p,x+i*.265+k*.03,1.019,z+.078,.014,.048,.01,coal)
   }
   C(p,x,1.054,Z(74),.046,.061,.159,jade,6)
   E(p,x,1.153,Z(74),.052,.032,.052,brass,6)
  }else if(a.kind==='annex'){
   B(p,x,.975,z,w,.023,d,a.z<0?'#b9a470':oak)
   if(a.d>3){
    B(p,x,.998,z,w*.54,.041,d*.65,jade)
    B(p,x,1.024,z,w*.6,.012,d*.72,clay)
   }
  }else if(a.kind==='wall'){
   B(p,x-.031,.976,z,.033,.025,d,'#6b7975')
   for(let j of [-1,1]){
    C(p,x+.02,.993,z+d*.436*j,.005,.008,.06,j<0?clay:jade,6)
    E(p,x+.02,1.028,z+d*.436*j,.008,.009,.008,lamp,6)
   }
  }else if(a.kind==='rock'){
   C(p,x,.985,z,.004,.006,.05,clay,6)
   E(p,x,1.013,z,.006,.007,.006,ivory,6)
   for(let i of [-1,1])B(p,x+w*i*.2,.971,z+d*i*.13,w*.47,.025+.008*i,d*.55,i<0?slate:eau)
  }else B(p,x,.967,z,w*.99,.013,d*.96,a.kind==='skiff'?ivory:oak)
 }
 const [west,middle,east]=haven3.solids.filter(q=>(q.kind==='house'||q.kind==='pier')&&q.x===35.8)
 const cx=X((west.z+east.z)*.5),length=X(east.z-west.z)+.076
 const gap0=X((west.z+middle.z)*.5),gap1=X((middle.z+east.z)*.5)
 const glen=X(middle.z-west.z)+.061
 B(p,cx,1.053,rz,length,.022,.141,slate)
 for(const z of [rz+.067,rz-.067]){
  B(p,cx,1.062,z,length,.008,.014,clay)
  B(p,cx,1.087,z,length,.005,.006,ivory)
  for(let k=-8;k<=8;k++)B(p,cx+k*(length-.02)/16,1.073,z,.005,.025,.006,jade)
 }
 B(p,gap0,1.094,rz,glen,.061,.098,'#517779')
 B(p,gap0,1.127,rz,glen+.018,.014,.112,slate)
 for(let j=-5;j<=5;j++)B(p,gap0+j*glen*.085,1.099,rz+.052,.022,.023,.008,j===2?lamp:coal)
 for(const [i,x] of [gap0,gap1].entries()){
  B(p,x,1.056,rz+.077,.061,.046,.013,coal)
  H.sign(p,x,1.056,rz+.085,.057,.039,(q,w,h)=>{
   q.fillStyle=ivory;q.font='bold 48px WharfText';q.textAlign='center'
   q.fillText('0'+(i+1),w*.5,h*.79)
  },96,64)
 }
 }
 const eastern=haven3.ports.map((_,i)=>{
  if(!i)return p
  if(i===3||i===4)return null
  const g=G(p)
  return M(g,(t,dt,f)=>g.visible=tideKnown33(f,i))
 })
 for(const s of [-1,1]){
  B(p,0,.942,-.036+s*.312,2.526,.018,.054,oak)
  B(p,0,.952,-.036+s*.29,2.517,.007,.009,brass)
  for(let i=-17;i<=17;i++){
   const x=i*.072,z=-.036+s*.313
   if(haven3.ports.some(a=>Math.abs(X(a.z)-x)<.094&&Math.abs(Z(a.x)-z)<.1)||Math.abs(x)>1.21)continue
   const h=.031+Math.cos(i*1.91)*.021
   const block=eastern[s<0?(i<-6?2:i>8?5:1):0]
   B(block,x,.950+h*.5,z,.057,h,.038,jade)
   B(block,x,.954+h,z,.063,.011,.045,i%3?brass:clay)
  }
 }
 for(const a of haven3.ports){
  const x=X(a.z),z=Z(a.x)
  B(p,x,.954,z,.046,.037,.034,brass)
  C(p,x,.999,z,.011,.011,.076,coal,6)
  E(p,x,1.049,z,.018,.021,.018,lamp,7)
 }
 const boat=G(p,X(1.8),.949,Z(27.4))
 boat.scale.set(.77,.9,.76)
 B(boat,0,0,0,.058,.027,.084,clay)
 B(boat,0,.019,0,.063,.014,.09,ivory)
 B(boat,0,.034,.007,.048,.031,.054,jade)
 B(boat,0,.056,.007,.054,.016,.061,brass)
 for(let i of [-1,1])B(boat,i*.012,.035,.035,.014,.013,.006,coal)
 M(boat,(t,dt,f)=>{
  const pt=f.game?.tides?.course3?.at(-1)||haven3.ports[0]
  boat.position.set(X(pt.z)+.054,.949+(f.reduce?0:.002*Math.sin(1.4*t)),Z(pt.x))
 })
}
// The water and the fender radius do not change when a user rotates
// the phone, resizes a window, or puts the model down and returns later.
let chartClearance3
function draught3(sea){
  if(chartClearance3)return chartClearance3
  const mask=document.createElement('canvas')
  const b=sea.bounds,scale=4
  mask.width=Math.round((b.x1-b.x0)*scale)
  mask.height=Math.round((b.z1-b.z0)*scale)
  const mm=mask.getContext('2d'),pixels=mm.createImageData(mask.width,mask.height)
  for(let z=0;z<mask.height;z++)for(let x=0;x<mask.width;x++){
   if(sea.free((x+.5)/scale+b.x0,(z+.5)/scale+b.z0))continue
   const i=(mask.width*z+x)*4
   pixels.data[i]=15;pixels.data[i+1]=37;pixels.data[i+2]=47;pixels.data[i+3]=(x+z)%8===0?60:105
  }
  mm.putImageData(pixels,0,0)
  chartClearance3=mask
  return mask
}
// The skiff rides the same water in the model and under the pier. Convert a
// stroke to a sequence of swept, navigable chords; no grid or target puzzle.
function mountTides(host,api){
 const basin=document.createElement('section')
 basin.className='tideBench3'
 const button=(key,label,shape)=>'<button type="button" data-tin="'+key+'" aria-label="'+label+'"><svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"><path d="'+shape+'"/></svg></button>'
 basin.innerHTML='<canvas tabindex="0" role="application" aria-label="Plot a crossing. Drag the skiff or tap the water. Arrow keys steer. Backspace retraces. Enter hands the chart to the boat. Escape leaves."></canvas>'+
   '<button type="button" data-tin="tilt" aria-pressed="false" aria-label="Lower the view · V" title="Lower the view · V"></button>'+button('exit','Leave','M7 7l18 18m0-18L7 25')+'<div class="tideFeet3">'+button('undo','Back one stroke','M13 5l-9 8 9 8M5 13h13q12 0 9 9-2 6-11 5')+
   button('reset','Return to Salt Pier','M4 15a12 12 0 1 0 4-8L4 11m0-8v8h9')+
   '<p aria-live="polite"></p>'+button('wind','Use this route','M4 16l7 8 17-17')+'</div>'
 host.appendChild(basin)
 const btn=k=>basin.querySelector('[data-tin="'+k+'"]'),note=basin.querySelector('p')
 const canvas=basin.querySelector('canvas'),scene=document.createElement('canvas')
 const ctx=canvas.getContext('2d'),d=api.data,sea=haven3
 const ports=sea.ports,distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
 const xy=({x,z})=>({x,z})
 const start=xy(ports[0]),last=()=>track[track.length-1]
 const clear=(a,b)=>sea.clear(a.x,a.z,b.x,b.z)
 const atPier=()=>ports.slice(1).find(a=>distance(a,last())<.01)
 const sound=name=>{if(!api.muted)api.play(name)}
 function valid(path){
  return Array.isArray(path)&&path.length>0&&path.length<1025&&path.every((p,i)=>p&&Number.isFinite(p.x+p.z)&&sea.free(p.x,p.z)&&(!i?distance(p,start)<.01:clear(path[i-1],p)))
 }
 let track=valid(d.working3)?d.working3.map(xy):valid(d.course3)?d.course3.map(xy):[start]
 let pointer=null,undo=[],near=null,blocked=false,closed=false,frameID=0,lastPaint=-100,dirty=true
 let w,h,unit,wide,ratio,dx=0,dy=0,overscan=1
 let goal='',lastStop=-1000
 const checkpoint=()=>{
  if(!undo.length||distance(undo.at(-1).at(-1),last())>.001)undo.push(track.slice())
  if(undo.length>40)undo.shift()
 }
 function inform(msg=''){
  const to=atPier()
  goal=to?.id||''
  basin.dataset.destination=goal
  btn('wind').disabled=!to
  btn('reset').disabled=track.length<2
  btn('undo').disabled=undo.length===0&&track.length<2
  const line=msg||(to?to.name+' · Keep this route?':blocked?'Too close to shore.':track.length===1?'Push the skiff to a pier.':'Pull back to redraw.')
  if(note.textContent!==line)note.textContent=line
  if(to)btn('wind').setAttribute('aria-label','Use the route to '+to.name)
  dirty=true
 }
 function persist(){
  d.working3=track.map(xy)
  api.save()
 }
 function publish(){
  const to=atPier()
  if(!to||closed||!valid(track))return
  const checked=track.map(xy)
  if(sea.route(api.shore,checked)===false){inform('Call the boat back to Salt Pier.');return}
  d.course3=checked;d.working3=checked.map(xy)
  const metres=track.reduce((v,p,i)=>i?v+distance(p,track[i-1]):0,0)
  api.publish('Salt Pier – '+to.name,Math.round(metres)+' m by skiff.')
  sound('handoff')
  api.exit()
 }
 function edit(action){
  if(closed)return
  if(action==='exit'){
   pointer=null;persist();api.exit();return
  }
  if(pointer!=null)return
  if(action==='wind'){publish();return}
  if(action==='tilt'){recline();return}
  if(action==='reset'){checkpoint();track=[start]}
  else if(action==='undo'){
   if(undo.length)track=undo.pop()
   else if(track.length>1)track.pop()
  }else return
  near=null;blocked=false;inform();persist();sound('looseHemp')
 }
 function pull(to,retrace=true){
  // Keep backtracking local. A boat taking the long way round must also
  // be able to cross its own wake without losing its earlier turns.
  const a=last()
  if(retrace&&track.length>1){
   const b=track[track.length-2],h2=distance(a,b)**2
   const t=((to.x-a.x)*(b.x-a.x)+(to.z-a.z)*(b.z-a.z))/h2
   const back={x:a.x+t*(b.x-a.x),z:a.z+t*(b.z-a.z)}
   if(t>.001&&distance(to,back)<Math.min(.78,distance(to,a)*.64)){
    if(t>=.92||distance(to,b)<.44)track.pop()
    else track[track.length-1]=back
    return true
   }
  }
  if(track.length>=1024)return false
  if(distance(to,a)<.02)return true
  if(!clear(a,to))return false
  // Short, nearly collinear segments are disposable only if removing one
  // leaves the entire boat's swept area navigable.
  const b=track[track.length-2]
  if(b){
   const len=distance(b,to)
   const angle=Math.abs((b.x-a.x)*(to.z-a.z)-(b.z-a.z)*(to.x-a.x))
   if(len<1.72&&len>distance(b,a)&&angle<.063*len&&clear(b,to)){track[track.length-1]=to;return true}
  }
  track.push(to)
  return true
 }
 function aim(target,keyboard=false){
  const a=last()
  // The bridge neighbourhood is only a few pixels wide on phones.
  // A shallow groove guides a fingertip through the selected opening.
  // Every step still passes through the full-size boat's clearance test.
  if(!keyboard&&Math.abs(target.x-35.8)<5.06)for(let j=0;j<2;j++){
   const u=sea.solids[j],v=sea.solids[j+1],z=(u.z+v.z)/2
   if(Math.abs(z-target.z)<Math.min(2.21,11/unit)&&!sea.free(target.x,target.z,.26)){
    target={x:target.x,z};break
   }
  }
  // Hold a berth when a finger trembles over it. A precise keyboard
  // nudge must still be able to leave and correct the last segment.
  const radius=keyboard?.69:Math.min(2.8,Math.max(1.04,21/unit))
  if(!keyboard&&atPier()&&distance(a,target)<radius*1.08)return
  const wanted=ports.find(p=>distance(a,p)>distance(target,p)&&distance(target,p)<radius)
  const dest=wanted?xy(wanted):target
  const dist=distance(a,dest)
  if(dist<.025)return
  const N=Math.max(1,Math.ceil(dist/.45))
  blocked=false;near=null
  for(let i=1;i<=N;i++){
   const t=i/N,next={x:a.x+(dest.x-a.x)*t,z:a.z+(dest.z-a.z)*t}
   if(!pull(next)){
    // A sweep clipping a post can slide along the edge, never tunnel.
    const q=last()
    let moved=false
    if(distance(q,next)<1.04)for(const edge of [{x:next.x,z:q.z},{x:q.x,z:next.z}]){
      if(distance(q,edge)>.055&&pull(edge,true)){moved=true;break}
    }
    if(moved)continue
    near=next;blocked=true;break
   }
  }
  if(wanted&&!blocked&&distance(last(),wanted)<.55&&distance(last(),wanted)>.0001&&clear(last(),wanted))pull(xy(wanted),false)
  if(!goal&&atPier())sound('kettle')
  if(blocked&&performance.now()-lastStop>900){lastStop=performance.now();sound('looseHemp')}
  inform(track.length>=1024?'Reel in a little.':'')
 }
 // The camera, model and picking ray share one system of metres. The
 // enlargement around the edges lets the tray sit clear of the controls.
 const T=THREE,eye=new T.PerspectiveCamera(32,1,.5,800)
 function project(x,z,y=0){
  const v=new T.Vector3(x,y,z).project(eye)
  return [(1+v.x*overscan)*w*.5+dx,(1-v.y*overscan)*h*.5+dy]
 }
 function unproject(x,y){
  const q=new T.Vector3(((x-dx)*2/w-1)/overscan,(1-(y-dy)*2/h)/overscan,.5).unproject(eye)
  const a=eye.position,k=a.y/(a.y-q.y)
  return {x:a.x+k*(q.x-a.x),z:a.z+k*(q.z-a.z)}
 }
 // The entry animation scales the entire desk. Keep the layout in CSS
 // pixels and invert the *current* screen transform for each stroke.
 const cursor=e=>{
  const q=canvas.getBoundingClientRect()
  return unproject((e.clientX-q.left)*w/q.width,(e.clientY-q.top)*h/q.height)
 }
 let tap=null
 canvas.onpointerdown=e=>{
  if(closed||e.button!==0||!e.isPrimary||pointer!=null)return
  canvas.setPointerCapture(e.pointerId);canvas.focus({preventScroll:true})
  pointer=e.pointerId;dirty=true;checkpoint()
  tap=cursor(e)
  if(distance(tap,last())>Math.max(1.04,13/unit)){aim(tap);tap=null}
  canvas.style.cursor='grabbing'
 }
 canvas.onpointermove=e=>{
  if(pointer===e.pointerId){
   tap=null
   const samples=e.getCoalescedEvents?.()
   if(samples?.length)for(const sample of samples)aim(cursor(sample))
   else aim(cursor(e))
  }
  else if(pointer==null)canvas.style.cursor=distance(last(),cursor(e))<2.6?'grab':'crosshair'
 }
 canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
  if(pointer!==e.pointerId)return
  // A deliberate tap near the bow should still steer a very short leg.
  // Keep the larger acquisition area when grabbing the hull to drag.
  if(tap&&e.type==='pointerup'&&distance(tap,last())>1.04)aim(tap)
  tap=null;pointer=null;dirty=true;persist();canvas.style.cursor='grab'
 }
 function key(e){
  if(closed||e.altKey||e.metaKey||e.ctrlKey||(pointer!=null&&e.key!=='Escape'))return
  const k=e.key
  if(e.target.tagName==='BUTTON'&&(k===' '||k==='Enter'))return
  if(k==='Escape')edit('exit')
  else if(k.toLowerCase()==='v'){if(!e.repeat)edit('tilt')}
  else if(k==='Backspace'||k==='z')edit('undo')
  else if(k==='Home'||k==='Delete')edit('reset')
  else if(k==='Enter'||k===' ')edit('wind')
  else if(['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(k)){
   if(e.repeat&&atPier()){e.preventDefault();e.stopPropagation();return}
   if(!e.repeat)checkpoint()
   const u=Number(k==='ArrowRight')-Number(k==='ArrowLeft'),v=Number(k==='ArrowDown')-Number(k==='ArrowUp')
   const a=last(),step=e.shiftKey?.33:e.repeat&&a.x>44?1.89:1
   aim({x:a.x+step*(wide?-v:u),z:a.z+step*(wide?u:v)},true)
  }else return
  e.preventDefault();e.stopPropagation()
 }
 function keyEnd(e){if(e.key.startsWith('Arrow'))persist()}
 document.addEventListener('keydown',key,true)
 document.addEventListener('keyup',keyEnd,true)
 for(const b of basin.querySelectorAll('[data-tin]'))b.onclick=()=>edit(b.dataset.tin)
 if(typeof activityTools22==='function')activityTools22(btn('exit'),api)

 // The permanent relief and the loose boat are separate batches. A thread
 // laid on the water shares their depth buffer and disappears under a bridge.
 const world=new T.Scene(),root=new T.Group(),renderer=softPier(scene)
 world.add(root)
 world.background=new T.Color('#302a28')
 const H=printShop(1,root),{group:G,box:B,face:F,rod:R,cyl:C,ball:E,sign:S,rand}=H
 const navy='#163446',ink='#132d38',slate='#3e656c',seaGreen='#387e75',cream='#f8e7bb',blue='#37728a',coral='#be5031',amber='#ecae4c',brass='#bf8e50',teak='#875036',oak='#b97a49',coal='#272f36'
 const known=i=>tideKnown33(api.shore,i)
 function plate(x,y,z,W,D,print,a,b){
  const q=S(root,x,y,z,W,D,print,a,b)
  q.rotation.x=-Math.PI/2
  return q
 }
 function strake(c,x,y,X,Y,col,width){
  c.beginPath();c.moveTo(x,y);c.lineTo(X,Y)
  c.strokeStyle=col;c.lineWidth=width;c.stroke()
 }
 // The grain runs through the entire worktop, underneath the lift-out box.
 plate(62.1,-6.24,0,360,420,(c,W,D)=>{
  c.fillStyle='#422d29';c.fillRect(0,0,W,D)
  for(let i=0;i<25;i++){
   const at=i*W/25
   c.fillStyle=['#67412f','#6d4632','#78513a','#604032'][i%4]
   c.fillRect(at,0,W/25-1.8,D)
   strake(c,at+1,0,at+1,D,'#cf975975',1.3)
   for(let k=0;k<180;k++){
    const X=at+rand()*W/25,Z=rand()*D
    strake(c,X,Z,X+rand()*3-1.5,Z+rand()*220,k%2?'#ffcb8b21':'#21182647',rand()*1.55+.27)
   }
  }
  c.fillStyle='#190e19b0';c.shadowColor='#1e1527';c.shadowBlur=34;c.shadowOffsetX=-9;c.shadowOffsetY=9
  c.fillRect(W*.5-46*W/360,D*.5-84*D/420,92*W/360,168*D/420)
 },1440,1680)
 // A lip keeps the tins from rolling off the far side of the bench.
 // Only the low angle looks past the tools and up to the workshop wall.
 for(const side of [0,1]){
  const g=side?G(root,62.1,-6.24,-188,Math.PI*.5):G(root,223,-6.24,0)
  B(g,1,56,0,2,112,422,'#24464a')
  for(let k=-16;k<=16;k++){
   B(g,-.3,55,k*13,.73,110,12.27,k%3?'#315556':'#2c5053')
   B(g,-.74,55,k*13-5.88,.21,110,.52,'#467065')
  }
  B(g,-1.15,3,0,3.76,6,422,teak)
  B(g,-1.4,6,0,4.1,.58,422,brass)
  for(const [z,r,h,c] of [[-56,8,14,seaGreen],[-36,10,25,slate],[61,9,16,teak],[81,7,21,blue]]){
   C(g,-16,h/2,z,r,r,h,c,14)
   for(const y of [1,h*.77,h])C(g,-16,y,z,r+.36,r+.4,.84,brass,14)
   C(g,-16,h+.6,z,r-.83,r-.83,.68,ink,14)
   if(h<19)for(let i=0;i<5;i++)R(g,[-16,6,z],[-16+i*2.7-5.5,29+i*3,z+i*4-8],1.28,[brass,coral,blue,cream,teak][i])
   else{
    C(g,-16,h+2,z,3.11,4.19,2.65,slate,12)
    B(g,-16-r,h*.41,z,.65,h*.31,r,cream)
    B(g,-16-r-.35,h*.46,z,.44,1.29,r*.62,coral)
   }
  }
 }
 // Stacked hardwood plies, felt, an enamel liner, corner straps and rulers.
 for(const [height,Y,W,D,tint] of [[.73,-5.86,92,168,ink],[.5,-5.23,92.2,168.2,oak],[3.86,-3.08,91.6,167.6,teak],[.25,-2,91.7,167.7,brass],[.78,-1,92,168,navy],[.28,-.49,91.9,167.9,brass],[.29,-.21,91.35,167.35,ink]])B(root,62.1,Y,0,W,height,D,tint)
 for(const s of [-1,1]){
  const x=62.1+s*41.53
  B(root,x,.17,0,7.05,.49,162.1,'#8d7556')
  B(root,x+s*3.36,.51,0,1.07,1.2,166.5,teak)
  B(root,x+s*3.27,1.13,0,.34,.11,166.4,'#d39e62')
  B(root,x-s*3.2,.47,0,.43,.36,162.1,brass)
  B(root,62.1,.22,s*82.55,91.1,.75,3.08,teak)
  B(root,62.1,.71,s*82.87,91.65,.43,1.81,navy)
  B(root,62.1,.91,s*82.22,91.65,.19,.31,brass)
  for(let j=-40;j<=40;j++){
   const n=j%5===0?.95:.42
   B(root,x-s*(3-n*.5),.45,1.98*j,n,.14,.152,j%5===0?cream:ink)
   if(!(j%10)){
    C(root,x+2*s,1.13,j*1.97,.41,.41,.16,brass,9)
    B(root,x+2*s,1.22,j*1.97,.47,.08,.105,teak).rotation.y=j*.138
    B(root,62.1+s*45.92,-3.2,j*1.95,.25,2.99,1.73,oak)
    for(const y of [-4.09,-2.34])C(root,62.1+s*46.04,y,j*1.95,.24,.24,.18,brass,7).rotation.z=Math.PI*.5
   }
  }
  for(const t of [-1,1]){
   B(root,x,.98,t*82.29,8.2,.41,3.48,brass)
   B(root,62.1+s*45.82,-2.24,t*81.8,.38,5.96,4.04,brass)
   for(const a of [-1,1])C(root,x+2.93*a,1.27,t*82.44,.38,.38,.26,coal,8)
  }
 }
 function pencil(x,z,yaw,col){
  const n=G(root,x,-5.44,z,yaw)
  C(n,0,0,0,.8,.8,41,col,6).rotation.x=Math.PI/2
  C(n,0,0,20,.84,.84,2,brass,8).rotation.x=Math.PI/2
  C(n,0,0,22,.78,.81,2.1,'#db8662',8).rotation.x=Math.PI/2
  C(n,0,0,-22,.82,.12,3,'#d9ad72',6).rotation.x=Math.PI/2
  C(n,0,0,-23.68,.27,.045,.8,ink,6).rotation.x=Math.PI/2
 }
 pencil(117,32,-.17,'#d39538');pencil(116,47,-.27,seaGreen);pencil(78,92,1.28,coral)
 // Short coil of line with its end still tucked through a brass cleat.
 for(let i=0;i<5;i++)H.torus(root,113.5+i*.36,-5.78+i*.32,-38+i*.46,6.39-i*.34,.49,i%2?'#c2a372':'#aa854f',25).rotation.x=Math.PI*.5
 R(root,[114,-5.73,-44],[123,-5.85,-62],.45,'#ba9767')
 for(let j=0;j<3;j++){
  const m=G(root,16+j*1.9,-6.1+j*.24,-98+j*1.6,j*.17)
  B(m,0,0,0,11,.23,24,j===2?'#c0d2bb':cream)
  B(m,0,.13,-8,10.6,.16,.7,seaGreen)
  for(let i=0;i<3;i++)B(m,0,.13,i*2.33-3,8-i*.79,.14,.23,slate)
  C(m,0,.14,7.6,1.81,1.81,.15,coral,10)
 }
 // The painted fender zone comes from the same swept circle as the pilot.
 plate(62.1,0,0,76,162,(c,W,D)=>{
  const g=c.createLinearGradient(0,D,W,0)
  g.addColorStop(0,'#174256');g.addColorStop(.53,'#296576');g.addColorStop(1,'#568780')
  c.fillStyle=g;c.fillRect(0,0,W,D)
  for(let i=0;i<4600;i++){
   const X=rand()*W,Y=rand()*D,l=.6+rand()**2*26
   strake(c,X,Y,X+.58,Y+l,i%2?'#bcd8bc41':'#143c5552',.33+rand()*1.21)
   if(i%13===1)strake(c,X+3,Y+7,X+3.19,Y+7+l*.55,'#c9ded291',1.6)
  }
  for(let x=80;x<W;x+=100)strake(c,x,0,x,D,'#decea125',1)
  for(let z=110;z<D;z+=100)strake(c,0,z,W,z,'#decea125',1)
  c.drawImage(draught3(sea),0,0,W,D)
  c.fillStyle='#0d2b39a4';c.shadowColor='#132537';c.shadowBlur=8
  for(const {x,z,w,d} of sea.solids)c.fillRect((x-w/2-24.58)*10,(z-d/2+81.52)*10,w*10,d*10)
  c.fillStyle='#0a26366b'
  c.fillRect(98,678,39,236)
  c.shadowBlur=0
  for(const port of ports){
   const u=(port.x-24.1)*10,v=(port.z+81)*10
   for(const r of [27,31,39]){
    c.beginPath();c.arc(u,v,r,.13,Math.PI*1.65)
    c.strokeStyle='#dfd69767';c.lineWidth=1.58;c.stroke()
   }
  }
 },760,1620)
 function cabin(x,z,W,D,base,h,hue,awning=false){
  const p=G(root,x,base,z)
  B(p,0,h/2,0,W,h,D,slate)
  B(p,0,h*.34,0,W+.09,.24,D+.11,cream)
  for(let j=0;j<3;j++){
   const v=D*((j+.5)/3-.5)
   B(p,-W*.5,h*.58,v,.16,h*.39,D*.222,ink)
   B(p,-W*.5-.07,h*.58,v,.13,h*.26,D*.148,j===1?amber:blue)
   B(p,W*(j-1)*.29,h*.58,D*.5,W*.19,h*.31,.17,j===1?navy:amber)
  }
  if(awning)for(let i=0;i<7;i++)B(p,-W*.5-.38,h*.49,D*((i+.5)/7-.5),1.02,.19,D/7,i%2?coral:cream).rotation.z=.31
  const L=W*.5+.18,A=D*.5+.2,top=h+W*.23
  for(const s of [-1,1]){
   F(p,[[-L,h,s*A],[L,h,s*A],[0,top,s*A]],cream)
   F(p,[[s*L,h,-A],[s*L,h,A],[0,top,A],[0,top,-A]],s<0?hue:'#9b664b')
   B(p,s*L,h,0,.18,.23,2*A,navy)
  }
  B(p,0,top,0,.22,.16,2*A,brass)
 }
 function pole(x,z,y,paint){
  C(root,x,y+1.17,z,.18,.29,2.54,paint,7)
  C(root,x,y+1.96,z,.24,.25,.5,cream,7)
  E(root,x,y+2.56,z,.33,.35,.33,amber,6)
 }
 function launch(x,z,mine){
  const p=G(root,x,0,z)
  const edge=[[-2.47,-.92],[-2,-1.43],[1.24,-1.43],[2.31,-.8],[2.63,0],[2.31,.8],[1.24,1.43],[-2,1.43],[-2.47,.92]]
  const deck=edge.map(([a,b])=>[a,.72,b])
  F(p,deck,mine?'#fbb24b':'#8f6951')
  for(let i=0;i<edge.length;i++){
   const u=deck[i],v=deck[(i+1)%deck.length]
   F(p,[u,v,[v[0]*.89,.08,v[2]*.93],[u[0]*.89,.08,u[2]*.93]],mine?coral:slate)
   R(p,u,v,.11,cream,5)
  }
  B(p,-.46,1.1,0,2.46,.79,2.1,navy)
  for(let s of [-1,1])for(let n of [-1,0,1])B(p,n*.716-.43,1.15,s*1.06,.56,.46,.13,n===1?amber:seaGreen)
  B(p,-.46,1.57,0,2.77,.22,2.39,cream)
  B(p,-.46,1.73,0,2.38,.19,1.96,mine?'#e24e29':slate)
  B(p,-.36,1.89,0,1.51,.14,.83,mine?amber:navy)
  for(const j of [-1,1])R(p,[1.13,.84,.63*j],[2.12,.84,0],.12,cream)
  C(p,-1.99,.93,0,.26,.3,.55,ink,7)
  return p
 }
 for(const a of sea.solids){
  const {x,z,w:W,d:D,kind}=a
  if(kind==='skiff'){
   const moored=launch(x,z,false)
   moored.rotation.y=Math.PI/2;moored.scale.set(1.12,.86,.64)
   continue
  }
  const i=tidePort33(a),plain=i&&!known(i)
  B(root,x,.35,z,W,.75,D,plain?'#937657':'#705337')
  B(root,x,.76,z,W-.13,.17,D-.12,plain?'#baa27a':'#bb996a')
  if(plain){
   // Unworked pearwood with two countersunk holes. Only its outside edges
   // have been cut to size, so the unseen island still stops a real hull.
   for(const s of [-1,1]){
    C(root,x+s*(W*.5-1.08),.87,z+s*(D*.5-.98),.29,.29,.11,'#594433',8)
    C(root,x+s*(W*.5-1.08),.93,z+s*(D*.5-.98),.16,.16,.08,brass,8)
   }
   continue
  }
  if(kind==='rock'){
   for(let j=0;j<6;j++)C(root,x+W*(rand()-.5)*.68,1,z+D*(rand()-.5)*.64,.4+rand()*.33,.95,.54+rand()*.74,j%2?'#5f827c':'#476463',5)
   pole(x,z,1.15,coral)
  }else if(kind==='island'){
   B(root,x,.93,z,W-.27,.2,D-.27,'#67826f')
   B(root,76.21,1.81,z,5.58,1.8,D-.34,oak)
   B(root,67.92,1.12,-60,8.1,.25,7.43,cream)
   B(root,67.92,1.26,-60,7.59,.15,6.77,blue)
   for(let j=0;j<6;j++)B(root,65.2+j,1.35,-60,.14,.09,6,'#b5dbcc')
   for(const s of [-1,1]){
    for(let k=0;k<8;k++)B(root,65.96+k,1+k*.1,-60+s*6,.99,.3+k*.2,3.87,'#c2ad81')
    cabin(61,-60.5+s*8.6,5,4.12,1,3.4,s<0?coral:seaGreen,true)
   }
   C(root,75.76,5,-60,1.42,2.51,4.56,seaGreen,8)
   C(root,75.76,7.42,-60,2.64,1.49,.84,brass,9)
   C(root,75.76,7.88,-60,2.38,2.38,.09,blue,9)
  }else if(kind==='annex'){
   if(z<0){
    B(root,x,1.73,z,W,1.92,D,oak)
    cabin(83.52,-61.75,6.18,7.09,2.7,3.66,coral,true)
    for(let k=0;k<6;k++)B(root,81.22+k,3.03,-67.69,.86,.7,1.62,k%2?navy:amber)
   }else if(D>3){
    cabin(75.49,55.48,4.67,4.92,.84,3.14,seaGreen)
    for(let k=0;k<3;k++)C(root,73.86+k,1.71,50.6,.38,.45,1.65,k===1?coral:amber,7)
   }else B(root,x,1.46,z+.64,3.52,1.32,.24,seaGreen)
  }else if(x===35.8){
   B(root,x,2.21,z,W-.12,2.82,D-.07,seaGreen)
   B(root,x,1.2,z,W,.53,D,ink);B(root,x,3.59,z,W,.36,D,cream)
   for(const k of [-1,0,1])B(root,x-W*.5,2.58,z+k*.57,.28,1.25,.34,k?ink:amber)
  }else if(kind==='house')cabin(x,z,W-.15,D-.2,.84,3.6,coral,true)
  else if(kind==='wall'&&i===3){
   B(root,x,.96,z,W-.33,.3,D-.41,'#527867')
   for(let k=0;k<6;k++)C(root,x-.54,1.62+k*1.12,z-.46,1.64-k*.153,1.8-k*.153,1.14,k%2?coral:cream,11)
   C(root,x-.54,7.94,z-.46,1.5,1.51,.47,navy,10)
   C(root,x-.54,8.81,z-.46,.91,.96,1.38,'#ffcf63',10)
   C(root,x-.54,10,z-.46,.16,1.57,1.23,seaGreen,10)
   cabin(x+2.15,z+2.25,3.54,2.67,1.1,1.9,coral)
  }else if(kind==='wall'){
   for(let k=-6;k<=6;k++)B(root,x+k*1.22,1.23,z-.65,1.14,.84,1.37,k%2?'#678378':'#92a188')
   for(const s of [-1,1])pole(x+s*7.16,z+.62,.84,s<0?coral:seaGreen)
  }else for(let j=-3;j<=3;j++)B(root,x,.87,z+j*D/7,W,.11,D*.118,oak)
 }
 // Keep the portals open below the crosswalk. The two skippers' numbers
 // live on small black boards at the lip, leaving both channels visible.
 for(let j=0;j<2;j++){
  const a=sea.solids[j],b=sea.solids[j+1],Z=(a.z+b.z)/2,D=b.z-a.z
  B(root,36.29,3.96,Z,2.57,.52,D,ink)
  B(root,36.29,4.28,Z,2.76,.23,D,coral)
  for(const edge of [35.04,37.54]){
   B(root,edge,5.13,Z,.14,.18,D,cream)
   for(let k=0;k<7;k++){
    const v=a.z+D*k/7
    R(root,[edge,4.25,v],[edge,5.14,v],.11,navy)
    R(root,[edge,4.28,v],[edge,5.08,v+D/7],.078,brass)
   }
  }
  for(const s of [-1,1])pole(35.18,Z+s*(D/2-1),4.23,seaGreen)
 }
 for(const i of [0,1,2,5]){
  const a=ports[i],s=i?1:-1
  B(root,a.x+s*3.78,.31,a.z,2.43,.66,3.9,teak)
  for(let k=-5;k<=5;k++)B(root,a.x+s*3.78,.71,a.z+k*.352,2.42,.17,.317,oak)
  for(let k of [-1,1])C(root,a.x+s*2.81,.89,a.z+k*1.69,.21,.23,.91,ink,7)
 }
 for(let i=-18;i<=18;i++)for(const x of [20.46,103.72]){
  const z=i*4.17
  if(x<29&&(z< -41||z>34)||!known(x<29?0:z< -32?2:z>39?5:1))continue
  if(ports.some(q=>Math.abs(q.z-z)<11.84&&Math.abs(q.x-x)<8))continue
  const roof=[coral,seaGreen,blue,'#ad854f'][Math.abs(i)%4]
  cabin(x,z,3.74,2.83+rand()*.88,.408,1.48+rand()*2.65,roof,!(i%3))
  if(!(i%4))C(root,x+1.11,3.86,z-.84,.33,.41,2.91,brass,7)
 }
 const boat=H.move(launch(27.4,1.8,true),()=>{})
 H.bake()
 const thread=new T.Mesh(new T.BufferGeometry(),new T.MeshBasicMaterial({color:'#ffd175',side:T.DoubleSide}))
 thread.frustumCulled=false;world.add(thread)
 function setCourse(){
  const a=last(),b=track.at(-2)
  boat.position.set(a.x,0,a.z)
  boat.rotation.y=b?-Math.atan2(a.z-b.z,a.x-b.x):0
  // Far from the eye, a thread thinner than one physical pixel would
  // skip entire runs of the raster. Give the braid a minimum diameter.
  const P=[],origin=project(62.1,0),next=project(wide?63.1:62.1,wide?0:1)
  const half=Math.max(.174,.88/Math.max(1,Math.hypot(next[0]-origin[0],next[1]-origin[1])))
  for(let j=1;j<track.length;j++){
   const u=track[j-1],v=track[j],k=half/Math.max(.00001,distance(u,v)),x=(u.z-v.z)*k,z=(v.x-u.x)*k
   const A=[u.x+x,.051,u.z+z],B=[u.x-x,.051,u.z-z],C=[v.x+x,.051,v.z+z],D=[v.x-x,.051,v.z-z]
   P.push(...A,...B,...C,...B,...C,...D)
  }
  thread.visible=!!P.length
  if(P.length)thread.geometry.setAttribute('position',new T.Float32BufferAttribute(P,3))
  renderer.draw(world,eye)
 }
 function dot(x,y,r,fill,stroke,weight=1){
  ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2)
  if(fill){ctx.fillStyle=fill;ctx.fill()}
  if(stroke){ctx.lineWidth=weight;ctx.strokeStyle=stroke;ctx.stroke()}
 }
 function ticket(i){
  const t=ports[i],shore=i!==3&&i!==4
  const x=shore?i?103.31+(wide?1.75*tip:0):20.68:wide?t.x+5.22:t.x+6.5
  const z=shore?t.z:t.z+(i===3?(wide?10.2:13.1):(wide?-14.97:-16))
  const [u,v]=project(x,z,.72)
  const [m,n]=project(x,z+.1,.72)
  const angle=wide?Math.atan2(n-v,m-u):(shore?-Math.PI*.5:0)+Math.atan2(u-m,n-v)
  const font=Math.min(20,Math.max(11.5,unit*2.04))
  ctx.save();ctx.translate(u,v);ctx.rotate(angle)
  ctx.font='600 '+font+'px WharfText,sans-serif'
  ctx.textAlign='center';ctx.textBaseline='middle'
  const h=font*.81,w=ctx.measureText(t.name).width*.5+font*.82
  ctx.shadowColor='#122636b5';ctx.shadowOffsetY=2;ctx.shadowBlur=3
  ctx.fillStyle=known(i)?'#f1d99e':'#efe4c6'
  ctx.beginPath()
  ctx.moveTo(-w,-h);ctx.lineTo(w,-h);ctx.lineTo(w,-h*.32);ctx.arc(w,0,h*.32,-Math.PI/2,Math.PI/2,true)
  ctx.lineTo(w,h);ctx.lineTo(-w,h);ctx.lineTo(-w,h*.32);ctx.arc(-w,0,h*.32,Math.PI/2,-Math.PI/2,true)
  ctx.closePath();ctx.fill()
  ctx.shadowColor='transparent'
  strake(ctx,-w+font*.53,-h,-w+font*.53,h,known(i)?coral:slate,1.4)
  ctx.fillStyle=ink;ctx.fillText(t.name,font*.105,.07*font)
  if(known(i))dot(w-font*.465,0,font*.152,coral)
  ctx.restore()
 }
 function compass(){
  const small=w<520||h<500,L=small?18:24
  const [a,b]=project(62,0),[u,v]=project(62,-1)
  ctx.save();ctx.translate(L+16,L+16);ctx.rotate(Math.atan2(v-b,u-a)+Math.PI*.5)
  ctx.shadowColor='#081b26';ctx.shadowOffsetY=3;ctx.shadowBlur=5
  dot(0,0,L+1,ink,brass,2);ctx.shadowColor='transparent'
  dot(0,0,L-2,null,cream,.7)
  for(let j=0;j<24;j++){
   ctx.rotate(Math.PI/12)
   if(j!==23)strake(ctx,0,-L+3,0,-L+(j%6===5?7:4.6),cream,.81)
  }
  ctx.fillStyle=cream;ctx.font='bold 10px WharfText';ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.fillText('N',0,-L+7)
  for(const s of [-1,1]){
   ctx.fillStyle=s<0?cream:coral;ctx.beginPath();ctx.moveTo(-3.71,0);ctx.lineTo(0,s*(L-8));ctx.lineTo(3.71,0);ctx.closePath();ctx.fill()
  }
  dot(0,0,2,brass,navy,.71);ctx.restore()
  // A shallow chevron on the compass hinge points towards the other view.
  const v0=L*2+24,q=L+16,sgn=low?-1:1
  ctx.save();ctx.shadowColor=ink;ctx.shadowBlur=4
  strake(ctx,q-7,v0,q,v0+sgn*3,cream,1.9)
  strake(ctx,q,v0+sgn*3,q+7,v0,cream,1.9);ctx.restore()
 }
 function draw(t){
  if(dirty)setCourse()
  ctx.drawImage(scene,dx+(1-overscan)*w*.5,dy+(1-overscan)*h*.5,w*overscan,h*overscan)
  const shade=ctx.createRadialGradient(w*.49,h*.48,Math.min(w,h)*.21,w*.5,h*.48,Math.hypot(w,h)*.56)
  shade.addColorStop(0,'#0c243000');shade.addColorStop(.69,'#1320331c');shade.addColorStop(1,'#08203387')
  ctx.fillStyle=shade;ctx.fillRect(0,0,w,h)
  const U=unit,pulse=api.reduce?0:Math.sin(t*2.4)
  for(let j=0;j<2;j++){
   const [x,y]=project(35.15,(sea.solids[j].z+sea.solids[j+1].z)/2,4.85)
   const fs=Math.max(9.5,Math.min(15,U*1.65))
   ctx.fillStyle=navy;ctx.fillRect(x-fs*.87,y-fs*.6,fs*1.74,fs*1.2)
   ctx.fillStyle=cream;ctx.font='bold '+fs+'px WharfMono,monospace'
   ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('0'+(j+1),x,y+.068*fs)
  }
  for(const [i,p] of ports.entries()){
   const [x,y]=project(p.x,p.z),hit=p.id===goal
   if(!i&&track.length===1)continue
   if(hit){dot(x,y,U*3.07,null,'#ffdb8b',1.44);continue}
   const r=Math.max(5.2,U*1.07)
   dot(x,y,r,'#142f3ec8',cream,1.14)
   dot(x,y,r*(1.39+.039*pulse),null,'#f9edc698',1)
   dot(x,y,r*.33,cream)
  }
  for(let i=0;i<ports.length;i++)ticket(i)
  if(near){
   const [x,y]=project(near.x,near.z)
   dot(x,y,2.94*U,'#c24a4126','#ffa287',Math.max(1.5,U*.094))
  }
  const a=last(),[x,y]=project(a.x,a.z)
  if(pointer==null&&track.length===1){
   dot(x,y,(3.14+.08*pulse)*U,null,'#f9e7b2ac',Math.max(1,.066*U))
   dot(x,y,(3.57+.14*pulse)*U,null,'#f9e7b24c',Math.max(1,.048*U))
  }
  compass()
  if(pointer!=null&&U<5.65){
   const L=Math.min(57,w*.127,h*.129),sz=L*.52
   const u=Math.max(L+6,Math.min(w-L-6,x)),v=y>2.6*L?y-1.77*L:y+1.79*L
   ctx.save();ctx.beginPath();ctx.arc(u,v,L,0,Math.PI*2);ctx.clip()
   ctx.fillStyle=navy;ctx.fillRect(u-L,v-L,L*2,L*2)
   ctx.drawImage(canvas,(x-sz)*ratio,(y-sz)*ratio,2*sz*ratio,2*sz*ratio,u-L,v-L,2*L,2*L)
   ctx.restore();dot(u,v,L,null,navy,4);dot(u,v,L-1,null,cream,1.4)
  }
 }
 // Tip the tray on its hinge without rotating north through a right angle.
 // While a finger is steering, the projection stays exactly as it was.
 let tip=0,low=false,hinge=0
 function recline(){
  low=!low
  const k=btn('tilt'),s=low?'Raise the view · V':'Lower the view · V'
  k.title=s;k.setAttribute('aria-label',s);k.setAttribute('aria-pressed',String(low))
  canvas.focus({preventScroll:true})
  cancelAnimationFrame(hinge)
  const from=tip,begin=performance.now()
  function tick(now){
   if(closed)return
   if(pointer==null){
    const t=api.reduce?1:Math.min(1,(now-begin)/320)
    tip=from+(Number(low)-from)*t*t*(3-2*t)
    resize(true)
    if(t===1)return
   }
   hinge=requestAnimationFrame(tick)
  }
  tick(begin)
 }
 function resize(force=false){
  const q={width:basin.clientWidth,height:basin.clientHeight}
  if(!q.width||!q.height||closed)return
  const nextRatio=Math.min(2,devicePixelRatio||1,2600/Math.max(q.width,q.height))
  if(force!==true&&w===q.width&&h===q.height&&ratio===nextRatio)return
  w=q.width;h=q.height;ratio=nextRatio
  canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)
  ctx.setTransform(ratio,0,0,ratio,0,0)
  wide=w>=h
  const a=wide?.086-.222*tip:-.055+.146*tip,D=311-31*tip
  const pitch0=wide?Math.max(.595,Math.min(.765,(h-90)/w*1.72)):Math.max(.77,Math.min(.862,(h-92)/w*.63))
  const pitch=pitch0*(1-tip)+(wide?.49:.646)*tip
  const reach=D*Math.sqrt(1-pitch*pitch)
  eye.position.set(62.1+reach*(wide?-Math.cos(a):Math.sin(a)),D*pitch,reach*(wide?Math.sin(a):Math.cos(a)))
  eye.lookAt(62.1,0,0);eye.aspect=w/h
  eye.fov=32;eye.updateProjectionMatrix();eye.updateMatrixWorld()
  dx=0;dy=0;overscan=1
  function bounds(){
   const A=[],B=[]
   for(const x of [15.78,108.42])for(const z of [-84.41,84.41])for(const y of [-6,1.78]){
    const [u,v]=project(x,z,y)
    A.push(u);B.push(v)
   }
   return [Math.min(...A),Math.max(...A),Math.min(...B),Math.max(...B)]
  }
  const [x,X,y,Y]=bounds()
  const top=Math.min(h*.104,57),foot=Math.min(h*.138,68),margin=Math.max(9,Math.min(42,w*.032))
  const scale=Math.max((X-x)/Math.max(1,w-2*margin),(Y-y)/Math.max(1,h-foot-top))
  const fov=Math.tan(eye.fov*Math.PI/360)*scale
  eye.fov=Math.atan(fov)*360/Math.PI;eye.updateProjectionMatrix()
  const [l,r,u,v]=bounds()
  dx=(w-l-r)*.5;dy=(h+top-foot-u-v)*.5
  overscan=1.01+2*Math.max(Math.abs(dx)/w,Math.abs(dy)/h)
  eye.fov=Math.atan(fov*overscan)*360/Math.PI;eye.updateProjectionMatrix()
  const A=project(62.1,0),Q=project(wide?62.1:63.1,wide?1:0)
  unit=Math.hypot(A[0]-Q[0],A[1]-Q[1])
  renderer.resize(w*overscan*ratio,h*overscan*ratio)
  dirty=true;draw(0);dirty=false
 }
 function animate(ms){
  if(closed)return
  if(!document.hidden&&(dirty||!api.reduce&&ms-lastPaint>84)){
   draw(ms*.001);dirty=false;lastPaint=ms
  }
  frameID=requestAnimationFrame(animate)
 }
 const size=new ResizeObserver(resize)
 size.observe(basin)
 if(document.fonts?.status==='loading')document.fonts.ready.then(()=>{if(!closed)resize(true)})
 inform();resize();canvas.focus({preventScroll:true});frameID=requestAnimationFrame(animate)
 return ()=>{
  closed=true
  document.removeEventListener('keydown',key,true)
  document.removeEventListener('keyup',keyEnd,true)
  size.disconnect();cancelAnimationFrame(frameID);cancelAnimationFrame(hinge)
  thread.geometry.dispose();thread.material.dispose();H.dispose()
 }
}
