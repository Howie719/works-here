// Shared by the ferry mesh and the moving engine sound. World metres.
function breakwaterFerry32(t){
 const x=((t*1.76-28.9+107)%214+214)%214-107
 const bend=Math.tanh((x+11.8)/10.8)
 return {x,z:-8.92-4.86*bend,yaw:Math.atan(.45*(1-bend*bend))}
}

// One corner in two tides. All scenery is drawn here in metres. On the
// seaward face of the tiles, the ferry deck and the quay share y = 0.
function laterPlace3(H,old,gl,display,meal=false) {
 const {root:S,group:G,box:B,face:F,rod:R,cyl:C,ball:E,torus:O,move:M,line:L,rand:r}=H
 const {sin,cos,PI:pi}=Math, side=[-1,1], half=pi/2
 const loop=(n,f)=>{for(let i=0;i<n;i++)f(i)}
 const choose=a=>a[Math.floor(a.length*r())],clamp=x=>Math.min(1,Math.max(0,x))
 const ramp=(a,b,x)=>{const f=clamp((x-a)/(b-a));return f*f*(3-2*f)}
 const salt='#f5dfa7',porcelain='#edebd3',reed='#bbc8b1',bean='#7a8c85',mint='#71af9b',teal='#296667',spruce='#1e4249'
 const black='#0e1b29',denim='#213449',ink='#142636',cadet='#385362',sea='#255062',slate='#597384',dusk='#866c68'
 const leaf='#728466',moss='#445c51',char='#402d30',umber='#70413b',wood='#945c43',copper='#bc8763',lemon='#ffcf7d',gold='#d7a253',rust='#ae4e39'
 const sky=old?'#729692':'#6c8693',water=old?'#286065':'#274c61'
 const live=display?G:(p,x=0,y=0,z=0,angle=0)=>M(G(p,x,y,z,angle),()=>{})
 const halo=(p,x,y,z,size=1.2)=>{
  if(!gl)return
  const m=new THREE.Sprite(new THREE.SpriteMaterial({map:mist,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}))
  p.add(m);m.position.set(x,y,z);m.scale.setScalar(size)
 }
 const mist=(()=>{
  if(!gl)return
  const c=document.createElement('canvas'),g=c.getContext('2d')
  c.width=c.height=96
  const a=g.createRadialGradient(48,48,0,48,48,48)
  a.addColorStop(0,'#ffd48da9');a.addColorStop(.25,'#fbc68c39');a.addColorStop(1,'#edf5e300')
  g.fillStyle=a;g.fillRect(0,0,96,96)
  return new THREE.CanvasTexture(c)
 })()
 const dust=(g,w,h,n)=>{g.save();loop(Math.min(16000,Math.ceil(n*.21)),()=>{
  g.globalAlpha=.31*r();g.fillStyle=choose([ink,black,lemon,porcelain]);g.fillRect(w*r(),h*r(),1+10*r()**4,.5+1.8*r())
 });g.restore()}
 // Thousands of little dabs are much cheaper in a system-memory paper
 // than a GPU drawing surface. Only the finished paper crosses to WebGL.
 const sheets=[]
 const plate=display?H.sign:(parent,x,y,z,w,h,paint,W=512,V=256)=>{
  const paper=document.createElement('canvas')
  paper.width=W;paper.height=V
  paint(paper.getContext('2d',{willReadFrequently:true}),W,V)
  const map=new THREE.CanvasTexture(paper)
  map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;sheets.push(map)
  const mat=new THREE.MeshBasicMaterial({map,alphaTest:.39,side:THREE.DoubleSide})
  const panel=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat)
  parent.add(panel);panel.position.set(x,y,z)
  return panel
 }
 const label=(p,x,y,z,w,h,text,c,back,slope=0)=>{
  const m=plate(p,x,y,z,w,h,(g,W,V)=>{
   g.fillStyle=back;g.fillRect(0,0,W,V)
   g.textAlign='center';g.textBaseline='middle';g.fillStyle=c
   g.font='bold '+V*.7+'px WharfText, sans-serif';g.fillText(text,W*.5,V*.55,W*.93)
   dust(g,W,V,W*V*.022)
  },Math.ceil(192*w/h),192)
  m.rotation.z=slope
 }
 if(display){
  const mount=G(display,-1.84,0,2.23,pi)
  oldBench(mount).scale.set(.842,1,.936)
  return
 }
 function oldBench(p){
  // A chalk-white ferry ticket sandwiched under the fourth, shortened foot.
  // A rolled corner and printed ink bleed remain readable even from a crouch.
  const bench=G(p,-1.84,0,2.23)
  patch(bench,.013,.002,.017,2.419,.579,'#1c303b')
  function folded(p,x,y,z,angle=0){
   const g=G(p,x,y,z,angle)
   for(let j=0;j<4;j++)B(g,0,.004+j*.008,0,.143,.007,.183-j*.003,j%2?porcelain:lemon)
   B(g,.052,.032,0,.012,.003,.176,rust)
   B(g,-.053,.032,0,.006,.003,.176,cadet)
   const slip=plate(g,.114,.07,0,.112,.173,(ctx,w,h)=>{
    ctx.fillStyle=porcelain;ctx.fillRect(0,0,w,h);ctx.fillStyle=rust
    for(const y of [8,165])ctx.fillRect(1,y,w-1,6)
    // Ink is on the underside of this lifted corner, along the long edge.
    ctx.save();ctx.setTransform(0,-1,-1,0,63,92)
    ctx.fillStyle=denim;ctx.font='bold 47px WharfMono, monospace'
    ctx.textAlign='center';ctx.fillText('08',0,12);ctx.restore()
    ctx.fillStyle=teal;for(let i=0;i<7;i++)ctx.fillRect(18,50+12*i,13,7)
    ctx.beginPath();ctx.arc(32,134,22,0,2*pi);ctx.strokeStyle=rust;ctx.lineWidth=3;ctx.stroke()
    dust(ctx,w,h,322)
   },112,184)

   // Right edge rises upwards from the last paper ply.
   slip.rotation.set(-half,0,.76,'ZXY')
   return g
  }
  for(const i of side)for(const k of side){
   const shade=[]
   loop(10,j=>shade.push([i*1.04+.116*sin(pi*j/5),.003,k*.219+.084*cos(pi*j/5)]))
   F(bench,shade,'#172736')
  }
  folded(bench,1.034,0,-.209,.16)
  for(const i of side){
   const x=i*1.04
   for(const k of side){
    const gap=i===1&&k===-1?.032:0
    const a=[x,.387,k*.171],b=[x,gap+.031,k*.219]
    R(bench,a,b,.037,teal,8);C(bench,x,gap+.034,k*.219,.044,.058,.068,ink,10)
   }
   B(bench,x,.399,.02,.078,.071,.519,spruce)
   B(bench,x,.623,.257,.049,.516,.062,teal)
   R(bench,[x,.109,.2],[x,.384,-.139],.021,cadet)
  }
  for(let j=-2;j<=2;j++){
   B(bench,0,.451,j*.099,2.44,.043,.091,choose([wood,copper,wood,umber]))
   for(let i of side)C(bench,i*1.04,.476,j*.099,.009,.008,.006,reed,7)
  }
  for(let j=0;j<2;j++){
   B(bench,0,.678+j*.176,.297,2.456,.15,.05,j?wood:umber)
   for(const i of side){
    R(bench,[i*1.038,.673+j*.18,.241],[i*1.038,.673+j*.18,.337],.011,reed,6)
   }
  }
  // Oars scratched into both faces, just below the old paint line.
  for(let j of side){
   const g=G(bench,-.413,.678,.297+j*.0257)
   for(let i of side){
    const a=G(g,0,0,0)
    a.rotation.z=i*.28
    R(a,[-.139,0,0],[.079,0,0],.0025,copper,4)
    F(a,[[.072,0,0],[.098,.011,0],[.135,.008,0],[.133,-.009,0],[.094,-.01,0]],copper)
   }
  }
  // Splits in the varnish at hand and shoe height.
  loop(215,()=>{
   const j=Math.floor(r()*5)-2,x=r()*2.146-1.112,len=.003+r()**3*.126,c=choose([char,umber,copper])
   L(bench,[[x,.473,j*.099+.065*r()-.032],[x+len,.473,j*.099-.006]],c)
  })
  return bench
 }
 function cable(g,a,b,dip=.5,n=16,c=ink,radius=.014){
  let prev=a
  for(let j=1;j<=n;j++){
   const q=j/n,pt=a.map((k,i)=>k+(b[i]-k)*q-(i===1?dip*4*q*(1-q):0))
   R(g,prev,pt,radius,c,4);prev=pt
  }
 }
 function patch(p,x,y,z,w,d,c){
  F(p,[[x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2]],c)
 }
 function dome(p,x,y,z,mount){
  C(p,x,(y+mount)/2,z,.015,.015,mount-y,black,5)
  C(p,x,y+.069,z,.041,.229,.155,teal,12);C(p,x,y,z,.23,.23,.022,gold,12)
  E(p,x,y-.045,z,.074,.108,.074,lemon,8);halo(p,x,y-.071,z,1.83)
 }
 function terraces(x,z,w,h) {
  // A wall vanishes into the sky's colour, the hill behind it is still legible.
  const c=choose([cadet,'#345368','#36495c','#556777','#425f73','#565868'])
  B(S,x,h*.5-3,z,w,h+6,6,c)
  B(S,x,h+.89,z,w*.38,1.78,2.6,c)
  B(S,x,h-.116,z+2.907,w+.017,.169,.372,slate)
  for(let i=-w*.39;i<w*.42;i+=.89){
   for(let j=1;j<h-.5;j+=1.77)if(r()<.24)
    B(S,x+i,j,z+3.023,.34+r()*.39,.48,.058,r()<.19?lemon:'#78928f')
  }
 }
 S.background=new THREE.Color(sky)
 if(gl)S.fog=new THREE.FogExp2(sky,old?.014:.012)
 // The last light folds down to the harbour. Distant painted peaks, homes
 // and anchorage are held on one curved paper, well behind all pier geometry.
 const horizon=G(S,0,-.8,0)
 const mountain=plate(horizon,0,0,0,1,1,(g,w,h)=>{
  const a=g.createLinearGradient(0,0,0,h)
  for(const [k,c] of [[0,'#112139'],[.49,old?'#295865':'#334967'],[.73,old?'#5b8885':'#687b90'],[.87,old?'#b0aca1':'#b59783'],[1,sky]])a.addColorStop(k,c)
  g.fillStyle=a;g.fillRect(0,0,w,h)
  loop(232,()=>{
   const u=r()*w,v=h*(.8-.41*r()),size=11+r()*226
   g.globalAlpha=.08*r();g.fillStyle=choose([lemon,ink]);g.beginPath();g.ellipse(u,v,size,1+7*r(),.02,0,2*pi);g.fill()
  });g.globalAlpha=1
  for(let i=0;i<3;i++){
   g.fillStyle=['#666976','#546675','#385361'][i]
   g.beginPath();g.moveTo(0,h)
   for(let u=0;u<=w;u+=3){
    const t=2*pi*u/w
    g.lineTo(u,h*(.83+.046*i+.022*sin(9*t+i)+.031*sin(6*t+4*i)+.011*sin(21*t+2*i)+.003*r()))
   }
   g.lineTo(w,h);g.fill()
  }
  loop(460,()=>{
   const u=w*r(),b=1+9*r(),l=r()**3*75+15
   g.fillStyle=choose(['#385362','#2f4856','#52636b']);g.fillRect(u,h-l,b,l)
   for(let y=h-l+2;y<h;y+=3)if(r()<.26){g.fillStyle=r()<.3?lemon:reed;g.fillRect(u+b*.5,y,1.6,1.2)}
  })
  dust(g,w,h,24000)
 },4096,652)
 mountain.geometry.dispose()
 mountain.geometry=new THREE.CylinderGeometry(126,126,116,92,1,true)
 mountain.position.y=55
 mountain.geometry.scale(-1,1,1)
 mountain.material.fog=false
 // Ground planes go under the waterline. The shore never ends in mid-air.
 B(S,0,-1.712,0,280,.13,275,water)
 const sheet=plate(S,0,-1.60,-22,165,78,(g,w,h)=>{
  const a=g.createLinearGradient(0,0,0,h)
  a.addColorStop(0,slate);a.addColorStop(.62,water);a.addColorStop(1,'#142f3b')
  g.fillStyle=a;g.fillRect(0,0,w,h)
  loop(11210,()=>{
   const x=r()*w,y=r()*h
   g.fillStyle=choose([mint,ink,reed,slate,sky,water])
   g.globalAlpha=r()*.38
   g.fillRect(x,y,.5+r()**3*32,.3+r()*1.25)
  })
  loop(113,()=>{
   const x=r()*w,c=r()<.4?lemon:ink
   loop(96,()=>{
    g.fillStyle=c;g.globalAlpha=.25*r()
    g.fillRect(x+10*r()-5,r()*h,1+r()*17,.6+1.19*r())
   })
  })
  g.globalAlpha=1
 },2304,1330)
 sheet.rotation.x=-half
 const sparks=[]
 loop(7,j=>{
  const k=live(S)
  sparks.push(k)
  loop(134,()=>{
   const x=(r()-.5)*80,z=-30*r()**2
   patch(k,x,-1.584+j*.001,z,.09+r()**4*1.32,.012+r()*.054,
    choose(['#557c80',water,water,'#719291','#31626b',sea,ink]))
  })
 })
 const beam=(p,x,z,h,col)=>{
  const k=live(p,x,-1.562,z)
  loop(54,()=>patch(k,.6*r()-.3,r()*.01,h*r()**2,.01+r()**2*.4,.017+r()*.104,choose([water,sea,col])))
  sparks.push(k)
 }
 // Opposite terminals, one roofline. The pier this side is the inverse of
 // the opposite one. Their white chevron and bell are visible both ways.
 function station(x,z){
  const g=G(S,x,0,z)
  B(g,0,-1.24,-.025,9.6,2.55,2.8,ink)
  B(g,0,-.03,0,9.73,.21,2.84,reed)
  loop(7,i=>{
   const k=(i-3)*1.5
   B(g,k,1.79,-.63,.139,3.56,.14,teal)
   B(g,k,1.79,.686,.139,3.56,.14,reed)
   B(g,k,.85,-.63,.217,1.5,.14,teal)
   B(g,k,1.85,-.776,1.34,2.63,.09,choose([ink,sea,lemon]))
   B(g,k,1.71,-.694,.08,2.65,.08,black)
   B(g,k,2.25,-.694,1.35,.09,.08,black)
  })
  B(g,0,3.55,0,10,.176,2.92,teal);B(g,0,3.38,1.39,10,.22,.12,reed)
  B(g,0,3.66,-.39,9.85,.08,2.1,cadet)
  for(const i of side)B(g,i*.936,3.238,1.049,.047,.499,.058,teal)
  B(g,0,2.76,1.045,2.46,.72,.2,porcelain)
  label(g,0,2.76,1.148,2.39,.68,'07',ink,porcelain)
  B(g,0,4.52,-.46,.091,2.05,.08,reed)
  B(g,.02,5.43,-.46,1.22,.07,.09,mint)
  B(g,-.012,5.52,-.48,.31,.45,.29,lemon)
  halo(g,0,5.55,-.385,2.1)
  for(let k of side){
   R(g,[0,4.351,-.46],[k*.722,5.06,-.46],.031,reed)
   B(g,k*3.69,.021,2.76,1.21,.195,3.84,umber)
   for(let a=1.72;a<4.7;a+=.95){
    B(g,k*3.7,-1,a,.182,2.041,.188,black)
    B(g,k*4.18,.402,a,.073,.82,.069,rust)
   }
   B(g,k*4.185,.833,3.05,.084,.083,3.4,gold)
  }
  beam(g,0,4.7,7,lemon)
 }
 const opposite=old?-24:-58
 B(S,0,-1.72,opposite-17,125,3.45,32,slate)
 B(S,0,-.23,opposite-1.21,122,.462,.49,ink)
 B(S,0,-.06,opposite-1.138,122,.15,.48,bean)
 for(let i=-11;i<=11;i++){
  const k=i*5.3,h=4.2+7*r()
  terraces(k,opposite-4.86,5.22,h)
  terraces(k+.42,opposite-12.34,5.25,h*1.29+12*r())
  // Inhabited at water level. The dry side of the paint stops at the
  // high-water line. Each apron is cast back into the building behind it.
  const front=G(S,k,0,opposite-1.86)
  B(front,0,.747,0,5.2,1.481,.057,i%2?denim:spruce)
  B(front,0,1.492,.315,5.273,.134,.661,bean)
  for(let n=-1;n<2;n++){
   const x=n*1.68
   B(front,x,.724,.033,1.501,1.447,.032,(i+n)%4?cadet:teal)
   B(front,x,1.7,.022,1.35,.333,.043,(i+n)%4?ink:copper)
   B(front,x,.958,.06,.037,.855,.027,ink)
   if((i-n)%3===0){
    B(front,x,1.212,.07,1.39,.221,.025,mint)
    B(front,x,1.189,.091,1.374,.047,.025,lemon)
   }
  }
  if(i%2){
   beam(S,k,opposite-.7,10,choose([gold,mint,reed]))
   B(front,0,3.529,.282,4.631,.114,.612,cadet)
   B(front,0,4.096,.557,4.567,.044,.043,bean)
   loop(6,j=>B(front,-2.254+.901*j,3.82,.553,.048,.599,.046,ink))
   for(const j of side){
    B(front,j*.61,3.858,.568,.696,.664,.048,j<0?rust:bean)
    B(front,j*1.966,2.235,.124,.513,.351,.299,bean)
   }
  }else{
   C(front,-1.479,h+.661,-1.707,.67,.637,1.354,ink,7)
   C(front,-1.479,h+1.338,-1.707,.67,.69,.085,bean,7)
   B(front,-2.408,h*.5,.085,.074,h,.144,slate)
  }
 }
 if(old)station(.5,opposite)
 // The undercroft and the two street faces share the SAME foundations.
 // Projection onto the XZ plane is registered at the point a solid is built.
 const fixtures=[]
 const limits=[[-9.7,.14,9.7,4.56],[-1.67,4.56,1.67,15.84]]
 function obstacle(x,z,w,d){fixtures.push([x-w*.5,z-d*.5,x+w*.5,z+d*.5])}
 function pavement(x,z){
  const inside=(x,z)=>limits.some(([a,b,c,d])=>x>=a&&x<=c&&z>=b&&z<=d)
  if(!inside(x,z))return false
  const radius=.28
  for(let a=0;a<2*pi;a+=pi/8)if(!inside(x+radius*cos(a),z+radius*sin(a)))return false
  for(const [a,b,c,d] of fixtures)if(Math.hypot(Math.max(0,x-c,a-x),Math.max(0,z-d,b-z))<radius)return false
  return true
 }
 const dockX=old?0:-2.211,dockWidth=old?23.68:12.1
 B(S,dockX,-1.28,12,dockWidth,2.54,24,denim)
 B(S,dockX,-.15,11.95,dockWidth+.22,.271,23.98,slate)
 B(S,dockX,-1.541,-.063,dockWidth+.02,2.22,.35,black)
 loop(old?25:13,j=>{
  const x=dockX+(j-(old?12:6))*.95
  B(S,x,-.251,.008,.945,.47,.39,j%2?cadet:slate)
  B(S,x,-.041,.09,.95,.101,.332,bean)
  B(S,x,-1.2,.021,.213,2.27,.253,black)
 })
 function tile(g,x,y,z,w,h,color,side=false){
  const a=plate(g,x,y,z,w,h,(ctx,W,V)=>{
   // Match the little staggered green bricks on the blind side of the flats.
   if(side&&x<0){
    ctx.fillStyle='#243f46';ctx.fillRect(0,0,W,V)
    const n=Math.round(w/.18),m=Math.ceil(h/.093),dx=W/n,dy=V/m
    for(let j=0;j<m;j++)for(let i=0;i<=n;i++){
     const u=(i-(j%2)*.5)*dx,v=j*dy
     ctx.fillStyle=['#35736c','#327168','#418379','#396c65','#34766a'][(i*2+j*3+i*j)%5]
     ctx.fillRect(u+1,v+1,dx-2,dy-2)
     ctx.fillStyle='#bcceb070';ctx.fillRect(u+1.4,v+1.5,dx-2.7,1.45)
     ctx.fillStyle='#0d2f4350';ctx.fillRect(u+dx-2.6,v+2,1.2,dy-3)
    }
    return
   }
   ctx.fillStyle=color;ctx.fillRect(0,0,W,V)
   for(let j=0;j<=V;j+=48)for(let i=0;i<W;i+=48){
    ctx.fillStyle=choose([mint,reed,porcelain,slate,bean,black]);ctx.globalAlpha=r()*.3
    ctx.fillRect(i+.9,j+.8,46.2,46);ctx.fillStyle=porcelain;ctx.globalAlpha=.21;ctx.fillRect(i+2,j+1,44,1.1)
    ctx.globalAlpha=.36;ctx.fillStyle=ink;ctx.fillRect(i+46.5,j+2,1.2,46)
   }
   ctx.globalAlpha=1;dust(ctx,W,V,W*V*.069)
  },Math.round(w*5)*48,Math.round(h*5)*48)
  if(side)a.rotation.y=half
 }
 function paving(g,x,z,w,d,warm=false){
  const W=Math.min(2160,Math.round(w*129)),V=Math.round(d*129)
  const a=plate(g,x,0,z,w,d,(ctx,W,V)=>{
   ctx.fillStyle=black;ctx.fillRect(0,0,W,V)
   const dx=W/Math.round(w/.71),dy=V/Math.round(d/.57)
   for(let j=0;j<Math.round(d/.57);j++){
    const y=j*dy
    for(let i=-1;i<Math.round(w/.71);i++){
     const x=(i+(j%2?.5:0))*dx
     ctx.fillStyle=warm?choose(['#283741','#334149','#374252','#37424c']):choose(['#30404b','#213543','#31444d','#2f4654'])
     ctx.fillRect(x+.74,y+.64,dx-1.54,dy-1.39)
     ctx.strokeStyle='#536364';ctx.lineWidth=1.2
     ctx.beginPath();ctx.moveTo(x+2,y+dy-2);ctx.lineTo(x+2,y+1.8);ctx.lineTo(x+dx-2,y+1.8);ctx.stroke()
     if(r()<.07){
      ctx.strokeStyle=ink;ctx.beginPath();ctx.moveTo(x+dx*.5,y)
      ctx.lineTo(x+dx*.29,y+dy*.35)
      ctx.lineTo(x+dx*.42,y+dy*.44);ctx.lineTo(x,y+dy*.67);ctx.stroke()
     }
    }
   }
   for(let j=0;j<6;j++){
    const l=ctx.createRadialGradient(W*r(),V*r(),.01,W*r(),V*r(),Math.max(W,V)*.35)
    l.addColorStop(0,j%2?'#c9aa7439':'#01182679');l.addColorStop(1,'#02132800')
    ctx.fillStyle=l;ctx.fillRect(0,0,W,V)
   }
   dust(ctx,W,V,W*V*.061)
   // The lamps overhead leave dull unpolished interrupted streaks.
   loop(650,i=>{
    ctx.fillStyle=i%2?'#d2b38426':'#70969142'
    const q=r()*W, y=r()*V
    ctx.fillRect(q,y,4+23*r(),1+1.3*r())
   })
   if(old){
    // On the present-day route these two stripes run into the bus kerb.
    // Here they continue down the ramp and out onto the stone landing.
    const dx=W/w,dy=V/d
    for(const u of [-.243,-.078]){
     for(let n=0;n<64;n++){
      const q=.49+n*.259
      ctx.fillStyle=n%5===3?'#b99a5a':'#ecbf64'
      ctx.fillRect(W*.5+u*dx-.027*dx,(q-z+d*.5)*dy,.054*dx,(.24+.016*sin(5.2*n))*dy)
     }
    }
   }
  },W,V)
  a.rotation.x=-half
  if(warm){
   const grade=.018
   a.rotation.x-=Math.atan(grade)
   a.scale.y=Math.hypot(1,grade)
   a.position.y=grade*(z-4.67)
  }
 }
 if(old){
  paving(S,0,2.41,22,4.52)
  paving(S,0,10.351,3.58,11.359,true)
  B(S,0,.034,16.9,3.7,.33,2.26,ink)
 }else{
  paving(S,dockX,2.734,12.1,5.184)
  paving(S,-.286,11.144,24.968,11.636)
  B(S,-.28,-1.121,14.383,27.9,2.217,18.455,denim)
 }
 function rail(x,z,X,Z){
  const n=Math.ceil(Math.hypot(X-x,Z-z)/1.66)
  for(let j=0;j<=n;j++){
   const a=x+(X-x)*j/n,b=z+(Z-z)*j/n
   B(S,a,.487,b,.073,.981,.074,teal)
   B(S,a,.058,b,.117,.118,.122,cadet)
   B(S,a,.938,b,.082,.043,.081,gold)
   for(let ax of side)C(S,a+.043*ax,.118,b,.006,.008,.008,reed,5)
  }
  for(const h of [.21,.59,.987])R(S,[x,h,z],[X,h,Z],h>.8?.044:.018,h>.8?bean:cadet)
 }
 if(old){
  rail(-9.7,.174,-9.7,4.73);rail(9.7,.174,9.7,4.73)
  rail(-9.7,.18,9.7,.18)
  for(const i of side){
   B(S,i*6.85,5.4,11.505,10.34,11.32,13.881,choose([cadet,spruce]))
   B(S,i*6.81,10.2,11.5,10.58,.36,14.22,black)
   B(S,i*6.83,11,11.5,10.32,.22,13.97,slate)
   B(S,i*6.82,13.49,13.6,9.9,4.9,9.1,slate)
   B(S,i*6.82,15.98,13.6,10.1,.21,9.34,cadet)
   // ceramic returns into the narrow archway
   tile(S,i*6.33,1.634,4.558,9.27,3.286,i<0?spruce:'#28465a')
   loop(2,k=>tile(S,i*1.673,1.64,7.65+k*6.11,6.108,3.29,i<0?'#274553':'#305450',true))
   B(S,i*1.656,.124,10.453,.036,.257,11.8,ink)
   B(S,i*1.644,1.026,10.453,.07,.062,11.821,bean)
   B(S,i*1.634,1.082,10.455,.079,.022,11.808,gold)
   B(S,i*1.65,3.184,10.45,.06,.11,11.81,ink)
   for(let k=0;k<4;k++){
    const z=4.901+k*2.713
    B(S,i*1.623,1.571,z,.084,3.141,.135,teal)
    for(let q of [.28,1.88,2.83])B(S,i*1.596,q,z,.047,.07,.16,slate)
    const grade=.018*(z-4.67)
    B(S,i*1.613,grade+.147,z,.129,.292,.227,'#38505b')
    B(S,i*1.613,grade+.32,z,.137,.055,.178,'#d9a85f')
    if(i<0&&k===1)continue
    const g=G(S,i*1.603,0,z+1.47,-i*half)
    B(g,0,1.908,-.035,2.191,1.42,.16,black)
    B(g,0,1.205,.041,2.272,.082,.162,teal)
    B(g,0,2.61,.033,2.246,.08,.122,bean)
    for(const s of side){
     B(g,s*1.088,1.905,.052,.082,1.44,.093,bean)
     B(g,s*.522,1.913,.052,1.011,1.288,.04,choose([sea,ink,slate,'#866e55']))
     for(let j=-1;j<2;j++){
      B(g,s*.522+j*.34,1.91,.076,.019,1.301,.024,cadet)
      if(j===-1)B(g,s*.522,1.915,.075,1.044,.035,.022,black)
     }
    }
    B(g,0,1.932,.059,.066,1.4,.054,ink)
    if((k+i*2)%3===1){
     amberShade(g)
    }else{
     loop(18,j=>B(g,-.97+j*.113,1.916,.105,.016,1.341,.021,ink))
     for(const y of [1.45,2.22])B(g,0,y,.107,2.168,.026,.019,ink)
    }
    // a pair of glazed pottery cups, one with a cracked lip
    for(let j=0;j<2;j++){
     const x=j*.186-.636
     C(g,x,1.296,.113,.054,.037,.112,j?bean:reed,11)
     C(g,x,1.353,.113,.048,.049,.005,umber,12)
     O(g,x-.051,1.311,.113,.026,.006,j?bean:reed,10)
    }
   }
   // Pier and arcade share a pitched canvas roof on lean steel braces.
   for(let k=0;k<3;k++){
    const u=i*(2.04+3.42*k)
    B(S,u,1.673,4.472,.25,3.35,.293,reed)
    B(S,u,3.59,4.5,.397,.499,.374,teal)
    obstacle(u,4.49,.284,.301)
    R(S,[u,2.611,4.441],[u,3.555,2.561],.035,black)
    B(S,u,3.612,3.43,.068,.091,2.23,reed)
   }
   for(let j=0;j<20;j++){
    const x=i*(2+j*.42),c=j%2?mint:teal
    B(S,x,3.695,3.427,.419,.055,2.337,c)
    B(S,x,3.61,2.279,.416,.195,.051,c)
   }
   // broad island shutters and warm clerestory
   const g=G(S,i*5.719,0,4.521,pi)
   B(g,0,1.44,0,6.18,2.88,.076,black)
   for(let j=-2;j<=2;j++){
    const x=j*1.2
    B(g,x,1.147,.041,1.128,2.216,.05,j%2?teal:spruce)
    loop(10,n=>B(g,x,.264+n*.195,.09,1.077,.025,.047,cadet))
    B(g,x,2.609,.039,1.128,.42,.058,Math.abs(j)===1?lemon:gold)
    for(let k of side)B(g,x+k*.188,2.609,.091,.031,.447,.044,black)
   }
   B(g,0,3.04,.04,6.578,.274,.1,spruce)
   for(let j=0;j<2;j++){
    const x=i*(4+j*3.428)
    dome(S,x,2.82,3.15,3.665)
    obstacle(x,4.44,1.8,.19)
   }
   for(let x=2.78;x<11.6;x+=2.29){
    for(let y=5.12;y<10;y+=2.291){
     const col=choose([black,ink,cadet,teal,bean])
     B(S,x*i,y,4.51,1.795,1.58,.26,black)
     B(S,x*i,y,4.367,1.64,1.41,.07,col)
     B(S,x*i,y,4.314,.058,1.43,.05,cadet)
     B(S,x*i,y-.861,4.194,1.864,.191,.792,slate)
     B(S,x*i,y+.167,4.309,1.685,.057,.068,teal)
     if(r()<.54){
      B(S,x*i,y-.49,3.867,1.876,.05,.059,ink)
      for(let k=-2;k<3;k++)B(S,x*i+k*.42,y-.707,3.885,.043,.433,.039,ink)
     }
    }
   }
  }
  function amberShade(g){
   loop(4,j=>B(g,-.781+.521*j,1.822,.097,.511,1.142,.019,j%2?umber:wood))
   B(g,0,2.48,.131,2.095,.074,.071,gold)
  }
  // Masonry vault, ticket window and a whitewashed fare roundel.
  B(S,0,5.087,10.613,3.52,3.601,12.682,denim)
  B(S,0,3.213,10.114,3.55,.164,11.967,teal)
  loop(5,k=>{
   const z=4.447+2.63*k
   B(S,0,3.046,z,3.64,.266,.176,slate)
   if(k<4)dome(S,0,2.6,z+1.2,3.157)
  })
  C(S,0,4,4.17,.58,.58,.25,black,24).rotation.x=half
  C(S,0,4,4.029,.537,.537,.077,reed,24).rotation.x=half
  const serial=G(S,0,4,3.988,pi)
  label(serial,0,0,0,.837,.503,'08',denim,reed,-.037)
  B(S,-.02,3.783,9.05,.093,.088,10,cadet)
  // An old pair of backlit doors marks the way back to the current street.
  B(S,0,1.54,16.04,3.288,3.14,.14,teal)
  for(const i of side){
   B(S,i*.76,1.906,15.944,1.3,1.816,.061,gold)
   B(S,i*.76,1.908,15.892,.082,1.797,.064,spruce)
   B(S,i*.687,2.136,15.891,1.44,.063,.064,teal)
   R(S,[i*.14,.69,15.866],[i*.14,1.29,15.866],.029,lemon)
   for(const y of [.69,1.29])R(S,[i*.14,y,15.866],[i*.14,y,15.994],.028,lemon)
  }
  B(S,0,2.902,15.944,1.223,.331,.082,teal)
  label(G(S,0,2.902,15.901,pi),0,0,0,1.187,.282,'Fish Street',porcelain,teal)
  // Binked iron bollards, water gauge and dark seams under the rail.
  for(const k of [-8,-5.74,.78,4,8]){
   C(S,k,.13,.392,.14,.113,.281,black,9);C(S,k,.263,.392,.148,.14,.08,bean,9)
   obstacle(k,.39,.286,.286)
   const loop=O(S,k,.107,.394,.123,.018,copper);loop.rotation.x=half
  }
  for(const x of [-9.42,8.87]){
   B(S,x,2.778,1.14,.131,5.57,.133,teal);B(S,x,.611,1.14,.237,1.222,.271,spruce)
   B(S,x,4.716,1.14,.375,.115,.382,bean)
   R(S,[x,4.577,1.11],[x,5.378,-.189],.045,black)
   B(S,x,5.345,.483,.11,.11,1.376,rust)
   dome(S,x,5.015,-.111,5.372)
   obstacle(x,1.14,.237,.268)
  }
  cable(S,[-9.42,5.3,1.14],[8.87,5.3,1.14],.881)
  cable(S,[-9.42,4.88,1.14],[8.87,4.88,1.14],1.277)
 }
 const bench=oldBench(S)
 // A bowl appears only on the visit when the player actually unwrapped it.
 if(!old&&meal){
  // The brown wrapper has been spread across the sitter’s knees. It
  // stays in the world when they turn to follow a boat out to sea.
  const lap=G(S,-.745,.628,2.159,.976)
  for(const k of side){
   E(lap,k*.101,-.095,-.311,.101,.097,.313,denim,10)
   C(lap,k*.104,-.322,-.51,.082,.073,.435,denim,9)
  }
  const bowl=G(lap,-.018,0,-.466,.24)
  F(bowl,[[-.18,0,-.129],[.173,0,-.12],[.2,0,.139],[-.158,0,.153]],'#caa478')
  C(bowl,0,.064,0,.124,.077,.122,porcelain,24)
  C(bowl,0,.126,0,.116,.116,.005,'#955831',24)
  O(bowl,0,.124,0,.12,.005,reed,24).rotation.x=half
  for(let i=0;i<6;i++){
   const x=.046*cos(i*1.05),z=.048*sin(i*1.05)
   O(bowl,x,.129,z,.02+.004*i,.0024,'#e6af66',14).rotation.x=half
  }
  for(let i=0;i<13;i++){
   const x=.086*cos(5.75*i),z=.068*sin(6.96*i)
   E(bowl,x,.132,z,.016,.004,.007,i%2?leaf:mint,6).rotation.y=.917*i
  }
  E(bowl,-.039,.131,-.045,.041,.008,.03,porcelain,14)
  E(bowl,-.036,.135,-.046,.021,.009,.021,gold,14)
  for(const k of side)R(bowl,[-.116,.146,.08+.007*k],[.146,.143,.025+.009*k],.004,lemon,6)
 }
 obstacle(-1.84,2.23,2.573,.656)
 // Look back and the bus is still making its way along yesterday's quay.
 // The near arcade, railing and skyline never move. Only the filled channel
 // fades, as a function of the player's distance from the open end.
 let present,bus,overlap=()=>{}
 if(old){
  present=live(S)
  B(present,0,-.347,-12,115,.666,23.994,denim)
  for(let x=-52;x<54;x+=3.99){
   B(present,x,-.01,-5.32,2.412,.01,.073,bean)
   B(present,x,-.013,-12.314,3.978,.014,.178,bean)
   B(present,x,-.01,-.97,3.91,.013,.071,gold)
   B(present,x,-.01,-1.11,3.91,.013,.041,gold)
   B(present,x,.12,-16.46,3.97,.27,5.73,cadet)
   B(present,x,.121,-14.221,3.968,.29,.34,reed)
  }
  loop(6,i=>B(present,1.8,-.009,-2.2-i*1.287,3.462,.012,.382,bean))
  for(let i=-3;i<=3;i++){
   const x=i*8.529
   B(present,x+3.378,3.1,-14.75,.138,6.3,.141,black)
   R(present,[x+3.39,5.43,-14.74],[x+3.39,6.123,-13.12],.043,black)
   B(present,x+3.38,6.131,-12.777,.263,.149,.879,spruce)
   B(present,x+3.38,6.048,-12.777,.259,.024,.784,lemon)
   if(i<3)cable(present,[x+3.378,5.56,-14.75],[x+11.907,5.56,-14.75],.418)
  }
  bus=live(present,0,0,-8.71)
  B(bus,0,1.379,0,9.15,2.135,2.31,mint)
  B(bus,0,.789,0,9.20,.723,2.392,teal)
  B(bus,0,.485,0,9.272,.207,2.36,ink)
  B(bus,0,2.376,0,9.281,.162,2.37,porcelain)
  B(bus,0,2.759,0,9.114,.834,2.267,mint)
  B(bus,0,3.154,0,9.192,.092,2.326,rust)
  B(bus,0,1.831,1.177,9.151,1.021,.04,black)
  B(bus,0,2.796,1.142,9.096,.621,.05,black)
  loop(10,j=>{
   const x=-4.02+j*.886
   B(bus,x,1.881,1.207,.767,.872,.062,j<8?choose([cadet,'#92755f',gold]):sea)
   B(bus,x,2.792,1.186,.759,.537,.065,choose([umber,dusk,gold]))
   if(j%2===0)E(bus,x,1.713,1.248,.141,.166,.047,spruce,6)
  })
  for(const i of side){
   B(bus,4.52*i,1.879,0,.185,.971,2.248,slate)
   B(bus,4.52*i,2.801,0,.168,.646,2.23,denim)
   B(bus,4.605*i,.681,.765,.036,.193,.341,lemon)
   C(bus,2.91*i,.422,1.062,.418,.418,.49,black,12).rotation.x=half
   C(bus,2.91*i,.422,1.238,.22,.22,.18,slate,12).rotation.x=half
  }
  B(bus,-2.68,1.303,1.229,1.081,2.104,.094,denim)
  B(bus,-2.68,1.133,1.29,.038,1.688,.062,bean)
  B(bus,-2.88,2.17,1.296,.27,.073,.05,lemon)
  B(bus,-2.47,2.17,1.296,.27,.073,.05,lemon)
  // Cross-fade ink only in GL. Software mode uses a single deliberate cut.
  overlap=(fraction,t)=>{
   bus.position.x=apiWrap((t*3.2-1.5),44)
   present.visible=fraction<.994&&(gl||fraction<.5)
   if(gl&&present.visible)present.traverse(o=>{
    const m=o.material
    if(!m)return
    m.transparent=true;m.forceSinglePass=true;m.opacity=1-fraction
   })
  }
 }
 function apiWrap(x,span){return ((x+span*.5)%span+span)%span-span*.5}
 // An eight-metre launch. Cross sections are paired at the chine, so the bow
 // remains closed looking back from the glass. Right-facing out of the pier.
 const vessel=live(S,-4,0,-4.079)
 // At one open window a loose curtain turns inside out in the slipstream.
 // Its rail is fixed to the cabin. Segments overlap at their folds.
 const cloth=old?null:live(vessel,-.72,1.808,1.274)
 if(cloth){
  B(vessel,-.72,1.813,1.273,.88,.043,.043,reed)
  for(const i of [-1,1])B(vessel,-.72+i*.407,1.261,1.27,.044,1.104,.038,spruce)
  for(let n=0;n<8;n++){
   const a=-.398+n*.0995,b=a+.101,z=.048*(n%2),w=.048*((n+1)%2)
   const c=n%2?'#e3c69e':'#fff2d1'
   F(cloth,[[a,0,z],[b,0,w],[b-.116,-.48,w+.173],[a-.116,-.48,z+.173]],c)
   F(cloth,[[a-.116,-.48,z+.173],[b-.116,-.48,w+.173],[b-.299,-.732,w+.602],[a-.299,-.732,z+.602]],c)
   R(cloth,[a-.299,-.713,z+.591],[b-.299,-.713,w+.591],.013,'#bc6c4b',5)
  }
 }
 const hull=[[-4.24,-.64],[-3.23,-1.29],[-2.31,-1.45],[2.36,-1.45],[3.441,-1.07],[4.46,-.14],[4.46,.14],[3.441,1.07],[2.36,1.45],[-2.31,1.45],[-3.23,1.29],[-4.24,.64]]
 const edge=(i,h,f=1)=>{
  const [x,z]=hull[i%hull.length];return [x*f,h+Math.max(0,x-2.29)**2*.047,z*f]
 }
 for(let i=0;i<hull.length;i++){
  const strips=[[-2.14,.61,rust],[-1.43,.861,denim],[-.73,.98,teal],[-.514,.987,mint],[-.429,1,ink],[-.204,1,wood],[-.09,.999,old?reed:lemon],[-.039,.999]]
  for(let j=0;j<strips.length-1;j++){
   const [h,r,c]=strips[j],[h2,r2]=strips[j+1]
   F(vessel,[edge(i,h,r),edge(i+1,h,r),edge(i+1,h2,r2),edge(i,h2,r2)],c)
  }
  const a=edge(i,-.039,.999),b=edge(i+1,-.039,.999)
  F(vessel,[[0,-.039,0],a,b],wood)
  R(vessel,a,b,.044,gold,6)
 }
 for(let j=0;j<21;j++)B(vessel,.053,-.032,-1.242+j*.124,4.417,.017,.117,j%4===0?copper:wood)
 const deck=G(vessel,0,-.021,0)
 for(let i of side){
  for(let k=0;k<2;k++){
   const x=(1.576+k*.526)*i
   B(deck,x,1.082,1.164,.064,2.216,.062,reed)
   B(deck,x,1.116,-1.079,.062,2.218,.071,teal)
  }
  B(deck,i*1.837,.489,1.182,.539,.935,.062,mint)
  B(deck,i*1.911,.994,1.177,.733,.054,.065,reed)
  B(deck,i*1.242,.479,1.289,.719,.862,.073,teal)
  R(deck,[i*.593,.002,1.332],[i*.593,1.222,1.332],.033,reed,8)
  R(deck,[i*.593,1.222,1.332],[i*1.752,.979,1.22],.033,reed,8)
  B(deck,2.847*i,.311,1.073,1.401,.524,.142,teal)
  R(deck,[i*1.991,1.093,1.217],[i*3.424,.904,.998],.047,reed)
  for(let k=0;k<3;k++){
   R(deck,[i*(2.125+.586*k),.565,1.156],[i*(2.125+.586*k),1.072-.076*k,1.157-.081*k],.031,teal)
  }
  for(let x of [1.412,2.102,3.1]){
   const a=x<2.4?1.51:1.234
   O(deck,x*i,-.532,a,.274,.079,black,16)
   cable(deck,[x*i-.175,.68,a-.132],[x*i-.075,-.303,a],.015,3,bean,.019)
   cable(deck,[x*i+.169,.68,a-.129],[x*i+.067,-.294,a],.012,3,bean,.019)
  }
 }
 B(deck,-.036,2.172,0,5.391,.129,2.804,teal)
 B(deck,-.046,2.039,1.356,5.423,.193,.116,reed)
 B(deck,-.077,1.884,1.36,5.344,.116,.102,teal)
 B(deck,-.47,1.051,-1.148,4.216,1.792,.096,teal)
 B(deck,-.47,1.34,-1.063,4.176,1.022,.092,black)
 B(deck,-.47,.261,-.702,4.094,.489,.76,spruce)
 B(deck,-.47,.501,-.702,4.091,.066,.754,bean)
 for(let j=0;j<6;j++)B(deck,-2.18+j*.651,1.36,-.985,.582,.882,.076,j%2?dusk:cadet)
 B(deck,2.224,1.034,-.058,.291,2.071,2.304,teal)
 B(deck,2.38,1.471,-.033,.05,1.122,2.126,black)
 B(deck,2.416,1.523,-.046,.038,.899,1.915,slate)
 B(deck,2.43,1.442,-.043,.018,.044,2.081,bean)
 R(deck,[2.332,1.647,0],[3.147,.854,0],.037,teal)
 B(deck,3.021,.411,0,.405,.845,1.911,spruce)
 B(deck,3.254,.702,0,.073,.103,1.916,lemon)
 B(deck,-2.577,1.133,-.052,.173,2.271,1.97,teal)
 B(deck,-2.617,1.417,1.066,.121,.88,.15,reed)
 C(deck,-1.821,2.595,-.692,.221,.328,.872,black,9)
 C(deck,-1.821,2.726,-.692,.259,.266,.094,rust,9)
 C(deck,-1.821,3.039,-.692,.263,.247,.097,ink,9)
 C(deck,.548,3.077,0,.034,.057,1.854,reed,7)
 R(deck,[.081,3.691,0],[1.123,3.691,0],.037,black,6)
 E(deck,.549,4.007,0,.095,.152,.094,lemon,8)
 halo(deck,.542,4.093,0,1.563)
 cable(deck,[-2.652,2.183,.362],[.548,3.92,0],.109,12,ink)
 cable(deck,[.548,3.92,0],[2.548,2.183,-.461],.084,15,ink)
 for(const i of side){
  dome(deck,i*1.121,1.87,.111,2.202)
  B(deck,i*1.648,.465,1.338,.111,.617,.062,rust)
 }
 label(deck,1.871,2.073,1.417,1.007,.237,'08',ink,reed)
 // a cotton buoy tied clear of the passenger opening
 O(deck,-1.389,.76,1.44,.283,.071,rust,19)
 for(let j=0;j<4;j++){
  const a=G(deck,-1.389,.76,1.441)
  a.rotation.z=half*j
  B(a,0,.286,0,.088,.126,.15,reed)
 }
 // Kinematic waves are deliberately tiny, with the glints remaining at
 // the global water plane rather than rotating with the boat.
 const wake=live(S)
 for(let j=0;j<150;j++){
  const x=-3.7-r()*6.814
  patch(wake,x,.001*r(),(r()-.5)*(.66-x*.093),r()*.431+.11,.047,r()<.36?reed:mint)
 }
 // Same coordinates and taper as the promenade light. The paint is sun-
 // bleached where the skirt faces the water; steel ribs protect the glass.
 function headland(){
  const lamp=G(S,-3.4,0,.89)
  C(lamp,0,.937,0,.24,.42,1.874,'#ded8be',20)
  for(let j=0;j<3;j++)C(lamp,0,j*.52+.34,0,.381-.05*j,.403-.05*j,.223,rust,20)
  C(lamp,0,.069,0,.422,.455,.137,cadet,20)
  C(lamp,0,1.929,0,.47,.36,.156,ink,18)
  C(lamp,0,2.214,0,.24,.24,.518,'#f2c677',18)
  C(lamp,0,2.62,0,.03,.46,.36,rust,16)
  for(let i=0;i<8;i++){
   const x=.249*sin(i*pi*.25),z=.249*cos(i*pi*.25)
   C(lamp,x,2.22,z,.011,.013,.464,ink,6)
   C(lamp,x*1.691,.151,z*1.691,.016,.018,.06,steel31,6)
  }
  for(let y of [2.01,2.446])C(lamp,0,y,0,.284,.284,.049,ink,20)
  // Riveted access cover follows the taper. The cold side of the cover is
  // picked out with a single worn edge rather than a second bright paint.
  const shadow=[]
  for(let j=0;j<20;j++)shadow.push([sin(j*pi/10)*.56-.074,.0018,cos(j*pi/10)*.515+.039])
  F(lamp,shadow,'#1b2d3a')
  const cover=G(lamp,0,.611,0,1.16)
  const hatch=G(cover,0,0,.362)
  hatch.rotation.x=-.097
  B(hatch,0,0,0,.247,.505,.055,ink)
  B(hatch,0,.003,.031,.234,.478,.026,steel31)
  B(hatch,0,.006,.043,.189,.433,.024,spruce)
  for(const i of side){
   B(hatch,-.111,i*.132,.063,.038,.063,.03,brass31)
   C(hatch,-.113,i*.132,.079,.013,.013,.083,steel31,7)
   for(const j of side)C(hatch,.088*i,j*.211,.058,.009,.009,.014,gold,7).rotation.x=half
  }
  for(let i=0;i<3;i++)B(hatch,0,.133-i*.037,.058,.113,.009,.013,black)
  B(hatch,.076,-.077,.061,.036,.079,.018,brass31)
  R(hatch,[.062,-.079,.088],[.102,-.079,.088],.008,black,7)
  for(let i=0;i<18;i++){
   const t=i*pi/9
   const g=G(lamp,0,0,0,t)
   C(g,0,1.915,.439,.012,.012,.031,brass31,7).rotation.x=half
   if(i%2===0){
    R(g,[0,1.889,.406],[0,1.627,.249],.017,teal,7)
    B(g,0,1.629,.263,.049,.051,.034,steel31)
   }
   if(i%3===0){
    const conduit=G(g,0,1.244,.303)
    conduit.rotation.x=-.095
    R(conduit,[0,-.47,0],[0,.54,0],.005,bean,6)
    for(let q of [-.235,.197])B(conduit,0,q,0,.034,.051,.023,steel31)
   }
  }
  for(let y of [1.537,1.822,1.884,1.997,2.461]){
   const radius=y===1.537?.282:y===1.822?.268:y===2.461?.417:.471
   C(lamp,0,y,0,radius,radius+.005,.023,y===1.997?brass31:teal,18)
  }
  for(let i=0;i<8;i++){
   const g=G(lamp,0,0,0,i*pi/4)
   R(g,[0,2.43,.459],[0,2.78,.039],.012,brass31,6)
   C(g,0,2.236,.252,.016,.016,.082,steel31,8)
  }
  E(lamp,0,2.801,0,.043,.047,.043,brass31)
  halo(lamp,0,2.23,.273,3.5)
  const lens=live(lamp)
  C(lens,0,2.216,0,.242,.242,.393,'#ffefba',18)
  halo(lens,.28,2.21,.12,4.7)
  // The rail ends turn back into the block, the path home remains open.
  rail(-7.662,.18,3.24,.18)
  rail(-7.662,.18,-7.662,3.134);rail(3.24,.18,3.24,3.134)
  for(const x of [-6.7,-4.85,-1.86,.65,2.11]){
   C(S,x,.115,.421,.107,.143,.23,ink,9)
   C(S,x,.234,.421,.131,.149,.036,reed,9)
  }
  for(let i=-12;i<=11;i++){
   const p=G(S,i*1.1,0,17)
   B(p,0,-.2,-5.987,1.09,.368,12.11,slate)
   B(p,0,1.68,.71,1.092,3.36,1.475,i%4?cadet:denim)
   B(p,0,3.43,.723,1.109,.199,1.812,teal)
   B(p,0,1.818,-.045,.896,1.246,.071,i%3?ink:gold)
   B(p,0,1.885,-.084,.035,1.303,.03,denim)
   B(p,0,1.785,-.091,.933,.043,.029,denim)
   B(p,0,1.123,-.047,.94,.081,.156,denim)
   B(p,0,.019,-8.12,1.07,.039,.349,bean)
  }
  // The low dry side of the wall. On the seaward side the blocks extend
  // below the tide. Every return is tied into the quay at y = 0.
  for(const i of side){
   const x=i<0?-7.757:3.335
   for(let j=0;j<15;j++){
    const w=1.125+i*.06
    B(S,x+i*.216,.076,.876+j*1.071,.421,.167,w,slate)
    if(j%3===0)B(S,x+i*.217,.176,.873+j*1.071,.425,.064,.256,reed)
   }
  }
  return lens
 }
 // The rowlocks are worn lower on one side. Nobody is in the punt. One
 // oar lies diagonally over the thwarts and the other is worn almost bare.
 function punt(x,z){
  const skiff=live(S,x,-1.598,z,-.133)
  const edge=(i,y,scale)=>{
   const u=i*pi/11
   return [sin(u)*1.723*scale,y+.095*sin(u)**4,cos(u)*.54*scale]
  }
  for(let j=0;j<22;j++){
   const a=edge(j,.342,1),b=edge(j+1,.342,1),c=edge(j,.247,.936),d=edge(j+1,.247,.936)
   const floor=edge(j,.081,.817),next=edge(j+1,.081,.817)
   F(skiff,[edge(j,-.236,.57),edge(j+1,-.236,.57),d,c],spruce)
   F(skiff,[c,d,b,a],j%6?teal:sea)
   F(skiff,[[0,.08,0],floor,next],j%3?umber:wood)
   R(skiff,a,b,.023,reed,6)
  }
  for(const i of side){
   B(skiff,i*.683,.269,0,.235,.054,.929,wood)
   B(skiff,i*.683,.183,0,.17,.197,.036,umber)
   O(skiff,i*.24,.393,i*.531,.041,.009,steel31,12)
   C(skiff,i*.24,.354,i*.531,.009,.012,.072,copper,6)
   const paddle=G(skiff,0,.318,i*.145,.095)
   if(i<0)paddle.rotation.y+=pi
   R(paddle,[-1.283,0,0],[.651,0,0],.024,copper,9)
   R(paddle,[-1.21,0,0],[-1.146,0,0],.029,i>0?reed:rust)
   R(paddle,[-1.106,0,0],[-1.066,0,0],.029,reed)
   B(paddle,.93,0,0,.614,.041,.132,wood)
   B(paddle,1.147,0,0,.056,.043,.133,reed)
  }
  return skiff
 }
 const steel31='#839699',brass31='#a87743'
 const beacon=old?null:headland()
 const skiff=punt(old?.881:-4.89,-5.02)
 const lineEnd=live(S,old?.78:-4.85,.201,.421)
 // The tether is collinear with the bollard and low ring. Its length is
 // recomputed at each water level so the painter never floats detached.
 C(lineEnd,0,.5,0,.011,.014,1,bean,6)
 const target=new THREE.Vector3(),axis=new THREE.Vector3(0,1,0)
 function current(t,reduce){
  const wave=reduce?0:sin(t*.728)+.34*sin(t*1.78)
  skiff.position.y=-1.598+.038*wave
  skiff.rotation.x=.021*wave
  skiff.rotation.z=reduce?0:.015*sin(t*.844)
  skiff.updateMatrixWorld(true)
  target.set(.24,.393,.531).applyMatrix4(skiff.matrixWorld).sub(lineEnd.position)
  lineEnd.scale.y=target.length()
  lineEnd.quaternion.setFromUnitVectors(axis,target.normalize())
  if(beacon)beacon.visible=reduce||cos(t*.677-.95)>.088
 }
 function update(t,view,reduce){
  const tide=ramp(9.38,4.78,view.z),lift=reduce?0:.018*sin(.91*t)
  overlap(tide,t)
  current(t,reduce)
  if(cloth){cloth.rotation.x=reduce?-.18:-.19+.185*sin(t*3.4)+.068*cos(t*6.3);cloth.rotation.z=reduce?-.06:-.118+.081*sin(t*2.3)}
  if(old){
   vessel.position.set(apiWrap(t*1.55-10,268),lift,-11.64)
   vessel.visible=tide>(gl?.07:.5)
  }else{
   // A regular sailing crosses the gap. It never docks and has no event
   // tied to it. The next boat is visible if the player decides to stay.
   const {x,z,yaw}=breakwaterFerry32(t)
   vessel.position.set(x,lift,z)
   vessel.rotation.y=yaw
   wake.rotation.y=vessel.rotation.y
   vessel.visible=true
  }
  wake.visible=vessel.visible
  if(wake.visible)wake.position.set(vessel.position.x,-1.561,vessel.position.z)
  if(!reduce)for(let j=0;j<sparks.length;j++){
   const k=sparks[j];k.scale.x=(j<7?1+.005*sin(t+j):.95+.161*sin(t*.878+j))
   k.scale.z=1+.031*sin(.641*t+j*.815)
  }
  return {tide,ferryDX32:vessel.position.x-view.x,ferryDZ32:vessel.position.z-view.z}
 }
 return {pavement,update,expose(past){present.visible=!past;wake.visible=vessel.visible=past},dispose(){mist?.dispose();for(const paper of sheets)paper.dispose()}}
}

