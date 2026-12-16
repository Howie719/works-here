// Pontoon extensions share a little of the existing pavement at each
// entrance. The holes in the older rails are the only ways through.
const grove33Places=[
 ['foley33','Lok’s sound shed',127.4,-53.45,0,1.25,2.46],
 ['pocket33','Siu’s workroom',110.2,19.47,Math.PI,1.22,2.43],
 ['cuttings33','Pui’s cuttings',121,77.65,Math.PI,1.24,2.48]
]
const grove33Ground=[
 [122,-55.5,131,-45.5,0,0,'x'],
 [104,15,114,21.5,0,0,'x'],
 [115,73,127,79.6,0,0,'x']
]
const grove33Icons=Object.fromEntries(grove33Places.map(([id],i)=>[id,d=>east34Day(d,i).here?'talk':'touch']))
const grove33Doors=[
 [[-54.64,-51.92],[-48.88,-46.1]],[[104,106.4]],[[116.84,119.44],[122.55,125.12]]
]
// Booth frames use local +Z for the side visitors approach. In the plan
// below each run of wall is a segment; floor to lintel is clear at gaps.
const grove33Walls=[
 [[-3,-1.56,3,-1.56],[3,-1.56,3,2.1],[-3,-1.56,-3,.02],[-3,2.1,-1.24,2.1],[1.19,2.1,3,2.1]],
 [[-2.9,-1.71,3,-1.71],[-2.9,-1.71,-2.9,2.64],[3,-1.71,3,.16],[-2.9,2.64,-1.26,2.64],[1.28,2.64,3,2.64]],
 [[-3,-1.61,3,-1.61],[-3,-1.61,-3,-.32],[3,-1.61,3,-.32],[-3,2.05,-1.52,2.05],[1.52,2.05,3,2.05]]
]
const grove33Solid=[
 [[-1.17,-.89,1.13,.445],[-2.92,-1.49,-2.18,-.25],[1.68,-1.46,2.77,-.92]],
 [[-1.14,-.89,1.16,.45],[-2.87,-1.59,-2.26,.18],[1.77,-1.57,2.77,-1.0]],
 [[-1.46,-.88,1.36,.49],[-2.89,-1.48,-2.19,-.45],[1.55,-1.48,2.86,-.86]]
]
function grove33At(x,z){
 for(let i=0;i<3;i++){
  const [a,b,c,d]=grove33Ground[i]
  if(x>=a&&x<=c&&z>=b&&z<=d)return i
  const v=i?z-b:x-a,u=i?x:z
  if(v>=-.42&&v<0&&grove33Doors[i].some(([l,r])=>u>l&&u<r))return i
 }
 return -1
}
function grove33Free(x,z,b){
 const i=grove33At(x,z)
 if(i<0)return null
 const [a,n,c,d]=grove33Ground[i]
 if(x>c-.295||z>d-.295||(i?x<a+.295:z<n+.295))return false
 const v=i?z-n:x-a,u=i?x:z
 if(v<.30&&!grove33Doors[i].some(([l,r])=>u>l+.303&&u<r-.303))return false
 const [,,X,Z]=grove33Places[i],s=i?-1:1
 const tx=(x-X)*s,tz=(z-Z)*s
 const hit=([a,b,c,d],r)=>Math.max(0,a-tx,tx-c)**2+Math.max(0,b-tz,tz-d)**2<r*r
 if(grove33Walls[i].some(a=>hit(a,.331))||grove33Solid[i].some(a=>hit(a,.281)))return false
 if(i===0&&(x>130.12&&z> -49.9&&z< -46.96))return false
 if(i===2&&x>125.61&&z>75.1&&z<78.78)return false
 return true
}
function grove33Height(x,z){return grove33At(x,z)<0?null:0}
function grove33Sight(x,z,X,Z,b){
 const i=grove33Places.findIndex(a=>Math.abs(X-a[2])+Math.abs(Z-a[3])<.06)
 if(i<0)return true
 if(grove33At(x,z)!==i)return false
 const s=i?-1:1,u=(x-X)*s,v=(z-Z)*s
 if(v<.37||Math.hypot(u,v)>2.80)return false
 // Check the whole ray for door jambs. In particular, no conversation
 // through the boarding of the two high windows.
 for(const [a,c,j,k] of grove33Walls[i]){
  const dx=u||1e-7,dz=v||1e-7
  const p=(a-.07)/dx,q=(j+.07)/dx,r=(c-.07)/dz,t=(k+.07)/dz
  if(Math.max(0,Math.min(p,q),Math.min(r,t))<Math.min(1,Math.max(p,q),Math.max(r,t)))return false
 }
 return true
}
const grove33Tasks={
 foley33:{
  first:'“I do all the feet. Even the dog.”',
  try:['Pad one heel','Try both clogs'],keep:'Leave the shoes for Lok',
  sound:['foleyFelt33','foleyClog33'],
  line:['“Hear the limp? That’s my pirate.”','“Two left feet. Good. They’re learning to dance.”'],
  later:['“The dog’s nicked my pirate’s walk.”','“I gave the dancers a dog. He’s better at it.”'],
  done:'“I’ll cut the dog out tonight.”'
 },
 pocket33:{
  first:'“Pencils go sideways in these. Then I sit on them.”',
  try:['Baste one deep pocket','Split it in two'],keep:'Leave the pattern with Siu',
  sound:['needle33','needle33'],
  line:['“Deep enough for a whole mug.”','“A pencil here. Chalk in the other.”'],
  later:['“Look what fits. I take my tea with me.”','“I keep finding pencils. Where did they all come from?”'],
  done:'“Leave the pins in. I’ll stitch it after tea.”'
 },
 cuttings33:{
  first:'“First corner, the flowers all ring like a doorbell.”',
  try:['Hang a bottle low','Clip it up high'],keep:'Leave the clip for Pui',
  sound:['bottles33','bottles33'],
  line:['“Down there, the tyre brushes the leaves.”','“Now I get a face full of mint.”'],
  later:['“The children run alongside to smell the mint.”','“I had to cut the mint back. Smell my hat.”'],
  done:'“I’ve got a whole crate of these at home.”'
 }
}
// Trials stay on the table for the rest of this town day. Only the second,
// explicit handover can affect the next batch or another person’s work.
function grove33State(a,day){
 const sample=a?.trialDay===day?a.trial:null
 const live=a?.date===day?a?.previous:a?.kept
 return {sample,live:live??null,fresh:a?.date===day,display:sample??a?.kept??null}
}
const grove33Touch={}
function grove33Action(id,d,api,cmd=''){
 const q=grove33Tasks[id]
 if(!q)return
 const {glance,button,saveShore,leavePage,play,showHint}=api,day=d.cityDay
 const records=d.game.grove33??={},a=records[id]??={}
 const key=(c,l)=>button('grove33-'+c,l,'class="choice32"')
 const i=east34Keys.indexOf(id)
 if(east34Order(id,d,api,cmd,key))return
 let {sample,live,fresh}=grove33State(a,day)
 if(cmd==='keep'&&sample!=null){
  a.previous=live;a.kept=sample;a.date=day
  delete a.trial;delete a.trialDay
  play(id==='pocket33'?'tuck':id==='foley33'?'fit':'looseHemp')
  saveShore();leavePage();showHint(east34Day(d,i).here?q.done:east34Notes[i].left,4050);return
 }
 if(cmd==='reset'){
  delete a.trial;delete a.trialDay
  saveShore();play('tuck');leavePage();return
 }
 if(cmd==='a'||cmd==='b'){
  a.trial=sample=Number(cmd==='b');a.trialDay=day
  grove33Touch[id]=performance.now()
  saveShore();play(q.sound[sample])
 }
 const trial=sample!==null
 const other=trial?key('keep',q.keep)+key('reset','Put it back'):east34Options(id,d,key)
 const borrowed=id==='pocket33'&&live===0&&grove33State(records.cuttings33,day).live!==null
 const line=trial?q.line[sample]:fresh?q.done:borrowed?'“Pui put a whole bottle in there. I can smell mint when I bend down.”':live!==null?q.later[live]:q.first
 return glance('grove33',east34Voice(i,d,line,sample,fresh,live),key('a',q.try[0])+key('b',q.try[1])+other)
}

