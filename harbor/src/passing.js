// A two-person lantern and a salvage net. Each has a place to be even
// before the player arrives. All motion is driven by the street clock.
function buildPassing(H){
 const {root,group:G,box:B,cyl:C,rod:R,face:F,ball:E,move}=H
 const {sin,cos,PI,atan2,acos,hypot}=Math,TAU=PI*2
 const navy='#1a2534',blue='#244853',teal='#2b796f',jade='#6eb9a2',wine='#7d3c38',
  saffron='#e98030',fire='#de4826',gold='#f8b355',ivory='#ffe8a8',skin='#d48456',cream='#ffd08b',tin='#86a299'
 const quad=(p,col,...points)=>F(p,points,col)
 const rod=(p,a,b,r,c)=>R(p,a,b,r,c,6)
 // Keep each joint local when printShop bakes. The shared carrier computes
 // their transforms together, on the same step as the suspended fish.
 function joint(p,x=0,y=0,z=0){const a=G(p,x,y,z);move(a,()=>{});return a}
 function portrait(p,cap){
  const hat=cap==='cap',knit=cap==='knit'
  const h=G(p,0,.608,.049,hat?.17:-.18)
  h.rotation.x=hat?-.157:knit?.062:.228
  C(h,0,-.106,0,.049,.061,.107,wine,7)
  C(h,0,.002,0,.124,.077,.218,skin,8)
  E(h,0,.054,-.018,.126,.094,.129,navy,7)
  for(const k of [-1,1]){
   E(h,k*.096,-.021,0,.022,.033,.024,skin,5)
   R(h,[k*.024,.006,.096],[k*.073,.011,.078],.005,navy,4)
   quad(h,wine,[k*.037,-.022,.091],[k*.078,-.029,.07],[k*.051,-.049,.081])
  }
  quad(h,cream,[-.008,.013,.108],[.009,-.043,.136],[-.017,-.042,.105])
  quad(h,wine,[.008,.013,.108],[.009,-.043,.136],[.021,-.038,.106])
  R(h,[-.021,-.071,.09],[.023,-.067,.086],.004,wine,4)
  if(hat){
   C(h,0,.099,0,.124,.134,.085,fire,10)
   E(h,0,.058,.106,.139,.012,.111,wine,7)
   C(h,0,.072,0,.135,.136,.018,gold,10)
   E(h,-.021,.134,-.025,.088,.029,.087,fire,7)
   B(h,.003,.1,.13,.065,.036,.012,ivory)
  }else if(knit){
   E(h,0,.103,-.022,.137,.092,.135,gold,8)
   C(h,0,.067,0,.144,.136,.043,saffron,9)
   E(h,-.059,.19,-.036,.041,.041,.041,ivory,6)
   for(const k of [-1,1]){
    E(h,.091*k,-.015,-.055,.036,.067,.045,navy,6)
    E(h,.107*k,-.088,-.093,.037,.052,.04,navy,6)
   }
  }else{
   C(h,0,.094,0,.022,.279,.134,gold,12)
   C(h,0,.024,0,.282,.276,.015,wine,12)
   E(h,0,-.078,.008,.088,.063,.083,tin,6)
  }
  return h
 }
 function coat(p,style){
  const red=style==='knit',work=style==='straw',color=red?fire:work?saffron:teal
  C(p,0,.196,0,.172,.189,.426,color,8).scale.z*=.76
  C(p,0,.392,0,.089,.189,.114,color,8).scale.z*=.76
  C(p,0,.029,0,.19,.192,.037,red?wine:blue,8).scale.z*=.77
  C(p,0,.449,0,.083,.106,.061,red?blue:ivory,8)
  for(const k of [-1,1]){
   quad(p,red?wine:work?gold:jade,[.085*k,.432,.053],[.139*k,.364,.067],[.015*k,.204,.151])
   quad(p,red?wine:blue,[.115*k,.197,.101],[.173*k,.106,.039],[.078*k,.052,.133])
   quad(p,red?gold:teal,[.075*k,.083,-.132],[.103*k,.267,-.099],[.148*k,.172,-.091])
  }
  B(p,0,.177,.143,.012,.27,.007,navy)
  for(let j=0;j<4;j++)B(p,.015,.098+j*.059,.148,.014,.012,.009,ivory)
  if(!work){
   const bag=G(p,-.034,.217,-.168)
   bag.rotation.z=.086
   B(bag,0,0,0,.263,.251,.147,red?blue:wine)
   B(bag,0,.072,0,.275,.073,.153,red?jade:gold)
   B(bag,0,.061,-.081,.036,.061,.014,ivory)
   for(const k of [-1,1])rod(p,[k*.089,.414,.103],[k*.159,.207,-.014],.016,navy)
  }
  return portrait(p,style)
 }
 const procession=G(root)
 function walker(front){
  const footLength=.381,style=front?'cap':'knit',c=front?teal:fire
  const actor=G(procession,0,0,front?.649:-.649)
  // A slightly shorter second carrier takes a longer stride.
  if(!front)actor.scale.y=.926
  const top=joint(actor,0,.827,0),steps=[]
  coat(top,style)
  const hand=G(top,.231,.426,.221)
  rod(top,[.142,.335,0],[.242,.165,.051],.073,c)
  rod(top,[.242,.165,.051],[.234,.419,.193],.058,c)
  E(hand,0,0,0,.046,.061,.052,cream,6)
  E(hand,-.035,.006,.017,.022,.039,.019,skin,5)
  const arm=joint(top,-.163,.353,0)
  R(arm,[0,0,0],[-.047,-.273,.011],.061,c,7)
  R(arm,[-.047,-.249,.008],[-.078,-.471,.064],.053,c,7)
  E(arm,-.081,-.492,.068,.035,.061,.042,skin,6)
  const handle=G(top,.231,0,.211)
  R(handle,[0,-.119,0],[0,front?1.259:1.429,0],.018,gold,6)
  for(let j=0;j<3;j++)C(handle,0,.351-j*.032,0,.022,.022,.019,wine,6)
  B(handle,0,.796,0,.073,.099,.044,front?fire:teal)
  for(const k of [-1,1]){
   const hip=joint(actor,.091*k,.82,0),knee=joint(hip,0,-footLength,0),shoe=joint(knee,0,-footLength,0)
   C(hip,0,-.19,0,.101,.074,.404,blue,7)
   C(knee,0,-.19,0,.078,.049,.419,navy,7)
   C(knee,0,-.328,0,.063,.059,.063,front?tin:ivory,7)
   E(shoe,0,-.037,.043,.066,.052,.139,navy,6)
   B(shoe,0,-.072,.064,.109,.019,.19,front?jade:wine)
   B(shoe,0,-.013,.092,.097,.024,.016,blue)
   steps.push({hip,knee,shoe,k})
  }
  return phase=>{
   const height=.827-.024*cos(2*phase),pace=front?.236:.253
   top.position.y=height
   top.rotation.z=.028*sin(phase)
   top.rotation.y=.047*cos(phase)
   arm.rotation.x=.48*cos(phase)
   // The stance foot recedes at walking speed. During recovery the ankle
   // lifts and reaches ahead. Equal-length links solve the knee bend.
   for(const {hip,knee,shoe,k} of steps){
    const t=((phase+(k>0?PI:0))/PI)%2
    const swing=Math.max(0,t-1),lift=sin(PI*swing)
    const z=pace*(t<1?1-2*t:2*swing*swing*(3-2*swing)-1)
    const down=height-.089-.107*lift
    const bend=acos(Math.min(.999,hypot(z,down)/(2*footLength)))
    hip.position.y=height;hip.rotation.x=-atan2(z,down)-bend
    knee.rotation.x=bend*2
    shoe.rotation.x=-hip.rotation.x-knee.rotation.x+.31*lift*cos(PI*swing)
   }
  }
 }
 const fore=walker(true),aft=walker(false)
 // A paper carp over cane hoops, built along +Z. Open ribs and a dark
 // mouth are visible from the far end of the street before either face is.
 const fish=joint(procession,.228,2.174,.215)
 const sections=[[-.931,.101,.122],[-.585,.227,.258],[-.133,.318,.396],[.415,.325,.418],[.718,.262,.344],[1.04,.179,.183]]
 const at=(i,j)=>{const [z,w,h]=sections[i];return [w*sin(j*PI/6),h*cos(j*PI/6),z]}
 for(let i=0;i<5;i++)for(let j=0;j<12;j++){
  const c=[saffron,fire,fire,saffron,gold,ivory,ivory,gold,saffron,fire,fire,saffron][j]
  const a=at(i,j),b=at(i,j+1),x=at(i+1,j),y=at(i+1,j+1)
  quad(fish,c,a,b,y,x)
  if(i>0&&i<4){
   const m=(v,r)=>v.map((k,n)=>k*(n===2?1:1.023)+(r&&n===2?.025:0))
   const mid=a.map((v,n)=>(v+b[n])*.5)
   quad(fish,j%3?gold:ivory,m(mid,0),m(x,0),m(y,0))
  }
 }
 const lips=G(fish,0,0,1.044)
 C(lips,0,0,0,.184,.184,.041,ivory,12).rotation.x=PI/2
 C(lips,0,0,.021,.151,.151,.017,wine,12).rotation.x=PI/2
 for(const k of [-1,1]){
  const eye=G(fish,.281*k,.092,.662,1.27*k)
  C(eye,0,0,0,.138,.138,.026,ivory,12).rotation.x=PI/2
  C(eye,0,0,.017,.088,.088,.017,navy,12).rotation.x=PI/2
  E(eye,-.022,.034,.026,.024,.024,.019,gold,6)
  R(fish,[k*.149,-.006,1.041],[k*.336,-.131,1.157],.009,ivory,4)
  R(fish,[k*.336,-.131,1.157],[k*.467,-.061,1.267],.008,gold,4)
  quad(fish,wine,[k*.264,-.086,.347],[k*.757,-.232,-.315],[k*.624,-.228,-.541],[k*.278,-.099,-.095])
  quad(fish,fire,[k*.264,-.081,.347],[k*.751,-.221,-.315],[k*.622,-.216,-.532])
 }
 quad(fish,wine,[0,.292,-.461],[0,.692,-.406],[0,.399,.432])
 quad(fish,saffron,[.004,.376,-.327],[.004,.583,-.274],[.004,.409,.276])
 const tail=joint(fish,0,0,-.91)
 for(const k of [-1,1]){
  quad(tail,fire,[0,k*.097,.16],[0,k*.539,-.707],[0,k*.223,-.68],[0,0,.019])
  quad(tail,gold,[0,k*.059,.1],[0,k*.203,-.724],[0,k*.041,-.42],[0,-k*.048,.17])
 }
 const echo=joint(fish)
 for(const k of [-1,1]){
  const x=.33*k
  quad(echo,navy,[x,.044,-.019],[x,.202,-.016],[x,.043,-.199])
  quad(echo,cream,[x,.044,-.011],[x,.17,-.009],[x,.044,.097])
  quad(echo,teal,[x,.024,-.213],[x,.024,.119],[x,-.089,.04],[x,-.086,-.137])
 }
 // The route bends before reaching each road sign. A small concession of
 // space towards the middle of the lane keeps the carriers clear of visitors.
 const radius=.853,leg=11.32,bend=PI*radius,length=leg*2+bend*2
 function footpath(s){
  s=((s%length)+length)%length
  const near=-9.747,far=near-leg
  if(s<leg)return [radius,far+s,0]
  s-=leg
  if(s<bend)return [radius*cos(s/radius),near+radius*sin(s/radius),-s/radius]
  s-=bend
  if(s<leg)return [-radius,near-s,PI]
  s-=leg
  return [-radius*cos(s/radius),far-radius*sin(s/radius),PI-s/radius]
 }
 let side=0
 move(procession,(t,dt,f)=>{
  const advance=t*.728+7.64
  const [x,z,a]=footpath(advance)
  let give=0
  if(f.eye){
   const w=Math.max(0,Math.min(1,(3.61-Math.abs(f.eye.z-z))/1.85))
   let dx=x-f.eye.x
   if(Math.abs(dx)<.986){
    let k=Math.sign(dx)||1
    if(Math.abs(f.eye.x+k*.986)>1.375)k=-k
    give=(k*.986-dx)*w*w*(3-2*w)
   }
  }
  side+=f.reduce?give-side:(give-side)*Math.min(1,dt*5.2)
  procession.position.set(x+side,0,z);procession.rotation.y=a
  const phase=advance/.944*TAU
  fore(phase);aft(phase+.279)
  fish.rotation.x=.017*cos(phase)+.033*sin(t*2.43)
  fish.position.y=2.174+.022*cos(phase*2.03)
  tail.rotation.y=.45*sin(t*(f.gifts?.radio?4.44:2.94))
  echo.visible=!!(f.gifts?.tides||f.fixes?.ice)
 })
 // A sleeping tide brings up other people's minutes. A hand-operated
 // davit lifts an open trap periodically. The cylinder caught in the net
 // turns out to be another copy of the clock at the ice stall.
 // The reel and fisher stand on the stone quay. Its spar clears the
 // 1.02 m rail before the rope drops into open water, 0.8 m off the wall.
 const rail=G(root,15.114,0,-8.044,PI/2),winch=G(rail,-.33,0,.272)
 C(winch,0,.05,0,.106,.13,.096,navy,10)
 for(const k of [-1,1]){
  R(winch,[0,.439,0],[k*.129,.08,0],.018,blue)
  C(winch,k*.125,.044,0,.032,.032,.079,tin,6)
 }
 C(winch,0,.712,0,.038,.053,1.408,blue,8)
 R(winch,[0,1.365,-.079],[0,1.773,1.057],.029,saffron,6)
 R(winch,[0,1.087,.015],[0,1.763,1.03],.016,navy,6)
 for(const h of [.09,.88,.935,1.246])C(winch,0,h,0,.062,.066,.049,fire,8)
 R(winch,[.02,1.775,1.03],[-.02,1.775,1.03],.059,navy,9)
 const reel=joint(winch,.036,1.289,.027)
 R(reel,[-.048,0,0],[.076,0,0],.087,navy,10)
 R(reel,[.065,0,0],[.087,0,0],.134,fire,10)
 R(reel,[.099,0,0],[.105,.122,0],.019,wine)
 R(reel,[.092,.119,0],[.156,.119,0],.024,ivory)
 R(winch,[.018,1.367,.091],[.003,1.828,1.029],.005,cream)
 const line=joint(rail,-.33,1.778,1.361)
 C(line,0,-.5,0,.006,.006,1,cream,5)
 const trap=joint(rail,-.33,0,1.361)
 for(const k of [-1,1]){
  R(trap,[0,0,0],[k*.247,-.217,0],.009,cream)
  R(trap,[0,0,0],[0,-.217,k*.241],.009,tin)
 }
 for(let j=0;j<12;j++){
  const a=j*TAU/12,b=(j+1)*TAU/12
  const p=(x,h)=>[.252*sin(x),h,.252*cos(x)]
  for(const h of [-.214,-.515])R(trap,p(a,h),p(b,h),.013,teal,4)
  R(trap,p(a,-.215),p(b,-.511),.006,tin,4)
  R(trap,p(a,-.513),p(b,-.215),.006,tin,4)
 }
 C(trap,0,-.511,0,.255,.25,.016,blue,12)
 const dial=G(trap,0,-.354,-.045,PI-.31)
 dial.rotation.x=-.36;dial.rotation.z=-.66
 C(dial,0,0,0,.157,.157,.085,fire,12).rotation.x=PI/2
 C(dial,0,0,.047,.134,.134,.012,cream,12).rotation.x=PI/2
 for(let i=0;i<12;i++)B(dial,.107*sin(i*PI/6),.107*cos(i*PI/6),.056,.012,.023,.004,navy).rotation.z=-i*PI/6
 R(dial,[0,0,.06],[.08,.031,.06],.009,navy)
 R(dial,[0,0,.06],[-.024,.084,.06],.008,navy)
 const fisher=G(rail,.196,0,-.014,-.382)
 // The mounting has a milled sheave with the line at its tangent.
 for(const i of [-1,1])R(winch,[i*.019,1.775,1.03],[i*.034,1.775,1.03],.056,blue,12)
 R(winch,[-.04,1.775,1.03],[.04,1.775,1.03],.014,gold)
 const body=joint(fisher,0,.807,0)
 const face34=coat(body,'straw')
 move(face34,()=>{})
 body.rotation.order='YXZ'
 for(const k of [-1,1]){
  const foot=G(fisher,.13*k,0,.073*k,.097*k)
  R(foot,[0,.137,0],[0,.427,.068],.069,blue)
  R(foot,[0,.414,.068],[-k*.049,.828,-k*.051],.091,navy)
  E(foot,0,.079,.065,.081,.078,.146,navy,7)
  C(foot,0,.164,0,.078,.08,.082,wine,7)
 }
 // Oilskin with a tied apron, worn brightest at the edges.
 F(body,[[-.143,.379,-.089],[.143,.379,-.089],[.16,.014,-.138],[-.163,.009,-.131]],wine)
 R(body,[-.164,.306,-.079],[.123,.076,-.154],.017,gold)
 R(body,[.164,.306,-.079],[-.124,.076,-.154],.017,gold)
 const sleeve=joint(body,.139,.352,0)
 R(sleeve,[0,0,0],[.067,-.209,.078],.071,saffron)
 R(sleeve,[.065,-.209,.07],[.014,-.349,.26],.061,wine)
 E(sleeve,.014,-.349,.254,.046,.049,.055,cream,6)
 // Bind the mitten to the turning grip, solving the sleeve from a fixed
 // upper and lower arm. All positions are in the rail's local frame.
 const upper=joint(rail),lower=joint(rail)
 C(upper,0,.5,0,.066,.085,1.03,saffron,8)
 C(lower,0,.5,0,.046,.064,1.045,fire,8)
 C(lower,0,.84,0,.054,.057,.11,wine,8)
 E(lower,0,0,0,.062,.183,.062,fire,8)
 E(reel,.151,.119,0,.047,.047,.05,cream,7)
 const V=THREE.Vector3,up=new V(0,1,0),shoulder=new V(),elbow=new V(),wrist=new V(),along=new V(),armBend=new V()
 function fitArm(){
  const a=body.rotation.x,b=fisher.rotation.y+body.rotation.y
  shoulder.set(.196-.14*cos(b)+.343*sin(a)*sin(b),.807+.343*cos(a),-.014+.14*sin(b)+.343*sin(a)*cos(b))
  wrist.set(-.143,1.289+.119*cos(reel.rotation.x),.299+.119*sin(reel.rotation.x))
  along.subVectors(wrist,shoulder)
  const half=along.length()*.5
  along.normalize()
  armBend.set(-.54,-1,0)
  armBend.addScaledVector(along,-armBend.dot(along)).normalize()
  elbow.lerpVectors(shoulder,wrist,.5).addScaledVector(armBend,Math.sqrt(Math.max(0,.309**2-half**2)))
  upper.position.copy(shoulder);lower.position.copy(elbow)
  upper.scale.y=lower.scale.y=.309
  upper.quaternion.setFromUnitVectors(up,along.subVectors(elbow,shoulder).normalize())
  lower.quaternion.setFromUnitVectors(up,along.subVectors(wrist,elbow).normalize())
 }
 const tub=G(rail,.83,0,.057)
 C(tub,0,.176,0,.202,.171,.342,teal,10)
 C(tub,0,.332,0,.216,.211,.044,tin,10)
 C(tub,0,.356,0,.192,.192,.014,navy,10)
 for(let j=0;j<3;j++)E(tub,.051*cos(j*2.1),.382,.088*sin(j*2.1),.08,.044,.106,j?cream:saffron,6)
 // Let the net hang high while he looks over his shoulder. The longer
 // inspection on a misty morning costs time, never length of line.
 let last34=0,turn34=0
 move(rail,(t,dt,f)=>{
  const sky=typeof weather34==='function'?weather34(f):'clear'
  const step=Math.max(0,Math.min(t-last34,.65))
  last34=t
  const top=Math.max(0,sin(turn34))**5
  turn34+=step*((f.cityDay||1)%2?.636:.545)*(1-(sky==='mist'?.82:sky==='wind'?.33:.61)*top)
  const lift=.5+.5*sin(turn34)
  const checking=f.reduce?0:Math.max(0,sin(turn34+.035))**6
  body.rotation.y=.32*checking
  face34.rotation.y=-.18+checking*(f.focus==='rings34'?1.564:1.203)
  face34.rotation.x=.228+.213*checking
  const y=-1.42+2.51*lift
  trap.position.y=y;trap.rotation.y=.21*sin(t)
  line.scale.y=1.778-y
  reel.rotation.x=lift*19.96
  body.rotation.x=.026+.051*(1-lift)
  sleeve.rotation.x=.036+.046*cos(lift*19.96);fitArm()
 })
}
