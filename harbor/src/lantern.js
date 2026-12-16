// Lantern Lane, west of Exchange. Metres. Walk in under the tenement at
// -25.8. The staircase occupies the entire strip behind the wash house.
const lanternPlaces=[
 ['crane','Night ferry',-12.28,-23.85,Math.PI,1.35,2.12],
 ['pins','Pin tide',-15.16,-23.85,Math.PI,1.19,2.36],
 ['caps','Tea & bottle caps',-18.39,-26,Math.PI,.79,1.75],
 ['spin','Midnight wash',-14.62,-33.19,0,1.22,2.92],
 ['court','Underpass',-27.6,-28.5,Math.PI/2,2.75,4.42],
 ['loft','Above the roofs',-11.8,-36.45,0,1.625,1.43]
]
// x, z, X, Z, height. Last item set only for the two old blocks.
// Rectangles describe objects, not the walking mesh. Keep .24m for shoulders.
const lanternSolids=[
 [-25.16,-23.16,-5.4,-18.1,16,1],
 [-10.46,-33.81,-5.4,-28.42,11,1],
 [-13.507,-24.827,-10.96,-23.16,2.46],
 [-16.19,-24.71,-13.509,-23.16,2.36], // shop cabinets
 [-20.59,-24.29,-16.35,-23.16,2.36], // cafe counter
 [-19.29,-26.63,-17.49,-25.37,.78],
 [-19.82,-26.29,-19.31,-25.78,.43],
 [-17.47,-26.25,-16.96,-25.74,.43],
 [-20.61,-24.43,-20.25,-24.1,3.12],
 [-18.78,-34.4,-10.48,-32.74,3.15], // tiled back wall and dryers
 [-18.76,-32.79,-18.58,-29.68,3.15],
 [-10.68,-32.79,-10.46,-29.68,3.15],
 [-18.45,-30.35,-16.38,-29.78,.93],
 [-12.11,-32.6,-11.42,-32.06,.93],
 [-20.5,-34.45,-10.45,-34.29,3.15], // separates stairs from the street
 [-28.7,-28.76,-28.09,-28.24,4.15],
 // Centre is 6.013 m north of the rim. Its twin lies outside this court.
 [-28.69,-35.224,-27.405,-33.802,6.6],
 [-24.42,-36.6,-21.74,-35.87,.92],
 [-12.72,-36.6,-10.87,-36.23,.99]
]
function lanternFree(x,z){
 if(x< -28.4||x> -5.2||z> -23.4||z< -36.31)return false
 if(x> -10.7&&z< -28.18)return false
 return !lanternSolids.some(([a,b,A,B])=>x>a-.24&&x<A+.24&&z>b-.24&&z<B+.24)
}
function lanternHeight(x,z){
 if(z>=-34.37||x<=-20.5||x> -10.42||z< -36.64)return 0
 return Math.min(3.15,(x+20.5)*.5)
}
// A line can end in a machine, but cannot cross one or the laundry roof.
// Ignore a block when both points are on another street.
function lanternSight(x,z,X,Z){
 if(Math.min(x,X)>-5.24||Math.min(z,Z)>-18.1)return true
 const a=lanternHeight(x,z)+1.64,b=lanternHeight(X,Z)+1.15
 function cut(x1,z1,x2,z2,h,roof=false){
  let u=0,v=1
  for(let [p,d,l,r] of [[x,X-x,x1,x2],[z,Z-z,z1,z2]]){
   if(Math.abs(d)<1e-7){if(p<l||p>r)return false;continue}
   const i=(l-p)/d,j=(r-p)/d
   u=Math.max(u,Math.min(i,j));v=Math.min(v,Math.max(i,j))
   if(u>v)return false
  }
  if(v>.999&&!roof)return false
  const l=a+(b-a)*u,r=a+(b-a)*v
  return Math.min(l,r)<h&&(!roof||Math.max(l,r)>h-.19)
 }
 if(cut(-18.93,-34.4,-10.43,-29.44,3.15,true))return false
 return !lanternSolids.some(r=>r[4]>1&&cut(...r.slice(0,5)))
}
function paintLantern(H,gl){
 const {group:G,box:B,ball:E,cyl:C,rod:R,torus:O,move:M,sign:S}=H
 const pi=Math.PI,half=pi/2,{cos,sin}=Math
 const ink='#122134',coal='#162c3d',blue='#254c59',jade='#286361',turq='#4e998d',mint='#9ffce0',coral='#ee7951',wine='#7f3936',teak='#92523c',brass='#d29655',gold='#ffb14f',cream='#ffefb7',rice='#e6d2a5',iron='#687c7a'
 let seed=24678
 const r=()=>((seed=seed*16807%2147483647)/2147483647)
 const choose=a=>a[Math.floor(a.length*r())]
 // One bake batch for this part of the pier, so most of the game doesn't
 // pay for animated drums, basketball seams and claws hidden behind buildings.
 const lane=G(H.root),hand=G(lane)
 let daylight=0
 M(lane,(t,d,f)=>{
  const m=f.minute??0
  daylight=typeof calendar21!=='undefined'?calendar21.daylight(m):Math.max(0,Math.min(1,(m-300)/155,(1170-m)/180))
  asphalt.material.color.setRGB(.81+.44*daylight,.85+.38*daylight,1+.18*daylight)
 })
 M(hand,(t,d,f)=>hand.visible=!f.eye||f.eye.z< -15&&f.eye.x<6)
 const repeat=(n,fn)=>{for(let i=0;i<n;i++)fn(i)}
 function scratches(c,w,h,k){
  repeat(k,()=>{c.fillStyle=choose(['#fff79435','#14162f44','#badde325','#28152624']);c.fillRect(r()*w,r()*h,.5+r()**3*7,.6+r()*1.7)})
 }
 function rect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
 function text(c,t,x,y,s,q,w){
  c.fillStyle=q;c.font='bold '+s+'px ShoreSerif,"Noto Serif CJK TC","Songti TC","Noto Serif CJK SC",serif'
  c.textAlign='center';c.textBaseline='middle';c.fillText(t,x,y,w)
 }
 function disc(c,x,y,r,q){c.beginPath();c.arc(x,y,r,0,2*pi);c.fillStyle=q;c.fill()}
 function plate(p,x,y,z,w,h,t,sub,fg=cream,bg=jade,tilt=0){
  const W=Math.round(Math.max(156,Math.min(w*235,840))),V=Math.max(64,Math.round(W*h/w))
  const ob=S(p,x,y,z,w,h,(c,u,v)=>{
   if(typeof saltShop22==='function')return saltShop22(c,u,v,t,fg,bg,sub)
   rect(c,0,0,u,v,bg);rect(c,4,4,u-8,v-8,fg);rect(c,7,7,u-14,v-14,bg)
   text(c,t,u/2,v*(sub?.38:.49),v*(sub?.54:.68),fg,u*.892)
   if(sub)text(c,sub,u/2,v*.795,v*.174,fg,u*.84)
   scratches(c,u,v,u*v/54)
   for(const i of [12,u-12])for(const j of [12,v-12])disc(c,i,j,2,ink)
  },W,V)
  ob.rotation.z=tilt;return ob
 }
 // The same strips of bent glass have two readings: oxide metal and ceramic
 // sockets at noon, then a soft core and the light it casts on enamel.
 const ruby=['#ee5067','#ffcd9f'],ice=['#4deedb','#e2ffed'],honey=['#ffae5c','#fff1b6']
 const traces={
  crane:'M50 3V20 M39 20H61V30H39Z M40 30L12 53L21 72L27 60 M60 30L88 53L79 72L73 60',
  duckling:'M40 52Q34 33 48 39Q58 42 52 57Q61 61 68 54Q76 83 50 83Q25 83 33 65L40 57L29 52Z M44 46H45 M45 67Q53 75 59 67',
  shirt:'M32 19L10 34L23 54L31 48V83H69V48L77 54L90 34L68 19Q50 38 32 19Z M38 9V16M63 9V16 M47 54Q55 56 60 50',
  sock:'M17 25H44V65Q27 89 12 74Q4 65 17 57Z M17 34H44 M57 25H84V65Q67 89 52 74Q44 65 57 57Z M57 34H84 M31 14V22M70 14V22',
  splash:'M8 53Q24 48 35 42M19 25L35 32 M76 32Q83 18 91 21 M78 44L96 49 M44 18L48 6',
  shine:'M52 23L60 40L78 47L61 56L52 74L43 56L26 47L43 40Z',
  ferry:'M5 60H95L82 77H22ZM20 57V36H80V57 M32 32V21H61L71 33 M46 17V8 M54 8V15 M32 46V50M45 46V50M58 46V50M71 46V50 M9 89Q19 82 29 89T49 89T69 89T89 89',
  spin:'M72 14A42 42 0 1 1 38 10 M34 66Q41 76 56 71A23 23 0 1 0 45 27 M10 49Q22 39 35 48Q49 60 61 49 M79 35a8 8 0 1 1 .1 0M63 17a4 4 0 1 1 .1 0',
  puffer:'M20 49Q46 8 78 42L95 31L91 62L76 54Q55 88 21 64L5 61L13 49Z M36 43L35 45 M43 25L46 16L55 22L60 13L66 26 M39 70L37 82M51 72V85M63 68L68 78 M54 42L65 49L53 56',
  claw:'M50 9V28 M39 33H61V46H39Z M36 42L14 62L25 84L29 70 M64 42L86 62L75 84L71 70 M50 49V68'
 }
 function stroke(c,shape,q,width){
  c.lineCap='round';c.lineJoin='round';c.strokeStyle=q;c.lineWidth=width;c.stroke(shape)
 }
 function trace(c,glow,x,y,size,curve,hue=ice,k=4.3){
  const path=new Path2D(traces[curve]||curve)
  c.save();c.translate(x,y);c.scale(size/100,size/100)
  if(glow){
   for(const [w,q] of [[5.7,'13'],[3.3,'25'],[1.7,'67']])stroke(c,path,hue[0]+q,k*w)
   stroke(c,path,hue[0],k);stroke(c,path,hue[1],k*.56)
  }else{
   c.translate(1,2);stroke(c,path,'#0a1324',k*1.69);c.translate(-1,-2)
   stroke(c,path,hue===ice?'#44737b':'#8e6059',k*1.22)
   stroke(c,path,hue===ice?'#acd4cb':'#eab7a1',k*.63)
  }
  c.restore()
 }
 function tube(p,x,y,z,w,h,bg,design,name){
  const W=Math.ceil(w*270),V=Math.ceil(h*270),frame=G(p,x,y,z)
  B(frame,0,0,-.068,w+.032,h+.049,.127,ink)
  for(const k of [-1,1]){
   B(frame,0,k*(h*.5+.011),.007,w+.034,.024,.034,iron)
   B(frame,k*(w*.5+.006),0,.008,.02,h,.027,teak)
   for(const s of [-1,1])C(frame,k*(w*.5-.042),s*(h*.5-.062),.018,.016,.018,.02,iron,6).rotation.x=half
  }
  function draw(c,W,V,on){
   if(!on){
    rect(c,0,0,W,V,bg);scratches(c,W,V,W*V/90)
    for(let i=1;i<6;i++)rect(c,0,i*V/6,W,1.1,'#0d172865')
   }
   c.scale(V/100,V/100);c.translate(W*50/V,0)
   design(c,on,w*50/h)
  }
  S(frame,0,0,.006,w,h,(c,W,V)=>draw(c,W,V,false),W,V)
  const lit=S(frame,0,0,.025,w,h,(c,W,V)=>draw(c,W,V,true),W,V)
  lit.name='lantern-'+name
  if(gl)Object.assign(lit.material,{transparent:true,alphaTest:0,depthWrite:false,blending:THREE.AdditiveBlending})
  M(lit,(t,d,f)=>{
   lit.material.opacity=.98*(1-daylight)
   lit.visible=daylight<.94&&(gl||daylight<.55)
  })
  return lit
 }
 function waves(c,on,x,hue,span){
  for(let k of [-1,1]){
   c.save();c.scale(k,1)
   trace(c,on,0,0,100,'M'+x+' 52h'+span+'m-13 -13h-'+(span*.64)+' M'+(x+23)+' 65h'+(span*.67),hue,2.9)
   c.restore()
  }
 }
 // A second circuit follows the two hand-wired ends of the sign. The
 // paired ceramic supports and bent feed wires stay visible when it is off.
 function bulbs(p,x,y,z,w,n,hue,phase){
  const strip=G(p,x,y,z)
  for(let i=0;i<n;i++)for(let k of [-1,1]){
   const xx=k*(w/2-.112-.123*i)
   C(strip,xx,0,0,.033,.032,.034,coal,7).rotation.x=half
   E(strip,xx,0,.019,.021,.021,.021,brass,5)
   const cap=G(strip,xx,0,.034)
   E(cap,0,0,0,.022,.022,.015,hue[1],5)
   M(cap,(t,d,f)=>cap.visible=daylight<.55&&(f.reduce||Math.cos((t+phase)*1.42-i*.86)>.1))
  }
 }
 // Fine grout, irregular glaze and drips left by the last coat of paint.
 function tiles(p,x,y,z,w,h,tint,tw=.21){
  return S(p,x,y,z,w,h,(c,U,V)=>{
   rect(c,0,0,U,V,ink)
   let a=U/Math.round(w/tw),b=V/Math.round(h/(tw*.51))
   for(let u=0;u<U-.1;u+=a)for(let v=0;v<V-.1;v+=b){
    rect(c,u,v,a-1,b-1,tint);rect(c,u,v,a-1,b-1,choose(['#eef9e011','#15223917','#1522390e','#dde6df07']))
    rect(c,u+1,v,a-2,1.3,'#d1dfd82e')
    if(r()>.89)rect(c,u+r()*a,v+2,2,r()*b*2,'#0d253222')
   }
   let fade=c.createLinearGradient(0,0,0,V)
   fade.addColorStop(0,'#091725b7');fade.addColorStop(.38,'#80d1b403');fade.addColorStop(1,'#081224ba')
   rect(c,0,0,U,V,fade);scratches(c,U,V,U*V/80)
  },Math.ceil(w*122),Math.ceil(h*122))
 }
 function rail(p,x,z,X,Z,n,y=0,Y=y){
  for(let i=0;i<=n;i++){
   const q=i/n
   B(p,x+(X-x)*q,y+(Y-y)*q+.55,z+(Z-z)*q,.052,1.1,.052,blue)
  }
  for(let h of [.19,.54,.85,1.09])R(p,[x,y+h,z],[X,Y+h,Z],h>1?.036:.018,h>1?brass:jade,5)
 }
 function glow(p,x,y,z,scale,color=cream){
  if(!gl)return
  if(!glow.map){
   const o=S(p,0,0,0,1,1,c=>{
    const f=c.createRadialGradient(64,64,0,64,64,64)
    f.addColorStop(0,'#f6f3e891');f.addColorStop(.37,'#b1e5db26');f.addColorStop(1,'#ffedce00')
    rect(c,0,0,128,128,f)
   },128,128)
   glow.map=o.material.map;o.removeFromParent();o.material.dispose();o.geometry.dispose()
  }
  const sprite=new THREE.Sprite(new THREE.SpriteMaterial({color,map:glow.map,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}))
  sprite.scale.setScalar(scale);sprite.position.set(x,y,z);p.add(sprite)
  M(sprite,()=>{
   sprite.material.opacity=.84-.8*daylight
   sprite.visible=daylight<.98
  })
 }
 function lamp(p,x,y,z,s=1){
  const a=G(p,x,y,z);a.scale.setScalar(s)
  C(a,0,.14,0,.074,.23,.18,blue,9)
  C(a,0,.049,0,.225,.216,.028,gold,9)
  E(a,0,.014,0,.066,.102,.066,cream,6);glow(a,0,-.032,0,1.52)
 }
 // Continuous rainy pavement, with pigment worn through on the key and
 // a salt line around the original end of the pier.
 B(lane,-17.35,-.8,-29.875,22.7,1.6,13.45,coal)
 const asphalt=S(lane,-17.35,.008,-29.875,22.7,13.45,(c,w,h)=>{
  c.scale(w/22.7,h/13.45);c.translate(28.7,36.6)
  rect(c,-28.7,-36.6,22.7,13.45,coal)
  for(let i=0;i<21;i++)for(let j=0;j<22;j++)
   rect(c,-29+j*1.2-(i%2)*.6,-36.6+i*.65,1.183,.633,choose(['#40525b','#36525a','#44535a','#384854','#454954']))
  rect(c,-28.65,-33.6,8.53,10.21,'#315555')
  rect(c,-28.65,-30.27,4.93,3.54,'#a45740')
  c.lineWidth=.055;c.strokeStyle='#e1bb86'
  c.strokeRect(-28.35,-33.1,8.07,9.2);c.strokeRect(-28.32,-30.27,4.6,3.54)
  for(let [x,rad] of [[-27.6,5.66],[-23.72,1.77],[-27.6,1]]){
   c.beginPath();c.arc(x,-28.5,rad,rad>5?-.94:-half,rad>5?.94:half);c.stroke()
  }
  for(let x of [-25.17,-25.91,-26.66])for(let i of [-1,1])rect(c,x,-28.5+i*1.78,.09,i*.24,'#ecbf94')
  rect(c,-18.76,-34.14,8.28,4.67,'#97a99c')
  rect(c,-20.42,-26.97,9.93,3.82,'#795647')
  for(let [x,z,w,d] of [[-18.76,-34.14,8.28,4.67],[-20.42,-26.97,9.93,3.82]]){
   for(let i=0;i<w;i+=.33)rect(c,x+i,z,.015,d,'#302f3499')
   for(let i=0;i<d;i+=.33)rect(c,x,z+i,w,.015,'#302f3499')
  }
  for(let j=0;j<23;j++)rect(c,-20.5+j*.634,-28.19,.36,.05,'#fab974aa')
  for(const z of [-29.36,-27.17]){
   rect(c,-20.31,z,9.9,.137,ink)
   for(let i=0;i<197;i++)rect(c,-20.31+i*.05,z,.013,.137,iron)
  }
  function pool(x,z,rad,q){
   const g=c.createRadialGradient(x,z,0,x,z,rad);g.addColorStop(0,q);g.addColorStop(1,q.slice(0,7)+'00')
   rect(c,x-rad,z-rad,rad*2,rad*2,g)
  }
  for(let [x,z,a,q] of [[-25,-27,4.8,'#ffe39963'],[-18.4,-26,2.84,'#ffb455b2'],[-15.4,-25.1,1.93,'#ffa34c8b'],[-12.28,-25.3,2.4,'#69ffff8b'],[-14.8,-31.2,4.2,'#b5f2dc93'],[-8.23,-26,2.16,'#f39144ab'],[-12.24,-28.5,1.96,'#28344880']])pool(x,z,a,q)
  for(let [x,z,a] of [[-14.86,-32.69,1.22],[-15.82,-25.02,.95],[-12.66,-24.87,1.2],[-20.46,-24.74,.85],[-18.39,-26,1.34],[-19.56,-25.98,.72],[-17.22,-25.98,.72],[-17.44,-30.061,1.04]])pool(x,z,a,'#091624ac')
  for(let [x,z,X,Z] of lanternSolids)if(z< -23)pool((x+X)/2,(z+Z)/2,Math.max(1.1,(X-x)*.67),'#071930d4')
  repeat(2800,()=>rect(c,-20.23+r()*13.88,-27.06-r()*2.36,r()*.285,.01+r()*.02,choose(['#ffe1a422','#72e0d11b','#1b304160'])))
  c.resetTransform();scratches(c,w,h,59400)
 },1792,1062)
 asphalt.rotation.x=-half
 // Braided festoon line held between a tenement and the last girder.
 // The lanterns are patched with narrow bands salvaged from tea tins.
 let from=[-10.41,3.88,-27.22]
 for(let j=1;j<=23;j++){
  const u=j/23
  const to=[-10.41-u*10.42,3.88+2.16*u-5.24*u*(1-u),-27.22-u*1.51]
  R(lane,from,to,.015,ink,4)
  if(j%4===2){
   const globe=G(lane,...to)
   const colour=j%3===0?coral:cream
   C(globe,0,-.077,0,.024,.087,.133,teak,6)
   E(globe,0,-.261,0,.161,.202,.161,colour,7)
   for(let y of [-.134,-.23,-.343])C(globe,0,y,0,.161,.157,.019,brass,8)
   C(globe,0,-.447,0,.071,.057,.046,teak,6)
   glow(globe,0,-.278,0,1.143,colour)
   M(globe,(t,d,f)=>{globe.rotation.x=f.reduce?0:.107*sin(t*1.64-j*.225)})
  }
  from=to
 }
 // The entrance is the underside of an existing building.
 const mouth=G(lane,-5.32,0,-25.8,half)
 B(mouth,0,2.78,-.09,4.55,.68,.14,ink)
 for(const x of [-1.82,1.82])B(mouth,x,3.163,-.2,.084,.242,.302,iron)
 tube(mouth,0,2.826,.066,4.33,.687,'#212b42',(c,on,u)=>{
  // The only ferry lives at the quay. Here an open claw holds a toy.
  trace(c,on,-50,4,100,'crane',ice,4.3)
  trace(c,on,-50,4,100,'duckling',honey,3.5)
  for(const d of [-1,1]){
   trace(c,on,d*86-24,31,48,'shine',ruby,6.4)
   trace(c,on,d*117-14,10,28,'shine',honey,8)
  }
  waves(c,on,154,ice,u-187)
 },'entry')
 bulbs(mouth,0,2.615,.102,4.25,6,ruby,2.1)
 for(let j=0;j<5;j++)B(mouth,0,3.14,-.39-j*1.06,5.2,.19,.17,blue)
 for(let i of [-1,1]){
  B(mouth,i*2.471,1.55,-2.59,.074,3.1,4.95,jade)
  const wall=G(mouth,i*2.431,1.56,-2.6,-i*half)
  tiles(wall,0,0,0,4.94,3.042,i>0?'#244855':'#386160')
  for(let y of [.12,.84,2.28])B(mouth,i*2.415,y,-2.59,.026,.042,4.91,y===.12?ink:brass)
  // Underpass mural. The trees on one bank turn into a shoal on the other.
  S(wall,0,.052,.008,4.72,1.242,(c,U,V)=>{
   for(let j=0;j<3;j++){
    const x=156+302*j
    c.save();c.translate(x,133+sin(j*1.63+i)*35);c.scale(i*.84,.84);c.rotate((j-1)*.163)
    if(i<0)trace(c,false,-96,-93,186,'puffer',j===1?ruby:ice,3.74)
    else trace(c,false,-76,-69,150,['spin','ferry','claw'][j],j===1?ruby:ice)
    c.restore()
   }
   c.globalCompositeOperation='destination-out'
   for(let j=1;j<24;j++)rect(c,j*40,0,1.7,V,'#000')
   for(let j=1;j<13;j++)rect(c,0,j*20.75,U,1.7,'#000')
   repeat(2800,()=>rect(c,r()*U,r()*V,r()*4,1.2,'#372c24ac'))
  },960,250)
  lamp(mouth,i*1.46,2.88,-2.4,1.14)
 }
 B(mouth,0,2.76,-5.14,3.405,.498,.075,teak)
 plate(G(mouth,0,2.76,-5.186,pi),0,0,0,3.36,.47,'FISH ST',null,ink,rice)
 for(const i of [-1,1])R(mouth,[i*1.46,2.96,-5.14],[i*1.46,3.27,-5.14],.019,ink)
 // A strip of translucent milk bottles along the entrance, made from
 // return glass. They carry no secondary navigation or duplicated labels.
 for(let i=0;i<10;i++){
  const x=-1.458+i*.324
  const height=.17+.076*(1+sin(i*1.6))
  const tint=i%4===0?turq:blue
  C(mouth,x,2.549+height*.5,-5.06,.063,.064,height,tint,7)
  C(mouth,x,2.571+height,-5.06,.032,.062,.044,tint,7)
  C(mouth,x,2.61+height,-5.06,.034,.034,.046,iron,7)
  C(mouth,x,2.648+height,-5.06,.042,.042,.029,brass,7)
  B(mouth,x-.021,2.57+height*.5,-4.999,.012,.113,.009,i%4?turq:mint)
 }
 // Footprints and the stair profile share the same start and pitch.
 rail(lane,-28.65,-36.54,-28.65,-23.21,13)
 rail(lane,-28.65,-36.54,-20.5,-36.54,8)
 rail(lane,-10.51,-34.39,-10.51,-33.54,1)
 // The viaduct's last pier stands outside the painted court slab. Carry
 // the return wall and the projecting bridge column to the water together.
 B(lane,-27.022,-.919,-22.528,4.24,1.838,1.877,coal)
 B(lane,-27.022,-.161,-22.502,4.31,.307,1.865,iron)
 B(lane,-27.02,3.43,-23.028,3.98,6.86,.27,iron)
 const arcade=G(lane,-15.53,0,-23.16,pi)
 B(arcade,0,1.52,0,10.17,3.04,.06,blue)
 B(arcade,0,3.08,1.87,10.17,.14,3.85,ink)
 for(let i=0;i<5;i++)B(arcade,-4.81+2.4*i,2.94,1.87,.1,.19,3.85,teak)
 for(let i=0;i<26;i++){
  const c=i<16?(i%4?turq:rice):(i%4?wine:brass)
  B(arcade,-4.92+i*.392,3.135,3.18,.392,.062,1.4,c).rotation.x=.21
  B(arcade,-4.92+i*.392,2.866,3.86,.389,.236+r()*.093,.04,c)
 }
 B(arcade,4.91,1.49,1.11,.31,2.98,.29,teak)
 B(arcade,-1.99,2.61,1.69,5.98,.615,.107,blue)
 B(arcade,3.1,2.58,1.775,3.705,.58,.078,teak).rotation.z=-.025
 const arcLight=tube(arcade,-1.99,2.61,1.768,5.92,.583,'#222c40',(c,on,u)=>{
  trace(c,on,-50,4,100,'crane',ice)
  trace(c,on,-50,4,100,'duckling',honey,3.5)
  trace(c,on,-205,1,98,'puffer',ruby)
  c.save();c.scale(-1,1);trace(c,on,-205,1,98,'puffer',ruby);c.restore()
  for(const d of [-1,1])trace(c,on,d*73-21,16,42,'shine',ice,6.4)
  waves(c,on,236,honey,u-277)
 },'arcade')
 bulbs(arcade,-1.99,2.414,1.81,5.84,9,honey,0)
 glow(arcade,-1.99,2.61,1.823,1.82,'#f67066')
 // Four salvage tiles whose different ages show under the lamp.
 const tileBar=G(arcade,3.1,2.58,1.827);tileBar.rotation.z=-.025
 S(tileBar,0,0,0,3.687,.548,(c,w,h)=>{
  for(let i=0;i<4;i++){
   const a=w/4,x=a*i
   rect(c,x+3,2,a-6,h-5,i===2?'#b7d4c3':'#eddfbb')
   rect(c,x+3,h-10,a-6,8,'#927259')
   text(c,'海風冰室'[i],x+a*.5,h*.48,h*.76,i===2?jade:wine,a*.74)
   for(let j of [15,a-15])disc(c,x+j,h*.48,4,iron)
  }
  scratches(c,w,h,3300)
 },1024,152)
 for(let j of [-1,1])for(let x of [-1.98,3.11])R(arcade,[x+j*1.44,2.84,1.76],[x+j*1.44,3,1.76],.022,ink)
 // The four soft toys are recognisable on both sides of the glass. A toy
 // won here reappears on the drying rail, never removed from the machine.
 function toy(p,x,y,z,i,size){
  const a=G(p,x,y,z);a.scale.setScalar(size)
  const q=[gold,'#fa907c','#62c5b4','#9592e4'][i]
  if(!i){
   for(let j=-1;j<2;j++)R(a,[-.72,.04,0],[-1.24,.32*j,0],.14,q,5)
   for(let j=0;j<5;j++)E(a,.84*cos(j*pi/4),.91*sin(j*pi/4),0,.128,.211,.127,q,5)
  }
  for(let s of [-1,1]){
   if(i===1){R(a,[s*.73,.09,0],[s*1.17,.52,0],.091,wine,5);E(a,s*1.19,.6,0,.29,.25,.21,q,5)}
   if(i===2)E(a,s*.55,.73,0,.26,.36,.21,q,5)
  }
  if(i===2){C(a,0,.94,0,.52,.57,.09,ink,7);C(a,0,1.14,0,.45,.33,.31,rice,7)}
  if(i===3)for(let j=-2;j<3;j++)E(a,.36*j,-.74,0,.23,.29,.25,'#635193',5)
  E(a,0,0,0,1,1,.83,q,8);E(a,0,-.34,.47,.8,.57,.377,rice,7)
  for(let s of [-1,1]){
   E(a,s*.39,.14,.758,.063,.092,.05,ink,5)
   R(a,[s*.124,-.11,.881],[0,-.19,.893],.035,ink,4)
  }
 }
 const cabinet=G(hand,-12.28,0,-23.85,pi)
 B(cabinet,0,1.14,-.49,2.27,2.28,.15,blue)
 B(cabinet,0,.384,.013,2.29,.768,1.17,blue)
 B(cabinet,0,2.22,.013,2.3,.19,1.17,jade)
 B(cabinet,0,2.2,.617,2.24,.094,.019,mint)
 B(cabinet,0,.86,.52,2.28,.179,.273,turq)
 B(cabinet,-.857,.41,.624,.482,.38,.04,ink)
 B(cabinet,-.857,.578,.648,.388,.021,.018,brass)
 for(let j=0;j<26;j++)B(cabinet,-.452+j*.058,.34,.617,.028,.38,.028,coal)
 S(cabinet,0,1.52,-.407,2.21,1.39,(c,w,h)=>{
  const q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,ink);q.addColorStop(.68,'#b27676');q.addColorStop(1,turq)
  rect(c,0,0,w,h,q)
  for(let i=0;i<26;i++){
   let y=h*(.19+.49*r()),x=i*30
   rect(c,x,y,29,h*.77-y,coal)
   for(let u=x+3;u<x+26;u+=7)for(let v=y+6;v<h*.73;v+=11)if(r()>.34)rect(c,u,v,4,6,choose([gold,mint,brass,blue]))
  }
  scratches(c,w,h,6300)
 },756,484)
 for(let s of [-1,1]){
  B(cabinet,s*1.115,1.51,.068,.061,1.35,1.024,coal)
  B(cabinet,s*1.101,1.54,.619,.027,1.29,.025,mint)
  glow(cabinet,s*1.094,1.53,.641,.626,mint)
  for(let y of [.14,.78,1.58,2.15])C(cabinet,s*1.059,y,.61,.016,.021,.06,brass,6).rotation.x=half
 }
 if(gl){
  const glass=new THREE.MeshBasicMaterial({color:'#c0fbef',transparent:true,opacity:.068,depthWrite:false})
  B(cabinet,0,1.52,.585,2.18,1.28,.006,glass)
  for(let i=0;i<2;i++)B(cabinet,.63+i*.108,1.55,.598,i?.027:.121,1.292,.002,glass).rotation.z=-.361
 }
 R(cabinet,[-1.074,2.064,.02],[1.074,2.064,.02],.036,rice)
 const crane=G(cabinet,-.291,2.064,.02)
 B(crane,0,0,0,.24,.144,.18,brass)
 R(crane,[0,-.06,0],[0,-.31,0],.017,ink)
 const claw=G(crane,0,-.294,0)
 C(claw,0,0,0,.09,.071,.167,gold,8)
 for(let i of [-1,1]){
  let a=[.209*i,-.182,0]
  R(claw,[i*.063,-.04,0],a,.019,iron);R(claw,a,[.154*i,-.319,0],.024,rice)
  E(claw,...a,.034,.034,.032,brass,6)
 }
 M(claw,(t,d,f)=>claw.rotation.z=f.reduce?0:.078*sin(2.36*t))
 B(cabinet,.238,.904,.043,1.68,.112,.732,blue)
 B(cabinet,.238,.949,.417,1.681,.02,.014,gold)
 for(let i=0;i<4;i++){
  const size=[.138,.122,.143,.129][i]
  toy(cabinet,[-.298,.073,.466,.835][i],.96+size,.169,i,size)
 }
 const night=G(cabinet,1.157,1.582,0,half)

 for(let i of [-1,1])B(night,0,i*.395,0,.961,.021,.044,mint)
 for(let j=0;j<9;j++)B(cabinet,1.154,.218+j*.035,.101,.035,.016,.471,ink)
 B(cabinet,0,.791,.78,2.21,.128,.378,ink)
 B(cabinet,0,.866,.783,2.197,.031,.387,brass)
 C(cabinet,-.4,.964,.79,.02,.031,.165,iron,7)
 E(cabinet,-.4,1.057,.79,.07,.07,.07,coral,8)
 for(let i of [0,1])C(cabinet,.182+i*.273,.909,.81,.084,.095,.06,i?mint:gold,12)
 // A carved peg board beside the doll cabinet.
 const pins=G(hand,-15.16,0,-23.85,pi)
 B(pins,0,.316,0,1.49,.632,1.15,teak);B(pins,0,1.39,-.32,1.53,1.89,.376,wine)
 const board=G(pins,0,1.39,.099);board.rotation.x=-.23
 B(board,0,0,-.079,1.464,1.905,.199,teak)
 S(board,0,0,.024,1.4,1.868,(c,w,h)=>{
  rect(c,0,0,w,h,brass);rect(c,7,7,w-14,h-14,ink);rect(c,15,15,w-30,h-30,'#21574e')
  disc(c,270,366,151,'#d796526e');disc(c,270,329,83,'#ff88606c')
  for(let i=0;i<26;i++)rect(c,20+i*19,346-64*r(),18,112,blue)
  rect(c,163,394,219,25,coal);rect(c,189,366,170,27,cream);rect(c,213,341,123,24,brass)
  for(let i=0;i<6;i++)rect(c,204+i*25,373,13,13,ink)
  for(let i=0;i<36;i++)rect(c,64+12*i,436+4*sin(i*.76),12,3,rice)
  for(let i=0;i<5;i++){
   rect(c,40+i*92,561,90,83,wine);text(c,'ABCDE'[i],86+i*92,592,33,cream,60)
  }
  rect(c,28,28,484,58,wine);text(c,'T I D E',270,56,41,cream,318)
  scratches(c,w,h,7400)
 },540,710)
 for(let j=0;j<8;j++)for(let i=0;i<8-j%2;i++)
  C(board,(i-3.5+j%2*.5)*.145,.381-j*.116,.058,.017,.019,.067,brass,6).rotation.x=half
 for(let i=0;i<6;i++)B(board,-.596+i*.238,-.638,.064,.023,.251,.085,brass)
 for(let i of [-1,1])B(board,i*.617,-.076,.059,.03,1.39,.067,brass)
 E(board,-.144,.515,.066,.04,.04,.04,mint,7)
 R(board,[-.522,.461,.092],[.523,.461,.092],.022,iron)
 B(pins,0,.531,.49,1.48,.184,.42,brass)
 C(pins,.413,.534,.749,.046,.046,.262,rice,8).rotation.x=half
 E(pins,.413,.534,.91,.07,.07,.052,coral,7)
 for(let i=0;i<5;i++){
  const dot=G(board,(i-2)*.238,-.71,.088);dot.name='lantern-bay-'+i
  E(dot,0,0,0,.032,.032,.019,gold,6)
  M(dot,(t,d,f)=>dot.visible=!!f.game?.pins?.bays?.includes(['Star','Boat','Moon','Fish','Lamp'][i]))
 }
 const change=G(hand,-13.768,0,-23.856,pi)
 B(change,0,1.013,-.1,.529,2.026,.773,iron);B(change,0,1.131,.306,.389,.741,.056,coal)
 plate(change,0,1.744,.297,.428,.227,'CHANGE',null,ink,rice)
 for(let i=0;i<3;i++)B(change,0,.914+i*.18,.353,.22,.054,.043,i?brass:turq)
 // Tea glasses, a handwritten card, a cup and the worn bank shot.
 const kiosk=G(lane,-18.5,0,-23.19,pi)
 B(kiosk,0,.538,.532,3.84,1.074,1.018,teak)
 B(kiosk,0,1.071,.523,4.028,.089,1.14,'#9f6741')
 S(kiosk,0,1.117,.523,4.028,1.14,(c,w,h)=>{
  rect(c,0,0,w,h,'#a66a43')
  for(let j=0;j<4;j++)rect(c,0,h*j/4,w,1,'#402a32')
  repeat(1400,()=>rect(c,r()*w,r()*h,6+r()**2*118,.35+r(),choose(['#ffc77a26','#762b2d37','#a5774e23'])))
  for(let j=0;j<7;j++){
   c.lineWidth=1.2;c.strokeStyle='#64432973';c.beginPath();c.arc(60+r()*820,158+r()*73,16+r()*4,r(),4+r()*2);c.stroke()
  }
  const f=c.createLinearGradient(0,0,0,h)
  f.addColorStop(0,'#141c29b8');f.addColorStop(.5,'#42282113');f.addColorStop(1,'#78523f42');rect(c,0,0,w,h,f)
  scratches(c,w,h,6000)
 },990,280).rotation.x=-half
 for(let i=0;i<5;i++)B(kiosk,-1.395+i*.687,1.692,.175,.052,1.124,.042,ink)
 for(let i=0;i<2;i++){
  B(kiosk,0,1.13+i*.469,.27,3.64,.052,.297,teak)
  for(let j=0;j<20;j++){
   const q=choose(['#225546',wine,'#956033',blue]),x=-1.655+.174*j,y=1.156+i*.469
   if((j+6*i)%13===5)continue
   const h=.173+.071*r(),a=G(kiosk,x,y,.312)
   C(a,0,h*.5,0,.064,.061,h,q,8)
   C(a,0,h+.034,0,.028,.064,.068,q,8)
   C(a,0,h+.095,0,.028,.031,.06,q,8)
   C(a,0,h+.132,0,.035,.033,.018,j%4===2?coral:brass,8)
   B(a,.023,h-.016,.056,.008,.072,.009,j%3?iron:brass)
   B(a,.013,h+.05,.039,.006,.072,.009,j%3?iron:brass).rotation.x=-.51
   // The sleeve and the glass share the same facets. Rotating just
   // the sleeve would let the shoulder show through its printed label.
   a.rotation.y=r()*.86-.43
   const label=G(a,0,h*.438,0)
   C(label,0,0,0,.066,.066,.092,j%3===0?turq:rice,8)
   C(label,0,0,.067,.027,.027,.008,q,8).rotation.x=half
   B(label,0,0,.074,.027,.01,.006,j%3===0?rice:brass).rotation.z=.231
  }
 }
 // A folded card, pegged to the two upper shelves. Only the item is named.
 const note=G(kiosk,.933,1.791,.478)
 note.rotation.z=-.067
 plate(note,0,0,.017,.936,.384,'Milk tea',null,wine,rice)
 for(let i of [-1,1]){
  B(note,.321*i,.181,.021,.045,.105,.056,teak)
  R(note,[i*.321,.17,.026],[i*.321,.356,-.22],.012,ink)
 }
 tiles(kiosk,0,.553,1.046,3.809,.994,'#76443c',.178)
 R(kiosk,[-1.801,.286,1.131],[1.801,.286,1.131],.033,brass)
 for(let j of [-1,1])R(kiosk,[j*1.782,.286,1.131],[j*1.782,.146,1.03],.023,iron)
 function crown(p,x,y,z,c,s=1){
  const a=G(p,x,y,z);a.scale.setScalar(s)
  C(a,0,0,0,.059,.064,.025,c,16)
  O(a,0,.012,0,.048,.004,cream,16).rotation.x=half
  C(a,0,.014,0,.014,.014,.002,cream,8)
  for(let j=0;j<12;j++){
   const q=2*pi*j/12
   B(a,.061*cos(q),-.004,.061*sin(q),.011,.019,.013,c).rotation.y=-q
  }
 }
 function dish(p,x,y,z,s=1){
  const a=G(p,x,y,z);a.scale.setScalar(s)
  C(a,.012,.0019,-.006,.159,.16,.002,'#412d30',18)
  C(a,0,.018,0,.173,.118,.036,rice,18)
  C(a,0,.039,0,.167,.154,.007,cream,18)
  O(a,0,.044,0,.167,.007,jade,18).rotation.x=half
  for(let i=0;i<4;i++)crown(a,.084*sin(i*half),.055,.084*cos(i*half),[wine,gold,turq,blue][i],.786)
  crown(a,.032,.077,.023,teak,.8)
 }
 dish(kiosk,-.924,1.117,.831,.93)
 for(let j=0;j<3;j++){
  const x=.721+j*.232
  C(kiosk,x,1.235,.847,.083,.063,.239,'#b68350')
  C(kiosk,x,1.354,.847,.078,.078,.006,'#714534')
  C(kiosk,x,1.219,.847,.078,.073,.09,'#d5c492')
  for(let s of [-1,1])C(kiosk,x,1.219+s*.03,.847,.079+s*.002,.079+s*.002,.009,j===1?wine:jade)
  for(let i=0;i<2;i++)B(kiosk,x+i*.055-.04,1.359,.87+.024*i,.03,.012,.035,'#b58864').rotation.y=.24+i*.36
  O(kiosk,x,1.36,.847,.082,.005,rice,16).rotation.x=half
  R(kiosk,[x,1.338,.847],[x+.069,1.499,.824],.009,j===1?jade:coral,6)
  R(kiosk,[x+.069,1.499,.824],[x+.043,1.539,.806],.009,j===1?jade:coral,6)
 }
 for(let i of [-1,1]){
  R(kiosk,[i*1.32,2.786,2.23],[i*1.32,3.042,2.23],.019,iron)
  lamp(kiosk,i*1.32,2.61,2.23)
 }
 const table=G(hand,-18.39,0,-26,pi)
 for(let s of [-1,1]){
  for(let j of [-1,1])B(table,.681*s,.36,.449*j,.095,.72,.095,teak)
  const stool=G(table,1.17*s,0,-.019)
  C(stool,0,.412,0,.264,.261,.072,coral,9)
  for(let i=0;i<3;i++){
   const t=i*2*pi/3;R(stool,[.164*cos(t),.4,.164*sin(t)],[.237*cos(t),0,.237*sin(t)],.041,wine,5)
  }
 }
 B(table,0,.72,0,1.8,.122,1.26,teak)
 S(table,0,.786,0,1.8,1.26,(c,w,h)=>{
  rect(c,0,0,w,h,brass);rect(c,11,11,w-22,h-22,ink)
  for(let i=0;i<6;i++)rect(c,18+121*i,18,119,h-36,choose([jade,'#32584b','#466e5c']))
  for(let i=0;i<1200;i++)rect(c,r()*w,r()*h,.5+r(),r()*107,'#ffdca319')
  text(c,'海 風 冰 室',134,277,34,'#dec68a67',204)
  for(let t of [44,61]){c.lineWidth=3;c.strokeStyle=rice;c.beginPath();c.arc(377,121,t,0,2*pi);c.stroke()}
  disc(c,377,121,6,rice)
  for(let [x,y,m] of [[385,289,86],[630,144,83],[250,449,35],[510,449,35]]){
   let shade=c.createRadialGradient(x,y,0,x,y,m)
   shade.addColorStop(0,'#16191eb5');shade.addColorStop(1,'#10212500')
   rect(c,x-m,y-m,2*m,2*m,shade)
  }
  scratches(c,w,h,8400)
 },760,580).rotation.x=-half
 dish(table,.594,.787,-.32)
 C(table,0,.801,0,.163,.137,.033,rice,20)
 O(table,0,.815,0,.148,.0055,jade,24).rotation.x=half
 C(table,0,.88,0,.108,.078,.132,'#eee7ca',20)
 C(table,0,.947,0,.101,.101,.004,'#784435',20)
 S(table,0,.95,0,.199,.199,(c,w,h)=>{
  c.translate(w*.5,h*.5)
  const f=c.createRadialGradient(9,19,11,5,5,94)
  f.addColorStop(0,'#ac6c3e');f.addColorStop(.86,'#80523b');f.addColorStop(1,'#472f2e')
  disc(c,0,0,94,f)
  stroke(c,new Path2D('M-72 -22Q-35 -93 46 -57 M-44 -41Q-33 -50 -11 -54'),'#d5a778',6)
  for(let j=0;j<21;j++){const a=1.7+r()*1.44;disc(c,85*cos(a),82*sin(a),1.2+4*r(),'#dbb575')}
 },190,190).rotation.x=-half
 O(table,0,.946,0,.105,.006,jade,20).rotation.x=half
 O(table,0,.911,0,.101,.0036,turq,20).rotation.x=half
 O(table,.12,.888,0,.042,.012,rice,12)
 for(let i of [-1,1])crown(table,i*.306,.8,.34,i>0?mint:gold)
 const extras=G(table,.585,.832,.29);extras.name='lantern-caps'
 C(extras,0,0,0,.064,.064,.089,brass,11)
 for(let i=0;i<4;i++)C(extras,0,i*.023,0,.073,.073,.014,i%2?gold:mint,11)
 M(extras,(t,d,f)=>extras.visible=!!f.game?.caps?.wins)

 // Open-front laundry. Three seats face the machines. A fourth has been
 // turned right round to watch the fish street, with a book tucked under it.
 const wash=G(lane,-14.62,0,-33.19)
 B(wash,0,1.544,-.522,8.27,3.087,1.301,blue)
 B(wash,0,3.062,.99,8.44,.176,4.816,turq)
 B(wash,0,2.821,3.366,8.389,.37,.19,blue)
 for(let s of [-1,1]){
  B(wash,4*s,1.522,1.963,.195,3.044,3.12,jade)
  B(wash,4*s,.19,3.536,.195,.38,.044,brass)
  B(wash,4*s,1.744,3.54,.148,1.21,.027,cream)
  for(let i=0;i<3;i++)B(wash,4*s,1.226+i*.09,3.561,.15,.037,.018,jade)
  B(wash,2.057*s,2.965,2.118,.186,.133,2.185,iron)
  for(let j=0;j<2;j++)B(wash,2.057*s,2.891,1.618+j,.153,.071,.988,mint)
 }

 const laundry=tube(wash,0,2.857,3.546,6.61,.66,'#153740',(c,on,u)=>{
  trace(c,on,-181,10,86,'shirt',ice,4.4)
  trace(c,on,98,10,86,'sock',ice,4.4)
  trace(c,on,-84,31,30,'shine',ice,7)
  trace(c,on,54,31,30,'shine',ice,7)
  trace(c,on,-47,3,94,'spin',honey)
  waves(c,on,206,ice,u-244)
 },'wash')
 bulbs(wash,0,2.616,3.598,6.5,8,ice,.7)
 glow(wash,-1.07,2.821,3.59,2.2,mint);glow(wash,1.07,2.821,3.59,2.2,mint)
 // A washer porthole re-hung from the canopy as a round, two-sided blade
 // sign. The goldfish, bent out of old hanger wire, rocks gently.
 const blade=G(wash,-3.714,2.906,4.156,half)
 R(blade,[1.1,.55,0],[-.43,.55,0],.03,iron)
 R(blade,[.93,.55,0],[.18,.55,0],.044,blue)
 R(blade,[.92,.55,0],[.92,-.037,0],.043,iron)
 for(let i of [-1,1])R(blade,[i*.193,.55,0],[i*.193,.34,0],.018,brass)
 C(blade,0,0,0,.41,.41,.13,coal,28).rotation.x=half
 for(const i of [-1,1]){
  const side=G(blade,0,0,.069*i,i===1?0:pi)
  O(side,0,0,0,.382,.031,iron,28)
  O(side,0,0,.017,.334,.013,mint,28)
  const face=G(side)
  const fish=S(face,0,0,.031,.64,.64,(c,u,v)=>{
   c.scale(u/100,v/100);trace(c,false,4,6,91,'puffer',honey,5);trace(c,true,4,6,91,'puffer',honey,3.3)
  },240,240)
  M(face,(t,d,f)=>{
   face.rotation.z=f.reduce?0:.107*sin(1.173*t)
   fish.material.color.setScalar(1-.56*daylight)
  })
  glow(side,0,0,.064,.85,mint)
 }
 tiles(wash,0,1.5,.137,7.808,2.963,'#376166')
 const side=G(wash,-4.104,1.48,1.961,-half)
 tiles(side,0,0,.005,3.08,2.936,'#2b5059')
 for(let q of [-1,1])B(side,q*1.26,0,.046,.08,2.96,.115,iron)
 for(let i=0;i<10;i++)B(side,0,-1.29+i*.117,.021,2.29,.014,.019,blue)
 // Drainage pipes and civil utility markings belong to the building.
 for(let j of [-1,1]){
  R(side,[j*.98,-1.471,.078],[j*.98,1.524,.078],.043,j>0?iron:turq,9)
  for(let y of [-1.241,.046,1.139])C(side,j*.98,y,.078,.054,.052,.053,coal,9)
 }
 S(side,0,.278,.031,1.377,1.168,(c,w,h)=>{
  c.scale(w/123,h/103)
  trace(c,false,1,3,96,'spin',ice,4)
  for(let j=0;j<3;j++)disc(c,104,74-j*27,9-j*2,j===1?rice:turq)
 },395,330)
 for(const j of [-1,1]){
  const panel=G(wash,3.894*j,1.52,1.954,-j*half)
  tiles(panel,0,0,0,3.015,2.993,'#356966')
  R(panel,[-1.48,1.154,.063],[1.48,1.154,.063],.038,blue)
  B(panel,0,-.618,.016,3.01,.073,.027,'#d1bf96')
 }
 const notice=G(wash,-3.887,1.695,1.944,half)
 B(notice,0,-.436,.043,1.419,.12,.08,teak)
 for(let i=0;i<5;i++)B(notice,-.546+i*.269,-.475,.102,.071,.107,.108,brass)
 // Three interlocked wire hangers.
 for(let i=0;i<3;i++){
  const hanger=G(notice,-.548+i*.269,-.449,.164+i*.038);hanger.rotation.z=.17*cos(i*2)
  const ends=[[.036,.013,0],[0,.054,0],[-.043,.016,0],[0,-.073,0],[0,-.104,0],[-.181,-.225,0],[.181,-.225,0],[0,-.104,0]]
  for(let k=1;k<ends.length;k++)R(hanger,ends[k-1],ends[k],.0062,iron,4)
 }
 // The court and the underpass are dry. In the narrow unsheltered lane
 // project the actual lit surfaces into rainwater, following the eye ray.
 // World-locked puddle edges and mortar interrupt the reflection.
 if(gl){
  const amt={value:0}
  const faces=[laundry,arcLight]
  M(asphalt,(t,d,f)=>amt.value=(1-daylight)*.465+sky34(f).wet*.275)
  asphalt.material.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,{wet23:amt,ribbon23:{value:faces[0].material.map},panel23:{value:faces[1].material.map}})
   shader.vertexShader='varying vec3 whStone23;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwhStone23 = (modelMatrix*vec4(position,1.)).xyz;')
   shader.fragmentShader=`
   varying vec3 whStone23;
   uniform sampler2D ribbon23,panel23;
   uniform float wet23;
   float whRand23(vec2 p){
    vec3 q=fract(vec3(p.xyx)*vec3(.1031,.0973,.1099));
    q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);
   }
   `+shader.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    vec2 at23=whStone23.xz;
    if(wet23>.01 && at23.y< -24.98 && at23.y> -30.12 && at23.x< -10.42 && at23.x> -20.51){
     vec2 ray=at23-cameraPosition.xz;
     bool left=ray.y<0.;
     float span=(left?-29.619:-24.953)-cameraPosition.z;
     float travel=span/(abs(ray.y)<.0001?.0001:ray.y);
     vec2 target=vec2(cameraPosition.x+ray.x*travel,cameraPosition.y*(travel-1.));
     vec2 tuv=left?(target-vec2(-14.62,2.857))/vec2(6.61,.66):(target-vec2(-13.54,2.61))/vec2(-5.92,.583);
     vec2 d23=floor(at23*vec2(11.,103.));
     float rough=whRand23(d23);
     float drips=whRand23(d23*vec2(.3,.41));
     tuv+=vec2(.018,.79)*(rough-.5)+vec2(.009,.32)*(drips-.5);
     float border=1.-smoothstep(.42,.5,max(abs(tuv.x),abs(tuv.y)));
     vec4 letter=left?texture2D(ribbon23,.5+tuv,-4.):texture2D(panel23,.5+tuv,-4.);
     float patches=sin(at23.x*3.+at23.y)*sin(at23.y*5.3)+sin(at23.y*3.-at23.x*4.);
     float damp=smoothstep(-1.,.56,patches+drips*.8);
     float fg=exp(-abs(tuv.y)*.69-abs(tuv.x)*3.4);
     vec3 pool=left?vec3(.021,.154,.124):vec3(.157,.045,.057);
     float dampLight=damp*wet23*(.43+.78*drips)*step(1.,travel);
     diffuseColor.rgb+=(letter.rgb*letter.a*border*.77+pool*fg)*dampLight;
    }
   `)
  }
 }
 for(let j=0;j<4;j++){
  const machine=G(hand,-15.92+j*1.082,0,-33.18)
  B(machine,0,1.136,.227,1.067,2.272,.322,j%2?'#c3c6a4':'#e7d5a8')
  B(machine,0,1.141,.412,1.047,.176,.06,jade)
  B(machine,0,.084,.441,1.05,.139,.093,iron)
  for(let k=0;k<2;k++){
   const drum=G(machine,0,.616+1.069*k,.423)
   C(drum,0,0,0,.434,.417,.087,coal,16).rotation.x=half
   O(drum,0,0,.046,.372,.044,iron,16)
   O(drum,0,0,.073,.336,.011,mint,16)
   if((j+k)%3!==0){
    const clothes=G(drum,0,0,.063)
    S(clothes,0,0,.012,.632,.632,(c,w,h)=>{
     c.translate(w/2,h/2);c.beginPath();c.arc(0,0,w/2,0,2*pi);c.clip()
     const shades=[blue,teak,jade,iron,turq,wine]
     const cloth=shades[(j+2*k)%shades.length]
     for(let a=0;a<6;a++){
      c.rotate(.78+r()*.62)
      c.fillStyle=a%3?cloth:a===3?rice:turq
      c.beginPath();c.moveTo(-112,76);c.quadraticCurveTo(-69,4,-13,28)
      c.bezierCurveTo(59,57,48,5,79,15);c.lineTo(129,109)
      c.lineTo(-124,108);c.fill()
      c.lineWidth=4;c.strokeStyle='#1119279c';c.stroke()
      for(let u=0;u<4;u++){
       c.beginPath();c.moveTo(-83,52+u*8);c.bezierCurveTo(-11,9+u*11,20,94+u*8,65,33+u*10)
       c.strokeStyle=u===0?'#fff7cc63':'#1226334d';c.stroke()
      }
     }
     const reflection=c.createRadialGradient(0,0,25,0,0,87)
     reflection.addColorStop(0,'#2a445500');reflection.addColorStop(1,'#102036c1')
     rect(c,-96,-96,192,192,reflection)
    },176,176)
    M(clothes,(t,d,f)=>{
     // A short rest, then reverse, at different intervals in each drum.
     const wave=sin(t*(.622+j*.026)+j*1.46+k*2.84)
     clothes.rotation.z=f.reduce?0:wave*(f.minute<330||f.minute>1250?3.8:6.209)
    })
   }
   B(drum,.436,.019,.069,.057,.18,.071,brass)
   R(drum,[-.228,.084,.104],[-.091,.239,.104],.015,rice,5)
   R(drum,[-.212,.028,.104],[-.123,.142,.104],.008,turq,4)
  }
  for(let k=0;k<2;k++){
   const y=.616+1.069*k
   B(machine,-.408,y,.509,.051,.124,.063,iron)
   for(let s of [-1,1]){
    B(machine,-.41,y+.08*s,.514,.052,.035,.039,ink)
    C(machine,.436,y+.054*s,.529,.01,.01,.01,ink,6).rotation.x=half
   }
   O(machine,0,y,.482,.422,.008,'#9f987b',22)
   if(gl){
    const glint=S(machine,0,y,.524,.646,.646,(c,U,V)=>{
     c.translate(U/2,V/2)
     c.beginPath();c.arc(0,0,U*.48,0,2*pi);c.clip()
     const g=c.createLinearGradient(-85,-67,65,75)
     for(let [u,q] of [[0,'#537387c4'],[.21,'#b0e1d634'],[.62,'#2835510f'],[1,'#13355270']])g.addColorStop(u,q)
     rect(c,-96,-96,192,192,g)
     c.rotate(-.49);rect(c,41,-83,23,166,'#93dfdf3d');rect(c,20,-83,7,166,'#d8f0e538')
    },192,192)
    Object.assign(glint.material,{transparent:true,alphaTest:0,depthWrite:false})
   }
  }
  B(machine,0,2.169,.396,.918,.039,.023,iron)
  for(let d=0;d<5;d++)B(machine,-.359+.186*d,2.169,.414,.154,.022,.02,coal)
  B(machine,.124,1.141,.451,.092,.146,.021,ink)
  B(machine,.124,1.16,.467,.017,.081,.018,iron)
  C(machine,.328,1.141,.462,.056,.055,.073,rice,8).rotation.x=half
  for(let k=0;k<3;k++)B(machine,-.131+k*.064,1.14,.457,.034,.034,.016,k?mint:coral)
  plate(machine,-.341,1.137,.448,.254,.133,'0'+(j+1),null,ink,rice)
 }
 for(let j=0;j<4;j++){
  const x=-3.3+j*2.16
  B(wash,x,3.438,2.45,1.071,.618,.683,iron)
  B(wash,x,3.448,2.096,.907,.479,.039,blue)
  for(let q=0;q<7;q++)B(wash,x,3.248+q*.066,2.058,.869,.021,.055,iron)
  R(wash,[x+.349,3.282,2.104],[x+.596,3.203,.5],.027,ink)
 }
 for(let k=0;k<20;k++)B(wash,0,3.163,-.852+.211*k,8.19,.034,.031,blue)
 const rope=G(wash,-.51,3.241,.721)
 for(let i of [-1,1]){
  B(rope,2.604*i,.819,0,.055,1.638,.055,brass)
  C(rope,2.604*i,-.011,0,.097,.134,.223,iron,9)
 }
 R(rope,[-2.604,1.56,0],[2.604,1.56,0],.013,ink)
 for(let i=0;i<7;i++){
  let a=G(rope,-2.037+i*.671,1.56,0)
  const h=.569+r()*.57
  B(a,0,-h/2,0,.522,h,.032,choose([rice,turq,coral,blue,teak]))
  B(a,0,-h+.104,.017,.521,.061,.016,cream)
  for(let j of [-1,1])B(a,.17*j,0,.01,.029,.116,.057,brass)
  M(a,(t,d,f)=>a.rotation.x=f.reduce?.191:.191+.199*sin(t*2.31+i*.419))
 }
 for(let i=0;i<4;i++){
  const p=G(wash,i===3?2.858:-3.508+i*.692,0,i===3?.865:3.107,i===3?.109:pi)
  for(let s of [-1,1]){
   R(p,[s*.207,0,.191],[s*.207,.431,.17],.026,iron)
   R(p,[s*.207,0,-.191],[s*.207,.821,-.23],.026,iron)
  }
  B(p,0,.428,0,.567,.097,.498,i===3?gold:turq)
  B(p,0,.704,-.201,.567,.305,.068,i===3?gold:turq).rotation.x=-.112
  if(i===3){B(p,0,.05,.092,.285,.095,.226,wine).rotation.y=.23;B(p,0,.108,.092,.283,.03,.226,rice).rotation.y=.23}
 }
 // One sock suspended from an old returned-ticket clip.
 for(const x of [-3.691,-2.147])R(wash,[x,1.402,.1],[x,1.402,.221],.018,iron)
 R(wash,[-3.691,1.402,.212],[-2.147,1.402,.212],.014,ink)
 const sock=G(wash,-3.02,1.389,.227)
 B(sock,0,-.155,0,.187,.303,.056,'#628592')
 B(sock,.073,-.347,0,.333,.114,.055,'#628592').rotation.z=.05
 B(sock,0,-.032,.036,.201,.055,.04,rice)
 B(sock,-.065,0,.047,.032,.109,.033,brass)
 M(sock,(t,d,f)=>{sock.rotation.z=.176+(f.reduce?0:.088*sin(t));sock.position.x=-2.69-(f.cityDay%3||0)*.311})
 for(let i=0;i<3;i++){
  B(wash,-2.913,.267+i*.132,.252,1.228,.106,.329,i%2?turq:iron)
  B(wash,-2.913,.277+i*.132,.429,1.2,.063,.043,blue)
 }
 // The handrail both sides is continuous up to the landing. Feet rise only
 // here. The laundry roofs are separate and always have a physical barrier.
 const stair=G(lane,-20.5,0,-35.495)
 for(let i=0;i<18;i++){
  const y=.175*(i+1)
  B(stair,.175+.35*i,y*.5,0,.351,y,2.17,iron)
  B(stair,.031+i*.35,y+.008,0,.063,.015,2.08,i%3?rice:gold)
  B(stair,.175+.35*i,y-.135,1.1,.351,.232,.045,blue)
 }
 for(let j of [-1,1]){
  const z=j*1.042
  rail(stair,0,z,6.3,z,9,.078,3.162);rail(stair,6.3,z,9.975,z,5,3.162)
 }
 B(stair,8.12,1.575,0,3.68,3.15,2.17,blue)
 // An exposed edge beam and a capped corner at the sea end.
 B(stair,4.971,.087,1.115,9.98,.174,.128,blue)
 const way=G(stair,.85,0,1.16)
 B(way,0,1.121,0,1.461,2.241,.068,blue)
 // White enamel stair symbol points around this wall, to the first step.
 S(way,0,1.527,.041,1.269,.817,(c,w,h)=>{
  rect(c,0,0,w,h,'#23485a')
  c.scale(w/160,h/103)
  stroke(c,new Path2D('M16 48H69 M40 24L16 48L40 72 M69 84H89V65H108V46H127V27H145'),cream,6)
  for(let i of [8,152])for(let j of [7,96])disc(c,i,j,2,iron)
  scratches(c,160,103,180)
 },482,310)
 for(let i=0;i<4;i++)B(way,0,.386+i*.154,.049,1.201,.048,.053,jade)
 rail(stair,9.969,-1.042,9.969,1.042,3,3.15)
 for(let j=0;j<10;j++)B(stair,6.483+j*.364,3.161,0,.336,.022,2.134,j%2?teak:'#815247')
 const direction=G(stair,-.066,0,1.045,-half)
 B(direction,0,1.265,0,.052,2.53,.052,iron)
 lamp(direction,0,2.416,.047,.913)
 B(stair,8.7,4.17,-.919,1.86,.077,.341,teak)
 // Across a row of pegs, won soft toys become wind chimes, in discovery order.
 const line=G(hand,-11.8,3.15,-36.45)
 for(let i of [-1,1])R(line,[i*.914,0,0],[i*.914,2.492,0],.034,brass)
 R(line,[-.914,2.413,0],[.914,2.413,0],.026,ink)
 for(let j=0;j<4;j++){
  const p=G(line,-.62+.407*j,2.409,0)
  B(p,0,-.064,0,.024,.114,.041,brass)
  const won=G(p);won.name='lantern-chime-'+j
  R(won,[0,0,0],[0,-.246,0],.008,ink,4)
  toy(won,0,-.411,0,j,.128)
  C(won,0,-.574,0,.033,.051,.082,brass,7)
  M(won,(t,d,f)=>{
   const list=f.game?.crane?.prizes||[],index=list.indexOf(['Puffer','Crab','Sailor cat','Cuttlefish'][j])
   won.visible=index!==-1
   if(won.visible){
    won.position.x=(index-j)*.407;won.rotation.z=f.reduce?0:.113*sin(t*2.04+j*.58)
   }
  })
 }
 // Long hand-painted clock dial. Minute hand follows the city, never a
 // person's promise. No numerical countdown competes with the shift ledger.
 const dial=G(wash,2.965,1.882,.236)
 C(dial,0,0,-.089,.213,.233,.136,iron,12).rotation.x=half
 C(dial,0,0,0,.372,.37,.099,jade,18).rotation.x=half
 C(dial,0,0,.052,.335,.335,.045,rice,18).rotation.x=half
 for(let j=0;j<12;j++){
  const t=2*pi*j/12
  B(dial,.284*sin(t),.284*cos(t),.077,.019,j%3?.041:.083,.021,coal).rotation.z=-t
 }
 for(let j of [0,1]){
  const hand=G(dial,0,0,.106+j*.03)
  B(hand,0,j?.081:.113,0,j?.033:.018,j?.197:.282,.013,j?wine:ink)
  M(hand,(t,d,f)=>hand.rotation.z=-(f.minute??0)*2*pi/(j?720:60))
 }

 // Half court under the north viaduct. Broad riveted webs, lamps and mesh,
 // open water visible past the backboard and along the stairs.
 const court=G(lane,-27.6,0,-28.5,half)
 for(let i of [-1,1]){
  B(court,i*6.013,3.2,-.445,1.421,6.4,1.281,iron)
  B(court,i*6.013,5.919,1.965,1.445,.634,7.063,blue)
  B(court,i*6.013,5.527,.524,1.442,.34,2.967,iron)
  for(let k=0;k<3;k++)B(court,i*6.013,.32+.23*k,-.439,1.426,.115,1.303,k===1?ink:brass)
 }
 B(court,16,6.835,2.813,43,.5,9.039,blue)
 for(let x of [16.4,29.6,36.74]){
  B(court,x,2.36,3.727,1.336,7.97,1.692,iron)
  B(court,x,5.889,2.83,1.46,.641,7.647,blue)
  B(court,x,-1.24,3.727,1.896,.753,2.118,ink)
 }
 for(let j=0;j<6;j++){
  const z=-1.063+j*1.568
  B(court,16,6.334,z,43,.569,.227,ink)
  B(court,16,6.036,z,43,.129,.433,iron)
  if(j%2===1)for(let i of [-1,1]){
   B(court,i*2.529,5.859,z,1.851,.172,.316,blue)
   B(court,i*2.529,5.744,z,1.711,.063,.255,cream)
   glow(court,i*2.529,5.664,z,2.1)
  }
 }
 for(let j of [-1,1])for(let i=0;i<20;i++){
  const x=-4+i*2,z=2.813+4.465*j
  B(court,x,7.474,z,.086,.79,.091,ink)
  B(court,x+1,7.792,z,2,.109,.126,brass)
  B(court,x+1,7.343,z,2,.079,.084,ink)
 }
 // Both ends of this former approach viaduct now stop behind a concrete
 // parapet. The far end has its own caisson beyond the last deck seam.
 for(let x of [-5.34,37.34]){
  B(court,x,7.233,2.813,.316,1.04,9.039,iron)
  B(court,x,7.795,2.813,.338,.094,9.068,brass)
  for(let j of [-1,1]){
   B(court,x,7.86,2.813+4.26*j,.179,.316,.181,ink)
   E(court,x,8.047,2.813+4.26*j,.078,.086,.078,coral,7)
  }
 }
 for(let j of [-1,1]){
  const z=2.813+4.465*j
  B(court,36,7.474,z,.086,.79,.091,ink)
  for(let x of [-4.68,36.68])for(let y of [7.343,7.792])B(court,x,y,z,1.394,.084,.106,y>7.6?brass:ink)
 }
 S(court,0,2.562,-1.034,10.56,4.891,(c,w,h)=>{
  c.strokeStyle='#668074';c.lineWidth=2.8
  for(let i=-h;i<w+h;i+=29)for(let s of [-1,1]){
   c.beginPath();c.moveTo(i,0);c.lineTo(i+s*h,h);c.stroke()
  }
 },1152,528)
 for(let j=0;j<7;j++)B(court,(j-3)*1.73,2.5,-1,.048,5,.056,blue)
 B(court,0,4.954,-1,10.487,.083,.091,teak)
 B(court,0,1.46,-.807,.218,2.92,.275,teak)
 B(court,0,.591,-.797,.49,1.182,.439,jade)
 for(let i of [-1,1]){
  R(court,[0,2.16,-.822],[i*.748,3.618,-.49],.046,iron)
  R(court,[0,2.344,-.822],[i*.453,2.736,-.49],.046,iron)
 }
 B(court,0,3.144,-.492,1.99,1.229,.103,blue)
 S(court,0,3.144,-.431,1.929,1.173,(c,w,h)=>{
  rect(c,0,0,w,h,'#e9d1a4');rect(c,9,9,w-18,h-18,wine)
  rect(c,21,21,w-42,h-42,'#e9d1a4')
  rect(c,158,126,196,139,wine);rect(c,169,137,174,117,rice)
  text(c,'NORTH BR',256,69,48,wine,180)
  scratches(c,w,h,6500)
 },512,312)
 B(court,0,2.727,-.312,.166,.077,.212,coral)
 O(court,0,2.75,0,.229,.021,coral,24).rotation.x=half
 const net=G(court,0,2.75,0)
 M(net,(t,d,f)=>{
  const h=(f.court?.elapsed??0)-1.2
  const pull=f.court?.hit&&!f.reduce&&h>0&&h<.315?sin(h*pi/.315):0
  net.scale.y=1+.208*pull
  net.rotation.z=(f.court?.arc-.5||0)*pull
 })
 repeat(10,j=>{
  const a=j*.2*pi
  for(let i of [-1,1])R(net,[.223*sin(a),0,.223*cos(a)],[.135*sin(a+i*1.256),-.384,.135*cos(a+i*1.256)],.009,rice,4)
 })
 O(net,0,-.384,0,.134,.012,rice,10).rotation.x=half
 // Water-side bench and the back of a defunct theatre's painted billboard.
 B(lane,-23.08,.491,-36.163,2.698,.105,.57,teak)
 B(lane,-23.08,.823,-36.406,2.698,.358,.061,teak)
 for(let s of [-1,1]){
  const x=-23.08+s*1.086
  B(lane,x,.239,-36.163,.091,.478,.482,blue)
  B(lane,x,.641,-36.444,.086,.672,.065,blue)
  R(lane,[x,.242,-36.341],[x,.717,-36.443],.023,iron)
  for(const h of [.704,.942])C(lane,x,h,-36.373,.017,.017,.014,brass,8).rotation.x=half
 }
 const banner=G(lane,-23.069,0,-23.207,pi)
 S(banner,0,2.506,.028,4.621,4.929,(c,w,h)=>{
  rect(c,0,0,w,h,'#3b7372');disc(c,249,261,202,'#df9a59')
  for(let i=0;i<21;i++)rect(c,i*26,h*.7-r()*146,25,h*.7,'#243e4b')
  for(let i=0;i<336;i++)rect(c,r()*w,332+r()*174,4,8,r()>.64?brass:blue)
  rect(c,0,451,w,124,'#2a5c68')
  for(let i=0;i<220;i++)rect(c,r()*w,459+r()*128,13+r()*41,3,r()>.65?turq:'#4d8390')
  text(c,'潮',249,225,188,coal,228)
  scratches(c,w,h,22221)
 },516,553)
 // Once, briefly, at 02:17 the moon in the closed theatre lights up.
 const film=G(banner,0,2.506,.045);film.name="lantern-projector"
 S(film,0,0,0,4.621,4.929,(c,w,h)=>{
  disc(c,249,261,192,cream)
  text(c,'潮',249,225,188,wine,228)
 },516,553)
 M(film,(t,d,f)=>film.visible=!f.reduce&&Math.floor(f.minute)===137&&f.cityDay%3===1)
 const ball=G(hand),shade=G(hand)
 ball.name='lantern-basketball';net.name='lantern-net';shade.name='lantern-shadow'
 E(ball,0,0,0,.118,.118,.118,'#ea8034',12)
 for(let i=0;i<3;i++){
  const seam=O(ball,0,0,0,.118,.0045,ink,16)
  if(i===1)seam.rotation.x=half
  if(i===2)seam.rotation.y=half
 }
 for(let i of [-1,1])O(ball,.075*i,0,0,.092,.0041,ink,14).rotation.y=half
 E(shade,0,0,0,.131,.002,.135,coal,6)
 // The charge controls left/right error. A miss strikes the near side of
 // the rim. It kicks out, while a clean shot pulls the hanging mesh down.
 // Both trajectories have one floor impact before bouncing back to hand.
 M(ball,(t,d,f)=>{
  const shot=f.court,clock=shot?.elapsed??-1
  let x=-27.152,y=.128,z=-28.978
  const v=f.courtView
  // At close range raise the ball with the look angle. A fixed low release
  // would put the ball below the screen at the first few steps from the rim.
  const reach=v?Math.hypot(v.x+27.6,v.z+28.5):4.42
  const release=v?Math.max(1.546,1.64+.845*Math.tan((v.pitch||0)-.297)):1.546
  const bend=v?Math.max(1.95,Math.min(7.058,reach*1.12)):7.058
  const start=v?v.x+.845*sin(v.yaw)+.25*cos(v.yaw):-24.025
  const startZ=v?v.z-.845*cos(v.yaw)+.25*sin(v.yaw):-28.75
  if(f.courtReady){x=start;y=release;z=startZ}
  if(clock>=0&&clock<=2.5){
   const offset=shot.arc-.5,hit=shot.hit
   const delta=hit?offset:Math.sign(offset)*(.17+Math.abs(offset)*.148)
   // Error is lateral in the player's view even from the wing. Keep a
   // clean shot vertical through the net before it rebounds to the hand.
   const sideX=v?cos(v.yaw):0,sideZ=v?sin(v.yaw):-1
   const targetX=-27.6+delta*sideX,targetZ=-28.5+delta*sideZ,hoop=hit?2.75:2.88
   if(clock<=1.2){
    const q=clock/1.2
    x=start+(targetX-start)*q;z=startZ+(targetZ-startZ)*q
    y=release+(hoop-release)*q+bend*q*(1-q)
   }else{
    const h=clock-1.2,down=hit?.411:.779
    const q=Math.min(1,h/down)
    y=hoop+(.13-hoop)*q+4.9*down*down*q*(1-q)
    const back=Math.max(0,(h-down)/(1.3-down))
    if(back)y=.13+(release-.13)*back+4.9*(1.3-down)**2*back*(1-back)
    const retreat=hit?Math.max(0,(h-.164)/1.136):h/1.3
    const deflect=hit?0:sin(pi*h/1.3)*delta*.91
    x=Math.max(-27.89,targetX+(start-targetX)*retreat+sideX*deflect)
    z=targetZ+(startZ-targetZ)*retreat+sideZ*deflect
   }
   ball.rotation.z=clock*8.3
  }
  ball.position.set(x,y,z)
 })
 M(shade,()=>{
  const {x,y,z}=ball.position
  shade.position.set(x,.017,z)
  shade.scale.setScalar(1+Math.min(1,y*.23))
 })
}
