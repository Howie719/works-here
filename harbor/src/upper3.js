// The High Pier circuit. Coordinates are shared by navigation, the folded
// map, stair treads, the two outer parapets and the door to the darkroom.
// The east bank is assembled in a local frame. All external queries
// (including the paper guide) share these same world-space coordinates.
const upper31East=48
const upper31Bank=[
 [52.26,8.75,56,11.25,0,0,'x'],[56,5,66,15,0,0,'x'],
 [52.26,-52.25,56,-49.75,0,0,'x'],[56,-60,62,5,0,0,'x'],
 [62,-29,67.4,-25,0,2.8,'x'],[67.4,-29,68.3,-25,2.8,2.8,'x'],
 [68.3,-29,73.7,-25,2.8,5.6,'x'],[73.7,-29,74.6,-25,5.6,5.6,'x'],
 [74.6,-29,80,-25,5.6,8.4,'x'],[80,-36,96,-19,8.4,8.4,'x'],
 [80,-19,84.5,-14.8,8.4,5.6,'z'],[80,-14.8,84.5,-14.1,5.6,5.6,'z'],
 [80,-14.1,84.5,-9.9,5.6,2.8,'z'],[80,-9.9,84.5,-9.2,2.8,2.8,'z'],
 [80,-9.2,84.5,-5,2.8,0,'z'],[80,-5,84.5,-2,0,0,'x'],
 [62,-8,80,-2,0,0,'x'],[69,-24,75,-8,0,0,'z'],[62,-60,74,-36,0,0,'x']
]
const rain31Ground=[
 [52.56,-62.25,56,-59.75,0,0,'x'],[56,-73,65,-48,0,0,'x'],
 [65,-68,73,-64,0,3.6,'x'],[65,-56,73,-52,0,3.6,'x'],
 [73,-73,79,-48,3.6,3.6,'x']
]
const upper3Ground=[
 ...upper31Bank.map(([x,z,X,Z,...h])=>[x+upper31East,z,X+upper31East,Z,...h]),
 ...rain31Ground
]
const upper3Places=[
 ['boil','First rice',66.8,-2.69,Math.PI,1.29,2.8],
 ['returner','Half landing',73.57,-17.64,0,1.35,2.4],
 ['dryroom','Darkroom',72,-23.1,0,1.34,2.2],
 ['ridge','The two piers',80.47,-22.1,Math.PI/2,1.384,2.4],
 ['switchback','Backspin',93.7,-27.35,-Math.PI/2,1.04,3.4],
 ['film3','Second showing',67.25,-45.25,0,1.229,2.75]
].map(([id,label,x,...rest])=>[id,label,x+upper31East,...rest]).concat([
 ['eaves3','The last peg',59.55,-70.28,0,1.319,2.57],
 ['basin3','The tide lever',63.5,-60.4,-Math.PI/2,1.036,2.64],
 ['measure3','The water clock',73.65,-60.4,Math.PI/2,1.211,2.42]
])
const upper31WorkingSides=upper3Places.filter(([id])=>['film3','eaves3','basin3','measure3'].includes(id))
const upper3Stops=[
 [58.285,5.02,58.69,8.49],[58.285,11.51,58.69,14.98],
 [58.32,4.77,66,5.25],[59.745,5.16,64.247,5.91],[64.42,8.33,65.83,11.6],
 [60.11,13.42,63.87,14.94],[58.4,14.79,66,15],[65.78,5,66,15],[56,13.84,56.19,14.16],[56.1,4.68,56.18,5.36],
 [56,-49.94,56.366,-49.72],[56,-52.28,56.366,-52.06],
 [66.776,-45.703,67.724,-44.79],[62.645,-56.73,71.855,-55.32],
 [62.1,-50.47,65.19,-49.88],[69.31,-50.47,72.4,-49.88],
 [62.1,-48.05,65.19,-47.46],[69.31,-48.05,72.4,-47.46],
 [56.225,-39.885,56.766,-36.74],[73.37,-43.57,74,-39.51],
 [61.15,-34.82,62,-30.73],[56.15,-22.58,56.93,-19.15],
 [60.95,-16.04,62,-14.85],[58.73,3.85,62,5],
 [64.49,-3.57,69.01,-2],[69.04,-15.96,69.5,-13.46],
 [69,-18.34,70.73,-17.56],[73.2,-18.34,75,-17.56],[70.28,-24,73.72,-22.93],
 [80,-23.95,80.92,-20.25],[93.44,-27.98,94.583,-26.71],
 [95.32,-28,96,-26.70],[87.1,-19.89,91.4,-19],[94.86,-35.85,95.95,-34.82],
 [80.25,-35.78,81.25,-34.88]
]
const rain31Stops=[
 [56.16,-62.24,56.58,-62],[56.16,-59.98,56.58,-59.74],
 [56.48,-71.699,62.67,-70.08],[56.56,-70.1,56.74,-68.43],[62.39,-70.1,62.57,-68.43],
 [56.34,-54.76,56.94,-51.37],[60,-49.13,63.17,-48.18],
 [63.83,-64,65,-56],[63.23,-60.94,64,-59.86],[73.25,-60.92,73.982,-59.88],
 [76.92,-72.86,78.92,-70.45],[76.31,-50.64,78.85,-48.16],
 [78.166,-64.22,78.86,-60.64]
]
function upper3Floor(x,z){
 for(const g of upper3Ground)if(x>=g[0]&&x<=g[2]&&z>=g[1]&&z<=g[3])return g
}
function upper3Height(x,z){
 const g=upper3Floor(x,z)
 if(!g||g[4]===g[5])return g?.[4]??0
 const j=g[6]==='x'?0:1
 return g[4]+(g[5]-g[4])*((j?z:x)-g[j])/(g[j+2]-g[j])
}
function upper3Free(x,z,boat={}){
 if(!Number.isFinite(x+z)||x<52.56||x>144||z< -73||z>15||!upper3Floor(x,z))return false
 const rain=x<80,start=rain?52.56:100.26
 // A ramp meets each finger pier at the same level. Retain the full width
 // at the joint, but check both shoulders even when stepping off the ship.
 const stub=x<start+.68&&(rain?Math.abs(z+61):Math.min(Math.abs(z-10),Math.abs(z+51)))<.68
 const h=upper3Height(x,z)
 for(let u of [-.27,.27])for(let v of [-.27,.27]){
  const a=stub?Math.max(start,x+u):x+u,b=z+v
  if(!upper3Floor(a,b)||Math.abs(upper3Height(a,b)-h)>.22)return false
 }
 if(rain){
  if(x>64.73&&x<73.27)for(const k of [-66,-54]){
   const off=Math.abs(z-k)
   if(off<2.28&&off>1.608)return false
  }
  for(const [a,b,c,d] of rain31Stops)if(x>a-.242&&x<c+.242&&z>b-.242&&z<d+.242)return false
  return true
 }
 x-=upper31East
 // Solid treads have a rail running down both sides, even by the landing.
 if(x>61.73&&x<80.27&&z< -24.7&&z> -29.3&&Math.abs(z+27)>1.6)return false
 if(z< -4.74&&z> -19.26&&x>79.73&&x<84.77&&Math.abs(x-82.25)>1.85)return false
 if(z< -4.7&&z> -8&&x>79.71&&x<80.31)return false
 if(x>=69&&x<=75&&z< -17.5&&z>= -24&&!boat.darkroom)return false
 // The heating box on the back wall is not a second passage.
 for(const [a,b,c,d] of upper3Stops)if(x>a-.24&&x<c+.24&&z>b-.24&&z<d+.24)return false
 return true
}
function upper3Sight(x,z,X,Z,boat={}){
 if(!upper3Floor(X,Z))return true
 if(!upper3Floor(x,z))return false
 // Don't operate the projector from the screen or reach through the
 // clockwork and its protective masonry from the lower path.
 for(const [id,,u,v,yaw] of upper31WorkingSides){
  if(Math.abs(X-u)+Math.abs(Z-v)>.01)continue
  const depth=(x-u)*Math.sin(yaw)+(z-v)*Math.cos(yaw)
  if(depth<(id==='film3'?-.38:0))return false
 }
 const h=upper3Height(x,z)
 if(Math.abs(h-upper3Height(X,Z))>1)return false
 const steps=Math.ceil(Math.hypot(X-x,Z-z)/.1)
 for(let i=1;i<steps;i++){
  const a=x+(X-x)*i/steps,b=z+(Z-z)*i/steps
  if(!upper3Floor(a,b)||Math.abs(upper3Height(a,b)-h)>1.2)return false
  if(a>106.285&&a<106.69&&b>5&&Math.abs(b-10)>1.505)return false
  if(a>117&&a<123&&Math.abs(b+17.96)<.196&&(!boat.darkroom||a<118.73||a>121.2))return false
 }
 return true
}
function upper3Action(id,d,ctx,cmd=''){
 const {glance,button,showHint,play,saveShore,leavePage}=ctx
 const b=d.boat??={}
 const key=(name,icon,label)=>button('upper-'+name,reach22(icon),'class="verb23" aria-label="'+label+'"')
 const offer=(msg,acts='')=>glance('upper',msg,acts)
 const back=(msg,sound)=>{if(sound)play(sound);saveShore();leavePage();if(msg)showHint(msg,3100)}
 // The same two punched scraps can carry a sail in either direction.
 // Their folds reappear in the projection at High Pier, even after a save.
 if(id==='eaves3'){
  if(cmd==='sail'||cmd==='wing'){
   b.fold31=cmd
   return back('','paper')
  }
  const shape=(name,label,path)=>button('upper-'+name,
   '<svg class="reach22" viewBox="-2 -2 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+path+'"/></svg>',
   'class="verb23" aria-label="'+label+'"')
  return offer(b.fold31?'The creases still hold.':'Two tickets under one peg.',
   shape('sail','Fold the tickets into boats','M2 13L26 13L21 21H7ZM8 13L14 4L20 13M7 21L14 13L21 21M4 25L23 24')+
   shape('wing','Fold the tickets into fans','M14 21L1 13Q4 3 14 4Q24 3 27 13ZM6 7L14 21L22 7M14 4V24M11 23L14 21L17 23'))
 }
 if(id==='basin3'||id==='film3'){
  const film=id==='film3',which=film?'reel31':'sluice31'
  b[which]=b[which]===1?-1:b[which]===-1?0:1
  if(film&&b[which]&&b.fold31)b.showing31=b.fold31
  return back('',b[which]?which:'switch')
 }
 if(id==='measure3'){
  b.clock31=((b.clock31||0)+1)%3
  return back('', 'switch')
 }
 if(id==='returner'){
  if(b.darkroom)return back('A landing between floors.')
  if(cmd==='rotate'){b.liftSlot=((b.liftSlot||0)+1)%5;play('switch');saveShore()}
  if(cmd==='raise'&&b.liftSlot===2){b.darkroom=true;return back('','hinge')}
  if(cmd==='raise')play('lock')
  return offer(cmd==='raise'?'The notch slips past the catch.':'The lift stops between floors.',key('rotate','turn','Turn the dial')+key('raise','lift','Lift the shutter'))
 }
 if(id==='dryroom'){
  if(!b.darkroom)return
  if(cmd==='slide'){b.exposed=!b.exposed;return back(b.exposed?'Two piers. No street.':'','drawer')}
  return offer(b.exposed?'The old crossing.':'A strip of glass.',key('slide','lift',b.exposed?'Lower the slide':'Raise the slide'))
 }
 if(id==='boil'){
  const now=d.minute||0
  if(now<300||now>=1100)return back('05:00 – 18:20')
  b.porridgeDay=d.cityDay;b.withGinger=!!ctx.late;saveShore()
  if(cmd==='eat'){b.bowlEmpty=d.cityDay;return back(b.withGinger?'More ginger today.':'Still warm.','kettle')}
  const seen=b.bowlEmpty===d.cityDay
  return offer(seen?'“Keep the spoon.”':d.tube3&&d.cityDay>d.tube3?'“The busker cuts me a length for every new pot.”':b.withGinger?'“Missed the boat. Ginger today.”':d.visits?.wash?'“Dry by the first boat.”':'“Just off the boat.”',seen?'':key('eat','take','Take a bowl'))
 }
 if(id==='switchback'){
  // A moving spring behind the ball. Strike at centre for a clean bank.
  const now=performance.now()
  if(b.bankEpoch===performance.timeOrigin&&now-b.bankMs<1810)return back('')
  b.bankMs=now;b.bankEpoch=performance.timeOrigin
  const offset=(d.reduce||ctx.reduce)?0:Math.sin(b.bankMs*.00223)
  b.bankAim=offset
  if(Math.abs(offset)<.26)b.banked=1+(b.banked||0)
  return back('', 'bank3')
 }
}

