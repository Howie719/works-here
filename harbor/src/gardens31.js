// East Gardens. The outer quay follows the former nursery pontoons. The
// west edge has one opening, shared with the returning launch at berth 5.
const gardens31Ground=[
 [100.26,58.75,108,61.25,0,0,'x'],[108,51,113,68,0,0,'x'],
 [113,44,128,73,0,0,'x'],[128,49,132,68,0,0,'x'],
 [132,57,138,61,0,2,'x'],[138,52,144,66,2,2,'x']
]
const gardens31Places=[
 ['mist31','Rain wheel',125.5,49.6,-Math.PI/2,1.12,2.52],
 ['folio31','Leaf press',116,46,0,1.08,2.38],
 ['bowl31','Blue thread',121.8,71.8,Math.PI,.98,2.18],
 ['bay31','Wind bells',139.4,53.4,Math.PI*.5,1.46,2.42]
]
// Plinths and built-in furniture have one footprint each. All gaps between
// these shapes, including the way round the back of the house, can be walked.
const gardens31Glass=[
 [113.92,44.92,127.08,45.08],[113.92,45,114.08,51.46],
 [113.92,54.54,114.08,56],[126.92,45,127.08,50.12],
 [126.92,52.87,127.08,56],[113.92,55.92,117,56.08],[120,55.92,127.08,56.08]
]
const gardens31Beds=[
 // west approach, pocket of shade, and the first turn
 [110.93,51.55,112.68,57.86,.48,1],[108.51,62.01,110.14,66.54,.64,1],
 [111.88,60.47,115.01,62.48,.41,0],[112.55,65.38,115.76,67.49,.64,1],
 // the fernery, its central stone bed, and the two cuttings beds
 [119,46.24,121.5,51.68,.47,1],[114.35,47.41,115.28,50.52,.72,0],
 [123,45.4,126.58,46.29,.67,0],[121.83,53.73,126.29,55.48,.38,0],
 // a broken ribbon of low walls, behind which the path bends
 [122.73,57.52,127.05,59.14,.48,1],[116.91,57.34,118.19,58.44,.42,0],
 [127.14,63.43,131.48,65.24,.52,1],[124.87,66.6,126.67,71.68,.49,1],
 [116.37,67.59,121.48,68.56,.41,0],[113.48,69.36,115.31,72.34,.67,1],
 [128.72,49.36,131.6,50.68,.4,0],
 // upper landing
 [142.17,52.54,143.61,56.11,.47,1],[138.5,61.86,139.69,65.51,.51,0]
]
const gardens31Stops=[...gardens31Glass,...gardens31Beds,
 [115.05,45.45,116.95,46.53],[125.35,47.87,126.23,49.99],
 [117.31,60.13,124.4,64.64],[128.36,52.91,130.89,55.44],
 [120.57,71.32,123.03,72.28],[139.03,52.9,139.77,55.98],
 [142.36,61.15,143.19,63.48],[109.45,53.04,110.22,55.37],
 [115.97,70.24,116.76,72.57],[125.15,61.33,125.9,63.66],
 [129.33,65.89,131.66,66.65]
]
function gardens31Floor(x,z){
 return gardens31Ground.find(([a,b,c,d])=>x>=a&&x<=c&&z>=b&&z<=d)
}
function gardens31Height(x,z){
 return x>=138?2:x>132?(x-132)/3:0
}
function gardens31Free(x,z,boat={}){
 if(!Number.isFinite(x+z)||!gardens31Floor(x,z))return false
 // Keep both shoulders clear as the path meets the stepped quay.
 for(const dx of [-.275,.275])for(const dz of [-.275,.275]){
  const u=x+dx,v=z+dz
  if(u<100.26&&Math.abs(z-60)<.59)continue
  if(!gardens31Floor(u,v)||Math.abs(gardens31Height(u,v)-gardens31Height(x,z))>.22)return false
 }
 for(const [a,b,c,d] of gardens31Stops)
  if(Math.hypot(Math.max(a-x,0,x-c),Math.max(b-z,0,z-d))<.276)return false
 return true
}
function gardens31Sight(x,z,X,Z){
 if(X<100.26||Z<44)return true
 if(x<100.26||!gardens31Floor(x,z))return false
 // The handwheel cannot be grabbed from behind its iron pedestal. The
 // raised platen likewise occludes the press from the rear.
 if(Math.hypot(X-125.5,Z-49.6)<.13&&x>125.36)return false
 if(Math.hypot(X-116,Z-46)<.13&&z<45.97)return false
 const n=Math.ceil(Math.hypot(X-x,Z-z)/.064)
 for(let i=1;i<n;i++){
  const a=x+(X-x)*i/n,b=z+(Z-z)*i/n
  if(!gardens31Floor(a,b)||Math.abs(gardens31Height(a,b)-gardens31Height(x,z))>.88)return false
  for(const [u,v,j,k] of gardens31Glass)if(a>=u&&a<=j&&b>=v&&b<=k)return false
  if(a>=128.36&&a<=130.89&&b>=52.91&&b<=55.44)return false
 }
 return true
}
// Transient motion stays off the save. Returning after a night's growth is
// keyed to cityDay, never to a shift, actor, or ticket.
const gardens31Motion={mist:-1e6,press:-1e6,bell:-1e6,bowl:-1e6}
function gardens31Action(id,d,ctx,cmd=''){
 const {button,glance,showHint,play,saveShore,leavePage}=ctx
 const b=d.boat??={},day=d.cityDay??0
 // The two marks match the cuttings laid out on either side of the press.
 const key=(name,label)=>{
  const path=name==='fern'
   ?'M8 26Q12 12 20 2M10 20Q5 19 4 13Q10 14 10 20Q17 20 20 15Q14 15 10 20M13 14Q8 12 9 7Q14 9 13 14Q19 15 23 10Q18 10 13 14M16 9L14 4M16 9L23 6'
   :'M14 26V21L2 11L6 6L9 8L8 5L14 2L20 5L19 8L22 6L26 11L14 21ZM14 21L9 10M14 21V5M14 21L19 10'
  const glyph='<svg class="reach22" viewBox="-2 -2 32 32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+path+'"/></svg>'
  return button('gardens-'+name,glyph,'class="verb23" aria-label="'+label+'"')
 }
 function end(anim,sound,msg){
  gardens31Motion[anim]=performance.now()
  play(sound);saveShore();leavePage()
  if(msg)showHint(msg,2350)
 }
 if(id==='mist31'){
  if(performance.now()-gardens31Motion.mist<1590)return
  b.water31??=day
  b.sprays31=((b.sprays31||0)+1)%6
  return end('mist','mist31','')
 }
 if(id==='folio31'){
  if(cmd==='fern'||cmd==='fan'){
   b.leaf31=cmd;b.dried31=day
   if(d.journey)d.journey.sprig=cmd
   return end('press','leaf31','')
  }
  const msg=b.dried31<day?'Someone added the other leaf.':b.leaf31?'One more sheet.':'Press a leaf.'
  return glance('gardens',msg,key('fern','Press the fern')+key('fan','Press the fan leaf'))
 }
 if(id==='bowl31'){
  b.turn31=!b.turn31
  return end('bowl','porcelain31',b.turn31?'Blue thread holds the crack.':'')
 }
 if(id==='bay31'){
  if(performance.now()-gardens31Motion.bell<1410)return
  return end('bell','windBell31','')
 }
}
function paintGardens31(H,gl){
 const {root,group:G,box:B,rod:R,ball:E,cyl:C,face:F,torus:O,move:M,sign:S}=H
 const q=G(root),pi=Math.PI,half=pi/2,{sin,cos}=Math
 q.name='East Gardens'
 const sea='#234455',night='#102a3b',teal='#347074',slate='#486472',stone='#617580',patina='#448984',verd='#6c9a84',milk='#dcdac3',ink='#122638',sun='#ffdc9a',gold='#c59e67',rust='#9e553f',tin='#8faca4',fire='#ea814e',wood='#7c5540',soot='#304554',blue='#3a7d99'
 const frond=['#225757','#377467','#338079','#4d907d','#69a181','#789775']
 const both=[-1,1],soil='#3c4143'
 let seed=710655
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function pick(a){return a[Math.floor(rnd()*a.length)]}
 function row(n,fn){for(let i=0;i<n;i++)fn(i)}
 function rod(p,a,b,r,c,n=5){return R(p,a,b,r,c,n)}
 function patch(p,x,y,z,w,d,c){
  F(p,[[x-w/2,y,z-d/2],[x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2,y,z-d/2]],c)
 }
 const now=(k)=>Math.max(0,(performance.now()-gardens31Motion[k])*.001)
 // Blue-grey paving blocks are cut flush to the edges of each terrace.
 for(const [a,b,c,d,h,j] of gardens31Ground){
  const x=(a+c)/2,z=(b+d)/2,w=c-a,l=d-b
  if(a===100.26){
   B(q,x,-.154,z,w,.286,l,wood)
   row(31,i=>{
    const u=a+w*(i+.5)/31
    B(q,u,-.013,z,w/31-.009,.033,l,pick([wood,'#815e50','#896955']))
    for(let k of both)C(q,u,.005,z+k, .013,.013,.011,slate,5)
   })
   for(let k of both)row(5,i=>{
    const u=a+.161+(w-.322)*i/4
    C(q,u,-1,z+1.117*k,.111,.134,1.897,ink,8)
    C(q,u,-.611,z+1.117*k,.134,.141,.108,slate,8)
   })
   continue
  }
  if(h!==j){
   row(12,i=>{
    const top=(i+1)/6
    B(q,a+.25+i*.5,(top-1.82)/2,z,.501,top+1.82,l,stone)
    B(q,a+.035+i*.5,top+.004,z,.072,.009,l-.037,i%3?tin:gold)
    B(q,a+.268+i*.5,top+.002,z,.365,.012,l-.39,i%2?slate:'#526675')
   })
   continue
  }
  B(q,x,(h-1.871)/2-.012,z,w,h+1.871,l,soot)
  B(q,x,h-.062,z,w,.123,l,slate)
  const n=Math.ceil(w/1.4),m=Math.ceil(l/.96)
  row(m,i=>row(n,k=>{
   const u=a+w*(k+.5)/n,v=b+l*(i+.5)/m
   patch(q,u,h+.002,v,w/n-.016,l/m-.014,pick(['#556272','#5b6670','#566770','#596975','#606970']))
   if(rnd()<.13)patch(q,u,h+.005,v+.22,w/n*.7,.026,'#435562')
  }))
 }
 // This perimeter is also the footprint used by gardens31Free above. Deck
 // stairs climb by 2 m. All other shares between rectangles stay open.
 function rail(a,b,u,v,y=0,t=y){
  const dx=u-a,dz=v-b,n=Math.ceil(Math.hypot(dx,dz)/1.72)
  row(n+1,i=>{
   const x=a+dx*i/n,z=b+dz*i/n,h=y+(t-y)*i/n
   B(q,x,h+.47,z,.069,1.068,.069,teal)
   B(q,x,h+.069,z,.109,.187,.109,slate)
   if(i%4===0&&a>106&&u!==132&&u!==138&&t===y){
    C(q,x,h+1.056,z,.064,.066,.138,sun,7)
    C(q,x,h+1.141,z,.094,.101,.043,night,7)
   }
  })
  for(let h of [.335,.679,1])rod(q,[a,y+h,b],[u,t+h,v],h===1?.048:.018,h===1?gold:teal)
 }
 const coast=[[100.26,59.08],[100.26,58.75],[108,58.75],[108,51],[113,51],[113,44],[128,44],[128,49],[132,49],[132,57],[138,57,2],[138,52,2],[144,52,2],[144,66,2],[138,66,2],[138,61,2],[132,61],[132,68],[128,68],[128,73],[125.12,73],[122.55,73],[119.44,73],[116.84,73],[113,73],[113,68],[108,68],[108,61.25],[100.26,61.25],[100.26,60.92]]
 for(let i=0;i+1<coast.length;i++){
  const [x,z,y=0]=coast[i],[u,v,t=0]=coast[i+1]
  if(z===73&&v===73&&(u===122.55||u===116.84))continue
  rail(x,z,u,v,y,t)
  if(Math.min(x,u)<108||y!==t)continue
  const dx=u-x,dz=v-z,along=dx!==0,size=Math.hypot(dx,dz)
  B(q,(u+x)/2,-1.164,(v+z)/2,along?size:.091,.497,along?.091:size,'#1b3942')
  row(Math.ceil(size/3),j=>{
   const f=(j+.5)/Math.ceil(size/3)
   B(q,x+dx*f,(y-1.753)/2,z+dz*f,.152,y+1.711,.152,wood)
   for(let h of [-.42,-.883])B(q,x+dx*f,h,z+dz*f,.171,.061,.171,slate)
  })
 }
 // The greenhouse uses a folded ridge made from salvaged tram shelter
 // windows. A strip of warm transoms leads along two cooler aisles.
 for(const [a,b,c,d] of gardens31Glass){
  const nx=c-a,nz=d-b,w=Math.max(nx,nz),n=Math.ceil(w/1.785)
  const frame=G(q,(a+c)*.5,0,(b+d)*.5,nz>nx?half:0)
  B(frame,0,.359,0,w,.718,.177,teal)
  B(frame,0,.752,0,w+.019,.106,.216,tin)
  for(const y of [2.811,3.756,4.5])B(frame,0,y,0,w,.094,.129,y===4.5?patina:teal)
  // Translucent in WebGL. Untinted clear lights in the software renderer
  // have the same wirework and the same coloured transom overhead.
  if(gl&&typeof THREE!=='undefined'){
   const m=new THREE.MeshBasicMaterial({color:'#749b99',transparent:true,opacity:.197,side:THREE.DoubleSide,depthWrite:false})
   const glass=new THREE.Mesh(new THREE.PlaneGeometry(w,2.985),m)
   glass.position.y=2.275
   frame.add(glass)
  }
  row(n+1,j=>{
   let x=(j/n-.5)*w
   B(frame,x,2.255,0,.11,4.51,.165,teal)
   for(let y of [.64,2.8,3.704])B(frame,x,y,0,.139,.125,.191,slate)
   if(j===n)return
   x+=w/(2*n)
   B(frame,x,2.402,0,.029,3.271,.068,patina)
   B(frame,x,4.124,0,w/n-.076,.728,.065,(a+j)%5<1?'#e5be7d':(j%5===2?'#648d8d':'#3d686f'))
   for(let d of both){
    const p=d*(w/n-.172)*.24
    rod(frame,[x,3.84,.047],[x+p,4.37,.047],.022,teal)
    rod(frame,[x+p,4.37,.047],[x+2*p,3.84,.047],.022,teal)
   }
   // Thin diagonal stays between each sill and the upper rail.
   for(let d of [-.17,.09])rod(frame,[x+w/n*d,.789,0],[x+w/n*(d+.064),2.808,0],.009,tin)
  })
 }
 const ridge=G(q,120.5,0,50.5)
 for(let k of both){
  B(ridge,0,4.54,k*5.5,13.28,.254,.245,night)
  B(ridge,0,4.39,k*5.621,13.31,.159,.158,gold)
  B(ridge,k*6.5,4.54,0,.245,.254,11.13,night)
  B(ridge,k*6.621,4.39,0,.158,.159,11.14,gold)
 }
 // Segment endpoints are common to both the structural ribs and roof
 // lights. The shaded half looks toward the city, the light half seaward.
 const profile=[[-5.59,4.51],[-4.974,5.891],[-3.705,7.07],[-1.31,7.92],[-1.31,8.523],[0,9.025],[1.31,8.523],[1.31,7.92],[3.705,7.07],[4.974,5.891],[5.59,4.51]]
 const roof=(x,n)=>[x,profile[n][1],profile[n][0]]
 row(9,i=>{
  const x=-6.5+i*1.625
  row(profile.length-1,j=>{
   const a=roof(x,j),b=roof(x,j+1)
   rod(ridge,a,b,.072,j===3||j===6?gold:teal)
   if(i<8){
    const A=roof(x+1.625,j),D=roof(x+1.625,j+1)
    const c=j===3||j===6?(i%4===2?tin:'#f2cf89'):j===5||j===4?patina:j<5?pick(['#486e79','#577f85','#638d89']):pick(['#89b09c','#82aca5','#91b4a0'])
    F(ridge,[a,b,D,A],c)
    if(j===1||j===8||j===4||j===5)rod(ridge,roof(x+.81,j),roof(x+.81,j+1),.025,teal)
   }
  })
  if(i%2===0){
   rod(ridge,[x,4.489,-5.52],[x,4.489,5.52],.064,teal)
   rod(ridge,[x,4.49,0],roof(x,5),.038,teal)
   for(let k of both){
    rod(ridge,[x,4.487,0],roof(x,k>0?8:2),.039,teal)
    rod(ridge,[x,4.49,k*3.648],[x,6.905,k*3.648],.042,teal)
   }
  }
 })
 row(profile.length,j=>rod(ridge,roof(-6.523,j),roof(6.523,j),j===5?.095:.044,j===5?gold:teal))
 for(let d of both){
  const x=d*6.506
  row(profile.length-1,j=>{
   const a=roof(x,j),b=roof(x,j+1)
   F(ridge,[[x,4.5,0],a,b],j%2?'#99ad95':'#678688')
   rod(ridge,[x+d*.033,4.5,0],[x+d*.033,b[1],b[2]],.035,teal)
  })
  const rosette=G(ridge,d*6.587,5.998,0,d*half)
  C(rosette,0,0,-.065,.495,.495,.153,teal,12).rotation.x=half
  C(rosette,0,0,0,1.213,1.213,.155,teal,20).rotation.x=half
  O(rosette,0,0,.082,1.197,.045,gold,24)
  row(10,j=>{
   const a=j*pi/5
   const leaf=G(rosette);leaf.rotation.z=a
   F(leaf,[[0,.12,.091],[-.215,.635,.09],[0,1.079,.09],[.215,.635,.09]],j%2?'#b6debd':'#ebd493')
  })
  C(rosette,0,0,.098,.206,.206,.05,sun,14).rotation.x=half
 }
 // The glow is a shared radial falloff around the actual lamp. Only
 // planes drawing light have no collision or solid support.
 let glowSource
 function halo(x,y,z,w,h,power,plane='eye'){
  if(!gl)return
  let s
  if(!glowSource){
   glowSource=s=S(q,x,y,z,1,1,(ctx,u,v)=>{
    const r=ctx.createRadialGradient(u/2,v/2,0,u/2,v/2,u*.5)
    r.addColorStop(0,'#ffdb9b');r.addColorStop(.281,'#ffc47587')
    r.addColorStop(.63,'#f99c513f');r.addColorStop(1,'#fca45c00')
    ctx.fillStyle=r;ctx.fillRect(0,0,u,v)
   },64,64)
  }else{
   s=glowSource.clone()
   s.material=glowSource.material.clone()
   s.position.set(x,y,z)
   q.add(s)
  }
  s.scale.set(w,h,1)
  s.rotation.set(plane==='floor'?-half:0,plane==='side'?half:0,0)
  Object.assign(s.material,{transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,alphaTest:0,fog:false})
  M(s,(t,dt,f)=>{
   const night=Math.min(1,Math.max(0,(Math.abs((f.minute??750)-725)-282)/102))
   s.material.opacity=power*(.09+.91*night)
   if(plane==='eye'&&f.eye)s.rotation.y=Math.atan2(f.eye.x-x,f.eye.z-z)
  })
 }
 for(const k of both)halo(120.5+k*6.738,5.98,50.5,5.05,5.05,.372,'side')
 halo(129.625,12.05,54.175,6.1,5.4,.49)
 for(const z of [48.4,53.25])for(const x of [116.84,120.49,124.32]){
  halo(x,.012,z,6.48,5.19,.209,'floor')
 }
 halo(113.85,.015,53.06,4.59,3.63,.384,'floor')
 halo(121.81,.016,70.03,4.89,4.19,.296,'floor')
 // Slim oil lamps, one bulb above each exit.
 function bulb(p,x,y,z,l,scale=1){
  rod(p,[x,y,z],[x,y-l,z],.017,ink)
  const f=G(p,x,y-l,z)
  f.scale.setScalar(scale)
  C(f,0,-.011,0,.101,.244,.136,teal,9)
  C(f,0,-.09,0,.241,.241,.026,sun,9)
  E(f,0,-.169,0,.083,.124,.083,sun,7)
  halo(x,y-l-.225,z,3.45,3.45,.472)
 }
 for(let x of [114,117.25,120.5,123.75,127])for(let z of [48.346,53.225])bulb(q,x,4.506,z,.718+.321*rnd())
 // A few hanging baskets interrupt the repeating metal window rhythm.
 // These are tied into the crossbars above, out of player reach.
 for(const [x,z,y] of [[117.25,46.94,2.88],[120.5,55.15,2.47],[123.75,47.4,2.626],[123.75,53.94,2.918],[114,50.21,2.768]]){
  const pot=G(q,x,y,z)
  for(let i=0;i<3;i++){
   const a=2*i*pi/3
   rod(pot,[0,4.49-y,0],[.246*sin(a),.026,.246*cos(a)],.009,wood)
  }
  C(pot,0,-.1,0,.234,.141,.241,rust,10)
  C(pot,0,.011,0,.255,.257,.067,'#c67f54',10)
  C(pot,0,.048,0,.217,.217,.013,soil,10)
  for(let k=0;k<9;k++){
   const a=k*2.39
   blade(pot,0,.05,0,a,.231+.166*sin(k*7),.38+.102*cos(a),.085,frond[k%6],frond[(k+4)%6])
  }
  for(let k of [-1,1]){
   rod(pot,[k*.15,.047,0],[k*.317,.481,.143],.013,verd)
   E(pot,k*.317,.481,.143,.069,.051,.05,k===1?sun:fire,7)
  }
 }
 for(let z of [51.412,54.586]){
  B(q,113.864,1.604,z,.275,3.208,.176,teal)
  B(q,113.769,.427,z,.104,.076,.192,tin)
 }
 B(q,113.882,3.201,53,.236,.213,3.347,teal)
 for(let z of [51.57,54.43])rod(q,[113.887,2.6,z],[113.887,3.146,z<53?z+.588:z-.588],.052,patina)
 // Old header tank. Its floating gauge carries a luminous, folded
 // seed-head. The fluted tank is visible well before the jetty.
 const tower=G(q,129.625,0,54.175)
 B(tower,0,.386,0,2.53,.772,2.53,stone)
 B(tower,0,.767,0,2.572,.113,2.572,tin)
 for(let k of both)for(let l of both){
  B(tower,k*1.023,5.12,l*1.023,.144,8.72,.144,teal)
  for(let i=0;i<4;i++){
   const y=.772+2.126*i
   B(tower,k*1.025,y+.068,l*1.023,.182,.211,.192,gold)
   rod(tower,[k*1.03,y,1.03*l],[k*1.03,y+2.13,-1.03*l],.038,patina)
   rod(tower,[k*1.03,y,1.03*l],[-k*1.03,y+2.13,l*1.03],.038,patina)
  }
 }
 C(tower,0,5.267,0,.158,.229,9.543,wood,10)
 C(tower,0,9.423,0,1.694,1.767,.287,teal,18)
 C(tower,0,10.473,0,1.399,1.399,2.04,patina,18)
 row(18,i=>{
  const a=i*pi/9
  for(let h of [9.757,11.262])rod(tower,[1.389*sin(a),h,1.389*cos(a)],[1.438*sin(a),h,1.438*cos(a)],.04,gold)
  B(tower,1.393*sin(a),10.48,1.393*cos(a),.078,2.076,.078,teal)
 })
 for(let y of [9.738,11.212,11.498])C(tower,0,y,0,1.447,1.447,.092,y===11.212?gold:night,18)
 C(tower,0,12.073,0,.591,.812,1.147,sun,12)
 C(tower,0,12.738,0,.18,1.226,.398,teal,12)
 C(tower,0,13.789,0,.076,.133,1.948,teal,9)
 const seedHead=G(tower,0,14.411,0)
 E(seedHead,0,0,0,.265,.324,.265,gold,9)
 row(8,j=>{
  const petal=G(seedHead,0,0,0,j*pi/4)
  rod(petal,[0,0,0],[0,1.162,1.483],.033,teal)
  F(petal,[[0,.05,0],[-.291,.525,.671],[0,1.139,1.434],[.279,.706,.622]],j%2?gold:tin)
  E(petal,0,1.148,1.464,.083,.105,.083,sun,6)
 })
 M(seedHead,(t,dt,f)=>seedHead.rotation.y=f.reduce?.13:.146*t)
 // Folds are geometry. Each blade has a ridge, a paler underside and a
 // drooping tip. Fronds above the path clear the player's head.
 function blade(p,u,y,v,a,rise,radius,w,c1,c2){
  const dx=cos(a),dz=sin(a)
  const pt=(t,k,o)=>[u+radius*t*dx-o*dz,y+rise*k,v+radius*t*dz+o*dx]
  const root=pt(0,0,0),tip=pt(1,.771,0),mid=pt(.507,.949,0)
  F(p,[root,pt(.433,.774,-w),pt(.793,.883,-w*.618),tip,mid],c1)
  F(p,[root,mid,tip,pt(.76,.871,.653*w),pt(.442,.752,w)],c2)
 }
 function bunch(p,x,y,z,size,n=7){
  const a=rnd()*pi
  row(n,j=>blade(p,x,y,z,a+2.39*j,size*(.45+.758*rnd()),size*(.263+.386*rnd()),size*(.087+.045*rnd()),pick(frond.slice(1)),pick(frond.slice(0,4))))
 }
 function tree(x,y,z,h,r){
  const p=G(q,x,y,z)
  const lean=.155*sin(h)
  rod(p,[0,0,0],[lean,h,0],.127,wood,8)
  row(8,i=>C(p,lean*i/8,i*h/8+.089,0,.134,.139,.079,i%2?slate:'#a38357',8))
  C(p,0,.139,0,.171,.255,.28,wood,9)
  for(const k of both)rod(p,[0,.047,0],[k*.336,.012,.162],.079,wood)
  row(12,i=>{
   const a=i*2.391,l=r*(.66+.34*rnd()),u=cos(a),v=sin(a),c=h+(i%4===0?.316:-.23)+rnd()*.43
   const col=pick(frond.slice(0,4))
   const point=(f,b,w)=>[lean+u*f*l-w*v,c+b,v*f*l+w*u]
   const tip=point(.998,-.31,0),stem=point(.327,.362,0),bend=point(.741,.167,0)
   rod(p,[lean,h-.092,0],stem,.034,verd)
   rod(p,stem,bend,.024,verd)
   for(let k of both){
    F(p,[stem,point(.625,.265,k*.162),bend],col)
    F(p,[bend,point(.761,.132,k*.176),tip],col)
    row(5,j=>{
     const f=.312+j*.102,t=j/5
     const a=point(f,.36-.201*t,0)
     const b=point(f+.107,.31-.16*t,.122*k)
     const d=point(f+.245,-.039-.178*t,k*(.322-.054*t))
     F(p,[a,b,d],k===1?col:pick(frond))
    })
   }
  })
  E(p,lean,h-.033,0,.18,.212,.16,patina,6)
 }
 // Each bed ends in a narrow fired-clay lip, with a band of turquoise
 // replacement tiles. The salvaged corner pieces never obstruct a turn.
 function curb(x,z,w,l,h,tone,edging=patina){
  const base=gardens31Height(x,z)
  B(q,x,base+.021,z,w+.086,.058,l+.086,'#293f4c')
  B(q,x,h*.5-.013,z,w,h+.026,l,tone)
  for(const d of both){
   if(w>l){
    B(q,x-.29*w,h-.083,z+d*(l/2+.007),.195,.052,.016,gold)
    B(q,x+.28*w,h-.083,z+d*(l/2+.007),.296,.052,.016,verd)
   }else{
    B(q,x+d*(w/2+.007),h-.083,z-.292*l,.016,.052,.183,gold)
    B(q,x+d*(w/2+.007),h-.083,z+.297*l,.016,.052,.342,verd)
   }
  }
  B(q,x,h-.083,z,w+.014,.048,l+.014,edging)
  B(q,x,h+.013,z,w-.156,.027,l-.156,soil)
  for(let d of both){
   B(q,x+d*(w/2-.042),h+.032,z,.096,.067,l+.012,tin)
   B(q,x,h+.032,z+d*(l/2-.042),w-.079,.067,.096,tin)
  }
 }
 for(const [a,b,c,d,h,tall] of gardens31Beds){
  const u=(a+c)/2,v=(b+d)/2,w=c-a,l=d-b,j=gardens31Height(u,v)
  curb(u,v,w,l,h+j,pick([teal,slate,stone,soot]))
  if(tall)tree(u,j+h,v,3.03+rnd()*1.42,Math.min(2.36,1.318+.256*Math.max(w,l)))
  const count=Math.max(4,Math.floor(w*l*1.185))
  row(count,k=>{
   const x=a+.226+rnd()*(w-.452),z=b+.223+rnd()*(l-.446),s=.36+rnd()*.51
   bunch(q,x,j+h+.022,z,s,5)
   if(k%3===1){
    const f=G(q,x,j+h+.022,z)
    rod(f,[0,0,0],[.083,s+.157,.046],.013,verd)
    E(f,.083,s+.185,.046,.057,.127,.066,k%2?fire:milk,6)
    F(f,[[.083,s+.106,.046],[-.072,s+.226,.072],[.08,s+.194,.058]],sun)
   }
  })
 }
 // A long shallow basin. A flush terra-cotta rim and bands of short white
 // glints distinguish the water from the hard paths even in the dark.
 const pond=G(q,120.855,0,62.385)
 B(pond,0,.025,0,7.181,.062,4.59,night)
 B(pond,0,.131,0,7.09,.262,4.51,teal)
 B(pond,0,.263,0,6.782,.022,4.29,'#244e59')
 for(let d of both){
  B(pond,0,.266,d*2.158,7.124,.244,.188,'#8f7260')
  B(pond,d*3.45,.266,0,.186,.244,4.208,'#8f7260')
  row(12,i=>B(pond,(i-5.5)*.589,.391,d*2.158,.586,.056,.192,i%4===0?gold:stone))
  row(7,i=>B(pond,d*3.45,.391,(i-3)*.584,.195,.056,.579,stone))
 }
 row(70,i=>{
  const u=(rnd()-.5)*6.224,v=(rnd()-.5)*3.887
  patch(pond,u,.278,v,.067+rnd()*.337,.015+rnd()*.028,pick(['#43828b','#658f94','#a0b3a1','#416677']))
 })
 row(33,i=>{
  const a=i*2.398,x=(2.44+.61*rnd())*sin(a),z=(1.297+.51*rnd())*cos(a)
  const r=.147+rnd()*.188
  C(pond,x,.286,z,r,r,.029,pick(frond),10)
  F(pond,[[x,.302,z],[x+r*.808,.302,z-r*.456],[x+r*.935,.302,z-r*.178]],sea)
  if(i%5===2){
   rod(pond,[x,.291,z],[x,.378,z],.014,verd)
   row(6,k=>{
    const a=k*pi/3
    F(pond,[[x,.348,z],[x+.062*sin(a-.7),.399,z+.062*cos(a-.7)],[x+.119*sin(a),.464,z+.119*cos(a)],[x+.063*sin(a+.7),.399,z+.063*cos(a+.7)]],k%2?milk:'#f0b0a4')
   })
   E(pond,x,.402,z,.038,.048,.038,sun,7)
  }
 })
 const school=G(pond)
 row(3,j=>{
  const fish=G(school,.194+.317*j,.29,.186*j-.318,.68-.26*j)
  E(fish,0,0,0,.06,.015,.192,j===2?milk:fire,8)
  E(fish,.002,.009,-.014,.059,.015,.049,j===2?fire:milk,8)
  F(fish,[[-.094,.004,-.24],[0,.007,-.104],[.091,.004,-.242],[0,.007,-.216]],gold)
 })
 M(school,(t,dt,f)=>{
  const a=f.reduce?0:.189*t
  school.position.set(1.07*cos(a),0,.659*sin(a))
  school.rotation.y=-a
 })
 // Low benches on steel skids. Seen from the path their legs, armrests
 // and the screws fastening the back to the saddle all line up.
 function seat(x,z,ry){
  const s=G(q,x,gardens31Height(x,z),z,ry)
  for(let k of both){
   const u=k*.923
   B(s,u,.221,0,.075,.445,.573,teal)
   B(s,u,.069,.002,.119,.137,.661,night)
   B(s,u,.011,.002,.167,.037,.713,'#243f48')
   B(s,u,.657,-.272,.077,.774,.063,teal)
   B(s,u,.682,0,.076,.058,.583,wood)
   rod(s,[u,.438,.208],[u,.68,.231],.024,teal)
   for(let y of [.737,.941])C(s,u,y,-.162,.015,.015,.017,gold,7).rotation.x=half
  }
  row(5,i=>B(s,0,.471,(i-2)*.119,2.32,.066,.109,i===3?'#906646':wood))
  for(let i of both)B(s,0,.841+.101*i,-.203,2.317,.179,.077,'#986640')
 }
 seat(109.832,54.205,-half);seat(116.368,71.402,half)
 seat(125.528,62.495,-half);seat(130.495,66.275,pi)
 seat(142.78,62.317,half);seat(139.41,54.817,-half)
 // A salvaged tram stop roof shades the tea bowl.
 for(let d of both){
  for(let k of both){
   const x=121.8+k*1.156,z=71.8+.393*d
   B(q,x,1.467,z,.118,2.934,.118,teal)
   rod(q,[x,2.297,z],[x-.59*k,2.895,z],.045,teal)
  }
  B(q,121.8,2.984+d*.031,71.8+d*.393,3.664,.203,.169,teal)
 }
 row(12,j=>{
  const x=121.8+(j-5.5)*.334
  B(q,x,3.057,71.371,.332,.063,2.855,j%2?'#bcd3b8':'#66958d').rotation.x=-.089
  B(q,x,2.857,69.965,.331,.177,.041,j%2?milk:patina)
 })
 for(let k of both)bulb(q,121.8+k*.991,2.901,71.412,.308)
 // An open leaf press with two removable shapes. Its lower board stays
 // bolted to the worktable as the hinged platen comes down, then lifts.
 function trestle(x,z,angle,w,h,d){
  const p=G(q,x,0,z,angle)
  for(let j of both){
   B(p,j*(w*.5-.122),h/2,0,.086,h,d*.727,teal)
   B(p,j*(w*.5-.122),.06,0,.104,.122,d*.88,slate)
  }
  B(p,0,.236,0,w-.212,.099,.141,wood)
  B(p,0,h-.081,0,w,.118,d,wood)
  row(6,j=>B(p,0,h-.021,(j-2.5)*d/6,w,.045,d/6-.007,j%2?wood:'#906447'))
  return p
 }
 const press=trestle(116,46,0,1.9,.882,1.06)
 const base=G(press,0,.885,0)
 B(base,0,.036,0,.942,.072,.718,teal)
 B(base,0,.112,0,.831,.089,.635,'#c4b79a')
 B(base,0,.163,0,.826,.014,.632,milk)
 for(let k of both){
  C(base,k*.427,.141,-.334,.042,.042,.154,gold,12)
  C(base,k*.427,.211,-.334,.056,.055,.036,teal,8)
 }
 const lid=G(base,0,.196,-.327)
 B(lid,0,.021,.326,.817,.068,.673,wood)
 B(lid,0,-.017,.325,.765,.017,.607,milk)
 for(const x of [-.242,.242]){
  B(lid,x,.078,.318,.061,.051,.671,teal)
  B(lid,x,.107,.607,.046,.109,.053,gold)
 }
 rod(lid,[-.253,.146,.609],[.253,.146,.609],.031,teal,10)
 function sample(parent,x,y,z,a,fan,c){
  const p=G(parent,x,y,z,a)
  const v=(x,z)=>[x,0,z]
  if(fan){
   row(13,i=>{
    const u=(i-6)*.137
    const a=u-.063,b=u+.063
    F(p,[v(0,.057),v(.228*sin(a),.057-.228*cos(a)),v(.212*sin(b),.057-.212*cos(b))],i%2?c:'#789f77')
   })
   rod(p,[0,0,.138],[0,0,-.069],.0039,c,4)
  }else{
   rod(p,[0,0,.19],[0,0,-.192],.0039,c,4)
   row(8,j=>{for(const k of both){
    const l=.036+.07*sin(pi*(j+1)/9),h=.111-j*.038
    F(p,[v(0,h),v(k*l*.66,h-.078),v(k*l,h-.079),v(k*l*.46,h-.009)],c)
   }})
  }
  return p
 }
 for(let d of both){
  const x=.657*d
  B(base,x,.013,0,.294,.029,.54,'#d3c7aa')
  sample(base,x,.031,0,.039*d,d>0,teal)
  C(base,x,.051,.204,.011,.011,.057,gold,6)
 }
 const pressLeaves=[]
 for(let i=0;i<2;i++){
  const leaf=sample(base,-.105,.174,0,-.198,i===1,teal)
  const print=sample(lid,-.105,-.029,.322,.184,i===1,'#9b6247')
  pressLeaves.push([leaf,print])
 }
 // Someone added a cutting of the other kind to the facing margin.
 for(const i of [0,1]){
  const transfer=sample(base,.171,.174,.004,.179,i===0,'#b27d54')
  M(transfer,(t,dt,f)=>transfer.visible=f.boat?.dried31<(f.cityDay??0)&&f.boat.leaf31===(i?'fan':'fern'))
 }
 for(const d of both){
  C(base,d*.243,.172,.285,.016,.016,.009,gold,7)
  B(base,d*.328,.175,-.284,.113,.014,.036,gold)
  for(const z of [-.253,.239]){
   B(lid,d*.378,-.029,.326+z,.057,.013,.087,gold)
   C(lid,d*.378,-.036,.326+z,.012,.012,.009,teal,7)
  }
 }
 for(const y of [.084,.107,.132]){
  B(base,0,y,.317,.796,.006,.012,y>.111?milk:tin)
 }
 O(base,0,.081,.358,.033,.006,gold,14)
 B(base,0,.106,.354,.037,.028,.024,wood)
 M(lid,(t,dt,f)=>{
  const elapsed=now('press')
  const dip=f.reduce?0:Math.min(1,elapsed/.29,Math.max(0,(1.24-elapsed)/.59))
  lid.rotation.x=-1.191*(1-dip)
 })
 for(let j=0;j<2;j++)for(const [i,m] of pressLeaves[j].entries()){
  M(m,(t,dt,f)=>m.visible=f.boat?.leaf31===(j?'fan':'fern')&&(i===0||now('press')>.28))
 }
 // Rain wheel. The handwheel and all the green pipes belong to the same
 // assembly. The mist appears only below a spray bar, never in the sky.
 const tap=G(q,125.5,0,49.6,-half)
 B(tap,0,.621,-.317,.637,1.242,.592,teal)
 B(tap,0,.109,-.317,.704,.221,.682,stone)
 B(tap,0,1.281,-.317,.697,.09,.639,tin)
 B(tap,0,.974,-.028,.517,.496,.108,sea)
 C(tap,0,1.056,.06,.111,.111,.159,gold,16).rotation.x=half
 const wheel=G(tap,0,1.056,.145)
 O(wheel,0,0,0,.232,.024,rust,22)
 C(wheel,0,0,0,.067,.067,.091,teal,12).rotation.x=half
 row(6,i=>{
  const a=i*pi/3
  rod(wheel,[0,0,0],[.232*sin(a),.232*cos(a),0],.013,gold,8)
  E(wheel,.232*sin(a),.232*cos(a),.013,.029,.029,.018,fire,7)
 })
 C(wheel,0,.223,.058,.027,.038,.116,wood,8).rotation.x=half
 // A cast droplet and an enamel drip tray below the spindle.
 for(const k of both){
  B(tap,.267*k,.694,-.004,.014,.662,.071,patina)
  B(tap,0,.487+k*.022,-.002,.417,.012,.062,slate)
 }
 B(tap,0,.647,-.009,.197,.191,.068,teal)
 F(tap,[[0,.56,.026],[-.056,.638,.026],[0,.728,.026],[.056,.638,.026]],milk)
 B(tap,0,.244,.013,.451,.034,.245,sea)
 B(tap,0,.269,.122,.446,.034,.026,tin)
 row(7,i=>B(tap,(i-3)*.062,.264,.061,.034,.019,.104,patina))
 for(let i of both)C(tap,.233*i,.341,-.004,.027,.027,.046,gold,6).rotation.x=half
 M(wheel,(t,dt,f)=>{
  const u=Math.max(0,1-now('mist')/.56)
  wheel.rotation.z=((f.boat?.sprays31??0)-(f.reduce?0:u*u))*pi/3
 })
 const pipe=(a,b)=>rod(tap,a,b,.038,patina,8)
 pipe([0,1.302,-.412],[0,2.259,-.412])
 pipe([0,2.259,-.412],[-1.54,2.259,-.412])
 for(let u of [0,-.492,-1.469])E(tap,u,2.259,-.412,.059,.059,.059,gold,8)
 const trough=G(tap,-1.09,0,-.303)
 B(trough,0,.31,0,1.166,.62,.65,stone)
 B(trough,0,.631,0,1.246,.091,.818,teal)
 B(trough,0,.679,0,1.191,.015,.762,soil)
 const bloom=G(trough,0,.677,0)
 for(let i=-1;i<=1;i++){
  const u=.381*i,h=.623+.123*cos(3*i)
  C(tap,u-1.09,2.195,-.412,.056,.093,.098,gold,10)
  bunch(trough,u,.68,0,.425,7)
  rod(trough,[u,.672,0],[u,.683+h,0],.011,patina)
  row(8,j=>{
   const a=pi*j/4
   F(bloom,[[u,h-.024,0],[u+.124*sin(a-.567),h+.095,.124*cos(a-.567)],[u+.178*sin(a),h+.099,.178*cos(a)],[u+.12*sin(a+.47),h+.068,.12*cos(a+.47)]],j%2?milk:'#eca699')
  })
  E(bloom,u,h+.037,0,.047,.081,.047,sun,7)
 }
 M(bloom,(t,dt,f)=>bloom.visible=f.boat?.water31<(f.cityDay??0))
 const drops=G(tap)
 const flecks=[]
 row(42,j=>{
  const angle=rnd()*pi*2,k=E(drops,0,0,0,.008,.019,.008,j%2?milk:'#8dcfce',4)
  flecks.push([k,(j%3)*.381-1.471,angle,rnd()])
 })
 // Each bead moves in its own local frame when meshes are batched.
 for(const [drop,u,a,delay] of flecks)M(drop,(t,dt,f)=>{
  const age=now('mist'),v=(age-delay*.46)/.445
  drop.visible=age<1.59&&v>0
  if(!drop.visible)return
  const phase=v%1
  drop.position.set(u+sin(a)*.136*phase,2.152-1.397*phase*phase,-.412+cos(a)*.192*phase)
 })
 // A repaired porcelain bowl. A cobalt stitch bridges the fracture at
 // the rim. Turning it exposes the repair to the person beside the table.
 const tea=trestle(121.8,71.8,pi,2.327,.879,.936)
 B(tea,.134,.894,.051,.811,.026,.656,teal).rotation.y=.115
 const china=G(tea,.058,.907,.018)
 china.scale.setScalar(1.177)
 C(china,0,.02,0,.104,.096,.04,sea,22)
 C(china,0,.119,0,.211,.103,.164,milk,24)
 C(china,0,.201,0,.21,.21,.009,blue,24)
 C(china,0,.209,0,.197,.195,.009,'#b9c9bd',24)
 C(china,0,.216,0,.17,.167,.006,'#835645',24)
 for(let k of both){
  rod(china,[0,.064,-.123],[k*.018,.118,-.159],.0039,slate,5)
  rod(china,[k*.018,.118,-.159],[0,.2,-.212],.0039,slate,5)
  for(let y of [.137,.167,.183]){
   const z=-.168-(y-.137)*.68
   E(china,k*.021,y,z,.012,.009,.011,blue,6)
   rod(china,[k*.021,y,z],[0,y+.006,z-.005],.005,blue,5)
  }
 }
 M(china,(t,dt,f)=>{
  const a=f.boat?.turn31?1:0,extra=f.reduce?0:Math.max(0,1-now('bowl')/.583)
  china.rotation.y=(a+(1-2*a)*extra*extra)*pi
 })
 // A matchbox and a ticket creased twice. Never a compulsory clue.
 B(tea,-.592,.893,.122,.267,.021,.15,'#e9d8b7').rotation.y=.174
 for(let i of both)B(tea,-.592+.043*i,.906,.122-.008*i,.003,.006,.135,gold).rotation.y=.174
 B(tea,.813,.934,-.098,.212,.112,.17,rust)
 B(tea,.813,.99,-.098,.171,.007,.147,milk)
 const chimes=G(q,139.4,2,53.4)
 B(chimes,0,1.185,-.36,.082,2.376,.084,teal)
 B(chimes,.027,2.347,-.039,.135,.098,.923,wood)
 for(let i=-1;i<=1;i++){
  const z=i*.254,y=1.773-.11*sin(i*2)
  rod(chimes,[0,2.347,z],[0,y,z],.009,teal)
  const bell=G(chimes,0,y,z)
  C(bell,0,-.074,0,.028,.079,.158,i?gold:patina,12)
  C(bell,0,-.152,0,.083,.083,.017,teal,12)
  rod(bell,[0,-.101,0],[0,-.308,0],.008,gold)
  B(bell,0,-.392,0,.016,.212,.086,i===1?fire:milk)
  B(bell,0,-.432,0,.019,.011,.086,i===1?milk:patina)
  B(bell,0,-.461,0,.019,.007,.086,i===1?milk:patina)
  M(bell,(t,dt,f)=>{
   const e=now('bell')
   bell.rotation.z=f.reduce?0:.109*sin(t*1.239+i)+.833*sin(e*11.571+i)*Math.exp(-1.262*e)
  })
 }
}