// All three workshops can be approached from their working side or by
// going round the corner. They share only the height of the public rail.
function grove33Paint(H,root,gl){
 const {group:G,box:B,ball:E,rod:R,torus:O,face:F,cyl:C,sign:S,move:M}=H
 const {sin,cos,PI:pi}=Math,half=pi/2,tau=2*pi,ends=[-1,1]
 const ink='#142837',dark='#163a42',tile='#39776f',pine='#346968',blue='#35516c',milk='#ebdbaf',pearl='#f7e7c4',tin='#99afa5',oak='#8a5c42',wood='#ab7951',rose='#bb5744',sock='#cd873d',gold='#edb550',sun='#ffe09a',rust='#8b4641',plum='#533e48',mint='#82b897',green='#447565',lamp='#ffcf75'
 const at=(n,fn)=>{for(let i=0;i<n;i++)fn(i)}
 const wire=(o,a,b,r,col,n=6)=>R(o,a,b,r,col,n)
 const loop=(o,x,y,z,r,t,col,n=14)=>O(o,x,y,z,r,t,col,n)
 const motion=(o,id,f)=>M(o,(t,dt,s)=>{
  const a=grove33State(s.game?.grove33?.[id],s.cityDay)
  const elapsed=s.reduce||east34Touch[id]?.at===grove33Touch[id]?999:(performance.now()-(grove33Touch[id]??-1e6))/1000
  f(a,s.reduce?0:t,elapsed,s)
 })
 function plate(p,x,y,z,w,h,txt,bg,fg,font='WharfText',angle=0){
  const q=G(p,x,y,z);q.rotation.z=angle
  B(q,0,0,0,w+.042,h+.054,.039,dark)
  S(q,0,0,.022,w,h,(g,W,V)=>{
   g.fillStyle=bg;g.fillRect(0,0,W,V)
   g.textAlign='center';g.textBaseline='middle';g.fillStyle=fg
   g.font='bold '+Math.floor(V*.68)+'px '+font;g.fillText(txt,W*.5,V*.53,W*.91)
   for(let j=0;j<284;j++){g.fillStyle=j%4?'#14283726':'#e2dcb23c';g.fillRect(W*(.5+.49*sin(1885*j)),V*(.5+.48*cos(481*j)),3+3*sin(j*7),1.12)}
  },Math.min(856,Math.round(156*w/h)),156)
  for(const k of ends)C(q,k*(w/2-.046),0,.026,.011,.011,.012,tin,6).rotation.x=half
 }
 function rail(a,b,c,d){
  const l=Math.hypot(c-a,d-b),n=Math.max(1,Math.ceil(l/1.65))
  at(n+1,k=>{
   const x=a+(c-a)*k/n,z=b+(d-b)*k/n
   B(root,x,.485,z,.076,1.036,.071,dark)
   B(root,x,.085,z,.13,.164,.14,blue)
   if(k%4===3){
    C(root,x,1.078,z,.048,.063,.135,sun,6)
    C(root,x,1.148,z,.088,.096,.027,dark,7)
   }
  })
  for(const y of [.36,.68,1.006])wire(root,[a,y,b],[c,y,d],y>1?.043:.018,y>1?wood:pine)
 }
 function plinth(i){
  const [a,b,c,d]=grove33Ground[i],x=(a+c)/2,z=(b+d)/2,w=c-a,l=d-b
  B(root,x,-.18,z,w,.298,l,dark)
  B(root,x,-.376,z,w+.044,.127,l+.045,blue)
  for(const k of ends){
   at(5,j=>{
    const u=a+.2+(w-.4)*j/4,v=z+k*(l*.5-.174)
    C(root,u,-1.12,v,.135,.194,1.89,ink,8)
    C(root,u,-.557,v,.176,.184,.162,oak,9)
   })
  }
  if(i)at(Math.ceil(l/.206),j=>{
   const step=l/Math.ceil(l/.206),v=b+step*(j+.5)
   B(root,x,-.024,v,w,.049,step-.009,['#75584c','#806250','#795946','#866553'][(j*5+Math.floor(j/5))%4])
   for(const k of ends)C(root,x+k*(w/2-.16),.002,v,.012,.012,.005,tin,5)
  })
  else at(8,j=>at(9,k=>B(root,a+(k+.5)*w/9,-.022,b+(j+.5)*l/8,w/9-.009,.044,l/8-.012,(j+k)%3?'#53616a':'#485563')))
  if(i)rail(a+.043,b+.018,a+.043,d-.043)
  else rail(a+.012,b+.043,c-.043,b+.043)
  rail(a+.012,d-.043,c-.043,d-.043);rail(c-.043,b+.043,c-.043,d-.043)
  if(i===0)bench(130.60,-48.45,-half)
  if(i===2)bench(126.29,76.95,-half)
 }
 function bench(x,z,yaw){
  const p=G(root,x,0,z,yaw)
  for(const k of ends){
   B(p,k*1.084,.221,0,.103,.418,.492,pine)
   B(p,k*1.084,.531,-.23,.061,.856,.066,pine)
  }
  at(4,i=>B(p,0,.46,(i-1.5)*.123,2.389,.065,.112,i===2?wood:oak))
  at(2,i=>B(p,0,.68+i*.151,-.222,2.389,.133,.059,i?wood:oak))
  B(p,.64,.509,.012,.277,.027,.159,milk).rotation.y=.2
  if(x<131&&z<0)earlyShow(p)
 }
 function hut(p,i){
  const wall=[blue,pine,green][i],front=[2.1,2.64,2.05][i],rear=[-1.56,-1.71,-1.61][i]
  for(const [x,z,u,v] of grove33Walls[i]){
   const n=Math.ceil(Math.hypot(u-x,v-z)/1.47),len=Math.hypot(u-x,v-z)
   const q=G(p,(x+u)/2,0,(z+v)/2,x===u?-half:0)
   B(q,0,.391,0,len,.782,.107,wall)
   B(q,0,.823,0,len,.087,.146,i===2?wood:tin)
   B(q,0,2.513,0,len,.423,.114,wall)
   at(n+1,j=>{
    const w=len*(j/n-.5)
    B(q,w,1.375,0,.102,2.75,.116,dark)
    B(q,w,.116,0,.135,.227,.142,wall)
    if(j===n)return
    const m=w+len/n*.5
    if(z===rear&&v===rear){
     B(q,m,1.59,0,len/n,1.46,.054,i===1?'#316369':'#284657')
     at(5,k=>B(q,m,1+k*.264,.042,len/n-.066,.022,.023,ink))
    }else{
     B(q,m,1.984,0,len/n,.035,.028,dark)
     B(q,m,1.577,0,.032,1.451,.038,wall)
     for(let k=0;k<4;k++)B(q,w+(k+.5)*len/n/4,2.145,0,len/(n*4)-.01,.27,.025,k%3?wall:sun)
    }
   })
  }
  const len=front-rear+.46
  // The nursery has a slatted sunshade, the sound stage a patched metal
  // roof, and the sewing room a roll of indigo canvas over the doorway.
  B(p,0,2.666,front,6.39,.18,.186,wall)
  B(p,0,2.684,rear,6.35,.166,.151,wall)
  if(i===2)for(const z of [front,rear,-.139,-.435])B(p,0,2.755,z,6.34,.156,.091,oak)
  if(i!==2)B(p,0,2.777,(front+rear)/2,6.34,.106,len,wall)
  at(i===2?25:15,j=>B(p,-3+j*(i===2?.25:6/14),2.853,(front+rear)/2,i===2?.181:.057,.07,len,i===2?j%2?green:tile:dark))
  for(const k of [-1,0,1])B(p,k*2.904,2.657,(rear+front)/2,.124,.176,len-.06,i===2?oak:dark)
  const shade=G(p,0,2.648,front+.053)
  shade.rotation.x=.223
  at(15,j=>{
   const u=(j-7)*.414,color=i===0?j%2?rust:'#913f37':i===1?j%2?blue:'#24455f':j%2?pine:green
   B(shade,u,0,.283,.411,.036,.564,color)
   B(shade,u,-.102,.565,.412,.211,.039,color)
   B(shade,u,-.159,.59,.412,.018,.01,i===1?tin:milk)
  })
  const name=['SOUND  •  LOK','Siu’s  ·  alterations','PUI    /    CUTTINGS'][i]
  plate(p,0,2.318,front+.108,2.322,.385,name,i===0?milk:i===1?blue:pine,i===0?rust:pearl,i===1?'Voice':'WharfText',i===1?-.02:0)
  for(const k of ends)B(p,.964*k,2.556,front+.117,.033,.334,.027,dark)
  const hood=G(p,.47,2.697,-.435)
  C(hood,0,-.152,0,.015,.011,.303,dark,6)
  C(hood,0,-.34,0,.087,.24,.148,i===0?rust:tile,9)
  C(hood,0,-.417,0,.22,.224,.014,sun,10)
  E(hood,0,-.427,0,.074,.064,.075,lamp,8)
  // Pegs and shelves at the blind end and by the service door.
  B(p,-2.548,.573,-.83,.582,1.144,1.21,wall)
  B(p,-2.548,1.166,-.83,.6,.058,1.25,wood)
  for(let j=0;j<3;j++){
   const q=G(p,-2.485,1.201,-1.204+j*.368)
   C(q,0,.154,0,.1,.121,.32,[wood,blue,rose][(j+i)%3],9)
   C(q,0,.318,0,.132,.132,.031,tin,10)
   B(q,.07,.19,0,.08,.078,.136,milk)
  }
  const rack=G(p,2.151,0,-1.22)
  B(rack,0,.263,0,1.187,.51,.498,oak)
  for(let j=0;j<5;j++)B(rack,0,.066+j*.098,.25,1.166,.068,.042,wood)
  at(5,j=>C(rack,-.444+.212*j,.672,0,.085,.091,.36+.184*sin(6.91*j),j%2?tile:milk,8))
 }
 function resident(p,i,id,guest=false){
  const skin=['#cb8957','#deb07a','#eeab73'][i],nose=['#e3ac75','#f4c189','#f1bb84'][i]
  const shirt=[rust,'#d9c693',tile][i],bib=[ink,blue,'#b97842'][i],hair=[tin,ink,plum][i]
  const a=G(p,guest?(i===0?.692:.361):[-.367,-.425,-.398][i],0,guest?-.701:-.579,guest?-.898:.097),w=i===1?.87:1
  a.name=(guest?'visiting-':'at-home-')+east34Keys[i]
  motion(a,id,(q,t,e,s)=>{
   const day=east34Day(s,i)
   a.visible=guest?day.visiting:day.here
   if(!a.visible)return
   const chatting=guest||east34Day(s,(i+2)%3).visiting
   a.rotation.y=guest?(i===0?-.568:-.895):chatting?.433:.097
  })
  a.scale.y=[1.02,.962,.995][i]
  for(const k of ends){
   const leg=G(a,.104*k,0,k*.054,.08*k)
   C(leg,0,.468,0,.098,.068,.89,dark,8)
   E(leg,0,.068,.045,.078,.065,.149,ink,7)
   B(leg,0,.023,.046,.146,.032,.246,oak)
  }
  C(a,0,.992,0,.222*w,.195*w,.413,shirt,9).scale.z*=.72
  C(a,0,1.245,0,.162*w,.229*w,.125,shirt,9).scale.z*=.72
  C(a,0,1.342,.013,.072,.076,.123,skin,8)
  B(a,0,1.083,.156,.275*w,.35,.032,bib)
  B(a,0,.995,.178,.201*w,.089,.01,i===1?tile:blue)
  for(const k of ends){
   wire(a,[.107*k,1.19,.159],[.117*k,1.318,.018],.021,bib)
   wire(a,[.163*k,1.223,0],[.258*k,.996,.138],.072,shirt,8)
   wire(a,[.26*k,.996,.137],[.251*k,1.033,.108],.076,i===2?mint:milk,8)
   const fore=G(a,.255*k,.994,.135)
   wire(fore,[0,0,0],[-k*.073,.057,.256],.041,skin,8)
   E(fore,-k*.072,.059,.283,.052,.032,.067,skin,7)
   E(fore,-k*.104,.061,.270,.024,.021,.043,nose,6)
   for(let j=0;j<3;j++)wire(fore,[-k*.096+.018*j,.055,.298],[-k*.09+.018*j,.039,.355-.009*j],.01,nose,5)
   motion(fore,id,(a,t,e,s)=>{
    const weather=east34Weather(s)
    if(guest){
     fore.rotation.x=-.46+.071*sin(.89*t+k)
     fore.rotation.y=-.345*k
     return
    }
    if(e>1.2&&weather==='wind'&&k>0){
     fore.rotation.x=-.63-.58*Math.max(0,sin(.86*t+i))
     fore.rotation.y=-.39
     return
    }
    fore.rotation.x=.054*sin(t*1.22+k)+.14*(e<1.1?sin(e*11.42):0)
    fore.rotation.y=(i===0?.11:i===1?.27:-.12)*k+.036*sin(1.52*t+k)
   })
  }
  const h=G(a,0,1.502,.028)
  C(h,0,0,0,.128,.089,.246,skin,10)
  E(h,0,.075,-.033,.14,.108,.135,hair,10)
  E(h,0,-.015,.113,.02,.031,.025,nose,6)
  for(const k of ends){
   E(h,k*.113,-.005,.004,.019,.034,.025,skin,6)
   E(h,k*.048,.014,.1,.009,.012,.008,ink,7)
   wire(h,[k*.022,.043,.104],[k*.077,.047+.005*k,.087],.006,hair,5)
   if(i===0){
    loop(h,k*.048,.011,.111,.041,.005,dark,12)
    wire(h,[k*.088,.014,.108],[k*.116,.021,.013],.005,dark)
   }else if(i===1)E(h,.113*k,-.046,.017,.012,.019,.011,gold,6)
  }
  wire(h,[-.028,-.067,.093],[.028,-.061,.094],.004,plum)
  if(!i){
   B(h,0,.017,.118,.021,.006,.008,dark)
   for(const k of ends)E(h,.023*k,-.049,.104,.032,.009,.01,tin,5).rotation.z=k*-.157
   E(h,0,.128,-.038,.151,.082,.146,rust,11)
   C(h,0,.086,-.018,.148,.144,.05,rose,11)
   B(h,.062,.083,.114,.053,.027,.01,milk)
  }else if(i===1){
   E(h,-.018,.099,-.148,.088,.082,.081,ink,9)
   wire(h,[-.101,.157,-.174],[.082,.082,-.112],.008,wood)
   E(h,-.104,.157,-.173,.02,.02,.02,rose,7)
   for(const k of ends)E(h,.077*k,.092,.065,.069,.062,.057,ink,7)
   F(h,[[-.115,.073,.093],[-.026,.106,.123],[.009,.078,.14],[-.064,.052,.116]],dark)
   wire(a,[-.132,1.276,.087],[.112,1.132,.179],.012,gold)
  }else{
   const cap=G(h,.003,.131,0,.23);cap.rotation.z=-.075
   C(cap,0,.017,0,.126,.145,.108,sock,10)
   C(cap,0,-.034,0,.227,.235,.019,gold,13)
   C(cap,0,-.014,0,.152,.153,.032,green,11)
   for(const k of ends){
    wire(h,[k*.111,.023,-.044],[k*.094,-.191,-.096],.03,plum)
    C(h,.095*k,-.14,-.091,.034,.036,.022,sock,7)
   }
  }
  // The same people keep their own hats and tools on a visit.
  const parcel=G(a,.016,i===0?1.203:1.163,.358)
  if(guest){
   if(!i){
    for(const k of ends){
     E(parcel,k*.077,.011,.011,.062,.063,.124,oak,8)
     B(parcel,k*.077,-.027,.012,.131,.029,.252,ink)
     E(parcel,k*.077,.069,-.04,.039,.016,.058,dark,7)
    }
   }else if(i===1){
    C(parcel,0,.016,0,.079,.068,.121,milk,10)
    C(parcel,0,.078,0,.081,.081,.014,rust,11)
    C(parcel,0,.086,0,.071,.071,.006,oak,11)
    loop(parcel,.082,.026,0,.043,.01,milk)
   }else{
    C(parcel,0,.008,0,.058,.056,.167,tile,9)
    C(parcel,0,.102,0,.026,.058,.032,tile,9)
    C(parcel,0,.148,0,.026,.026,.065,mint,9)
    C(parcel,0,.184,0,.032,.033,.018,milk,9)
   }
  }
  const raincoat=G(a)
  for(const k of ends){
   F(raincoat,[[0,1.304,.102],[.18*k,1.296,.025],[.231*k,1.189,.125],[.035*k,1.212,.2]],i===1?tile:gold)
   F(raincoat,[[0,1.304,.101],[.035*k,1.212,.2],[0,1.175,.2]],i===1?tile:gold)
   wire(raincoat,[.192*k,1.265,.078],[.038*k,1.22,.194],.008,milk)
  }
  motion(raincoat,id,(q,t,e,s)=>raincoat.visible=east34Weather(s)==='rain')
  if(i===2){
   const ties=G(h)
   for(const k of ends)wire(ties,[k*.15,.092,.056],[0,-.164,.083],.005,milk)
   wire(ties,[0,-.164,.083],[-.054,-.243,.157],.007,milk)
   motion(ties,id,(q,t,e,s)=>ties.visible=east34Weather(s)==='wind')
  }
  motion(h,id,(a,t,e,s)=>{
   const chatting=guest||east34Day(s,(i+2)%3).visiting
   h.rotation.y=(guest?-.38:chatting?.551:.104)+.106*sin(t*.48+i)
   h.rotation.x=e<1.42?.058:(chatting?.089:.264)+.124*sin(t*.82+i)
   h.rotation.z=[.036,-.07,.07][i]+.016*cos(.92*t)
  })
 }
 function table(p,i){
  const w=i===2?2.42:2.23
  B(p,0,.869,.042,w,.108,.784,oak)
  B(p,0,.929,.042,w+.031,.027,.796,i?wood:'#b38a61')
  B(p,0,.816,.437,w,.116,.042,i===1?blue:pine)
  for(const k of ends)for(const j of ends)B(p,k*(w/2-.091),.42,.035+j*.301,.09,.841,.095,dark)
  for(let j=0;j<8;j++)B(p,-.97+j*.282,.828,.461,.018,.019,.006,tin)
 }
 // A regular comes early to the picture house. One shoe is off, the
 // programme is keeping his sock off the cold boards. He looks up for
 // the first title, then carries on. No invitation and no progression.
 function earlyShow(p){
  const man=G(p,-.32,0,-.035,.034),coat='#a76c3e',cuff='#d79752',skin='#da9462',hair='#bcc1a5'
  const paper=G(man,-.09,.018,.285,.12)
  B(paper,0,0,0,.238,.008,.246,milk)
  for(let i=0;i<6;i++)B(paper,0,.005,i*.024-.066,.192,.002,.009,i===0?rust:blue)
  const hand=M(G(man,.192,.86,.109),()=>{})
  const head=M(G(man,0,1.196,.112),()=>{})
  for(const k of ends){
   const hip=[k*.089,.586,.006],knee=[k*.129,.528,.294]
   wire(man,hip,knee,.086,blue,9);E(man,...knee,.08,.078,.092,blue,8)
   wire(man,knee,[k*.142,.14,.219],.068,dark,8)
   C(man,k*.142,.131,.217,.058,.048,.133,k<0?milk:ink,8)
   E(man,k*.142,.073,.283,.066,.049,.128,k<0?milk:ink,8)
   if(k<0){
    for(const y of [.149,.172])C(man,k*.142,y,.218,.059,.059,.011,tile,8)
   }else B(man,.142,.031,.289,.129,.024,.227,oak)
  }
  C(man,0,.753,.031,.193,.188,.381,coat,9).rotation.x=.112
  C(man,0,.979,.067,.123,.193,.119,coat,9)
  C(man,0,1.056,.099,.061,.076,.126,skin,8)
  C(man,0,1.024,.093,.11,.147,.059,dark,10)
  for(const k of ends){
   wire(man,[.157*k,.942,.068],[k*.208,.822,.118],.059,coat,9)
   E(man,.185*k,.873,.098,.061,.073,.061,coat,7)
   F(man,[[k*.122,1.017,.17],[k*.137,.921,.206],[k*.048,.851,.241]],cuff)
  }
  C(head,0,-.003,.004,.128,.093,.223,skin,9)
  E(head,0,.059,-.019,.137,.112,.12,hair,9)
  E(head,0,-.022,.106,.021,.038,.033,'#efa475',8)
  for(const k of ends){
   E(head,.113*k,-.009,.001,.021,.038,.026,skin,6)
   wire(head,[k*.02,.02,.11],[k*.077,.025,.091],.007,hair)
   wire(head,[k*.027,-.003,.109],[k*.071,-.004,.095],.004,ink)
   E(head,k*.083,.063,.046,.047,.046,.057,hair,6)
  }
  wire(head,[-.025,-.067,.093],[.025,-.068,.093],.004,rust)
  wire(man,[-.211,.814,.109],[-.131,.715,.283],.042,coat,7)
  E(man,-.137,.704,.302,.058,.037,.047,skin,6)
  const shoe=M(G(man,-.032,.694,.296,-.117),()=>{})
  B(shoe,0,-.027,.004,.302,.031,.104,ink)
  B(shoe,.071,-.054,.003,.116,.025,.102,plum)
  E(shoe,-.058,.019,0,.123,.057,.062,'#5d3732',9)
  E(shoe,.063,.031,0,.089,.083,.059,oak,8)
  E(shoe,.082,.101,.001,.045,.016,.038,ink,7)
  for(let j=0;j<3;j++)B(shoe,.009-j*.019,.087-j*.007,0,.007,.006,.095,milk)
  wire(hand,[0,0,0],[0,-.036,.151],.043,cuff,8)
  wire(hand,[0,-.036,.151],[0,-.044,.225],.032,skin,7)
  E(hand,0,-.066,.241,.063,.033,.045,skin,7)
  const cloth=G(hand,0,-.101,.241)
  B(cloth,0,.007,0,.122,.031,.106,mint)
  F(cloth,[[-.066,.012,.05],[.051,.013,.05],[.07,-.083,.074],[-.033,-.14,.09],[-.067,-.053,.066]],'#6ca49a')
  wire(cloth,[-.046,-.098,.081],[.063,-.054,.073],.004,pearl)
  const book=G(man,-.465,.499,.02,.208)
  B(book,0,0,0,.239,.016,.304,milk)
  B(book,0,.009,-.083,.222,.006,.088,blue)
  for(let i=0;i<4;i++)B(book,0,.011,-.015+i*.028,.202,.004,.008,i?ink:rust)
  motion(man,'foley33',(a,t,e,s)=>{
   const m=s.minute??0
   man.visible=(m>=1040&&m<1370)||(m>=458&&m<504)
   if(!man.visible)return
   // A polished toe takes a pair of strokes. The soft heel in the shed
   // loses a beat; this man goes on rubbing through the gap.
   const beat=(t+1.9)%13.4,look=s.reduce?0:Math.max(0,Math.min(1,beat-8.13,12.3-beat))
   const rub=s.reduce?0:Math.sin(Math.min(beat,8.2)*5.32)*(1-look)
   hand.rotation.y=-.884+rub*.263
   hand.rotation.x=.145+.039*rub
   head.rotation.x=.45-.47*look+.037*rub
   head.rotation.y=-.109+.574*look
   shoe.rotation.z=.081+.032*rub
  })
 }
 function pot(p,x,y,z,color,scale=.9){
  const q=G(p,x,y,z);q.scale.setScalar(scale)
  C(q,0,.124,0,.147,.103,.243,color,9);C(q,0,.231,0,.16,.162,.043,color,9)
  C(q,0,.258,0,.139,.139,.018,plum,10)
  for(let j=0;j<11;j++){
   const leaf=G(q,0,.253,0,j*2.18)
   F(leaf,[[0,0,0],[-.039,.11,.109],[0,.211+.164*cos(3.56*j),.185],[.041,.147,.089]],j%3?green:mint)
  }
 }
 function bottle(p,x,y,z,col,height=1){
  const q=G(p,x,y,z)
  C(q,0,.067,0,.043,.041,.131,col,9)
  C(q,0,.143,0,.021,.043,.028,col,9)
  C(q,0,.181,0,.02,.02,.047,col,9)
  C(q,0,.203,0,.025,.025,.015,tin,9)
  B(q,.018,.088,.037,.007,.072,.007,tin)
  C(q,0,.154,0,.03,.029,.016,oak,9)
  for(let k of ends){
   wire(q,[0,.186,0],[k*.048,.173+.229*height,.016],.003,green,4)
   const plant=G(q,k*.05,.173+.229*height,.016)
   for(let j=0;j<3;j++){
    const leaf=G(plant,0,-.09+.032*j,0,j*2.54+k)
    F(leaf,[[0,0,0],[-.032,.041,.044],[0,.057,.095],[.026,.025,.067]],j===1?mint:green)
   }
   for(let i=0;i<5;i++)E(plant,sin(i*tau/5)*.022,cos(i*tau/5)*.018,.01,.016,.019,.012,k===1?milk:rose,5)
   E(plant,0,0,.022,.012,.011,.011,gold,6)
  }
  return q
 }
 function stage(p,id){
  table(p,0)
  const board=G(p,.176,.953,.139,-.02)
  B(board,0,.039,0,.852,.076,.455,plum)
  B(board,0,.082,0,.831,.014,.45,wood)
  for(const k of ends){
   const foot=G(board,k*.183,.096,-.116,.10*k)
   B(foot,0,.028,.089,.169,.051,.296,ink)
   E(foot,0,.028,.23,.084,.031,.069,ink,9)
   B(foot,0,.084,.036,.166,.102,.201,oak)
   E(foot,0,.078,.179,.092,.091,.131,oak,9)
   E(foot,0,.135,.043,.067,.009,.071,dark,9)
   B(foot,0,.077,.121,.19,.021,.035,sock)
   for(const j of ends)B(foot,.086*j,.079,.119,.019,.032,.034,gold)
   const pad=G(foot)
   B(pad,0,-.001,.012,.194,.025,.164,mint)
   B(pad,0,.065,-.036,.185,.054,.039,mint)
   for(const j of ends)B(pad,j*.087,.034,.016,.021,.073,.128,mint)
   motion(pad,id,a=>{pad.visible=k<0&&a.display===0})
   motion(foot,id,(a,t,e)=>{
    const hop=(e<1.01?Math.max(0,sin((e*2.1+(k>0?.5:0))*tau)):0)
    foot.position.y=.106+hop*.092
    foot.rotation.x=-hop*.25
   })
  }
  const side=G(p,.838,.95,-.046,-.3)
  B(side,0,.17,0,.344,.344,.292,blue)
  for(let k of ends){
   const roll=G(side,k*.089,.352,.104)
   for(const j of ends)C(roll,0,0,.043*j,.104,.104,.018,tin,14).rotation.x=half
   C(roll,0,0,.018,.069,.069,.061,ink,12).rotation.x=half
   for(let i=0;i<5;i++)E(roll,.061*sin(i*tau/5),.061*cos(i*tau/5),.056,.022,.022,.009,dark,6)
   motion(roll,id,(a,t,e)=>roll.rotation.z=e<1.06?-e*7:.07)
  }
  plate(side,0,.162,.152,.288,.096,'1/4',milk,ink,'WharfMono')
  const stage=G(p,.682,1.707,-1.371)
  for(const x of [-.79,.79])B(stage,x,0,-.102,.057,.89,.199,oak)
  B(stage,0,0,0,2.063,1.093,.087,rust)
  B(stage,0,0,.048,1.876,.908,.018,'#d4b078')
  for(const i of ends)B(stage,i*.914,.02,.074,.167,.988,.048,rose)
  at(12,i=>B(stage,-.891+.161*i,.421,.075,.149,.138,.054,i%2?rose:rust))
  const dog=G(stage,-.13,-.152,.086)
  E(dog,0,.077,0,.228,.092,.017,ink,8);E(dog,.219,.174,0,.093,.105,.018,ink,7)
  E(dog,.303,.147,0,.075,.042,.015,ink,6);E(dog,.246,.19,.02,.012,.011,.006,milk,6)
  F(dog,[[.128,.19,0],[.101,.367,0],[.228,.225,0]],ink)
  wire(dog,[-.19,.101,0],[-.31,.25,0],.021,ink)
  const legs=[]
  for(const k of ends)for(let j of ends){
   const leg=G(dog,k*.134,.058,0)
   B(leg,0,-.102,0,.043,.21,.026,ink);B(leg,.022,-.189,.003,.084,.035,.024,ink)
   legs.push([leg,k,j])
  }
  motion(dog,id,(a,t)=>{
   dog.visible=a.live!==null
   dog.position.x=-.043+.315*sin(.57*t)
   dog.position.y=-.152+(a.live===1?.103:.022)*Math.abs(sin(4*t))
   for(const [leg,k,j] of legs)leg.rotation.z=sin(t*4.05)*j*k*(a.live===1?.66:k<0?.11:.31)
  })
  for(let i=0;i<4;i++)B(p,-1.824+i*.29,1.694+.12*(i%2),-1.454,.036,.034,.194,wood)
  for(let i=0;i<4;i++)loop(p,-1.824+i*.29,1.58+.12*(i%2),-1.382,.12,.022,i%2?tin:gold)
 }
 function apron(p,x,y,z,live,id){
  const q=G(p,x,y,z);q.scale.setScalar(live?1.18:.85)
  F(q,[[-.246,0,0],[.246,0,0],[.232,.44,0],[.147,.679,0],[-.147,.679,0],[-.237,.432,0]],blue)
  B(q,0,.026,.006,.489,.031,.014,tin)
  for(const k of ends)wire(q,[k*.141,.669,0],[0,.796,0],.013,blue)
  const panel=M(G(q,0,.074,.02),()=>{})
  B(panel,0,.124,.02,.384,.233,.023,pine)
  B(panel,0,.228,.035,.39,.033,.013,milk)
  for(let i=0;i<11;i++)for(const k of ends)B(panel,k*.177,.018+i*.019,.041,.007,.011,.003,pearl)
  const seam=M(G(panel),()=>{})
  B(seam,0,.122,.036,.025,.221,.012,tile)
  for(let i=0;i<10;i++)B(seam,0,.019+i*.021,.043,.008,.013,.004,milk)
  const pencil=G(panel)
  if(live){
   for(let i=0;i<4;i++){
    const u=G(pencil,-.146+.033*i,.277,0)
    u.rotation.z=.18-.105*i
    C(u,0,.018,0,.009,.009,.147,i%2?gold:rose,6)
    C(u,0,.102,0,.004,.009,.027,oak,6)
   }
   for(let i=0;i<2;i++)B(pencil,.057+.054*i,.269,0,.035,.081,.024,i?pearl:mint)
   const mug=M(G(panel),()=>{})
   C(mug,0,.257,0,.098,.087,.146,milk,12)
   C(mug,0,.331,0,.102,.102,.012,rust,14)
   C(mug,0,.339,0,.093,.093,.006,oak,14)
   loop(mug,.102,.265,0,.057,.012,milk)
   const blooms=M(bottle(panel,0,.115,.005,tile),()=>{})
   motion(pencil,id,(a,t,e,s)=>{
    const flowers=grove33State(s.game?.grove33?.cuttings33,s.cityDay).live!==null
    mug.visible=a.live===0&&!flowers
    blooms.visible=a.live===0&&flowers;pencil.visible=a.live===1
   })
  }
  motion(q,id,(a,t,e)=>{
   const kind=live?a.live:a.display
   q.visible=!live||kind!==null
   panel.visible=kind!==null;seam.visible=kind===1
   if(!live)panel.position.y=.074+(e<.76?.022*sin(e*19):0)
  })
  return q
 }
 function stitch(p,id){
  table(p,1)
  // A slanted mounting board keeps the basting, hem and needle in sight.
  const fit=G(p,.028,.968,.252)
  fit.rotation.x=-.419
  motion(fit,id,(a,t,e,s)=>{
   // Lower the board while Lok is having both shoes measured.
   fit.rotation.x=east34Day(s,0).visiting&&!east34Post(s,1).view?-.79:-.419
  })
  B(fit,0,.309,-.035,.508,.66,.044,dark)
  apron(fit,0,0,.012,false,id)
  for(const k of ends){
   B(fit,.154*k,.65,.046,.024,.103,.034,wood)
   wire(fit,[.158*k,.115,-.287],[.154*k,.548,-.026],.012,dark)
  }
  for(let k=0;k<3;k++){
   const x=-.973+.151*k
   C(p,x,1.021,.199,.055,.055,.139,[milk,rose,tile][k],9)
   for(const y of [.957,1.092])C(p,x,y,.199,.067,.067,.017,wood,8)
  }
  const machine=G(p,.731,.956,.02)
  B(machine,0,.028,0,.602,.056,.275,ink)
  C(machine,.167,.181,0,.076,.091,.265,dark,9)
  B(machine,.006,.315,0,.477,.107,.145,tile)
  B(machine,-.18,.247,0,.105,.187,.135,dark)
  C(machine,.084,.399,0,.032,.032,.083,rose,8)
  wire(machine,[.083,.431,0],[-.182,.358,.026],.002,milk)
  const needle=C(machine,-.187,.101,.008,.006,.007,.131,tin,6)
  const fly=loop(machine,.246,.269,.016,.113,.018,ink,14);fly.rotation.y=half
  motion(needle,id,(a,t,e)=>needle.position.y=.118+(e<.83?.032*sin(38*e):0))
  for(const x of [-2.21,2.18])B(p,x,2.146,-1.599,.053,.062,.293,dark)
  wire(p,[-2.28,2.146,-1.551],[2.25,2.146,-1.551],.018,wood)
  apron(p,.704,1.209,-1.441,true,id)
  for(let k=-3;k<4;k++)if(k!==1){
   const x=k*.561,u=G(p,x,2.133,-1.576,k*.032)
   motion(u,id,(a,t,e,s)=>{
    const weather=east34Weather(s)
    // Two pegs hold the top hem. The loose cloth streams along the wall
    // without striking someone squeezing past the back of Siu’s counter.
    u.rotation.x=weather==='wind'?-.095+.049*sin(2.74*t+k):-.027+.019*cos(1.22*t+k)
    u.rotation.z=weather==='wind'?.078+.057*sin(2.74*t+k*.67):.007*cos(1.22*t+k)
    u.scale.y=weather==='rain'?.49:1
   })
   B(u,0,-.404,0,.452,.808,.038,[blue,tile,'#426380',pine][k+3&3])
   B(u,0,-.69,.025,.451,.028,.01,k%2?tin:pearl)
   for(const j of ends)B(u,j*.135,.008,.031,.027,.107,.033,wood)
  }
 }
 function cycle(p,id){
  // Both clamps sit on the same front fork. The prototype is a single
  // bottle; Pui fills out the rack after a night in the nursery.
  const bike=G(p,-.174,0,.077)
  for(const k of ends){
   const wheel=G(bike,k*.618,.348,0)
   loop(wheel,0,0,0,.325,.028,ink,20);loop(wheel,0,0,0,.304,.009,tin,20)
   for(let j=0;j<8;j++)wire(wheel,[0,0,0],[.305*sin(j*pi/4),.305*cos(j*pi/4),0],.004,tin,4)
   C(wheel,0,0,0,.038,.038,.104,dark,8).rotation.x=half
  }
  for(const k of ends){
   const h=.043*k
   for(const [x,y,u,v] of [[-.618,.348,-.239,.799],[-.239,.799,-.017,.31],[-.017,.31,-.618,.348],[-.017,.31,.387,.701],[.387,.701,-.239,.799],[.387,.701,.618,.348],[.387,.701,.312,1.047]]){
    wire(bike,[x,y,h],[u,v,h],.021,k===1?rose:rust)
   }
  }
  wire(bike,[-.253,.78,0],[-.277,.869,0],.017,tin)
  E(bike,-.253,.889,0,.148,.044,.104,oak,8)
  loop(bike,-.018,.317,.071,.119,.017,tin,13)
  wire(bike,[-.017,.319,.084],[.088,.221,.084],.017,blue)
  B(bike,.087,.216,.122,.086,.031,.104,ink)
  wire(bike,[.316,1.016,-.271],[.316,1.016,.271],.018,tin)
  for(const k of ends)wire(bike,[.316,1.016,k*.271],[.196,1.052,k*.282],.026,oak)
  for(let k of ends){
   wire(bike,[.619,.349,k*.138],[.879,.986,k*.147],.012,dark)
   wire(bike,[.39,.724,k*.138],[.869,.719,k*.147],.012,wood)
   wire(bike,[.303,.99,k*.138],[.884,.99,k*.147],.012,tin)
  }
  const trial=G(bike,.659,.714,.184)
  B(trial,0,0,-.015,.109,.082,.052,wood)
  bottle(trial,0,-.135,.027,'#4e9689',1.14)
  motion(trial,id,(a,t,e)=>{
   trial.visible=a.display!==null;trial.position.y=a.display?.99:.719
   trial.rotation.z=e<1.04?.23*sin(e*18)*(1-e/1.04):.025*sin(t)
  })
  for(let j=0;j<4;j++){
   const pot=G(bike,.427+.126*j,.73,j<2?.168:-.158)
   B(pot,0,0,0,.049,.073,.044,oak)
   bottle(pot,0,-.143,j<2?.025:-.026,j%2?tile:blue,j%2?.82:1.29)
   motion(pot,id,(a,t)=>{pot.visible=a.live!==null;pot.position.y=a.live?.99:.719;pot.rotation.z=.025*sin(2*t+j)})
  }
  wire(bike,[-.874,.728,0],[-.408,.728,0],.016,blue)
  for(const k of ends)wire(bike,[-.621,.349,k*.071],[-.8,.735,k*.115],.012,ink)
  B(bike,-.641,.774,0,.548,.107,.294,wood)
  for(let j=0;j<3;j++)for(const k of ends)B(bike,-.641,.851+.049*j,k*.148,.551,.034,.021,oak)
  for(const k of ends)B(bike,-.644+k*.257,.888,0,.027,.13,.271,wood)
  for(let j=0;j<3;j++)pot(bike,-.834+.173*j,.82,.016,j%2?blue:rust,.58)
  B(p,0,1.169,-1.356,4.3,.091,.45,wood)
  for(const k of ends)wire(p,[1.56*k,.906,-1.575],[1.56*k,1.147,-1.17],.027,oak)
  for(let j=0;j<8;j++)pot(p,-1.807+.514*j,1.226,-1.298,[wood,tile,blue,milk][j%4],.785+.309*sin(j*4.22))
  for(const k of ends){
   const b=G(p,k*2.22,2.648,-.139)
   for(const h of ends)wire(b,[0,0,0],[h*.152,-.638,0],.005,tin)
   pot(b,0,-.83,0,k===1?blue:rust,1.24)
   motion(b,id,(a,t,e,s)=>{b.rotation.z=east34Weather(s)==='wind'?.212+.149*sin(t*2.09+k):.022*sin(t*.83+k)})
  }
 }
 grove33Places.forEach(([id,,x,z,angle],i)=>{
  plinth(i)
  const p=G(root,x,0,z,angle)
  p.name='workroom-'+id
  hut(p,i)
  resident(p,i,id)
  resident(p,(i+2)%3,id,true)
  east34Workroom({p,i,id,G,B,C,F,E,M,wire,loop,motion,plate,ends,ink,dark,tile,pine,blue,milk,pearl,tin,oak,wood,rose,sock,gold,sun,rust,plum,mint,green,lamp,pi})
  if(i===0)stage(p,id)
  else if(i===1)stitch(p,id)
  else cycle(p,id)
 })
}
