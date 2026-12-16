// Concrete landing, railings, fish boxes, cable runs and a borrowed machine.
// Draw the flecks and wet seams in their own plane so they stay on the ground.
function pierLetter22(c,words,x,y,w,h,fg,bg,style='port'){
 if(typeof saltCutLine22==='function')return saltCutLine22(c,words,x,y,w,h,fg,bg,style)
 c.save();c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';c.font=h+'px Pier';c.fillText(words,x,y,w);c.restore()
}
function buildPier(H){
 const {root,group,box,cyl,ball,face,rod,line,torus,sign,move,rand,chapter}=H
 const ink='#09242e',slate='#1c3441',green='#266066',blue='#19454b',jade='#54808a',sage='#8da5a1',milk='#e1dfca',red='#645059',rust='#78463f',fire='#8a7271',gold='#c49563'
 const dock=chapter===2,roof=chapter===3
 const pick=a=>a[Math.floor(rand()*a.length)]
 const ground=group(root)
 const tile=sign(ground,0,0,.4,24,14,(g,W,V)=>{
  g.fillStyle=ink;g.fillRect(0,0,W,V)
  const w=dock?217:64,h=dock?28:40
  for(let j=0;j<=V;j+=h){
   for(let i=(rand()-.99)*w;i<=W;i+=w){
    g.fillStyle=pick(roof?[blue,'#24464c','#315056']:dock?['#304c5a','#37525a','#2e4951']:[slate,'#1e3741','#223948','#243e48','#1b3341'])
    g.fillRect(i,j,w-2,h-2)
    g.fillStyle=pick([blue,green,slate]);g.fillRect(i,j,w,1)
    if(dock){
      g.fillStyle='#8fafa23a'
      for(let n=1;n<8;n++)g.fillRect(i+rand()*31,j+n*3,14+rand()*163,.42)
    }
    if(rand()<.4){g.fillStyle=ink;g.fillRect(i+6,j+6,4,3);g.fillRect(i+w-12,j+6,4,3)}
   }
  }
  for(let k=0;k<47000;k++){
   const x=rand()*W,y=rand()*V
   g.fillStyle=pick([green,blue,ink,jade,ink,ink,ink,sage]);g.globalAlpha=rand()*.58
   g.fillRect(x,y,rand()**4*23+1,rand()*3+.4)
  }
  {
   g.save()
   // Rain gathers by the drain. Small reflections follow the local bulbs.
   g.globalAlpha=1
   function pool(x,z,a,b,color){
    g.save();g.translate((12+x)/24*W,(6.6+z)/14*V)
    g.scale(a*W/24,b*V/14)
    const fall=g.createRadialGradient(0,0,0,0,0,1)
    fall.addColorStop(0,color);fall.addColorStop(1,color.slice(0,7)+'00')
    g.fillStyle=fall;g.fillRect(-1,-1,2,2);g.restore()
   }
   if(!dock){
    pool(-1,.9,3.4,6,'#c5794542')
    pool(2.44,.15,1.9,4.6,'#326f8c44')
    pool(.2,-4.52,3.5,2.1,'#d3b97726')
   }
   for(let cast of [[-2.7,-.5,1.6,4.8],[-1.62,2.1,.8,.86],[2.75,.31,1.5,2.6],[2.62,1.23,.91,.8],[1.96,2.68,1.13,.77],[-2.52,2.92,.89,.73],[-3.14,-4.25,.9,.73],[1.83,-5.33,.98,.68],[-1.24,.36,.56,.44]]){
    pool(...cast,'#070d1dcb')
   }
   g.restore()
  }
  for(const [x,y,r,col] of [[10,6,1,fire],[10.27,7,.43,gold],[10.3,8.6,.5,red],[14.15,6.5,.84,milk],[14,7,.8,red],[12.6,4,.48,sage]]){
   for(let k=0;k<620;k++){
    const d=rand(),X=x+(.5-rand())*r*(1.3+d)+d*(x<12?.52:-.5),Y=y+d*3.7
    g.fillStyle=pick([ink,ink,col,col,jade]);g.globalAlpha=rand()*.65*(1-d)
    g.fillRect(X/24*W,Y/14*V,2+rand()**2*48,rand()*3.5+1)
   }
  }
 },2048,1280);tile.rotation.x=-Math.PI/2
 {
  // Glows stay behind the person in front of them. WebGL only, since the
  // fallback rasteriser supports cut-outs but not additive blending.
  function shine(p,x,y,z,w,h,on){
   if(!H.gl)return
   const bulb=sign(p,x,y,z,w,h,(g,s)=>{
    const edge=g.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2)
    edge.addColorStop(0,'#f6e9ce75');edge.addColorStop(.22,'#fac68639')
    edge.addColorStop(.53,'#e4914215');edge.addColorStop(1,'#ff741100')
    g.fillStyle=edge;g.fillRect(0,0,s,s)
   },96,96)
   Object.assign(bulb.material,{blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,alphaTest:0})
   if(on)move(bulb,(_,dt,f)=>bulb.visible=on(f))
   return bulb
  }
  if(!dock&&!roof){
   shine(root,-1.48,2.11,2.09,1.7,1.74)
   shine(root,-1.44,2.13,.04,1.54,1.56,f=>f.yan||f.mei)
   // The shop shuts behind a wall of enamel tiles. Larger salt stains run
   // straight down from the shelf brackets, not across every object.
   const wear=sign(root,-3.637,1.64,-.55,4.81,2.16,(g,w,h)=>{
    const tint=['#24414c','#203d4b','#183643','#244552','#253f4a']
    g.fillStyle='#0b222e';g.fillRect(0,0,w,h)
    for(let j=0;j<11;j++)for(let i=0;i<24;i++){
     const x=40*i,y=41*j
     g.fillStyle=tint[(i*47^j*51)%tint.length];g.fillRect(x+1,y+1,38,39)
     g.fillStyle='#66859066';g.fillRect(x+2,y+2,36,2)
     if((i*17+j*71)%19===0){
       g.fillStyle='#12273555';g.fillRect(x+8,y,10,70)
       g.fillStyle='#8b9d8d4a';g.fillRect(x+11,y,3,49)
     }
    }
   },960,448)
   wear.rotation.y=Math.PI/2
   // Tanglau bays. All floors share a lintel height. Each room leaves
   // the curtain at a different point. Only a few windows are awake.
   function rooms(g,w,h,side,end){
     const cols=end?2:3,bay=w/cols,storey=h*.244
     const fill=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(x,y,a,b)}
     const stone=side<0?'#244451':'#1c3545',lip=side<0?'#42616b':'#465665'
     fill(0,0,w,h,stone)
     for(let j=0;j<3;j++){
       const top=h*.013+j*storey
       for(let i=0;i<cols;i++){
         const x=i*bay,k=(i*317+j*89+side*(end?7:2)+410)%11
         const light=k===2||k===5||k===9
         fill(x+bay*.09,top+storey*.11,bay*.82,storey*.75,'#0a1c2a')
         for(let s=0;s<3;s++){
           const a=x+bay*(.116+s*.259),b=top+storey*.14
           const tint=light&&s!==k%3?k===2?'#9db9b2':'#c09c65':k%2?'#304f5e':'#173340'
           fill(a,b,bay*.234,storey*.686,tint)
           fill(a,b,bay*.234,storey*((s+k)%5)*.089,'#1729369c')
           fill(a,b+storey*.176,bay*.234,storey*.021,ink)
           fill(a+bay*.11,b,bay*.011,storey*.686,ink)
         }
         if(k%3!==0){
           fill(x+bay*.056,top+storey*.685,bay*.295,storey*.183,'#091f2d')
           fill(x+bay*.067,top+storey*.661,bay*.295,storey*.183,'#50717a')
           for(let n=0;n<6;n++)fill(x+bay*.088,top+storey*(.68+n*.024),bay*.249,storey*.012,'#183344')
         }
         for(let n=0;n<13;n++)fill(x+n*bay/13,top+storey*.59,bay*.013,storey*.361,ink)
         fill(x,top+storey*.59,bay,storey*.022,slate)
         fill(x,top+storey*.89,bay,storey*.068,ink)
         fill(x,top+storey*.914,bay,storey*.025,lip)
       }
     }
     for(let i=0;i<cols;i++){
       const x=bay*i
       fill(x,h*.752,bay,h*.25,ink)
       fill(x+bay*.048,h*.776,bay*.903,h*.188,'#18303f')
       for(let k=0;k<22;k++)fill(x+bay*.05,h*(.781+.008*k),bay*.9,h*.002,'#304856')
       fill(x+bay*.45,h*.931,bay*.097,h*.012,ink)
       fill(x,h*.962,bay,h*.009,lip)
     }
   }
   for(const side of [-1,1]){
    const quay=group(root,side*7.14,0,3.66,-side*Math.PI/2)
    box(quay,0,5.41,-2.31,7.34,10.82,4.62,slate)
    sign(quay,0,5.4,.008,7.32,10.8,(g,w,h)=>rooms(g,w,h,side,false),576,864)
    const end=sign(quay,-side*3.68,5.41,-2.3,4.59,10.8,(g,w,h)=>rooms(g,w,h,side,true),352,864)
    for(let j=0;j<4;j++){
      const y=2.97+2.628*j
      box(quay,0,y,.056,7.416,.13,.298,ink)
      box(quay,0,y+.061,.192,7.416,.027,.025,'#5e7981')
    }
    for(const x of [-2.44,0,2.44]){
      box(quay,x,1.48,.21,2.43,2.69,.054,'#132836')
      for(let j=0;j<15;j++)box(quay,x,.225+j*.176,.244,2.4,.158,.02,j%4?'#263f4a':'#2b4451')
      box(quay,x,.419,.269,.277,.067,.029,ink)
      box(quay,x+1.19,1.461,.237,.072,2.933,.098,slate)
    }
    end.rotation.y=-side*Math.PI/2
    box(quay,0,10.87,-1.96,7.54,.18,5.51,ink)
    box(quay,0,.083,.48,7.46,.166,1.31,blue)
    for(const a of [-1,1]){
     cyl(quay,3.54*a,5.43,.106,.058,.063,10.85,blue,7)
     for(const y of [.67,2.95,5.51,7.88,10.12])cyl(quay,3.54*a,y,.106,.088,.088,.113,jade,7)
    }
    const arm=group(quay,side>0?-1.19:1.88,2.87,.37)
    rod(arm,[0,0,-.33],[0,0,.21],.023,ink)
    cyl(arm,0,-.086,.21,.082,.23,.138,ink,9)
    ball(arm,0,-.18,.21,.077,.089,.077,milk,8)
    shine(arm,0,-.19,.31,1.64,1.64)
    for(let i=0;i<2;i++){
     let prev
     for(let j=0;j<=12;j++){
      const u=j/12,p=[7.08*(u-.5),3.59-.24*i-(1.62+.37*i)*u*(1-u),.18]
      if(prev)rod(quay,prev,p,.016,ink,4)
      prev=p
     }
    }
   }
  }
  // The string is tied to the two existing utility masts. Morning crews
  // leave the bulbs in place, and turn them off at first light.
  const lit=!dock&&(!roof||H.shift===2)
  let prev
  for(let i=0;i<=32;i++){
   const u=i/32,x=-2.74+6.1*u,y=4.03-.16*u-2.53*u*(1-u),z=-4.6+.06*Math.sin(7*u)
   if(prev)rod(root,prev,[x,y,z],.011,ink,5)
   prev=[x,y,z]
   if(i%4!==2)continue
   const k=i%8===2?.14:.066
   cyl(root,x,y-k*.5,z,.012,.012,k,ink,5)
   cyl(root,x,y-k-.024,z,.03,.037,.06,slate,7)
   ball(root,x,y-k-.091,z,.043,.053,.043,lit?'#e8e6cf':sage,8)
   if(lit)shine(root,x,y-k-.091,z+.035,.75,.75)
  }
 }
 box(root,0,-.205,.4,23.999,.4,14,ink)
 for(const i of [-1,1]){
  const fence=group(root,i*5.06,0,-2.28,Math.PI/2)
  box(fence,0,.28,0,9,.56,.16,blue)
  for(let j=0;j<46;j++)box(fence,-4.5+j*.202,.28,0,.053,.55,.19,green)
 }
 for(let x=-10;x<10;x+=2){
  const rail=group(root,x,0,-6.23)
  if(roof){box(rail,1,.32,0,2,.64,.28,slate);box(rail,1,.64,0,2,.045,.33,sage)}
  else{
   box(rail,1,.055,0,2,.11,.22,blue)
   for(const y of [.41,.78,1.045])rod(rail,[0,y,0],[2,y,0],y>1?.029:.016,ink)
  }
  cyl(rail,0,.555,0,.045,.055,1.11,slate);cyl(rail,0,1.1,0,.06,.066,.053,jade)
  if(!roof){
   cyl(rail,0,.28,0,.066,.08,.24,ink)
   box(rail,1,.116,0,.84,.011,.12,(x%4)?rust:sage)
  }
 }
 for(let i=-1;i<=1;i+=2){
  const pole=group(root,i*(i<0?2.74:3.36),0,-4.6)
  cyl(pole,0,3,0,.056,.08,6,blue)
  for(const y of [.2,.29,2.3,3.85,4.59])cyl(pole,0,y,0,.091,.091,.047,ink)
  box(pole,0,5.77,0,.9,.08,.11,ink)
  for(let j=-1;j<=1;j++)cyl(pole,j*.28,5.89,0,.056,.05,.14,jade)
 }
 for(let a=0;a<3;a++){
  const pts=[],start=a*.23-.28,end=a*.18-.18
  for(let i=0;i<=28;i++){
   let v=i/28
   pts.push([start-2.74+v*(6.1+end-start),5.90-(.27+.09*a)*4*v*(1-v),-4.6+Math.sin(v*4)*a*.1])
  }
  for(let i=1;i<pts.length;i++)rod(root,pts[i-1],pts[i],.011,ink,4)
 }
 for(const [x,z,ry,count] of [[2.62,1.18,-.44,2],[-2.52,2.88,.21,2],[3.2,1.96,.38,1],[-3.14,-4.33,.42,2],[1.83,-5.4,.15,1]]){
  const stack=group(root,x,0,z,ry)
  for(let k=0;k<count;k++){
   const cr=group(stack,0,.03+k*.337,0,k*.14)
   const hue=k===1?red:green
   box(cr,0,.036,0,.81,.075,.55,hue)
   box(cr,0,.141,0,.755,.206,.5,slate)
   for(let y of [.118,.222,.304]){
    for(let i of [-1,1]){
     box(cr,0,y,i*.267,.81,.047,.024,hue)
     box(cr,i*.395,y,0,.032,.047,.54,hue)
    }
   }
   for(let i of [-1,1]){
    for(let j of [-1,-.42,.42,1])box(cr,j*.372,.164,i*.268,.054,.318,.043,hue)
    box(cr,0,.33,i*.269,.834,.032,.044,k?fire:jade)
    box(cr,i*.404,.33,0,.037,.032,.562,k?fire:jade)
   }
  }
 }
 if(!roof){
  for(let i=0;i<2;i++){
   const bin=group(root,1.62+.62*i,0,2.57+.19*i)
   cyl(bin,.0,.233,0,.31,.235,.433,blue,26)
   cyl(bin,0,.46,0,.32,.32,.038,sage,26)
   cyl(bin,0,.469,0,.293,.293,.031,ink,26)
   for(let n=0;n<44;n++){
    let v=n*Math.PI/22
    for(const a of [-.28,.28])rod(bin,[Math.cos(v)*.246,.048,Math.sin(v)*.246],[Math.cos(v+a)*.318,.456,Math.sin(v+a)*.318],.0087,n%4?jade:sage,4)
   }
  }
 }
 if(chapter===1){
  const post=group(root,1.33,0,-3.68,-.14)
  cyl(post,0,1.08,0,.029,.041,2.16,ink)
  box(post,0,2.045,0,1.33,.298,.07,ink)
  sign(post,0,2.045,.039,1.295,.269,(c,W,V)=>{
   c.fillStyle=green;c.fillRect(0,0,W,V);c.strokeStyle=milk
   pierLetter22(c,'STN 12',182,55,276,73,milk,green,'press')
   c.beginPath();c.moveTo(379,53);c.lineTo(476,53);c.moveTo(447,27);c.lineTo(476,53);c.lineTo(447,78);c.lineWidth=10;c.stroke()
  },512,106)
  const slate=group(post,0,1.767,.01);slate.rotation.z=-.034
  box(slate,0,0,0,.89,.188,.043,ink)
  for(const state of ['UNLINKED','8 MIN WALK','RESERVED','STORED']){
   const strip=sign(slate,0,0,.026,.854,.167,(g,W,V)=>{
    g.fillStyle=state==='RESERVED'?green:milk;g.fillRect(0,0,W,V)
    pierLetter22(g,state,W/2,V/2,W-35,74,state==='RESERVED'?milk:ink,state==='RESERVED'?green:milk,'press')
   },512,100)
   move(strip,(t,d,f)=>strip.visible=f.station===state)
  }
 }
 // The market press itself also travels with the street stall in buildMachine.
 const stand=group(root,-1.62,0,2.06,.46)
 box(stand,0,.49,0,.67,.92,.51,blue)
 for(let i of [-1,1])for(let k of [-1,1])box(stand,i*.334,.5,k*.247,.049,.98,.043,jade)
 box(stand,0,.936,0,.787,.082,.594,sage)
 box(stand,0,.951,.288,.794,.017,.022,milk)
 box(stand,0,.979,0,.717,.006,.395,slate)
 for(const x of [-.292,.292]){
   box(stand,x,.472,.259,.012,.806,.012,slate)
   for(const y of [.109,.845])cyl(stand,x,y,.267,.015,.015,.011,gold,6).rotation.x=Math.PI/2
 }
 for(let j=0;j<9;j++)box(stand,0,.39+j*.053,.263,.46,.018,.014,ink)
 if(chapter===1)return
 // Small hand presses for the two other desks. The blue dock machine
 // punches a tag. The exchange uses a folded carbon and an offset lever.
 const head=group(stand,0,1.208,0,.066)
 box(head,0,-.017,0,.64,.39,.432,ink)
 box(head,0,-.086,0,.66,.239,.467,roof?'#504141':blue)
 box(head,0,-.201,0,.67,.041,.474,slate)
 box(head,0,.124,0,.672,.094,.477,roof?'#865742':'#376179')
 box(head,0,.179,0,.636,.028,.436,ink)
 box(head,0,.194,-.059,.409,.018,.049,milk)
 for(const x of [-.278,.278]){
   box(head,x,.038,.219,.069,.236,.089,roof?'#8f6452':green)
   box(head,x,.041,.265,.041,.114,.009,sage)
   for(const y of [-.129,.138])cyl(head,x,y,.265,.017,.017,.014,gold,6).rotation.x=Math.PI/2
 }
 cyl(head,0,.054,.213,.044,.52,ink,14).rotation.z=Math.PI/2
 cyl(head,0,.038,.245,.019,.52,sage,12).rotation.z=Math.PI/2
 for(let i=-3;i<=3;i++){
   const x=.063*i
   box(head,x,-.156,.24,.048,.049,.021,ink)
   box(head,x,-.15,.258,.041,.037,.029,i===3?gold:milk)
 }
 const arm=group(head,.34,-.067,0)
 cyl(arm,0,0,0,.076,.076,.044,ink).rotation.z=Math.PI/2
 cyl(arm,.021,0,0,.056,.056,.033,gold).rotation.z=Math.PI/2
 rod(arm,[.039,0,0],[.039,.235,.11],.017,slate)
 cyl(arm,.061,.235,.11,.034,.034,.108,roof?rust:jade).rotation.z=Math.PI/2
 sign(head,0,-.059,.237,.425,.105,(c,W,V)=>{
   c.fillStyle=ink;c.fillRect(0,0,W,V)
   pierLetter22(c,roof?'CARBON':'D8',W/2,V/2,W-72,V*.77,milk,ink,roof?'press':'port')
   c.fillStyle=gold
   for(const x of [14,W-20])c.fillRect(x,48,9,12)
 },404,102)
 const feed=group(head,0,.203,-.057)
 const paper=group(feed,0,0,0);paper.rotation.x=-.32
 box(paper,0,.16,0,.333,.314,.009,milk)
 for(const id of (roof?['F-017','M-018']:['08'])){
   const slip=sign(paper,0,.159,.005,.328,.311,(c,W,V)=>{
    c.fillStyle=milk;c.fillRect(0,0,W,V)
    const market=id==='M-018',tint=market?'#834b39':'#235867'
    punched22(c,id,28,24,roof?272:144,91,ink)
    if(!roof){
      c.strokeStyle=tint;c.lineWidth=10
      c.stroke(new Path2D('M198 77Q225 43 248 70T305 69M201 101Q225 67 248 94T305 93'))
    }
    c.fillStyle=tint;c.fillRect(17,137,W-34,44)
    c.font='600 31px WharfMono';c.fillStyle=milk;c.fillText(roof?'CARBON':'GATE',32,171)
    c.fillStyle=slate;c.font='600 35px WharfMono'
    c.fillText(roof?(market?'NM B':'D8 A'):'D8',23,231)
    if(market)marketDie22(c,251,221,86,tint,milk)
    else for(let i=0;i<3;i++)c.fillRect(182+44*i,208,22,22)
    for(let j=0;j<46;j++)c.fillRect(22+j*6,262,1+(j*113%7)*.51,29)
   },330,315)
   if(roof)move(slip,(t,d,f)=>slip.visible=(f.round===1)===(id==='F-017'))
 }
 let length=0
 move(feed,(t,d,f)=>{
   const target=f.printed?1:.087
   length=f.reduce||length===0?target:length+(target-length)*Math.min(d*7,1)
   feed.scale.y=length
   arm.rotation.x=f.reduce?0:Math.sin((length-.087)*Math.PI/.913)*.55
 })
 move(arm,()=>{})
}
