// East quay. One plan, in metres, for masonry, walking and lines of sight.
// +x runs out to the harbour, -z points back up Fish Street.
const eastPlaces=[
 ['market','Night market',12.42,-1.64,Math.PI/2,1.2,2.48],
 ['gate','Salvage drum',8.05,3.34,-Math.PI/2,1.34,1.26],
 ['skip','Skipping stones',15.45,5.16,-Math.PI/2,.69,1.57],
 ['boarding','Boat tickets',23.33,.68,-1.14,1.27,1.65]
]
// The loading passage behind the cannery is screened on both sides. One
// can still walk back to the street without going through the trading area.
const eastBuildings=[
 [5.78,-6.6,5.97,2.5,10.34,'icehouse'],
 [5.78,-8.82,8.14,-6.6,9.5,'store'],
 [8.14,-7.53,11.92,-6.6,9.5,'store'],
 [11.92,-8.82,13.45,-6.6,9.5,'store'],
 [5.78,-10.92,14.56,-10.69,4.41,'shed'],
 [9.36,-10.69,10.68,-8.7,4.41,'rack'],
 [8.25,-4,11.7,.73,11.9,'shop'],
 [8.25,2.66,12.95,6.82,11.9,'shop'],
 [11.7,-3.9,13.08,.62,0,'counter'],
 [12.95,2.95,13.65,4.04,1.03,'stall']
]
const eastFolds=[[8.25,.73,8.37,2.66],[12.83,.73,12.95,2.66]]
const eastStacks=eastFolds.flatMap(([a,b,c,d])=>[[a-.06,b,c+.06,b+.266],[a-.06,d-.266,c+.06,d]])
const eastRails=[
 [5.72,6.77,8.25,6.91],[12.95,6.77,15.66,6.91],
 [14.56,-10.92,15.66,-10.78],[15.52,-10.92,15.66,.59],
 [15.52,3.01,15.66,6.91],[15.52,.45,24.1,.59],[15.52,3.01,24.1,3.15],
 [23.96,.45,24.1,.9],[23.96,2.7,24.1,3.15]
]
const eastChain=[23.96,.9,24.1,2.7]
const eastParts=[
 [18.38,.585,21.02,1.38],          // boat shed chart bench
 [7.89,2.74,8.25,3.94],          // the windlass
 [13.47,5.99,15.52,6.77],        // sitting steps
 [15.16,4.84,15.52,5.42],        // tray of pebbles
 [23.16,.51,23.5,.85]             // brass ticket punch
]
const eastSolid=[...eastBuildings,...eastRails,...eastParts]
function eastFree(x,z,gate,ferryHome=false){
 if(x>24.1||z< -10.92||z>6.91||x>15.66&&(z<.45||z>3.15))return false
 function hits(a){
  const dx=Math.max(a[0]-x,0,x-a[2]),dz=Math.max(a[1]-z,0,z-a[3])
  return dx*dx+dz*dz<.26*.26
 }
 for(const rect of eastSolid)if(hits(rect))return false
 if(gate&&eastStacks.some(hits))return false
 return !(!gate&&(hits(eastFolds[0])||hits(eastFolds[1]))||!ferryHome&&hits(eastChain))
}
function eastSight(x,z,X,Z,gate){
 if(x<5.71&&X<5.71)return true
 const u=X-x||1e-10,v=Z-z||1e-10
 function hides([a,b,c,d]){
  const x0=(a-x)/u,x1=(c-x)/u,z0=(b-z)/v,z1=(d-z)/v
  return Math.max(0,Math.min(x0,x1),Math.min(z0,z1))<Math.min(1,Math.max(x0,x1),Math.max(z0,z1))
 }
 // The counter and ice tray are foreground objects with their own contact points.
 for(const r of eastBuildings)if(r[4]>1.15&&hides(r))return false
 return gate?!eastStacks.some(hides):!hides(eastFolds[0])&&!hides(eastFolds[1])
}
function paintEast(H,gl){
 const {root,group:G,box:B,cyl:C,rod:R,face:F,sign:S,ball:E,torus:O,move:M}=H
 const pi=Math.PI,L=pi/2,T=THREE,sin=Math.sin
 let n=710;const r=()=>((n=n*48271%2147483647)/2147483647),pick=a=>a[Math.floor(r()*a.length)]
 const dark='#142734',brass='#c28b51',teal='#236467',lime='#efaf5f',lit='#d9e8d6',slate='#2e4c58',wood='#84543b',honey='#f6ce7c',rust='#ba4932',chalk='#d7d6b8',blue='#378d8f'
 const box=(...v)=>B(root,...v)
 const each=(n,fn)=>{for(let j=0;j<n;j++)fn(j)}
 function stamp(g,w,h,n){
  each(n,()=>{g.fillStyle=pick(['#ffce781b','#18203024','#70807a31','#ffefc514']);g.fillRect(r()*w,r()*h,1+r()*w*.024,1+r()*2)})
 }
 // A single radial painted pool is reused on the street and around the bulbs.
 let halo=null
 if(gl){
  const a=document.createElement('canvas');a.width=a.height=96
  const q=a.getContext('2d'),m=q.createRadialGradient(48,48,0,48,48,48)
  m.addColorStop(0,'#f2ddb198');m.addColorStop(.25,'#d7c7a130');m.addColorStop(1,'#e8d8bc00');q.fillStyle=m;q.fillRect(0,0,96,96)
  halo=new T.CanvasTexture(a);halo.colorSpace=T.SRGBColorSpace
 }
 const plane=new T.PlaneGeometry()
 function glow(p,x,y,z,w,h=w,floor=false,level=.65){
  if(!gl)return
  const a={map:halo,transparent:true,opacity:level,blending:T.AdditiveBlending,depthWrite:false}
  const m=floor?new T.Mesh(plane,new T.MeshBasicMaterial(a)):new T.Sprite(new T.SpriteMaterial(a))
  if(floor)m.rotation.x=-L
  m.position.set(x,y,z);m.scale.set(w,h,1);p.add(m)
  return m
 }
 function light(p,x,y,z,k=1){
  C(p,x,y+.16*k,z,.076*k,.217*k,.126*k,dark,8)
  E(p,x,y,z,.069*k,.102*k,.069*k,lit,7);glow(p,x,y-.023,z,k*2)
 }
 function note(p,x,y,z,w,h,text,fg,bg,sub='',angle=0){
  // A separate enamel panel keeps its lettering and screws crisp when
  // seen immediately alongside a turning winch. The back touches the wall.
  const plate=G(p,x,y,z,angle)
  B(plate,0,0,-.043,w+.021,h+.022,.08,'#21303a')
  B(plate,0,h*.5+.005,-.03,w+.033,.013,.072,'#72888a')
  const m=S(plate,0,0,0,w,h,(g,W,V)=>{
   if(typeof saltShop22==='function')return saltShop22(g,W,V,text,fg,bg,sub)
   g.fillStyle=bg;g.fillRect(0,0,W,V);g.strokeStyle=fg;g.lineWidth=2;g.strokeRect(6,6,W-12,V-12)
   g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle'
   g.font=(V*(sub?.53:.65))+'px Pier,ShoreSerif,"Noto Serif CJK TC","Noto Serif CJK SC",serif'
   g.fillText(text,W*.5,V*(sub?.396:.53),W*.93)
   if(sub){g.font='700 '+V*.157+'px WharfMono,monospace';g.fillText(sub,W*.5,V*.804,W*.85)}
   stamp(g,W,V,W*V*.042)
  },Math.min(1344,Math.ceil(w*386)),Math.ceil(h*386))
  return m
 }
 function wire(p,a,b,sag,num=9){
  let prev=a
  each(num,i=>{let u=(i+1)/num,next=a.map((v,k)=>v+(b[k]-v)*u-(k===1?4*u*(1-u)*sag:0))
   R(p,prev,next,.012,dark,4);prev=next})
 }
 for(const [a,b,c,d,h,k] of eastBuildings){
  if(k==='counter'||k==='stall')continue
  box((a+c)/2,h*.5,(b+d)/2,c-a,h,d-b,k==='rack'?wood:'#213744')
 }
 // Quay foundation and level walking surface. Finish the threshold flush.
 box(10.70,-.85,-2,9.84,1.69,17.84,'#34404b')
 box(19.85,-.159,1.80,8.5,.304,2.7,'#473435')
 const paving=S(root,10.70,0,-2,9.84,17.84,(g,W,V)=>{
  g.fillStyle='#182735';g.fillRect(0,0,W,V)
  for(let j=0;j<58;j++)for(let i=-1;i<17;i++){
   let x=(i+(j%2)/2)*W/16,y=j*V/58,w=W/16-1,h=V/58-1
   g.fillStyle=pick(['#474951','#3f4950','#56545a','#445054','#425058','#494e53'])
   g.beginPath();g.roundRect(x,y,w,h,1+r()*2);g.fill()
   g.fillStyle='#e6b78944';g.fillRect(x+4,y+1,w-9,1)
   g.fillStyle='#1b1c3c42';g.fillRect(x+2,y+h-2,w-5,1.8)
  }
  // Stained seams under eaves. Softer on the open quay.
  for(const [x,z,X,Z,h] of eastBuildings)if(h>1.1){
   g.shadowColor='#06152add';g.shadowBlur=45;g.fillStyle='#142236'
   g.fillRect((x-5.78)*W/9.84,(z+10.92)*V/17.84,(X-x)*W/9.84,(Z-z)*V/17.84)
  }
  g.shadowBlur=0
  each(3100,()=>{g.fillStyle=r()>.3?'#f2c49b10':'#071b2d19';g.fillRect(r()*W,r()*V,5+r()*32,2+r()*9)})
  stamp(g,W,V,45000)
 },768,1408)
 paving.rotation.x=-L
 function planking(x,z,w,d,N){
  S(root,x,.006,z,w,d,(g,W,V)=>{
   for(let j=0;j<N;j++){
    let a=j*W/N,b=W/N
    g.fillStyle=pick(['#7a5845','#76564b','#81583f','#856550','#795d53']);g.fillRect(a,0,b+1,V)
    each(120,()=>{g.fillStyle=r()<.44?'#2b1e2b36':'#f8d0972e';g.fillRect(a+r()*b,r()*V,1+r()*2,r()*68)})
    g.fillStyle='#2b2334';g.fillRect(a,0,1.8,V);g.fillStyle='#f4c591';g.fillRect(a+2,0,.8,V)
    for(const b of [.084,.91]){
     g.fillStyle='#392738';g.beginPath();g.arc(a+10,b*V,3,0,7);g.fill()
     g.fillStyle='#bf9f6a';g.fillRect(a+9,b*V-1,2,2)
    }
   }
  },N*24,272).rotation.x=-L
 }
 planking(19.85,1.8,8.5,2.7,34);planking(10.6,1.695,4.7,1.93,20)
 // Canvas prints use local metres along each wall, then project balconies,
 // drainpipes and the shades of the closed shops into the street.
 function face(x,z,w,h,dir,kind,base=0,offset=0){
  const ca=Math.round(Math.cos(dir)),sa=Math.round(Math.sin(dir))
  function block(u,y,v,a,b,d,k){
   let t=u-w/2
   box(x+t*ca+v*sa,y+base,z-t*sa+v*ca,ca?a:d,b,ca?d:a,k)
  }
  const canvas=document.createElement('canvas'),s=Math.min(113,840/w,780/h)
  canvas.width=Math.round(w*s);canvas.height=Math.round(h*s)
  const g=canvas.getContext('2d');g.scale(canvas.width/w,canvas.height/h)
  const B=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(x,h-y-b,a,b)}
  const L=(x,y,X,Y,c,l=.014)=>{g.beginPath();g.moveTo(x,h-y);g.lineTo(X,h-Y);g.strokeStyle=c;g.lineWidth=l;g.stroke()}
  function word(t,u,y,k,c,max=w-.15){
   g.textAlign='center';g.textBaseline='middle';g.fillStyle=c
   g.font='900 '+k+'px ShoreSerif,"Noto Serif CJK TC","Noto Serif CJK SC","PMingLiU",serif'
   g.fillText(t,u,h-y,max)
  }
  function sign(t,u,y,k,a,bg,fg,sub){
   if(typeof saltShop22==='function'){
    B(u-a/2-.016,y-k*.53-.081,a+.079,k+.11,'#07152381')
    note(root,x+ca*(u-w/2)+sa*.079,base+y,z-sa*(u-w/2)+ca*.079,a,k,t,fg,bg,sub,dir)
    return
   }
   B(u-a/2-.026,y-k*.54-.13,a+.09,k+.22,'#111925cc')
   B(u-a/2,y-k*.5,a,k,bg)
   B(u-a/2+.03,y-k*.5+.03,a-.06,k-.06,fg)
   B(u-a/2+.046,y-k*.5+.046,a-.092,k-.092,bg)
   word(t,u,y+(sub?k*.1:0),k*(sub?.52:.68),fg,a-.19)
   if(sub)word(sub,u,y-.29*k,k*.156,fg,a-.2)
  }
  const store=['ice','night','repair','grocer'].includes(kind)
  B(0,0,w,h,pick(['#49565d','#475962','#4b5059','#545865','#65575a']))
  for(let i=0;i<w*h*44;i++) B(r()*w,r()*h,r()*.32,r()*.64,pick(['#00182e13','#85463a14','#ebbb9b0e','#392a360c']))
  for(let i=0;i<w*8;i++)B(r()*w,0,.004+r()*.037,h,'#14273419')
  if(!base){
   B(0,0,w,1.16,kind==='ice'?'#376671':kind==='cans'?'#28515a':'#243f48')
   for(let i=0;i<w;i+=.16)for(let j=0;j<1.16;j+=.167)B(i,j,.15,.153,pick(['#4060697c','#e1bb8a24','#16233540']))
   B(0,0,w,.17,'#142739');B(0,1.16,w,.04,'#9f8063')
  }
  function windowAt(a,y,W,H,lit,metal=false){
   let shade=lit?pick(['#ef9b58','#fdc375','#d6834f','#cba474']):pick(['#102135','#182c42','#1b3143'])
   B(a-.085,y-.11,W+.17,H+.19,'#163042');B(a,y,W,H,shade)
   for(let i=0;i<5;i++){
    let u=a+i*W/5
    B(u,y,W/5-.02,H,r()<.5?'#2f2b392f':'#fac79015')
    B(u,y,.024,H,'#173345')
    B(u,y,.011,H,'#988769')
   }
   for(let i=1;i<=3;i++)B(a,y+H*i/4,W,.027,'#192c39')
   if(!metal)for(let i=0;i<7;i++){
    let u=a+.1+r()*(W-.28)
    B(u,y,.06+r()*.12,.12+r()*.32,pick(['#162f3d','#39343b','#483b32']))
   }
   if(lit){
    g.shadowColor='#edcca5';g.shadowBlur=11;B(a+.16,y+H-.13,W*.72,.026,'#fff9c1');g.shadowBlur=0
   }
   B(a-.08,y-.093,W+.16,.084,'#957f74')
  }
  for(let y=base?.45:3.83;y<h-.85;y+=2.93){
   const N=Math.max(1,Math.floor(w/2.1)),bay=w/N
   B(0,y-.6,w,.11,'#172c3a');block(w*.5,y-.45,.085,w,.095,.2,'#506069')
   for(let i=0;i<N;i++){
    let a=i*bay+.25,W=bay-.54
    windowAt(a,y,W,Math.min(1.53,h-y-.25),r()<.176)
    if(r()<.6){
     block(a+.39,y-.22,.22,.75,.4,.39,'#a19c84')
     for(let j=0;j<5;j++)block(a+.28,y-.33+j*.055,.418,.44,.026,.012,'#273c4a')
     block(a+.65,y-.23,.42,.14,.21,.014,'#6a756c')
    }
    if(r()<.24&&W>1){
     block(a+W*.5,y+.41,.445,W,.018,.028,dark)
     for(let u of [a+.021,a+W-.021])block(u,y+.41,.222,.027,.037,.463,slate)
     for(let j=0;j<3;j++){
      const H=.37+r()*.48,u=a+.24+j*(W-.2)/3
      block(u,y+.417-H*.5,.44,.27,H,.04,pick(['#d39762','#b5bca4','#508787','#a95b49']))
      block(u,y+.419,.455,.044,.084,.041,wood)
     }
    }
   }
  }
  if(!base){
   for(let j of [.09,w-.13]){
    block(j,h/2,.038,.066,h,.081,'#273849')
    block(j+.009,h/2,.081,.012,h,.008,'#8b806e')
    for(let k=.42;k<h;k+=1.29)block(j,k,.059,.11,.052,.095,brass)
   }
   if(store){
    const N=Math.max(1,Math.round(w/2.32)),bay=w/N
    for(let i=0;i<N;i++){
     let a=i*bay,W=bay-.3
     block(a+.115,1.42,.07,.132,2.84,.12,teal)
     if(i%2===0&&kind!=='repair'){
      windowAt(a+.23,.76,W-.15,1.5,true)
      for(let j=0;j<10;j++){
       let px=a+.26+j*(W-.26)/10,k=.16+r()*.38
       B(px,.75,.12,k,pick(['#a74137','#1a4250','#753f38','#d4c187']));B(px,.84,.12,.08,'#f3d69d')
      }
      block(a+bay*.5,.71,.1,W,.1,.23,brass)
      if(kind==='night'){
       g.shadowColor='#ff8963';g.shadowBlur=18;word('PLAY',a+bay*.5,1.69,.32,'#ffe5b2',W-.25);g.shadowBlur=0
      }
     }else{
      B(a+.19,.14,W-.07,2.25,'#223640')
      for(let j=0;j<24;j++){let yy=.17+j*.091
       B(a+.2,yy,W-.09,.076,kind==='ice'?'#587078':'#39545b')
       B(a+.2,yy,W-.09,.012,'#778783')
      }
      if(!i)sign('CLOSED',a+bay*.51,1.42,.28,.89,'#e8ca95','#903e31')
     }
    }
    const signs={ice:['HOP KEE ICE'],night:['PLAY 24'],repair:['SHUN FUNG'],grocer:['HOI']}
    const [title,sub]=signs[kind]
    let warm=kind==='ice'||kind==='grocer'
    sign(title,w*.5,2.78,.78,w-.36,warm?'#ffdda2':'#265653',warm?'#95452f':'#f6d998',sub)
    block(w*.5,3.25,.21,w,.12,.52,'#152739')
    block(w*.5,3.15,.34,w*.83,.046,.045,'#ffe89e')
    let cnt=Math.round(w/.34)
    for(let j=0;j<cnt;j++)block((j+.5)*w/cnt,3.14,.49,w/cnt,.22,.04,j%2?'#cdc3a0':warm?'#a44836':'#29746e')
   }else if(kind==='cans'){
    B(0,.15,w,2.95,'#253d4520')
    for(let i=0;i<w;i+=.38)L(i,.18,i,3.28,'#1b293e32',.02)
    sign('HOI LEE',2.7,2.49,.87,5.01,'#214650','#f4b46b')
    windowAt(4,1.23,3.15,1.72,true,true)
    // A set of hooked loops once held a weighing net.
    for(let i=0;i<4;i++)block(2.35+.26*i,1.41,.05,.035,.093,.068,'#a7855a')
    sign('QUAY →',1.23,1.44,.57,1.83,'#f2e2bb','#265456')
    B(6.21,.17,1.6,.21,'#233039')
    for(let i=0;i<15;i++)B(6.27+i*.1,.17,.024,.2,'#66727a')
    block(2.8,3.22,.22,5.5,.12,.46,dark);block(1.2,3.148,.35,1.58,.054,.046,'#fff1bf')
   }else{
    const N=Math.floor(w/2.6)
    for(let j=0;j<N;j++)windowAt(j*w/N+.36,1.55,w/N-.75,1.12,j%2===1,true)
    if(w>4){
     for(let j=0;j<2;j++){
      let a=.45+j*.43,y=.54+r()*.21
      B(a,y,.39,.55,pick(['#c08850','#cfbc8d','#999883']))
      word(['KEYS','MEND'][j],a+.195,y+.41,.118,'#6d3933')
      for(let m=0;m<6;m++)B(a+.04,y+.06+m*.044,.2+r()*.1,.011,'#57403c')
     }
    }
   }
   if(kind==='long'&&dir<0&&z>3){
    sign('SHUN FUNG',2.07,2.47,.66,3.23,'#973d32','#ffe3ad')
    // The spare fenders share one weathered cleat. The eye of each
    // fender is threaded onto an actual hook, with a doubled lashing.
    block(3.067,1.49,.054,1.68,.082,.113,wood)
    block(3.067,1.518,.115,1.68,.014,.012,'#bc9465')
    for(let i=0;i<3;i++){
     const u=2.637+i*.43
     const f=G(root,x+sa*.219,1.02,z-(u-w*.5)*sa,dir)
     const rubber=['#ac583b','#a5afa2','#28757a'][i]
     B(f,0,.469,-.095,.094,.122,.045,brass)
     R(f,[0,.447,-.105],[0,.408,.035],.016,brass)
     R(f,[0,.407,.035],[0,.468,.053],.016,brass)
     E(f,0,.47,.053,.019,.02,.018,brass,8)
     O(f,0,.347,0,.086,.013,chalk,20)
     C(f,0,.263,0,.023,.032,.045,brass,12)
     const body=G(f,0,.264,0)
     body.rotation.z=[.034,-.071,.008][i]
     C(body,0,-.264,0,.104,.104,.433,rubber,20)
     for(const k of [-1,1]){
      const v=-.264+.21*k
      E(body,0,v,0,.105,.061,.105,dark,14)
      for(let n=0;n<3;n++)C(body,0,v-(.01+.017*n)*k,0,.107,.107,.011,n===2?chalk:dark,20)
     }
     // Long seams, raised plugs and hand-painted bands.
     for(let n=0;n<8;n++){
      const a=n*pi/4
      R(body,[.103*Math.sin(a),-.411,.103*Math.cos(a)],[.103*Math.sin(a),-.114,.103*Math.cos(a)],.0035,i===1?'#8e9b9b':rubber,5)
     }
     for(let n=0;n<=i;n++)C(body,0,-.214-n*.024,0,.108,.108,.014,i===1?'#40535b':'#e4d6b4',20)
     E(body,0,-.13,.106,.013,.013,.009,brass,8)
    }
    block(2.07,2.96,.16,3.45,.08,.36,dark)
    block(2.07,2.91,.27,1.98,.045,.04,'#ffcc93')
   }
   B(0,3.38,w,.07,'#213342')
  }
  for(let i=0;i<w*h*165;i++)B(w*r(),h*r(),r()*.045,r()*.063,pick(['#edc27b21','#03162c28','#fff0da25']))
  let shade=g.createLinearGradient(0,h,0,0)
  shade.addColorStop(0,'#0c16346b');shade.addColorStop(.21,'#16203908');shade.addColorStop(1,'#14253f6d')
  g.fillStyle=shade;g.fillRect(0,0,w,h)
  const q=S(root,x+sa*.012,base+h/2,z+ca*.012,w,h,(g,W,V)=>g.drawImage(canvas,0,0,W,V),canvas.width,canvas.height)
  q.rotation.y=dir
 }
 face(9.615,-6.6,7.67,9.5,0,'cans')
 face(13.45,-7.71,2.22,9.5,L,'side')
 face(5.78,-7.71,2.22,9.5,-L,'side')
 face(5.97,-2.05,9.1,10.34,L,'side')
 face(5.78,-2.05,9.1,10.34,-L,'ice')
 face(10.17,-10.69,8.78,4.41,0,'side')
 face(6.96,-8.82,2.36,9.5,pi,'side')
 face(12.685,-8.82,1.53,9.5,pi,'side')
 face(10.03,-7.53,3.78,9.5,pi,'side')
 face(8.25,-1.635,4.73,11.9,-L,'long')
 face(8.25,4.74,4.16,11.9,-L,'long')
 face(9.975,-4,3.45,11.9,pi,'repair')
 face(11.7,-1.635,4.73,11.9,L,'side')
 face(12.95,4.74,4.16,11.9,L,'grocer')
 // Spanning storeys leave the workshop tunnel clear at eye level.
 box(10.6,7.275,1.695,4.7,9.25,1.93,slate)
 box(12.32,7.43,-1.635,1.24,8.94,4.73,teal)
 face(12.94,-1.635,4.73,8.94,L,'upper',2.96)
 face(8.25,1.695,1.93,9.25,-L,'upper',2.65)
 face(12.95,1.695,1.93,9.25,L,'upper',2.65)
 face(9.975,.73,3.45,2.65,0,'passage')
 face(10.6,2.66,4.7,2.65,pi,'passage')
 // The uphill warehouse wall is the view from the waiting bench. Pressed
 // ribs, opaque transoms and the old tide mark wrap onto its short returns.
 const shed=G(root,10.17,0,-10.92,pi)
 S(shed,0,2.205,.016,8.78,4.41,(g,W,V)=>{
  const {rect,r,line,grain}=saltStudio22(g,379)
  rect(0,0,W,V,'#374b55')
  for(let j=0;j<68;j++){
   const x=j*W/68
   rect(x,0,W/68-1,V,j%7===0?'#16394a36':'#77948b21')
   rect(x,0,1.3,V,'#81949365')
   rect(x+1,V*.67+r()*33,W/68-1,202,'#17364a69')
   rect(x+4,0,1+r()*3,r()*V,'#06172826')
  }
  for(let j=0;j<120;j++)rect(W*r(),V*.62+r()*17,4+r()*58,1+r()*4,j%2?'#878f7840':'#224a4f70')
  for(let j=0;j<3;j++){
   const x=(j+.5)*W/3
   rect(x-137,82,274,103,'#1c303a')
   for(let k=0;k<5;k++){
    const u=x-130+k*53
    rect(u,89,46,85,(j+k)%6===2?'#6c756c':'#233b49')
    line(u,173,u+45,173,'#111e31',4)
    line(u,103,u+45,123,'#d4e6d811',22)
   }
  }
  grain(W,V,17000,14)
 },1024,512)
 for(let j=0;j<4;j++){
  const x=(j-1.5)*2.884
  B(shed,x,2.206,.047,.097,4.413,.13,slate)
  B(shed,x,2.23,.118,.017,4.183,.014,'#677675')
  for(let y of [.3,2.46,4.24])B(shed,x,y,.102,.168,.068,.051,'#7a7770')
 }
 B(shed,0,2.794,.084,8.788,.113,.183,wood)
 B(shed,0,4.396,.022,8.96,.091,.42,teal)
 B(shed,0,.133,.058,8.79,.266,.129,'#27373f')
 // Give the back of the cannery visible end walls and tie bars as well.
 face(10.6,6.82,4.7,11.9,0,'side')
 face(12.32,-4,1.24,8.94,pi,'upper',2.96)
 for(let d of [-1,1])box(10.17+4.39*d,2.205,-10.805,.038,4.41,.232,'#697772')
 // Reed-green waterline and timber mooring faces around the quay. Keep
 // the ferry throat and the covered passage free of posts and ropes.
 function quay(p,width,posts){
  B(p,0,-.115,0,width,.22,.093,slate)
  B(p,0,-1.154,0,width,.49,.085,'#193a41')
  for(let j=0;j<posts;j++){
   const u=width*((j+.5)/posts-.5)
   B(p,u,-.843,.053,.143,1.566,.151,wood)
   for(const y of [-.349,-.972])B(p,u,y,.069,.167,.086,.17,slate)
   if(j%3===1){
    O(p,u,-.653,.201,.308,.074,dark,18)
    R(p,[u-.131,-.371,.216],[u,-.122,.091],.019,brass)
    R(p,[u+.131,-.371,.216],[u,-.122,.091],.019,brass)
   }
  }
 }
 quay(G(root,15.621,0,-5.286,L),11.262,8)
 quay(G(root,15.621,0,5.038,L),3.732,3)
 quay(G(root,10.802,0,6.924),9.626,7)
 // The wall in front of the roll-up shutters turns into a lateral sign.
 // A pipe bracket below the fascia carries the small direction finger.
 note(root,8.174,1.861,5.728,1.268,.285,'← QUAY',dark,lit,'',-L)
 note(root,5.75,2.44,1.61,1.49,.63,'FISH ST',chalk,teal,'',-L)
 note(root,8.16,2.21,-8.18,1.12,.5,'北 巷',chalk,slate,'',L)
 for(const [a,b,c,d] of eastRails){
  let u=(a+c)/2,v=(b+d)/2,along=c-a>d-b,l=along?c-a:d-b,n=Math.ceil(l/1.36)
  each(n+1,i=>{
   let x=along?a+.05+(c-a-.1)*i/n:u,z=along?v:b+.05+(d-b-.1)*i/n
   C(root,x,.50,z,.041,.052,1.00,teal,6)
   C(root,x,1.023,z,.071,.071,.081,brass,6)
   C(root,x,.064,z,.091,.078,.13,slate,6)
  })
  for(const y of [.25,.58,.98])box(u,y,v,along?l:.062,y>.9?.074:.035,along?.062:l,y>.9?'#317173':teal)
 }

 // The same two shop openings govern sight, sound and the folded geometry.
 for(const [a,b,c,d] of eastFolds){
  const x=(a+c)/2,z=(b+d)/2,w=d-b,west=x<10
  box(x,2.615,z,.33,.096,2.06,brass)
  // Narrow hinged leaves actually fold in pairs under the track.
  for(const sign of [-1,1]){
   const w0=w/12
   for(let j=0;j<6;j++){
    const leaf=G(root,x,0,z)
    const bias=(west?1:-1)*(j%2?1:-1)
    B(leaf,0,1.31,0,.026,2.595,w0*.98,j%2?'#85543f':'#9d674b')
    for(let y of [.27,1.39,2.38]){
     B(leaf,0,y,0,.038,.071,w0*.94,dark)
     B(leaf,0,y,0,.043,.03,.026,brass)
    }
    C(leaf,0,1.28,-sign*w0*.5,.018,.018,2.48,dark,7)
    M(leaf,(t,d,f)=>{
     const a=(f.gate?1.304:0)+(f.gate?0:cord23.pulse*.212)
     leaf.rotation.y=-sign*bias*a
     leaf.position.set(x+(west?1:-1)*w0*.5*Math.sin(a),0,z+sign*(w/2-(j+.5)*w0*Math.cos(a)))
    })
   }
  }
 }
 for(let x of [8.85,10.6,12.35]){
  box(x,2.59,1.695,.118,.146,1.472,slate)
  box(x,2.517,1.695,.08,.04,1.39,lit)
 }
 buildCord23(H)
 // Faded stripes on the planked threshold, left by hauled boats.
 for(let z of [1.07,2.32]){
  box(10.6,.013,z,4.66,.009,.046,brass)
  for(let j=0;j<8;j++)box(8.49+j*.592,.021,z,.028,.008,.035,dark)
 }
 // Along the wall of the cannery there used to be a municipal scale.
 // The ceramic dial is still wired across a hand-operated pulley.
 const weigh=G(root,10.9,1.13,-6.589)
 B(weigh,0,0,.046,.72,.82,.085,teal)
 const ring=O(weigh,0,0,.115,.296,.031,brass,22)
 S(weigh,0,0,.116,.63,.63,(g,W,V)=>{
  g.translate(W/2,V/2);g.fillStyle='#f6e4b8';g.beginPath();g.arc(0,0,W*.47,0,pi*2);g.fill()
  g.fillStyle='#273232';for(let i=0;i<60;i++){g.fillRect(-1,-W*.44,2,i%5===0?17:7);g.rotate(pi/30)}
  g.font='20px Pier';g.textAlign='center';g.fillText('600  KG',0,55)
 },256,256)
 const needle=G(weigh,0,0,.12);B(needle,0,.075,0,.017,.24,.016,rust)
 M(needle,(t,d,f)=>needle.rotation.z=f.gate?-1.43:.37)
 for(let j=0;j<3;j++){
  const a=-3.52+2.38*j
  wire(root,[5.97,4.62+j*.31,a],[8.25,4.99+j*.07,a-.17],.28)
  if(j===0||j===2)for(let i=0;i<3;i++){
   // Match the sag of the support cable at each pair of clips. Both clothes
   // pegs stay attached while the fabric swings about the line.
   const u=(i*2+1.5)/9,low=4.62+j*.31,dy=4.99+j*.07-low
   const cloth=G(root,5.97+2.28*u,low+dy*u-1.12*(u*(1-u)-.25/81),a-.17*u,Math.atan2(.17,2.28))
   cloth.rotation.z=Math.atan2(dy-1.12*(1-2*u),Math.hypot(2.28,.17))
   cloth.rotation.order='YZX'
   F(cloth,[[-.214,0,0],[.204,0,.011],[.195,-.55-i*.081,.084],[-.22,-.52-i*.083,.124]],pick([chalk,'#527f89',rust,'#c48661']))
   B(cloth,-.126,.013,0,.037,.116,.044,brass);B(cloth,.155,.013,0,.037,.116,.044,wood)
   M(cloth,t=>cloth.rotation.x=.21*sin(t*.97+i+.44*j)-.16)
  }
 }
 // A narrow back way. Crates, lashing straps and a numbered loading bay.
 const rackFront=eastBuildings.find(v=>v[5]==='rack')[3]
 for(let j=0;j<4;j++){
  const y=.48+.988*j
  box(10.02,y,rackFront+.02,1.29,.94,.047,pick([wood,slate,teal]))
  for(let x of [9.49,10.55])box(x,y,rackFront+.065,.063,.93,.043,brass)
 }
 note(root,10.02,1.46,rackFront+.097,.81,.36,'N° 38',dark,chalk)
 note(root,9.325,1.48,-9.89,.84,.51,'38',lit,teal,'',-L)
 note(root,10.71,1.48,-9.89,1.11,.51,'← FISH ST',lit,teal,'',L)
 box(9.93,3.66,-9.22,8.17,.19,3.36,teal)
 for(let x of [6.66,9.1,12.67]){
  box(x,3.571,-9.22,.121,.145,1.469,slate)
  box(x,3.49,-9.22,.07,.07,1.4,lit)
  glow(root,x,3.42,-9.2,1.67)
 }
 // A low striped canvas, with shop numbers once used on the other side.
 box(12.57,3.28,-1.65,1.96,.092,4.7,dark)
 for(let j=0;j<16;j++){
  const col=j%2?'#c77b41':'#ffe2ae',z=-3.798+j*.289
  box(13.59,3.17,z,.78,.073,.291,col).rotation.z=-.18
  box(13.96,3.016,z,.058,.197,.294,col)
 }
 for(const z of [-3.014,-.246])box(12.921,3.597,z,.064,.68,.051,teal)
 note(root,12.984,3.87,-1.63,3.61,.76,'MARKET 04',chalk,teal,'',L)
 for(let z of [-3.45,-1.63,.19]){
  box(13.31,3.166,z,.93,.035,.046,brass)
  R(root,[13.74,3.1,z],[13.74,2.76,z],.015,wood)
  light(root,13.74,2.65,z,.94)
 }
 // The seller next door has a tin of ice chips and a boat made from a scale pan.
 const [sx,sz,ex,ez]=eastBuildings.find(v=>v[5]==='stall')
 const cart=G(root,(sx+ex)*.5,0,(sz+ez)*.5,L)
 B(cart,0,.452,0,ez-sz,.9,ex-sx,'#255466')
 B(cart,0,.96,0,1.20,.12,.76,brass)
 for(let q of [-1,1]){
  B(cart,.469*q,1.77,-.23,.07,1.53,.07,wood)
  C(cart,.25*q,1.08,0,.192,.143,.145,teal,8)
  for(let i=0;i<4;i++)E(cart,.25*q+(r()-.5)*.19,1.146+i*.028,(r()-.5)*.17,.075,.05,.053,q>0?chalk:blue,5)
 }
 note(cart,0,.64,.361,.89,.36,'ICE',dark,chalk)
 for(let j=0;j<8;j++)B(cart,-.63+j*.18,2.48,.12,.18,.05,1.07,j%2?chalk:blue).rotation.x=.12
 R(cart,[0,2.247,.265],[0,2.474,.265],.013,dark)
 light(cart,0,2.126,.265,.82)
 // Short steps, seated figure and a bowl of flat stones on the cap rail.
 for(let j=0;j<3;j++){
  box(14.495,.09+j*.17,6.12+.26*j,2.05,.18,.26,j===2?wood:slate)
  box(14.495,.172+j*.17,6.014+.26*j,2.06,.021,.046,brass)
 }
 const sit=G(root,14.82,.52,6.49,.44)
 E(sit,0,.259,0,.181,.33,.147,'#365f67',8)
 E(sit,0,.652,-.046,.119,.145,.123,'#ce8861',8)
 C(sit,0,.749,-.048,.128,.153,.095,wood,9)
 C(sit,0,.71,-.048,.18,.18,.022,brass,10)
 for(let i of [-1,1]){
  R(sit,[i*.098,.029,0],[i*.096,-.04,-.292],.076,dark)
  R(sit,[i*.096,-.04,-.292],[i*.099,-.302,-.382],.058,dark)
  R(sit,[i*.146,.387,.022],[i*.153,.127,-.149],.064,teal)
  R(sit,[i*.153,.127,-.149],[i*.094,.146,-.303],.041,'#bf7651')
  E(sit,i*.099,-.306,-.432,.057,.05,.123,wood,6)
 }
 const basket=G(root,15.335,0,5.13)
 B(basket,0,.326,0,.28,.65,.49,wood)
 B(basket,0,.66,0,.35,.07,.58,teal)
 each(9,j=>E(basket,(r()-.5)*.2,.712+.038*Math.floor(j/5),(r()-.5)*.441,.068,.026,.054,pick([chalk,brass,slate,dark]),5))
 // Timber pier, a hand punch and the swing barrier.
 for(let i=0;i<5;i++)for(let k of [-1,1]){
  C(root,15.78+i*1.96,-.93,1.8+k*1.17,.128,.158,1.78,wood,7)
  C(root,15.78+i*1.96,-.55,1.8+k*1.17,.155,.153,.11,teal,7)
 }
 const terminal=G(root,23.33,0,.68,-1.14)
 B(terminal,0,.92,0,.153,1.84,.161,teal);B(terminal,0,.1,0,.28,.2,.224,dark)
 B(terminal,0,1.23,0,.395,.435,.303,brass);B(terminal,0,1.275,.17,.295,.132,.05,dark)
 B(terminal,0,1.229,.212,.186,.015,.095,chalk)
 note(terminal,0,1.679,.107,.93,.38,'FERRY',dark,chalk)
 R(terminal,[0,1.81,0],[0,2.95,0],.032,teal)
 light(terminal,0,2.81,0,1.26)
 const bar=G(root,24.026,.9,.905)
 B(bar,0,0,.895,.075,.099,1.79,brass)
 for(let j=0;j<5;j++)B(bar,0,0,.124+j*.359,.084,.1,.184,chalk)
 M(bar,(t,dt,f)=>bar.rotation.x=f.ferryHome?-L:0)
 // A quiet lamp on a far rock and the boatman who keeps it.
 const beacon=G(root,87,-1.39,-91)
 C(beacon,0,.29,0,1.29,1.82,.87,dark,9)
 C(beacon,0,2.98,0,.38,.56,4.96,'#e3c9aa',8)
 C(beacon,0,3.1,0,.485,.5,.92,rust,8)
 C(beacon,0,5.41,0,.82,.82,.21,dark,9)
 C(beacon,0,5.92,0,.49,.48,.82,lit,9)
 C(beacon,0,6.5,0,.07,.79,.49,rust,8)
 C(beacon,0,6.77,0,.033,.041,1.16,dark,6)
 glow(beacon,0,5.91,0,7.1,7.1,false,.84);glow(beacon,0,5.91,0,2.7,2.7,false,1.2)
 const boat=G(root,39,-1.33,-19.1)
 B(boat,0,.14,0,1.32,.45,4.34,dark)
 B(boat,0,.367,0,1.39,.112,4.45,brass)
 for(let q of [-1,1]){
  B(boat,0,.28,q*2.39,1.34,.34,.57,dark).rotation.x=-q*.31
  B(boat,0,.48,q*2.39,1.4,.11,.58,wood).rotation.x=-q*.31
  for(let z of [-1.47,.26])B(boat,.51*q,.92,z,.046,1.29,.048,dark)
 }
 B(boat,0,1.57,-.63,1.52,.127,2.24,slate)
 B(boat,0,1.66,-.64,1.5,.051,2.28,brass)
 light(boat,-.53,1.28,.15,.72)
 for(let j=0;j<2;j++){
  const z=j?1.35:-1,y=j?.8:.49
  E(boat,0,y+.21,z,.182,.341,.182,j?wood:teal,7)
  E(boat,0,y+.634,z+.037,.11,.142,.11,'#d99874',7)
  C(boat,0,y+.74,z+.056,.063,.202,.089,brass,8)
 }
 R(boat,[-.32,1.13,1],[-.69,-.31,2.15],.025,dark)
 M(boat,t=>{boat.position.z=-19.1+.21*sin(t*.06);boat.position.y=-1.326+.067*sin(t*1.23);boat.rotation.z=.042*sin(t*1.55)})
 const strip=G(root)
 for(let j=0;j<56;j++){
  let u=r()**1.32
  B(strip,65+u*22,.024*r(),-91+(r()-.5)*(2+u*4),.017+r()*.063,.01,.071+r()*.092+u*.57,pick([honey,brass,'#677776','#6f8276']))
 }
 M(strip,t=>{strip.position.y=-1.364+.011*sin(t*1.87);strip.position.z=.24*sin(.84*t)})
 if(gl){
  for(let [x,z,w,d,f] of [[6.82,4.22,3,4,.42],[6.98,-5.19,3.5,3.9,.26],[6.99,1.49,3,3.4,.34],[10.54,1.696,4,2.5,.26],[14.25,-1.58,4,7,.44],[13.81,3.72,2.98,3,.41],[23.33,.86,3,4,.38]])glow(root,x,.023,z,w,d,true,f)
 }
}
