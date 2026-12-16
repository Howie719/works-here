// Deck furniture uses the berthed chart frame. K-07 has its own water track.
const linerPlaces=[
 ['bench','Sit by the sea',-7.22,21.18,Math.PI,.77,1.6]
]

// Seconds, world east/south in metres, and velocity in metres per second.
// Come in from the west, run alongside, then turn outside the moored skiff
// and coast to a stop parallel to the front of the west warehouses.
const k07Course32=[
 [  0,-39.8,74.00, .652,-.682],
 [ 24,-27.3,59.90, .313,-.517],
 [ 48,-22.5,48.63, .138,-.444],
 [ 75,-19.4,36.62, .100,-.471],
 [ 93,-18.2,27.90, .002,-.483],
 [110,-21.1,20.84,-.352,-.313],
 [129,-28.6,16.81,-.403,-.121],
 [144,-33.9,15.95,-.255,    0],
 [166,-36.5,15.95,    0,    0]
]
function k07Pose32(sail){
 // A saved crossing, a paused chart and a slow frame use exactly the same
 // clock. The Hermite tangent is also the bow direction (local +X).
 const t=180*Math.max(0,Math.min(1,Number.isFinite(sail)?sail:1))
 const course=k07Course32,last=course[course.length-1]
 if(t>=last[0])return {x:last[1],z:last[2],vx:0,vz:0,yaw:Math.PI,speed:0}
 let i=1
 while(t>course[i][0])i++
 const a=course[i-1],b=course[i],dt=b[0]-a[0],u=(t-a[0])/dt,v=1-u
 const w=u*u*(3-2*u),dw=6*u*v/dt
 const point=k=>a[k]+(b[k]-a[k])*w+dt*u*v*(v*a[k+2]-u*b[k+2])
 const rate=k=>(b[k]-a[k])*dw+v*(1-3*u)*a[k+2]+u*(3*u-2)*b[k+2]
 const vx=rate(1),vz=rate(2),speed=Math.hypot(vx,vz)
 return {x:point(1),z:point(2),vx,vz,yaw:vz===0?Math.PI:Math.atan2(-vz,vx),speed}
}
function paintLiner(H,ship,gl){
 const {root,group:G,box:B,cyl:C,torus:O,face:F,ball:E,rod:R,line:L,move:M,sign:S}=H
 const pi=Math.PI,hp=pi/2,sin=Math.sin,cos=Math.cos,two=[-1,1]
 const navy='#162838',deep='#26374b',lagoon='#235566',green='#307a79',mint='#76a793',glass='#94bead',milk='#ffe1ac',sun='#ffc066',glow='#fff1a1',brass='#ba8144',cork='#965c42',clay='#a04632',rope='#d2b384',orange='#e46134'
 let seed=88
 const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 function repeat(n,fn){for(let i=0;i<n;i++)fn(i)}
 const pick=a=>a[Math.floor(rnd()*a.length)]
 const clamp=x=>Math.max(0,Math.min(1,x))
 const smooth=x=>{const a=clamp(x);return a*a*(3-2*a)}
 function scratch(g,w,h,n=1600){
  g.save()
  repeat(n,i=>{g.fillStyle=i%3?navy:milk;g.globalAlpha=.29*rnd();g.fillRect(w*rnd(),h*rnd(),2+rnd()**2*17,.4+rnd()*1.7)})
  g.restore()
 }
 function label(p,x,y,z,w,h,text,bg,fg,turn=0){
  const m=S(p,x,y,z,w,h,(g,a,b)=>{
   if(typeof saltShop22==='function')return saltShop22(g,a,b,text,fg,bg)
   g.fillStyle=bg;g.fillRect(0,0,a,b)
   g.fillStyle=fg;g.font='bold '+Math.round(b*.71)+'px Pier,ShoreSerif,"Noto Serif CJK TC",serif'
   g.textAlign='center';g.textBaseline='middle';g.fillText(text,a*.5,b*.53,a*.91)
   scratch(g,a,b)
  },512,Math.round(512*h/w))
  m.rotation.y=turn;return m
 }
 // A worn seat by the rail. The tea glass leaves two rings.
 const seat=G(ship,-7.22,0,4.2)
 for(const x of [-.98,.98]){
  R(seat,[x,.51,-.17],[x,1.04,-.17],.02,brass)
  R(seat,[x,1.04,-.17],[x,1.04,.21],.02,brass)
 }
 for(let i=0;i<4;i++)B(seat,0,.542,-.194+i*.127,2.08,.013,.116,i===2?'#987552':'#895f3f')
 for(let i=0;i<7;i++)B(seat,.35-i*.141,.83,.196,.077,.07,.028,brass).rotation.z=.6
 const tea=G(seat,.727,.553,-.016)
 C(tea,0,.072,0,.069,.062,.143,glass,11)
 C(tea,0,.146,0,.062,.062,.005,'#5d3e32',18)
 O(tea,0,.145,0,.067,.004,'#c3d2b7',18).rotation.x=hp
 O(tea,0,.012,0,.061,.004,'#487272',18).rotation.x=hp
 for(let n=-4;n<=4;n++)R(tea,[.062*sin(n*.38),.024,.062*cos(n*.38)],[.066*sin(n*.38),.124,.066*cos(n*.38)],.002,n%2?'#aeccbf':'#6b928b',4)
 R(tea,[-.032,.147,-.021],[-.077,.242,-.031],.004,'#bcb996')
 O(tea,.068,.082,0,.042,.01,milk)
 for(let i of [-.15,-.24])O(tea,i,.001,0,.066,.003,rope).rotation.x=hp
 // A pair of sliding gates retracts behind the rail. The outboard position
 // keeps the brass ends clear of the gangway and the lamp stanchions.
 for(const i of two){
  const gate=G(ship,i*.757,0,-.076)
  B(gate,0,.051,0,1.517,.09,.11,lagoon)
  B(gate,0,1.108,0,1.517,.081,.093,brass)
  repeat(5,k=>B(gate,(k-2)*.346,.577,0,.045,1.055,.043,milk))
  B(gate,0,.605,0,1.506,.131,.081,green)
  repeat(5,k=>B(gate,(k-2)*.309,.605,.046,.141,.124,.021,milk).rotation.z=.28)
  C(gate,-i*.722,.549,0,.036,.037,1.088,brass,6)
  M(gate,(t,d,f)=>{
   const open=smooth(((f.sail??1)-.995)*200)
   gate.position.x=i*(.757+1.59*open)
   gate.visible=open<1
  })
 }
 // Workboat. Keep the hull centred on the world water plane at -1.39 m.
 const start=k07Pose32(0)
 const tug=G(root,start.x,-1.39,start.z,start.yaw)
 tug.name='K-07'
 tug.rotation.order='YXZ'
 const hull=[[-3.14,-.62],[-2.07,-1.029],[1.75,-1.09],[3.167,-.582],[3.43,0],[3.167,.582],[1.75,1.09],[-2.07,1.029],[-3.14,.62]]
 const rake=x=>Math.max(0,x-1.9)*.153
 hull.forEach(([x,z],i)=>{
  const [u,v]=hull[(i+1)%hull.length],top=rake(x),end=rake(u)
  const bands=[[-.312,.802,clay],[.206,.933,navy],[.708,1,orange],[.81,1.012,navy],[.92,1.017,milk],[1,1]]
  repeat(5,j=>{
   const [a,r,c]=bands[j],[b,s]=bands[j+1]
   F(tug,[[x*r,a+top,z*r],[u*r,a+end,v*r],[u*s,b+end,v*s],[x*s,b+top,z*s]],c)
  })
 })
 F(tug,hull.map(([x,z])=>[x,1+rake(x),z]),cork)
 B(tug,.31,1.284,0,3.439,.57,1.76,green)
 B(tug,.764,1.962,0,1.991,1.055,1.581,milk)
 B(tug,.764,2.457,0,2.341,.122,1.87,lagoon)
 for(const i of two){
  repeat(4,j=>B(tug,-.079+j*.533,2.03,i*.802,.437,.469,.031,j%2?deep:lagoon))
  B(tug,1.769,2.03,.377*i,.031,.47,.62,glow)
  for(const x of [-1.89,-.78,.362,1.497]){
   O(tug,x,.64,i*1.127,.243,.068,navy,9)
   L(tug,[[x-.085,.835,i*1.171],[x,1.257,i*.845],[x+.088,.835,i*1.171]],rope)
  }
  C(tug,-2.417,1.237,i*.593,.078,.131,.492,brass,6)
 }
 for(const i of two)label(tug,.642,1.332,i*.899,1.004,.313,'K-07',green,milk,i<0?pi:0)
 C(tug,-1.088,2.031,0,.285,.331,1.204,clay,9)
 C(tug,-1.088,2.507,0,.313,.317,.291,navy,9)
 C(tug,-1.088,2.297,0,.314,.314,.089,sun,9)
 C(tug,-.219,4.239,0,.034,.073,3.541,rope,7)
 E(tug,-.219,6.061,0,.098,.132,.098,glow,6)
 R(tug,[-.622,3.534,0],[.878,3.534,0],.036,navy)
 L(tug,[[-2.627,1.314,0],[-.219,3.902,0],[2.701,1.271,0]],rope)
 // The crew goes on working even when no-one is at the rail.
 for(const i of two){
  B(tug,.653,1.326,i*.875,1.039,.34,.041,navy)
  for(let x of [.174,1.116])C(tug,x,1.331,i*.904,.027,.027,.021,brass,6).rotation.x=hp
  for(let j=0;j<3;j++)R(tug,[-.98+j*.29,1.076,i*.804],[-.98+j*.29,1.514,i*.804],.022,milk)
  R(tug,[-1.12,1.5,i*.807],[-.207,1.5,i*.807],.023,milk)
 }
 // Flecks stay on the water, independent of the hull's roll. Sample where
 // the transom actually passed, so the outer wake curves through the turn.
 let foamSeed=918
 const foam=()=>((foamSeed=(Math.imul(1664525,foamSeed)+1013904223)>>>0)/4294967296)
 for(let k=0;k<9;k++){
  const patch=G(root)
  patch.name='K-07 wash '+k
  for(const side of two)for(let n=0;n<7;n++){
   const x=.52*foam()-.29,z=side*(.57+.104*k+.36*foam())
   const len=.18+.54*foam(),w=.048+.114*foam()
   F(patch,[[x,0,z],[x-len,.001,z+side*(.083+w)],[x-.75*len,0,z+side*.068]],
    n%4===0?'#afc9c1':n%3?'#76a4a4':'#598a91')
  }
  M(patch,(_,dt,f)=>{
   const t=180*clamp(f.sail??1)
   if(t>=166){patch.visible=false;return}
   const emission=t-k*.78,q=k07Pose32(emission/180)
   const effort=smooth(q.speed/.67)*(1-smooth((k+1)/10))
   patch.visible=effort>.015
   if(!patch.visible)return
   // Before the opening frame the boat was already under way.
   const earlier=Math.min(0,emission)
   const trail=2.77+.106*k+(f.reduce?0:.05*sin(t*1.72+k))
   patch.position.set(q.x+earlier*q.vx-trail*cos(q.yaw),-1.363+.002*(k%3),q.z+earlier*q.vz+trail*sin(q.yaw))
   patch.rotation.y=q.yaw
   patch.scale.set(.056+1.15*effort,1,.38+.73*Math.sqrt(effort))
  })
 }
 M(tug,(_,dt,f)=>{
  const sail=clamp(f.sail??1),t=sail*180,p=k07Pose32(sail)
  const swell=f.reduce?0:1-smooth((t-145)/21)
  tug.position.set(p.x,-1.39+swell*(.049*sin(1.612*t)+.014*cos(.87*t)),p.z)
  tug.rotation.set(swell?.028*swell*sin(1.01*t):0,p.yaw,swell?.013*swell*cos(1.212*t):0,'YXZ')
 })
 // Portholes and their little lives. They are below the canopy and behind
 // the posts, so the full width of both promenades remains clear.
 for(const side of two){
  for(const n of [1,2]){
   const port=G(ship,side*n*2.32,1.52,8.206,pi)
   O(port,0,0,0,.429,.041,cork,16)
   repeat(9,j=>{
    const a=2*pi*j/9
    C(port,.474*sin(a),.474*cos(a),.013,.029,.029,.031,brass,5).rotation.x=hp
   })
   const scene=S(port,0,0,.009,.822,.822,(g,w,h)=>{
    g.translate(128,128);g.beginPath();g.arc(0,0,127,0,2*pi);g.clip();g.translate(-128,-128)
    const sky=g.createLinearGradient(0,0,0,h)
    sky.addColorStop(0,n===1?'#342940':'#243553');sky.addColorStop(.72,side>0?'#e7a65d':'#6b9699')
    sky.addColorStop(1,navy);g.fillStyle=sky;g.fillRect(0,0,w,h)
    g.fillStyle=navy
    if(n===1){
     g.fillRect(0,172,w,84)
     repeat(10,j=>g.fillRect(46+j*14,172-rnd()*52,8+rnd()*5,64))
     g.fillRect(175,65,4,112);g.fillRect(143,64,68,6);g.fillRect(160,58,37,6)
     g.fillStyle=glow;g.fillRect(156,70,44,9)
    }else{
     g.fillRect(0,201,w,55)
     repeat(15,i=>g.fillRect(37+12*i,181-rnd()*46,10,74))
     g.beginPath();g.arc(138,86,19,0,pi*2);g.fillStyle=milk;g.fill()
     g.fillStyle=side>0?clay:lagoon;g.fillRect(64,124,19,75)
     g.fillStyle=navy;g.fillRect(70,108,7,20)
    }
    for(const x of [118,61,42,56]){g.fillStyle='#e3f4dd21';g.transform(1,0,-.141,1,0,0);g.fillRect(x+64,0,14,h)}
    scratch(g,w,h,2500)
   },256,256)
   scene.material.fog=true
   B(port,0,-.538,.043,1.038,.068,.188,cork)
   if(n===2){
    const pot=G(port,.234,-.508,.087)
    C(pot,0,.093,0,.084,.069,.176,green,7)
    C(pot,0,.179,0,.092,.092,.029,brass,8)
    repeat(7,j=>{
     const leaf=G(pot,.01,.17,0,j*2.417),h=.156+rnd()*.175
     F(leaf,[[0,0,0],[.054,h*.58,.021],[.168,h,.016],[.125,h*.454,.009]],pick([green,mint,'#8d9662']))
    })
   }
  }
  // Steel coaming and rolled canvas along the dark side of the salon.
  B(ship,4.313*side,3.388,5.543,8.573,.112,.144,green)
  for(const x of [1.16,3.48,5.8,8.12]){
   R(ship,[side*x,3.459,5.467],[side*x,3.459,8.36],.063,lagoon,5)
   const light=G(ship,side*x,3.159,6.84)
   R(light,[0,0,0],[0,.514,0],.015,navy)
   C(light,0,.091,0,.11,.217,.161,green,8)
   C(light,0,0,0,.221,.209,.026,sun,9);E(light,0,-.054,0,.071,.103,.071,glow,7)
  }
  // The bench legs share one narrow strip of floor with this luggage.
  const trunk=G(ship,side*(side>0?7.02:7.89),.546,4.168,side*.098)
  B(trunk,0,.166,0,.669,.309,.352,side>0?cork:green)
  B(trunk,0,.19,0,.678,.034,.364,navy)
  for(const i of two){
   B(trunk,.196*i,.164,0,.054,.313,.372,rope)
   B(trunk,.196*i,.221,-.198,.064,.056,.026,brass)
   C(trunk,.114*i,.345,0,.015,.019,.056,brass,5)
  }
  R(trunk,[-.133,.374,0],[.133,.374,0],.023,navy)
  label(trunk,.009,.146,-.191,.207,.116,side>0?'K • 18':'17 • A',milk,clay,pi).rotation.z=.11
 }
 // A half-finished drink and the passenger's folded passage ticket. The
 // little paper boat is made from the duplicate, with its number inside.
 const tray=G(ship,4.311,.549,4.231,.112)
 B(tray,0,.014,0,.803,.027,.388,cork)
 for(const i of two)B(tray,0,.034,.187*i,.799,.033,.012,brass)
 C(tray,-.235,.053,0,.14,.127,.021,milk,13)
 C(tray,-.235,.134,0,.093,.067,.162,milk,11)
 C(tray,-.235,.219,0,.077,.074,.006,clay,11)
 O(tray,-.145,.148,0,.047,.011,milk,9)
 B(tray,.163,.034,-.021,.339,.008,.146,milk).rotation.y=-.09
 const slip=label(tray,.158,.04,-.021,.321,.12,'17A   03:12',milk,lagoon)
 slip.rotation.x=-hp;slip.rotation.z=.09
 const fold=G(ship,-4.421,.551,4.156,.239)
 for(const i of two){
  F(fold,[[-.27,.145,0],[-.141,0,i*.068],[.142,0,i*.068],[.27,.145,0]],i>0?milk:rope)
  F(fold,[[-.131,.092,.042*i],[0,.3,0],[.132,.099,.042*i]],milk)
  L(fold,[[-.166,.096,.019*i],[.166,.096,.019*i]],clay)
 }
 // A tide dial under the canopy. Its paired hands turn in opposite directions.
 const dial=G(ship,-1.329,2.116,8.25,pi)
 C(dial,0,0,0,.348,.35,.076,navy,24).rotation.x=hp
 O(dial,0,0,.046,.338,.032,brass,20)
 S(dial,0,0,.045,.652,.652,(g,w,h)=>{
  g.translate(w*.5,h*.5)
  g.fillStyle=milk;g.beginPath();g.arc(0,0,127,0,pi*2);g.fill()
  repeat(60,i=>{g.rotate(pi/30);g.fillStyle=i%5?green:clay;g.fillRect(-2,-119,4,i%5?7:14)})
  g.fillStyle=lagoon;g.font='bold 26px WharfMono,monospace';g.textAlign='center';g.fillText('TIDE',0,-46)
  g.fillStyle=clay;g.font='23px serif';g.fillText('≈',0,66)
 },256,256)
 C(dial,0,0,.097,.027,.027,.032,sun,9).rotation.x=hp
 for(const i of two){
  const hand=G(dial,0,0,.072+i*.006)
  B(hand,0,.094,0,.02,i>0?.29:.235,.007,i>0?clay:navy)
  M(hand,(t,d,f)=>hand.rotation.z=.63*i-i*(f.minute||0)*pi/(i>0?360:720))
 }
 // The wash moves under the bow, then dies away as the gangway descends.
 for(let j=0;j<3;j++){
  const wake=G(ship,0,-4.204,0)
  repeat(118,()=>{
   const x=(rnd()-.5)*18.2,u=rnd(),z=-.17-u*u*5.27,v=.117+rnd()*.91
   F(wake,[[x,0,z],[x+v,.001,z+.077],[x+v*.7,0,z-.024],[x,.002,z-.021]],pick([mint,glass,green,rope,lagoon]))
  })
  M(wake,(t,d,f)=>{
   const v=1-smooth(((f.sail??1)-.88)*8.33)
   wake.visible=v>.05
   const u=(t*.38+j/3)%1
   wake.position.z=-.084-u*.67;wake.position.x=.23*sin(.88*t+j)
   wake.scale.z=.096+v*(.42+.58*u)
  })
 }
 // Two little coasters are tied to the water, not to the deck. Seen between
 // posts in the first minute, they slip astern before the town fills the view.
 for(const i of two){
  const coaster=G(root,i<0?-47:23,-1.376,i<0?44:63,i<0?-1.04:.45)
  B(coaster,0,.207,0,6.311,.713,1.491,navy)
  B(coaster,0,.556,0,6.357,.108,1.538,i<0?clay:brass)
  B(coaster,-1.769,1.047,0,1.56,.957,1.391,milk)
  B(coaster,-1.769,1.233,0,1.59,.239,1.42,lagoon)
  B(coaster,-1.769,1.529,0,1.751,.137,1.507,navy)
  C(coaster,-2.311,1.975,0,.149,.17,.96,clay,7)
  E(coaster,-2.311,2.528,0,.079,.111,.078,glow,5)
  for(const k of two){
   B(coaster,1.037+.923*k,.868,0,1.767,.53,1.324,k>0?clay:green)
   C(coaster,.786+1.93*k,1.981,0,.027,.061,2.866,brass,5)
  }
  L(coaster,[[-1.144,3.386,0],[.711,3.133,0],[2.716,3.386,0]],navy)
  M(coaster,t=>{
   coaster.position.y=-1.366+.123*sin(t*.87+i);coaster.rotation.x=sin(t*1.21)*.043
   coaster.position.x=(i<0?-47:23)+sin(.019*t+i)*9
  })
 }
 // A handful of windblown birds bank together over the bow.
 for(let i=0;i<3;i++){
  const gull=G(ship)
  F(gull,[[-.794,.179,.296],[-.359,.143,0],[0,0,0],[-.332,.075,.128]],milk)
  F(gull,[[.794,.179,.296],[.359,.143,0],[0,0,0],[.332,.075,.128]],milk)
  F(gull,[[-.109,.035,.033],[.086,.033,.022],[.01,.022,.381]],navy)
  M(gull,(t,d,f)=>{
   const s=t*.101+i*.133
   gull.position.set(-2+17*sin(s),2.54+i*.93+1.69*sin(.55*t+i),-17-4.33*cos(s)+i)
   gull.rotation.z=.44*cos(s);gull.rotation.y=-hp+.35*sin(s)
   gull.scale.y=1+.33*sin(5.3*t+i)
   gull.visible=(f.sail??1)<.92
  })
 }
}