// The same small man on both shores. The cap is home-made. Its loose edge
// shades his eyelids when he's asleep and catches on the ear when he stirs.
function upper3Cook(H,parent,x,y,z,ry=0,laundry=false){
 const {group:G,box:B,cyl:C,ball:E,torus:O,face:F,rod:R,move:M}=H
 const ink='#132539',denim='#2b525e',jean='#51727b',coral='#dc6849',orange='#f69e54',cream='#f1dcb1',skin='#cf8054',sand='#eba471',wine='#7a4240',palm='#416a64',hair='#2a3035'
 const man=G(parent,x,y,z,ry),sides=[-1,1]
 const wire=(p,a,b,r,c)=>R(p,a,b,r,c,7)
 const posture=laundry?.23:0
 const hip=G(man,0,.88-posture,0)
 for(const side of sides){
  if(laundry){
   B(man,side*.17,.216,-.116,.064,.46,.066,denim)
   B(man,side*.17,.216,.164,.064,.46,.066,denim)
  }
  const knee=[side*.167,.44,laundry?.358:.038],foot=[side*.148,.141,laundry?.351:-.021]
  wire(man,[side*.118,.878-posture,-.009],knee,.113,ink)
  wire(man,knee,foot,.09,denim)
  E(man,knee[0],knee[1],knee[2],.113,.134,.116,denim,8)
  E(man,foot[0],.087,foot[2]+.032,.113,.085,.17,ink,8)
  B(man,foot[0],.031,foot[2]+.02,.182,.057,.278,hair)
  B(man,foot[0],.14,foot[2]+.117,.116,.03,.056,jean)
 }
 if(laundry)B(man,0,.46,.019,.504,.084,.398,coral)
 E(hip,0,-.03,-.007,.214,.149,.154,ink,8)
 const chest=G(hip,0,.031,.002)
 C(chest,0,.153,0,.233,.215,.448,jean,9).scale.z=.164
 E(chest,0,.327,0,.268,.141,.172,jean,8)
 const apron=[[-.09,.39,.139],[.133,.37,.145],[.229,-.32,.218],[-.204,-.33,.212]]
 F(chest,apron,denim)
 F(chest,[[-.197,-.29,.211],[.226,-.28,.218],[.228,-.25,.216],[-.184,-.258,.21]],palm)
 F(chest,[[-.073,.087,.182],[.086,.099,.18],[.076,-.062,.198],[-.067,-.06,.2]],jean)
 wire(chest,[.04,.068,.184],[.02,.15,.193],.011,orange)
 C(chest,0,.434,0,.087,.113,.115,skin,8)
 for(const n of sides){
  const elbow=[n*.313,.137,.128],hand=[n*.132,.114,laundry?.319:.36]
  wire(chest,[n*.201,.327,.008],elbow,.088,palm)
  wire(chest,elbow,[n*.295,.145,.18],.09,cream)
  wire(chest,elbow,hand,.06,skin)
  E(chest,...hand,.062,.059,.058,sand,8)
  for(let j=-1;j<=1;j++)wire(chest,[hand[0]-.035,.11+j*.019,hand[2]+.035],[hand[0]+.022,.108+j*.015,hand[2]+.042],.011,sand)
  wire(chest,[n*.08,.398,.129],[n*.124,.434,-.029],.016,denim)
 }
 if(!laundry){
  wire(chest,[.134,.154,.369],[.206,.057,.492],.015,cream)
  E(chest,.206,.06,.494,.039,.053,.043,palm,7)
 }
 // A salmon work towel with a darned corner. Also visible across the street.
 O(chest,0,.427,0,.115,.039,coral,10).rotation.x=1.46
 B(chest,-.123,.299,.174,.089,.292,.037,coral).rotation.z=-.041
 B(chest,-.117,.188,.196,.086,.009,.026,cream)
 B(chest,-.083,.206,.199,.014,.013,.018,orange)
 const face=G(chest,0,.579,.004)
 E(face,0,.01,.004,.15,.195,.143,hair,10)
 E(face,0,-.032,.045,.143,.152,.131,skin,10)
 F(face,[[-.103,-.04,.148],[-.066,-.109,.127],[.021,-.154,.113],[.081,-.103,.137],[.119,-.039,.134],[.036,.086,.157],[-.077,.062,.152]],sand)
 F(face,[[0,-.023,.186],[-.027,-.071,.19],[.025,-.061,.204]],skin)
 F(face,[[0,-.019,.175],[.022,-.07,.197],[.037,-.058,.154]],wine)
 wire(face,[-.035,-.109,.147],[.023,-.107,.151],.006,wine)
 for(const side of sides){
  E(face,.14*side,-.04,.016,.026,.047,.025,skin,7)
  wire(face,[side*.117,.067,.051],[side*.138,-.027,.053],.017,'#82878a')
  wire(face,[side*.034,-.009,.168],[side*.092,.002,.153],.009,hair)
  wire(face,[side*.036,-.042,.167],[side*.086,-.044,.16],.005,ink)
  if(!laundry)E(face,side*.061,-.041,.167,.009,.012,.006,ink,7)
  O(face,side*.066,-.04,.173,.049,.004,ink,13).scale.y=.69
 }
 wire(face,[-.023,-.03,.177],[.023,-.03,.177],.003,ink)
 C(face,.002,.121,.018,.116,.17,.138,denim,10)
 C(face,.002,.068,.018,.167,.172,.037,coral,10)
 E(face,.016,.041,.134,.155,.017,.12,ink,8)
 B(face,.035,.133,.159,.058,.039,.006,cream).rotation.z=.1
 M(man,(t,dt,f)=>{
  const open=f.minute>=300&&f.minute<1100
  man.visible=laundry?(f.minute>=1200||f.minute<270):open
  if(!man.visible)return
  chest.rotation.x=laundry?.198:.065+.053*Math.sin(t*1.48)
  face.rotation.x=laundry?.312+.054*Math.sin(t*.8):.197+.073*Math.sin(t*1.486)
  face.rotation.y=laundry?.172:Math.sin(t*.538)*.268
  chest.rotation.y=laundry?-.12:.087*Math.sin(t*.65)
 })
 return man
}
function paintUpper3(H){
 const {root,group:G,box:B,cyl:C,rod:R,ball:E,torus:O,face:F,line:L,sign:S,move:M}=H
 const Q=G(root,upper31East),pi=Math.PI,half=pi/2,ta=pi*2,{sin,cos}=Math
 let seed=3763
 const random=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296
 const sides=[-1,1],row=(n,fn)=>{for(let i=0;i<n;i++)fn(i)},pick=a=>a[Math.floor(random()*a.length)]
 const ink='#172633',tar='#233645',smoke='#385365',gray='#657077',lead='#404d5c',blue='#2e5368',lagoon='#267076',tile='#326367',aqua='#5b938d',jade='#92ab9a',milk='#d6d4ba',cream='#f8e5bf',ochre='#b48044',sand='#dba357',light='#ffd890',rust='#a65540',copper='#c76c48',oak='#835a42',rose='#c47562',lime='#8da97a',coal='#162736'
 // Rectangles on a facade are kept planar. Only corners, sills, balconies
 // and the reach of the hand require a return surface.
 function face(p,x,y,z,w,h,c){F(p,[[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z]],c)}
 function mat(p,x,y,z,w,h,c){F(p,[[x-w/2,y,z-h/2],[x-w/2,y,z+h/2],[x+w/2,y,z+h/2],[x+w/2,y,z-h/2]],c)}
 function rod(p,a,b,r,c){return R(p,a,b,r,c,5)}
 function lamp(p,x,y,z,dist=.36){
  const v=G(p,x,y,z)
  rod(v,[0,0,0],[0,-dist,0],.015,ink)
  C(v,0,-dist-.06,0,.08,.197,.153,lagoon,9)
  C(v,0,-dist-.14,0,.197,.197,.023,sand,9)
  E(v,0,-dist-.154,0,.07,.093,.075,light,7)
 }
 function plank(x,z,w,d,base=Q){
  B(base,x,-.21,z,w,.417,d,tar)
  row(19,i=>B(base,x+(i-9)*w/19,-.053,z,w/19-.009,.106,d,pick([oak,'#6b5547','#7c6354'])))
  for(const n of sides){
   row(3,i=>{C(base,x+(i-1)*(w-.4)/2,-1,z+n*(d/2-.095),.117,.139,1.997,ink,7)})
  }
 }
 function rail(a,b,n,c=tar,rise=0,h=1.06,base=Q){
  const [x,y,z]=a,dx=b[0]-x,dz=b[2]-z
  for(let i=0;i<=n;i++){
   const u=i/n,Y=y+u*rise
   B(base,x+dx*u,Y+h/2-.04,z+dz*u,.075,h+.104,.075,c)
   if(n>4)B(base,x+dx*u,Y+.081,z+dz*u,.11,.167,.114,smoke)
  }
  for(let k of [.28,.62,1])rod(base,[x,y+k*h,z],[x+dx,y+rise+k*h,z+dz],k===1?.047:.021,k===1?sand:c)
 }
 function cord(p,a,b,dip,color,n=10){
  const line=[]
  row(n+1,i=>{const q=i/n;line.push(a.map((f,j)=>f+q*(b[j]-f)-(j===1?q*(1-q)*4*dip:0)))})
  L(p,line,color)
 }
 function print(p,x,y,z,w,h,txt,bg,fg,faceFont='Pier',tilt=0){
  B(p,x,y,z,w+.05,h+.05,.051,ink)
  const s=S(p,x,y,z+.03,w,h,(g,W,V)=>{
   g.fillStyle=bg;g.fillRect(0,0,W,V)
   g.textAlign='center';g.textBaseline='middle';g.fillStyle=fg
   g.font=''+Math.floor(V*.81)+'px '+faceFont
   g.fillText(txt,W*.5,V*.54,W*.9)
   row(800,i=>{g.fillStyle=i%2?'#10252c39':'#ead2b529';g.fillRect(random()*W,random()*V,1+random()**4*12,random()*1.9+.15)})
  },Math.min(560,Math.round(144*w/h)),144)
  s.rotation.z=tilt
 }
 function paved(a,b,c,d,base=Q){
  const m=(a+c)/2,n=(b+d)/2
  B(base,m,-1.25,n,c-a,2.46,d-b,ink)
  const l=Math.ceil((c-a)*.91),k=Math.ceil((d-b)*.69),dx=(c-a)/l,dz=(d-b)/k
  row(l,i=>row(k,j=>mat(base,a+(i+.5)*dx,-.002,b+(j+.5)*dz,dx-.009,dz-.01,pick(['#455461','#465562','#415260','#505d66','#445260']))))
  for(let j=b+.46;j<d;j+=1.34){
   const y=b+random()*(d-b)
   for(let i=0;i<6;i++)mat(base,a+.13+random()*(c-a-.38),.002,y,.14+random()*.36,.027,pick([tar,gray,smoke]))
  }
 }
 // The two staircases climb along different axes. The support blocks are
 // solid to below the waterline, including under the flat half landings.
 function flight(g,base=Q){
  const [a,b,c,d,lo,hi,axis]=g,A=axis==='x',n=hi===lo?1:Math.abs(hi-lo)>3?20:16
  const dx=A?(c-a)/n:c-a,dz=A?d-b:(d-b)/n
  const h=(hi-lo)/n
  row(n,i=>{
   const x=a+dx*(A?i+.5:.5),z=b+dz*(A?.5:i+.5),y=lo+h*(i+.5)
   B(base,x,y/2-1,z,dx,y+2,dz,i%3===0?'#4e626e':'#4b5d68')
   if(n===1)return
   const edgeX=A?x-dx*.412:x,edgeZ=A?z:z+dz*.393
   mat(base,edgeX,y+.004,edgeZ,A?.039:dx-.08,A?dz-.08:.048,i%4===0?milk:jade)
   for(const side of sides){
    const u=A?x:x+side*(dx/2-.086),v=A?z+side*(dz/2-.086):z
    B(base,u,y+.031,v,A?dx:.169,.084,A?.169:dz,smoke)
   }
  })
  for(let s of sides){
   const X=A?a:(a+c)/2+(c-a-.28)*s/2,Z=A?(b+d)/2+(d-b-.28)*s/2:b
   rail([X,lo,Z],[A?c:X,hi,A?Z:d],n===1?1:4,blue,hi-lo,1.06,base)
  }
 }
 plank(54.135,-51,3.75,2.5)
 for(let sign of sides){
  rail([52.33,0,-51+1.2*sign],[55.99,0,-51+1.2*sign],3)
  rail([52.33,0,-51+1.2*sign],[52.33,0,-51+.95*sign],1)
 }
 paved(56,-36,62,5)
 paved(62,-8,80,-2)
 paved(69,-24,75,-8)
 paved(80,-5,84.5,-2)
 for(let i of [4,5,6,7,8,10,11,12,13,14])flight(upper31Bank[i])
 rail([56.05,0,-59.95],[56.05,0,-52.2],6)
 rail([56.05,0,-49.8],[56.05,0,5.02],37)
 rail([56.05,0,-59.95],[73.941,0,-59.95],11)
 // The open aisles either side of the cinema now lead onto the sound stage.
 rail([73.941,0,-59.95],[73.941,0,-54.64],4)
 rail([73.941,0,-51.92],[73.941,0,-48.88],2)
 rail([73.941,0,-46.1],[73.941,0,-36.04],7)
 for(let z=-58.74;z<4;z+=1.57){
  if(z< -49.72&&z> -52.46)continue
  B(Q,56.021,-.46,z,.227,.712,.732,blue)
  C(Q,55.94,-.946,z,.131,.171,2.21,ink,7)
  O(Q,55.867,-.638,z,.266,.079,coal,11).rotation.y=-half
 }
 // Different families plugged air coolers, planters and accordion windows
 // into the same concrete shell. Keep the external work clear of both stairs.
 const warm=['#b06d48','#c38a58','#a48666',light],cool=[smoke,blue,ink,tar,'#224a54','#2b4356']
 function shutters(p,w,shade){
  const n=Math.max(1,Math.floor(w/2.66)),span=w/n
  row(n,i=>{
   const x=((i+.5)-n/2)*span
   face(p,x,1.446,.036,span-.096,2.892,ink)
   face(p,x,1.366,.046,span-.199,2.685,shade)
   for(let j=0;j<13;j++)face(p,x,.198+j*.19,.05,span-.21,.022,ink)
   B(p,x,2.815,.138,span-.12,.15,.28,tar)
   B(p,x,.249,.073,.376,.051,.083,ink)
   if(i%2===0&&i>0)face(p,x+.3,1.697,.054,.214,.254,oak)
  })
 }
 function facade(x,z,w,h,ry,shade,street=true){
  const p=G(Q,x,0,z,ry)
  const bands=Math.floor((h-.2)/2.93)
  if(street)shutters(p,w,pick([tar,blue,tile,lead]))
  for(let j=0;j<bands;j++){
   const y=j*2.93
   B(p,0,y+2.92,.078,w,.108,.193,shade)
   if(!j&&street!==false)continue
   const n=Math.max(1,Math.floor(w/2.05)),span=w/n
   for(let i=0;i<n;i++){
    const a=((i+.5)-n/2)*span,v=y+1.54+random()*.074,lit=random()<.185
    const l=span*.388
    face(p,a,v,.017,2*l,1.573,ink)
    const hue=lit?pick(warm):pick(cool)
    for(const s of sides){
     face(p,a+l*.461*s,v,.026,l*.846,1.39,pick([hue,hue,hue,smoke]))
     if(random()<.44)face(p,a+l*.461*s,v-.3,.034,l*.85,.64,lit?ochre:lead)
    }
    face(p,a,v+.312,.043,2*l,.043,tar)
    B(p,a,v-.772,.064,2*l+.02,.113,.173,shade)
    if(random()<.264&&j>0){
     B(p,a-.178,v-.632,.221,.86,.358,.414,gray)
     face(p,a-.178,v-.632,.434,.767,.255,tar)
     for(let u=0;u<3;u++)face(p,a-.178,v-.683+u*.063,.439,.73,.016,milk)
     B(p,a-.209,v-.861,.146,.716,.049,.287,rust)
    }else if(random()<.29&&j>0){
     const rack=G(p,a,v+.785,0)
     for(const s of sides)rod(rack,[s*l,0,0],[s*l,-.05,.734],.022,tar)
     rod(rack,[-l,-.05,.689],[l,-.05,.689],.021,milk)
     for(let u of [-.43,.27]){
      const l0=u*l
      F(rack,[[l0-.248,-.047,.69],[l0+.21,-.047,.69],[l0+.172,-.842,.777],[l0-.265,-.888,.78]],pick([milk,aqua,rose,gray]))
      B(rack,l0,-.068,.697,.046,.133,.068,pick([rust,ochre,oak]))
     }
    }
   }
  }
  for(let n of sides){
   B(p,n*(w/2-.18),h/2,.061,.069,h+.004,.151,lead)
   for(let y=.122;y<=h;y+=2.93)B(p,n*(w/2-.18),y,.139,.106,.118,.062,pick([rust,jade,gray]))
  }
  return p
 }
 function block(a,b,c,d,h,shade,faces,base=true){
  const w=c-a,q=d-b,x=(a+c)/2,z=(b+d)/2
  B(Q,x,h/2-1,z,w,h+2,q,shade)
  B(Q,x,h-.08,z,w+.201,.176,q+.186,smoke)
  if(h>8){
   const tank=G(Q,x-.211,h,z-.13)
   B(tank,0,.159,0,2.055,.324,2.2,lead)
   C(tank,0,.913,0,.85,.828,1.35,tile,11)
   C(tank,0,1.571,0,.899,.863,.133,tar,11)
   for(let j of [.38,1.17,1.43])C(tank,0,j,0,.885,.885,.041,j===1.17?rust:jade,11)
   rod(tank,[.5,.1,.47],[.5,2.41,.47],.024,tar)
   rod(tank,[-.32,2.34,.47],[1.27,2.34,.47],.024,tar)
  }
  for(const f of faces){
   const row=f==='N'||f==='S'
   const p=facade(row?x:f==='W'?a:c,row?f==='N'?b:d:z,row?w:q,h,({N:pi,E:half,S:0,W:-half})[f],shade,base)
   if(base&&f==='W'){
    B(p,0,3.07,.517,q-.18,.142,.99,ink)
    B(p,0,3.03,1.011,q-.19,.138,.094,lagoon)
    for(let j=.64;j<q;j+=2.5)rod(p,[-q*.5+j,3.088,.998],[-q*.5+j,3.601,0],.032,tar)
   }
  }
 }
 // Northern row deliberately terraced below the view of the old town.
 block(62,-36,68.8,-29,6.15,lagoon,'WN')
 block(68.8,-36,74.35,-29,6.22,smoke,'N',false)
 block(74.35,-36,80,-29,8.34,lead,'N',false)
 block(62,-25,69,-16.56,9.14,tile,'WE')
 block(62,-16.56,69,-8,15.21,smoke,'WSE')
 block(75,-25,80,-18.5,4.03,blue,'W')
 block(75,-18.5,80,-8,12.28,lead,'WS')
 block(62,-2,71,5,9.32,'#535266','W')
 block(71,-2,78.75,5,15.1,blue,'NS')
 block(78.75,-2,84.5,5,9.48,lagoon,'NS')
 block(84.5,-19,96,-2,12.04,tar,'ES')
 facade(66.5,-2,9,9.32,pi,'#535266',null)
 for(const x of [63.17,70.045])shutters(G(Q,x,0,-2,pi),x<65?2.292:1.866,lead)
 const vent=G(Q,84.483,1.83,-3.614,-half)
 B(vent,0,-.262,0,2.712,3.144,.064,blue)
 for(let j=0;j<8;j++)for(let i=0;i<7;i++){
  const a=(i-3)*.352,b=(j-3.5)*.357-.27
  F(vent,[[a-.167,b,.036],[a,b+.166,.036],[a+.167,b,.036],[a,b-.166,.036]],pick([ink,tar,lead]))
  rod(vent,[a-.127,b-.06,.046],[a+.08,b+.115,.046],.012,tile)
 }
 B(vent,0,1.208,.14,2.907,.119,.31,tile)
 // Flush cheek walls alongside the flights. No standard window rack or
 // balcony protrudes through the sloping profile at a different elevation.
 function cheek(x,z,rot,width,h,a,b){
  const p=G(Q,x,0,z,rot),n=Math.ceil(width/1.3)
  row(n,i=>{
   const d=(i+.5)*width/n-width*.5,t=(i+.5)/n,y=Math.min(h-.21,a+t*(b-a)+1.1)
   if(y>.6){
    face(p,d,y/2,.018,width/n-.016,y,pick([blue,tile,smoke,tar]))
    face(p,d,y-.123,.024,width/n-.016,.058,aqua)
   }
   if(y+1.76<h){
    B(p,d,y+1.02,.006,.745,1.274,.043,ink)
    face(p,d,y+1.02,.03,.67,1.19,pick([smoke,tar,blue,gray,ochre]))
    face(p,d,y+.755,.033,.743,.059,ink)
    face(p,d,y+1.02,.035,.032,1.22,ink)
    B(p,d,y+.378,.065,.928,.064,.145,lead)
   }
  })
 }
 cheek(71,-29,0,18,6.1,0,8.4)
 cheek(65.5,-25,pi,7,8.9,3.2,0)
 cheek(77.5,-25,pi,5,3.9,8.4,5.92)
 cheek(84.5,-11.93,-half,14.11,11.81,8.4,0)
 cheek(80,-13.16,half,10.63,12.02,2.2,8.14)
 // A long, solid concrete parapet at the edge of the stepped wall, then
 // a second sloping section where the factory roof drops below the stairs.
 for(let [x,z,w,h,d] of [[71.98,-25.02,6.06,5.618,.146],[80,-18.78,.14,8.403,.52]]){
  B(Q,x,h/2,z,w,h,d,tar)
 }
 // A shop not yet awake, a row of mail slots and two peeling drying tables.
 function bench(x,y,z,w,ry=0,base=Q){
  const m=G(base,x,y,z,ry)
  for(const s of sides){
   B(m,s*(w/2-.233),.225,0,.087,.46,.462,ink)
   B(m,s*(w/2-.233),.63,-.183,.064,.64,.073,ink).rotation.x=-.076
  }
  for(const j of [0,1,2,3])B(m,0,.467,j*.125-.18,w,.062,.114,j===3?ochre:oak)
  for(const j of [0,1])B(m,0,.721+j*.158,-.222,w,.142,.069,j?oak:rust)
 }
 bench(56.511,0,-20.853,3.36,half)
 const shelter=G(Q,61.5,0,-32.78,-half)
 B(shelter,0,.142,0,4.061,.277,.78,tar)
 B(shelter,0,1.258,-.023,3.815,2.005,.523,blue)
 for(let j=0;j<4;j++)for(let i=0;i<8;i++){
  const x=.455*(i-3.5),y=.554+j*.421
  B(shelter,x,y,.244,.425,.378,.073,pick([lagoon,smoke,blue,tile]))
  face(shelter,x,y+.041,.282,.237,.043,ink)
  if(random()>.49)face(shelter,x,y-.019,.288,.167,.126,pick([milk,cream,rose]))
 }
 print(shelter,0,2.142,.271,2.854,.286,'POSTE RESTANTE',tile,milk,'WharfMono')
 for(let j=0;j<3;j++){
  B(Q,59.364+j*.913,.376,4.507,.846,.765,.774,tar)
  for(let i=0;i<6;i++)B(Q,59.364+j*.913,.104+i*.123,4.087,.852,.094,.055,pick([oak,ochre,oak]))
 }
 const arch=G(Q,61.48,0,-15.443,-half)
 C(arch,0,.442,0,.51,.443,.874,lagoon,11)
 C(arch,0,.868,0,.535,.534,.044,aqua,11)
 C(arch,0,.875,0,.433,.434,.078,ink,11)
 for(let j=0;j<22;j++){
  const leaf=G(arch,0,.919,0,random()*ta)
  F(leaf,[[0,0,0],[-.13,.518,.197],[-.027,.711,.406],[.082,.463,.296]],pick([tile,lime,'#48786c',jade]))
 }
 const canopy=G(Q,56.7,0,-51,-half)
 for(const side of sides)C(canopy,side*1.16,1.545,.425,.068,.11,3.09,blue,8)
 B(canopy,0,3.116,.466,2.68,.192,1.53,lagoon)
 print(canopy,0,2.728,.583,2.3,.471,'HIGH PIER',blue,cream)
 for(const side of sides)B(canopy,side*.86,3.006,.566,.054,.34,.05,ink)
 lamp(canopy,0,3.09,.003,.145)
 // Evaporating steam, a high trolley wire and two different heights of
 // lifted blinds make a line of sight back towards the northern water.
 for(let k of [0,1,2]){
  cord(Q,[62,5.331+k*.215,-8.1],[68.25,5.82,-1.891],.437+k*.091,tar)
  cord(Q,[78.73,6.721,-7.99],[75.41,7.12+k*.21,-1.986],.416+k*.106,ink)
 }
 cord(Q,[62.04,5.07,-31],[62.03,6.884,-19.56],1.146,ink)
 cord(Q,[69,8.74,-14.21],[74.97,9.328,-12.36],1.12,ink)
 const laundry=G(Q,69.027,7.66,-10.83)
 for(const u of [0,5.94])B(laundry,u,0,0,.198,.109,.145,tar)
 for(let a of [0,5.941])rod(laundry,[a,0,0],[a,-.364,-.11],.025,tar)
 rod(laundry,[0,-.364,-.11],[5.94,-.364,-.11],.018,ink)
 for(let j=0;j<8;j++){
  const x=(j+.65)*.642,tint=pick([cream,smoke,copper,blue,milk,aqua])
  const shirt=G(laundry,x,-.371,-.11)
  F(shirt,[[-.22,0,0],[.223,0,0],[.191,-.772,-.097],[-.172,-.764,-.084]],tint)
  B(shirt,-.146,-.036,.011,.05,.117,.05,ochre)
  B(shirt,.152,-.031,.014,.049,.136,.049,oak)
  M(shirt,t=>shirt.rotation.x=.11*sin(t*1.61+j*.6))
 }

 // Breakfast before first light. All fixtures are seen from street level.
 // The back window closes independently of the clock in the night ledger.
 const shop=G(Q,66.77,0,-2.03,pi)
 B(shop,0,1.616,0,4.65,3.245,.108,tar)
 B(shop,0,.451,1.227,4.324,.904,.552,lagoon)
 B(shop,0,.92,1.206,4.526,.122,.698,ink)
 B(shop,0,.931,1.206,4.511,.084,.723,milk)
 for(let edge of sides){
  B(shop,edge*2.12,1.525,.156,.118,3.058,.141,ink)
  B(shop,edge*2.113,1.537,1.364,.128,3.091,.154,blue)
  rod(shop,[edge*2.11,2.306,1.355],[edge*2.11,2.736,.587],.039,sand)
 }
 // The centre must be open so the cook has room to lean out from the sill.
 for(let i=0;i<22;i++){
  face(shop,(i-10.5)*.187,.456,1.486,.175,.781,i%7===2?tile:aqua)
  face(shop,(i-10.5)*.187,.232,1.492,.148,.174,lagoon)
 }
 face(shop,0,1.745,.061,4.119,1.677,ink)
 for(let i of [0,1]){
  const shelf=G(shop,1.17,1.36+i*.5,.099)
  B(shelf,0,0,.108,1.501,.062,.23,oak)
  row(7,j=>{
   const u=(j-3)*.209,h=random()*.124+.182
   C(shelf,u,.032+h/2,.123,.062,.071,h,pick([tile,lagoon,tar,aqua]),8)
   C(shelf,u,.036+h,.123,.061,.064,.047,ochre,8)
   B(shelf,u,.103,.19,.093,.067,.009,milk)
  })
 }
 B(shop,0,2.812,.876,4.701,.117,1.811,tar)
 for(let i=0;i<11;i++){
  const col=i%2===0?lagoon:milk,u=(i-5)*.424
  B(shop,u,2.825,.862,.427,.058,1.814,col).rotation.x=.126
  B(shop,u,2.61,1.742,.422,.264,.059,col)
 }
 B(shop,0,2.385,.61,4.19,.086,.135,oak)
 for(let side of sides)B(shop,side*2.06,2.402,.706,.091,.104,1.352,oak)
 for(let side of sides)rod(shop,[side*.836,2.273,.626],[side*.836,2.405,.626],.018,ochre)
 rod(shop,[-.84,2.27,.626],[.84,2.27,.626],.017,cream)
 for(let i=0;i<5;i++){
  const x=(i-2)*.241
  F(shop,[[x-.102,2.27,.627],[x+.104,2.27,.627],[x+.092,2.024,.636],[x-.082,1.99,.652]],i===2?rose:milk)
  B(shop,x+.039,2.264,.632,.039,.084,.06,i%2?rust:lagoon)
  for(let j=0;j<3;j++)face(shop,x,2.175-j*.048,.655,.122-j*.013,.009,oak)
 }
 print(shop,0,2.635,1.783,3.692,.406,'First Rice',rust,cream,'Voice',-.009)
 for(let i of sides)lamp(shop,1.614*i,2.73,.999,.126)
 // A shallow pot with nested bowls and a separate enamel lid.
 const pan=G(shop,-.95,.982,1.149)
 C(pan,0,.143,0,.261,.224,.303,smoke,13)
 C(pan,0,.301,0,.272,.277,.058,milk,13)
 C(pan,0,.323,0,.244,.238,.021,ink,13)
 for(let side of sides)B(pan,side*.293,.232,0,.147,.059,.069,oak)
 const grip=G(pan)
 for(let side of sides){
  B(grip,side*.315,.232,0,.122,.083,.091,'#ae78a3')
  B(grip,side*.346,.232,0,.022,.089,.098,'#ffd16b')
 }
 M(grip,(t,dt,f)=>grip.visible=!!f.tube3&&f.cityDay>f.tube3)
 const open=G(shop)
 C(open,-.95,1.319,1.149,.229,.229,.023,cream,13)
 const greens=G(open),ginger=G(open)
 row(10,i=>{
  const x=cos(i*.67)*(.059+.117*random()),y=sin(i*.67)*(.072+.066*random())
  B(greens,-.95+x,1.341+y*.005,1.149+y,.034,.012,.034,lagoon).rotation.y=i
  B(ginger,-.95+x,1.341+y*.005,1.149+y,.014,.012,.083,sand).rotation.y=i*.42
 })
 const vapour=G(open,-.95,1.358,1.15)
 row(3,i=>{
  const s=G(vapour)
  L(s,[[0,0,0],[-.027,.088,0],[.014,.156,0],[.009,.24,0]],jade)
  M(s,t=>{const phase=(i/3+t*.483)%1;s.position.set((i-1)*.12+sin(i+t)*.057,phase*.423,.031*sin(i*4+t));s.scale.setScalar(sin(phase*pi))})
 })
 const lid=G(shop,-.95,1.339,1.149)
 C(lid,0,.023,0,.145,.279,.081,blue,11)
 C(lid,0,.085,0,.046,.041,.069,oak,7)
 for(let i=0;i<2;i++){
  const u=1.12+i*.48
  row(3+i,j=>{
   C(shop,u,1.043+.047*j,1.23,.163,.078,.124,cream,10)
   C(shop,u,1.091+.047*j,1.23,.156,.152,.024,tile,10)
   C(shop,u,1.11+.047*j,1.23,.135,.132,.014,milk,10)
  })
 }
 const dish=G(open,.306,.99,1.369)
 C(dish,0,.065,0,.151,.069,.15,cream,14)
 C(dish,0,.132,0,.148,.142,.019,tile,14)
 const rice=G(dish)
 C(rice,0,.143,0,.131,.131,.021,milk,14)
 for(let i=0;i<7;i++)B(rice,.087*cos(i),.159,.092*sin(i),.019,.012,.014,lagoon)
 const spoon=G(dish,.036,.155,.012)
 rod(spoon,[0,0,0],[.155,.079,.017],.008,sand)
 E(spoon,0,0,0,.041,.007,.029,ochre,8)
 // Two rivets and a hinged clip hold torn meal checks clear of the pot.
 const slip=G(shop,1.789,1.301,1.381)
 B(slip,0,0,0,.071,.66,.081,'#634435')
 B(slip,-.09,.141,.08,.242,.321,.019,milk).rotation.z=.057
 B(slip,-.025,.281,.066,.053,.161,.125,ochre)
 for(let j of [-1,1])C(slip,-.022,.29+j*.035,.141,.012,.017,.031,ink,6).rotation.x=half
 const rolling=G(shop,0,.964,.834)
 B(rolling,0,.781,0,4.013,1.554,.086,pick([blue,tile]))
 for(let i=0;i<13;i++)face(rolling,0,.112+i*.113,.048,3.98,.014,tar)
 print(rolling,0,.752,.069,2.146,.327,'05:00 — 18:20',tar,cream,'WharfMono',.008)
 M(open,(t,dt,f)=>{
  const up=f.minute>=300&&f.minute<1100
  open.visible=up;rolling.visible=!up
  greens.visible=!f.late3;ginger.visible=!!f.late3
  rice.visible=f.boat?.bowlEmpty!==f.cityDay
  lid.rotation.z=up?1.189:0
  lid.position.set(up?-1.463:-.95,up?1.223:1.339,1.149)
 })
 M(rolling,()=>{});M(lid,()=>{});M(greens,()=>{});M(ginger,()=>{});M(rice,()=>{})
 upper3Cook(H,shop,0,0,.387,0,false).scale.set(1.09,1.105,1.07)
 // The bathhouse elevator lost its floor plates. A slit between storeys
 // can be seen from the west rail of the court, directly over the door.
 B(Q,72,1.918,-24.483,6.023,7.84,1.121,tar)
 const tower=G(Q,72,0,-18.008)
 B(tower,0,1.71,-5.942,6.047,3.422,.17,tar)
 B(tower,0,3.367,-2.733,6.008,.226,6.901,ink)
 B(tower,0,5.492,-2.881,6.031,4.213,6.355,tile)
 B(tower,0,7.642,-2.83,6.224,.148,6.728,gray)
 for(let side of sides)B(tower,side*2.888,1.683,-2.854,.175,3.371,6.006,blue)
 for(const side of sides){
  const wall=G(tower,side*3.01,0,-2.77,side*half)
  for(const h of [4.252,5.336,6.504]){
   B(wall,0,h,.007,5.41,.728,.073,ink)
   for(let i=-2;i<=2;i++){
    const c=h===5.336&&i===0?light:blue
    face(wall,i*1.036,h,.053,.955,.622,c)
    if(h!==5.336)face(wall,i*1.036,h+.06,.062,.954,.036,tar)
   }
  }
  for(let x of sides)B(wall,x*2.867,5.535,.021,.082,4.133,.095,gray)
 }
 for(let y of [4.005,6.886]){
  B(tower,0,y,.317,5.98,.274,.16,smoke)
  for(let x of sides)face(tower,x*1.771,y+(y===4.005?.584:-.545),.312,1.756,.747,ink)
 }
 // Through the finder the five half-floor panes repeat the five
 // stations on the lift's dial. A lift cage stands in just one pane.
 const cage=G(tower,3.065,5.336,-2.77,half)
 for(const side of sides){
  B(cage,1.043*side,0,-.003,.79,.573,.012,'#7b6850')
  rod(cage,[.346*side,.27,.008],[.346*side,-.273,.008],.021,ink)
 }
 B(cage,0,-.184,.006,.745,.048,.038,tar)
 B(cage,0,-.234,.016,.678,.041,.061,oak)
 B(cage,0,.184,.013,.632,.047,.046,tar)
 B(cage,0,.135,.022,.191,.09,.04,rust)
 for(let i=-2;i<=2;i++)B(cage,i*.14,-.047,.026,.031,.232,.033,tar)
 const dial=G(tower,0,5.537,.372)
 C(dial,0,.009,.022,1.239,1.274,.155,ink,22).rotation.x=half
 O(dial,0,0,.112,1.19,.047,sand,22)
 const mainPointer=G(dial,0,0,.141)
 const hatches=[-1.31,-.673,0,.673,1.31]
 for(const a of hatches){
  const m=G(dial);m.rotation.z=a
  B(m,0,.959,.126,.077,.203,.033,a===0?light:jade)
 }
 B(mainPointer,0,.377,.024,.104,1.038,.066,milk)
 C(mainPointer,0,0,.064,.144,.141,.141,ochre,12).rotation.x=half
 M(mainPointer,(t,dt,f)=>{
  const s=f.minute%10
  mainPointer.rotation.z=f.boat?.darkroom||f.reduce?0:s<3?-1.31+.436667*s:s<7?0:1.31*(s-7)/3
 })
 for(let x of [-2.108,2.069]){
  B(tower,x,1.646,.052,1.713,3.302,.383,tile)
  for(let i=0;i<12;i++)face(tower,x,.181+i*.217,.251,1.658,.188,i%4?lagoon:blue)
  B(tower,x-1.572*Math.sign(x)*.521,1.641,.268,.096,3.273,.133,smoke)
  B(tower,x+.732*Math.sign(x),1.641,.268,.096,3.273,.133,smoke)
 }
 B(tower,0,2.927,.043,3.736,.728,.347,tar)
 B(tower,0,2.671,.224,2.85,.089,.27,ochre)
 print(tower,-.426,2.969,.314,3.6,.417,'TWIN BATHS',tile,milk,'WharfText',.002)
 const blind=G(tower,0,0,.006)
 B(blind,-.031,1.313,0,2.534,2.626,.16,blue)
 row(18,j=>face(blind,-.031,.087+j*.145,.082,2.529,.116,j%3?smoke:tar))
 B(blind,-.031,.074,.101,2.556,.148,.106,ochre)
 B(blind,-.031,.549,.144,.512,.133,.119,tar)
 M(blind,(t,dt,f)=>blind.visible=!f.boat?.darkroom)
 const hand=G(tower,1.673,1.421,.259)
 B(hand,0,0,.06,.667,.945,.132,tar)
 B(hand,0,0,.136,.621,.873,.05,lagoon)
 C(hand,0,.06,.182,.257,.272,.081,ink,15).rotation.x=half
 O(hand,0,.06,.223,.23,.013,sand,18)
 for(let j of hatches){
  const m=G(hand,0,.06,.228);m.rotation.z=j
  B(m,0,.188,.006,.017,j===0?.065:.043,.013,j===0?light:milk)
 }
 const spindle=G(hand,0,.06,.237)
 B(spindle,0,.053,.028,.041,.191,.035,cream)
 C(spindle,0,0,.076,.059,.063,.087,ochre,9).rotation.x=half
 B(hand,0,-.295,.213,.307,.116,.176,ink)
 B(hand,0,-.294,.312,.294,.058,.036,ochre)
 M(spindle,(t,dt,f)=>spindle.rotation.z=-hatches[f.boat?.liftSlot||0])
 // A leaded glass transparency made with enamel offcuts. Only by lifting
 // the newer plate can the water between the two buildings be seen.
 const box=G(tower,0,0,-5.235)
 B(box,0,.496,-.243,3.342,.998,1.088,ink)
 B(box,0,1.532,-.388,3.231,1.902,.276,smoke)
 B(box,0,1.646,-.188,3.07,1.421,.11,tile)
 const view=G(box,0,1.658,-.112)
 face(view,0,0,.001,2.936,1.294,smoke)
 face(view,0,-.201,.006,2.948,.849,lagoon)
 for(let j=0;j<51;j++){
  const y=-.568+random()*.694
  face(view,(random()-.5)*2.516,y,.011,.02+random()*.25,.007,pick([jade,gray,tar]))
 }
 for(let s of sides){
  B(view,s*1.03,-.198,.063,.858,.046,.085,tar)
  for(let i=0;i<5;i++){
   const x=s*(.681+i*.177)
   B(view,x,-.327,.08,.035,.239,.027,oak)
   if(i<2)continue
   const h=i===4?.61:.218+i*.092
   B(view,x,h/2-.185,.051,.162,h,.056,blue)
   for(let k=0;k<3;k++)face(view,x,-.031+.135*k,.083,.047,.067,k%2?sand:milk)
  }
  B(view,s*.846,-.071,.077,.246,.227,.045,milk)
  B(view,s*.846,.051,.098,.292,.034,.06,rust)
 }
 const launch=G(view,-.26,-.266,.082)
 B(launch,0,-.037,-.039,.063,.052,.081,cream)
 F(launch,[[-.222,0,0],[.23,0,0],[.148,-.067,0],[-.148,-.067,0]],cream)
 face(launch,0,.051,.009,.21,.105,rust)
 M(launch,t=>launch.position.x=.265*sin(t*.64))
 const paving=G(view,0,-.061,.162)
 B(paving,0,-.212,0,2.231,.622,.045,'#657378')
 for(let i=-4;i<=4;i++)B(paving,i*.24,-.241,.028,.12,.011,.019,light)
 B(paving,-.214,-.102,.033,.363,.204,.018,rust)
 for(let i=0;i<4;i++)face(paving,-.332+i*.082,-.063,.048,.063,.074,cream)
 for(let n of sides)C(paving,-.224+n*.103,-.2,.046,.041,.04,.027,ink,8).rotation.x=half
 M(paving,(t,dt,f)=>paving.visible=!f.boat?.exposed)
 for(let i of sides)B(box,i*1.553,1.516,.072,.094,2.055,.18,oak)
 B(box,0,.996,.079,3.086,.048,.289,oak)
 B(box,0,2.379,.079,3.111,.101,.289,oak)
 C(box,0,.828,.32,.086,.085,.117,ochre,9).rotation.x=half
 B(Q,69.252,.527,-14.739,.436,1.051,2.348,lagoon)
 for(let j=0;j<4;j++){
  const row=G(Q,69.281,1.079,-15.531+j*.519)
  C(row,0,.133,0,.137,.154,.292,[milk,oak,tile,blue][j],9)
  C(row,0,.29,0,.158,.162,.034,tar,9)
 }
 for(let z of [-19.346,-22.085]){
  lamp(Q,72,3.352,z)
  B(Q,72,3.246,z,5.874,.057,.094,oak)
 }
 // Half court on the reservoirs. Both open stair heads can be found
 // from the low rail without having to go back through a lift menu.
 const y=8.4
 B(Q,88,3.2,-27.5,16,10.4,17,smoke)
 mat(Q,88,y+.002,-27.5,15.987,16.998,'#315359')
 const court=G(Q,95.48,y,-27.35,-half)
 mat(court,0,.005,7.1,14.66,14.24,'#416d69')
 mat(court,0,.008,2.89,4.72,5.78,'#91584d')
 function paint(a,b,c,d){
  const dx=c-a,dz=d-b,span=Math.hypot(dx,dz)
  const u=dz*.033/span,v=-dx*.033/span
  F(court,[[a-u,.012,b-v],[a+u,.012,b+v],[c+u,.012,d+v],[c-u,.012,d-v]],milk)
 }
 function circle(x,z,r,begin=0,end=ta){
  const n=Math.ceil((end-begin)*r*3.3)
  for(let i=0;i<n;i++){
   const a=begin+i*(end-begin)/n,b=begin+(i+1)*(end-begin)/n
   paint(x+r*cos(a),z+r*sin(a),x+r*cos(b),z+r*sin(b))
  }
 }
 for(const s of sides){
  paint(s*7.31,0,s*7.31,14.2)
  paint(s*2.349,0,s*2.349,5.74)
  paint(s*6.689,0,s*6.689,.89)
  for(let j=0;j<3;j++)paint(s*2.483,1.615+1.473*j,s*2.317,1.615+1.473*j)
 }
 paint(-7.31,0,7.31,0)
 paint(-7.31,14.2,7.31,14.2)
 paint(-2.35,5.744,2.35,5.744)
 circle(0,5.744,1.73)
 circle(0,.89,6.689,0,pi)
 circle(0,14.2,1.73,pi,ta)
 row(180,()=>{
  const u=random()*14.2-.01,v=14.4*random()-7.2
  mat(court,v,.014,u,.03+.24*random(),.007+.019*random(),pick([jade,blue,tile,tile]))
 })
 rail([80.056,y,-35.935],[80.056,y,-29.086],5)
 rail([80.056,y,-24.906],[80.056,y,-19.085],5)
 rail([84.424,y,-19.085],[95.926,y,-19.085],8)
 function fence(a,b,n){
  const dx=b[0]-a[0],dz=b[1]-a[1]
  const at=(d,h)=>[a[0]+dx*d,y+h,a[1]+dz*d]
  for(let i=0;i<=n;i++){
   const [x,_,z]=at(i/n,0)
   B(Q,x,y+1.82,z,.068,3.656,.068,tar)
   B(Q,x,y+.21,z,.139,.43,.139,blue)
  }
  for(let h of [.094,.779,3.63])rod(Q,at(0,h),at(1,h),.036,tar)
  for(let h=.146;h<3.622;h+=.183)L(Q,[at(0,h),at(1,h)],lead)
  for(let i=0;i<n*10;i++)L(Q,[at(i/(n*10),.081),at(i/(n*10),3.63)],lead)
 }
 fence([80.056,-35.935],[95.926,-35.935],8)
 fence([95.926,-35.935],[95.926,-19.085],9)
 bench(89.25,y,-19.43,4.05,pi)
 // Cast concrete bases, leaning stays and moulded ceramic lamp hoods.
 for(let x of [95.41,80.747]){
  const pole=G(Q,x,y,-35.29)
  C(pole,0,.325,0,.216,.367,.671,lead,7)
  C(pole,0,3.586,0,.071,.124,6.97,tar,8)
  for(let i of [4.54,5.75,6.61,6.951])C(pole,0,i,0,.132,.131,.071,gray,8)
  B(pole,0,6.865,0,1.86,.103,.123,tar)
  for(let side of sides)rod(pole,[0,6.286,0],[side*.731,6.824,0],.032,blue)
  for(let i of [-1,0,1]){
   const bulb=G(pole,i*.63,6.89,.204)
   bulb.rotation.x=.45
   B(bulb,0,0,0,.59,.419,.356,tar)
   B(bulb,0,0,.182,.538,.353,.036,cream)
   for(let j of [-1,0,1])B(bulb,0,.119*j,.225,.558,.008,.133,smoke)
  }
 }
 // A chimney and two occupied roofs sit between the stair and horizon.
 // Vents and drying racks are low enough for the other shore to be seen.
 function roof(x,h,z){
  const shell=G(Q,x,h+.006,z)
  B(shell,0,.09,0,2.284,.188,1.279,lead)
  for(const s of sides){
   const a=s*.597
   B(shell,a,.389,0,.944,.429,1.094,blue)
   C(shell,a,.609,0,.395,.404,.097,ink,11)
   for(let i=0;i<5;i++)B(shell,a,.67,(i-2)*.133,.76,.038,.049,gray)
   B(shell,a,.365,.542,.793,.184,.013,tar)
  }
  rod(shell,[-.014,.319,-.512],[-.014,.319,-1.764],.082,gray)
  rod(shell,[-.014,.319,-1.764],[-.014,0,-1.764],.082,gray)
 }
 roof(65.285,6.15,-32.215)
 roof(78.287,8.34,-32.159)
 roof(70.71,7.716,-20.172)
 const cloth=G(Q,71.603,6.224,-30.134)
 for(let s of sides){
  B(cloth,1.852*s,.64,0,.056,1.301,.054,tar)
  B(cloth,1.852*s,.06,0,.337,.159,.452,lead)
 }
 rod(cloth,[-1.851,1.27,0],[1.851,1.27,0],.022,blue)
 for(let i=0;i<6;i++){
  const x=(i-2.5)*.556
  F(cloth,[[x-.209,1.273,0],[x+.234,1.273,0],[x+.196,.497,-.218],[x-.253,.467,-.19]],pick([rose,milk,lagoon,aqua,ochre]))
  B(cloth,x-.104,1.262,0,.047,.128,.049,sand)
 }
 // At the overlook the paired notches on the finder align with the bath
 // house windows. Leave most of the rail low enough to see the horizon.
 // Scored brass viewfinder and a faded cloth patch on its eyepiece.
 const lens=G(Q,80.469,y,-22.127,-1.318)
 C(lens,0,.117,0,.157,.284,.234,lead,8)
 C(lens,0,.726,0,.061,.085,1.229,ink,9)
 C(lens,0,1.043,0,.197,.2,.057,ochre,9)
 C(lens,0,1.25,0,.139,.161,.155,tile,9)
 const scope=G(lens,0,1.39,.054)
 scope.rotation.x=.453
 B(scope,0,0,0,.324,.153,.182,lagoon)
 for(let s of sides){
  B(scope,.084*s,.061,-.089,.047,.033,.123,ochre)
  C(scope,.168*s,0,-.063,.122,.121,.043,tar,10).rotation.x=half
 }
 O(lens,0,1.078,0,.091,.013,copper,14).rotation.x=half
 for(let side of sides){
  C(scope,.136*side,0,.008,.118,.08,.422,blue,9).rotation.x=half
  C(scope,.136*side,0,-.202,.071,.089,.113,ink,9).rotation.x=half
  C(scope,.136*side,0,-.263,.067,.069,.016,jade,9).rotation.x=half
  C(scope,.136*side,0,.209,.133,.127,.041,ochre,9).rotation.x=half
  C(scope,.136*side,0,.233,.116,.117,.022,ink,9).rotation.x=half
 }
 // Old practice rig. A hand in the U-shaped cradle tosses a tethered
 // ball at the rim. Releasing at centre banks it in and flips a marker.
 const post=G(court,0,0,-.117)
 B(post,0,1.708,0,.147,3.421,.178,ink)
 B(post,0,.647,0,.311,1.292,.318,lagoon)
 for(const s of sides)rod(post,[0,2.894,0],[.638*s,3.541,.431],.041,tar)
 B(post,0,3.471,.436,1.899,1.21,.089,tar)
 face(post,0,3.47,.485,1.812,1.132,milk)
 face(post,0,3.349,.489,.739,.558,rust)
 face(post,0,3.349,.492,.651,.46,milk)
 B(post,0,3.041,.552,.216,.064,.15,rust)
 const hoop=G(post,0,3.051,.866)
 O(hoop,0,0,0,.262,.021,copper,17).rotation.x=half
 const net=G(hoop)
 row(12,i=>{
  const a=i*ta/12,b=a+ta/24,c=b+ta/24
  const knot=[.196*cos(b),-.184,.196*sin(b)]
  if(i%3===0){
   rod(net,[.263*cos(a),0,.263*sin(a)],knot,.005,milk)
   rod(net,knot,[.171*cos(c),-.41,.171*sin(c)],.005,milk)
  }else L(net,[[.263*cos(a),0,.263*sin(a)],knot,[.171*cos(c),-.41,.171*sin(c)]],milk)
  L(net,[[.263*cos(c),0,.263*sin(c)],[.196*cos(b),-.184,.196*sin(b)],[.171*cos(a),-.41,.171*sin(a)]],milk)
 })
 O(net,0,-.41,0,.171,.008,milk,12).rotation.x=half
 const rack=G(court,0,0,1.782)
 for(const s of sides){
  B(rack,.487*s,.419,0,.081,.843,.111,tile)
  B(rack,.487*s,.059,0,.135,.121,.349,tar)
 }
 B(rack,0,.736,0,1.176,.151,.202,ink)
 B(rack,0,.815,0,1.158,.043,.204,ochre)
 B(rack,0,.852,0,.247,.054,.176,milk)
 B(rack,0,.478,0,1.012,.213,.067,blue)
 const marks=[]
 for(let i=0;i<5;i++){
  C(rack,(i-2)*.179,.479,.044,.066,.077,.024,ink,8).rotation.x=half
  const m=G(rack,(i-2)*.179,.479,.071);marks.push(m)
  B(m,0,0,0,.091,.109,.032,sand)
  M(m,()=>{})
 }
 // A sloping wire return ends at the travelling shoe. Narrow guides
 // stop the ball falling off the sides even on a wide miss.
 for(const side of sides){
  const x=.562*side
  rod(rack,[x,.915,-.061],[x,1.364,-.853],.023,tar)
  rod(rack,[x,1.364,-.853],[x,.734,-.013],.019,tile)
  rod(rack,[x,.735,-.016],[x,.923,-.064],.03,blue)
 }
 row(9,i=>rod(rack,[-.562,.903+i*.0556,-.062-i*.097],[.562,.903+i*.0556,-.062-i*.097],.012,smoke))
 const shoe=G(rack)
 B(shoe,0,.886,0,.196,.102,.154,rust)
 O(shoe,0,.962,0,.112,.016,ink,11).rotation.x=half
 const leather=G(rack)
 E(leather,0,0,0,.142,.142,.142,copper,13)
 for(const a of [0,half])O(leather,0,0,0,.14,.007,ink,16).rotation.y=a
 O(leather,0,0,0,.14,.007,ink,16).rotation.x=half
 M(net,()=>{});M(shoe,()=>{})
 M(leather,(t,dt,f)=>{
  const b=f.boat||{},now=performance.now()
  const age=b.bankMs&&b.bankEpoch===performance.timeOrigin?(now-b.bankMs)/1000:10
  const active=age>=0&&age<1.81,aim=active?b.bankAim:f.reduce?0:Math.sin(now*.00223)
  const hit=Math.abs(aim)<.26
  shoe.position.x=.437*aim
  net.scale.y=1+(hit&&age>.941&&age<1.256?.36*sin((age-.941)*9.973):0)
  const landed=(b.banked||0)-(active&&hit&&age<1.023?1:0)
  marks.forEach((m,i)=>m.visible=landed>0&&i<=((landed-1)%5))
  if(!active){
   leather.position.set(shoe.position.x,1.069,0)
   leather.rotation.x=0
   return
  }
  // Launch into the board, then fall through the rim onto the
  // sloping guide. Distances are in metres in the cradle's frame.
  const bank=.75,drop=1.39,finish=1.81
  const u=Math.max(0,(age-drop)/(finish-drop))
  const z=age<bank?-1.268*age/bank:age<drop?-1.268+(age-bank)*.816:-.74576*(1-u)
  const h=age<drop?1.069+6.39*age-4.39*age*age:1.069+.401181*(1-u)+.053*sin(pi*u)
  const miss=hit?0:Math.sign(aim)*(.461-.437*Math.abs(aim))*Math.max(0,1-Math.abs(age-1)/.37)
  leather.position.set(.437*aim+miss,h,z)
  leather.rotation.x=14.113*age
 })
 // The old reel can run in either direction. The screen, figures and
 // launch are all cut from the same flat, matte colours as the real quay.
 // A change of fold at the island is picked up the next time the reel runs.
 function fold31(p,size,rim,paint){
  const boat=G(p)
  boat.scale.setScalar(size)
  const left=[-.42,.132,0],right=[.42,.132,0],tip=[0,.402,0]
  for(const side of sides){
   const a=[-.261,.003,side*.084],b=[.26,.003,side*.084],d=[-.148,.143,side*.087],e=[.148,.143,side*.087]
   F(boat,[a,b,right,left],side===1?rim:paint)
   F(boat,[a,d,left],paint);F(boat,[b,e,right],paint)
   F(boat,[d,e,tip],side===1?paint:rim)
   F(boat,[[-.15,.112,side*.078],[.116,.112,side*.078],[0,.034,side*.084]],rust)
   rod(boat,a,b,.006,ochre)
  }
  return boat
 }
 function fan31(p,size,paper,tint){
  const fan=G(p)
  fan.scale.setScalar(size)
  row(10,i=>{
   const v=j=>[.341*cos(.186+j*.277),.341*sin(.186+j*.277),.033*(j%2)]
   F(fan,[[0,0,0],v(i),v(i+1)],i%2?tint:paper)
   rod(fan,[0,0,0],v(i),.004,oak)
  })
  C(fan,0,.017,.028,.036,.043,.04,ochre,8).rotation.x=half
  return fan
 }
 function quay31(){
  paved(56,-60,74,-36)
  bench(56.51,0,-38.312,3.06,half)
  bench(73.688,0,-41.583,3.942,-half)
  // Bench ends are given enough space for the audience to get around
  // both sides. The beam passes above the aisle, never across a doorway.
  for(let x of [63.645,70.855])for(let z of [-50.17,-47.752]){
   bench(x,0,z,3.041,pi)
   for(let side of sides)B(Q,x+side*1.494,.579,z,.058,.262,.431,lagoon)
  }
  const screen=G(Q,67.25,0,-55.958)
  for(const side of sides){
   const x=4.287*side
   B(screen,x,.153,0,.467,.313,1.317,lead)
   B(screen,x,2.828,0,.139,5.698,.149,tar)
   rod(screen,[x,.261,-.558],[x,2.14,0],.055,blue)
   rod(screen,[x,.267,.539],[x,1.577,0],.05,blue)
   B(screen,x,3.214,0,.187,.137,.167,sand)
   B(screen,x,5.39,0,.147,.219,.187,ochre)
  }
  const backdrop=G(screen,0,3.319,0)
  B(backdrop,0,0,0,8.143,4.26,.099,blue)
  B(backdrop,0,2.154,0,8.875,.158,.216,tile)
  B(backdrop,0,-2.166,0,8.718,.13,.158,oak)
  for(const side of sides){
   rod(backdrop,[-4.263,side*2.121,-.081],[0,0,-.118],.033,ink)
   rod(backdrop,[4.263,side*2.121,-.081],[0,0,-.118],.033,ink)
   for(let i=0;i<7;i++)rod(backdrop,[side*4.03,-1.967+i*.645,.016],[side*4.268,-1.846+i*.645,.021],.013,milk)
  }
  face(backdrop,0,0,.053,8,4.17,'#a0a890')
  for(const s of [-1,1])for(let i=0;i<11;i++)face(backdrop,s*3.905,(i-5)*.371,.06,.105,.148,tar)
  // Two faint shelters beside a single line of asphalt when unlit.
  // When the lamp starts, the water returns.
  const idle=G(backdrop,0,0,.067)
  for(let i=0;i<9;i++)face(idle,(i-4)*.756,-.555,0,.724,.041,'#818b80')
  for(const side of sides){
   face(idle,side*2.751,-.072,.007,.774,.688,'#8a9584')
   face(idle,side*2.751,.284,.008,1.011,.116,'#788378')
   for(let k of [-1,1])face(idle,side*2.751+k*.37,-.43,.012,.056,.227,'#788378')
  }
  // Keep the matte layers together when seen edge-on from the benches.
  const cut=G(backdrop,0,0,.064)
  cut.scale.z=.266
  face(cut,0,0,0,7.636,4.12,'#eac787')
  face(cut,0,-.928,.006,7.634,2.267,'#697e77')
  const sun=C(cut,.894,.74,.015,.628,.628,.012,'#fff4c9',32);sun.rotation.x=half
  const waiting=[]
  for(const side of sides){
   const pier=G(cut,side*2.875,0,.027)
   for(let j=-2;j<=2;j++){
    const h=random()*.933+.486
    face(pier,.357*j,h/2+.065,.004,.338,h,lead)
    for(let i=0;i<3;i++)if(random()>.42)face(pier,.357*j+.031,.219+.124*i,.015,.123,.063,cream)
   }
   face(pier,0,-.102,.035,1.813,.114,ink)
   face(pier,0,-.174,.043,1.819,.037,rose)
   face(pier,-side*.236,.179,.041,.912,.524,ochre)
   for(let s of [-1,1])face(pier,-side*.236+.223*s,.18,.052,.168,.387,ink)
   face(pier,-side*.236,.48,.051,1.165,.119,rust)
   for(let i=-2;i<=2;i++)face(pier,i*.385,-.444,.028,.067,.55,tar)
   for(let j=0;j<3;j++)face(pier,.07*random(),-.854-.159*j,.044,1.19-random()*.412,.026,'#9a9280')
  }
  // Two figures come out to the edge, each a little too late. Rewind
  // the reel and both can be seen walking back as the launch approaches.
  for(const side of sides){
   const visitor=G(cut,side*2.632,-.05,.091)
   const coat=side===1?rust:tar
   F(visitor,[[-.078,.079,0],[.083,.079,0],[.057,.227,0],[-.036,.238,0]],coat)
   face(visitor,-.012*side,.257,.002,.095,.091,ink)
   face(visitor,-.035*side,.3,.007,.144,.033,ink)
   face(visitor,-.092*side,.103,.009,.076,.082,side===1?ink:rust)
   for(const dir of sides)face(visitor,dir*.041,.051,0,.034,.103,ink)
   M(visitor,()=>{})
   waiting.push({side,visitor})
  }
  const ripples=G(cut,0,0,.066)
  for(let i=0;i<83;i++)face(ripples,(random()-.5)*6.768,-.318-random()*1.628,.005,.056+random()*.462,.021,pick([jade,blue,tar,milk]))
  const passenger=G(cut,0,-.725,.128)
  F(passenger,[[-.68,0,0],[.601,0,0],[.457,-.222,0],[-.371,-.222,0]],ink)
  face(passenger,0,.124,.006,.793,.25,cream)
  for(let i=0;i<5;i++)face(passenger,(i-2)*.145,.123,.011,.111,.136,blue)
  face(passenger,0,.277,.022,.916,.079,rust)
  face(passenger,-.214,.379,.018,.137,.244,ink)
  face(passenger,-.214,.486,.02,.139,.061,cream)
  const passengerSail=fold31(passenger,1.04,milk,cream)
  const passengerFan=fan31(passenger,1.111,light,copper)
  for(const shape of [passengerSail,passengerFan])shape.position.set(.13,.307,.081)
  M(passengerSail,()=>{});M(passengerFan,()=>{});M(passenger,()=>{});M(ripples,()=>{});M(idle,()=>{})
  // Cast iron pump stand supporting a twin-spool projector. Onlookers
  // can stand behind the crank and watch what happens on the screen.
  const projector=G(Q,67.25,0,-45.25)
  B(projector,0,.071,0,.752,.143,.739,ink)
  C(projector,0,.471,0,.111,.212,.796,blue,10)
  C(projector,0,.766,0,.159,.159,.052,sand,9)
  B(projector,0,.832,0,.891,.086,.738,tile)
  B(projector,-.068,1.085,0,.485,.449,.681,lagoon)
  for(let y of [.928,1.218]){
   B(projector,-.069,y,0,.508,.033,.689,tar)
   for(let x of [-.251,.117])C(projector,x,y,.349,.021,.021,.027,ochre,7).rotation.x=half
  }
  for(let i=0;i<5;i++)face(projector,-.108,.983+i*.044,.345,.228,.016,ink)
  const objective=G(projector,-.076,1.153,-.353)
  C(objective,0,0,-.045,.103,.138,.235,ink,10).rotation.x=half
  C(objective,0,0,-.171,.128,.126,.044,ochre,10).rotation.x=half
  const bulb=G(objective,0,0,-.191)
  C(bulb,0,0,-.006,.096,.096,.026,light,10).rotation.x=half
  C(projector,.194,1.048,.1,.073,.061,.292,ochre,9).rotation.z=half
  const handle=G(projector,.318,1.048,.101)
  B(handle,0,.089,0,.054,.21,.041,sand)
  C(handle,.054,.176,0,.038,.039,.154,rust,8).rotation.z=half
  const wheels=[]
  for(const side of sides){
   const z=side*.232
   B(projector,-.053,1.323,z,.054,.301,.054,tar)
   C(projector,.027,1.466,z,.031,.031,.219,ochre,8).rotation.z=half
   const reel=G(projector,.105,1.466,z,half)
   O(reel,0,0,0,.177,.018,ink,16)
   O(reel,0,0,.013,.184,.008,ochre,16)
   C(reel,0,0,0,.073,.076,.038,tile,11).rotation.x=half
   row(3,i=>B(reel,0,0,0,.356,.028,.013,ink).rotation.z=i*pi/3)
   wheels.push(reel);M(reel,()=>{})
  }
  rod(projector,[.105,1.646,-.23],[.105,1.646,.23],.009,tar)
  const pilot=G(projector,.09,1.113,.346)
  E(pilot,0,0,0,.038,.04,.016,light,7)
  M(handle,()=>{});M(bulb,()=>{});M(pilot,()=>{})
  let frame=0
  M(cut,(t,dt,f)=>{
   const flow=f.boat?.reel31||0
   cut.visible=pilot.visible=bulb.visible=!!flow;idle.visible=!flow
   passengerSail.visible=f.boat?.showing31==='sail'
   passengerFan.visible=f.boat?.showing31==='wing'
   if(!flow||f.eye&&Math.hypot(f.eye.x-115.25,f.eye.z+45.25)>53)return
   frame+=flow*(f.reduce?0:Math.min(dt,.25))
   // The ferry crosses at twelve frames per second.
   const tick=Math.floor(frame*12)/12
   for(const {side,visitor} of waiting){
    const approach=Math.max(0,side*sin(tick*.373-.707))
    visitor.position.x=side*(2.647-.612*approach)
    visitor.position.y=-.05+.012*approach*sin(tick*7.26)
   }
   for(const w of wheels)w.rotation.z=frame*3.316
   handle.rotation.x=frame*2.884
   ripples.position.x=.117*sin(tick*1.9)
   passenger.position.x=2.522*sin(tick*.373)
   passenger.position.y=-.792+.055*sin(tick*3.2)
   passenger.rotation.z=.034*sin(tick*2.49)
   cut.position.y=.009*sin(tick*5.462)
  })
 }
 quay31()
 // A tidal wash-house and two disused collecting funnels. This island
 // has its own world origin. Nobody is moved when the valve is operated.
 function rain31(){
  const r=G(root),guard=(x,z,u,v,n,y=0,h=1.08)=>rail([x,y,z],[u,y,v],n,blue,0,h,r)
  const stripe=(x,y,z,w,d,c)=>mat(r,x,y,z,w,d,c)
  plank(54.281,-61,3.452,2.5,r)
  for(const side of sides){
   guard(52.604,-61+1.191*side,56.014,-61+1.191*side,3)
   guard(52.604,-61+1.191*side,52.604,-61+.95*side,1)
  }
  // Only the strip bounded by real paving and guard rails is walkable.
  paved(56,-73,65,-48,r)
  guard(56.056,-72.927,56.056,-62.187,7)
  guard(56.056,-59.813,56.056,-48.069,7)
  guard(56.056,-72.927,65.011,-72.927,5)
  guard(56.056,-48.069,65.011,-48.069,5)
  for(const i of [2,3])flight(rain31Ground[i],r)
  const crest=3.6
  B(r,76,.786,-60.5,6,5.618,25,smoke)
  // The three exterior bay walls share one tide line. Louvered outlets
  // occupy alternate bays. The narrower side bays carry the same fenders.
  function seawall(x,z,yaw,count){
   const wall=G(r,x,0,z,yaw),width=count*3
   B(wall,0,3.482,.011,width,.178,.154,tar)
   B(wall,0,3.315,.012,width,.063,.083,ochre)
   B(wall,0,-.842,.01,width,.997,.047,tile)
   for(let j=0;j<=count;j++){
    const u=j*3-width*.5
    B(wall,u,.759,.034,.191,5.194,.118,lead)
    B(wall,u,2.775,.076,.212,.089,.086,gray)
    B(wall,u,-.471,.117,.331,2.381,.162,tar)
    if(j%2)B(wall,u,.603,.204,.316,.107,.042,sand)
   }
   for(let i=0;i<count;i++){
    const q=G(wall,i*3+1.5-width*.5,0,.026)
    face(q,0,1.458,.01,2.82,3.598,i%3===1?'#526473':'#4b616e')
    face(q,0,2.883,.016,2.816,.053,gray)
    if(i%2===0){
     B(q,0,1.288,.038,2.072,1.478,.104,lead)
     B(q,0,1.264,.095,1.854,1.312,.024,ink)
     for(let k=0;k<6;k++)B(q,0,.76+k*.202,.121,1.838,.108,.118,tile).rotation.x=.312
     B(q,0,1.257,.157,.062,1.437,.085,blue)
     B(q,0,1.981,.064,2.213,.093,.219,tar)
    }else{
     // Overflow collars with rivets, enamel datum marks and runnels.
     C(q,0,1.379,.062,.603,.611,.121,blue,14).rotation.x=half
     C(q,0,1.379,.125,.495,.504,.106,copper,14).rotation.x=half
     C(q,0,1.379,.183,.423,.415,.022,ink,14).rotation.x=half
     for(let j=0;j<9;j++)face(q,-1.042,.32+j*.275,.019,j%4?.13:.288,.046,milk)
     for(let k=0;k<6;k++)C(q,cos(k*ta/6)*.551,1.379+sin(k*ta/6)*.551,.124,.044,.046,.032,sand,6).rotation.x=half
    }
    for(let j=0;j<9;j++){
     const a=sin(i*3+j*17.3),u=.166*(j-4),h=.848+a*.489
     face(q,u,-.689+h/2,.026,.073+.034*a,h,a>.23?lagoon:blue)
    }
   }
  }
  seawall(79,-60.5,half,8)
  seawall(76,-48,0,2)
  seawall(76,-73,pi,2)
  row(6,i=>row(18,j=>{
   stripe(73.5+i,3.598,-48-(j+.5)*25/18,.988,25/18-.01,pick([tile,'#366968','#355e61',blue]))
  }))
  for(const s of sides){
   stripe(76+2.689*s,3.603,-60.5,.067,24.76,ochre)
   for(let j=0;j<27;j++)stripe(76+2.528*s,3.604,-48.54-j*.916,.234,.033,j%4===0?milk:jade)
  }
  // Two ways onto the mender's platform, at the ends of the upper walk.
  for(const [z,Z,n] of [[-72.927,-68.46,3],[-65.71,-57.75,5],[-54.61,-48.069,4]])guard(78.944,z,78.944,Z,n,crest)
  guard(72.98,-48.069,78.944,-48.069,4,crest)
  guard(72.98,-72.927,78.944,-72.927,4,crest)
  guard(73.091,-63.999,73.091,-56.01,6,crest)
  guard(73.091,-72.93,73.091,-68.071,3,crest)
  guard(73.091,-51.902,73.091,-48.07,3,crest)
  bench(78.534,crest,-62.442,3.393,-half,r)
  bench(56.641,0,-53.044,3.21,half,r)
  const gate=G(r,56.419,0,-61,-half)
  for(let s of sides){
   C(gate,s*1.116,1.437,0,.062,.112,2.904,tile,8)
   B(gate,s*1.116,2.721,0,.23,.097,.552,ochre)
   rod(gate,[1.116*s,2.283,0],[.627*s,2.78,0],.036,rust)
   B(gate,s*1.116,1.432,0,.158,.057,.174,cream)
  }
  B(gate,0,2.853,0,2.89,.158,.99,ink)
  B(gate,0,2.962,0,2.91,.093,1.036,lagoon)
  print(gate,0,2.595,.399,2.304,.372,'RAIN POOL',tar,milk,'Pier')
  lamp(gate,0,2.775,-.202,.163)
  for(let z=-72.571;z< -48.1;z+=1.964){
   if(Math.abs(z+61)<1.694)continue
   C(r,55.99,-.974,z,.156,.183,1.947,lead,7)
   O(r,55.89,-.63,z,.266,.068,tar,10).rotation.y=-half
  }
  for(const z of [-72.994,-48.006]){
   for(let x=56.3;x<79;x+=1.492)B(r,x,-.85,z,.251,1.677,.149,blue)
  }
  // Flared collecting tanks fed by canvas bell mouths. A radial frame
  // connects every fabric panel to the rim and the reinforced piers.
  function collector(z,d,h,shade,tone){
   const m=G(r,69,0,z)
   B(m,0,.762,0,8,5.572,d,blue)
   B(m,0,3.492,0,8.004,.216,d,tile)
   for(let side of sides){
    B(m,0,1.604,side*(d/2-.011),7.989,.157,.055,smoke)
    B(m,0,3.359,side*(d/2-.021),7.988,.097,.06,shade)
    for(let i=0;i<7;i++)B(m,-3.473+i*1.157,1.641,side*(d/2-.018),.057,3.58,.055,lagoon)
   }
   const low=G(m,-4.011,0,0,-half)
   for(let j=0;j<4;j++){
    const x=(j-1.5)*.233*d
    face(low,x,1.827,.002,.205*d,2.971,tar)
    for(let i=0;i<10;i++)face(low,x,.62+i*.251,.011,.197*d,.204,i===7?ochre:lead)
   }
   B(low,0,.174,.056,d-.074,.351,.162,'#516271')
   const tank=G(m,0,3.59,0)
   C(tank,0,.144,0,1.374,1.539,.299,tar,14)
   C(tank,0,h*.502,0,.63,.77,h,shade,13)
   for(let y of [.412,1.077,h-.293])C(tank,0,y,0,.848,.856,.111,ink,13)
   for(let j=0;j<6;j++){
    const a=ta*j/6,dx=cos(a),dz=sin(a)
    const pt=(q,y)=>[q*dx,y,q*dz]
    rod(tank,pt(1.394,.209),pt(1.386,h),.094,gray)
    rod(tank,pt(.72,h*.25),pt(1.381,h-.311),.046,tar)
    rod(tank,pt(1.382,h-.24),pt(2.839,h+1.319),.073,shade)
   }
   C(tank,0,h-.092,0,1.812,1.478,.449,tar,16)
   C(tank,0,h+.288,0,2.137,1.743,.471,shade,16)
   C(tank,0,h+.53,0,2.162,2.14,.086,milk,16)
   for(let j=0;j<20;j++){
    const a=j*ta/20,b=a+ta/20
    const v=(ang,len,y)=>[len*cos(ang),h+y,len*sin(ang)]
    const a1=v(a,2.031,.421),a2=v(b,2.031,.421),u=v(a,3.673,2.626),w=v(b,3.673,2.626),mid=v((a+b)/2,3.351,2.296)
    F(tank,[a1,a2,w,mid,u],j%4===0?tone:j%2?shade:tile)
    rod(tank,a1,u,.031,tar);rod(tank,u,mid,.024,cream);rod(tank,mid,w,.024,cream)
    if(!(j%2))rod(tank,v(a,1.412,-.163),u,.027,tar)
    const foot=v(a,2.031,.381)
    if(j%3===0)E(tank,...foot,.075,.079,.069,light,6)
   }
   C(tank,0,h+.561,0,2.087,2.081,.031,ink,16)
   C(tank,0,h+1.57,0,.047,.065,2.24,tar,9)
   C(tank,0,h+2.678,0,.124,.093,.214,light,9)
   // Pressure line, fixed clips and a short service ladder.
   const line=G(tank,-1.486,0,0)
   rod(line,[0,0,0],[0,h,0],.089,rust)
   for(let s of sides)rod(line,[-.223,0,s*.237],[-.223,h,s*.237],.034,tar)
   for(let y=.154;y<h;y+=.286)rod(line,[-.223,y,-.237],[-.223,y,.237],.016,jade)
  }
  collector(-70.5,5,7.28,lagoon,'#77a597')
  collector(-50,4,4.268,'#8b5945',copper)
  // Slatted paper-drying bench with face-turned tickets and a low roof.
  const stall=G(r,59.55,0,-70.28)
  B(stall,0,.436,-.574,6.156,.879,1.427,tar)
  B(stall,0,.923,-.583,6.243,.102,1.484,oak)
  B(stall,0,.805,.161,6.023,.102,.053,ink)
  for(let j=0;j<28;j++)face(stall,(j-13.5)*.214,.378,.151,.205,.655,pick([tile,blue,lead]))
  for(let side of sides){
   B(stall,side*2.909,1.543,.971,.112,3.101,1.847,lead)
   B(stall,side*2.909,1.542,-.569,.119,3.083,1.328,lagoon)
   B(stall,side*2.909,.634,.923,.141,.122,1.85,ochre)
   lamp(stall,side*2.501,2.92,.443,.415)
   B(stall,side*2.909,2.32,1.934,.14,.184,.106,tile)
  }
  B(stall,0,2.999,.34,6.451,.178,3.579,tar)
  row(22,i=>B(stall,(i-10.5)*.292,3.094,.309,.26,.046,3.591,i%5?tile:lagoon))
  B(stall,0,2.897,2.035,6.419,.218,.108,ochre)
  B(stall,0,1.914,-1.221,5.802,2.019,.125,blue)
  for(let j=0;j<4;j++){
   const y=1.066+.384*j
   B(stall,0,y,-.956,5.722,.054,.507,smoke)
   row(13,i=>{
    const x=(i-6)*.423
    B(stall,x,y+.134,-.965,.371,.237,.301,pick([ochre,lead,lagoon,rust,smoke]))
    face(stall,x-.053,y+.154,-.807,.151,.048,milk)
   })
  }
  rod(stall,[-2.894,1.789,.049],[2.894,1.789,.049],.021,tar)
  row(19,i=>{
   if(Math.abs(i-9)<2)return
   const q=G(stall,(i-9)*.283,1.786,.05)
   const w=.078+random()*.053,h=.282+.343*random()
   F(q,[[-w,0,0],[w,0,0],[w,-h,.073],[-w,-h+.03,.057]],pick([aqua,rose,milk,smoke]))
   B(q,.027,-.028,0,.058,.174,.081,oak)
  })
  const pin=G(stall,0,1.787,.048)
  B(pin,0,-.037,.012,.071,.187,.075,copper)
  B(pin,0,-.037,-.039,.071,.187,.073,ochre)
  C(pin,0,-.042,.051,.026,.027,.041,cream,9).rotation.x=half
  const paper=G(pin)
  for(const s of sides){
   const stub=G(paper,0,0,-.018*s)
   stub.rotation.z=.376*s
   B(stub,0,-.273,0,.214,.511,.012,cream)
   B(stub,0,-.408,.011,.215,.072,.011,lagoon)
   for(let j=0;j<4;j++)B(stub,.013,-.132-j*.041,.008,.137-j*.016,.011,.011,lead)
   C(stub,-.058,-.487,.008,.014,.014,.021,tar,7).rotation.x=half
  }
  const sample=G(stall,0,.972,-.058)
  const wetBoat=fold31(sample,1.342,milk,cream)
  const wetFan=fan31(sample,1.512,milk,rose)
  M(paper,(t,dt,f)=>{
   paper.visible=!f.boat?.fold31
   wetBoat.visible=f.boat?.fold31==='sail'
   wetFan.visible=f.boat?.fold31==='wing'
   paper.rotation.x=f.reduce?0:.044*sin(t*1.296)
  })
  M(wetBoat,()=>{});M(wetFan,()=>{})
  // Dull ceramic tubs under the other collector.
  for(let i=0;i<3;i++){
   const p=G(r,60.584+i*.97,0,-48.672)
   C(p,0,.346,0,.441,.327,.711,[tile,blue,lagoon][i],11)
   C(p,0,.715,0,.461,.458,.082,cream,11)
   C(p,0,.746,0,.416,.398,.045,ink,11)
   for(let j=0;j<9;j++){
    const a=random()*ta,b=.355+random()*.506
    const q=G(p,0,.767,0,a)
    F(q,[[.11,0,.012],[-.061,b*.426,.164],[-.193,b,.501],[-.049,b*.558,.368]],pick([aqua,lagoon,lime,jade]))
   }
  }
  const corners=[[77.906,-71.68],[77.587,-49.441]]
  for(let i=0;i<2;i++){
   const v=G(r,corners[i][0],crest,corners[i][1])
   C(v,0,.283,0,.806,.847,.567,lead,10)
   C(v,0,1.036,0,.489,.669,.984,lagoon,11)
   C(v,0,1.484,0,.523,.552,.119,cream,11)
   C(v,0,1.751,0,.452,.452,.424,light,11)
   C(v,0,2.118,0,.101,.544,.332,rust,11)
   C(v,0,2.286,0,.095,.086,.172,ink,9)
   for(let j=0;j<6;j++)rod(v,[.462*cos(j*ta/6),1.52,.462*sin(j*ta/6)],[.462*cos(j*ta/6),1.967,.462*sin(j*ta/6)],.028,tar)
  }
  // A common wet surface, below the tile lip. The hand at the top
  // actually alters water height below and the length of both outfalls.
  const wet=G(r,68.5,0,-60)
  B(wet,0,-.96,0,9.05,2.012,8.02,blue)
  const wave=G(wet,0,.191,0)
  mat(wave,0,0,0,8.902,7.91,'#277383')
  for(let i=0;i<135;i++)mat(wave,(random()-.5)*8.245,.003,(random()-.5)*7.57,.032+random()*.558,.014+random()*.023,pick([aqua,blue,tile,jade]))
  for(let side of sides){
   B(wet,-4.54,.268,side*2.244,.193,.578,3.487,tile)
   B(wet,-4.54,.562,side*2.244,.248,.073,3.475,milk)
   B(wet,0,.289,side*3.927,9,.571,.124,blue)
   for(let i=0;i<7;i++)B(wet,-4.653,.186+i*.049,side*2.994,.043,.016,i%3?.117:.239,sand)
   for(let i=0;i<13;i++)B(wet,-4.675,.26,side*(.704+i*.254),.094,.458,.208,pick([lagoon,tile,blue]))
   const lip=G(wet,0,0,side*3.608,side===1?pi:0)
   B(lip,0,.895,0,.561,1.703,.492,tar)
   B(lip,0,1.673,.192,.737,.205,.865,smoke)
   B(lip,0,1.607,.627,.675,.156,.092,ochre)
   for(let j=-2;j<=2;j++)B(lip,.123*j,1.602,.655,.034,.158,.055,tar)
   const spill=G(lip,0,1.55,.645)
   for(let i=-2;i<=2;i++)B(spill,i*.121,-.508,0,.057,1.048,.044,i%2?jade:aqua)
   M(spill,(t,dt,f)=>{
    spill.visible=!!f.boat?.sluice31
    spill.scale.y=1.551-wave.position.y
   })
  }
  B(wet,-4.54,.311,0,.201,.586,1.156,blue)
  const pump=G(r,63.5,0,-60.4,-half)
  B(pump,0,.096,-.141,.841,.194,.518,tar)
  B(pump,0,.522,-.189,.626,.813,.38,lagoon)
  for(let i=0;i<5;i++)B(pump,0,.273+i*.069,.006,.487,.033,.041,ink)
  C(pump,0,1.04,-.183,.446,.448,.417,lead,14).rotation.x=half
  C(pump,0,1.04,.037,.366,.389,.069,tile,14).rotation.x=half
  C(pump,0,1.04,.099,.11,.111,.189,ink,9).rotation.x=half
  const valve=G(pump,0,1.04,.17)
  O(valve,0,0,0,.287,.038,copper,15)
  row(3,i=>B(valve,0,0,0,.548,.037,.051,copper).rotation.z=i*pi/3)
  C(valve,0,0,.016,.078,.078,.086,sand,10).rotation.x=half
  C(valve,.292,0,.064,.042,.056,.124,oak,8).rotation.x=half
  // Two empty floats wait in the basin for the folds at the counter.
  const rafts=[]
  for(let i of [0,1]){
   const base=G(wave)
   B(base,0,.027,0,.852,.093,.464,oak)
   for(const side of sides)B(base,.278*side,.078,0,.117,.074,.513,rust)
   const sail=fold31(base,1.097,i?cream:milk,i?rose:light)
   sail.position.y=.108
   const fan=fan31(base,1.343,i?cream:light,tile)
   fan.position.y=.072
   for(const val of [base,sail,fan])M(val,()=>{})
   rafts.push({base,sail,fan})
  }
  const gauge=G(r,73.647,crest,-60.398,half)
  C(gauge,0,.094,0,.236,.314,.187,ink,10)
  C(gauge,0,.581,0,.081,.15,.853,tile,10)
  C(gauge,0,1.194,0,.427,.445,.232,tar,20).rotation.x=half
  C(gauge,0,1.19,.116,.389,.395,.041,milk,20).rotation.x=half
  O(gauge,0,1.19,.144,.372,.013,ochre,19)
  const pGauge=G(gauge,0,1.19,.154)
  for(let i=-1;i<=1;i++){
   const k=G(gauge,0,1.19,.139)
   k.rotation.z=-i*1.122
   for(let j=0;j<2+i;j++)B(k,0,.304-j*.033,0,.126,.014,.011,lagoon)
  }
  B(pGauge,0,.104,0,.033,.311,.028,rust)
  C(pGauge,0,0,.052,.048,.053,.117,ink,9).rotation.x=half
  const gaugeGlass=G(r,72.939,0,-60.398,-half)
  B(gaugeGlass,0,1.716,0,1.177,3.496,.124,tile)
  B(gaugeGlass,0,1.719,.067,.915,3.267,.066,tar)
  for(let i=0;i<13;i++){
   face(gaugeGlass,-.231+.02*(i%4===0),.319+i*.232,.113,i%4===0?.292:.193,.047,milk)
  }
  const pointer=G(gaugeGlass,.183,.321,.138)
  B(pointer,0,0,0,.383,.122,.079,light)
  B(pointer,-.212,0,.022,.113,.102,.059,copper).rotation.z=.743
  // The two buoy tracks cannot intersect the stairs or the stepped wall.
  let drift=0,basinSeen=false
  for(const k of [pGauge,pointer,valve])M(k,()=>{})
  M(wave,(t,dt,f)=>{
   if(basinSeen&&f.eye&&Math.hypot(f.eye.x-68.5,f.eye.z+60)>78)return
   basinSeen=true
   const b=f.boat||{},flow=b.sluice31||0,level=b.clock31||0
   if(!f.reduce)drift+=flow*Math.min(dt,.215)
   valve.rotation.z=-.947*drift+flow*.162
   pGauge.rotation.z=(1-level)*1.122
   const ease=f.reduce?1:1-Math.exp(-dt*3.737)
   pointer.position.y+=(.321+1.324*level-pointer.position.y)*ease
   wave.position.y+=(.134+level*.183-wave.position.y)*ease
   for(const [i,item] of rafts.entries()){
    const a=drift*.439+pi*i+.46
    item.base.position.set(3.085*sin(a),f.reduce?0:-.004+.013*sin(t*2.4+i),2.032*cos(a))
    item.base.rotation.y=a+(f.reduce?0:.061*sin(t*1.34+i))
    item.base.rotation.x=f.reduce?0:.032*sin(t*1.814+i)
    item.sail.visible=b.fold31==='sail'
    item.fan.visible=b.fold31==='wing'
   }
  })
 }
 rain31()
}
