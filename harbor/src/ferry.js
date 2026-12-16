// A launch with two landing gates. Use the same frame as the deck boards,
// including the hull's rotation, for feet, camera and pier connections.
const ferryPlaces=[
 ['selvedge','The last dye rack',110,14,Math.PI,1.35,1.9]
]
function ferryHome(b={}){return !b.moving&&!b.side}
function ferryAway(b={}){return !b.moving&&b.side>0}
function ferryPosition(b={}){return haven3.position(b)}
function ferryDeck(dx,dz){
 const x=Math.abs(dx),z=Math.abs(dz)
 if(x>2.97||z>1.48||x+.52*z>3.28||(x>2.67&&z>.59))return false
 if(dx>1.71&&dz>.83||dx< -1.71&&dz< -.83)return false // wheel and life rings
 return x>=2.15||z<=1.025 // long wooden seats and their stanchions
}
function ferryOn(view,b={}){
 if(b.call)return false
 const p=haven3.local(view.x,view.z,b)
 return ferryDeck(p.x,p.z)
}
function ferryFree(x,z,b={}){
 if(ferryOn({x,z},b))return true
 if(b.moving&&!b.call)return false
 const side=b.side||0
 if(!b.moving){
  const p=haven3.ports[side],k=(x-p.x)*(side?1:-1)
  if(k>=2.26&&k<=3.61&&Math.abs(z-p.z)<=.424)return true
 }
 if(x>50){
  const local=typeof tide33Free==='function'?tide33Free(x,z,b):null
  if(local!=null)return local
  const bank=typeof grove33Free==='function'?grove33Free(x,z,b):null
  if(bank!=null)return bank
 }
 // End of the outer mole. Keep away from the lighthouse foot and gantry.
 if(x>=59.59&&x<62.31&&Math.abs(z-52)<.82)return true
 if(x>62.28&&x<71.47&&z>48.32&&z<56.68){
  if(Math.hypot(x-69.47,z-54.72)<1.71)return false
  if(x>63.1&&x<66.88&&z<49.48)return false
  return true
 }
 if(x>=100.26&&z>=42)return typeof gardens31Free==='function'&&gardens31Free(x,z,b)
 const pool=x>=52.56&&x<=79&&z>=-73&&z<=-48
 return (pool||x>=100.26)&&typeof upper3Free==='function'&&upper3Free(x,z,b)
}
function ferrySail(view,b,skip=false){
 if(!ferryOn(view,b)||b.moving&&!skip)return false
 if(!b.moving&&!haven3.launch(b,haven3.pilot(ferryPosition(b),haven3.ports[b.side?0:1])))return false
 if(skip&&!b.manual)ferryTick(240,view,b)
 return true
}
function ferryTick(dt,view,b){return haven3.tick(dt,view,b)}
function paintFerry(H,gl){
 const {root,group:G,box:B,ball:E,cyl:C,torus:O,face:F,rod:R,sign:S,move:M,line:L}=H
 const half=Math.PI*.5,pi=Math.PI,sin=Math.sin,cos=Math.cos
 const tar='#142635',ink='#1c3541',blue='#295565',jade='#367c78',mint='#74b398',glass='#8cbaad',white='#d7d7bd',ivory='#e6dfc6',lit='#f1e8be',lamp='#e7b66b',fire='#e16439',rust='#9a4331',tan='#b07952',oak='#7d5142',wine='#573a40',dust='#55525c',chalk='#b8a98f'
 const two=[-1,1]
 let seed=131
 function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function row(n,fn){for(let i=0;i<n;i++)fn(i)}
 const pick=a=>a[Math.floor(rnd()*a.length)]
 function scuff(g,w,h,n){
  g.save()
  row(n,()=>{g.globalAlpha=.32*rnd();g.fillStyle=pick([ivory,tar,ink]);g.fillRect(rnd()*w,rnd()*h,1+21*rnd()**2,.5+rnd()*2)})
  g.restore()
 }
 function title(p,x,y,z,ry,w,h,text,fg,bg,tilt=0){
  const m=S(p,x,y,z,w,h,(g,a,b)=>{
   if(typeof saltShop22==='function')return saltShop22(g,a,b,text,fg,bg)
   g.fillStyle=bg;g.fillRect(0,0,a,b)
   g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle'
   g.font='bold '+Math.round(b*.66)+'px Pier, ShoreSerif,"Noto Serif CJK TC", serif'
   g.fillText(text,a*.5,b*.52,a*.9);scuff(g,a,b,a*b*.042)
  },640,Math.max(80,Math.round(640*h/w)))
  m.rotation.order='YXZ';m.rotation.y=ry;m.rotation.z=tilt
 }
 function floor(p,x,z,w,d,wood){
  const m=S(p,x,.007,z,w,d,(g,a,b)=>{
   g.fillStyle=tar;g.fillRect(0,0,a,b)
   const count=wood?18:14,h=b/count
   row(count,j=>{
    const n=wood?1:13
    row(n,i=>{
     const start=i*a/n
     g.fillStyle=wood?pick([tan,'#84564a','#976547','#94614c','#af7854']):pick(['#70655b','#5a5a58','#73645b','#5c5654'])
     g.fillRect(start,h*j,a/n-1,h-1.5)
     if(wood){
      for(const x of [29,290,477,738]){
       g.fillStyle='#27192888'
       for(const y of [.2,.8])g.fillRect(x,h*(j+y),3,3)
      }
      g.fillRect(122+rnd()*540,j*h,2,h)
     }
    })
   })
   if(wood){
    g.fillStyle='#f3d2998e'
    for(const x of [53,a-59])g.fillRect(x,b*.3,6,b*.4)
   }
   const shade=g.createRadialGradient(a*.52,b*.44,0,a*.52,b*.44,b*.64)
   shade.addColorStop(0,'#efb96c21');shade.addColorStop(1,'#180f22aa')
   g.fillStyle=shade;g.fillRect(0,0,a,b);scuff(g,a,b,18000)
  },768,wood?512:768)
  m.rotation.x=-half
 }
 function bulb(p,x,y,z){
  C(p,x,y+.117,z,.066,.226,.146,tar,8);C(p,x,y+.044,z,.225,.222,.018,lamp,8)
  E(p,x,y-.025,z,.075,.111,.075,lit,6)
  if(!gl)return
  const m=S(p,x,y,z,1.51,1.51,(g,w,h)=>{
   const a=g.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2)
   a.addColorStop(0,'#efdfc08d');a.addColorStop(.28,'#ecbd7c2d');a.addColorStop(1,'#ff994400')
   g.fillStyle=a;g.fillRect(0,0,w,h)
  },64,64)
  Object.assign(m.material,{alphaTest:0,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})
  M(m,()=>{m.rotation.y=half})
 }
 function rail(p,x,z,u,v,n){
  for(const y of [.45,1.02])R(p,[x,y,z],[u,y,v],y>.6?.037:.023,y>.6?white:jade,5)
  row(n+1,i=>B(p,x+(u-x)*i/n,.51,z+(v-z)*i/n,.055,1.02,.055,jade))
 }
 function gate(p,x,z,open){
  for(const i of two){
   const post=G(p,x,0,z+.915*i)
   B(post,0,.546,0,.087,1.102,.094,jade)
   B(post,0,.091,0,.164,.182,.175,tar)
   B(post,0,1.106,0,.117,.052,.123,chalk)
   for(const h of [.33,.92])B(post,0,h,-.022*i,.115,.157,.098,ink)
  }
  const m=G(p,x,0,z)
  for(const y of [.33,.92]){
   B(m,0,y,0,.071,.102,1.87,lamp)
   row(5,i=>B(m,0,y,i*.37-.74,.075,.105,.17,ink))
  }
  for(const i of two)B(m,0,.62,i*.76,.04,.62,.047,ink)
  M(m,(t,d,f)=>m.visible=!open(f.boat))
 }
 function bench(p,x,z,w,side){
  for(const j of two){
   B(p,x+j*w*.38,.232,z,.084,.466,.49,tar)
   B(p,x+j*w*.38,.61,z+side*.231,.084,.95,.065,jade)
  }
  row(4,i=>B(p,x,.477,z+side*(i-1.5)*.135,w,.071,.121,i%2?tan:oak))
  row(3,i=>B(p,x,.718+.136*i,z+side*.194,w,.126,.041,i===1?tan:oak))
 }
 // The double-ended launch has real open windows, with rolled canvas blinds.
 const launch=G(root,27.4,0,1.8)
 launch.scale.set(.78,1,.73)
 M(launch,(t,d,f)=>{
  const p=ferryPosition(f.boat)
  launch.position.set(p.x,0,p.z)
  launch.rotation.order="YXZ"
  launch.rotation.y=-haven3.angle(f.boat)
  launch.rotation.x=f.reduce?0:.005*sin(1.46*t)
 })
 const section=[[-3.3,-1],[-2.77,-2.1],[2.77,-2.1],[3.3,-1],[3.3,1],[2.77,2.1],[-2.77,2.1],[-3.3,1]]
 F(launch,section.map(([x,z])=>[x,0,z]),oak)
 const bands=[[0,1,ivory],[-.09,1.004,tar],[-.23,1.003,jade],[-.77,.97,white],[-.88,.957,ink],[-1.25,.903,rust],[-1.85,.78]]
 section.forEach(([x,z],i)=>{
  const [u,v]=section[(i+1)%8]
  row(bands.length-1,j=>{
   const [y,k,c]=bands[j],[Y,h]=bands[j+1]
   F(launch,[[x*k,y,z*k],[u*k,y,v*k],[u*h,Y,v*h],[x*h,Y,z*h]],c)
  })
  if(i%2===0)rail(launch,x,z,u,v,1)
 })
 floor(launch,0,0,5.55,4.13,true)
 for(const i of two){
  // Each landing and each boat end has its own striped safety barrier.
  const present=i<0?ferryHome:ferryAway
  gate(launch,i*3.225,0,present)

  for(const k of two){
   C(launch,i*3.21,.55,k*.944,.041,.06,1.11,ivory,7)
   B(launch,i*3.11,.014,k*.798,.3,.018,.073,lamp)
   B(launch,i*1.86,1.24,k*1.952,.092,2.5,.109,ivory)
   R(launch,[i*1.87,1.98,k*1.952],[i*1.375,2.475,k*1.952],.047,ivory,5)
   R(launch,[i*1.87,1.99,k*1.952],[i*1.87,2.47,k*1.436],.046,ivory,5)
  }
  bench(launch,0,i*1.647,3.5,i)
  B(launch,0,.42,i*2,5.53,.84,.132,jade)
  B(launch,0,.836,i*2,5.59,.092,.156,ivory)
  B(launch,0,.11,i*1.914,5.52,.107,.083,ink)
  B(launch,0,2.31,i*1.99,5.63,.368,.17,blue)
  title(launch,0,2.331,i*2.085,i===1?0:pi,3.57,.311,'H A R B O U R    0 8',ivory,blue)
  for(const x of [-2.73,-.62,.62,2.73]){
   B(launch,x,1.28,i*1.995,.067,2.55,.09,ivory)
  }
  for(let j=0;j<5;j++){
   const x=[-2.31,-1.24,0,1.24,2.31][j],w=j===0||j===4?.82:1.162
   const y=j===1&&i>0?1.69:j%2?2.03:2.09
   B(launch,x,(2.18+y)/2,1.924*i,w,2.18-y,.032,j%2?chalk:white)
   R(launch,[x-w*.5,y,1.92*i],[x+w*.5,y,1.92*i],.061,chalk,7)
   for(const k of two)B(launch,x+k*w*.36,y+.04,1.854*i,.046,.15,.026,oak)
  }
  for(const x of [-1.89,0,1.89]){
   O(launch,x,-.342,i*2.14,.251,.078,tar,12)
   L(launch,[[x-.105,-.124,i*2.19],[x,.467,i*2.103],[x+.105,-.124,i*2.19]],chalk)
  }
  // Cork rings and rolled blinds.
  const ring=G(launch,2.32*i,1.26,i*1.92)
  O(ring,0,0,0,.288,.081,fire,16)
  B(ring,0,-.363,0,.172,.167,.108,ink)
  R(ring,[-i*.47,-.02,i*.03],[0,.297,0],.022,white,5)
  for(const k of two){B(ring,k*.287,0,0,.168,.113,.16,ivory);B(ring,0,k*.287,0,.113,.168,.16,ivory)}
  R(launch,[1.59*i,2.54,0],[1.59*i,2.39,0],.023,ink)
  bulb(launch,i*1.59,2.19,0)
  B(launch,2.764*i,2.302,0,.116,.325,4.04,jade)
  title(launch,2.826*i,2.302,0,half*i,1.744,.319,i<0?'S T E R N':'B O W',lit,blue)
  B(launch,2.752*i,2.095,0,.123,.084,4.112,white)
  const roof=B(launch,0,2.59,i*1.061,5.87,.107,2.174,blue)
  roof.rotation.x=i*.096
  for(const x of [-2.72,-1.86,-.62,.62,1.86,2.72]){
   R(launch,[x,2.396,2.09*i],[x,2.604,0],.062,jade,5)
  }
 }
 B(launch,0,2.697,0,5.9,.124,.125,ivory)
 C(launch,-.93,2.994,0,.212,.24,.633,blue,10)
 C(launch,-.93,3.046,0,.234,.235,.148,fire,10)
 C(launch,-.93,3.329,0,.26,.26,.074,tar,10)
 C(launch,.98,3.072,0,.031,.066,1.3,white,6)
 const pennant=G(launch,.98,3.696,0)
 F(pennant,[[0,0,0],[-.883,-.059,.015],[-.766,-.187,.044],[-.883,-.26,.019],[0,-.297,0]],lamp)
 M(pennant,(t,d,f)=>pennant.rotation.y=(f.boat?.side===1?pi:0)+.34*sin(t*3))
 // A pair of hand grips and a mislaid paperback on the right seat.
 for(const i of two){
  const grip=G(launch,i*.41,2.49,i*.86)
  R(grip,[0,0,0],[0,-.34,0],.025,oak)
  O(grip,0,-.427,0,.089,.018,ivory,9).rotation.y=half
  M(grip,(t,d,f)=>grip.rotation.x=.096*sin(t*2.43+i))
 }
 const book=G(launch,.67,.527,1.56,.21)
 B(book,0,0,0,.292,.035,.199,ivory)
 B(book,0,.021,0,.301,.009,.21,fire);B(book,0,.027,0,.245,.003,.058,lamp)
 for(const side of two){
  const water=G(launch)
  row(68,i=>{
   const z=i%2?-1:1,u=rnd()
   const x=(1.1-u*8.1)*side
   const r=z*(1.77+u+rnd()*(.56+u*1.52))
   F(water,[[x,-1.307,r],[x+side*(.14+rnd()*.86),-1.311,r-z*.13],[x+.08,-1.307,r-z*.113]],pick([mint,glass,white,jade]))
  })
  M(water,(t,d,f)=>{
   const b=f.boat
   water.visible=!!b?.moving&&Math.abs(b.speed)>.19&&Math.sign(b.speed)===side
   if(water.visible){water.position.x=-side*(t%1);water.scale.z=1+.032*sin(4*t)}
  })
 }
 paintShores()
 function paintShores(){
  for(let i=0;i<haven3.ports.length;i++){
   const {x,z}=haven3.ports[i],k=i?1:-1
   const gang=G(root,x+k*3,0,z)
   B(gang,0,-.04,0,i&&i!==3?1.227:.91,.081,1.45,oak)
   for(const edge of two){
    B(gang,0,.013,.701*edge,i&&i!==3?1.216:.92,.062,.065,lamp)
    rail(gang,-.437,.683*edge,.437,.683*edge,1)
   }
   M(gang,(t,dt,f)=>gang.visible=!f.boat?.moving&&(f.boat?.side||0)===i)
   if(i){
    const hinge=x+(i===3?3.38:3.57)
    gate(root,hinge,z,b=>!b?.moving&&b?.side===i)
    for(const s of two)C(root,hinge,-.958,z+s*.915,.085,.123,1.932,tar,7)
   }
  }
 }
 // Two mouths of the former canal. The north passage is still inhabited.
 // Its deck spans the *real* towpath. Nothing extends lower than the mast
 // above an opening, including the diagonal steelwork and night lights.
 function masonry(p,x,y,z,w,h,d,tone){
  B(p,x,y-h/2,z,w,h,d,tone)
  B(p,x,y+.014,z,w+.03,.088,d+.03,'#758186')
  for(const k of two){
   const zz=z+k*(d*.5+.008)
   B(p,x,y-h*.81,zz,w,.073,.026,'#394f57')
   row(Math.ceil(w*1.5),j=>{
    const dx=(j/Math.ceil(w*1.5)-.5)*w+.12
    B(p,x+dx,y-.42,zz,.013,.812,.024,ink)
   })
  }
 }
 function tideLine(p,x,y,z){
  B(p,x,y,z-.028,.228,1.348,.048,tar)
  B(p,x,y,z,.206,1.324,.012,ivory)
  row(13,i=>B(p,x-.035+(i%4===0?.021:0),y-.594+i*.099,z+.009,i%4===0?.175:.106,.038,.012,i%8<4?wine:blue))
 }
 function kitchen(p,side,back){
  // A cupboard with a drained rack, nesting bowls and stop taps at eye
  // height. Everything touches the sill or hangs from the overhead rod.
  // Recess the sill and blind within the pier's collision footprint so
  // a corner of the cabin can swing past at the tightest helm angle.
  const q=G(p,0,0,side*.366,side===1?0:pi)
  B(q,0,1.654,.028,5.97,1.868,.061,tar)
  for(let i=0;i<4;i++){
   const x=i*1.42-2.13
   B(q,x,1.625,.069,1.379,1.718,.029,back?i===0?tan:blue:i===2?'#c89960':'#6e7772')
   B(q,x,2.255,.098,1.441,.062,.061,glass)
   B(q,x-.7,1.64,.123,.099,1.813,.11,white)
   B(q,x+.02,1.615,.111,.049,1.849,.061,ink)
   if(i===1||back&&i===3){
    B(q,x,1.64,.139,1.309,1.8,.066,blue)
    row(11,j=>B(q,x,1.08+j*.12,.19,1.222,.074,.038,'#42666a'))
   }
  }
  B(q,0,.721,.211,5.94,.147,.584,white)
  B(q,0,.652,.482,5.95,.067,.06,teal3)
  for(const x of [-2.186,-.52,1.45,2.445])R(q,[x,.273,.017],[x,.662,.433],.035,ink)
  if(!back){
   B(q,.428,.871,.324,1.253,.162,.413,glass)
   R(q,[.884,.951,.188],[.884,1.386,.188],.026,white)
   R(q,[.884,1.386,.188],[.586,1.386,.353],.03,white)
   for(let j=0;j<4;j++)C(q,.192,1.011+j*.068,.377,.133,.067,.138,j%2?lit:white,10)
   B(q,-1.966,.856,.312,1.016,.121,.341,oak)
   row(7,i=>{
    const x=-2.31+i*.116
    C(q,x,1.135,.311,.231,.207,.041,i===2?lamp:i%2?white:ivory,12).rotation.z=half-.13
   })
   C(q,1.927,.976,.286,.187,.183,.364,lamp)
   R(q,[1.939,1.145,.31],[2.131,1.467,.26],.027,oak)
   R(q,[1.913,1.115,.393],[1.779,1.498,.285],.032,tan)
   R(q,[1.933,2.554,.403],[1.933,2.047,.403],.017,tar)
   bulb(q,1.933,1.862,.403)
  }else{
   for(const i of two){
    C(q,i*1.936,.928,.289,.172,.136,.281,i>0?wine:tan)
    row(6,j=>{
     const x=i*1.936,z=.297,a=j*pi/3
     F(q,[[x,.974,z],[x+.347*sin(a),1.224+.21*rnd(),z+.113*cos(a)],[x+.123*sin(a+.96),1.23,z+.121*cos(a+.98)]],j%2?jade:'#526c55')
    })
   }
  }
  B(q,0,2.581,.389,6.085,.106,.857,jade).rotation.x=.098
  for(const i of two){
   R(q,[i*2.658,2.944,.002],[i*2.658,2.55,.777],.022,tar)
   R(q,[i*2.809,2.436,.477],[i*2.809,3.546,.477],.027,ink)
  }
  R(q,[-2.811,3.546,.477],[2.811,3.546,.477],.027,white)
  if(back){
   row(5,i=>{
    const u=.887*i-2.229
    const cloth=G(q,u,3.524,.489)
    B(cloth,0,-.347,.007,.619,.694,.034,[white,teal3,ivory,wine,tan][i])
    B(cloth,0,-.618,.016,.618,.038,.031,i%2?ink:white)
    for(const j of two)B(cloth,.21*j,.009,.014,.034,.12,.045,tan)
    M(cloth,(t,dt,f)=>cloth.rotation.x=f.reduce?0:-.1-.096*sin(2*t+i*.86))
   })
  }
 }
 const teal3='#366a70'
 const feeder=G(root,35.8,0,-1.9)
 for(const [index,q] of haven3.solids.slice(0,3).entries()){
  const p=G(root,q.x,0,q.z)
  masonry(p,0,-.063,0,q.w,1.99,q.d,'#3e535f')
  for(const i of two){
   B(p,i*3.078,2.401,0,.229,4.913,q.d+.052,index===2?'#485c66':jade)
   B(p,i*3.102,2.735,0,.27,.14,q.d+.094,ivory)
   R(p,[i*3.213,3.196,-.849],[i*3.213,3.196,.849],.064,tar)
   for(const z of [-.81,.81]){
    C(p,i*3.226,-.258,z,.093,.124,3.03,tar,8)
    C(p,i*3.226,.976,z,.101,.107,.124,lamp,8)
    O(p,i*3.3,.038,z,.323,.074,ink,12).rotation.y=half
   }
  }
  for(const k of two){
   // Pier bolts and copper downpipes break the silhouette even from a
   // side window on the launch. The white rings identify the home berth.
   const end=G(p,k*3.202,0,0,k*half)
   R(end,[.523,-1.38,.045],[.523,4.622,.045],.058,index?oak:rust,7)
   for(const y of [-.27,.887,2.321,3.815]){
    B(end,.523,y,.055,.163,.069,.157,tar)
    B(end,.523,y,.135,.101,.037,.024,index===2?white:lamp)
   }
   B(end,0,1.975,.037,.764,.851,.122,ink)
   for(const x of [-.312,.312])for(const y of [1.623,2.307])
    C(end,x,y,.103,.038,.039,.037,tan,7).rotation.x=half
   if(index===1){
    // The two openings are separated by a split in the concrete pier.
    for(const s of two){
     R(end,[s*.095,2.211,.114],[s*.293,2.013,.114],.025,ivory,5)
     R(end,[s*.293,2.013,.114],[s*.095,1.818,.114],.025,ivory,5)
    }
   }else title(end,0,1.966,.100,0,.604,.421,index?'02':'01',ivory,index?blue:jade)
  }
  if(index!==2){
   const inside=index===0?1:-1
   B(p,0,2.374,-.39*inside,6.08,4.785,q.d-.78,index?teal3:'#3e606e')
   B(p,0,4.147,.677*inside,6.071,1.234,.943,index?teal3:'#3e606e')
   B(p,0,.298,.667*inside,6.046,.628,.934,ink)
   kitchen(p,inside,index!==0)
   for(const a of two){
    B(p,0,3.939,a*1.142,6.09,.184,.12,blue)
    B(p,0,4.47,a*1.133,6.13,.089,.173,tar)
   }
   const side=index===0?-1:1
   for(let j=0;j<6;j++){
    const x=-2.7+j*1.03
    B(p,x,2.08,side*1.204,.76,1.31,.143,j===2?'#af845b':blue)
    B(p,x,2.266,side*1.288,.778,.064,.077,tar)
    B(p,x,2.103,side*1.286,.064,1.326,.079,tar)
   }
   B(p,-2.874,1.618,side*1.233,.144,6.228,.138,rust)
   for(const y of [.131,2.976,4.125])B(p,-2.874,y,side*1.17,.173,.085,.297,ink)
   if(index===1)tideLine(p,-2.617,.662,1.186)
  }else{
   // Four braces are socketed in the stone base under the outer span.
   for(const s of two){
    B(p,.026,2.387,s*.963,.534,4.823,.396,'#507879')
    for(const side of two)R(p,[side*2.94,.191,s*.941],[.052,4.713,s*.941],.101,teal3)
   }
  }
 }
 // Lattice bridge, with an enclosed passage only above the kitchen side.
 B(feeder,0,4.876,-.151,6.78,.469,25.22,blue)
 for(const k of two){
  B(feeder,k*3.37,4.905,-.151,.137,.217,25.266,rust)
  B(feeder,k*3.36,5.123,-.151,.172,.081,25.286,white)
  for(const n of [-1,1]){
   const at=n===1?5.127:-6.08
   R(feeder,[k*3.31,5.69,at-4.77],[k*3.31,5.69,at+4.77],.061,white)
   row(9,j=>{
    const z=at-4.76+1.19*j
    B(feeder,k*3.312,5.41,z,.068,.628,.067,j%4?jade:rust)
    if(j<8)R(feeder,[k*3.311,5.145,z],[k*3.311,5.66,z+1.17],.031,jade,4)
   })
   const x=k*3.489
   B(feeder,k*3.41,4.934,at,.153,.547,.875,ink)
   title(feeder,x,4.937,at,k*half,.697,.426,n>0?'02':'01',ivory,n>0?blue:jade)
   const z=at+3.95
   R(feeder,[k*3.315,5.2,z],[k*3.315,6.543,z],.041,tar)
   bulb(feeder,k*3.315,6.388,z)
  }
 }
 const left=G(feeder,0,5.106,-6.1)
 B(left,-.46,1.634,.023,4.11,3.31,11.75,'#677579')
 B(left,-.46,3.356,.023,4.595,.171,11.98,teal3)
 for(const k of two){
  const x=k*2.087-.46
  for(let j=0;j<8;j++){
   const z=1.367*j-4.767
   B(left,x,1.56,z,.146,1.804,1.181,ink)
   B(left,x+k*.075,1.56,z,.071,1.703,1.046,j===1||j===6?lamp:j%3?blue:'#54747c')
   B(left,x+k*.117,1.74,z,.056,.042,1.065,jade)
   B(left,x+k*.128,1.545,z,.036,1.676,.04,jade)
   if(j%3===0)B(left,x+k*.137,2.568,z,.558,.062,1.282,rust).rotation.z=k*-.21
  }
 }
 C(left,.762,4.06,4.199,.463,.521,1.326,rust,10)
 C(left,.762,4.53,4.199,.488,.536,.21,ivory,10)
 // At sea level, the old log breakwaters bound the fairway. Mooring chain,
 // striped drums and stone are visible wherever the propeller must stop.
 function boom(x,z,X,Z,count){
  for(let i=0;i<=count;i++){
   const k=i/count,u=x+(X-x)*k,v=z+(Z-z)*k
   if(x===X||i&&i<count){
    C(root,u,-1.127,v,.218,.254,1.186,i%4?teal3:rust,8)
    C(root,u,-.697,v,.247,.248,.112,ivory,8)
    if(i%4===0){
     C(root,u,-.041,v,.029,.049,1.022,tar,6)
     E(root,u,.509,v,.072,.113,.072,lamp,6)
    }
   }
   if(i){
    const a=u-(X-x)/count,b=v-(Z-z)/count
    R(root,[u,-1.024,v],[a,-1.024,b],.057,ink)
    R(root,[u,-.705,v],[(a+u)*.5,-.991,(b+v)*.5],.021,tan,4)
    R(root,[a,-.705,b],[(a+u)*.5,-.991,(b+v)*.5],.021,tan,4)
   }
  }
 }
 // Outlying reaches are separated from working piers by a line of
 // linked floats. Leave every safety gate clear, including East Gardens.
 boom(24,-81,24,.261,16);boom(24,3.36,24,81,16)
 boom(100.22,-81,100.22,-52.6,6);boom(100.22,-49.41,100.22,8.52,12)
 boom(100.22,11.59,100.22,58.41,10);boom(100.22,61.59,100.22,81,4)
 boom(24,-81,100.22,-81,16);boom(24,81,100.22,81,16)
 for(const q of haven3.solids.filter(a=>a.kind==='rock')){
  const p=G(root,q.x,-1.51,q.z)
  C(p,0,.29,0,q.w*.31,q.d*.537,.864,ink,8)
  C(p,0,.793,0,.618,.868,.279,'#556976',8)
  for(const k of two)C(p,k*.942,.414,-.238,.455,.724,.281,tar,7)
  C(p,0,1.643,0,.098,.166,1.44,rust,8)
  C(p,0,2.26,0,.147,.139,.262,chalk,7)
  E(p,0,2.474,0,.089,.122,.089,lit,8)
 }
 // Mid-channel net loft. Its joists, floats and stakes stay inside the
 // model's solid rectangle. Low southern windows open to the long passage.
 const loftSite=haven3.solids.find(a=>a.kind==='house'&&a.x===61)
 const loft=G(root,loftSite.x,0,loftSite.z)
 B(loft,0,-.083,0,4.42,.195,11.94,oak)
 for(const k of two){
  B(loft,k*2.149,.061,0,.087,.095,11.834,white)
  B(loft,k*1.841,-.291,0,.223,.312,11.915,ink)
  B(loft,k*1.824,3.256,0,.151,.238,11.964,blue)
  for(let i=0;i<7;i++){
   const z=-5.58+1.86*i
   C(loft,1.837*k,-.94,z,.143,.183,1.971,ink,8)
   B(loft,1.837*k,1.625,z,.12,3.345,.123,jade)
   B(loft,1.837*k,.473,z,.126,.156,.129,ivory)
   if(i<6){
    R(loft,[1.82*k,.023,z],[1.833*k,-1.129,z+1.86],.081,tar,5)
    R(loft,[1.834*k,2.526,z],[1.832*k,3.246,z+.574],.054,teal3)
   }
   if(i%2===0){
    O(loft,2.087*k,-.45,z,.284,.084,tar,12).rotation.y=half
    R(loft,[2.09*k,-.234,z],[2.129*k,.095,z+.194],.028,tan,5)
   }
  }
  // Corrugated, clearly two-sided roof and a rolled edge.
  B(loft,1.068*k,3.615,0,2.31,.133,11.943,k>0?teal3:blue).rotation.z=-k*.381
  R(loft,[2.121*k,3.196,-5.956],[2.121*k,3.196,5.956],.079,rust)
  row(14,j=>R(loft,[0,4.132,-5.739+.871*j],[2.113*k,3.285,-5.739+.871*j],.038,teal3,5))
  for(const z of [-5.58,0,5.58])R(loft,[1.838*k,3.227,z],[.001,4.009,z],.094,oak)
 }
 R(loft,[0,4.079,-5.972],[0,4.079,5.972],.107,ink,7)
 // Covered bay in the middle. Narrow windows have solid shutters outside.
 B(loft,0,1.647,0,3.646,3.272,3.7,blue)
 for(const k of two){
  const side=G(loft,k*1.841,0,0,k*half)
  B(side,0,1.686,0,3.57,1.769,.094,tar)
  row(4,i=>{
   const x=-1.277+.85*i
   B(side,x,1.691,.056,.796,1.655,.053,i===1?'#ce9d6f':i%2?teal3:'#648281')
   B(side,x,2.101,.101,.803,.057,.048,ink)
   B(side,x-.404,1.662,.095,.072,1.875,.106,chalk)
  })
  B(side,0,.841,.151,3.719,.139,.324,white)
  B(side,0,2.721,.158,3.773,.072,.396,rust).rotation.x=.135
  const blind=G(side,-.357,2.579,.16)
  B(blind,0,-.396,0,.795,.801,.061,blue)
  row(5,j=>B(blind,0,-.124-j*.139,.05,.769,.076,.045,teal3))
  R(side,[-1.151,2.699,.159],[-.752,2.546,.159],.028,tar)
  for(const z of [-5.61,5.61]){
   if(k===1)R(loft,[-1.825,3.24,z],[1.825,3.24,z],.085,tar)
   R(loft,[.485*k,3.219,z],[.485*k,2.883,z],.024,tar)
   bulb(loft,.485*k,2.695,z)
  }
 }
 // A small eye-level hatch on the sorting side. It reads as part of
 // the building when seen through the windows at the helm.
 const hatch=G(loft,0,0,1.855)
 B(hatch,0,1.744,.024,2.832,1.193,.086,ink)
 for(const k of two){
  B(hatch,k*.685,1.746,.057,1.288,1.081,.064,k<0?'#bb8652':'#657f83')
  B(hatch,k*.682,2.028,.101,1.321,.049,.034,teal3)
 }
 B(hatch,0,1.154,.12,2.93,.083,.299,chalk)
 B(hatch,0,2.396,.124,2.982,.114,.32,oak)
 for(let i=0;i<6;i++)B(hatch,.683,1.329+.132*i,.14,1.33,.119,.112,i%2?teal3:blue)
 O(hatch,-1.109,1.4,.222,.219,.052,ivory,14)
 B(hatch,-1.107,1.644,.16,.058,.086,.193,tar)
 // Stretch a weighted diamond net between two beams. One hanging float
 // strip lifts in the breeze on the far side, but the top knots stay fixed.
 for(const k of two){
  const net=G(loft,k*1.319,2.814,-3.721)
  R(loft,[k*1.316,2.815,-5.575],[k*1.316,2.815,-1.83],.043,tan)
  for(const z of [-5.527,-1.872])R(loft,[k*1.316,2.815,z],[k*1.838,3.247,z],.031,ink)
  for(let j=0;j<16;j++){
   const a=-1.693+j*.225
   if(j%2)C(net,0,.012,a,.081,.067,.123,j%3?ivory:lamp,7)
   for(const s of two){
    const low=Math.max(0,(Math.abs(a+s*.986)-1.7)/.986)
    const t=1-low
    if(t>.05)R(net,[0,0,a],[0,-1.852*t,a+s*.986*t],.009,k===1?glass:tan,4)
   }
  }
  R(net,[0,-1.852,-1.693],[0,-1.852,1.693],.034,k===1?tan:ink,5)
  for(const s of two)R(net,[0,0,s*1.694],[0,-1.852,s*1.694],.016,white,4)
  M(net,(t,dt,f)=>net.rotation.z=f.reduce?0:.031*sin(t*.98+k)+.026*sin(t*1.68+k))
 }
 // Sorting table, bamboo traps, a dented pot and a folded sail.
 const sort=G(loft,0,0,4.741)
 B(sort,0,.856,0,2.82,.153,1.047,tan)
 for(const k of two)for(const s of two)B(sort,k*1.264,.437,s*.429,.104,.864,.103,ink)
 for(let j=0;j<4;j++){
  const trap=G(sort,j*.623-.979,.927,.023)
  C(trap,0,.224,0,.237,.261,.448,oak,9)
  for(const h of [.064,.356,.449])C(trap,0,h,0,.267,.269,.046,j%3?tan:jade,10)
  C(trap,0,.475,0,.205,.21,.014,ink,10)
  for(let i=0;i<8;i++)B(trap,.247*sin(i*pi/4),.222,.247*cos(i*pi/4),.026,.381,.022,chalk)
 }
 for(let j=0;j<3;j++)B(loft,.53,.105+j*.186,2.926,1.389,.188,.942,j%2?blue:glass).rotation.y=.099*j
 C(loft,-.859,.37,2.835,.462,.386,.712,ink,9)
 C(loft,-.859,.732,2.835,.484,.489,.054,white,9)
 C(loft,-.859,.761,2.835,.392,.39,.022,blue,9)
 // The other landmark is a low breakwater. From behind its salt-stained
 // wall the light station slowly reappears, with the old western hills.
 const barSite=haven3.solids.find(a=>a.kind==='wall'&&a.x===71)
 const bank=G(root,barSite.x,0,barSite.z)
 masonry(bank,0,.02,0,15.869,2.244,3.477,'#475961')
 for(let j=0;j<13;j++){
  const x=-7.25+j*1.209
  B(bank,x,.491,-1.184,1.186,.864,.918,j%3?blue:'#576774')
  B(bank,x,.949,-1.184,1.203,.113,1.051,'#819096')
  if(j%2===1){
   B(bank,x,.598,-1.648,.722,.151,.05,j===1||j===11?lamp:ivory)
   C(bank,x,.764,.975,.052,.094,1.392,jade,7)
   if(j>1){
    R(bank,[x,1.372,.975],[x-1.209,1.075,.975],.029,tar)
    R(bank,[x-1.209,1.075,.975],[x-2.418,1.372,.975],.029,tar)
   }
  }
 }
 for(const k of two){
  const staff=G(bank,k*7.237,0,.634)
  C(staff,0,.264,0,.373,.568,.417,ink,9)
  C(staff,0,1.706,0,.057,.146,2.53,k===1?rust:jade,8)
  C(staff,0,2.192,0,.121,.128,.281,ivory,8)
  C(staff,0,2.81,0,.294,.216,.124,ink,8)
  C(staff,0,3.067,0,.178,.193,.432,lit,8)
  C(staff,0,3.34,0,.05,.253,.124,teal3,8)
  for(const s of two)R(staff,[s*.209,2.842,0],[s*.183,3.316,0],.018,ink,5)
  for(let j=0;j<4;j++){
   const x=k*(.56+j*1.85)
   B(bank,x,.163,.017,.971,.177,.854,oak)
   B(bank,x,.279,.06,1.172,.128,1.146,j%2?glass:teal3).rotation.y=.223*k
   O(bank,x,.417,.023,.36,.084,ink,9).rotation.x=half
  }
 }
 // Low Light sits on a separate stone foundation. The approach rail
 // is interrupted only where the service launch brings off the relief.
 const lightPier=G(root,59.3,0,52)
 B(lightPier,1.35,-.266,0,2.7,.529,2.4,oak)
 for(const i of two){
  rail(lightPier,0,1.16*i,2.7,1.16*i,3)
  rail(lightPier,0,1.16*i,0,.93*i,1)
  for(const j of [.18,2.46])C(lightPier,j,-1,1.035*i,.136,.183,2,tar,8)
 }
 const mole=G(root,62,0,48)
 masonry(mole,4.9,-.062,4.5,9.8,2.04,9,'#475860')
 floor(mole,4.9,4.5,9.8,9,false)
 rail(mole,0,0,9.8,0,11)
 rail(mole,0,9,3.47,9,4);rail(mole,6.47,9,9.8,9,4)
 for(const [z,Z,n] of [[0,1.49,2],[4.82,6.08,2],[8.72,9,1]])rail(mole,9.8,z,9.8,Z,n)
 rail(mole,0,0,0,2.8,3);rail(mole,0,5.2,0,9,5)
 bench(mole,2.91,.717,3.122,-1)
 const post=G(mole,7.47,0,6.72)
 C(post,0,.212,0,1.417,1.466,.419,tar,16)
 C(post,0,2.722,0,.909,1.179,4.681,ivory,14)
 C(post,0,2.517,0,1.069,1.113,.773,wine,14)
 C(post,0,5.337,0,1.426,1.146,.558,tar,14)
 C(post,0,6.307,0,.739,.756,1.453,lamp,12)
 C(post,0,7.163,0,.186,.937,.509,teal3,12)
 C(post,0,7.781,0,.028,.053,1.114,tar,8)
 O(post,0,6.142,0,1.258,.054,jade,15).rotation.x=half
 for(let i=0;i<9;i++){
  const x=sin(i*2*pi/9),z=cos(i*2*pi/9)
  C(post,x*.787,6.297,z*.787,.046,.057,1.468,tar,5)
  C(post,x*1.247,5.869,z*1.247,.029,.042,.55,jade,6)
 }
 // Project the whole jamb beyond the cone, including the upper band.
 // A tube runs up the tower to the high mirror. Looking through the ring
 // leaves your feet on the same paving.
 const lockers=G(post,0,0,-1.22)
 B(lockers,0,1.304,.14,1.014,1.961,.41,ink)
 B(lockers,0,1.283,-.079,.89,1.777,.071,blue)
 for(const k of two){
  B(lockers,.451*k,1.301,-.108,.046,1.852,.08,jade)
  for(let i=0;i<5;i++)C(lockers,.451*k,.49+.409*i,-.15,.014,.014,.018,tan,7).rotation.x=half
  B(lockers,0,1.30+k*.907,-.105,.937,.048,.089,jade)
  B(lockers,-.384,1.29+.63*k,-.139,.161,.068,.047,tar)
  C(lockers,-.452,1.29+.63*k,-.16,.023,.023,.127,tan,9)
 }
 for(const [r,depth,z,c] of [[.266,.076,-.146,tar],[.224,.146,-.199,jade],[.187,.12,-.244,ink],[.148,.026,-.307,'#376679'],[.117,.015,-.32,'#244454']])
  C(lockers,0,1.688,z,r,r,depth,c,24).rotation.x=half
 O(lockers,0,1.688,-.312,.171,.022,lamp,28)
 O(lockers,0,1.688,-.328,.109,.007,mint,24)
 for(let j=0;j<12;j++){
  const x=sin(j*pi/6),y=cos(j*pi/6)
  C(lockers,x*.237,1.688+y*.237,-.188,.013,.013,.025,j%4?tan:ivory,6).rotation.x=half
 }
 F(lockers,[[-.087,1.73,-.329],[-.062,1.758,-.329],[.039,1.678,-.329],[-.044,1.707,-.329]],'#80aaa0')
 B(lockers,.252,1.037,-.142,.067,.174,.051,tar)
 R(lockers,[.25,1.056,-.151],[.25,1.056,-.238],.023,tan)
 R(lockers,[.249,1.056,-.223],[.085,1.056,-.223],.024,lamp)
 for(const k of two)R(lockers,[.133+k*.007,1.078,-.232],[.131+k*.025,.865,-.215],.005,'#81b4c2')
 R(lockers,[.106,.865,-.215],[.156,.865,-.215],.005,'#81b4c2')
 for(let i=0;i<5;i++)B(lockers,0,.539+i*.054,-.126,.386,.031,.041,ink).rotation.x=.19
 C(post,.276,4.471,-1.165,.082,.082,4.626,jade,12)
 for(let i=0;i<5;i++){
  const y=2.516+.82*i
  R(post,[.276,y,-.78],[.276,y,-1.16],.036,tar)
  C(post,.276,y,-1.165,.097,.097,.086,tan,12)
 }
 B(post,.276,6.63,-1.224,.302,.323,.422,ink)
 C(post,.276,6.64,-1.431,.111,.111,.183,jade,16).rotation.x=half
 C(post,.276,6.64,-1.526,.081,.081,.025,glass,16).rotation.x=half
 // A line of old sea baths lies across the outer harbour. The piers
 // remain below the horizon from a rider's seat, so mountain lights show
 // between the open steel frames even with the cabin blinds half-rolled.
 let previousBath
 row(23,j=>{
  const x=4+3.446*j,z=113+7*sin(j*.29),y=1.235+.697*sin(j*.282)**2
  const wash=G(root,x,0,z)
  B(wash,0,-.879,0,3.48,1.934,4.26,j%4?ink:blue)
  B(wash,0,.15,0,3.518,.13,4.319,'#506778')
  C(wash,0,y*.5,-1.74,.037,.097,y,tar,6)
  E(wash,0,y,-1.74,.138,.167,.138,j%4?lit:fire,6)
  if(previousBath){
   const joint=[(x+previousBath[0])/2,Math.min(previousBath[1],y)-.41,(z+previousBath[2]-1.74)*.5]
   R(root,previousBath,joint,.021,ink,4)
   R(root,joint,[x,y,-1.74+z],.021,ink,4)
   E(root,...joint,.082,.104,.082,lamp,5)
  }
  if(j===2||j===9||j===15||j===17||j===21){
   for(const k of two){
    B(wash,k*1.336,1.22,.173,.145,2.218,.139,teal3)
    B(wash,k*1.336,1.214,1.772,.145,2.197,.139,teal3)
   }
   B(wash,0,2.333,.984,3.156,.185,2.604,blue).rotation.x=.056
   B(wash,0,2.151,.333,2.345,.113,.111,lit)
   R(wash,[0,2.161,.381],[0,2.513,.381],.041,ink)
   B(wash,0,.546,1.776,2.64,.642,.124,jade)
  }
  previousBath=[x,y,z-1.74]
 })
 // A small brass helm occupies the unused section behind the starboard
 // fender. The port entrance and the clear route between benches stay open.
 for(const k of two){
  const helm=G(launch,k*2.419,0,k*1.533,-half*k)
  B(helm,0,.489,0,.628,.97,.303,jade)
  B(helm,0,.984,.022,.693,.227,.409,oak)
  C(helm,0,1.127,.211,.089,.107,.313,tar,9).rotation.x=half
  const wheel3=G(helm,0,1.146,.335)
  O(wheel3,0,0,0,.289,.031,tan,18)
  row(6,i=>{
   const a=pi*i/3,x=.373*cos(a),y=.373*sin(a)
   R(wheel3,[0,0,0],[x,y,0],.022,white,6)
   E(wheel3,x,y,0,.051,.049,.041,oak,6)
  })
  C(wheel3,0,0,0,.082,.093,.122,lamp,9).rotation.x=half
  M(wheel3,(t,d,f)=>wheel3.rotation.z=-(f.boat?.rudder||0)*1.14)
 }
 // The dyehouse is built on the old tide mill's piles. A narrow apron runs
 // past both open doors; the bench sits under the bay windows facing the rack.
 const pier=G(root,102,0,10)
 B(pier,0,-.19,0,4.01,.37,2.51,tar)
 row(19,i=>B(pier,-1.895+.21*i,-.031,0,.2,.061,2.49,pick([oak,tan,'#8d6754'])))
 for(const i of two){
  rail(pier,-1.95,1.211*i,2.01,1.211*i,4)
  rail(pier,-1.95,1.211*i,-1.95,.93*i,1)
  for(const j of two)C(pier,j*1.78,-.82,i*1.16,.121,.154,1.75,ink,8)
 }
 const hall=G(root,109,0,10)
 B(hall,0,-.273,0,10,.542,10,blue)
 floor(hall,0,0,10,10,false)
 for(const i of two){
  rail(hall,-4.96,1.21*i,-4.96,4.94*i,3)
  // The south bay is open onto the indigo drying stage.
  for(const j of [-4.68,-2.53,.04,2.26,4.53]){
   C(hall,j,-1.27,i*4.68,.19,.24,1.8,tar,7)
   C(hall,j,-.99,i*4.68,.225,.225,.21,oak,7)
  }
  B(hall,1.21,.558,i*4.905,7.65,1.116,.19,jade)
  B(hall,1.21,1.12,i*4.89,7.66,.116,.279,oak)
  B(hall,1.21,3.41,i*4.905,7.65,.49,.19,blue)
  row(5,j=>{
   const x=-2.52+1.856*j
   B(hall,x,1.785,i*4.84,.159,3.57,.182,blue)
   R(hall,[x,3.346,4.84*i],[x,4.42,0],.072,ink,5)
   if(j<4){
    B(hall,x+.922,2.725,i*4.876,1.844,.052,.067,ink)
    B(hall,x+.922,2.15,i*4.876,.049,2.05,.053,ink)
    const shade=G(hall,x+.91,3.154,4.939*i);shade.rotation.x=-i*(.67+(.53*rnd()))
    B(shade,0,-.317,0,1.756,.64,.035,pick([jade,blue,oak]))
   }
  })
  // Folding doors left pushed aside, revealing both halves of the mill.
  B(hall,-2.5,1.686,i*3.286,.213,3.365,3.381,blue)
  row(8,n=>B(hall,-2.634,1.663,i*(1.81+n*.416),.085,3.299,.354,n%2?jade:'#376767'))
  B(hall,-2.656,1.82,i*3.296,.098,1.19,2.22,ink)
  row(4,j=>B(hall,-2.715,1.82,i*(2.5+.53*j),.018,1.057,.458,pick([chalk,lamp,glass,white])))
  B(hall,-2.45,1.75,i*1.614,.33,3.5,.142,rust)
  B(hall,-2.53,1.143,i*1.61,.355,.137,.163,lamp)
  B(hall,-2.77,3.326,i*3.296,.69,.146,3.41,ink)
  const roof=B(hall,.88,4.017,i*2.579,8.79,.178,5.338,blue)
  roof.rotation.x=i*.195
  row(15,j=>R(hall,[-3.421+j*.606,4.622,0],[-3.421+j*.606,3.593,5.185*i],.049,jade,4))
  R(hall,[-3.48,3.478,5.147*i],[5.243,3.478,5.147*i],.107,tar,6)
  B(hall,1.19,3.35,i*3.46,7.58,.141,.17,tar)
  for(const x of [-2.107,4.55]){
   // Suspend the dye poles from the truss foot, two steel hangers per side.
   R(hall,[x,3.128,i*2.981],[x,3.394,i*3.46],.045,tar)
   R(hall,[x,3.106,i*2.981],[x,4.011,i*2.981],.049,ink)
  }
  R(hall,[-2.981,3.287,i*1.977],[-2.981,2.731,i*1.977],.019,ink)
  bulb(hall,-2.981,2.545,i*1.977)
 }
 B(hall,4.9,1.786,0,.181,3.57,9.91,blue)
 for(const x of [-2.5,4.93]){
  F(hall,[[x,3.26,-4.96],[x,3.26,4.96],[x,4.481,0]],jade)
  B(hall,x,3.26,0,.2,.323,9.91,ink)
 }
 title(hall,-2.643,3.607,0,-half,5.23,.731,'INDIGO  REACH',ivory,rust,-.024)
 B(hall,-2.50,2.997,0,.276,.457,3.06,ink)
 title(hall,-2.64,2.997,0,-half,2.87,.341,'04',lit,blue)
 title(hall,-2.360,2.947,0,half,2.69,.345,'08   •   SALT PIER',lit,blue)
 B(hall,1.17,4.519,0,8.537,.216,.162,ink)
 B(hall,-2.576,3.607,0,.122,.758,5.29,rust).rotation.x=-.024
 bench(hall,1,-4.383,4.47,-1)
 title(hall,1,3.313,-4.752,0,3.116,.311,'1938',ivory,blue,.022)
 // Old exposed belt wheel and switch box. The steam flue still marks the
 // waiting room from the water, long after the last shift went home.
 C(hall,4.15,5.586,-3.648,.426,.626,4.72,rust,12)
 for(const y of [5.96,7.094,7.856])C(hall,4.15,y,-3.648,.541,.558,.246,chalk,12)
 C(hall,4.15,8,-3.648,.493,.476,.161,wine,12)
 B(hall,4.31,.237,0,.924,.474,2.869,tar)
 for(const z of [-.829,.829]){
  B(hall,4.34,.879,z,.431,1.044,.276,jade)
  R(hall,[4.21,1.31,z],[4.21,.377,0],.058,oak)
 }
 const wheel=G(hall,4.082,1.634,0,-half)
 O(wheel,0,0,0,1.16,.088,wine,22);O(wheel,0,0,.033,1.072,.031,lamp,18)
 row(10,i=>R(wheel,[0,0,0],[sin(i*pi/5)*1.171,cos(i*pi/5)*1.171,0],.057,rust,4))
 C(wheel,0,0,0,.184,.21,.375,oak,8).rotation.x=half
 C(wheel,0,0,.202,.086,.106,.064,lamp,7).rotation.x=half
 title(hall,4.771,3.11,0,-half,3.27,.461,'N° 4',white,blue,-.043)
 // The old mill's test strips are still hung to dry. The wide, empty middle
 // clip is linked via a pair of pulleys to the flagstaff outside.
 const rack=G(hall,1,0,4,pi)
 B(rack,0,.877,0,2.718,.129,.906,oak)
 B(rack,0,.792,.455,2.72,.107,.041,white)
 B(rack,0,.184,0,2.45,.085,.764,oak)
 for(const i of two){
  B(rack,i*1.184,1.12,-.315,.094,2.24,.091,tan)
  B(rack,i*1.177,.456,.312,.08,.914,.082,oak)
  O(rack,i*1.19,2.117,-.296,.095,.022,lamp,9)
  C(rack,i*.951,1.07,.194,.185,.151,.254,ink,10)
  C(rack,i*.951,1.207,.194,.191,.191,.023,i>0?lamp:blue,10)
  C(rack,i*.951,1.224,.194,.138,.138,.017,i>0?fire:tar,10)
  R(rack,[i*.933,1.18,.214],[i*1.128,1.486,.145],.024,tan)
 }
 R(rack,[-1.22,2.096,-.29],[1.22,2.096,-.29],.022,tan,5)
 for(const x of [-.939,-.605,0,.605,.939]){
  B(rack,x,2.06,-.261,.053,.182,.099,tan).rotation.z=.08
  if(!x)continue
  const ht=.368+rnd()*.421
  B(rack,x,2.061-ht*.5,-.259,.28,ht,.031,pick([blue,chalk,jade,rust]))
  B(rack,x,2.172-ht,-.233,.281,.051,.019,white)
 }
 for(const x of [-2.107,4.55])B(hall,x,3.149,0,.129,.141,6.077,ink)
 for(let j=0;j<7;j++){
  const z=j*.93-2.76
  for(const x of [-2.107,4.55])B(hall,x,3.084,z,.163,.133,.118,j%2?dust:tan)
  R(hall,[-2.196,3.061,z],[4.736,3.061,z],.038,wine,5)
  if(j%2)continue
  R(hall,[-.153,3.085,z],[-.153,2.89,z],.017,tar,5)
  bulb(hall,-.153,2.708,z)
 }
 for(const i of [-1,0,1]){
  const x=i*.45
  C(rack,x,.444,0,.16,.16,.44,[rust,blue,jade][i+1],9)
  C(rack,x,.666,0,.108,.108,.044,white,9)
 }
 title(rack,0,1.121,.285,0,1.024,.316,'DYES',ivory,rust,.046)
 B(rack,0,1.117,.245,1.041,.33,.068,wine)
 for(const x of [-.391,.391])B(rack,x,.946,.234,.051,.173,.06,tar)
 const mast=G(hall,-4.89,0,3.977)
 C(mast,0,3.43,0,.042,.079,6.86,chalk,7)
 C(mast,0,.56,0,.097,.116,1.134,blue,7)
 E(mast,0,6.917,0,.071,.071,.071,lamp,6)
 L(hall,[[-4.89,.822,3.977],[-4.763,6.811,3.977],[-4.771,1.488,3.977]],white)
 for(const key of ['blue','sun']){
  const tint=key==='blue'?'#277dcc':'#ffbd31'
  const sample=G(rack,0,2.079,-.225)
  const flag=G(mast,0,6.787,0,-half)
  B(sample,0,-.44,0,.53,.872,.021,tint)
  B(sample,0,-.749,.018,.528,.079,.012,ivory)
  for(const i of two)B(sample,.222*i,-.442,.015,.019,.871,.009,white)
  M(sample,(t,d,f)=>{sample.visible=f.boat?.rag===key;sample.rotation.x=-.06+.041*sin(2.7*t)})
  // Pleat the cotton to leave a readable silhouette even in reduced motion.
  const at=(x,y)=>[x,y-.13*sin(2*x),.137*sin(5.59*x)]
  for(let j=0;j<11;j++){
   const x=j*.25
   for(const [a,b,c] of [[0,-.708,tint],[-.708,-.807,ivory],[-.807,-.931,tint]])
    F(flag,[at(x,a),at(x+.25,a),at(x+.25,b),at(x,b)],c)
  }
  M(flag,(t,d,f)=>{flag.visible=f.boat?.rag===key;flag.rotation.y=-half+.29*sin(t*1.69);flag.rotation.z=.078*sin(t*2.2)})
 }
}
