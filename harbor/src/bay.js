// Salt Pier, from the waterline to the ridge. Distances are metres.
// One procedural ridge and skyline across all shifts. Reflections and
// three-dimensional terraces use the same inks as the moving foreground.
function buildBay(H) {
 const {root,group,box,cyl,ball,face,rod,line,torus,sign,move,chapter}=H
 const layer=group(root)
 const I='#0b1d2a',D='#122938',B='#173948',M='#254c5e',G='#476c7c',S='#91aeb0'
 const P='#e3e8d6',O='#b45d47',Y='#d6b47e',A='#cf7f56'
 const shift=H.shift||1,dawn=chapter===2,exchange=chapter===3
 const overcast=chapter===1&&shift===2,crew=chapter===1&&shift===3
 const ebb=dawn&&shift===2,afternoon=exchange&&shift===1,sunset=exchange&&shift===2
 // Each plate keeps the same registration. Only the ink, light and water
 // change. Drawing the clouds must never advance the seed for the city.
 const print=overcast?{
  sky:['#092431','#113947','#19505c','#306373','#769696','#efdebb'],
  sun:[-3,-62],sea:'#143544',dark:43
 }:crew?{
  sky:['#0a2732','#113844','#22465a','#416979','#caab79','#ffedbf'],
  sun:[26,-58],sea:'#153446',dark:62
 }:ebb?{
  sky:['#467676','#7aa398','#bcc7a3','#c8d3c5','#dac9a6','#c37362'],
  sun:[9,-65],sea:'#69968a',dark:74
 }:dawn?{
  sky:['#376667','#78949e','#91aeb0','#b5c5c8','#d5d5c0','#b45d47'],
  sun:[-7,-52],sea:G,dark:27
 }:afternoon?{
  sky:['#346568','#558980','#96b49c','#b49376','#f6cb8f','#ffebc1'],
  sun:[19,-68],sea:'#407975',dark:80
 }:sunset?{
  sky:['#183f46','#336868','#9a7970','#af6557','#f8a55c','#ffebc1'],
  sun:[-8,-51],sea:'#205459',dark:18
 }:{
  sky:['#122938','#173948','#254c5e','#416177','#7a969e','#e3e8d6'],
  sun:[16,-71.4],sea:'#183848',dark:31
 }
 const {sky,sea}=print
 const windowInk=(col,x,y)=>{
  if(!print.dark||col===I||col===D||col===B)return col
  // A stable subset of lit windows, including whole floors closing at once.
  const key=(Math.floor(x*29)*73)^(Math.floor(y*13)*849)
  return (Math.imul(key,2654435761)>>>0)%100<print.dark?B:col
 }
 let seed=77334
 const rng=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296)
 const range=(a,b)=>a+(b-a)*rng(),pick=t=>t[Math.floor(rng()*t.length)]
 const farRadius=237,arc=4.65,top=210,bottom=-55,ht=top-bottom
 if(root.background?.isColor)root.background.set(sky[0])
 function paint(target,w,h){
  // Many small windows. Paint to one CPU-backed plate, then upload once.
  const plate=document.createElement('canvas')
  plate.width=w;plate.height=h
  const ctx=plate.getContext('2d',{willReadFrequently:true})
  ctx.save()
  const X=w/(farRadius*arc),Y=h/ht
  ctx.scale(X,Y);ctx.translate(farRadius*arc/2,top)
  const rect=(x,y,a,b,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,a,b)}
  const disk=(x,y,r,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fill()}
  const path=(co,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(...co[0]);for(let j=1;j<co.length;j++)ctx.lineTo(...co[j]);ctx.closePath();ctx.fill()}
  const hatch=(p,c,dy=.65,r=.16)=>{
   ctx.save();ctx.beginPath()
   for(const [a,b] of p)ctx.lineTo(a,b)
   ctx.closePath();ctx.clip()
   const tile=document.createElement('canvas')
   const unit=Math.round(4*dy)
   tile.width=unit;tile.height=2*unit
   const tc=tile.getContext('2d');tc.fillStyle=c
   tc.fillRect(0,0,r*4,r*4);tc.fillRect(unit/2,unit,r*4,r*4)
   ctx.scale(.25,.25);ctx.fillStyle=ctx.createPattern(tile,'repeat')
   ctx.fillRect(-2300,-320,4600,600)
   ctx.restore()
  }
  const stratum=(base,amp,c,hatched=false)=>{
   let pts=[[-570,60],[-570,base]]
   for(let x=-566;x<=572;x+=4){
    const y=base+amp*(.46*Math.sin(x/61)+.22*Math.sin(x/25)+.45*Math.sin(x/73+1.4)+.07*Math.sin(x/8))
    pts.push([x,y+range(-.3,.3)])
   }
   pts.push([576,60]);path(pts,c)
   if(hatched)hatch(pts,B,.97,.34)
  }
  rect(-574,-top,1148,ht,sky[0])
  stratum(-110,24,sky[1]);stratum(-90,13,sky[2])
  stratum(-69,17,sky[3]);stratum(-51,18,sky[4],true)
  if(!dawn)for(let i=0;i<315;i++){
   let x=range(-554,554),y=range(-143,-73)
   if(!afternoon)disk(x,y,range(.12,.36),pick([P,G,S,S]))
  }
  // Keep the horizon and all subsequent sites in place across shifts.
  seed=3841166
  const streak=(x,y,a,b,c)=>path([[x,y],[x+.47*a,y-.61*b],[x+.73*a,y-.52*b],[x+a,y-.87*b],[x+.64*a,y-.12*b],[x+.31*a,y+.14*b]],c)
  for(let j=0;j<78;j++){
   let x=range(-558,532),y=range(-141,-44),c=sky[y<-111?1:y<-86?2:y<-70?3:4]
   for(let k=0;k<8;k++)streak(x+range(-23,23),y+range(-3,3),range(11,59),range(.23,2.8),c)
  }
  const [a,b]=print.sun
  const rad=exchange?20:dawn?18:16.7
  disk(a+1.15,b+.3,rad, dawn?Y:exchange?O:'#98bdbd')
  disk(a,b,rad,sky[5])
  // Broken runs of ink across the lower rim.
  streak(a-15,b+12,51,3.2,sky[3]);streak(a+6,b+8.7,55,2.1,sky[3])
  streak(a-40,b-8,30,1.35,sky[2]);streak(a-42,b-6,32,1.15,sky[2])
  if(overcast){
   // A bank rolled in over the second shift. Leave a thin silver edge
   // where the moon catches the trailing shreds above the station.
   const bank=[[-187,-69],[-97,-64],[-54,-66],[-18,-61],[24,-59],[15,-57],
    [51,-55],[105,-55],[80,-51],[4,-53],[-24,-52],[-67,-56],[-134,-60]]
   path(bank,sky[2]);hatch(bank,B,1.25,.54)
   streak(-75,-66,83,-5,S);streak(-47,-64,47,-3,sky[3])
   streak(-30,-50,137,2,sky[3]);streak(-20,-57,42,1.3,sky[4])
   streak(2,-71,138,13,sky[1]);streak(15,-68,106,10,sky[2])
  }else if(crew){
   // One narrow strip of port glow under the cleared cloud ceiling.
   streak(-89,-41,128,5.5,sky[4]);streak(-32,-44,88,1.3,Y)
   streak(-56,-42,111,1.2,P);streak(18,-46,96,5,sky[3])
   streak(32,-68,102,4,sky[2])
  }else if(ebb||sunset){
   streak(-73,b+5,99,3,sky[3]);streak(6,b+11,101,4,sky[4])
   streak(-38,b-14,93,1.3,sky[4])
  }
  for(let i=0;i<3;i++){
   const pts=[[-565,18]]
   let walk=0
   for(let x=-564;x<572;x+=range(.65,3.3)){
    walk=Math.max(-3.5,Math.min(3.5,walk+range(-1,1)))
    let h=-42+9.6*i+walk+4*Math.sin(x/14+i)+2*Math.sin(x/6)+6*Math.cos(x/33+.25)
    pts.push([x,h+range(-1.1,.5)])
   }
   pts.push([576,19]);path(pts,[dawn?S:G,M,B][i])
   if(i===0)hatch(pts,M,1.18,.42)
  }
  // Dense far hillside. Irregular lit flats, roof tanks and TV aerials.
  function house(x,y,a,h,c,foreground){
   const side=a*range(.17,.39),lit=pick([P,S,G,S,Y,P]),phase=range(.09,.56)
   rect(x,y,a,h,c);rect(x+a-side,y,side,h,c===B?M:D)
   rect(x+.6,y-.53,a*.52,.6,c)
   if(a>4){
    rect(x+a*.54,y-1.6,a*.21,1.7,c)
    rect(x+a*.31,y-2.55,.19,3,c)
    rect(x+a*.25,y-2,.82,.18,c)
   }
   let spacing=range(1.02,1.63),pitch=range(1.12,1.58)
   for(let j=.82;j<h-.5;j+=pitch){
    if(rng()<.23)rect(x-.19,y+j-.51,a+.2,.26,pick([B,D,M]))
    if(rng()<.11)continue
    for(let k=.36;k<a-side-.12;k+=spacing){
     if(rng()<phase)rect(x+k,y+j,range(.37,spacing-.1),range(.25,.79),windowInk(rng()<.68?lit:pick([P,Y,S,G,B]),x+k,y+j))
     else if(rng()<.31)rect(x+k,y+j,.6,.41,c===D?M:B)
    }
   }
   if(foreground&&rng()<.35)rect(x+a-side,y+.3,.35,h*.79,lit)
  }
  for(let j=0;j<2;j++)for(let x=-560;x<563;){
   const a=range(2.2,7.8), h=range(8,30)-j*6+2*Math.sin(x/4)
   house(x,-h,a,h+1,pick([B,M,B,D,M]),j);x+=a+range(-.5,2.6)
  }
  rect(-570,-1.6,1140,58,D)
  for(let i=0;i<440;i++)rect(range(-545,545),range(-2.7,-.7),range(.39,2.86),range(.23,.68),pick([P,S,Y,O]))
  // A few gulls cut into the sky.
  const gulls=overcast?[[44,-47,.49],[57,-49,.37]]:crew?[[-22,-54,.5],[-34,-56,.4]]:
    ebb?[[37,-64,.7],[49,-57,.5],[63,-65,.8],[-37,-59,.64]]:sunset?[[36,-59,.69],[54,-66,.4],[68,-64,.75]]:
    [[-23,-70,.79],[-12,-65,.5],[-8,-69,.35],[65,-63,.66],[101,-60,.8]]
  for(const [x,y,k] of gulls){
   path([[x-8*k,y-3*k],[x-3*k,y-2*k],[x,y],[x+2*k,y-2*k],[x+8*k,y-3*k],[x+3*k,y-1.45*k],[x,y+1.2*k],[x-4*k,y-1.8*k]],D)
  }
  ctx.restore()
  target.drawImage(plate,0,0)
 }
 const horizon=sign(layer,0,0,0,1,1,paint,3072,768)
 const band=new THREE.PlaneGeometry(1,1,100,1),pos=band.getAttribute('position')
 for(let j=0;j<pos.count;j++){
  let a=pos.getX(j)*arc
  pos.setXYZ(j,Math.sin(a)*farRadius,pos.getY(j)>0?top:bottom,-farRadius*Math.cos(a))
 }
 band.computeVertexNormals()
 horizon.geometry.dispose();horizon.geometry=band
 horizon.material.side=THREE.DoubleSide
 if(horizon.material.map){
  horizon.material.map.generateMipmaps=true;horizon.material.map.anisotropy=1
  horizon.material.map.minFilter=THREE.LinearMipmapLinearFilter
  horizon.material.map.magFilter=THREE.LinearFilter
  horizon.material.map.needsUpdate=true
 }
 // Keep the near three-dimensional terraces around the sides of the inlet.
 // At its centre there must be a clear line of sight to the far shore.
 const terrace=(r,a)=>group(layer,r*Math.sin(a),-.65,-r*Math.cos(a),-a)
 // Pool thousands of window and ripple cuts before press.js bakes them.
 // This keeps setup proportional to the number of buildings and pigments.
 const cuts=new Map()
 const inkFor=(g,c)=>{
  if(!cuts.has(g))cuts.set(g,new Map())
  let pigments=cuts.get(g)
  if(!pigments.has(c))pigments.set(c,[])
  return pigments.get(c)
 }
 const front=(g,x,y,z,w,h,c)=>inkFor(g,c).push(
  x,y,z,x+w,y,z,x+w,y+h,z, x,y,z,x+w,y+h,z,x,y+h,z
 )
 function flats(a,r,w,h,d){
  const g=terrace(r,a)
  const rear=pick([D,B,B,D,M]),side=w*range(.17,.33),cx=pick([M,G,B]),bright=pick([P,S,S,G,Y])
  box(g,0,h*.5,0,w,h,d,rear)
  box(g,(w-side)*.5,h*.48,d*.5,side,h*.96,1.04,cx)
  box(g,-w*.08,h+.23,-.1,w*.56,.46,d*.81,rear)
  if(h>15){
   box(g,-w*.16,h+.59,-.2,w*.19,.81,d*.38,cx)
   line(g,[[w*.15,h,0],[w*.15,h+1.85,0]],D)
   line(g,[[w*.15-.35,h+1.45,0],[w*.15+.5,h+1.45,0]],D)
   if(rng()<.37)front(g,w*.15-.13,h+1.81,.02,.26,.26,O)
  }
  const lit=range(.14,.61),pitch=range(.77,1.28),width=range(.55,1.2)
  for(let y=.52;y<h-.49;y+=pitch){
   if(rng()<.28)front(g,-w/2-.21,y-.31,d/2+.11,w-side+.22,.18,pick([I,M,G]))
   if(rng()<.23)continue
   for(let x=-w*.5+.15;x+width<w*.5-side;x+=width){
    const on=rng()<lit
    if(on||rng()<.39)front(g,x,y,d*.5+.065,width*range(.51,.91),range(.2,.44),on?windowInk(rng()<.52?bright:pick([P,Y,S,G,M]),x+a*r,y):pick([D,M,I]))
   }
   if(rng()<.4)front(g,w*.5-side*.83,y,d*.5+.58,side*.52,.28,windowInk(pick([B,D,G,S]),a*r,y))
  }
  if(rng()<.21)front(g,-w*.48,h*.33,d/2+.15,.26,h*.64,pick([G,S,M,O]))
 }
 for(let a=-2.05;a<2.06;){
  const r=range(102,157),w=range(3.4,8.7)
  const notch=Math.abs(a-.037)<.115
  const height=notch?range(6.6,12.3):range(11,23)+Math.sin(a*27)*3.1
  flats(a,r,w,height,range(3.65,7.1))
  a+=w/r+range(.01,.048)
 }
 for(let [x,r,w,h] of [[-.37,113,7.1,19],[-.253,126,6.3,27.8],[-.197,119,4.9,23.7],[-.109,116,5.7,21],[-.062,132,4.3,17],[.145,114,5.6,15.1],[.22,119,7.4,24.5],[.28,127,6.2,29],[.39,116,4.9,20.1]])flats(x,r,w,h,5.4)
 // At the water's edge lights run in interrupted chains along the apron.
 for(let a=-2.04;a<=2.1;a+=.138){
  const r=96,g=terrace(r,a)
  box(g,0,.55,0,14,1.1,3,D)
  if(ebb)box(g,0,-.24,0,14,.51,2.95,I)
  for(let x=-6.8;x<7;x+=range(.37,1.2)){
   front(g,x,range(.43,.99),1.58,range(.13,.55),.15,pick([P,Y,O,G,S]))
  }
  const j=range(-2,2)
  box(g,j,1.75,-.39,range(4,8),1.59,1.8,pick([I,B,D,M]))
  for(let x=-2;x<2;x+=.68)front(g,x+j,1.42,.59,.45,.3,pick([M,D,Y,P]))
  for(let x of [-5.8,5.8])box(g,x,.92,1.5,.21,1.98,.19,I)
 }
 function crane(a,r,k){
  let g=terrace(r,a);g.scale.setScalar(k)
  box(g,0,6.5,0,.43,13,.77,D)
  box(g,0,9.5,0,2.7,1.45,.94,I)
  box(g,-2.4,10.34,0,15,.45,.81,D)
  line(g,[[-9.2,10.36,0],[0,13.6,0],[4.1,10.3,0]],D)
  line(g,[[-7.8,10.33,0],[-7.8,6.1,0],[-7.5,5.9,0],[-7.38,6.3,0]],I)
  front(g,-.17,13.25,.1,.37,.36,O)
  for(const x of [-1.48,1.48])rod(g,[0,8,0],[x,0,0],.11,D,4)
 }
 crane(-.184,91,.95);crane(.161,91,1.04)
 crane(.8,95,1.15);crane(-.72,91,.96)
 // Water and separate chips of reflection, in short runs near streetlights.
 const water=ebb?group(layer,0,-.43,0):layer
 const bed=-.65
 face(water,[[-320,bed,320],[320,bed,320],[320,bed,-320],[-320,bed,-320]],sea)
 function ripple(g,x,z,w,d,c,level=-.644){
  const y=level+range(.0002,.006),bend=range(-.18,.19)*w
  inkFor(g,c).push(x-w*.5,y,z,x+w*.5,y,z-d*.36,x+bend,y,z+d*.64)
 }
 const glitter=group(water),glimmer=group(water)
 for(let j=0;j<2400;j++){
  const z=-6.75-80*rng()**2.25
  const x=(8-z)*range(-1.62,1.62),k=(-z+4)*.08
  ripple(j%8===0?glimmer:water,x,z,k*range(.19,2.5),range(.08,.42)*k,pick([B,M,M,G,D,B,G,G,M]))
 }
 for(let j=0;j<32;j++){
  const angle=j===0?(print.dark?print.sun[0]/farRadius:.064):range(-1.19,1.19)
  const shine=j===0?(dawn?O:exchange?Y:overcast?S:P):pick([G,P,Y,S,A,S,S,S,M])
  const reach=j===0?8:range(9,27)
  for(let i=0;i<38;i++){
   let z=-reach-rng()**2*55,spread=range(.006,.047)
   let x=(5-z)*(angle+range(-spread,spread))
   ripple(i%4===0?glitter:water,x,z,range(.009,.041)*(8-z),range(.15,.57)*(-z)*.06,rng()<.63?shine:pick([G,S,B,M]))
  }
 }
 // At the side counters the view is almost parallel to the pier.
 // Turn these cuts by a quarter turn, so the far water never ends in a
 // patch of perfectly flat colour just beyond the side rails.
 const frontSeed=seed
 for(const side of [-1,1]){
  const reach=group(water,0,0,0,-side*Math.PI/2)
  for(let i=0;i<360;i++){
   const z=-11-rng()**2*68,k=(-z+4)*.071
   const x=range(-1.1,1.1)*(-z+1)
   ripple(reach,x,z,k*range(.43,2.3),k*range(.13,.3),pick([B,G,D,M,B,G,M,S]))
  }
 }
 seed=frontSeed
 move(glitter,(time,dt,flags)=>{
  if(!flags.reduce){glitter.position.x=.075*Math.sin(time*1.18);glitter.position.z=.08*Math.cos(time*.83)}
 })
 move(glimmer,(time,dt,flags)=>{
  if(!flags.reduce){glimmer.position.x=.09*Math.cos(time*.75);glimmer.position.z=.056*Math.sin(time*.5)}
 })
 if(ebb){
  // The high-water stain stays level with the pier, unlike the floating hull.
  for(let x of [-4.15,-3.78,3.62,4.03]){
   const z=x<0?-13.8:-14.3
   cyl(layer,x,-.47,z,.117,.16,1.38,D,7)
   cyl(layer,x,-.68,z,.151,.16,.092,S,7)
   cyl(layer,x,.08,z,.128,.132,.13,Y,7)
   cyl(layer,x,-.08,z,.132,.134,.095,P,7)
  }
 }
 // A working double-ended ferry. Planked sheer line rises at both ends.
 const ferryX=overcast?-1.14:crew?-.92:ebb?1.65:sunset?1.45:0
 const ferryZ=ebb?-17.2:dawn?-13.5:sunset?-21.6:afternoon?-16.8:overcast?-24.9:-19.9
 const boat=group(water,ferryX,-.633,ferryZ,overcast?.25:-.135)
 const body=group(boat)
 const beam=(x,y,z,w,h,d,c)=>box(body,x,y,z,w,h,d,c)
 const sections=[[-3.21,.038,.29],[-2.71,.67,.115],[-2.03,.85,0],[1.85,.85,0],[2.56,.7,.122],[3.23,.057,.33]]
 const shell=[[.01,.74,.01,I],[.105,.86,.16,O],[.255,1,.58,M],[.336,1.023,.79,D],[.383,1.033,1,P]]
 const at=([x,r,lift],[h,scale,lean],side)=>[x,r>.1?h+lift*lean:h+lift*lean+.01,r*scale*side]
 for(let j=1;j<sections.length;j++){
  for(let t=1;t<shell.length;t++){
   for(const side of [-1,1]){
    const q=at(sections[j-1],shell[t-1],side),r=at(sections[j],shell[t-1],side)
    const s=at(sections[j],shell[t],side),v=at(sections[j-1],shell[t],side)
    face(body,[q,r,s],shell[t][3]);face(body,[q,s,v],shell[t][3])
   }
  }
  face(body,[at(sections[j-1],shell[4],1),at(sections[j],shell[4],1),at(sections[j],shell[4],-1),at(sections[j-1],shell[4],-1)],D)
 }
 for(let level=0;level<2;level++){
  let y=.4+level*.432
  beam(0,y+.17,0,4.93,.35,1.29,I)
  beam(0,y+.383,0,5.52,.085,1.65,P)
  beam(0,y+.332,0,5.44,.046,1.61,M)
  for(let side of [-1,1]){
   for(let j=0;j<16;j++){
    let x=-2.35+j*.313
    const lamp=pick([P,Y,P,P,P,S])
    const glass=crew?(j%4===0?'#fff5cc':Y):overcast&&level===1&&j>7?G:lamp
    beam(x,y+.197,.651*side,.239,.238,.02,glass)
    if(rng()<.55){
     beam(x+.035,y+.108,.685*side,.122,.106,.021,D)
     ball(body,x+.033,y+.18,.686*side,.046,.054,.018,D,5)
    }
    beam(x+.142,y+.168,.709*side,.035,.35,.08,M)
   }
   beam(0,y+.112,.736*side,5.34,.029,.018,D)
   beam(0,y+.024,.74*side,5.39,.052,.06,P)
  }
  for(let side of [-1,1])for(let k=-2;k<=2;k++)beam(2.476*side,y+.2,.23*k,.035,.217,.162,P)
 }
 beam(0,1.274,0,5.54,.029,1.69,D)
 beam(.07,1.326,0,2.42,.08,.69,M)
 beam(1.63,1.434,0,.83,.32,.99,S)
 beam(1.63,1.604,0,1.01,.076,1.17,D)
 beam(1.63,1.638,0,1.015,.025,1.18,P)
 for(let k=-1;k<=1;k++){
  beam(1.63+k*.235,1.467,.504,.183,.157,.047,D)
  beam(2.055,1.463,k*.261,.028,.159,.178,D)
 }
 // Short vermilion-belted stack, guy wires, steaming light.
 cyl(body,-.48,1.573,0,.179,.195,.53,M,12)
 cyl(body,-.48,1.566,0,.194,.195,.138,O,12)
 cyl(body,-.48,1.84,0,.21,.203,.084,I,12)
 cyl(body,-.48,1.76,0,.188,.19,.074,P,12)
 for(let x of [-2.1,1.7]){
  const tip=x>0?2.29:1.93
  rod(body,[x,1.27,0],[x,tip,0],.018,I,5)
  rod(body,[x-.26,tip-.27,0],[x+.24,tip-.27,0],.014,I,4)
  line(body,[[x-.72,1.294,0],[x,tip-.16,0],[x+.71,1.294,0]],D)
  ball(body,x,tip+.015,0,.043,.04,.039,P,5)
 }
 face(body,[[1.69,2.255,0],[1.178,2.152,.05],[1.66,2.081,.013]],O)
 if(crew){
  // Amber deck lamps are still on when Yan's crew boat pulls away.
  for(let j=-2;j<=2;j++){
   beam(j,1.29,.861,.24,.072,.044,Y)
   beam(j,1.327,.872,.15,.058,.047,'#fff1cb')
  }
  beam(1.7,2.226,0,.112,.13,.1,'#ffe090')
  beam(2.91,.648,.265,.13,.09,.17,O)
 }
 for(let x of [-2.28,-1.19,.06,1.28,2.31]){
  const t=torus(body,x,.321,.884,.082,.034,I,10)
  t.scale.set(.89,1.21,1)
  line(body,[[x-.042,.481,.811],[x,.38,.903]],I)
 }
 // Wake is attached to the waterline; only the cabin rocks.
 const wake=group(boat)
 for(let j=0;j<71;j++){
  const x=range(-5.13,3.28)
  let z=x>2.38?range(.045,.81):.87+range(0,x<-2.3?.44:.13)
  ripple(wake,x,z,range(.13,.69),range(.09,.34),pick([G,P,G,S,S,P]),.006)
 }
 if(crew){
  for(let j=0;j<56;j++){
   const z=range(.97,3.15),x=range(-1.96,2.26)
   ripple(wake,x,z,range(.09,.72),range(.04,.28),pick([P,Y,Y,S,A]),.007)
  }
 }
 if(crew||ebb||sunset){
  const shade=crew?P:sunset?Y:O
  for(let j=0;j<74;j++){
   const z=-range(7.2,33),width=range(.02,.086)
   ripple(glitter,(5-z)*(print.sun[0]/farRadius+range(-width,width)),z,
    range(.12,.93),range(.09,.44),pick([shade,shade,S,Y]),-.642)
  }
 }

 for(const [g,pigments] of cuts)for(const [c,xyz] of pigments){
  const mesh=face(g,[],c)
  mesh.geometry.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3))
 }
 cuts.clear()
 if(dawn){boat.visible=false;return}
 const scale=dawn?1.32:exchange?.86:1
 body.scale.setScalar(scale);wake.scale.setScalar(scale)
 let departure
 move(boat,(t,dt,flags)=>{
  if(crew){
   // Air time never advances the ledger. A departure already recorded on
   // load, or seen with reduced motion, starts in the final position.
   if(flags.yan)departure=null
   else if(departure==null||flags.reduce)departure=departure===null&&!flags.reduce?t:t-9
   const f=departure==null?0:Math.max(0,Math.min(1,(t-departure)/9))
   const run=f*f*(3-2*f)
   boat.position.x=ferryX+5.3*run
   boat.position.z=ferryZ-11*run
   boat.rotation.y=-.135+.76*run
   return
  }
  if(flags.reduce)return
  boat.position.x=ferryX+Math.sin(t*.061)*1.18
 })
 move(body,(t,dt,flags)=>{
  if(flags.reduce)return
  body.position.y=.027*Math.sin(t*.96)
  body.rotation.z=.008*Math.cos(t*.83)
 })
}
