// Each coin-op has its own drawing and physics. An isolated cabinet receives
// a copy of the local engine and a view of the mechanisms in millimetres.
function workshop33(kind,face,reduce,night){
 const pin=kind==='pins',cap=kind==='caps',crane=kind==='crane'
 const W=face.width/2,H=face.height/2,body=document.body
 body.dataset.cab=kind
 const paper=document.createElement('style')
 paper.textContent=`
 html,body{background:#142630!important;color:#efe7ca!important;overflow:hidden;width:100%;height:100%;margin:0;padding:0}
 body{display:flex!important;align-items:center!important;justify-content:center!important;font-family:Georgia,serif}
 canvas.room33,canvas.glass33{position:fixed!important;inset:0!important;padding:0!important;pointer-events:none!important;width:100vw!important;height:100dvh!important;max-width:none!important;max-height:none!important;border:0!important;outline:0!important;box-shadow:none!important;margin:0!important;border-radius:0!important}
 canvas.glass33{z-index:1}
 body main{position:relative;z-index:2;display:flex;align-items:center;justify-content:center;flex-direction:column;padding:0!important;gap:0;max-width:none;width:auto;min-width:0;min-height:0;margin:0;box-shadow:none;filter:none;background:transparent;isolation:isolate}
 body main canvas{display:block;max-width:none;max-height:none;min-width:0;min-height:0;box-shadow:none;border:0;outline:none;margin:0;touch-action:none;border-radius:0}
 body.physical33 main canvas{opacity:0}
 body main canvas:focus-visible{outline:none}
 body main:has(canvas:focus-visible):after{content:'';position:absolute;height:3px;bottom:-1px;left:35%;right:35%;background:#fdce86}
 main button{cursor:pointer;color:#ffebc1;border:none;background:transparent;font:600 14px/1.2 Georgia,serif;padding:8px 15px;letter-spacing:.02em;text-shadow:0 1px 3px #09191f}
 main button:hover{color:white}
 main button:focus-visible{outline:2px dashed #ffda88;outline-offset:-1px}
 main header:empty{display:none}
 body[data-cab=crane] main canvas{width:min(94vw,calc((100dvh - 138px)*1.505),1060px)}
 body[data-cab=caps] main canvas{width:min(97vw,calc((100dvh - 159px)*1.31),1160px)}
 body[data-cab=pins] main canvas{width:min(96vw,calc((100dvh - 100px)*.76),760px)}
 body[data-cab=caps] main header{width:94%;display:flex;align-items:center;justify-content:space-between;padding:2px 4px;margin:0;border:0;transform:translateY(5px)}
 body[data-cab=caps] h1{font:italic bold clamp(23px,4.4vw,39px)/1 Georgia,serif;letter-spacing:-.04em;color:#f8e6b9;text-shadow:1px 2px #0d292d}
 body[data-cab=caps] header button{border:1px solid #b8a78380;border-radius:2px;background:#193e42ed;color:#f3e4c2;min-height:38px;padding:7px 14px;font:15px Georgia,serif;transform:rotate(-2deg)}
 main p,main output,main footer,main div.line{font:14px/1.35 Georgia,serif;text-shadow:0 2px 3px #081719;color:#ece4c9;margin:0;min-height:0}
 body[data-cab=caps] main p{align-self:flex-start;padding-left:4%;font-size:15px;margin:.5em 0 0}
 body[data-cab=caps] main .line{position:relative;width:88%;margin-top:-3px;display:flex;align-items:center;justify-content:space-between;min-height:24px}
 #state,#status,#strength{font-size:16px;color:#ffe6ae;min-height:0}
 main footer{display:flex;align-items:center;justify-content:space-between;gap:18px;width:88%;padding:0;flex-wrap:nowrap;text-align:left}
 main footer small,#help,main footer b{color:#d9e4dc;font:14px/1.24 Georgia,serif}
 main footer button{align-self:center;padding:6px 3px;min-height:39px;white-space:nowrap;flex:none}
 body[data-cab=crane] main nav{position:relative;display:flex;justify-content:center;gap:clamp(12px,4vw,58px);padding:11px 0 18px;width:94%;margin:-7px auto 12px;background:linear-gradient(170deg,#658e82,#365760 42%,#25414a);border-radius:4px;border-top:2px solid #a5bc95;box-shadow:0 4px #102a32,0 9px #182b30,0 13px #07181d,0 21px 21px #08141bb5}
 body[data-cab=crane] main nav button{min-height:39px;height:39px;min-width:59px;width:16%;max-width:86px;outline-offset:4px;padding:0;font:700 20px/1 Arial;color:#11383d;text-shadow:0 1px #d8dbae;border-radius:50%;background:radial-gradient(ellipse at 28% 14%,#def4dc,#8fc3b4 58%,#47837e);box-shadow:inset 0 2px #faedbfa6,0 5px #376867,0 9px 0 4px #0e242e;transform:translateY(-4px)}
 body[data-cab=crane] main nav #go{background:radial-gradient(ellipse at 35% 10%,#ffedb7,#ecb56b 60%,#c27141);box-shadow:inset 0 2px #fcedbfa6,0 5px #965333,0 9px 0 4px #10242a}
 body[data-cab=crane] main nav button:is(:active,.down){transform:translateY(2px);box-shadow:0 3px 0 4px #0a262d!important}
 body[data-cab=crane] main output{position:absolute;bottom:35px;padding:3px 14px;background:#102731db}
 body[data-cab=crane] main output:empty{display:none}
 body[data-cab=pins] main footer{width:86%;min-height:42px}
 body[data-cab=pins] main #status{margin-top:2px;font-size:16px;min-height:18px}
 body[data-cab=pins] main #instruction{color:#e1d9c2;font-size:14px;min-height:16px}
 body[data-cab=pins] main #ghost{border:1px solid #d6c79f70;padding:7px 17px;background:#142e36cc}
 body.fallback33 main canvas{border-radius:2%;box-shadow:0 3px 0 #c69561,0 11px #3f3028,0 19px #152b32,0 27px 25px #020a12c4}
 body.fallback33[data-cab=caps] main .line{margin-top:23px}
 body.fallback33[data-cab=caps] main canvas{width:min(94vw,calc((100dvh - 187px)*1.30),1080px)}
 body.fallback33[data-cab=pins] main #status{margin-top:23px}
 body.fallback33[data-cab=pins] main canvas{width:min(93vw,calc((100dvh - 124px)*.76),700px)}
 body.fallback33[data-cab=crane] main nav{margin-top:14px}
 body.fallback33[data-cab=crane] main canvas{width:min(93vw,calc((100dvh - 160px)*1.50),1010px)}
 @media(max-height:520px) and (min-width:540px){
 body main{display:grid;grid-template-columns:auto minmax(146px,21vw);grid-template-rows:1fr auto auto auto 1fr;gap:4px 15px}
 body main canvas{grid-area:1/1/6/2}
 body[data-cab=crane]:is(.physical33,.fallback33) main canvas{width:min(68vw,calc(140dvh - 20px))}
 body[data-cab=caps]:is(.physical33,.fallback33) main canvas{width:min(66vw,calc(131dvh - 27px))}
 body[data-cab=pins]:is(.physical33,.fallback33) main canvas{width:min(53vw,calc(76dvh - 14px))}
 body[data-cab=caps] main{gap:3px 5vw}
 body[data-cab=caps] main header h1{font-size:clamp(19px,3.25vw,32px);white-space:nowrap}
 body[data-cab=caps] main header{grid-area:1/2;align-self:end;display:block;text-align:left}
 body[data-cab=caps] main header button{margin-top:8px}
 body.fallback33[data-cab=caps] main .line{margin-top:3px}
 body[data-cab=caps] main :is(p,footer,header,.line){filter:drop-shadow(0px 1px 2px #061e24)}
 body[data-cab=caps] main p{grid-area:2/2}
 body[data-cab=caps] main .line{grid-area:3/2;display:block;margin:6px 0 0 6px}
 body[data-cab=crane] main nav{grid-area:2/2;display:flex;gap:10px;padding:9px 7px 15px 7px;width:100%}
 body[data-cab=crane] main nav button{min-width:38px;width:28%;height:33px;min-height:33px}
 body[data-cab=crane] main output,body[data-cab=pins] main #status{grid-area:3/2;position:static;max-width:100%;font-size:14px}
 body[data-cab=pins] main #instruction{grid-area:2/2}
 body main footer{grid-area:4/2;display:block;width:100%;text-align:center;align-self:start}
 body[data-cab=caps] main footer{text-align:left;padding-left:6px}body[data-cab=caps] header button{min-height:32px}
 body[data-cab=caps] main p{font-size:clamp(11px,1.6vw,14px);margin-top:6px;max-width:100%;text-wrap:balance}body[data-cab=caps] main .line{margin-top:2px}
 #help{font-size:13px}
 }
 @media(max-width:500px){main footer small,#help,main footer b{font-size:12px}main footer{gap:8px}#state,#strength,#status{font-size:14px}body[data-cab=crane] main nav{padding:9px 0 16px}}
 `
 document.head.appendChild(paper)
 const room=document.createElement('canvas'),glass=document.createElement('canvas')
 room.className='room33';glass.className='glass33'
 body.append(room,glass)
 function roomPaint(){
  const c=room.getContext('2d'),w=innerWidth,h=innerHeight,k=Math.min(devicePixelRatio,1.65)
  room.width=w*k;room.height=h*k;c.scale(k,k)
  let seed=7359
  const r=()=>((seed=seed*16807%2147483647)/2147483647)
  function rect(x,y,a,b,col){c.fillStyle=col;c.fillRect(x,y,a,b)}
  function line(ps,color,n=1){c.strokeStyle=color;c.lineWidth=n;c.beginPath();for(const [x,y] of ps)c.lineTo(x,y);c.stroke()}
  function shade(x,y,R,color){let g=c.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,color);g.addColorStop(1,'transparent');rect(x-R,y-R,2*R,2*R,g)}
  const s=Math.max(.68,Math.min(w/880,h/560)),rim=h*(cap?.29:.66)
  const sky=c.createLinearGradient(0,0,0,h);sky.addColorStop(0,night?'#253848':'#628088');sky.addColorStop(.7,'#a3a68e');sky.addColorStop(1,'#274349');rect(0,0,w,h,sky)
  const far=Math.ceil(w/(56*s))
  for(let i=0;i<=far;i++){
   let x=i*56*s,y=h*(.03+r()*.4),f=night?'#192b36':'#3d5961'
   rect(x,y,58*s,h,f);rect(x,y,5*s,h,'#203642');rect(x+4*s,y-4*s,17*s,4*s,'#293d45')
   for(let v=y+9*s;v<rim;v+=18*s)for(let j=0;j<4;j++){
    const u=x+(10+j*11)*s
    rect(u,v,7*s,11*s,r()<(night?.26:.083)?'#f5cc8d':'#304b57')
    rect(u-1,v+8*s,9*s,2*s,'#263a43')
   }
  }
  // Receding timber along the window sill. A different stall surrounds each game.
  rect(0,rim,w,h-rim,cap?'#4c473b':'#394241')
  for(let i=-18;i<=18;i++){
   let x=w*.5+i*w/15
   line([[x,rim],[w*.5+(x-w*.5)*2.5,h]],'#151d20',2*s)
   for(let j=0;j<38;j++){
    const y=r()*(h-rim),dx=(i+r())*w/15
    line([[w*.5+dx*(1+1.5*y/(h-rim)),rim+y],[w*.5+dx*(1+1.5*(y+32)/(h-rim)),rim+y+32]],j%3?'#101c242b':'#c9915a1f',s)
   }
  }
  for(const y of [rim-7*s,rim+5*s])rect(0,y,w,7*s,'#142833')
  rect(0,rim-8*s,w,2*s,'#d5ac66')
  for(let i=0;i<5;i++){
   const x=w*(.07+i*.224)
   rect(x-7*s,0,17*s,rim,'#142730');rect(x-6*s,0,3*s,rim,'#426060')
   rect(x+7*s,0,2*s,rim,'#8b8670')
  }
  for(let j=0;j<780;j++){
   let x=r()*w,y=r()*rim
   line([[x,y],[x-1,y+r()*11]],'#b7decf35',r()+.3)
  }
  if(!cap){
   for(const right of [false,true]){
    const u=right?w-.17*w:-.046*w
    rect(u,-20,.218*w,h*1.02,'#192c33')
    const b=u+.020*w
    rect(b,.083*h,.172*w,.72*h,'#081c28')
    rect(b+4,.083*h+7,.169*w,.70*h,right?'#243e42':'#343b41')
    for(let i=0;i<6;i++)rect(b+9*s,.61*h+i*6*s,.128*w,3*s,'#101d25')
    for(let j=0;j<5;j++){
     let x=b+.014*w+j*.032*w,y=h*.249
     rect(x,y,8*s,66*s,j===2?'#d97d45':'#608384')
     rect(x,y+77*s,8*s,10*s,'#23333c')
    }
    rect(b,.071*h,.165*w,3*s,right?'#7edcd2':'#ffd58c')
    shade(b+.083*w,.08*h,.156*w,right?'#7bc0b73b':'#d9804b40')
    rect(b,.485*h,.172*w,.052*h,'#182d34');rect(b,.499*h,.154*w,2*s,'#9d795f')
   }
  }
  shade(w*.22,h*.2,h*.68,'#d4a05b30')
  for(let i=0;i<5100;i++)rect(r()*w,r()*h,r()*1.5,1,r()>.5?'#f3ce8e13':'#0416212b')
  const vign=c.createRadialGradient(w*.5,h*.44,h*.09,w*.5,h*.52,Math.max(h,w)*.72)
  vign.addColorStop(0,'rgba(9,23,28,.11)');vign.addColorStop(.57,'rgba(4,21,28,.42)');vign.addColorStop(1,'rgba(3,12,20,.93)');rect(0,0,w,h,vign)
  rect(0,0,w,h,night?'#0713234c':'#071a242e')
  const band=c.createLinearGradient(0,0,0,h);band.addColorStop(0,'#09172082');band.addColorStop(.24,'#09142109');band.addColorStop(.68,'#07132100');band.addColorStop(1,'#030d17da');rect(0,0,w,h,band)
  const a=face.getBoundingClientRect()
  shade(a.x+a.width/2,a.y+a.height*.86,Math.max(a.width,a.height)*.66,'#071119ed')
 }
 roomPaint();addEventListener('resize',roomPaint)
 const fallback={physical:false,display(){},xy(e){const a=face.getBoundingClientRect();return [(e.clientX-a.left)*W/a.width,(e.clientY-a.top)*H/a.height]}}
 const T=globalThis.THREE
 let renderer
 try{
  const context=glass.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true})||glass.getContext('webgl',{alpha:true,antialias:true})
  if(!context||!T)throw Error('2D fallback')
  renderer=new T.WebGLRenderer({canvas:glass,context,alpha:true,antialias:true})
 }catch{body.classList.add('fallback33');return fallback}
 body.classList.add('physical33')
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(32,1,30,5000)
 const loader=new T.Group();scene.add(loader)
 const D=cap?1180:pin?1590:1370
 cam.position.z=D
 const mat=new Map(),unit=new T.BoxGeometry()
 function finish(c){
  if(c?.isMaterial)return c
  if(!mat.has(c))mat.set(c,new T.MeshPhongMaterial({color:c,specular:0x343733,shininess:26,flatShading:true}))
  return mat.get(c)
 }
 function mesh(g,m,x,y,z,f=loader){const a=new T.Mesh(g,finish(m));a.position.set(x-W/2,H/2-y,z);f.add(a);return a}
 function box(x,y,z,w,h,d,c,parent){const a=mesh(unit,c,x,y,z,parent);a.scale.set(w,h,d);return a}
 function disc(x,y,z,r,depth,c,n=20,base=r){let a=mesh(new T.CylinderGeometry(r,base,depth,n),c,x,y,z);a.rotation.x=Math.PI/2;return a}
 function hoop(x,y,z,r,width,c){return mesh(new T.TorusGeometry(r,width,6,44),c,x,y,z)}
 function glow(c){return new T.MeshBasicMaterial({color:c})}
 function picture(surface){
  const q=new T.CanvasTexture(surface);q.colorSpace=T.SRGBColorSpace;q.minFilter=T.LinearFilter;q.generateMipmaps=false
  return new T.MeshBasicMaterial({map:q,transparent:true,alphaTest:.07,side:T.DoubleSide})
 }
 const light=new T.HemisphereLight(0xe3f6ff,0xc79675,1.69);scene.add(light)
 const sun=new T.DirectionalLight(0xffe4b4,2.14);sun.position.set(-410,530,510);scene.add(sun)
 const sea=new T.DirectionalLight(0x85e7eb,1.1);sea.position.set(400,0,170);scene.add(sea)
 const front=picture(face),surface=mesh(new T.PlaneGeometry(W,H),front,W/2,H/2,.3)
 const pine=cap?'#87573d':pin?'#764533':'#305256',edge=cap?'#483127':'#183139',gold='#bc8a51',iron='#162831',vory='#dbd7af'
 const rail=pin?14:cap?7:12,depth=crane?104:cap?42:75
 box(W/2,H/2,-depth/2-2,W+17,H+17,depth,edge)
 box(W/2,H/2,-depth*.38,W+19,H+19,depth*.61,pine)
 box(W/2,H/2,-depth*.65,W+20,H+20,3,gold)
 box(W/2,H/2,-depth+5,W+18,H+18,9,iron)
 for(const s of [-1,1]){
  let x=W/2+s*(W/2+2),y=H/2+s*(H/2+2)
  box(x,H/2,3,rail,H+14,14,pine);box(x-s*rail*.39,H/2,10.6,2,H+10,3,gold)
  box(W/2,y,3,W+12,rail,13,pine);box(W/2,y-s*rail*.4,10,W+5,2,2,gold)
  for(const p of [9,H*.4,H-9]){disc(x,p,12,3.7,5,gold,10);box(x,p,15,4.5,.9,.35,iron).rotation.z=p}
  if(!crane)for(const p of [11,W-11])box(p,y*.93+17,-depth,27,31,24,iron)
 }
 // The brass strip, routed side and sprung coin bezel have visible depth
 // from the seated eye. Device coordinates remain unchanged on the work plane.
 for(const x of [15,W-15])box(x,H+8,-depth*.39,12,5,depth*.85,gold)
 if(!crane){
  for(let k=0;k<11;k++)box(W*.22+8*k,H+11,-depth*.38,3,3,depth*.32,iron)
  box(W*.78,H+12,-depth*.38,62,3,depth*.43,iron)
  box(W*.78,H+14,-depth*.4,48,3,3,gold)
 }
 const spots=[],buttons=[],tokens=[],pins=[],rightUtensils=[]
 let claw
 function shadow(x,y,r,z=1){
  const q=mesh(new T.CircleGeometry(r,28),new T.MeshBasicMaterial({color:0x071923,opacity:.4,transparent:true,depthWrite:false}),x+3,y+4,z)
  q.renderOrder=1;return q
 }
 function token(x,y,index){
  const ring=disc(x,y,6,25,11,index?'#4fa2ac':'#d89745',22,27),capTex=document.createElement('canvas');capTex.width=128;capTex.height=128
  const c=capTex.getContext('2d');c.translate(64,64);c.fillStyle=index?'#7fc5c0':'#edb950';c.fillRect(-64,-64,128,128)
  function paint(cx,cy,r,col){c.beginPath();c.arc(cx,cy,r,0,Math.PI*2);c.fillStyle=col;c.fill()}
  paint(0,0,57,'#ffe8ae');paint(0,0,53,index?'#286275':'#b54432')
  if(index){paint(-6,-2,32,'#94d1c2');paint(6,-9,29,'#286275');paint(14,-8,5,'#ffe4a8')}
  else{paint(-10,0,24,'#ffe1a1');paint(-18,-5,4,'#71312a');c.beginPath();c.moveTo(8,0);c.lineTo(32,16);c.lineTo(32,-16);c.fillStyle='#ffe1a1';c.fill()}
  const logo=mesh(new T.CircleGeometry(23,36),picture(capTex),x,y,12.3)
  const teeth=[]
  for(let i=0;i<22;i++){
   const t=i*Math.PI/11,a=box(x+Math.cos(t)*25,y+Math.sin(t)*25,5,5,3,9,i%2?'#d9bc80':index?'#376b7a':'#9e5d2f')
   a.rotation.z=-t;teeth.push([a,t])
  }
  tokens.push({ring,logo,teeth,s:shadow(x,y,28)})
 }
 if(cap){
  const x=379,y=299
  shadow(x+7,y+9,76)
  disc(x,y,3,71,5,'#e4d3ad',48,62)
  disc(x,y,7,70,4,'#ede0bd',48,62)
  hoop(x,y,9,65,1.9,'#1d6d6a')
  for(let i=0;i<16;i++){const t=i*Math.PI/8;disc(x+58*Math.cos(t),y+58*Math.sin(t),9.5,1.7,1.9,'#336866',7)}
  disc(x,y,25,44,35,'#ded3af',40,25)
  disc(x,y,45,46,7,'#266961',40,44)
  disc(x,y,52,47,8,'#e4e2bf',40,46)
  hoop(x,y,56,46,2.6,'#fff1cc');disc(x,y,56.1,43,1.6,'#794123',48)
  hoop(x,y,57,40,1.7,'#bb7742')
  const tea=glow('#dca666')
  for(let i=0;i<31;i++){
   const angle=i*.17+.19
   disc(x+38*Math.cos(angle),y+38*Math.sin(angle),57.4,.57+(i*17%9)*.13,.9,tea,7)
  }
  for(let i=0;i<3;i++){const glint=box(x-18+i*5,y-12,57.3,2.5-i*.53,21-i*3,.65,glow('#eac698'));glint.rotation.z=-.34}
  for(let i=0;i<2;i++)token(177+406*i,473,i)
  // A wire order spindle, pot of chopsticks and tiled cafe counter beyond the playing tray.
  for(let j=0;j<5;j++)for(let i=0;i<13;i++)box((i-2)*96,50+(j-1)*157,-100,94,155,11,(i+j)%3?'#3a6463':'#456d6a')
  for(const [u,v] of [[-89,75],[850,369]]){
   const first=loader.children.length
   disc(u,v,-73,53,27,'#264045');disc(u,v,-27,40,79,'#c2b183',15,33);disc(u,v,16,39,12,'#276b65')
   for(let k=0;k<12;k++){const chop=box(u+22*Math.sin(k*4),v+22*Math.cos(k*4),58,4,4,135,k%2?'#c28252':'#ad774c');chop.rotation.y=Math.sin(k*7)*.21;chop.rotation.x=Math.cos(k*4)*.21}
   if(u>0)rightUtensils.push(...loader.children.slice(first))
  }
 }
 if(pin){
  for(const x of [-10,W+10]){box(x,H/2,22,14,H+26,51,edge);box(x,H/2,48,12,H+22,4,gold)}
  for(let i=0;i<6;i++)box(40+92*i,605,6,5,88,14,gold)
  for(const y of [30,665]){box(W/2,y,16,W-24,5,24,edge);box(W/2,y,29,W-26,2.5,2,gold)}
  const steel=new T.MeshPhongMaterial({color:0xb7e7e2,shininess:74,specular:0xffffff})
  const marble=mesh(new T.SphereGeometry(10.3,22,14),steel,270,171,13)
  spots.push(marble,shadow(270,171,11))
  for(const x of [-29,W+29]){
   box(x,480,-10,29,327,103,iron);box(x,477,44,28,312,7,pine)
   for(let j=0;j<6;j++){box(x,391+j*10,50,17,5,6,iron);box(x,391+j*10,53,14,2,3,gold)}
   box(x,548,50,22,72,8,'#927254');box(x,548,55,5,53,3,iron)
   const knob=disc(x,545,61,16,19,'#b03d2a',14)
   buttons.push(knob)
  }
 }
 if(crane){
  // Hinges follow the same lateral spring and opening as the prize physics.
  // Fixed supports sit behind the cable, with a steel finger on either side.
  const metal=finish('#579493'),trim=finish('#d7c493')
  const carrier=box(0,0,11,54,29,19,gold)
  const railWheels=[-1,1].map(s=>disc(0,0,22,8,6,metal,12))
  const joint=box(0,0,17,43,29,21,gold),boss=disc(0,0,29,9,7,trim,10)
  const rivet=disc(0,0,34,4,3,iron,8),cable=box(0,0,13,5,1,4,edge)
  const arms=[-1,1].map(s=>({
   s,rods:[metal,metal,gold].map(c=>box(0,0,19,11,1,13,c)),
   rims:[trim,trim,trim].map(c=>box(0,0,26,2,1,1,c)),
   bolts:[0,1,2].map(()=>disc(0,0,27,6,6,iron,12)),nuts:[0,1,2].map(()=>disc(0,0,31,3.5,4,trim,8))
  }))
  function put(q,x,y){q.position.x=x-W/2;q.position.y=H/2-y}
  function link(q,x,y,u,v){
   put(q,(x+u)*.5,(y+v)*.5);q.scale.y=Math.hypot(u-x,v-y)+1
   q.rotation.z=Math.atan2(u-x,v-y)
  }
  claw=({x,Y,off,gape})=>{
   let X=x+off,h=Y-68
   put(carrier,x,46);link(cable,x,49,X,h);put(joint,X,h);put(boss,X,h);put(rivet,X,h)
   railWheels.forEach((q,j)=>{put(q,x+(j?17:-17),41);q.rotation.y=x/9})
   for(const {s,rods,rims,bolts,nuts} of arms){
    const points=[[X+11*s,h+7],[X+s*(gape+9),Y-21],[X+s*(gape+8),Y+7],[X+s*gape,Y+22]]
    for(let j=0;j<3;j++){
     const [a,b]=points[j],[u,v]=points[j+1]
     link(rods[j],a,b,u,v);link(rims[j],a-2,b,u-2,v)
     put(bolts[j],a,b);put(nuts[j],a,b)
    }
   }
  }
  const neon=glow('#c7e0c0')
  for(const s of [-1,1]){
   const u=W/2+s*382
   box(u,H/2,39,21,526,101,'#243c49');box(u,H/2,93,17,515,12,'#457575')
   box(u-s*6,H/2,101,3,503,6,neon)
   for(let j=0;j<9;j++)box(u-s*8,65+j*46,40,2,2,83,'#8f8e71')
   for(const y of [18,H-18]){disc(u,y,100.5,4,3,gold,8);box(u,y,102,5,.85,.5,iron)}
  }
  box(W/2,-2,43,W+22,26,115,edge)
  box(W/2,9,84,683,5,9,glow('#fff1be'))
  box(W/2,H+6,42,W+14,14,110,edge)
  const deck=box(W/2,412,44,724,6,79,'#c4985c');deck.visible=true
  for(let i=0;i<20;i++)box(154+29*i,414,52,3,2,76,iron)
  for(let j=0;j<10;j++)box(90+j*65,412,87,61,4,4,j%2?'#418271':'#637d78')
  box(W/2,H+3,99,752,8,6,gold)
  for(let i=0;i<5;i++)box(43+i*14,458,36,4,26,16,iron)
 }
 let lost=false,width=0,height=0,px=0,py=0,scale=1,valid=false
 const ray=new T.Raycaster(),mouse=new T.Vector2()
 function fit(){
  if(lost||!innerWidth||!innerHeight)return
  const a=face.getBoundingClientRect()
  width=innerWidth;height=innerHeight
  for(const o of rightUtensils)o.visible=height>520||width<540
  const tilt=cap?-.63:pin?-.378:-.064
  loader.rotation.x=tilt;loader.rotation.y=cap?.022:pin?-.027:-.052
  const offset=cap?.84:pin?.876:.861
  scale=Math.min(a.width/W*offset,a.height/(H*Math.cos(tilt))*(cap?.956:pin?.893:.88))
  const focal=scale*D
  cam.fov=2*Math.atan(height*.5/focal)*180/Math.PI;cam.aspect=width/height
  px=a.x+a.width/2;py=a.y+a.height*(cap?.432:pin?.455:.492)
  cam.setViewOffset(width,height,width/2-px,height/2-py,width,height)
  cam.updateProjectionMatrix();cam.updateMatrixWorld()
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.55));renderer.setSize(width,height,false)
  loader.updateMatrixWorld();valid=true;front.map.needsUpdate=true;renderer.render(scene,cam)
 }
 function xy(e){
  if(!valid)return fallback.xy(e)
  mouse.set(e.clientX/width*2-1,1-2*e.clientY/height)
  ray.setFromCamera(mouse,cam)
  const plane=new T.Plane(new T.Vector3(0,0,1),0).applyMatrix4(surface.matrixWorld)
  const v=ray.ray.intersectPlane(plane,new T.Vector3())
  if(!v)return fallback.xy(e)
  surface.worldToLocal(v)
  return [W/2+v.x,H/2-v.y]
 }
 function display(state){
  if(!valid)return
  if(crane)claw(state)
  if(cap){
   tokens.forEach(({ring,logo,teeth,s},i)=>{
    const {x,y,t}=state.b[i]
    logo.position.x=ring.position.x=x-W/2;logo.position.y=ring.position.y=H/2-y
    logo.rotation.z=-t;s.position.x=ring.position.x+4;s.position.y=ring.position.y-5
    for(const [o,phase] of teeth){const q=phase+t;o.position.x=ring.position.x+25*Math.cos(q);o.position.y=ring.position.y-25*Math.sin(q);o.rotation.z=-q}
   })
  }
  if(pin){
   if(!pins.length)for(const p of state.pegs){
    const shaft=disc(p.x,p.y,9,4.3,17,'#926032',10)
    const tip=disc(p.x,p.y,17.4,6.5,3.1,gold,12)
    disc(p.x-1,p.y,19.6,3,1.5,vory,8)
    shadow(p.x+3,p.y+1,7);pins.push([p,shaft,tip])
   }
   spots[0].visible=spots[1].visible=!!state.ball||state.mode==='aim'
   const b=state.ball||{x:state.pos,y:171-state.power*37}
   spots[0].position.set(b.x-270,355-b.y,13)
   spots[1].position.set(b.x-266,350-b.y,1.2)
   for(const q of buttons)q.position.y=355-530-state.power*40
  }
  front.map.needsUpdate=true;renderer.render(scene,cam)
 }
 fit();new ResizeObserver(()=>{fit();roomPaint()}).observe(face);addEventListener('resize',fit)
 glass.addEventListener('webglcontextlost',()=>{lost=true;valid=false;body.classList.remove('physical33');body.classList.add('fallback33');glass.hidden=true;face.dispatchEvent(new Event('redraw33'))})
 return {get physical(){return valid},xy,display}
}
