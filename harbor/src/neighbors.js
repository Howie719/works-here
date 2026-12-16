// Six streetside arrangements. All the hands, clothes, paper and moving
// parts sit in the street's coordinate system, including after a repair.
function buildLocal(H,id){
 const {root:R,group:G,box:B,cyl:C,rod:L,move,face:F,sign,rand}=H
 const {sin,cos,PI}=Math,TAU=2*PI,both=[-1,1]
 const black='#101a2a',coal='#1b2836',sea='#1f4751',petrol='#216065',surf='#42908a',fog='#91b5a3',
       wet='#4e596a',tin='#77898d',cream='#ffe7b6',chalk='#f5f2d2',gold='#f9ba4e',orange='#e47b2e',
       fire='#ed5031',rust='#a03f28',wine='#652f32',oak='#985741',rope='#c28a59',bronze='#875432',
       lake='#75c6bd',blue='#344467',plum='#45354e',indigo='#282743'
 const mei=id==='mei',ice=id==='ice',wash=id==='wash',music=id==='busker',sleep=id==='sleep'
 const skin=ice?'#cb7048':music?'#a6563d':wash?'#d69972':sleep?'#be7347':'#ec9e67',
       blush=ice||music?'#8f3835':'#cc6549',lit=music?'#e59060':ice?'#e99665':'#ffd591'
 const hair=wash?wet:black,pale=wash?'#e7deb9':music?rope:sea
 const O=(p,x,y,z,a,b,c,col)=>H.ball(p,x,y,z,a,b,c,col,Math.max(a,b,c)<.05?6:10)
 // Keep each stall in its own bake. The renderer can cull the whole
 // arrangement behind the camera rather than transforming it every frame.
 move(R,()=>{})
 const tried=(s,t)=>s.reduce?0:Math.max(0,1-(t-(s.kicked?.[id]??-30))*.52)
 const fixed=s=>s.fixes?.[id]
 const gift=(s,name)=>!!s.gifts?.[name]
 function slash(p,col,...pts){F(p,pts,col)}
 function path(p,r,c,...pts){for(let i=1;i<pts.length;i++)L(p,pts[i-1],pts[i],r,c,5)}
 function disc(p,x,y,z,r,d,col,n=16){const a=C(p,x,y,z,r,r,d,col,n);a.rotation.x=PI/2;return a}
 function loop(p,x,y,z,r,t,c,n=14,aspect=1){
  H.torus(p,x,y,z,r,t,c,n).scale.y=aspect
 }
 function mark(p,x,y,z,w,h,text,bg,fg,rz=0){
  const a=sign(p,x,y,z,w,h,(g,W,V)=>{
   if(typeof saltShop22==='function')return saltShop22(g,W,V,text,fg,bg)
   g.fillStyle=bg;g.fillRect(0,0,W,V)
   g.fillStyle=fg;g.font='124px Pier, serif';g.textAlign='center';g.textBaseline='middle'
   g.fillText(text,W/2,V*.52,W*.93)
   g.globalAlpha=.27
   for(let i=0;i<350;i++){g.fillStyle=i%3?bg:fg;g.fillRect(rand()*W,rand()*V,rand()**4*28+1,1+2*rand())}
  },Math.round(Math.min(640,160*w/h)),160)
  a.rotation.z=rz
  return a
 }
 // Irregular cloth sections with separate planes of cool and warm pigment.
 function fold(p,rows,colors,n=10){
  let lower
  for(const [h,a,b,z=0,x=0] of rows){
   const ring=Array.from({length:n},(_,i)=>[x+a*sin(i*TAU/n),h,z+b*cos(i*TAU/n)])
   if(lower)for(let i=0;i<n;i++){
    let j=(i+1)%n,u=cos((i+1)*TAU/n),c=u>.65?0:u>-.01?1:u>-.79?2:3
    F(p,[lower[i],ring[i],ring[j],lower[j]],colors[Math.min(c,colors.length-1)])
   }
   else F(p,ring,colors.at(-1))
   lower=ring
  }
  F(p,lower,colors[0])
 }
 function joint(p,a,b,r,t,col,n=9){
  const [x,y,z]=b.map((v,i)=>v-a[i]),h=Math.hypot(x,y,z)
  const m=C(p,a[0]+x/2,a[1]+y/2,a[2]+z/2,t,r,h,col,n)
  m.rotation.order='YXZ';m.rotation.y=Math.atan2(x,z);m.rotation.x=Math.acos(y/h)
  return m
 }
 // Worn enamel and short runs of hand stitching, drawn along each prop
 // rather than in screen space. Isolate this stream from the town layout.
 let weather=92341
 function wear(p,x,y,z,w,h,col,amount=28){
  const n=()=>((weather=Math.imul(weather,1664525)+1013904223|0)>>>0)/4294967296
  for(let i=0;i<amount;i++){
   const a=x+w*(n()-.55),b=y+h*(n()-.5),d=.008+.061*n()**3
   F(p,[[a,b,z],[a+d,b+.68*d*n(),z],[a+.003,b+.002+.007*n()**3,z]],col[i%col.length])
  }
 }
 function clock(p,x,y,z,r){
  const m=G(p,x,y,z)
  disc(m,0,0,0,r,.082,sea,24);disc(m,0,0,.044,r*.96,.012,rope,24)
  disc(m,0,0,.053,r*.87,.012,cream,24)
  for(let k=0;k<12;k++)B(m,r*.72*sin(k*PI/6),r*.72*cos(k*PI/6),.059,r*.041,r*(k%3?.15:.24),.004,coal).rotation.z=-k*PI/6
  if(!sleep){
   L(m,[0,0,.063],[-r*.41,r*.25,.063],r*.039,coal)
   const hand=G(m)
   L(hand,[0,0,.062],[0,-r*.64,.062],r*.039,coal)
   move(hand,t=>hand.rotation.z=.042*Math.max(0,sin(3*t))**4)
  }
  disc(m,0,0,.068,.096*r,.01,rust,8)
  return m
 }
 function head(p){
  const h=G(p,0,0,0)
  fold(h,[[-.132,.045,.056,.034],[-.105,.083,.081,.017],[-.038,.107,.1,.006],[.046,.11,.102,0],[.103,.081,.079,-.009],[.132,.035,.046,-.016]],[skin,blush,oak,wine],12)
  O(h,0,.044,-.029,.122,.114,.111,hair)
  if(mei)O(h,0,-.047,-.063,.125,.107,.079,coal)
  for(const k of both){
   const ear=G(h,.104*k,-.022,.003)
   O(ear,0,0,0,.018,.034,.023,blush)
   O(ear,k*.003,-.003,.009,.015,.023,.017,skin)
   if(mei||wash)disc(ear,.002*k,-.033,.017,.009,.011,mei?fire:chalk)
   O(h,.087*k,.084,-.003,.051,.062,.089,hair)
   if(mei){
    for(let i=0;i<5;i++){
     const s=i*.023,b=[k*(.101+.018*sin(i*1.7)),-.133-.026*rand(),.044-s]
     joint(h,[k*.09,.061,.048-s],b,.037,.018,i%2?coal:black)
     slash(h,sea,[.127*k,.054,.048-s],[.141*k,-.069,.054-s],b)
    }
    if(k<0)for(let j=0;j<2;j++)L(h,[-.126,.07+j*.016,.051],[-.079,.026+j*.016,.09],.0044,fire)
   }else if(!sleep)O(h,k*.106,.042,-.02,.027,.065,.063,hair)
   // Cheek, lower eyelid, inky brow swept over the temple.
   slash(h,blush,[k*.023,-.031,.103],[k*.082,-.019,.073],[k*.062,-.052,.083])
   slash(h,lit,[k*.029,-.024,.103],[k*.072,-.018,.083],[k*.046,-.028,.099])
   const yy=(k===1&&music?.018:0)+(sleep?-.012:0)
   slash(h,hair,[k*.014,.017+yy,.102],[k*.035,.034+yy,.1],[k*.079,.02+yy,.078],[k*.045,.02+yy,.099])
   const eye=G(h,k*.044,-.006,.099,k*.35)
   if(!sleep&&!music){
    O(eye,0,0,0,.019,.006,.003,lit)
    O(eye,ice?0:.002,-.002,.004,.006,.007,.003,black)
    O(eye,.003,.001,.008,.002,.002,.001,cream)
   }
   path(eye,.0024,black,[-k*.022,0,.003],[0,sleep?-.005:.004,.005],[k*.023,.002,.002])
   if(mei)slash(eye,black,[k*.013,0,.004],[k*.032,.009,.005],[k*.021,-.004,.004])
   if(wash||music){
    const glasses=G(h,.05*k,-.007,.116,k*.19)
    if(music){
     disc(glasses,0,0,0,.036,.008,black)
     slash(glasses,sea,[-.031,-.006,.005],[.011,.034,.005],[.023,.024,.005],[-.02,-.025,.005])
    }
    loop(glasses,0,0,.006,.037,.0038,music?gold:rust,12,.96)
    path(h,.0033,bronze,[0,-.005,.124],[.018*k,-.005,.122])
    L(h,[k*.087,0,.105],[k*.118,.006,.005],.0035,bronze)
    if(wash)for(let j=0;j<2;j++)L(h,[k*.042,-.043-j*.007,.099],[k*.068,-.038-j*.007,.085],.0016,oak,4)
   }
   if(ice||music){
    O(h,.029*k,-.067,.097,.045,.017,.012,black).rotation.z=-.28*k
    slash(h,coal,[.053*k,-.068,.104],[.083*k,-.085,.078],[.034*k,-.077,.109])
   }
  }
  const n=ice||music?.15:.135
  slash(h,lit,[-.008,.017,.104],[.002,-.042,n],[-.018,-.046,.111])
  slash(h,blush,[-.008,.017,.104],[.018,-.049,.107],[.002,-.042,n])
  slash(h,oak,[-.018,-.046,.111],[.002,-.042,n],[.018,-.049,.107],[0,-.055,.107])
  const y=music||ice?-.087:-.078
  path(h,.003,wine,[-.032,y+.004,.096],[.006,y,.102],[.028,y+(mei||music?.008:.001),.096])
  slash(h,lit,[-.017,y-.006,.101],[.01,y-.013,.1],[.021,y-.005,.101])
  if(mei)O(h,-.045,-.043,.096,.0026,.0026,.0026,black)
  for(let i=0;i<6;i++){
   const x=i*.024-.055,z=.11-6*x*x
   slash(h,i%2?hair:coal,[x+.014,.13,.027],[x+.044,.075,z-.01],[x-.034,.04+rand()*.031,z])
   slash(h,pale,[x,.135,.044],[x+.027,.078,z-.014],[x+.018,.081,z-.007])
  }
  if(mei||wash){
   O(h,.002,.095,.058,.094,.045,.049,hair)
   for(let i=0;i<13;i++){
    let x=.011*i-.06
    slash(h,i%4?hair:pale,[x+.027,.125,.083],[x+.039,.071,.105],[x-.012,.054+.014*cos(i*1.4),.109])
   }
  }
  if(wash){
   O(h,-.048,.136,-.084,.084,.086,.091,wet)
   for(let i=0;i<6;i++){
    const a=i*PI/3
    O(h,-.048+.053*sin(a),.139+.056*cos(a),-.074,.042,.038,.063,i%2?tin:wet)
   }
   L(h,[-.165,.098,-.081],[.08,.17,-.073],.005,orange)
   O(h,.08,.17,-.073,.017,.014,.013,orange)
  }else if(!mei){
   const hood=G(h,0,.076,-.014)
   hood.rotation.z=music?.17:-.068
   if(sleep){
    fold(hood,[[-.025,.136,.143],[0,.141,.142],[.092,.131,.065],[.144,.079,.01]],[cream,rope,oak],8)
    slash(hood,chalk,[-.1,.002,.064],[0,.132,.024],[.111,.002,.058])
    B(hood,0,0,.107,.202,.04,.011,cream)
    B(hood,0,0,.115,.154,.006,.005,sea)
    slash(hood,rope,[-.057,.015,.136],[.011,.121,.058],[.103,.017,.118])
    for(let j=0;j<3;j++)B(hood,.022,.026+j*.012,.128-j*.009,.088-.012*j,.004,.003,wet).rotation.z=.017
   }else{
    const tone=music?fire:petrol
    C(hood,0,.041,0,.136,.154,.12,tone,14)
    if(music)O(hood,0,-.013,0,.204,.012,.189,rust)
    else O(hood,0,-.022,.123,.141,.012,.098,petrol)
    C(hood,0,.001,0,.155,.159,.032,music?indigo:gold,14)
    O(hood,.009,.073,0,.116,.029,.12,tone)
    disc(hood,0,.004,.158,.021,.009,music?cream:fire,8)
    if(music)joint(hood,[.089,.002,.099],[.181,.166,.076],.023,.001,lake)
   }
  }
  return h
 }
 // Arms end at a prop in the arrangement, specified in shoulder space.
 // One knee carries the load except at the shade where both legs fold.
 // Ice shavings pile up between passes. Both wrists travel with the same
 // blade, including when the player turns the mould on the block.
 const conditions=f=>typeof weather34==='function'?weather34(f):'clear'
 function stroke34(t,s){
  const run=(s.cityDay||1)%2?2:3,cycle=(t+(s.cityDay||1))%7
  const duty=s.focus===id||gift(s,'tides')?1:Math.min(1,Math.max(0,Math.min(cycle,run+.4-cycle)*4))
  return .102*tried(s,t)*sin(9*t)+(s.reduce?0:duty*(s.focus===id?.037:.029)*sin(t*(gift(s,'tides')?5:3.1)))
 }
 function resident(x,z,look,bow,hands){
  const m=G(R,x,0,z),p=G(m,0,sleep?.49:.845,0)
  const [coat,hem,edge]=mei?[sea,coal,petrol]:ice?[cream,rope,chalk]:wash?[blue,indigo,'#7d8ca2']:music?[rust,wine,fire]:[surf,sea,lake]
  const w=ice?1.2:music?.88:1
  O(m,0,.008,0,.34,.01,.19,black)
  for(const k of both){
   const foot=G(m,(sleep?.249:k<0?.108:music?.094:.156)*k,0,(sleep?.35:music&&k>0?.274:.008)+.068*k,k*.22)
   const ankle=[foot.position.x,.134,foot.position.z],
    knee=[k*(sleep?.217:.118),.49,sleep?.39:.052+.034*k],
    thigh=[k*.081,p.position.y+.016,.004]
   joint(m,thigh,knee,.113,.083,ice?sea:indigo)
   O(m,...knee,.084,.083,.087,coal)
   joint(m,knee,ankle,.088,.059,coal)
   slash(m,wet,[knee[0],.54,knee[2]+.087],[knee[0]+.047,.46,knee[2]+.057],[ankle[0]+.015,.194,ankle[2]+.057])
   O(foot,0,.053,.046,.069,.047,.146,black)
   O(foot,0,.055,.073,.062,.038,.119,sea)
   C(foot,0,.104,0,.062,.065,.087,black)
   C(foot,0,.162,0,.074,.073,.053,ice?orange:wet)
   for(let j=0;j<3;j++)L(foot,[-.027,.102-j*.006,.052+j*.021],[.027,.102-j*.006,.052+j*.021],.0035,tin)
  }
  const body=G(p);body.scale.x=w
  fold(body,[[-.085,.211,.142],[.004,.194,.13],[.113,.181,.126],[.306,.204,.144,.008],[.401,.201,.121],[.466,.099,.084]],[coat,hem,hem,coal])
  fold(body,[[.409,.075,.061,.01],[.555,.051,.054,.023]],[blush,oak,wine])
  slash(body,cream,[-.087,.456,.084],[0,.238,.166],[.087,.456,.084])
  for(const k of both){
   slash(body,edge,[k*.082,.47,.063],[k*.151,.409,.098],[k*.092,.278,.152],[k*.029,.411,.127])
   slash(body,hem,[k*.152,.287,.098],[k*.074,.134,.125],[k*.119,.119,.124])
   slash(body,edge,[k*.15,.093,.081],[k*.054,.159,.13],[k*.134,.111,.102])
   slash(body,hem,[k*.18,-.072,.076],[k*.112,.072,.097],[k*.063,-.043,.144])
   L(body,[k*.138,.167,.09],[k*.155,.287,.09],.005,edge)
  }
  B(body,0,.084,.136,.012,.275,.016,hem)
  for(let i=0;i<5;i++)disc(body,.02,i*.058-.025,.148,.009,.005,rope,6)
  if(ice||wash){
   const c=ice?rust:petrol
   fold(body,[[-.285,.201,.134,.041],[-.242,.223,.152,.027],[.028,.206,.13,.013],[.059,.183,.151,.01]],[c,ice?wine:sea,hem])
   B(body,0,.19,.157,.249,.31,.01,c)
   for(const k of both)L(body,[k*.107,.334,.16],[k*.097,.45,.051],.016,c)
   B(body,0,.126,.168,.134,.112,.009,ice?fire:surf)
   wear(body,0,.226,.165,.22,.188,[ice?orange:surf,ice?wine:sea])
   for(let i=0;i<3;i++)B(body,.074+i*.018,.296,.165,.008,.044,.007,ice?cream:lake).rotation.z=-.3
   for(let i=0;i<5;i++)B(body,-.05+i*.025,.163,.175,.014,.004,.005,cream)
   if(wash)for(let i=0;i<8;i++)for(let j=0;j<3;j++){
    const a=G(body,i*.032-.114,j*.057-.216,.18-i*(i-7)*.001)
    B(a,0,0,0,.013,.023,.004,cream).rotation.z=.62
   }
  }else{
   if(mei||music){
    C(body,0,.473,0,.092,.112,.054,mei?fire:gold)
    slash(body,mei?fire:gold,[-.084,.47,.091],[0,.304,.17],[.071,.461,.101])
    if(mei)disc(body,-.126,.318,.134,.025,.007,gold)
    else for(const k of both)L(body,[k*.117,.446,.079],[k*.108,.011,.144],.021,indigo)
   }
   B(body,.091,.211,.142,.083,.061,.007,hem)
   B(body,.071,.256,.143,.023,.044,.007,cream).rotation.z=-.18
   if(mei){
    slash(body,orange,[-.065,.445,.124],[0,.34,.171],[.016,.432,.13])
    for(let i=0;i<3;i++)B(body,-.102,.185-.021*i,.137,.057,.009,.006,gold).rotation.z=.036
   }
   if(music){
    path(body,.004,rope,[-.082,.437,.1],[-.048,.201,.15],[.069,.436,.113])
    disc(body,-.048,.201,.158,.023,.012,gold,12)
   }
   for(let i=0;i<4;i++)B(body,.065+i*.018,.243,.15,.009,.004,.004,cream)
  }
  const tilt=G(p,0,.618,.055,look)
  tilt.rotation.x=bow
  head(tilt)
  move(tilt,(t,d,s)=>{
   const b=t*(sleep?1.45:1.9)+x
   tilt.rotation.y=look+.055*sin(b*.6)
   tilt.rotation.x=bow+.032*cos(b)+.07*Math.max(0,sin(b*.77))**8
   const lift=s.reduce?0:Math.max(0,sin(t*.87))**3
   if(wash){
    tilt.rotation.x+=.29*lift
    tilt.rotation.y-=.47*lift
   }else if(sleep&&!fixed(s)){
    tilt.rotation.x-=.16*lift
   }else if(ice&&s.minute>1110){
    tilt.rotation.y-=.38*lift
   }
   tilt.position.y=.618+.006*sin(b)
   tilt.rotation.z=(sleep?-.44:wash?.127:mei?-.109:.04)+.026*cos(b*.5)
  })
  hands.forEach(([elbow,wrist],j)=>{
   const k=j?1:-1,a=[k*.177*w,.366,0],e=elbow.slice(),v=wrist.slice()
   e[1]-=p.position.y;v[1]-=p.position.y
   O(p,...a,.085,.079,.079,coat)
   joint(p,a,e,.086,.067,coat)
   O(p,...e,.07,.069,.069,hem)
   const travel=ice||wash&&!j
   const pivot=travel?G(m,...elbow):null
   const fore=travel?G(pivot,-elbow[0],p.position.y-elbow[1],-elbow[2]):p
   const cuff=e.map((val,i)=>val*.215+v[i]*.785)
   const roll=e.map((val,i)=>val*.36+v[i]*.64)
   joint(fore,e,roll,.074,.061,coat);joint(fore,roll,cuff,.073,.066,edge)
   const foldStart=e.map((val,i)=>val*.483+v[i]*.517)
   const foldEnd=e.map((val,i)=>val*.455+v[i]*.545)
   joint(fore,foldStart,foldEnd,.069,.071,hem)
   slash(fore,hem,[e[0]-.039,e[1]-.016,e[2]+.055],[e[0]+.01,e[1]+.102,e[2]+.055],[e[0]+.011,e[1]+.024,e[2]+.076])
   joint(fore,cuff,v,.038,.033,skin)
   const palm=travel?G(pivot,...wrist.map((v,i)=>v-elbow[i])):G(m,...wrist)
   if(travel){
    if(wash)m.userData.towelGrip34=palm
    move(pivot,(t,d,s)=>{
     if(ice){
      pivot.scale.z=1+stroke34(t,s)/(wrist[2]-elbow[2])
      palm.scale.z=1/pivot.scale.z
     }else{
      const swing=s.reduce?0:Math.max(0,sin(t*.87))**3
      pivot.rotation.z=((s.cityDay||1)%2?.36:.68)*swing
      pivot.rotation.y=-.31*swing
      palm.rotation.z=-pivot.rotation.z
     }
    })
   }
   O(palm,0,0,0,.047,.05,.034,blush)
   for(let i=0;i<4;i++){
    const finger=O(palm,-.027+i*.018,0,.018,.011,.038+.01*sin(i),.018,skin)
    finger.rotation.x=-.064
    O(palm,-.027+i*.018,-.014,.036,.0055,.0085,.002,lit)
   }
   O(palm,-k*.033,.028,.017,.021,.026,.024,lit).rotation.z=k*.44
  })
  return m
 }
 function suitcase(p,x,y,z,w,h,d,c,angle){
  const m=G(p,x,y,z,angle)
  B(m,0,0,0,w,h,d,c)
  B(m,0,h*.31,0,w+.011,.022,d+.012,black)
  for(const k of both){
   B(m,k*w*.339,0,0,.044,h+.008,d+.009,oak)
   B(m,k*w*.339,h*.26,d/2+.006,.057,.057,.016,gold)
   B(m,k*w*.339,h*.26,d/2+.017,.04,.036,.008,bronze)
   for(const j of both)B(m,k*(w/2-.039),j*(h/2-.039),.006,.094,.09,d+.007,sea)
  }
  wear(m,0,0,d/2+.001,w*.86,h*.97,[rope,bronze,oak,coal,rope],36)
  for(let i=0;i<18;i++){
   const a=(rand()-.5)*w,b=(rand()-.5)*h
   B(m,a,b,d/2+.002,.006+rand()*.038,.003,.002,i%2?rope:coal).rotation.z=rand()*.45
  }
  return m
 }
 if(mei){
  const passenger=resident(-.314,-.111,.423,.33,[
   [[-.283,.959,.107],[-.086,1.18,.317]],[[.288,1.04,.057],[.356,.844,.214]]
  ])
  const pass=G(R,-.388,1.225,.188,-.22)
  // She takes the ticket with her to North Pier. The luggage and toy stay.
  move(passenger,(t,dt,f)=>passenger.visible=!f.north3)
  move(pass,(t,dt,f)=>pass.visible=!f.north3)
  pass.rotation.z=.13;pass.rotation.x=-.435
  B(pass,0,0,0,.178,.118,.004,cream)
  B(pass,.054,0,.004,.013,.114,.005,fire)
  for(let i=0;i<4;i++)B(pass,-.027,-.024+.011*i,.006,.084,.004,.003,sea)
  B(pass,-.04,.034,.007,.071,.02,.005,petrol)
  const hold=G(R,.427,.034,.11,-.14)
  const trunk=suitcase(hold,0,.207,0,.907,.412,.468,oak,.085)
  const faded=G(trunk,-.087,.159,.24);faded.rotation.z=.086
  disc(faded,0,0,0,.083,.007,cream,12)
  disc(faded,0,0,.005,.067,.007,sea,12)
  slash(faded,fire,[-.038,-.012,.011],[.013,.047,.011],[.027,-.009,.011])
  slash(faded,cream,[-.048,-.017,.011],[.051,-.017,.011],[.023,-.033,.011],[-.036,-.033,.011])
  for(let j=0;j<3;j++)B(trunk,.127,.053-j*.017,.237,.163,.009,.007,rope)
  B(trunk,.141,.019,.243,.018,.118,.005,bronze).rotation.z=-.456
  const top=suitcase(hold,-.048,.579,0,.804,.328,.405,petrol,-.062)
  // Piped corners, brass fasteners and a split luggage strap repaired
  // with waxed sail thread. Stitches follow the case, including its tilt.
  for(const [chest,w,h,front] of [[top,.804,.328,.205],[trunk,.907,.412,.235]]){
   const u=w/2-.012,v=h/2-.012
   for(const k of both){
    L(chest,[-u+.025,k*v,front],[u-.025,k*v,front],.005,bronze,6)
    for(let i=0;i<18;i++){
     const x=-u+.061+i*(w-.17)/17
     B(chest,x,k*(v-.013),front+.002,.013,.003,.002,rope)
    }
    const mid=k*.339*w
    B(chest,mid,.028,front+.008,.05,.03,.011,bronze)
    B(chest,mid,.035,front+.016,.034,.015,.007,gold)
    disc(chest,mid,-.006,front+.015,.006,.003,cream,6)
    disc(chest,mid,-.051,front+.015,.005,.004,black,6)
   }
  }
  mark(top,.067,-.041,.207,.187,.118,'S / P',gold,rust,.17)
  path(R,.019,black,[.006,.776,.108],[.006,.847,.108],[.191,.847,.108],[.191,.775,.108])
  for(const k of both){
   disc(hold,k*.365,.039,.178,.073,.057,coal,14)
   disc(hold,k*.365,.039,.212,.036,.009,bronze,10)
   B(hold,k*.351,-.012,-.163,.074,.044,.071,black)
  }
  const bag=suitcase(R,-.774,.228,-.043,.336,.443,.339,orange,.32)
  path(bag,.019,coal,[-.088,.22,0],[-.074,.299,0],[.074,.299,0],[.088,.22,0])
  mark(bag,0,-.037,.178,.186,.088,'17',cream,coal,-.1)
  const toy=G(hold,.157,.828,.041,.045)
  O(toy,0,.013,0,.125,.074,.076,gold)
  O(toy,-.091,.081,0,.067,.066,.065,gold)
  O(toy,-.163,.068,0,.045,.016,.048,fire)
  for(const k of both){
   O(toy,-.101,.099,k*.059,.012,.014,.009,black)
   O(toy,.029,.019,k*.061,.078,.041,.016,orange).rotation.z=.28
   for(const a of [-.075,.075])disc(toy,a,-.047,k*.046,.038,.019,rust,10)
  }
  joint(toy,[.08,.023,0],[.155,.098,0],.041,.009,cream)
  path(toy,.007,bronze,[.014,.078,0],[.014,.129,0])
  for(const k of both)loop(toy,.014+k*.022,.133,0,.023,.0055,bronze,8)
  for(let k of both){
   for(const a of [-.075,.075]){
    loop(toy,a,-.047,k*.057,.027,.0045,fire,14)
    disc(toy,a,-.047,k*.058,.011,.005,gold,10)
    disc(toy,a,-.047,k*.062,.005,.003,bronze,6)
   }
   for(let j=0;j<3;j++)L(toy,[.025+j*.015,.01+j*.004,k*.078],[.021+j*.014,.024+j*.004,k*.078],.0022,rope)
  }
  disc(toy,.028,.02,.084,.009,.004,bronze,8)
  for(let i=0;i<3;i++)L(toy,[.012+i*.016,.002+i*.004,.081],[.025+i*.015,.017+i*.004,.082],.0026,cream,5)
  for(const k of both)O(toy,-.106,.102,k*.067,.0038,.0038,.003,cream)
  // The loose end is there before the player threads it.
  const thread=G(hold)
  path(thread,.004,fire,[.084,.782,.1],[-.056,.765,.17],[-.108,.753,.215],[-.103,.595,.238])
  loop(thread,-.104,.579,.241,.016,.003,fire)
  move(thread,(t,d,s)=>{thread.visible=!fixed(s);thread.rotation.x=s.reduce?0:(s.focus===id?.018:.004)*sin(t*2)})
  const cord=G(hold)
  path(cord,.005,fire,[-.281,.839,.058],[-.145,.793,.128],[.086,.791,.096])
  loop(cord,-.317,.846,.058,.041,.006,fire)
  move(cord,(t,d,s)=>{
   cord.visible=!!fixed(s)
   const a=.058*sin(3.5*t)
   cord.scale.x=1-a/.322
   cord.position.x=.281*(cord.scale.x-1)
  })
  move(toy,(t,d,s)=>{
   const b=fixed(s)||gift(s,'foundry'),a=b?.058*sin(3.5*t):.013*Math.max(sin(2*t),0)**8
   const n=tried(s,t)*sin(11*t);toy.rotation.z=a+.3*n;toy.position.x=.157-a-.131*n
   // Pivot on the lower axle so its wheels cannot pass through the lid.
   toy.position.y=.781+.047*Math.cos(toy.rotation.z)+.075*Math.abs(Math.sin(toy.rotation.z))
  })
 }
 // Keep the clock frozen. Only a change to the moulds alters what’s on sale.
 if(ice){
  resident(-.167,-.289,.14,.32,[
   [[-.311,1.05,.172],[-.123,1.074,.395]],[[.308,1.005,.149],[.181,1.03,.406]]
  ])
  const cart=G(R,.07,.067,.206,-.04)
  B(cart,0,.375,0,1.57,.581,.491,sea)
  for(let j=0;j<16;j++){
   const slat=G(cart,j*.096-.728,.393,0)
   B(slat,0,0,0,.091,.473,.518,[petrol,surf,petrol,sea][j%4])
   for(let k=0;k<4;k++){
    const x=.035-.07*rand(),y=.152-.304*rand()
    slash(slat,k%2?sea:fog,[x,y,.262],[x+.004,y,.262],[x,y+rand()*.075,.262])
   }
  }
  for(const k of both){
   for(const h of [.18,.596])B(cart,k*.005,h,0,1.62,.034,.539,rope)
   const w=G(cart,.581*k,.118,.142,k*.06)
   disc(w,0,0,0,.182,.064,black)
   disc(w,0,0,.034,.153,.024,bronze)
   disc(w,0,0,.051,.13,.014,oak)
   for(let i=0;i<8;i++)B(w,0,0,.066,.271,.014,.014,rope).rotation.z=PI*i/8
   disc(w,0,0,.083,.049,.037,tin)
   B(cart,k*.759,.402,.239,.062,.526,.084,bronze)
   B(cart,k*.759,.55,.288,.035,.053,.018,gold)
  }
  B(cart,0,.65,0,1.68,.063,.602,oak)
  B(cart,0,.68,0,1.681,.017,.615,cream)
  const advert=G(cart,0,.382,.294)
  advert.rotation.z=-.036
  B(advert,0,0,0,.87,.4,.018,rust)
  sign(advert,0,0,.011,.834,.37,(g,w,v)=>{
   if(typeof saltShop22==='function')return saltShop22(g,w,v,'HOP KEE ICE',petrol,cream,'','ice')
   g.fillStyle=cream;g.fillRect(0,0,w,v)
   g.fillStyle=petrol
   for(let j=-1;j<16;j++){
    g.beginPath();g.arc(j*38,251,27,0,TAU);g.fill()
   }
   g.fillStyle=fire;g.font='87px Pier, serif';g.fillText('YESTERDAY’S',23,92,w-46)
   g.fillStyle=sea;g.font='141px Pier, serif';g.fillText('ICE',126,206,228)
   for(let i=0;i<5;i++)for(const k of both){
    const x=270+k*(157+12*sin(i)),y=162+(i-2)*18
    g.beginPath();g.moveTo(x,y);g.lineTo(x+k*63,y-21+4*i);g.lineTo(x+k*55,y-13+4*i);g.fill()
   }
   for(let i=0;i<720;i++){
    g.fillStyle=i%4?'#8e4c2226':'#fafbd879'
    g.fillRect(rand()*w,rand()*v,rand()**5*37+1,1+rand()*3)
   }
  },544,256)
  const block=G(R,-.168,.882,.136)
  B(block,0,0,0,.468,.26,.36,lake)
  B(block,0,.128,0,.45,.024,.342,'#cbefcf')
  slash(block,cream,[-.235,.136,.18],[-.067,.135,.18],[-.189,-.075,.181])
  slash(block,surf,[.03,-.129,.182],[.234,.134,.182],[.234,-.129,.182])
  const dial=clock(block,.038,-.005,.164,.122);dial.rotation.z=-.44
  wear(block,0,0,.182,.406,.237,[cream,surf,chalk],38)
  for(const k of both)for(let j=0;j<4;j++){
   const x=.17*k,y=.129-.011*j
   slash(block,'#e3f4df',[x,y,.209],[x+.066,y,.21],[x-.024,y-.026,.21])
  }
  const blade=G(block,.007,.15,-.014)
  B(blade,0,.015,0,.173,.036,.117,wet)
  B(blade,0,.016,.065,.179,.035,.016,fog)
  L(blade,[-.147,.036,0],[.166,.036,0],.027,bronze)
  O(blade,0,.057,.011,.036,.034,.037,rust)
  move(blade,(t,d,s)=>blade.position.z=-.014+stroke34(t,s))
  const mould=G(block,-.158,-.001,.19)
  B(mould,0,0,0,.114,.166,.011,petrol).rotation.z=-.06
  disc(mould,0,0,.009,.05,.009,fog)
  B(mould,-.004,.006,.017,.005,.065,.004,bronze)
  slash(mould,sea,[-.043,-.012,.02],[.041,-.012,.02],[.022,-.033,.02],[-.024,-.033,.02])
  slash(mould,cream,[.001,-.005,.021],[.001,.031,.021],[.032,-.005,.021])
  for(const k of both)disc(mould,k*.035,k*.066,.008,.007,.007,bronze)
  for(const k of both)for(let j=0;j<4;j++){
   const x=k*(.194-.011*j),y=.131-.066*j
   O(block,x,y,.184,.004,.009+.003*j,.004,'#c6eee2')
  }
  const pan=G(cart,.464,.688,.001)
  C(pan,0,.104,0,.241,.181,.196,wet,16)
  C(pan,0,.181,0,.244,.242,.046,sea,16)
  C(pan,0,.205,0,.236,.236,.028,cream,16)
  const fish=G(pan),boats=G(pan)
  move(fish,(t,d,s)=>fish.visible=!fixed(s))
  move(boats,(t,d,s)=>boats.visible=!!fixed(s))
  for(let i=0;i<5;i++){
   const x=(i-2)*.087,y=.288+i%2*.045,z=.074-(i%2)*.136,a=(2-i)*.18,c=[fire,orange,gold,rust,orange][i]
   const stick=G(pan,x,y,z),f=G(fish,x,y,z),b=G(boats,x,y,z)
   stick.rotation.z=f.rotation.z=b.rotation.z=a
   C(stick,0,-.037,0,.008,.008,.151,rope,7)
   O(f,0,.079,0,.045,.09,.026,c)
   O(f,.014,.119,.022,.009,.009,.008,black)
   O(f,.012,.122,.029,.0031,.003,.003,cream)
   for(const k of both){
    slash(f,k===1?gold:rust,[k*.031,.1,.012],[k*.054,.051,.006],[k*.028,.067,.017])
    for(let j=0;j<3;j++)L(f,[k*.009,.085-j*.014,.026],[k*.022,.093-j*.014,.023],.0019,k===1?cream:rope,4)
   }
   slash(f,chalk,[-.01,.155,.011],[-.025,.132,.014],[-.018,.129,.017])
   slash(f,c,[0,.028,.014],[-.042,-.025,.014],[.039,-.019,.014])
   slash(b,c,[-.067,.046,.013],[.067,.046,.013],[.039,.002,.013],[-.04,.002,.013])
   B(b,0,.027,0,.079,.037,.018,c)
   B(b,0,.044,.016,.134,.006,.009,rope)
   for(let m=-1;m<=1;m++)disc(b,m*.021,.023,.015,.004,.005,cream,6)
   B(b,0,.094,0,.008,.12,.016,bronze)
   slash(b,c,[.005,.153,.009],[.076,.055,.009],[.006,.055,.009])
   slash(b,cream,[-.008,.14,.009],[-.058,.055,.009],[-.008,.055,.009])
  }
  for(let j=0;j<18;j++){
   const a=j*2.4
   B(pan,.19*cos(a),.212+rand()*.025,.184*sin(a),.048,.034,.05,j%3?chalk:lake).rotation.z=a
  }
  const post=G(R,-.796,0,.027)
  C(post,0,1.026,0,.015,.021,2.069,bronze)
  L(post,[-.02,2.025,0],[.379,2.025,0],.018,rope)
  const pennant=G(post,.189,2.012,0)
  move(pennant,(t,d,s)=>{
   const wind=conditions(s)==='wind'
   pennant.rotation.x=s.reduce?-.086:wind?-.39+.211*sin(4*t):-.086+.087*sin(2*t)
  })
  // The vendor sells ice, with no implied currency or price.
  sign(pennant,0,-.269,0,.304,.527,(ctx,w,h)=>{
   const {rect,arc,line,grain}=saltStudio22(ctx,78)
   rect(0,0,w,h,rust)
   ctx.translate(w*.5,h*.5);ctx.rotate(.225)
   line(0,40,0,100,'#ebae64',17)
   arc(0,-41,49,cream);rect(-49,-42,98,92,cream)
   for(const x of [-17,15])line(x,-54,x,26,'#c77856',9)
   ctx.resetTransform();grain(w,h,286,4)
  },154,267)
  for(let i=0;i<5;i++)slash(pennant,i%2?rust:orange,[-.151+i*.061,-.528,0],[-.09+i*.061,-.528,0],[-.142+i*.061,-.603,0])
 }
 if(wash){
  const washer=resident(-.375,-.063,.37,-.075,[
   [[-.266,.991,.11],[-.086,1.078,.29]],[[.338,1.486,.053],[.443,1.819,.172]]
  ])
  const a=G(R,.009,0,.083)
  for(const k of both){
   const x=1.101*k
   L(a,[x,0,0],[x+.068*k,2.156,0],.033,rope)
   C(a,x,.152,0,.119,.159,.301,sea)
   for(let i=0;i<3;i++)C(a,x+k*.06,1.957+i*.044,0,.047,.048,.036,i%2?bronze:cream)
  }
  const height=x=>1.817+.119*x*x
  for(let i=-8;i<8;i++)L(a,[.145*i,height(.145*i),0],[.145*(i+1),height(.145*(i+1)),0],.006,cream)
  function peg(x){
   const p=G(a,x,height(x),.012);p.rotation.z=.21*rand()-.103
   B(p,0,0,0,.023,.13,.035,orange)
   disc(p,0,.011,.023,.01,.011,coal,8)
  }
  for(let i=0;i<2;i++){
   const x=-.99+.161*i,cloth=G(a,x,height(x),0),c=i?gold:surf
   cloth.rotation.z=-.16;peg(x)
   B(cloth,0,-.153,0,.12,.307,.015,c)
   B(cloth,-.032,-.31,0,.17,.094,.019,c).rotation.z=.184
   for(let k=0;k<3;k++)B(cloth,0,-.043-.034*k,0,.123,.014,.019,cream)
   move(cloth,(t,d,s)=>{
    const air=conditions(s)
    cloth.rotation.x=s.reduce?0:(air==='wind'?-.26:0)+(air==='wind'?.34:air==='rain'?.056:.126)*sin(1.7*t+i*.63)
   })
  }
  const sheet=G(a,.471,height(.46),.01)
  sheet.rotation.z=.102
  move(sheet,(t,d,s)=>{
   const air=conditions(s)
   sheet.rotation.x=s.reduce?0:air==='wind'?-.117+.19*sin(2.09*t):air==='rain'?.037*sin(1.25*t):.083*sin(1.38*t)
  })
  peg(.044);peg(.871)
  sign(sheet,0,-.526,0,.918,1.091,(g,w,v)=>{
   g.fillStyle='#e6d9b2';g.fillRect(0,0,w,v)
   g.fillStyle=sea;g.fillRect(0,0,w,62)
   for(let i=0;i<3;i++){
    g.fillStyle=[orange,gold,lake][i]
    g.beginPath();g.arc(i*33+25,29,11,0,TAU);g.fill()
   }
   g.fillStyle=cream;g.font='23px monospace';g.fillText('pier.local/tomorrow',145,36,w-156)
   g.fillStyle=rust;g.font='88px Pier, serif';g.fillText('TOMORROW',21,154,w-39)
   g.fillStyle=sea;g.font='39px Pier, serif';g.fillText('TIDE TABLE  /  06–18',23,202,w-46)
   for(let i=0;i<4;i++){
    g.fillStyle=[sea,surf,lake,cream][i]
    g.beginPath();g.moveTo(0,482)
    for(let x=0;x<=w;x++)g.lineTo(x,314+35*i+sin(x*.024+i)*38+41*cos(x*.013))
    g.lineTo(w,482);g.fill()
   }
   g.fillStyle=sea;g.font='34px monospace';g.fillText('08:59       08:58',27,548,w-57)
   g.fillRect(31,562,427,4)
   for(let j=0;j<13;j++)g.fillRect(32+36*j,575,13,5)
   for(let i=0;i<1600;i++){
    g.fillStyle=i%2?'#45262222':'#faffd03e'
    g.fillRect(rand()*w,rand()*v,rand()**3*56+1,rand()*3)
   }
   for(const k of both)for(let i=0;i<17;i++){
    g.fillStyle=cream;g.fillRect(w*.5+k*(w*.5-14),74+31*i,6,8)
   }
  },512,608)
  slash(sheet,rope,[.361,-1.07,.003],[.46,-1.07,.003],[.46,-.97,.003])
  slash(sheet,chalk,[.361,-1.07,.003],[.371,-.977,.031],[.46,-.97,.003])
  const pointer=G(sheet,-.207,-.51,.009)
  slash(pointer,black,[0,0,0],[0,-.121,0],[.099,-.081,0])
  L(pointer,[.042,-.082,0],[.074,-.138,0],.014,black)
  slash(pointer,chalk,[.012,-.024,.004],[.012,-.105,.004],[.075,-.078,.004])
  move(pointer,(t,d,s)=>{
   const free=!!fixed(s)||tried(s,t)>.1
   pointer.position.x=free?.276*sin(t*(gift(s,'tides')?1.8:.9)):-.207
   pointer.position.y=free?-.561+.084*cos(pointer.position.x*14):-.51
   pointer.rotation.z=free?.077*cos(t*2):0
   pointer.visible=free||cos(t*3)>-.7
  })
  const margin=G(sheet)
  mark(margin,0,-1,.003,.686,.059,'Do not refresh until dry.','#e6d9b2',coal,.036)
  move(margin,(t,d,s)=>margin.visible=!!fixed(s))
  const basket=G(R,-.69,0,.317,-.241)
  C(basket,0,.204,0,.303,.214,.389,oak,15)
  for(let i=0;i<6;i++)C(basket,0,.04+i*.07,0,.234+i*.017,.229+i*.017,.023,rope,15)
  for(let i=0;i<14;i++){
   const x=sin(i*TAU/14),z=cos(i*TAU/14)
   L(basket,[.217*x,.02,.217*z],[.305*x,.389,.305*z],.01,bronze)
   O(basket,.132*x,.403+rand()*.083,.122*z,.118,.073,.099,[blue,cream,surf,wet][i%4])
  }
  const towel=G(washer.userData.towelGrip34,-.036,-.01,.004,.042)
  move(towel,(t,dt,s)=>{
   towel.rotation.z=s.reduce?-.06:-.06+.138*Math.max(0,sin(t*.87-.19))**3
   towel.rotation.x=s.reduce?0:conditions(s)==='wind'?-.168+.227*sin(2.23*t):.065*sin(1.74*t)
  })
  fold(towel,[[-.52,.137,.076],[-.463,.16,.089],[-.183,.093,.049],[-.016,.035,.016]],[gold,orange,rope])
  // On alternate rounds the washed yellow towel is already on the line.
  // The next item in her hand has the same two red stripes as the tea rag.
  const apron=G(towel)
  fold(apron,[[-.523,.143,.079],[-.463,.166,.093],[-.183,.099,.053],[-.016,.041,.026]],[cream,rope,oak])
  for(const y of [-.43,-.391])B(apron,0,y,.094,.268,.013,.009,rust)
  const hung=G(a,-.649,height(-.649),.024)
  B(hung,0,-.275,0,.19,.552,.017,gold)
  for(const y of [-.427,-.463])B(hung,0,y,.01,.19,.017,.006,cream)
  B(hung,0,.009,0,.027,.112,.037,orange)
  move(apron,(t,dt,s)=>{apron.visible=(s.cityDay||1)%2===0})
  move(hung,(t,dt,s)=>{
   hung.visible=(s.cityDay||1)%2===0
   hung.rotation.x=s.reduce?0:(conditions(s)==='wind'?.339:.121)*sin(1.76*t)
  })
 }
 if(music){
  const musician=resident(-.137,-.248,.08,.194,[
   [[-.315,1.031,.107],[-.213,1.066,.365]],[[.322,.982,.087],[.283,.967,.338]]
  ])
  // Built from a radiator. The pipes have different lengths, patches, dents
  // and hand-cut flues. Two cooking pots are the drum skins.
  const organ=G(R,.757,0,-.098,-.167)
  suitcase(organ,0,.258,.057,.757,.484,.437,sea,.08)
  mark(organ,0,.18,.306,.189,.111,'B♭',gold,coal,-.12)
  for(let j=0;j<6;j++){
   const h=[1.766,1.606,2.127,1.94,1.325,1.519][j]
   const x=.114*j-.283,y=h-.413,r=.049-j*.001
   const pipe=G(organ,x,.415,-.06)
   C(pipe,0,y*.5,0,r,r,y,tin,12)
   C(pipe,0,y,0,r+.007,r+.009,.062,rope,12)
   C(pipe,0,y+.035,0,r-.004,r-.004,.008,black,12)
   C(pipe,0,.163+j*.072,0,r+.005,r+.004,.093,[rust,surf,gold][j%3],9)
   B(pipe,0,.194,0,.036,.06,r*2+.01,bronze)
   B(pipe,0,y-.079,r,.047,.066,.008,black)
   B(pipe,-r*.22,y-.053,r,.039,.013,.011,cream)
   B(pipe,-r*.47,y*.51,r*.903,.009,y*.82,.007,fog)
   const crook=G(pipe,0,y*.25,.044)
   path(crook,.009,orange,[0,0,0],[.014,.137,.027],[.014,.153,.009])
   disc(pipe,0,.042,.1,.031,.1,cream,8)
  }
  for(const h of [.719,1.208])B(organ,0,h,-.125,.718,.039,.067,oak)
  const horn=G(R,-.793,0,-.088,.318)
  C(horn,0,.196,0,.192,.175,.36,bronze)
  B(horn,0,.27,.16,.127,.066,.078,sea)
  path(horn,.056,rope,[0,.262,0],[0,.761,0],[-.085,.906,0],[-.117,1.281,-.037])
  O(horn,-.085,.906,0,.061,.061,.061,bronze)
  O(horn,0,.761,0,.061,.061,.061,bronze)
  const mouth=G(horn,-.117,1.281,-.037,-.485)
  mouth.rotation.x=.799
  C(mouth,0,.128,0,.126,.052,.256,orange)
  C(mouth,0,.34,0,.284,.126,.175,gold)
  C(mouth,0,.427,0,.295,.295,.025,rope,16)
  C(mouth,0,.444,0,.269,.269,.013,bronze,16)
  C(mouth,0,.455,0,.163,.163,.011,oak,16)
  C(mouth,0,.463,0,.083,.083,.007,wine,14)
  const stand=G(R,-.124,0,.239,.012)
  L(stand,[-.451,.532,0],[.452,.532,0],.027,black)
  L(stand,[-.348,.216,0],[.348,.216,0],.022,sea)
  const pedal=G(R,-.047,.046,.027)
  B(pedal,0,0,.146,.121,.036,.395,bronze)
  for(let j=0;j<4;j++)B(pedal,0,.021,.213+j*.031,.114,.012,.012,rope)
  L(pedal,[0,0,.318],[.17,.453,.316],.014,black)
  const strap=G(pedal)
  path(strap,.013,gold,[-.051,.01,.134],[-.071,.073,.13],[.032,.092,.13],[.071,.015,.128])
  move(strap,(t,d,s)=>strap.visible=!!fixed(s))
  move(pedal,(t,d,s)=>pedal.rotation.x=fixed(s)||tried(s,t)>.04?-.106+.11*sin(t*8):-.103+.017*sin(3*t))
  for(const k of both){
   const lower=G(stand,k*.213,.372,.092)
   C(lower,0,0,0,.123,.1,.115,k<0?oak:wet)
   C(lower,0,.059,0,.135,.135,.014,rope)
   C(lower,0,.067,0,.116,.116,.008,tin)
   path(lower,.009,black,[k*.108,.034,-.04],[k*.153,.04,-.04],[k*.153,.04,.04],[k*.108,.034,.04])
   L(stand,[k*.213,.302,.092],[k*.223,.209,0],.013,rope)
   move(lower,(t,d,s)=>lower.rotation.z=(k<0||fixed(s))?.079*cos(8*t+k):0)
   const pan=G(stand,k*.262,k<0?.696:.618,-.012)
   const c=k<0?surf:rust
   C(pan,0,0,0,.212,.174,.208,c,14)
   C(pan,0,.101,0,.227,.226,.026,cream,14)
   C(pan,0,.116,0,.21,.21,.015,tin,14)
   C(pan,0,.125,0,.193,.193,.014,fog,14)
   move(pan,(t,d,s)=>pan.position.y=(k<0?.696:.618)-.008*Math.max(0,sin(t*(gift(s,'radio')?10:7)+k*1.571))**5)
   for(const j of both){
    const x=.417*k
    L(stand,[x,.075,j*.156],[.309*k,.56,0],.019,rope)
    C(stand,x,.05,j*.156,.036,.036,.08,black)
    path(pan,.016,coal,[j*.19,.068,-.071],[j*.273,.068,-.064],[j*.273,.068,.064],[j*.19,.068,.071])
   }
   const mallet=G(musician,k<0?-.213:.283,k<0?1.066:.967,k<0?.365:.338)
   L(mallet,[-k*.036,.031,-.042],[0,-.183,.149],.011,rope)
   O(mallet,0,-.194,.15,.036,.034,.036,gold)
   move(mallet,(t,d,s)=>{
    const pulse=sin(t*(gift(s,'radio')?10:7)+k*1.571)
    const beat=fixed(s)||gift(s,'foundry')||tried(s,t)>.05?pulse:Math.min(-.243,pulse)
    mallet.rotation.x=-.281+.48*beat
   })
  }
  const tinCup=G(R,-.769,0,.433)
  C(tinCup,0,.102,0,.108,.078,.2,rust)
  C(tinCup,0,.189,0,.112,.113,.035,cream)
  C(tinCup,0,.208,0,.094,.094,.004,wine)
  for(let j=0;j<4;j++)C(tinCup,.042*cos(j*2),.213,.052*sin(j*2),.019,.019,.005,gold)
 }
 if(sleep){
  // A weather vane has become a paper shelter, the shade still has the
  // stripes torn from the quay's old retroreflective traffic barriers.
  const seat=G(R,-.254,0,-.18,-.029)
  for(const k of both){
   for(const j of both)L(seat,[k*.249,0,j*.183],[k*.249,.447,-j*.169],.025,rope)
   L(seat,[k*.249,.387,-.159],[k*.249,1.148,-.338],.022,rope)
   disc(seat,k*.249,.254,.034,.036,.019,bronze)
  }
  B(seat,0,.416,0,.59,.044,.447,oak)
  for(let i=0;i<6;i++)B(seat,0,.48+i*.111,-.175-i*.026,.518,.086,.021,oak)
  resident(-.254,-.164,.056,.406,[
   [[-.278,.547,.201],[-.04,.651,.372]],[[.271,.544,.203],[.12,.62,.369]]
  ])
  const news=G(R,-.24,.65,.229,.005)
  news.rotation.x=-.91;news.rotation.z=-.122
  B(news,0,0,-.021,.368,.26,.018,rope)
  const daily=G(news),sports=G(news)
  mark(daily,0,.061,0,.36,.096,'DAILY RAIN',cream,sea)
  mark(sports,0,.061,0,.36,.096,'RACING',cream,rust)
  move(daily,(t,dt,s)=>{daily.visible=(s.cityDay||1)%2===1})
  move(sports,(t,dt,s)=>{sports.visible=(s.cityDay||1)%2===0})
  move(news,(t,dt,s)=>{
   const puff=s.reduce||fixed(s)?0:Math.max(0,sin(t*.87))**3
   news.rotation.x=-.91+.3*puff+(conditions(s)==='wind'&&!s.reduce?.059*sin(5*t):0)
   news.rotation.z=-.122+((s.cityDay||1)%2?.025:.116)*puff
  })
  B(news,0,-.062,-.007,.362,.142,.011,cream)
  for(let i=0;i<6;i++)for(const k of both)B(news,.086*k,-.014-.018*i,.004,.142,.006,.006,tin)
  const sun=G(R,-.228,1.739,-.13,.09)
  L(R,[-.861,.039,-.284],[-.849,1.705,-.326],.027,bronze)
  C(R,-.862,.157,-.284,.138,.193,.307,sea)
  L(R,[-.849,1.705,-.326],[-.228,1.739,-.13],.023,bronze)
  sun.rotation.x=-.064;sun.rotation.z=-.108
  const seg=(i,q)=>[q*1.087*cos(i*TAU/12),-.319*q*q,q*.678*sin(i*TAU/12)]
  for(let i=0;i<12;i++){
   const fabric=[surf,orange,rust,bronze,sea,petrol][i%6]
   const a=seg(i,1),b=seg(i+1,1),c=seg(i,.61),d=seg(i+1,.61)
   slash(sun,i%2?orange:petrol,[0,0,0],c,d)
   slash(sun,fabric,c,d,b,a)
   path(sun,.011,coal,[0,0,0],c,a)
   const lower=v=>[v[0],v[1]-.074,v[2]]
   slash(sun,i%3?fabric:gold,a,b,lower(b),lower(a))
   if(i%3===1){
    const patch=(i,q)=>seg(i,q).map((v,j)=>j===1?v-.018:v)
    slash(sun,cream,patch(i+.13,.721),patch(i+.67,.751),patch(i+.86,.895),patch(i+.3,.86))
   }
  }
  C(sun,0,.039,0,.029,.052,.127,bronze)
  const chime=G(sun,...seg(5,1))
  move(chime,t=>chime.rotation.z=.157*cos(t*1.62))
  C(chime,0,-.142,0,.003,.003,.272,black)
  C(chime,0,-.278,0,.019,.039,.06,gold)
  B(chime,0,-.357,0,.056,.117,.011,cream)
  const table=G(R,.533,0,.022,-.22)
  C(table,0,.217,0,.246,.263,.412,petrol,14)
  for(let i=0;i<5;i++)C(table,0,.051+i*.083,0,.263,.264,.018,sea)
  C(table,0,.442,0,.318,.316,.044,oak,14)
  const dial=clock(table,0,.61,.053,.144)
  mark(dial,0,.051,.061,.114,.04,'FIVE',cream,sea,.05)
  const peel=G(R,.046,0,.23)
  loop(peel,0,.038,0,.056,.014,orange,10,.68)
  O(peel,.048,.039,.023,.032,.023,.024,orange)
  joint(peel,[-.043,.06,0],[-.084,.091,.017],.014,.004,gold)
  move(peel,(t,d,s)=>peel.visible=!!fixed(s))
  for(const k of both)O(dial,k*.091,.133,0,.064,.048,.055,rust)
  C(table,0,.781,-.018,.027,.039,.399,tin)
  C(table,0,.781,-.018,.032,.032,.074,fire)
  const fan=G(table,0,.961,-.019)
  disc(fan,0,0,0,.089,.096,wet)
  loop(fan,0,0,.063,.234,.014,sea,20)
  loop(fan,0,0,.137,.219,.011,tin,20)
  const motor=G(fan,0,0,.083)
  for(let i=0;i<3;i++){
   const g=G(motor);g.rotation.z=i*TAU/3
   O(g,.104,.047,0,.122,.061,.017,[orange,gold,rust][i]).rotation.z=.341
   slash(g,cream,[.092,.004,.017],[.177,.047,.017],[.194,.098,.017])
  }
  for(let i=0;i<8;i++)L(fan,[0,0,.17],[.217*cos(i*PI/4),.217*sin(i*PI/4),.134],.0048,fog)
  disc(fan,0,0,.163,.05,.036,orange)
  path(table,.009,black,[.114,.608,.048],[.215,.54,.104],[.172,.463,.109],[.058,.492,.215],[-.193,.462,.187],[-.1,.756,-.107],[.001,.958,-.084])
  const toggle=G(table,0,.782,.016)
  path(toggle,.012,cream,[0,0,0],[.078,.047,.04])
  O(toggle,.078,.047,.04,.024,.024,.024,gold)
  move(toggle,(t,d,s)=>toggle.rotation.z=fixed(s)?0:-1.134)
  move(motor,(t,d,s)=>motor.rotation.z=fixed(s)||tried(s,t)>.09?-t*(gift(s,'radio')?7.41:4.41):-.207)
 }
 if(id==='cat'){
  const post=G(R,-.873,0,-.209)
  C(post,0,.606,0,.091,.106,1.223,oak)
  C(post,0,1.219,0,.107,.111,.067,sea)
  for(let i=0;i<8;i++)C(post,0,.049+i*.137,0,.115,.114,.024,i%2?rope:bronze)
  for(let i=0;i<3;i++){
   const x=-.746+i*.162
   L(R,[x,.047,-.022],[x+.147,.812,-.361],.008,bronze)
   O(R,x,.211,-.07,.084,.192,.077,[rust,cream,petrol][i])
   C(R,x,.314,-.078,.046,.081,.043,orange)
  }
  const net=G(R,-.283,0,.026,.099)
  for(let i=0;i<4;i++)C(net,0,.058+i*.154,0,.366,.366,.027,i%2?sea:petrol,18)
  C(net,0,.53,0,.354,.35,.025,coal,18)
  for(let i=0;i<22;i++){
   const a=TAU*i/22
   for(const k of both)L(net,[.356*sin(a),.041,.356*cos(a)],[.356*sin(a+k*.74),.521,.356*cos(a+k*.74)],.0063,i%4?rope:oak,4)
  }
  for(let i=0;i<5;i++)B(net,0,.55,-.197+i*.097,.525+.16*sin(i*.785),.027,.087,oak)
  const cat=G(net,-.042,.602,0,-.004)
  O(cat,.012,.121,0,.203,.124,.101,cream)
  O(cat,-.078,.143,-.011,.136,.123,.106,orange)
  O(cat,.012,.108,.034,.074,.095,.075,black)
  for(const k of both){
   O(cat,-.122,.076,k*.071,.091,.111,.052,k<0?cream:coal)
   O(cat,-.065,-.007,k*.07,.071,.034,.049,cream)
  }
  joint(cat,[.122,.112,-.053],[.151,.005,-.062],.034,.027,orange)
  O(cat,.167,-.007,-.049,.058,.036,.036,cream)
  const chest=G(cat,.131,.203,.026,.514)
  C(chest,0,-.032,0,.077,.072,.077,cream)
  C(chest,0,-.038,0,.079,.079,.022,fire)
  disc(chest,.017,-.051,.077,.019,.019,gold)
  const face=G(chest,0,.057,.038)
  O(face,0,0,0,.101,.091,.079,cream)
  for(const k of both){
   const c=k<0?orange:coal
   O(face,.047*k,.035,-.014,.062,.069,.073,c)
   O(face,.054*k,.026,.024,.041,.047,.045,c)
   slash(face,c,[k*.026,.069,.032],[k*.083,.155,-.003],[k*.088,.022,.04])
   slash(face,c,[k*.027,.069,.032],[k*.083,.155,-.003],[k*.046,.057,-.052])
   slash(face,blush,[k*.05,.072,.051],[k*.081,.139,.007],[k*.083,.052,.052])
   slash(face,c,[k*.088,.022,.04],[k*.083,.147,-.003],[k*.064,.021,-.052])
   const eye=G(face,.042*k,.011,.071,k*.32)
   O(eye,0,0,0,.022,.013,.006,black)
   O(eye,0,-.001,.002,.017,.011,.005,gold)
   O(eye,.004,0,.006,.006,.011,.004,black)
   O(eye,.008,.004,.009,.003,.003,.002,chalk)
   O(face,k*.021,-.029,.068,.026,.019,.016,chalk)
   for(let i=0;i<3;i++)L(face,[k*.028,-.024-i*.004,.077],[k*.127,-.004-.023*i,.087],.0014,cream,4)
  }
  slash(face,blush,[-.012,-.018,.088],[.011,-.018,.088],[0,-.033,.089])
  move(face,t=>{
   // One long look up from the lure, then eyes down before the next swipe.
   const look=(.5+.5*cos(t*1.21+1.44))**3
   face.rotation.z=-.107+.096*sin(1.87*t)
   face.rotation.x=.108+.13*sin(t*2.05)-.716*look
   face.rotation.y=-.411*look
  })
  const tail=G(cat,-.148,.137,-.028)
  const pts=[[0,0,0],[-.068,.08,0],[-.102,.17,-.011],[-.137,.265,-.004],[-.209,.292,.022],[-.246,.249,.044]]
  for(let i=1;i<pts.length;i++){
   const c=i===5?cream:i%2?orange:coal
   L(tail,pts[i-1],pts[i],.023,c,8)
   O(tail,...pts[i],.023,.023,.023,c)
  }
  move(tail,t=>tail.rotation.z=.244+.31*cos(t*1.47))
  const paw=G(cat,.138,.161,.074)
  joint(paw,[0,0,0],[.115,-.084,.067],.041,.03,cream)
  joint(paw,[.109,-.079,.064],[.195,-.074,.064],.034,.026,orange)
  O(paw,.193,-.067,.067,.049,.034,.031,cream)
  for(let i=0;i<3;i++)O(paw,.207,-.065,.051+i*.016,.038,.021,.016,cream)
  move(paw,(t,d,s)=>paw.rotation.z=.12-.55*tried(s,t)-.511*Math.max(0,sin(t*1.87))**5)
  const crab=G(R,.441,.268,.142,-.293)
  const box=G(crab)
  O(box,0,0,0,.233,.146,.157,rust)
  B(box,0,.017,.084,.342,.181,.126,orange)
  B(box,0,.026,.15,.312,.127,.024,coal)
  B(box,-.041,.026,.163,.182,.093,.01,cream)
  for(let i=0;i<13;i++)B(box,-.119+i*.013,.039,.17,.004,i%3?.021:.042,.005,petrol)
  const needle=G(box,-.038,-.019,.172)
  L(needle,[0,0,0],[.032,.079,0],.004,rust)
  move(needle,(t,d,s)=>needle.rotation.z=fixed(s)||tried(s,t)>.05?1.011*cos(t*1.34):.71)
  for(const k of both){
   for(let j=0;j<3;j++){
    const x=k*(.271+j*.033),z=-.089+j*.092
    path(crab,.014,fire,[k*.121,-.012,z],[x,.002,z],[x+.087*k,-.256,z+.042])
    O(crab,x,.002,z,.027,.027,.024,orange)
   }
   L(crab,[k*.108,.104,0],[k*.107,.197,.078],.013,bronze)
   disc(crab,k*.107,.197,.089,.046,.069,black)
   disc(crab,k*.107,.197,.125,.03,.012,gold)
   disc(crab,k*.107,.197,.133,.01,.008,coal)
   path(crab,.024,rust,[k*.133,-.029,.102],[k*.251,.028,.173],[k*.27,.114,.167])
   const claw=G(crab,k*.27,.114,.167)
   O(claw,0,0,0,.069,.078,.038,fire)
   joint(claw,[-.038,.034,.007],[-.022,.126,.011],.032,.009,orange)
   joint(claw,[.039,.034,.007],[.023,.121,.011],.032,.009,orange)
   move(claw,(t,d,s)=>claw.rotation.z=(fixed(s)||gift(s,'radio'))?.29*k*sin(t*4):k*.231)
   disc(box,.098,k*.029+.026,.169,.026,.029,k<0?gold:rope,10)
  }
  L(crab,[.154,.037,-.062],[.341,.684,-.024],.007,tin)
  O(crab,.341,.684,-.024,.014,.014,.014,fire)
  const lead=G(crab)
  path(lead,.009,gold,[.114,.036,.159],[.208,.064,.157],[.237,.119,.096],[.151,.125,-.035])
  move(lead,(t,d,s)=>lead.visible=!!fixed(s))
  path(crab,.009,black,[-.131,.104,-.051],[-.191,.238,-.042],[-.258,.331,-.026],[-.381,.316,.016])
  const lure=G(crab,-.381,.316,.016)
  L(lure,[0,0,0],[0,.073,0],.004,bronze)
  O(lure,0,.093,0,.021,.04,.024,orange)
  for(let i=0;i<3;i++)joint(lure,[0,.114,0],[.036*(i-1),.187,.024],.016,.001,i?gold:cream)
  move(lure,t=>lure.rotation.z=.394*sin(1.87*t))
 }
}
