// The Last Crossing. The two sailings, the pier timetable and the last ice
// bag all read the shift. No timer in this scene can make a ship leave.
function dockSpots(){
 return {
  sails:{point:[0,1.17,-6.08],cam:[0,1.47,-3.64,0,.98,-6.08],size:[1.76,.94,.32],hit:[0,.69,-6.07]},
  ice:{point:[1.55,1.01,2.56],cam:[.88,1.33,3.49,1.62,.68,2.57],size:[.64,.99,.66],hit:[1.62,.48,2.57]}
 }
}
function buildDock(H){
 const {root,group,box,face,cyl,ball,rod,line,torus,sign,move}=H
 const ink='#072833',sea='#1a5057',blue='#235c71',aqua='#729b9f',shade='#327476',milk='#ebeace',cream='#e5e0ce',
  worn='#bcb890',mint='#a7c9af',gold='#d8ab6b',rust='#8d372c',red='#b55e44',coral='#cc8663'
 const {PI,sin,cos}=Math, ebb=H.shift===2
 const scratch=(id,x,y)=>((x*7919+y*2179+id*18961)%23773)/23773
 const clock=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')
 const pin=(g,x,y,z,r,c)=>cyl(g,x,y,z,r,r,.013,c,8).rotation.x=PI*.5
 // A circular red sun and a blue wave on cut-out flags, repeated on the
 // board. Silhouettes remain different when the two inks look alike.
 function badge(c,x,y,k,sun){
  c.save();c.translate(x,y);c.scale(k,k)
  c.fillStyle=sun?red:blue
  c.beginPath()
  if(sun){
   c.arc(0,-.09,.79,PI,0);c.fill()
   c.fillRect(-.95,.05,1.9,.2);c.fillRect(-.69,.39,1.38,.13);c.fillRect(-.37,.65,.74,.09)
  }else{
   c.moveTo(-1,.4);c.bezierCurveTo(-.13,.41,-.25,-1.63,.97,-.57)
   c.bezierCurveTo(.19,-.76,.3,.52,.99,.13);c.lineTo(.99,.45)
   c.bezierCurveTo(.38,.8,-.18,.03,-.99,.68);c.closePath();c.fill()
   c.beginPath();c.moveTo(-.46,.16);c.quadraticCurveTo(-.15,-.07,.08,-.55)
   c.quadraticCurveTo(-.11,.04,-.46,.16);c.fillStyle=milk;c.fill()
   c.fillStyle=blue;c.fillRect(-.94,.76,1.89,.09)
  }
  c.restore()
 }
 function ferry(id){
  const sun=id==='min',side=sun?-1:1, loc=side*3.14,z=ebb?-16.45:-13.08
  const pigment=sun?red:blue,lit=sun?coral:aqua,low=sun?rust:sea
  const wake=group(root,loc,ebb?-1.069:-.641,z)
  const g=group(wake)
  // Give each vessel its own sheer and cabin profile. The bows face out.
  const station=[[-2.36,.24,.19],[-1.93,.67,.045],[-1.44,.78,0],[1.36,.78,0],[2.09,.51,.09],[2.77,.056,sun?.31:.39]]
  const band=[[0,.73,ink],[.165,.88,low],[.41,.96,pigment],[.48,.98,milk],[.62,1,ink],[.665,1,milk]]
  function point(i,k,j){
   let [x,r,dy]=station[i],[y,m]=band[k]
   return [side*(x+(x>2?.4:0)*(y-.66)),y+dy*y*1.52,j*r*m]
  }
  for(let i=1;i<station.length;i++){
   for(let k=1;k<band.length;k++)for(const j of [-1,1]){
    face(g,[point(i-1,k-1,j),point(i,k-1,j),point(i,k,j),point(i-1,k,j)],band[k][2])
   }
   face(g,[point(i-1,5,1),point(i,5,1),point(i,5,-1),point(i-1,5,-1)],sea)
  }
  for(const i of [0,5])face(g,[point(i,0,-1),point(i,0,1),point(i,5,1),point(i,5,-1)],low)
  const beam=(x,y,z,w,h,d,c)=>box(g,x*side,y,z,w,h,d,c)
  beam(-.1,.99,0,3.85,.66,1.21,cream)
  beam(-.1,1.08,.62,3.72,.369,.041,ink)
  for(let i=0;i<11;i++){
   const x=-1.84+i*.348
   if(i%4===2)beam(x,.99,.65,.18,.15,.042,worn)
   beam(x,1.07,.679,.045,.43,.064,milk)
   beam(x+.143,1.185,.66,.211,.06,.013,i%4===1?gold:shade)
  }
  for(const j of [-1,1])for(const k of [-1,0,1])beam(-.1+j*1.94,1.07,k*.352,.025,.337,.275,ink)
  beam(-.1,.77,.644,3.87,.081,.09,pigment)
  beam(-.15,1.33,0,4.44,.104,1.45,ink)
  beam(-.15,1.391,0,4.43,.047,1.41,milk)
  // Stepped wheelhouse, side pennon over a route-coloured funnel.
  const bridge=sun?1.05:1.25
  beam(bridge,1.65,0,sun?1.49:1.11,.54,.96,sun?gold:mint)
  beam(bridge,1.716,.487,sun?1.39:1.01,.27,.034,ink)
  for(let j=-1;j<=1;j++)beam(bridge+j*.304,1.716,.509,.042,.279,.026,milk)
  beam(bridge,1.95,0,sun?1.77:1.39,.082,1.17,ink)
  beam(bridge,2.025,0,sun?1.699:1.34,.08,1.13,pigment)
  cyl(g,0,1.832,0,.178,.26,.87,ink)
  cyl(g,0,1.919,0,.228,.25,.374,lit)
  cyl(g,0,1.988,0,.243,.245,.086,milk)
  cyl(g,0,2.28,0,.24,.22,.102,ink)
  for(const x of [-1.92*side,bridge*side]){
   rod(g,[x,1.385,-.07],[x,2.91,-.07],.029,ink)
   rod(g,[x-.358,2.52,-.07],[x+.358,2.52,-.07],.018,ink)
   ball(g,x,2.947,-.07,.06,.093,.057,gold,6)
   line(g,[[x,2.64,-.07],[.07,1.44,.08]],ink)
  }
  const routeX=-1.256*side
  beam(-1.256,2.143,.018,1.214,1.26,.11,ink)
  sign(g,routeX,2.143,.077,1.135,1.164,(c,w,h)=>{
   c.fillStyle=milk;c.fillRect(0,0,w,h)
   badge(c,w*.5,h*.516,w*.45,sun)
  },160,164)
  face(g,[[bridge*side,2.909,0],[(bridge-.65)*side,2.771,.026],[bridge*side,2.622,0]],pigment)
  for(const x of [-1.68,-.89,.53,1.5]){
   const tyre=torus(g,x*side,.545,.799,.119,.032,ink,10)
   tyre.scale.y=1.27
   line(g,[[x*side,.721,.665],[x*side,.668,.812]],ink)
  }
  torus(g,.56*side,1.028,.701,.128,.044,pigment,12)
  // Short broken bands of pale foam along the waterline.
  for(let k=0;k<22;k++){
   const x=(scratch(1,k,4)-.5)*5.5, Z=.73+.72*scratch(2,k,4), r=.12+.28*scratch(4,k,1)
   face(wake,[[x-r,.012,Z],[x+r,.012,Z-.024],[x+r*.5,.012,Z+.033],[x-r,.012,Z+.065]],k%3?mint:milk)
  }
  let left
  move(wake,(time,d,f)=>{
   const p=f.dock,departed=p&&p.due&&p.t>=p.due[id]
   if(!departed)left=null
   else if(left==null||f.reduce)left=(left===null&&!f.reduce)?time:time-6
   const n=left==null?0:Math.min(1,(time-left)/6),run=n*n*(3-2*n)
   wake.position.x=loc+side*run*14
   wake.position.z=z-run*6.5
   wake.rotation.y=side*(.093+run*.43)
   g.position.y=f.reduce?0:.047*sin(time*1.57+side*.9)
   g.rotation.z=f.reduce?0:.011*cos(time*1.49+side*.9)
  })
 }
 ferry('min');ferry('leung')
 // A hand-painted railway-style board clipped onto the lower harbour rail.
 const board=group(root,0,.653,-6.09)
 box(board,0,0,0,1.795,.839,.11,ink)
 box(board,0,0,.059,1.749,.803,.018,shade)
 for(const k of [-1,1]){
  box(board,k*.826,-.281,-.022,.056,.728,.105,ink)
  for(const j of [-1,1])pin(board,k*.85,.365*j,.08,.012,mint)
 }
 const initial={'min':ebb?351:318,'leung':ebb?348:322}
 const order=ebb?['leung','min']:['min','leung']
 sign(board,0,.283,.076,1.636,.182,(c,w,h)=>{
  c.fillStyle=ink;c.fillRect(0,0,w,h)
  pierLetter22(c,'SAILINGS',w*.27,h*.51,w*.481,h*.66,milk,ink)
  pierLetter22(c,'QUEUE',w*.86,h*.51,w*.244,h*.525,gold,ink,'press')
  c.fillStyle=mint
  for(let i=0;i<6;i++)c.fillRect(420+19*i,39,11,5)
 },748,83)
 for(let i=0;i<2;i++){
  const id=order[i],sun=id==='min', name=sun?'AH MIN':'MR LEUNG'
  const flap=group(board,0,.045-.27*i,.087)
  box(flap,0,0,0,1.665,.254,.035,ink)
  function draw(c,w,h,p){
   const due=p?.due?.[id]??initial[id], state=p?.status?.[id]||'queue'
   const position=(p?.queue??(ebb?['min','leung']:['leung','min'])).indexOf(id)
   const label=({locked:'IN 08',iced:'ON ICE',sailed:'ABOARD',carried:'ABOARD',late:'MISSED'})[state]|| (position===0?'1ST':'2ND')
   c.fillStyle=cream;c.fillRect(0,0,w,h)
   c.fillStyle=sun?red:blue;c.fillRect(2,0,10,h)
   badge(c,71,57,48,sun)
   const digits=clock(due)
   for(let i=0;i<5;i++){
    const x=137+i*37-Number(i>2)*13
    if(i===2){
     c.fillStyle=ink;c.fillRect(x+7,32,9,9);c.fillRect(x+7,66,9,9)
    }else{
     c.fillStyle=ink;c.fillRect(x,17,35,76)
     punched22(c,digits[i],x+6,29,23,52,milk)
     c.fillStyle='#8d9f9caa';c.fillRect(x,54,35,2)
    }
   }
   c.fillStyle=ink;c.font='61px Pier';c.fillText(name,341,81,211)
   c.fillStyle=state==='late'?rust:state==='queue'?ink:shade
   c.fillRect(575,14,158,84)
   c.fillStyle=state==='queue'&&position===0?gold:milk
   c.font='56px Pier';c.textAlign='center';c.fillText(label,655,78,137);c.textAlign='left'
   if(p?.t>=due){c.fillStyle=state==='late'?rust:shade;c.fillRect(135,52,176,8)}
   for(let j=0;j<110;j++){c.fillStyle=j%2?'#c8a57055':'#f8ecd788';c.fillRect(scratch(8,j,11)*w,scratch(9,j,17)*h,2+j%6,1)}
  }
  const panel=sign(flap,0,0,.019,1.63,.238,(...args)=>draw(...args),748,111)
  const map=panel.material.map
  let last,at=-2
  move(flap,(t,d,f)=>{
   const p=f.dock
   if(!p?.due||!p.queue||!p.status)return
   const code=[p.due[id],p.t>=p.due[id],p.queue.indexOf(id),p.status[id]].join(',')
   if(code!==last){
    draw(map.image.getContext('2d'),748,111,p);map.needsUpdate=true
    if(last)at=t
    last=code
   }
   const n=Math.min(1,(t-at)/.38)
   flap.rotation.x=f.reduce?0:-sin(n*PI)*.22
  })
 }
 // A waxed canvas carrier, loaded with chipped blue ice. Its empty basket
 // remains usable as a landmark even after the last bag leaves the quay.
 const basket=group(root,1.62,.497,2.57,-.51)
 const bag=group(basket)
 const ring=(i,y,r)=>[r*cos(PI*i/6),y,r*.83*sin(PI*i/6)]
 for(let j=0;j<12;j++){
  const tint=[mint,cream,milk,cream,milk,mint,shade,sea,blue,mint,mint,worn][j]
  face(bag,[ring(j,-.052,.203),ring(j+1,-.052,.203),ring(j+1,.28,.261),ring(j,.28,.261)],tint)
  face(bag,[ring(j,.25,.265),ring(j+1,.25,.265),ring(j+1,.288,.264),ring(j,.288,.264)],j%3?blue:shade)
  face(bag,[ring(j,.016,.22),ring(j+1,.016,.22),ring(j+1,.038,.222),ring(j,.038,.222)],aqua)
 }
 for(let i=0;i<2;i++)for(let j=-1;j<=1;j++){
  const k=i*3+j+1
  const block=group(bag,.111*j,.317+.035*cos(k*2),.109*i-.06)
  block.rotation.set(.24*cos(k),k*.52,.36*sin(k))
  box(block,0,0,0,.105,.129,.099,[mint,aqua,'#cee0c8'][k%3])
  box(block,-.012,.065,0,.052,.007,.035,milk)
 }
 for(let i=-1;i<=1;i+=2){
  const handle=group(bag,i*.109,.32,0)
  handle.rotation.y=PI*.5
  handle.rotation.z=.17*i
  torus(handle,0,0,0,.157,.018,sea,16)
  rod(handle,[-.143,.064,0],[-.132,-.041,0],.019,aqua)
  rod(handle,[.143,.064,0],[.132,-.041,0],.019,aqua)
 }
 box(bag,0,.151,.208,.311,.164,.029,ink)
 sign(bag,0,.151,.224,.298,.151,(c,w,h)=>{
  c.fillStyle=blue;c.fillRect(0,0,w,h)
  pierLetter22(c,'ICE',203,77,145,89,milk,blue,'press')
  c.fillStyle=mint
  for(let i=0;i<21;i++)c.fillRect(5+14*i,7,8,3)
  c.translate(66,78);c.strokeStyle=milk;c.lineWidth=7
  for(let i=0;i<6;i++){
   c.beginPath();c.moveTo(0,0);c.lineTo(0,-51)
   c.moveTo(-11,-42);c.lineTo(0,-30);c.lineTo(11,-42);c.stroke()
   c.rotate(PI/3)
  }
 },302,153)
 move(bag,(t,d,f)=>bag.visible=f.dock?.bag!==false)
 const used=sign(basket,0,-.106,.385,.361,.149,(c,w,h)=>{
  c.fillStyle=cream;c.fillRect(0,0,w,h)
  c.fillStyle=ink;c.font='78px Voice';c.textAlign='center';c.fillText('No ice',136,81,224)
 },272,112)
 used.rotation.z=-.086
 move(used,(t,d,f)=>used.visible=f.dock?.bag===false)
}