// A walk through the passage or a seat on the breakwater. The bench is
// available throughout the game, including before the first market shift.
function mountReturn3(host,api){
 const {data,id,reduce}=api,old=id==='strait3'
 const room=document.createElement('section')
 room.className='whReturn3'
 room.dataset.place=id
 room.dataset.reached=data.done?'yes':'no'
 room.innerHTML='<canvas tabindex="0"></canvas><div class="returnStick3" hidden><i></i></div><button class="returnLook3" type="button" aria-label="Look under the bench" hidden></button><button class="returnBack3" type="button"></button>'
 host.replaceChildren(room)
 const leave=room.querySelector('.returnBack3')
 const eyeMark=room.querySelector('.returnLook3'),stick=room.querySelector('.returnStick3')
 activityTools22(leave,api)
 eyeMark.innerHTML=reach22('look')
 if(!old){leave.setAttribute('aria-label','Stand up');leave.title='Stand up · Esc'}
 let canvas=room.querySelector('canvas')
 canvas.setAttribute('aria-label',old?'Walk to the old landing. WASD to walk, drag to look, E to lean down.':'Drag to look across the water. Escape or E to stand up.')
 const scene=new THREE.Scene(),eye=new THREE.PerspectiveCamera(61,1,.026,248)
 // Avoid running the GPU post-process through a software rasterizer.
 // On these machines the same 3D meshes run much faster in softPier.
 let gl=canvas.getContext('webgl2',{alpha:false,antialias:false,failIfMajorPerformanceCaveat:true})
 const debug=gl?.getExtension('WEBGL_debug_renderer_info')
 if(debug&&/swiftshader|llvmpipe|software/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL))){
  gl.getExtension('WEBGL_lose_context')?.loseContext()
  const cpu=canvas.cloneNode(false)
  canvas.replaceWith(cpu);canvas=cpu;gl=null
 }
 const renderer=gl?new THREE.WebGLRenderer({canvas,context:gl}):null
 const pass=gl?inkPass(renderer):softPier(canvas)
 const shop=printShop(1,scene),place=laterPlace3(shop,old,!!gl,null,!!data.meal)
 shop.bake()
 // The software ink pass has no per-mesh alpha. When the old quay
 // overlaps the filled road, draw two exposures from the exact same eye.
 const exposure=!gl&&old?document.createElement('canvas'):null
 function render(tide){
  const blending=exposure&&tide>.004&&tide<.996
  if(blending){
   if(exposure.width!==canvas.width||exposure.height!==canvas.height){
    exposure.width=canvas.width;exposure.height=canvas.height
   }
   place.expose(false)
   pass.draw(scene,eye)
   exposure.getContext('2d').drawImage(canvas,0,0)
   place.expose(true)
  }
  pass.draw(scene,eye)
  if(blending){
   const g=canvas.getContext('2d')
   g.save();g.globalAlpha=1-tide;g.drawImage(exposure,0,0);g.restore()
  }
 }
 let w=0,h=0
 function size(){
  w=room.clientWidth||innerWidth;h=room.clientHeight||innerHeight
  eye.aspect=w/h;eye.fov=old?(eye.aspect<1?74:63):86
  eye.updateProjectionMatrix()
  const pixels=gl?2440000:343000
  const scale=Math.min(devicePixelRatio||1,Math.sqrt(pixels/(w*h)))
  const W=Math.max(2,Math.round(w*scale)),H=Math.max(2,Math.round(h*scale))
  renderer?.setSize(W,H,false);pass.resize(W,H)
 }
 size()
 const view=old?{x:0,z:12.51,yaw:-.062,pitch:-.124}:{x:-.745,z:2.159,yaw:w<h?-1.005:-.942,pitch:-.125}
 if(Number.isFinite(data.yaw)&&Number.isFinite(data.pitch)){
  view.yaw=data.yaw;view.pitch=data.pitch
  if(old&&place.pavement(data.x,data.z)&&data.z<14.73){view.x=data.x;view.z=data.z}
 }
 const keys=new Set,at=new THREE.Vector3()
 // Resume a live sitting after reload. A fresh visit starts at the bench.
 let t=old?0:Math.max(0,Number.isFinite(data.second)?data.second:0),reading=false
 let last=0,raf,cleaned=false,touch,drag,walkX=0,walkY=0,lastSave=0
 const clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
 function store(){
  Object.assign(data,view)
  if(!old)data.second=t
 }
 function finish(){
  if(data.done)return
  room.dataset.reached='yes'
  data.done=true;store();api.complete()
 }
 function close(){
  if(reading)return lower(false)
  store();api.exit()
 }
 function still(){
  keys.clear();drag=null;touch=null;walkX=walkY=0;stick.hidden=true
  last=0
 }
 function lower(yes){
  if(yes&&(!old||eyeMark.hidden))return
  reading=yes
  if(yes)finish()
  still();eyeMark.hidden=true;canvas.focus({preventScroll:true})
  leave.setAttribute('aria-label',reading?'Stand up':'Leave')
 }
 function action(){
  if(old)return lower(!reading)
  close()
 }
 leave.onclick=close
 eyeMark.onclick=action
 function keyboard(e){
  if(e.ctrlKey||e.metaKey||e.altKey)return
  const k=e.key.toLowerCase()
  if(!['w','a','s','d','z','shift','e','i','k','escape',' ','enter','arrowup','arrowdown','arrowleft','arrowright'].includes(k))return
  if((k===' '||k==='enter')&&e.target.tagName==='BUTTON')return
  e.stopImmediatePropagation();e.preventDefault()
  if(e.type==='keyup')return keys.delete(k)
  if(e.repeat)return
  if(k==='escape')return close()
  if(k==='e'||k===' '||k==='enter')return action()
  if(reading)lower(false)
  keys.add(k)
 }
 function press(e){
  if(e.button!==0)return
  if(reading){lower(false);return}
  canvas.focus({preventScroll:true})
  canvas.setPointerCapture(e.pointerId)
  const p={id:e.pointerId,x:e.clientX,y:e.clientY,travel:0}
  if(old&&e.pointerType!=='mouse'&&p.x<w*.46&&!touch){
   touch=p
   Object.assign(stick.style,{left:p.x+'px',top:p.y+'px'})
   stick.firstChild.style.transform='none';stick.hidden=false
  }else drag=p
 }
 function move(e){
  if(touch?.id===e.pointerId){
   const x=e.clientX-touch.x,y=e.clientY-touch.y,scale=1/Math.max(48,Math.hypot(x,y))
   walkX=x*scale;walkY=-y*scale
   stick.firstChild.style.transform='translate('+walkX*31+'px,'+(-walkY*31)+'px)'
  }else if(drag?.id===e.pointerId){
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y
   drag.x=e.clientX;drag.y=e.clientY;drag.travel+=Math.hypot(dx,dy)
   if(!dx&&!dy)return
   view.yaw-=dx/Math.max(220,Math.min(w*.66,h*.9));view.pitch-=dy/Math.max(212,h*.86)
  }
 }
 function up(e){
  if(touch?.id===e.pointerId){touch=null;walkX=walkY=0;stick.hidden=true}
  if(drag?.id===e.pointerId){
   drag=null
  }
 }
 function stride(dt){
  const key=k=>keys.has(k)?1:0
  const yaw=key('arrowright')-key('arrowleft')+(!old?key('d')-key('a'):0)
  const pitch=key('i')-key('k')+(!old?key('w')-key('s')+key('arrowup')-key('arrowdown'):0)
  view.yaw+=yaw*dt*1.72
  view.pitch=clamp(view.pitch+pitch*dt*1.23,-1.28,1.18)
  if(!old||reading)return
  let dx=key('d')-key('a')+walkX,dz=key('w')+key('arrowup')-key('s')-key('arrowdown')+walkY
  const speed=(key('shift')?3.87:key('z')?.95:2.29)*dt/Math.max(1,Math.hypot(dx,dz))
  const c=Math.cos(view.yaw),s=Math.sin(view.yaw),steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)*speed/.041))
  const x=(dx*c+dz*s)*speed/steps,z=(dx*s-dz*c)*speed/steps
  for(let i=0;i<steps;i++){
   if(place.pavement(view.x+x,view.z))view.x+=x
   if(place.pavement(view.x,view.z+z))view.z+=z
  }
 }
 function frame(now){
  if(cleaned)return
  raf=requestAnimationFrame(frame)
  if(document.hidden){last=0;return}
  const dt=last?Math.max(0,Math.min(.24,(now-last)/1000)):0
  last=now;t+=dt
  stride(dt)
  if(old&&view.z>14.89){
   Object.assign(view,{x:0,z:12.51,yaw:-.062,pitch:-.124})
   return close()
  }
  const {tide,ferryDX32,ferryDZ32}=place.update(t,view,reduce)
  const dist=Math.hypot(view.x+.821,view.z-2.121)
  if(old&&dist<1.52)finish()
  if(reading){
   eye.position.set(-.371,.185,1.822);eye.lookAt(-.751,.076,2.013)
  }else{
   eye.position.set(view.x,old?1.531+Math.max(0,view.z-4.67)*.018:1.147,view.z)
   eye.rotation.set(view.pitch,-view.yaw,0,'YXZ')
  }
  eye.updateMatrixWorld()
  if(old&&!reading){
   at.set(-.794,.724,2.432).project(eye)
   const seen=at.z>0&&at.z<1&&Math.abs(at.x)<1.07&&at.y<1
   eyeMark.hidden=dist>3.429||!seen
   if(!eyeMark.hidden){
    eyeMark.style.left=clamp((at.x+1)*w/2,29,w-29)+'px'
    eyeMark.style.top=clamp((1-at.y)*h/2,34,h-81)+'px'
   }
  }
  if(!api.muted){
   const pose=old?{x:18-view.z,z:1-view.x,yaw:view.yaw+Math.PI/2}:
    {x:.38,z:-29.45,yaw:view.yaw,quay32:true,shoreSeconds:t,ferryDX32,ferryDZ32}
   window.HarborSound?.roam({room:'street',...pose,minute:api.minute,gate:false,walking:old,dt})
  }
  if(t-lastSave>=2.5){lastSave=t;store();api.save()}
  render(tide)
 }
 const controls=[[window,'resize',size],[window,'blur',still],[document,'visibilitychange',still],
  [document,'keydown',keyboard],[document,'keyup',keyboard],[canvas,'pointerdown',press],
  [canvas,'pointermove',move],[canvas,'pointerup',up],[canvas,'lostpointercapture',up],[canvas,'pointercancel',up]]
 for(const [el,event,fn] of controls)el.addEventListener(event,fn,true)
 window.HarborSound?.resetStride?.()
 canvas.focus({preventScroll:true})
 raf=requestAnimationFrame(frame)
 return ()=>{
  cleaned=true;store();cancelAnimationFrame(raf)
  for(const [el,event,fn] of controls)el.removeEventListener(event,fn,true)
  window.HarborSound?.resetStride?.()
  place.dispose();shop.dispose();renderer?.dispose();renderer?.forceContextLoss()
 }
}

// Parent origin = the paving directly under the seat. The recovered bench
// faces local +Z, with a smaller replacement board on the breakwater.
function paintKit3(H,parent){
 laterPlace3(H,false,false,parent)
}
