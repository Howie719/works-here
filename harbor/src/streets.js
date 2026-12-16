// Salt Pier, built in metres. Each stop has a real position, a working side
// and a clear approach. These same coordinates drive walking, maps and sound.
const shoreTide33=new Set((typeof tide33Places==='undefined'?[]:tide33Places).map(a=>a[0]))
const shoreGrove33=new Set((typeof grove33Places==='undefined'?[]:grove33Places).map(a=>a[0]))
function island33(id){return shoreTide33.has(id)||shoreGrove33.has(id)}
function islandIcon33(id,d){
 const icon=shoreTide33.has(id)&&typeof tide33Icons!=='undefined'?tide33Icons[id]:
   shoreGrove33.has(id)&&typeof grove33Icons!=='undefined'?grove33Icons[id]:null
 return typeof icon==='function'?icon(d):icon
}
const saltPlaces=[
 ...(typeof quay34Places==='undefined'?[]:quay34Places),
 ...(typeof tide33Places==='undefined'?[]:tide33Places),
 ...(typeof grove33Places==='undefined'?[]:grove33Places),
 ['mei','Mei’s suitcase',-2.65,19.4,.68,1.12],
 ['bell','Ship’s bell',2.76,17.9,-.84,1.45],
 ['wake','The last rail',-6.85,18.1,.65,1.1],
 ['loom','Wind fish',6.67,18.4,-.45,2.02],
 ...linerPlaces,
 ['ice','Ice on a stick',-3.96,4.3,1.14,1.02],
 ...eastPlaces,...lanternPlaces,...ferryPlaces,
 ...(typeof district32Places==='undefined'?[]:district32Places),
 ['cat','The listener',4.75,2.66,-1.28,.6],
 ['press','Bill wall',-4.9,-2.24,1.57,1.37],
 ['foundry','Repair club',-10.15,-6.25,1.57,1.14],
 ['shelf','Borrowed back',-7.34,-9.32,.07,1.23],
 ['busker','Pot orchestra',3.98,-7.15,-.92,1.08],
 ['sleep','Shade for one',-3.93,-10.62,1.47,.92],
 ['oldseat','Waiting bench',12.82,-14.42,-1.57,1.02],
 ['tides','Boat shed',19.7,1.05,0,1.11,1.8],
 ...(typeof upper3Places==='undefined'?[]:upper3Places),
 ...(typeof gardens31Places==='undefined'?[]:gardens31Places),
 ['dock','Ferry gate',6.85,-17.06,-.41,1.24],
 ['wash','The drip line',-12.06,-16.95,.09,1.37],
 ['radio','Rain cat',-20.5,-14.65,1.57,1.27],
 ['exchange','Exchange',-3.98,-21.21,1.54,1.27],
 ['loweye','Low Light',69.47,53.174,Math.PI,1.69,1.93],
 ['light','Breakwater',.38,-29.45,0,1.02]
].map(([id,name,x,z,ry,y,reach])=>({id,name,x,z,ry,y,reach}))
function saltHeight(z,x=0){
 if(x>50){
  const a=typeof tide33Height==='function'?tide33Height(x,z):null
  if(a!=null)return a
  const b=typeof grove33Height==='function'?grove33Height(x,z):null
  if(b!=null)return b
 }
 if(x>=16.9&&x<=23.5&&z< -17.7&&typeof district32Height==='function')return district32Height(x,z);if(x>=100.26&&z>=42&&typeof gardens31Height==='function')return gardens31Height(x,z);if(x>50&&typeof upper3Height==='function')return upper3Height(x,z);if(x>20)return 0;if(x<=-5.25&&z< -18.1)return lanternHeight(x,z);return Math.max(0,Math.min(2.85,(z-7)*.285))}
