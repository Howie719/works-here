// Night 3. One key, two hooks. The empty clip shows where Mei took it from.
function buildKey(H){
 if(H.shift!==3)return
 const {root,group,box,rod,ball,torus,sign,move}=H
 const iron='#091f28',edge='#4f908d',enamel='#174551',red='#ac5843',
  sun='#dcac5e',gold='#a77d41',dark='#8b4623',bright='#f1e2ad',paper='#e4dab3'
 function post(x,z,y,angle,floor){
  const g=group(root,x,y,z,angle)
  const h=y-floor
  box(g,0,-h+.019,-.081,.164,.038,.131,iron)
  box(g,0,-h+.04,-.081,.122,.013,.089,gold)
  box(g,0,-h*.5,-.078,.058,h,.043,iron)
  box(g,-.018,-h*.5,-.055,.008,h,.006,edge)
  box(g,0,-.138,-.056,.227,.388,.033,iron)
  box(g,0,-.138,-.038,.216,.376,.013,edge)
  box(g,0,-.138,-.029,.204,.364,.008,enamel)
  for(const i of [-1,1])for(const j of [-1,1]){
   const x=i*.084,y=-.138+j*.167
   ball(g,x,y,-.024,.007,.007,.005,gold,6)
  }
  rod(g,[0,.011,-.024],[0,-.004,.003],.009,dark)
  rod(g,[0,-.004,.003],[0,.013,.021],.008,sun)
  ball(g,0,.013,.021,.011,.011,.011,sun,6)
  return g
 }
 const roller=post(-.476,-3.914,1.632,.484,.947)
 const desk=post(-2.036,-.963,1.4,1.102,.94)
 // The key has a separate split ring, a worn bow, a raised rim on its
 // long shaft and two mismatched wards. The red cotton tag stays with it.
 const key=group(root)
 torus(key,0,-.029,0,.031,.005,bright,14)
 // A cotton loop comes out of the ring when the key is lifted.
 const loop=group(key,0,.002,0)
 for(const x of [-1,1]){
  rod(loop,[0,-.008,.006],[.023*x,.036,.008],.004,red,5)
  rod(loop,[.023*x,.036,.008],[.013*x,.048,.006],.004,red,5)
 }
 rod(loop,[-.013,.048,.006],[.013,.048,.006],.004,red,5)
 move(loop,(t,d,f)=>loop.visible=f.rig?.key==='picked')
 const bit=group(key,.014,-.094,.003)
 bit.rotation.z=.114
 torus(bit,0,0,0,.042,.013,gold,12)
 torus(bit,0,0,.005,.042,.008,sun,12)
 torus(bit,0,0,.012,.035,.0025,bright,12)
 rod(bit,[0,-.044,0],[0,-.181,0],.015,gold,8)
 box(bit,-.002,-.112,.013,.016,.132,.007,sun)
 box(bit,-.007,-.11,.017,.003,.131,.002,bright)
 for(const y of [-.054,-.066,-.174])rod(bit,[0,y,0],[0,y-.008,0],.02,sun)
 box(bit,.028,-.15,0,.054,.049,.018,gold)
 box(bit,.026,-.148,.01,.052,.048,.008,sun)
 for(const [y,w] of [[-.133,.02],[-.164,.014]])box(bit,.055,y,.002,w,.015,.019,sun)
 box(bit,.038,-.127,.013,.052,.004,.003,bright)
 const tag=group(key,-.014,-.05,.018)
 tag.rotation.z=-.42
 for(const x of [-1,1])rod(tag,[.005*x,.006,0],[.012*x,-.038,.003],.004,red,5)
 box(tag,0,-.079,.004,.062,.102,.01,dark)
 sign(tag,0,-.079,.01,.06,.1,(c,w,h)=>{
  c.fillStyle=paper;c.fillRect(0,0,w,h)
  marketNumber22(c,8,38,67,enamel)
  marketDie22(c,42,110,48,enamel,paper)
  c.fillStyle=dark;c.beginPath();c.arc(w/2,18,8,0,Math.PI*2);c.fill()
 },84,140)
 let prev,at=-1
 move(key,(t,d,f)=>{
  const state=f.rig?.key
  const held=state==='picked',arrived=state==='desk'
  key.visible=held||arrived||state==='hook'
  if(!key.visible){prev=null;return}
  if(prev&&prev!==state)at=t
  prev=state
  const q=f.reduce?1:Math.min(1,(t-at)/.55)
  const lift=held?1-(1-q)**3:0
  const source=arrived?desk:roller
  key.position.copy(source.position)
  key.position.x-=.083*lift
  key.position.y+=.092*lift
  key.position.z+=.09*lift
  key.rotation.y=source.rotation.y+.097*lift
  key.rotation.z=(f.reduce?0:.025*Math.sin(t*2.8))-.15*lift+.19*Math.sin(q*8)*(1-q)
 })
 move(desk,(t,d,f)=>desk.visible=f.rig?.key==='desk')
}