function paintHarbor(H,images,gl,fullDetail=true){
 const {root,group:G,box:B,ball:E,cyl:C,rod:R,torus:O,face:F,sign:S,move:M,rand:r}=H,T=THREE
 const pi=Math.PI, sin=Math.sin, cos=Math.cos
 const ink='#18202f',blue='#254050',teal='#287778',duck='#5ba193',ice='#93bfaf',white='#dad9bd',lit='#e1e7d0',amber='#e4bb79',rust='#854939',red='#bb533e',ochre='#ae885b',wood='#6b5049',slate='#405769',wine='#563041',navy='#1b2b3e'
 const pick=a=>a[Math.floor(r()*a.length)],mix=[red,teal,ochre,wine,slate,duck,rust],warm=[wood,rust,ochre,white],washes=[blue,ink,navy,slate,teal]
 const row=(n,f)=>{for(let i=0;i<n;i++)f(i)}
 const paints={}
 function make(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return c}
 function scuff(g,w,h,n,size=27){
  g.save();row(n,()=>{g.fillStyle=pick(['#fcdfb8','#100d21','#392233','#061f2d']);g.globalAlpha=r()*.31;g.fillRect(r()*w,r()*h,r()**3*size+1,r()*3+.3)});g.restore()
 }
 function paper(key,w,h,draw){
  const canvas=make(w,h,draw),map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  paints[key]=new T.MeshBasicMaterial({map,side:T.DoubleSide,alphaTest:.36})
 }
 const planes={}
 function skin(p,key,x,y,z,w,h,ry=0,rx=0){
  if(!paints[key])return G(p,x,y,z,ry)
  const m=new T.Mesh(planes.unit??=new T.PlaneGeometry(),paints[key]);m.scale.set(w,h,1)
  m.rotation.order='YXZ';m.rotation.y=ry;m.rotation.x=rx;m.position.set(x,y,z);p.add(m);return m
 }
 function rug(p,k,x,z,w,d,y=.018){return skin(p,k,x,y,z,w,d,0,-pi/2)}
 function dust(k,cols){
  paper(k,256,256,(g,w,h)=>{let a=g.createRadialGradient(128,128,0,128,128,128)
   cols.forEach((c,i)=>a.addColorStop(i/(cols.length-1),c));g.fillStyle=a;g.fillRect(0,0,256,256)})
  Object.assign(paints[k],{transparent:true,depthWrite:false,alphaTest:0})
 }
 dust('shade',['#0c0d21ea','#121022ae','#0f1a2d60','#03172500'])
 dust('heat',['#f6d8a782','#d7af8040','#e9995412','#ffb27500'])
 dust('bloom',['#f6eccf7d','#d7d3b62b','#c8af940d','#ffb25100'])
 paints.bloom.blending=T.AdditiveBlending
 function glow(p,x,y,z,size=1.5){
  if(!gl)return
  const obj=new T.Sprite(new T.SpriteMaterial({map:paints.bloom.map,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
  p.add(obj);obj.position.set(x,y,z);obj.scale.setScalar(size)
  M(obj,(t,d,f)=>{obj.material.opacity=.78*(1-.9*calendar21.daylight(f.minute??0))})
 }
 function light(p,x,y,z,s=1){
  const m=G(p,x,y,z);m.scale.setScalar(s)
  C(m,0,.15,0,.078,.27,.17,ink);C(m,0,.071,0,.27,.27,.014,amber)
  E(m,0,0,0,.099,.133,.099,lit);glow(m,0,-.046,.02,1.88)
 }
 function tag(p,x,y,z,w,h,text,fg,bg,tilt=0,casual=false){
  const a=Math.ceil(Math.max(120,Math.min(928,w*258))),b=Math.max(55,Math.round(a*h/w))
  const m=S(p,x,y,z,w,h,(g,W,V)=>{
   if(typeof saltShop22==='function')return saltShop22(g,W,V,text,fg,bg)
   g.fillStyle=bg;g.fillRect(0,0,W,V);g.textAlign='center';g.textBaseline='middle';g.fillStyle=fg
   g.font=Math.floor(V*(casual?.74:.88))+'px '+(casual?'Voice':'Pier')
   g.fillText(text,W*.5,V*(casual?.54:.56),W*.92);scuff(g,W,V,W*V*.068)
  },a,b)
  m.rotation.z=tilt;return m
 }
 function cord(p,a,b,dip,count=0,kind=0){
  let prev=a
  row(18,i=>{
   let q=(i+1)/18,point=a.map((v,k)=>v+(b[k]-v)*q-(k===1?4*q*(1-q)*dip:0))
   R(p,prev,point,.014,ink,4)
   if(count&&i%count===1){
    const g=G(p,...point,Math.atan2(a[2]-b[2],b[0]-a[0]))
    if(kind===1){
     const on=(Math.abs(a[2])+i)%5<2
     C(g,0,-.07,0,.04,.05,.13,ink);E(g,0,-.196,0,.057,.073,.057,on?lit:'#617984',6)
     if(on)glow(g,0,-.16,0,.53)
    }
    else{
     const col=pick(['#965548','#bb9361','#b7c6b7','#628e87','#376c6c'])
     if((i+Math.round(a[0]))%5!==0){
      F(g,[[-.2,0,0],[.18,0,0],[.09,-.44,0]],col)
      R(g,[-.18,-.015,0],[.17,-.015,0],.011,slate)
     }
     M(g,(t,d,f)=>g.rotation.x=.25+.28*sin(t*2+i*.54))
    }
   }
   prev=point
  })
 }
 function rail(p,x,z,dx,dz,n,h=1.04,col=ink){
  row(n+1,i=>{C(p,x+dx*i/n,h*.5,z+dz*i/n,.032,.047,h,col,6);C(p,x+dx*i/n,.071,z+dz*i/n,.066,.07,.142,col,6)})
  for(let y of [.27,.58,h])R(p,[x,y,z],[x+dx,y,z+dz],y===h?.046:.019,y===h?ochre:col)
 }
 function ring(p,x,y,z,s=1){
  const g=G(p,x,y,z);g.scale.setScalar(s)
  O(g,0,0,0,.39,.086,red,30);O(g,0,0,0,.53,.018,white)
  row(4,i=>{let u=G(g);u.rotation.z=pi*(i*.5+.116);C(u,0,.39,0,.091,.091,.16,white).rotation.z=pi/2})
 }
 function crate(p,x,y,z,col,ry=0){
  const g=G(p,x,y,z,ry)
  B(g,0,.18,0,.76,.35,.56,ink)
  for(let dx of [-1,1]){
   for(let j of [0,1,2]){
    B(g,0,.064+j*.126,dx*.294,.798,.101,.04,col)
    B(g,.4*dx,.064+j*.126,0,.04,.104,.599,col)
   }
   for(let dz of [-1,1])B(g,.35*dx,.18,dz*.311,.071,.389,.034,col===teal?duck:ochre)
  }
 }
 function tub(p,x,z,s=.7){
  const m=G(p,x,0,z);m.scale.setScalar(s)
  C(m,0,.28,0,.34,.24,.55,pick([teal,rust,wood]));C(m,0,.55,0,.37,.37,.06,ochre)
  row(20,i=>{const a=G(m,0,.54,0,r()*pi*2),h=.22+r()*.86,b=.12+r()*.48
   F(a,[[0,0,0],[-.12,h*.65,b*.28],[-.02,h,b*.65],[.02,h-.18,b],[.11,h*.52,b*.4]],pick(['#49836d','#749257','#45766a','#afaf69','#2c5852']))})
 }
 // Sky, waves and long glints. The painted horizon sits behind real decks,
 // terraces and boat traffic. UVs meet on alternate mirrored edges.
 paper('sky',2172,1304,saltSky22)
 const horizon=.865,far=194,ht=far*2*1304/2172
 for(let i=0;i<4;i++){
  const g=G(root,0,0,0,-i*pi/2-.2)
  let m=skin(g,'sky',0,(horizon-.5)*ht-1.8,-far,far*2+.12,ht);if(i%2)m.scale.x*=-1
  m.material.fog=false
  M(g,(t,dt,f)=>{g.position.x=f.eye.x;g.position.z=f.eye.z})
 }
 // Sample the top strip of the same sky above the four walls. Matching the
 // light and haze here also covers the corners on wide, high-pitch views.
 const zenith=G(root,0,0,0,-.2)
 const roof=skin(zenith,'sky',0,horizon*ht-1.93,0,far*2+.46,far*2+.46,0,pi/2)
 roof.geometry=roof.geometry.clone()
 const skyUV=roof.geometry.attributes.uv
 for(let i=0;i<skyUV.count;i++)skyUV.setY(i,.932+.067*skyUV.getY(i))
 M(zenith,(t,dt,f)=>{zenith.position.x=f.eye.x;zenith.position.z=f.eye.z})
 paper('water',1536,1024,saltSea22)
 for(let i=-3;i<=5;i++)for(let j=-4;j<=4;j++){
  let m=rug(root,'water',i*59,j*59,59.01,59.01,-1.39);if(i%2)m.scale.x*=-1;if(j%2)m.scale.y*=-1
 }
 row(5,j=>{
  const g=G(root)
  row(140,i=>{let x=r()*110-55,z=r()*119-56
   B(g,x,-1.35+r()*.026,z,.16+r()**3*2,.009,.025+r()*.07,pick([slate,'#839da5',blue,blue,'#517780']))})
  M(g,t=>{g.position.y=.02*sin(t+j*4);g.position.x=.58*sin(t*.32+j*6)})
 })
 function skiff(x,z,size,speed,clr){
  const g=G(root,x,-1.24,z,pi*.5);g.scale.setScalar(size)
  const shell=[[-1.08,-2.5],[1.08,-2.5],[1.12,1.66],[0,3.24],[-1.12,1.66]]
  shell.forEach(([x,z],i)=>{let [X,Z]=shell[(i+1)%5];F(g,[[x,.44,z],[X,.44,Z],[.81*X,-.42,Z],[.81*x,-.42,z]],clr);R(g,[x,.45,z],[X,.45,Z],.043,white)})
  F(g,shell.map(([x,z])=>[x,.394,z]),wood);B(g,0,.73,-.71,1.7,.92,1.99,white)
  B(g,0,.96,-.7,1.74,.31,2.04,blue);B(g,0,1.3,-.73,1.94,.13,2.12,clr)
  C(g,0,1.21,.8,.031,.052,2.4,ink,6);cord(g,[0,2.4,.79],[0,1.3,-1.75],.21)
  E(g,0,2.4,.8,.064,.085,.064,lit);glow(g,0,2.45,.8)
  M(g,t=>{g.rotation.x=sin(t*.97+x)*.032;g.position.y=-1.2+.065*sin(t*1.46+z);if(speed)g.position.x=x+sin(t*speed)*(z<0?10:19)})
 }
 skiff(-27,12,1.2,0,teal);skiff(0,-39,2.35,.036,red);skiff(-12,-52,2,.027,teal);skiff(47,93,2.4,.022,teal)
 // Passenger liner. Island in reach directly across the gangway.
 const ship=G(root,0,2.85,17)
 M(ship,(t,dt,f)=>{const offset=linerOffset(f.sail);ship.position.set(offset.x,2.85,17+offset.z)})
 paintLiner(H,ship,gl)
 B(ship,0,-2.34,5.5,18.4,4.6,11,navy);B(ship,0,-.38,5.48,18.4,.65,11.02,white);B(ship,0,-.85,5.48,18.4,.27,11.03,red)
 // Planks sit on a full thickness deck all the way to the outboard rail.
 B(ship,0,-.027,5.5,18.395,.054,11,wood)
 paper('teak',960,960,(g,w,h)=>{
  const {r,pick,rect,line,arc,grain}=saltStudio22(g,1903)
  rect(0,0,w,h,'#272e36')
  row(30,i=>{
   const x=i*32,y=40+r()*860
   rect(x,0,30.6,h,pick(['#665655','#705d55','#705b56','#6a5b56','#665352']))
   rect(x,y,31,2,'#35353c')
   for(let d of [6,23])for(let b of [-7,9]){
    arc(x+d,y+b,1.9,'#322f34');arc(x+d,y+b-1,1,'#afaaa0')
   }
   for(let j=0;j<80;j++){
    const a=x+1+r()*28,u=r()*h
    line(a,u,a+r()-.5,u+r()*164,pick(['#deceb811','#23243d17']),r()+.5)
   }
  })
  grain(w,h,14000,3)
 })
 for(let i=-2;i<2;i++)for(let k of [0,1])rug(ship,'teak',4.6*i+2.3,2.75+5.5*k,4.6,5.5,.001)
 B(ship,0,7.16,9,18.2,7,3.26,'#94a9a9')
 for(let j=0;j<2;j++){
  const y=5.2+j*3.24
  B(ship,0,y+1.5,7.15,18.39,.203,.78,'#ced7cb')
  B(ship,0,y+1.33,7.27,18.34,.125,.29,slate)
  B(ship,0,y-.754,7.299,18.31,.107,.176,'#ced7cb')
  for(let k=-6;k<=6;k++){
   const x=k*1.355
   B(ship,x,y,7.325,1.052,1.292,.187,'#b4c1bb')
   B(ship,x,y,7.213,.958,1.216,.071,blue)
   B(ship,x,y,7.169,.854,1.08,.03,(k+j*2)%7===2?'#d7c3a2':'#354e5d')
   B(ship,x,y+.216,7.129,.952,.056,.038,'#a5b1b1')
  }
 }
 const deck=G(ship,0,0,8.4)
 B(deck,0,2.2,1.5,18.2,4.4,3,white);B(deck,0,1.85,0,18.2,.11,.2,teal);B(deck,0,.26,0,18.2,.42,.22,rust)
 B(deck,0,3.72,-1.12,18.2,.11,3.67,wood);B(deck,0,3.7,-3,18.2,.25,.12,white)
 for(let i=-3;i<=3;i++){
  let x=i*2.32
  if(i)C(deck,x,1.8,-2.9,.074,.097,3.6,white)
  if(i%4){
   O(deck,x,1.52,-.09,.457,.074,ochre,20);C(deck,x,1.52,-.09,.45,.45,.072,i%3?blue:amber,24).rotation.x=pi/2
  }else{
   B(deck,x,1.24,-.085,1.42,2.47,.18,teal);B(deck,x,1.65,-.18,1.15,.99,.05,navy);B(deck,x,.967,-.216,1.2,.06,.083,white)
   tag(G(deck,x,2.75,-.1,pi),0,0,0,2.2,.49,i===0?'SALON  B':'CABINS',ink,white)
  }
 }
 for(let d of [-1,1]){
  rail(ship,1.52*d,0,7.29*d,0,6,1.12,white)
  rail(ship,8.79*d,0,0,8.36,7,1.02,white)
  const mast=G(ship,1.59*d,0,.16)
  C(mast,0,2.18,0,.064,.092,4.36,white);C(mast,0,1.08,0,.111,.111,.12,red)
  R(mast,[0,3.29,0],[.51*d,3.29,0],.044,ink);light(mast,.49*d,3.04,0,1.24)
  ring(ship,4.64*d,.62,.09,.9)
  B(ship,8.91*d,.19,2.32,.46,.38,.89,teal)
  {let v=G(ship,d*7.8,0,.56);C(v,0,2.29,0,.06,.082,4.58,white);cord(v,[0,4.55,0],[-5.9*d,4.1,-.46],.74,2)}
  cord(ship,[1.59*d,4.21,.16],[6*d,3.67,5.5],.34,3,1)
  for(let i=0;i<2;i++){
   const bench=G(ship,d*(4.32+i*2.9),0,4.2,pi)
   // Aft braces keep the backrest attached, even seen edge-on.
   for(let j of [-1,1]){
    B(bench,j*.82,.23,0,.09,.46,.44,ink)
    B(bench,j*.82,.43,0,.109,.07,.53,slate)
    B(bench,j*.82,.683,-.282,.069,.646,.062,ink)
    R(bench,[j*.82,.23,-.15],[j*.82,.69,-.293],.022,teal)
    B(bench,j*.82,.019,0,.153,.043,.49,slate)
    for(const y of [.686,.926])E(bench,j*.82,y,-.177,.017,.017,.008,ochre,7)
   }
   for(let j of [-1,0,1])B(bench,0,.49,j*.172,2.1,.095,.163,j?wood:'#885742')
   for(let j of [-1,1])B(bench,0,.805+j*.108,-.217,2.1,.201,.07,j>0?'#a77448':'#99633e')
  }
 }
 cord(ship,[-1.59,4.19,.16],[1.59,4.19,.16],.55,2)
 const bridge=G(root,0,0,7);bridge.rotation.x=-Math.atan(.285)
 M(bridge,(t,dt,f)=>{bridge.rotation.x=-Math.atan(.285)-1.16*Math.max(0,Math.min(1,(1-f.sail)/.045))})
 B(bridge,0,-.097,5.198,3,.194,10.4,slate)
 row(41,i=>B(bridge,0,.004,.13+i*.2535,2.8,.013,.238,pick([wood,'#936951','#856559'])))
 for(let k of [-1,1]){
  rail(bridge,k*1.44,0,0,10.39,9,1,white)
  row(9,i=>B(bridge,k*1.39,.04,.565+i*1.15,.14,.06,1.14,i%2?red:white))
 }
 // Dripping eaves and an unlicensed street cut through an old customs shed.
 row(6,i=>paper('wall'+i,384,896,(g,w,h)=>saltFacade22(g,w,h,i)))
 paper('bills',768,768,saltBills22)
 paper('road',1024,1024,saltRoad22)
 function surface(x,z,w,d){
  const p=G(root,x,0,z)
  B(p,0,-.84,0,w,1.66,d,ink)
  let n=Math.round(d/7),k=Math.max(1,Math.round(w/7))
  row(n,j=>row(k,i=>{const m=rug(p,'road',-w/2+(i+.5)*w/k,-d/2+(j+.5)*d/n,w/k+.002,d/n,.001)
   if(i%2)m.scale.x*=-1;if(j%2)m.scale.y*=-1
  }))
 }
 surface(0,-12.5,12,39);surface(-14.5,-14.5,17,7);surface(11,-14.5,10,7);surface(-9,-6.1,6,8)
 // The workshop extends past the street's old tile footprint. A load-bearing
 // slip apron and a quay close the former open seam under its floorboards.
 B(root,-9.22,-.878,-6.18,6.84,1.744,10.32,slate)
 B(root,10.77,-.859,-10.965,10.17,1.71,.23,ink)
 B(root,-12.31,-.161,-6.13,.67,.32,10.17,wood)
 for(let z of [-1.47,-3.81,-6.19,-8.48,-10.86]){
  C(root,-12.52,-.86,z,.127,.157,1.81,wood,8)
  C(root,-12.52,-.38,z,.159,.16,.147,slate,8)
 }
 // The western opening is a mooring, its rail is one shoulder's width
 // outside the last walkable paving. Leave the loading entrance clear.
 rail(root,-15.23,-11.42,3.43,0,3,1,teal)
 B(root,-13.52,.038,-11.42,3.52,.089,.187,slate)
 for(let j=0;j<4;j++){
  const x=-15.23+j*3.43/3
  C(root,x,-.89,-11.09,.102,.145,1.83,wood,8)
  B(root,x,-.37,-11.02,.23,.122,.23,slate)
  if(j>0)R(root,[x-1.14,-1.21,-11.045],[x,-.22,-11.045],.074,wood)
 }
 B(root,-13.45,-.28,-11.03,3.69,.28,.197,wood)
 C(root,-14,2.86,-11.222,.069,.109,5.72,wood,9)
 for(let y of [.27,.58,.99]){
  B(root,-14,y,-11.365,.083,.071,.175,slate)
  C(root,-14,y,-11.222,.113,.115,.053,teal,10)
 }
 R(root,[-14,5.48,-11.222],[-14,5.48,-10.74],.038,teal)
 R(root,[-14,5.06,-11.222],[-14,5.48,-10.76],.029,teal)
 // Structural beam spanning the lane, carried by the workshop roof.
 B(root,-7.88,3.24,-11.54,5.11,.27,5.08,ink)
 B(root,-7.88,3.27,-14.021,5.19,.41,.24,wood)
 paper('gable',384,896,(g,w,h)=>saltFacade22(g,w,h,6))
 function sides(p,w,h,z,thick,y=0){
  for(let i of [-1,1])skin(p,'gable',i*(w/2+.038),y+h*.5,z,thick,h,i*pi/2)
 }
 function facade(x,z,ry,idx,w,height=13,entry=false){
  const a=G(root,x,0,z,ry),dark=pick(washes)
  const low=entry?3.25:0,h=height-low
  // Always take the exposed rear and both gables down below low water.
  // The covered passages have a real slab, but no wall across the street.
  B(a,0,-.882,-2.51,w+.084,1.752,5.121,ink)
  if(!entry){
   B(a,0,-.145,-2.51,w+.141,.295,5.222,slate)
   B(a,0,-1.177,-2.51,w+.111,.459,5.209,'#1a363e')
   for(let j of [-1,1]){
    const u=j*w*.346
    B(a,u,-.85,-5.116,.215,1.74,.193,wood)
    B(a,u,-.41,-5.116,.238,.093,.219,slate)
   }
  }
  B(a,0,low+h*.5,-2.51,w+.03,h,5,dark)
  sides(a,w,h,-2.51,5.02,low);skin(a,'wall'+(idx+1)%6,0,low+h*.5,-5.024,w,h,pi)
  skin(a,'wall'+idx,0,low+h*.5,.005,w+.02,h)
  B(a,0,height,-.93,w+.32,.21,2.8,navy)
  B(a,w/2-.08,low+h*.5,.055,.084,h,.088,wood)
  if(r()>.32){C(a,0,height+.68,-.82,.72,.72,1.23,slate);C(a,0,height+1.3,-.82,.75,.75,.104,ochre)}
  R(a,[1,height,-1],[1,height+2.41,-1],.036,ink)
  for(let j of [2.4,2.12,1.67])R(a,[.43,height+j,-1],[1.57,height+j,-1],.021,ink)
  if(height>10){
   const y=low+h*.498
   B(a,0,y,.45,w*.82,.14,1.05,blue)
   for(let v of [0,.24,.67,.88])R(a,[-w*.41,y+v,.92],[w*.41,y+v,.92],.023,ink)
   row(8,i=>R(a,[-w*.4+w*.8*i/7,y,.92],[-w*.4+w*.8*i/7,y+.88,.92],.016,ink))
   row(5,i=>{let b=B(a,-w*.34+w*.16*i,y+.29,.978,.32+r()*.34,.65+r()*.75,.06,pick([...mix,white]));b.rotation.z=(r()-.5)*.18})
  }
  if(entry)return
  R(a,[-w*.43,.15,.16],[-w*.43,height-.9,.16],.071,slate)
  row(5,i=>{
   const y=.44+i*1.9
   B(a,-w*.43,y,.076,.094,.068,.195,slate)
   C(a,-w*.43,y,.16,.104,.104,.112,ochre,7)
  })
  R(a,[-w*.43,.15,.16],[-w*.43,.015,.22],.071,slate)
  const wind=G(a,0,3.72,.06);wind.rotation.x=.31
  const col=pick([teal,red,wood,navy,rust])
  row(11,i=>{B(wind,(i-5)*w/11,0,.683,w/11,.068,1.47,i%4===0?white:col)
   B(wind,(i-5)*w/11,-.12,1.4,w/11,.26,.026,i%4===0?white:col)})
  R(a,[1.12,3.19,.85],[1.12,3.53,.85],.021,ink);light(a,1.12,3,.85);if(gl){rug(a,'heat',1.1,1.16,4.8,6.2,.011);rug(a,'shade',-1,.38,6,2,.009)}
  if(idx%2){if(z< -18||z>3)tub(a,1.69,.89,.83);R(a,[0,3.09,.48],[0,3.638,.48],.016,ink);E(a,0,2.83,.48,.2,.35,.2,red);glow(a,.08,2.83,.58)}
 }
 const L=pi/2
 for(const [i,z] of [4.5,-.75,-6.13,-11.36,-20.58,-25.8,-31.1].entries())facade(-5.41,z,L,[1,3,0,2,3,5,1][i],5.36,[11,16,13,9.7,16.5,13,11][i],i===2||i===3||i===5)
 for(const [i,x] of [-7.65,-12.65,-17.65,-22.65].entries()){
  facade(x,-18.12,0,[4,0,2,5][i],5,11+i*1.6,i<3)
  if(i>=2)facade(x,-10.93,pi,[2,5,3,0][i],5,14-i)
 }
 facade(-22.4,-14.65,L,3,7.84,12)
 for(let i=0;i<4;i++)facade(9.5,-20.76-i*4.98,-L,[1,0,4,2][i],5,11+i*1.6,i<3)
 // The shed has two doors, one an open loading bay onto the laundry lane.
 const club=G(root,-8.8,0,-6.2,L)
 rug(club,'teak',0,.1,9.7,7.6,.03);B(club,0,3.4,0,10.1,.34,7.58,wood)
 B(club,0,1.62,-2.99,10,3.24,.16,navy)
 // The former blank rear wall frames the cut between the two tenements.
 // Salvaged planks follow the same pitch around the side of the slip.
 const slipWall=G(club,0,0,-3.07,pi)
 S(slipWall,0,1.607,.016,9.98,3.211,(g,W,V)=>{
  const {rect,grain,r}=saltStudio22(g,873)
  rect(0,0,W,V,'#193142')
  for(let i=0;i<20;i++){
   const y=i*V/20
   rect(0,y,W,V/20-1.4,i%3?'#2c4550':'#334b54')
   rect(0,y,W,1,'#678386')
   for(let j=0;j<8;j++)rect(r()*W,y+r()*14,r()*84,1,'#212a3b80')
  }
  grain(W,V,14023,16)
 },1024,328)
 for(let j=-2;j<=2;j++){
  const u=2.419*j
  B(slipWall,u,1.61,.041,.106,3.22,.103,wood)
  B(slipWall,u,.381,.063,.127,.078,.131,slate)
  B(slipWall,u,2.85,.063,.127,.078,.131,slate)
 }
 for(const x of [-3.623,1.211]){
  B(slipWall,x,2.135,.052,1.486,.72,.094,ink)
  for(let j=-2;j<=2;j++)B(slipWall,x,2.135+j*.127,.126,1.36,.1,.131,teal).rotation.x=-.33
  B(slipWall,x,1.74,.101,1.531,.072,.211,wood)
 }
 B(club,0,1.68,-2.9,9.66,3.14,.036,'#354a53')
 // The back wall doubles as a cutting template. Pencil trials stop short
 // of the real fish on the bench. The drawing is worked on kraft offcuts.
 S(club,0,1.64,-2.871,9.65,3.06,(g,w,h)=>{
  const {rect,r,line,arc,grain,pick,poly}=saltStudio22(g,365)
  rect(0,0,w,h,'#364f55')
  for(let x=9;x<w;x+=69){
   rect(x,0,2,h,'#233a46');rect(x+2,0,1,h,'#889191')
   for(let y=15;y<h;y+=174)arc(x+9,y,2,'#253748')
   for(let j=0;j<17;j++)rect(x+61*r(),h*r(),1+r(),r()*113,'#aabfbe1e')
  }
  for(let j=0;j<5;j++)for(const x of [118,1209]){
   const y=146+22*j
   for(let n=0;n<14;n++)arc(x+n*17,y,2.1,'#192e3b')
  }
  const c='#93846e'
  poly(c,583,87,659,71,653,213,589,208)
  poly('#aca697',615,95,846,101,849,228,817,227,820,220,815,226,613,220)
  poly('#879590',789,68,977,83,968,177,797,185)
  const ink='#4d5760'
  for(const x of [634,913])rect(x,100,57,5,'#564d43')
  for(let j=0;j<7;j++)rect(633,191+j*3,38+52*r(),1,ink)
  for(let j=0;j<3;j++){
   const x=851+j*41
   arc(x,128,19,ink,0,Math.PI*2,1.7);arc(x,128,7,ink,0,Math.PI*2,2.3)
   line(x-18,128,x+17,128,ink);line(x,106,x,153,ink)
  }
  for(const d of [-1,1]){
   line(645,152,737,152+d*31,ink,2);line(737,152+31*d,783,152+d*11,ink,2)
   line(645,152,636,152+26*d,ink,2);line(636,152+d*26,661,152+d*5,ink,2)
   arc(724,151+d*19,5,ink,0,Math.PI*2,1.4)
  }
  arc(761,147,9,ink,0,Math.PI*2,2);arc(761,147,3,ink)
  for(let n=0;n<4;n++)line(676+12*n,143-3*n,687+12*n,159+3*n,ink,1.5)
  for(let x of [636,832,968,809,596])arc(x,x===596?96:x===809?78:110,3,x===968?'#9b503f':'#3e4545')
  grain(w,h,4700)
 },1600,508)
 B(club,0,2.817,-2.773,8.66,.078,.208,wood)
 for(let i=-2;i<3;i++){
  let x=i*1.644
  B(club,x,2.738,-2.752,.129,.088,.299,ink)
  B(club,x,2.686,-2.624,.033,.148,.031,ochre)
  O(club,x,2.556,-2.613,.086,.012,ink,12)
 }
 for(let side of [-1,1]){
  const rack=G(club,side*1.575,0,-2.765)
  for(const k of [-1,1]){
   B(rack,.444*k,2.319,-.076,.085,.148,.203,ink)
   R(rack,[.444*k,2.301,-.126],[.444*k,2.309,.075],.016,ochre)
  }
  B(rack,0,2.321,0,1.058,.109,.149,wood)
  B(rack,0,1.155,.008,1.321,.097,.293,wood)
  for(let j=-2;j<=2;j++){
   const x=j*.192,tool=G(rack,x,2.301,.084)
   tool.rotation.z=Math.sin(j+side)*.14
   C(tool,0,0,.026,.018,.018,.072,ochre,6).rotation.x=L
   O(tool,0,-.052,.069,.052,.014,'#7b9193',10)
   R(tool,[0,-.099,.069],[0,-.465,.069],.022,'#889a98')
   if(j%2)O(tool,0,-.51,.069,.064,.019,'#879994',8)
   else{
    C(tool,0,-.456,.071,.049,.039,.183,j?ochre:rust)
    C(tool,0,-.376,.071,.056,.056,.033,'#b29357')
   }
   const col=j===side?rust:j%2?teal:slate,H=.099+.035*(j+3)
   C(rack,x,1.2+H/2,.049,.08,.077,H,col,12)
   C(rack,x,1.186+H,.049,.086,.086,.031,ice,12)
  }
 }

 B(club,-4.36,1.6,0,.23,3.2,6.2,teal);skin(club,'wall3',-4.22,.13,0,6.2,6.3,L)
 B(club,3.6,1.56,.75,.19,3.12,4.45,wood)
 // Narrow storage bay under the first tenement. The old side wall used
 // to end 1.8 m short of the kerb and looked like a second shop entrance.
 // A recessed display case fills that space, leaving a shoulder on either
 // side and a clear path into the workshop on the west.
 const bins=G(root,-7.687,0,-11.204,pi)
 B(bins,0,1.554,-.702,4.284,3.108,1.423,'#244250')
 B(bins,0,.316,.073,4.289,.605,.188,'#283b46')
 B(bins,0,2.682,.054,4.294,.876,.184,'#284957')
 B(bins,0,1.439,.017,4.247,1.644,.035,navy)
 for(const d of [-1,1]){
  const side=G(bins,2.142*d,0,-.683,d*L)
  for(let n=0;n<9;n++){
   const u=(n-4)*.165
   B(side,u,1.552,.005,.158,3.103,.047,n%3?'#2d4c53':'#39595f')
   for(let h of [.143,2.918])C(side,u,h,.03,.014,.014,.018,slate,6).rotation.x=L
  }
  for(let h of [.216,2.314,2.96])B(side,0,h,.032,1.459,.065,.045,wood)
  for(let h of [.47,.6,.73,.86])B(side,0,h,.043,.803,.065,.041,ink)
 }
 for(let i=-2;i<=2;i++){
  const x=i*1.046
  B(bins,x,1.562,.075,.088,3.121,.198,teal)
  for(let y of [.215,2.406,2.93])B(bins,x,y,.155,.101,.049,.079,ochre)
 }
 for(let y of [.602,1.333,2.24,2.99])B(bins,0,y,.092,4.287,.061,.214,wood)
 for(let n=0;n<4;n++){
  const x=(n-1.5)*1.046
  for(let j=0;j<5;j++)B(bins,x,2.449+j*.093,.145,.924,.067,.059,j%2?slate:'#415859').rotation.x=.34
  // Sorted cordage and the empty cores the repairers bring back.
  for(let i=0;i<5;i++){
   if((6*n+5*i)%7===2)continue
   const u=x+(i-2)*.173,h=.173+.046*((5*n+2*i)%6)
   C(bins,u,.649+h*.5,.122,.057,.055,h,[wood,slate,rust,teal,'#59696c'][(i+n)%5],9)
   for(let j of [-1,1])C(bins,u,.649+h*(.5+j*.5),.122,.078,.078,.032,ochre,9)
  }
  for(let j=0;j<2;j++){
   const u=x+(j-.5)*.426
   B(bins,u,1.551,.114,.377,.383,.157,(n+j)%3?'#435c60':'#805749')
   B(bins,u,1.63,.201,.139,.064,.022,(j+n)%2?ochre:'#aab4a2')
   B(bins,u,1.631,.216,.078,.015,.017,ink)
  }
  R(bins,[x-.47,2.113,.053],[x+.47,2.113,.053],.013,slate)
  for(let k=-1;k<2;k++){
   if((n+k)%4===1)continue
   const r=.066+.012*((k+1+n)%3)
   O(bins,x+k*.214,2.112-r,.062,r,.009,k===1?ochre:'#739391',15)
  }
 }
 for(let k of [-1,1]){
  B(club,2.72*k,1.61,3.32,.31,3.28,.32,teal);B(club,2.72*k,.56,3.32,.34,.13,.33,amber)
  R(club,[1.98*k,2.941,3.45],[1.98*k,3.28,3.45],.012,ink)
  light(club,1.98*k,2.72,3.45,1.12)
  for(let i=0;i<6;i++)B(club,1.16*k,3.14,-2.5+i*.97,6,.16,.18,navy)
 }
 for(let x of [-2.48,0,2.48]){R(club,[x,3.3,0],[x,2.78,0],.014,ink);light(club,x,2.54,0,1.2);if(gl)rug(club,'heat',x,.33,4.9,5.4,.045)}
 // The repairers stretched strips from a broken umbrella around a salvaged
 // cycle lamp. The silhouette is the same from the gangway and uphill.
 const lintel=G(club,0,3.593,3.926)
 B(lintel,0,0,0,3.16,.793,.15,ink)
 B(lintel,0,0,.081,3.097,.742,.035,'#50716c')
 for(const i of [-1,1]){
  B(lintel,i*1.322,-.16,-.37,.068,.607,.611,wood)
  B(lintel,0,.388*i,.082,3.18,.037,.041,ochre)
  for(const y of [-.29,.29])R(lintel,[i*1.424,y,.091],[i*1.424,y,.123],.022,slate)
 }
 S(lintel,0,0,.105,2.779,.72,(g,w,h)=>{
  const {rect,line,arc,grain}=saltStudio22(g,5118)
  rect(0,0,w,h,'#193a41')
  g.save();g.translate(w*.49,h*.526);g.transform(1,-.04,-.083,1,0,0)
  g.textBaseline='middle';g.textAlign='center'
  g.font='bold 136px ShoreSerif,serif'
  g.fillStyle='#0c222c';g.fillText('修  理  會',3,3,w*.69)
  g.fillStyle='#dbcfa6';g.fillText('修  理  會',0,0,w*.69)
  g.restore()
  for(const d of [-1,1]){
   const x=w*(.5+.417*d)
   for(let j=0;j<10;j++){let t=j*.571;line(x+27*sin(t),96+27*cos(t),x+39*sin(t),96+39*cos(t),'#b89260',12)}
   arc(x,96,23,'#b89260',0,pi*2,13);arc(x,96,8,'#78aaa0')
  }
  grain(w,h,2100,13)
 },768,199)
 const jib=G(club,-1.886,4.803,3.183)
 R(jib,[0,-1.506,0],[0,.25,0],.066,slate)
 R(jib,[0,.23,0],[0,.23,2.91],.052,ink)
 R(jib,[0,-.838,0],[0,.217,.947],.035,wood)
 for(const k of [1.262,2.371]){
  R(jib,[0,.264,k],[0,-.472,k],.019,ink)
  O(jib,0,.192,k,.064,.013,ochre,10)
 }
 const hitch=G(jib,0,-.515,1.817,-L)
 const darkWire='#7e4b39',copper='#bc7147',sunwire='#f8c889'
 const fishWire=(v,w,tone)=>{
  for(let j=1;j<v.length;j++){
   const a=v[j-1],b=v[j]
   R(hitch,[a[0],a[1],0],[b[0],b[1],0],w,tone)
  }
 }
 fishWire([[-.824,0],[.859,0]],.027,slate)
 for(const d of [-1,1]){
  fishWire([[-.689,0],[-.472,d*.211],[-.167,d*.321],[.267,d*.321],[.486,d*.238],[.73,d*.075],[.698,0]],.029,d>0?sunwire:'#d78e57')
  fishWire([[-.69,0],[-.984,.277*d],[-.976,.092*d],[-.867,0]],.024,copper)
  fishWire([[-.226,d*.307],[-.393,d*.482],[.191,d*.332]],.022,copper)
 }
 for(let j=-2;j<=1;j++){
  const x=.025+j*.146
  fishWire([[x,.285],[x-.122,0],[x,-.285]],.019,j===-2?'#6b998b':sunwire)
 }
 for(const d of [-1,1]){
  C(hitch,.407,.054,.014*d,.127,.115,.047,darkWire,20).rotation.x=L
  O(hitch,.407,.054,.048*d,.089,.015,'#bc9865',18)
  E(hitch,.407,.054,.051*d,.078,.078,.031,'#ebd69c',10)
  glow(hitch,.407,.054,.101*d,.724)
 }
 // Only the re-used bulb and its narrow halo light up after dark.
 if(gl){
  const bulb=new T.Mesh(new T.SphereGeometry(.092,10,8),new T.MeshBasicMaterial({color:'#ffe2a5',transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
  hitch.add(bulb);bulb.position.set(.407,.054,0)
  M(bulb,(t,dt,f)=>{bulb.material.opacity=.8*(1-calendar21.daylight(f.minute))})
 }
 M(hitch,(t,dt,f)=>{hitch.rotation.y=-L+.061*sin(t*1.46);hitch.rotation.x=.035*sin(t*1.017)})
 B(club,-3.28,.52,-.95,1.62,1,3.6,wood)
 row(23,i=>{C(club,-3.26+r()-.5,1.16,-2.54+r()*2.83,.08,.12,.32,pick(mix))})
 // The wires tie buildings together and frame each change of street.
 const linePosts=[5.84,-3.36,-10,-19.6,-27]
 for(const [i,z] of linePosts.entries()){
  const p=G(root,5.48,0,z)
  C(p,0,3.15,0,.075,.14,6.3,wood,8)
  R(p,[0,6,-.81],[0,6,.81],.041,ink);R(p,[0,3.89,0],[-.92,3.82,0],.051,blue)
  light(p,-.92,3.58,0,1.18)
  if(gl)rug(p,'heat',-.92,.09,5,5.6,.016)
  cord(p,[0,5.48,0],[-10.93,4.92,.86],1.17,2,1)
  cord(p,[0,6,.7],[-10.93,6.85,-3],1.36,3)
  if(i+1<linePosts.length){
   const run=linePosts[i+1]-z
   cord(p,[0,6,-.52],[0,6,run-.52],.85)
   cord(p,[0,6,.52],[0,6,run+.52],1.33)
  }
 }
 for(let x of [-19,-14,-8])cord(root,[x,5.49,x===-14?-10.75:x===-19?-10.91:-10.4],[x-1,5.21,-18.11],1,2,x===-14?0:1)
 for(let x of [-1,1])rail(root,1.6*x,6.92,4.3*x,0,4,.98,teal)
 rail(root,-5.88,-31.57,11.74,0,8,.91,ink)
 for(let z of [-11.42,-17.72])rail(root,6,z,9.87,0,7,.88,teal)
 rail(root,15.81,-11.42,0,-6.3,5,1,ink)
 for(let [x,z] of [[-4.7,6.13],[-3.89,-3.08],[-4.86,-18.55],[-2.2,-30],[2.63,-30.1],[-14.43,-16.94],[-18.54,-12.06],[9.92,-16.8]])tub(root,x,z,1.04+r()*.4)
 function post(x,z,ry,list){
  const g=G(root,x,0,z,ry)
  C(g,0,1.54,0,.04,.065,3.08,teal)
  C(g,0,.106,0,.092,.139,.21,slate,8)
  C(g,0,3.092,0,.054,.059,.034,ochre)
  list.forEach(([name,dir],i)=>{
   const board=G(g,dir*.147,2.793-i*.447,.106),w=dir?1.41:1.28,h=.339
   board.rotation.z=(i%2?.022:-.011)
   C(g,0,board.position.y,0,.073,.073,.076,slate,10)
   B(g,0,board.position.y,.077,.128,.11,.062,slate)
   B(board,0,0,0,w+.02,h+.018,.044,'#263840')
   for(const face of [-1,1]){
    const a=G(board,0,0,face*.029,face<0?pi:0)
    const text=dir*face<0?'←  '+name:dir*face>0?name+'  →':name
    S(a,0,0,0,w,h,(g,x,y)=>{
     const {rect,line,arc,grain}=saltStudio22(g,123)
     const bg=i?'#d2d6bd':'#204d59',fg=i?'#1f4051':'#e1e5cf'
     rect(0,0,x,y,bg)
     for(let side of [-1,1]){
      const u=x*(.5+.455*side)
      arc(u,y*.5,4,'#667978')
      line(u-2,y*.5+1,u+2,y*.5-1,'#253940',2)
     }
     g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle'
     g.font='bold 72px ShoreSans,WharfText, sans-serif'
     g.fillText(text,x*.5,y*.53,x*.767)
     grain(x,y,850,6)
    },512,124).material.side=T.FrontSide
   }
  })
 }
 post(2.28,5.22,-.32,[['FISH ST',0],['OLD QUAY',1]])
 post(-2.22,-16.49,.16,[['FERRY',1],['ARCADE',-1]])
 post(2.74,-23.4,-.35,[['NORTH BR',-1],['NOODLES',1],['STATION',1]])
 // One sea wall for each group of distant blocks. Keep a clear channel
 // between the breakwater and the ferries, even at the end of a skiff run.
 for(const [x,z,w,d] of [[43.6,-118,47,44.0],[-49,-23,33,74],[-53,12,23,34]]){
  B(root,x,-.783,z,w,1.52,d,'#203648')
  B(root,x,-.119,z,w+.12,.179,d+.12,'#546674')
  // A strip of low warehouses screens the blank feet of the towers.
  for(let j=0;j<7;j++){
   const centre=x+((j+.49)/7-.5)*w,roof=2.45+.235*((4*j)%5),q=z+d*.5-2.08
   B(root,centre,roof/2,q-1.45,w/7-.09,roof,2.9,j%3===1?blue:'#3a4856')
   B(root,centre,roof,q-.96,w/7,.194,4.13,slate)
   B(root,centre,roof*.403,q+.04,w/9,roof*.743,.118,'#172f41')
   for(let n=-2;n<=2;n++)B(root,centre+w*.018*n,roof*.872,q+.063,w*.014,.266,.156,(n+j)%5===3?'#c4b386':'#536775')
  }
  for(let j=0;j<14;j++){
   const u=w*((j+.36)/14-.5)
   B(root,x+u,-.64,z+d*.5,.16,1.77,.25,'#304352')
   if(j%3===0){
    R(root,[x+u,0,z+d*.5],[x+u,1.94,z+d*.5],.059,ink)
    E(root,x+u,1.96,z+d*.5,.11,.14,.11,j%2?amber:ice,6)
   }
  }
 }
 // The roof gardens continue beyond the reach of this short waterfront.
 for(let i=0;i<21;i++){
  let x=pick([-1,1])*(25+r()*26),z=-53+76*r(),w=5+r()*8,h=8+r()*23
  if(x<0)x=Math.min(z> -2?-49:-36,x);if(x>0&&z> -23)continue;if(x>0)z-=77.41
  let p=G(root,x,0,z,(x<0?1:-1)*1.28)
  B(p,0,-.827,-3,w+.39,1.67,6.28,ink);B(p,0,h/2,-3,w,h,6,blue);sides(p,w,h,-3,6);skin(p,'wall'+(i+2)%6,0,h/2,-6.041,w,h,pi);skin(p,'wall'+i%6,0,h/2,.062,w,h)
 }
 // A crane is conspicuously converted into an enormous washing line.
 const crane=G(root,22.85,-.91,-25.42,pi/2)
 for(let i of [-1,1]){
  C(crane,i*1.9,.041,0,.56,.713,1.51,slate,10)
  C(crane,i*1.9,.55,0,.598,.63,.108,wood,10)
  R(crane,[i*1.9,0,0],[.61*i,13,0],.19,rust)
  R(crane,[-12,11+i*.48,0],[6,11+i*.48,0],.106,rust)
  R(crane,[.1,15,0],[i===1?6:-12,11.4,0],.046,ink)
 }
 row(18,i=>R(crane,[-12+i,11+(i%2?.47:-.47),0],[-11+i,11+(i%2?-.47:.47),0],.06,wood))
 B(crane,0,10,0,2.6,1.93,2.18,ochre);B(crane,.04,10.2,0,2.69,.74,2.21,blue)
 R(crane,[0,11,0],[0,15,0],.14,wood);R(crane,[-11.8,11,0],[-11.8,5,0],.05,ink)
 R(crane,[-1.42,7,0],[1.42,7,0],.076,rust)
 cord(crane,[-11.8,5,0],[0,7,0],1.61,2)
 function fish(p,x,y,z,size,clr){
  const q=G(p,x,y,z);q.scale.setScalar(size)
  E(q,0,0,0,.52,.193,.105,clr);F(q,[[-.38,0,0],[-.77,.24,0],[-.7,-.21,.02]],clr)
  E(q,.315,.04,.083,.057,.056,.025,white);E(q,.323,.043,.105,.026,.031,.013,ink)
  for(let i of [-1,0,1])R(q,[i*.125,.13,.074],[i*.125-.084,-.13,.091],.016,ochre)
  return q
 }
 function beacon(p,x,y,z){
  C(p,x,y+.92,z,.24,.42,1.9,white)
  for(let i=0;i<3;i++)C(p,x,y+i*.52+.34,z,.381-.05*i,.399-.05*i,.223,red)
  C(p,x,y+1.95,z,.47,.36,.15,ink);C(p,x,y+2.21,z,.24,.24,.52,lit)
  C(p,x,y+2.62,z,.02,.46,.36,rust);glow(p,x,y+2.27,z,3.5)
 }
 function gear(p,x,y,z,rad){
  const k=G(p,x,y,z);O(k,0,0,0,rad,.027,ochre,18)
  row(10,j=>{let t=j*pi*.2;B(k,rad*cos(t),rad*sin(t),0,.119,.063,.086,amber).rotation.z=t
   if(j%2===0)R(k,[0,0,0],[rad*cos(t),rad*sin(t),0],.017,ochre)})
  C(k,0,0,0,.059,.059,.119,red).rotation.x=L
  return k
 }
 for(let a of saltPlaces){
  const {x,z,ry,id}=a
  if(a.reach&&id!=='market')continue
  const p=deckPlace(a)?G(ship,x,0,z-17,ry):G(root,x,saltHeight(z,x),z,ry)
  if(gl)rug(p,'shade',.03,.06,3.36,2.05,id==='foundry'||id==='shelf'?.057:.022)
  if(['mei','wash','sleep','busker','cat','ice'].includes(id)){
   if(typeof buildLocal==='function')buildLocal({...H,root:p},id)
   else crate(p,0,0,0,red)
   continue
  }
  if(id==='press'){
   skin(p,'bills',0,1.45,0,2.57,2.48)
   for(const [wall,x,y,z] of [[p,.34,1.59,.058],[club,-1.49,1.58,3.54]]){
    const slip=S(wall,x,y,z,1.39,.65,()=>{},560,260);slip.rotation.z=.097
    let last
    M(slip,(t,dt,f)=>{
     const a=f.fixes.press;slip.visible=!!a
     if(a&&a!==last){const map=slip.material.map;saltPrint(map.image.getContext('2d'),560,260,a);map.needsUpdate=true;last=a}
    })
   }
   B(p,-.66,.733,.023,.019,.087,.025,ink)
   const mark=B(p,-.66,.733,.038,.018,.073,.017,lit)
   for(let d of [-1,1])R(p,[-.793+.221*d,.491,-.034],[-.793+.221*d,.487,.118],.014,teal)
   const roller=G(p,-.793,.487,.121,.056)
   roller.rotation.z=-.089
   C(roller,0,0,0,.055,.055,.448,'#598484',12).rotation.z=L
   C(roller,-.058,0,0,.056,.056,.064,ink,12).rotation.z=L
   for(let d of [-1,1])R(roller,[d*.234,0,0],[d*.234,-.126,0],.011,ochre)
   R(roller,[-.234,-.126,0],[.234,-.126,0],.011,ochre)
   R(roller,[0,-.123,0],[0,-.276,.048],.032,rust)
   M(mark,(t,d,f)=>mark.visible=f.fixes.press||sin(t*3.45)>0)
   B(p,0,1.454,-.091,2.67,2.58,.14,slate)
   for(const x of [-1.14,1.14])B(p,x,.176,-.052,.074,.344,.103,ink)
   for(const x of [-1.267,1.267])for(const y of [.252,2.633])C(p,x,y,.011,.017,.017,.021,ochre,8).rotation.x=L
   continue
  }
  if(id==='light'){beacon(p,-1.325,0,-.92);continue}
  if(id==='bell'){
   // A ship's bell made in sections. The boss, bands and rope all move
   // about the same pin as the bell. A short green splice marks the repair.
   C(p,0,.944,0,.076,.12,1.88,teal)
   for(const y of [.29,1.034,1.86])C(p,0,y,0,.117,.117,.046,slate,16)
   C(p,0,1.91,0,.09,.094,.155,ink)
   R(p,[0,1.96,0],[0,1.96,.346],.034,slate)
   R(p,[0,1.784,0],[0,1.96,.253],.019,slate)
   const m=G(p,0,1.92,.32)
   C(m,0,-.022,0,.033,.026,.124,ink)
   let edge=.037,y=-.04
   for(const [h,a,c] of [[.026,.052,ochre],[.009,.052,amber],[.026,.113,'#ba935d'],[.033,.144,'#ac875a'],[.01,.148,amber],[.014,.148,wood],[.017,.151,ochre],[.191,.18,'#ae8353'],[.025,.19,'#b99969'],[.01,.19,wood],[.012,.196,amber],[.023,.21,ochre],[.036,.245,'#b99061'],[.013,.248,amber],[.018,.248,'#8c5f3a'],[.005,.221,'#594032']]){
    C(m,0,y-h/2,0,edge,a,h,c,24);edge=a;y-=h
   }
   C(m,0,y-.012,0,.033,.027,.057,ink)
   E(m,0,y-.053,0,.036,.052,.038,wood,10)
   R(m,[0,y-.081,0],[0,-.812,.023],.014,'#c2baa0')
   for(let i=0;i<11;i++)C(m,0,-.594-i*.02,.002+i*.002,.016,.015,.009,i===8?teal:'#93866a').rotation.z=.48
   O(m,0,-.825,.023,.046,.014,'#aba188',14)
   C(m,0,-.785,.023,.026,.026,.051,teal)
   // Two low relief wavelets cut in the bell, not a keyboard prompt.
   for(let j=0;j<2;j++)for(let k=-4;k<4;k++){
    function point(i){
     const a=.133*i,depth=-.216-.039*j+.009*sin(i*pi/2),d=.152+(-depth-.135)*.15
     return [d*sin(a),depth,d*cos(a)]
    }
    R(m,point(k),point(k+1),.0037,j?'#70513a':'#e8bb77')
   }
   M(m,(t,d,f)=>m.rotation.z=.64*Math.sin(10*t)*Math.max(0,1-(t-f.ring)*.46))
   // A two-piece bolted foot keeps the post down, leaving the line free.
   C(p,0,.029,0,.196,.203,.05,'#274252',20)
   C(p,0,.072,0,.142,.159,.056,'#347070',16)
   for(let k=0;k<6;k++)C(p,.166*sin(k*pi/3),.063,.166*cos(k*pi/3),.015,.016,.021,ochre,6)
   for(const h of [.312,.318,1.06,1.88])C(p,0,h,0,.118,.119,.006,ochre,18)
   // A cold-peened stripe, brass trunnion and hand-whipped pull.
   C(m,0,-.169,0,.152,.153,.0045,'#cfa872',24)
   C(m,0,-.289,0,.172,.174,.004,'#966532',24)
   R(p,[-.062,1.969,.319],[.062,1.969,.319],.044,ink,12)
   R(p,[-.066,1.969,.319],[.066,1.969,.319],.029,'#ac8650',8)
   for(let i=0;i<4;i++)C(m,0,-.78-i*.007,.023,.0268,.0268,.003,i===0?amber:'#246666',14)
   O(m,.003,-.826,.032,.048,.003,'#dfca9d',16)
   continue
  }
  if(id==='loom'){
   C(p,0,1.31,0,.044,.05,2.61,ink)
   const q=G(p,0,2.4,0)
   const drive=gear(p,0,1.38,.09,.112)
   O(q,0,0,.12,.086,.022,ochre)
   const belt=G(p,0,0,.086)
   for(let i of [-1,1])R(belt,[.124*i,1.38,0],[.084*i,2.4,0],.018,wood)
   M(belt,(t,dt,f)=>belt.scale.x=f.fixes.loom?.72:1)
   M(drive,(t,dt,f)=>drive.rotation.z=t*(f.fixes.loom?1.8:.32))
   // The vanes are cut from enamel fish. Folded tabs connect the bodies
   // to the hub. Both sides need a face when approached around the rail.
   C(q,0,0,.041,.112,.112,.046,ink,16).rotation.x=L
   C(q,0,0,.138,.045,.045,.043,amber,6).rotation.x=L
   for(let i=0;i<4;i++){
    let k=G(q);k.rotation.z=i*L
    R(k,[0,0,0],[.37,.091,0],.021,'#9e814f')
    const fin=fish(k,.47,.1,0,.69,pick(mix))
    F(fin,[[.129,.132,0],[-.242,.312,.03],[-.192,.115,.02]],'#b38759')
    F(fin,[[.108,-.076,.097],[-.164,-.319,.154],[-.19,-.105,.099]],'#9b764a')
    for(let d of [-1,1]){
     E(fin,.315,.04,.105*d,.073,.073,.018,white,9)
     E(fin,.335,.052,.126*d,.038,.042,.012,ink,8)
     R(fin,[-.686,d*.142,0],[-.39,0,0],.015,'#d1b373')
     R(fin,[.235,d*.118,.076],[.183,0,.114],.012,'#2a4646')
    }
    for(let n=-1;n<2;n++){
     const u=n*.122
     R(fin,[u,.115,.103],[u-.073,0,.113],.016,'#dab782')
     R(fin,[u-.073,0,.113],[u,-.113,.102],.016,'#dab782')
    }
   }
   M(q,(t,d,f)=>q.rotation.z=t*(f.fixes.loom?2.3:.45)+6.283*(1-Math.exp(-1.9*(t-(f.kicked?.loom??-50)))))
   for(const y of [1,1.11])C(p,0,y,0,.064,.064,.032,ochre,14)
   continue
  }
  if(id==='wake'){
   // The viewer in saltWeather rests on a salvaged capstan. No reply keys
   // or flagstaffs remain. The hand grips are attached to the yoke.
   C(p,0,.049,0,.33,.36,.098,ink,16)
   C(p,0,.122,0,.244,.317,.071,slate,16)
   C(p,0,.529,0,.152,.219,.769,teal,16)
   C(p,0,.933,0,.226,.177,.071,teal,16)
   C(p,0,.99,0,.227,.227,.043,ochre,20)
   C(p,0,1.06,0,.151,.186,.114,navy,16)
   C(p,0,1.122,0,.104,.141,.056,slate,16)
   for(let j=0;j<8;j++){
    const a=j*pi/4,x=sin(a),z=cos(a)
    C(p,x*.304,.105,z*.304,.024,.024,.034,ochre,6)
    R(p,[x*.214,.154,z*.214],[x*.151,.914,z*.151],.009,slate)
   }
   for(let d of [-1,1]){
    R(p,[0,1.054,0],[.362*d,1.053,0],.034,ochre)
    R(p,[.362*d,1.053,0],[.362*d,1.17,.14],.034,ochre)
    R(p,[.362*d,1.17,.14],[.362*d,1.21,.367],.033,wood)
    R(p,[.362*d,1.2,.334],[.362*d,1.21,.375],.038,ochre)
    C(p,.328*d,1.056,.004,.048,.048,.069,ink,12).rotation.z=L
   }
   continue
  }
  if(id==='market'){
   streetStall(H,p,tag,glow)
   // Head box, guide channels and ceiling clips carry the closed shutter.
   B(p,0,2.61,.656,4.545,.224,.173,teal)
   for(const d of [-1,1])B(p,d*2.232,1.29,.654,.057,2.58,.085,slate)
   for(const u of [-1.681,-.133])R(p,[u,2.536,.304],[u,2.743,.304],.013,ink)
   continue
  }
  if(id==='shelf'){
   B(p,0,1.36,-.38,3.04,2.62,.08,'#24474c')
   // Lifted paint and wall clips mark the absent loans even on day one.
   for(let n=0;n<12;n++)B(p,-1.359+n*.247,1.315,-.317,.23,2.553,.047,n%4?'#335659':'#365457')
   for(let d of [-1,1]){
    B(p,d*1.49,1.317,.001,.107,2.596,.785,'#5f4943')
    B(p,d*1.493,1.317,.408,.066,2.596,.041,'#837364')
    for(let j=0;j<4;j++)C(p,d*1.493,.471+.542*j,.431,.019,.019,.012,'#d7ac76',6).rotation.x=L
   }
   B(p,0,1.992,.003,3.092,.059,.785,'#7b6150')
   B(p,0,2.577,.003,3.118,.051,.787,slate)
   // Clips, pinholes and pale silhouettes of tools on the loan rack.
   S(p,0,2.29,-.286,2.76,.455,(g,w,h)=>{
    const {rect,arc,line,grain}=saltStudio22(g,4877)
    for(let i=0;i<65;i++)for(let j=0;j<10;j++)arc(15+12*i,7+j*13,2,'#122a31')
    for(let i=0;i<7;i++){
     g.save();g.translate(76+i*106,60);g.rotate((i%3-1)*.14)
     const tone=i%3?'#7492928f':'#b7b490b0'
     arc(0,-30,17,tone,-.44,3.63,7);line(0,-16,0,45,tone,9)
     arc(0,43,8,tone,0,pi*2,4);rect(-29,-15,57,4,'#cfba8a')
     g.restore()
    }
    grain(w,h,400,3)
   },800,132)
   for(let j=0;j<3;j++){
    B(p,0,.48+.54*j,0,3.08,.095,.75,wood);crate(p,-1,.53+.54*j,0,pick(mix))
    const q=G(p,0,.75+j*.54,.023)
    const key=['foundry','press','tides'][j]
    const y=.54*j+.53
    B(p,0,y-.042,.382,2.882,.052,.019,'#a1825f')
    for(let i=0;i<6;i++)B(p,-1.188+i*.478,y-.043,.392,.013,.048,.016,wood)
    C(p,.376,y,.009,.288,.289,.014,'#454b47',24)
    O(p,.376,y+.012,.009,.28,.006,'#b1a584',20).rotation.x=L
    S(p,-1,y+.187,.325,.4,.124,(g,w,h)=>saltShop22(g,w,h,['TIN FIN','INK','TIDE'][j],ink,white,'','port'),210,68).rotation.z=(j-1)*.043
    for(let i=0;i<3;i++){
     const x=1.019+i*.14
     C(p,x,y+.106,.012,.071,.069,.21,i===j?'#427675':'#354d5b',10)
     C(p,x,y+.219,.012,.075,.075,.022,ochre,10)
     C(p,x,y+.086,.012,.072,.073,.045,i===j?'#938362':'#64746c',10)
    }
    // Each returned object rests on its actual stand. The ink on the
    // poster is the player's own pair of plates, not a sample print.
    if(key==='press'){
     B(q,.376,.009,0,.777,.45,.042,wood)
     B(q,.376,.011,.024,.764,.438,.007,lit)
     let last=''
     const print=S(q,.376,.012,.03,.73,.39,(g,w,h)=>{g.fillStyle='#c6c7a8';g.fillRect(0,0,w,h)},560,260)
     M(print,(t,d,f)=>{
      const a=f.fixes?.press
      if(!a)return
      const id=JSON.stringify(a)
      if(id===last)return
      last=id
      const texture=print.material.map
      saltPrint(texture.image.getContext('2d'),560,260,a);texture.needsUpdate=true
     })
    }else if(key==='tides'){
     B(q,.376,-.193,0,.47,.036,.128,ink)
     B(q,.376,-.12,0,.759,.125,.224,teal)
     B(q,.376,-.026,0,.48,.105,.166,lit)
     B(q,.376,.041,0,.524,.03,.205,ochre)
     B(q,.376,-.031,.09,.377,.054,.007,navy)
     C(q,.455,.12,0,.034,.034,.144,red,9)
    }else{
     R(q,[.38,-.21,0],[.38,.014,0],.021,ochre)
     fish(q,.39,.02,0,.84,amber)
    }
    M(q,(t,d,f)=>{q.visible=!!f.gifts[key]})
   }
   continue
  }
  if(id==='oldseat'){paintSeat3(H,p);continue}
  const table=G(p,0,0,0)
  B(table,0,.838,0,2.7,.14,1.36,wood);B(table,0,.91,0,2.68,.05,1.349,ochre)
  for(let i of [-1,1]){B(table,i*1.14,.4,0,.16,.8,1.17,teal);crate(table,i*.46,.05,.146,i===1?red:teal)}
  if(id==='radio'){
   if(typeof paintWindow3==='function')paintWindow3(H,p)
  }else if(id==='foundry'){
   paintClubFish(H,p)
  }else{
   const counter32=id==='exchange'?G(p):p
   if(id==='exchange')paintClosing32(H,p,counter32)
   const dock=id==='dock'
   const gateTone=dock?'#2c6266':'#765448'
   B(counter32,0,1.27,0,1.84,.7,.62,gateTone)
   B(counter32,0,1.561,.011,1.861,.053,.664,ink)
   B(counter32,0,1.024,.024,1.872,.083,.668,'#8c7859')
   B(counter32,0,1.63,-.045,1.82,.025,.384,wood)
   for(let i=0;i<12;i++)B(counter32,-.82+i*.134,1.622,.118,.016,.076,.21,'#827058')
   for(let side of [-1,1]){
    const x=side*1.079
    C(counter32,x,.96,.289,.053,.086,.076,ink,8)
    C(counter32,x,1.381,.289,.037,.052,.76,slate)
    C(counter32,x,1.21,.289,.076,.067,.287,wood)
    C(counter32,x,1.735,.289,.081,.082,.038,rust)
    R(counter32,[x,1.747,.289],[side*.812,1.747,.289],.024,ochre)
    R(counter32,[side*.812,1.747,.289],[side*.812,1.606,.289],.017,slate)
    for(let j=0;j<3;j++){
     C(counter32,x,1.457+j*.072,.302,.052,.052,.011,'#99b1aa',10)
     C(counter32,.905*side,1.13+j*.148,.322,.017,.017,.032,'#c7b47c',6).rotation.x=L
    }
   }
   B(counter32,0,1.627,.145,1.674,.042,.042,'#a58e64')
   const marker=G(counter32,0,1.686,-.084)
   B(marker,0,0,0,.143,.104,.047,ink)
   C(marker,0,.136,0,.087,.086,.182,teal,18).rotation.y=L
   C(marker,0,.234,0,.097,.097,.015,ochre,18)
   E(marker,0,.279,0,.048,.046,.048,dock?ice:amber,8)
   for(let i of [-1,1]){
    C(counter32,.89*i,1.87,-.43,.02,.04,2.5,wood);let g=G(counter32,.89*i,2.84,-.42)
    F(g,[[0,0,0],[.65,-.14,.05],[0,-.48,0]],i===1?red:white)
    M(g,(t,dt,f)=>{g.rotation.y=.45*sin(t*2+i);if(dock)g.position.y=f.flag?2.64+.21*i:2.64-.21*i})
   }
   row(11,i=>{
    const v=.19+r()*.16,c=pick([white,lit,ice]),x=-.75+i*.133
    B(counter32,x,1.62,.11,.114,v,.047,c)
    B(counter32,x,1.62+v*.5-.012,.138,.114,.023,.009,i%3===0?rust:slate)
    for(let j=0;j<3;j++)B(counter32,x-.013,1.673+j*.011,.139,.073,.006,.011,wood)
   })
   tag(counter32,0,1.31,.338,1.63,.39,dock?'NORTH  08':'EXCHANGE',lit,ink)
  }
 }
 R(root,[-5.45,3.91,-2.36],[5.93,3.91,-2.36],.016,ink)
 // Prints travelling on the line. These move only after a real loan.
 for(const [i,k] of ['foundry','tides','press'].entries()){
  const side=G(root,-2.42+i*1.56,3.61,-2.36)
  const q=fish(side,0,-.37,0,1.11,[amber,red,duck][i]);R(side,[0,.3,0],[0,-.37,0],.012,white)
  M(side,(t,d,f)=>{side.visible=!!f.gifts[k];q.rotation.z=.29*sin(t*1.8+i);side.position.x=-2.42+i*1.56+sin(t*.73)*.48})
 }
 if(typeof buildPassing==='function')buildPassing(H)
 if(typeof paintDetail3==='function')paintDetail3(H)
 if(typeof upper3Cook==='function')upper3Cook(H,root,-16.88,0,-31.65,.26,true)
 if(typeof paintBoathouse3==='function')paintBoathouse3(H)
 if(typeof paintUpper3==='function')paintUpper3(H)
 if(typeof paintGardens31==='function')paintGardens31(H,gl)
 paintDistrict32(H,gl,{light,rug,rail,glow})
 paintCrossings3(H)
 paintMorning(H)
 if(typeof paintQuay34==="function")paintQuay34(H)
 paintEast(H,gl)
 paintFerry(H,gl)
 paintLantern(H,gl)
 if(typeof tide33Paint==='function')tide33Paint(H,root,gl)
 if(typeof grove33Paint==='function')grove33Paint(H,root,gl)
 cityLight(H,paints,gl,images)
 // The shutter stands proud of the noodle shop on an iron sill.
 const shutterMount=G(root,-5.06,0,2.38,1.35)
 for(const s of [-1,1]){
  B(shutterMount,.353*s,1.89,.074,.048,.943,.186,wood)
  for(let y of [1.469,2.273])B(shutterMount,s*.342,y,-.209,.048,.06,.556,slate)
 }
 B(shutterMount,0,1.415,-.141,.858,.072,.618,ink)
 saltWeather(H,gl,paints,ship)
 saltGlaze23(H,paints,gl)
 H.bake()
 if(gl&&fullDetail)saltPigment(root,paints)
}
