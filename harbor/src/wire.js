// A lenticular postcard, shared by the shelf and the close view. The former
// room id is retained for save compatibility. Neither a score nor a message
// is sent to the night shift. The slider stays exactly where it was left.
function rainPrint3(g,w,h,dark){
 const sin33=Math.sin
 const sky=dark?'#192e43':'#92b5ba',haze=dark?'#769994':'#efdbb7',far=dark?'#42697a':'#789fac'
 const deep='#132b39',ink='#0c1c2c',tile='#42747b',light='#f4d499',clay='#b66146'
 const paper=document.createElement('canvas')
 paper.width=w;paper.height=h
 let c=paper.getContext('2d')
 let seed=133
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const rect=(x,y,a,b,col)=>{c.fillStyle=col;c.fillRect(x,y,a,b)}
 const oval=(x,y,a,b,col,r=0)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,r,0,Math.PI*2);c.fill()}
 const poly=(col,...p)=>{c.fillStyle=col;c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fill()}
 const line=(col,wd,x,y,...pts)=>{
   c.lineWidth=wd;c.strokeStyle=col;c.beginPath();c.moveTo(x,y)
   while(pts.length>=6)c.bezierCurveTo(...pts.splice(0,6))
   if(pts.length)c.lineTo(...pts)
   c.stroke()
 }
 const scale=()=>{c.setTransform(w/1080,0,0,h/520,0,0);c.lineCap='round';c.lineJoin='round'}
 scale()
 const mist=c.createLinearGradient(0,0,0,417)
 mist.addColorStop(0,sky);mist.addColorStop(.81,haze);mist.addColorStop(1,far)
 rect(0,0,1080,520,mist)
 oval(749,101,43,43,dark?'#e6d6a7':'#ffeed1')
 for(let j=0;j<68;j++)rect(rand()*1170-110,rand()*229,rand()*147+24,1+rand()*8,dark?'#223f572b':'#759da422')
 for(let i=0;i<3;i++){
   c.fillStyle=[far,dark?'#325065':'#588696',dark?'#213e54':'#396580'][i];c.beginPath();c.moveTo(0,368)
   for(let x=0;x<=1100;x+=17)c.lineTo(x,260+i*45-145*Math.pow(Math.abs(x-515)/580,2)+16*Math.sin(x*.015+i)+rand()*10)
   c.lineTo(1100,368);c.fill()
 }
 for(let i=0,x=0;x<1080;i++){
   const b=10+rand()*34,y=244+rand()*98-(i%8===0?58:0)
   const wall=rand()<.6?'#24455a':'#325469'
   rect(x,y,b,361-y,wall);rect(x+b*.72,y,b*.28,361-y,'#102e4488')
   if(i%2)rect(x+b*.34,y-8,b*.37,10,wall)
   for(let j=0;j<4;j++)for(let k=y+8;k<358;k+=9){
     const r=rand()
     if(r<.48)rect(x+1+j*b*.23,k,b*.12,3,r<.09?light:'#75979f')
   }
   x+=b+rand()*7
 }
 rect(0,360,1080,161,dark?'#295169':'#5e878e')
 rect(0,360,1080,3,'#97bbb1')
 for(let j=0;j<400;j++)rect(1080*rand(),361+rand()*159,rand()*35,rand()*2+.5,j%24===0?light:j%2?'#0e31467a':'#a2d8cb5f')
 // A second offcut holds only the near roofs. The channel and the
 // travelling launch below them remain visible through its opening.
 const roofs=document.createElement('canvas')
 roofs.width=w;roofs.height=h;c=roofs.getContext('2d');scale()
 line(ink,4,-7,21,107,98,279,141,418,-28)
 line(deep,2,-7,37,90,105,289,160,431,-27)
 line(ink,4,820,-14,871,21,1002,53,1093,37)
 // Two uneven tenement roofs. The piping and the rain shelter share one sill.
 for(const right of [false,true]){
   c.save()
   if(right){c.translate(1080,-8);c.scale(-1,1)}
   rect(-1,56,124,500,deep);rect(-2,48,145,20,ink)
   for(let j=86;j<337;j+=72){
     rect(-10,j,94,58,ink)
     for(let k=1;k<80;k+=21)rect(k,j+4,18,45,(j===230)!==right&&k!==1?light:'#427581')
     rect(-2,j+30,90,4,deep);rect(-2,j+47,93,5,tile)
   }
   rect(98,74,13,340,tile);rect(103,74,3,313,'#83a59a')
   for(let y=77;y<354;y+=87)rect(95,y,19,6,ink)
   rect(129,248,6,149,ink)
   line(deep,4,117,195,260,195)
   line(ink,3,117,196,182,211,232,209,272,188)
   for(let x=142;x<192;x+=26){
     poly(right?tile:'#e1cfaa',x,202,x+24,204,x+26,249,x+5,247)
     rect(x+4,198,3,12,clay)
   }
   rect(-2,395,381,155,deep)
   rect(347,396,32,143,'#152b41')
   for(let i=0;i<5;i++){
     const x=2+i*68
     rect(x,435,61,93,ink);rect(x+3,441,54,13,tile)
     rect(x+3,461,54,60,(i===3)!==right&&i%2?light:'#336172')
     rect(x+28,454,4,70,deep);rect(x,488,60,6,deep)
   }
   poly(ink,-2,363,384,363,414,399,414,417,-2,417)
   poly(right?'#b56c52':tile,-2,355,371,355,411,393,-2,393)
   for(let j=0;j<17;j++){
     const x=j*24
     line(right?'#e0a366':'#769e93',3,x-21,357,x+9,390)
     line('#182d3e7a',6,x-14,357,x+16,390)
   }
   rect(-2,391,415,6,right?'#edba77':'#86afa6');rect(-2,399,416,5,'#244652')
   c.restore()
 }
 for(let j=0;j<485;j++){
   const x=rand()*1080,y=rand()*520
   line('#e6e9cb30',1,x,y,x-4,y+rand()*14)
 }
 for(let i=0;i<13020;i++)rect(rand()*1080,rand()*520,rand()*4+.4,rand()*1.6+.4,i%2?'#f6e6c51e':'#0c20382a')
 return (u,physicalWidth=w)=>{
   const f=Math.round(u*36)/36
   c=g;c.drawImage(paper,0,0);c.save();scale()
   const slip=(f-.5)*14
   // A single rack drives four planes. Reverse it and the launch passes
   // behind the laundry again; no lapse of wall time moves the image.
   for(let j=0;j<58;j++){
     const v=j/58,y=364+149*v
     const band=dark?'#edc08163':'#ffe4af64'
     rect(749+sin33(j*17+f*9)*(8+v*39)-v*25,y,3+v*33,1.44,band)
   }
   c.save()
   c.translate(368+340*f,401+2.4*sin33(f*12))
   for(let j=0;j<24;j++){
     const q=sin33(21*j+f*15)
     rect(-46+q*19,12+3.6*j,63+q*12,1.7,j%4?'#23415472':'#f7c88675')
   }
   for(let j=0;j<11;j++)line('#b6daca87',1.3,-46-j*7,10+j*1.64,-86-j*9,11+j*1.83)
   poly(ink,-74,-4,75,-4,59,11,-61,11)
   poly(clay,-64,7,63,7,59,11,-61,11)
   rect(-54,-24,110,20,'#e1d8ba');rect(-27,-35,57,12,light)
   rect(-54,-17,110,9,tile);rect(-66,-26,133,5,deep)
   for(let j=0;j<10;j++)rect(-51+j*10.96,-16,8,6,j%4===0?'#ffd18a':ink)
   for(let j=0;j<4;j++)rect(-23+j*13,-33,10,6,j===1?light:deep)
   rect(-31,-37,65,3,deep);rect(18,-53,2,19,deep)
   poly(clay,19,-53,2,-50,18,-45)
   for(let j=0;j<4;j++)oval(-47+j*31,-4,4.8,4.7,ink)
   c.restore()
   c.drawImage(roofs,-8-slip,0,1096,520)
   // A water bead has caught in the eaves. The falling string recedes
   // behind the moving animal, with a second set of drops on the glass.
   for(let i=0;i<56;i++){
    const r=(i*171.618+f*67)%1080,y=(i*106.47+f*381)%536-7
    line('#c4dcdb66',.85+(i%4)*.28,r,y,r-4,y+9+i%11)
   }
   for(const k of [-1,1]){
    const x=540+k*163-slip,y=k<0?405:397
    for(let n=0;n<4;n++){
     const phase=(f*2+n*.27+(k+1)*.05)%1
     oval(x+k*5*sin33(n*6.8),y+phase*phase*142,1.8,2.8+4*phase,'#c4e2dfc2')
    }
   }
   // The cat gathers itself before launch. Its forepaws find the far
   // edge first, then the hind legs fold under as its weight returns.
   const t=Math.max(0,Math.min(1,(f-.115)/.77))
   const spring=Math.sin(Math.PI*t),curl=1-spring
   const crouch=Math.sin(Math.PI*Math.min(1,Math.min(f,1-f)/.23))**2
   const x=281+t*521-slip,y=305-154*4*t*(1-t)-8*t+10*crouch
   const heading=-.61*Math.sin(2*Math.PI*t)
   if(t<.19||t>.81)oval(x,354-8*t,95*(1-5*Math.min(t,1-t)),5,'#1326349a')
   // The wet roof yields small crowns at the pushing foot and the two
   // landings. Their arc, contact position and fall are reversible.
   for(const [u0,sx,sy] of [[.102,239,355],[.127,323,355],[.808,854,347],[.872,757,347]]){
    const elapsed=(f-u0)/.135
    if(elapsed<0||elapsed>1)continue
    for(let j=0;j<10;j++){
     const v=(j-4.5)/4.5
     const dx=elapsed*(54*v+19),dy=(63+81*Math.abs(sin33(j*8.33)))*elapsed*(1-elapsed)
     const X=sx+dx-slip,Y=sy-dy
     line('#c8ebe1af',1.1+(j%3)*.43,X,Y,X+2*v,Y+4*(2*elapsed-1))
    }
    oval(sx-slip,sy,8+24*elapsed,2.5*(1-elapsed),'#f0deac95')
   }
   c.translate(x,y);c.rotate(heading)
   const a=46+26*spring
   line(ink,16,-a,-4,-a-49,4-34*spring,-142,45-103*spring,-170,-16-24*spring,-184,-58,-202,-43,-198,-26)
   line('#ecb476',16,-171,-18-24*spring,-185,-58,-202,-43,-198,-26)
   for(const b of [-1,1]){
     for(const s of [-1,1]){
       const knee=27+s*6
       const spread=24+36*spring+s*7
       const paw=50-35*spring-10*crouch
       const col=s===1?ink:'#244453'
       const px=b*(a+spread-15*curl), py=paw-6+(b<0?4:0)*spring+s*7*spring
       line(col,16,b*(a-4),1,b*(a-9),22,b*(a+knee),paw*.35,px,py)
       line(b===1?'#f2cea0':col,12,px,py,px+12*(1+(b-1)*spring),py)
     }
   }
   oval(0,-6,a+20,33-8*spring-5*crouch,ink)
   oval(-a+11,-4,36,31-4*spring,ink);oval(a-9,-4,31,31-5*spring,ink)
   line('#3b5861',1.8,-a-12,-24,-a-2,-36,-a+8,-30,-a+24,-33+spring*6)
   for(let j=0;j<3;j++)poly('#244252',-a+j*12,-28+spring*5,-a+6+j*12,-29+spring*5,-a+16+j*12,-16+spring*5)
   c.translate(a+12,-24+7*spring);c.rotate(-heading*.72)
   poly('#ba5640',-31,7,15,4,9,16,-24,19)
   const bell=9*sin33(Math.PI*2*t-.36)
   line(clay,2,-14,15,-14+bell,24)
   oval(-14+bell,25,5,6,'#eebd67');oval(-15+bell,23,1.5,1.4,'#fff0be')
   oval(0,-5,32,28,ink)
   poly(ink,-31,-10,-28,-49,-2,-27,19,-46,30,-12)
   poly('#af654d',-24,-26,-26,-40,-13,-28)
   poly('#f1ddae',11,-10,20,-4,31,-5,22,9,6,11,1,4)
   oval(9,-12,7,5,'#f7c868');oval(11,-12,2,5,ink);oval(13,-14,1.1,1.3,'#fff6cf')
   oval(29,-5,4,3,'#e4a484')
   for(let i=0;i<3;i++)line('#eddcac',1.3,21,2,53+i*4,10-i*8)
   c.restore();c.save();scale()
   // A low-contrast screen with a minimum four backing pixels per pitch.
   // It translates with the tab and never runs a time-based animation.
   const pitch=Math.max(5,4320/Math.min(w,Math.max(260,physicalWidth)))
   for(let x=-pitch+u*pitch;x<=1080;x+=pitch)rect(x,0,pitch*.38,520,'#111c2b26')
   // Reflected glazing bars catch the light only where the slide has
   // drawn a clear strip over the far bank.
   const edge=65+u*769
   poly('#f5fbeb0d',edge,0,edge+122,0,edge-84,520,edge-234,520)
   line('#f4ebcf25',1,edge+135,0,edge-71,520)
   for(let i=0;i<21;i++){
    const xx=16+(i*331.45)%1049,yy=12+(i*137.6+f*(5+i%4)*16)%484
    if(xx>205&&xx<900&&yy>94&&yy<364)continue
    const r=1.8+i%4*.69
    oval(xx,yy,r,r*1.52,'#1434483b',.2)
    oval(xx-.32*r,yy+.6*r,r*.61,r*.87,'#b8d0c952',.2)
    oval(xx-.26*r,yy-.62*r,r*.34,r*.27,'#f4eeccaf')
   }
   if(dark){
     const lamp=c.createRadialGradient(86,366,0,86,366,424)
     lamp.addColorStop(0,'#ffbf6d2e');lamp.addColorStop(1,'#eb904300')
     rect(0,0,1080,520,lamp)
   }
   c.restore()
 }
}
function rainPosition3(v){return Number.isFinite(v)?Math.max(0,Math.min(1,v)):0}
function rainNight3(m){return m>=1095||m<350}
function paintWindow3(H,p){
 const {group:G,box:B,cyl:C,rod:R,sign:S,move:M}=H
 const m=G(p,0,.938,.06),ink='#142733',teal='#34606a',brass='#c58a4e'
 // The counter has been used for cutting masks. The knife has left a
 // fan of old registration lines just to the right of the glass.
 function plank(c,w,h,on=false){
   const {r,rect,grain,arc,line}=saltStudio22(c,841)
   for(let j=0;j<8;j++){
     const y=j*h/8
     rect(0,y,w,h/8+1,j%2?'#8e6250':'#825c4c')
     for(let i=0;i<104;i++){
       const u=r()*w,v=y+r()*h/8
       line(u-153*r(),v-.4,u+86*r(),v,i%2?'#3c30442f':'#e9c99525',r()*1.9)
     }
     line(0,y,w,y+.3,'#3d2d31',2)
     line(0,y+2,w,y+3,'#d89c70',.7)
     for(const x of [28,w-30])arc(x+r()*6,y+16,2.2,'#513833')
   }
   for(let i=0;i<23;i++)line(799+r()*112,246+r()*70,764+r()*173,462+r()*29,'#d9b48c36',.72)
   for(let j=0;j<4;j++)arc(129+j*3,351,42+j*.37,'#362d3640',j*1.41,j*1.41+2.7,1+j*.27)
   const shadow=c.createLinearGradient(0,171,16,390)
   shadow.addColorStop(0,'#172133ac');shadow.addColorStop(.76,'#37293968');shadow.addColorStop(1,'#412a3700')
   rect(208,168,608,222,shadow);grain(w,h,6600,13)
   if(on){
     // Paint light into the opaque wood itself, so software and WebGL
     // have identical edges even when viewed along the grain.
     const glow=c.createRadialGradient(138,302,1,138,302,161)
     glow.addColorStop(0,'#fff0a47e');glow.addColorStop(1,'#f4b45100')
     rect(0,0,w,h,glow)
   }
 }
 const top=S(p,0,.937,0,2.678,1.346,plank,1024,512)
 top.rotation.x=-Math.PI/2
 // Slotted combs cut from different thicknesses of discarded film.
 const pile=G(m,.996,.001,.164,-.147)
 for(let j=0;j<4;j++){
   const sheet=G(pile,j*.008,j*.009,0,j*.049)
   B(sheet,0,.004,0,.368,.008,.235,j%2?'#3a5360':'#c4af85')
   if(j===3){
     for(let i=0;i<19;i++)B(sheet,-.155+i*.017,.01,0,.006,.003,.198,'#7da698')
     B(sheet,0,.012,.062,.38,.004,.021,'#b68956')
   }
 }
 // A folding desk lamp is bolted to the back edge. Each strut ends in a
 // pivot. The shade faces the brass tab, leaving the rest of the stall dim.
 const lamp=G(m,-1.108,0,-.09)
 C(lamp,0,.027,0,.131,.157,.054,ink,18)
 C(lamp,0,.057,0,.086,.097,.029,teal,16)
 const pins=[[0,.048,0],[-.118,.523,-.079],[.146,.62,.12]]
 for(let i=0;i<3;i++){
   C(lamp,...pins[i],.032,.032,.081,brass,12).rotation.x=Math.PI/2
   if(i)for(let j of [-1,1])R(lamp,[pins[i-1][0],pins[i-1][1],pins[i-1][2]+j*.026],
     [pins[i][0],pins[i][1],pins[i][2]+j*.026],.013,teal,7)
 }
 const shade=G(lamp,...pins[2])
 shade.rotation.z=.43
 C(shade,0,-.062,0,.049,.139,.129,teal,16)
 C(shade,0,-.125,0,.141,.139,.015,ink,16)
 C(shade,0,-.14,0,.127,.122,.018,'#e4b16b',16)
 C(shade,0,-.16,0,.071,.048,.037,'#f4d595',12)
 B(m,0,.39,0,1.48,.78,.153,teal)
 B(m,0,.433,.083,1.416,.703,.027,ink)
 let draw,night=false,last
 const card=S(m,0,.434,.1,1.359,.655,(c,w,h)=>{draw=rainPrint3(c,w,h,false);draw(0)},864,416)
 for(const x of [-.677,.677]){
   B(m,x,.389,-.047,.088,.772,.131,'#243d49')
   B(m,x,.034,.022,.089,.055,.21,ink)
   for(const y of [.032,.748])C(m,x,y,.101,.013,.013,.023,brass).rotation.x=Math.PI/2
   R(m,[x,.532,-.072],[x,.014,-.35],.018,brass)
 }
 B(m,0,.052,.093,1.25,.026,.019,ink)
 const ear=G(m,-.598,.052,.125)
 B(ear,0,0,0,.099,.076,.044,brass)
 for(let x=-.028;x<=.03;x+=.014)B(ear,x,0,.024,.005,.052,.007,'#edc987')
 M(ear,(t,dt,f)=>{
   const u=rainPosition3(f.game?.radio?.window3),n=rainNight3(f.minute)
   if(n===night&&u===last)return
   const tex=card.material.map
   if(n!==night){
     draw=rainPrint3(tex.image.getContext('2d'),864,416,n)
     const wood=top.material.map
     plank(wood.image.getContext('2d'),1024,512,n)
     wood.needsUpdate=true
   }
   draw(u);tex.needsUpdate=true;last=u;night=n;ear.position.x=-.598+1.196*u
 })
}
function mountWire(host,api){
 const room=document.createElement('div')
 room.className='whRain3'
 room.innerHTML='<div class="rainShelf3"><canvas aria-label="Slide the brass tab to move the cat" tabindex="0" role="slider" aria-orientation="horizontal" aria-valuemin="0" aria-valuemax="100"></canvas><i aria-hidden="true"></i></div><button type="button" aria-label="Leave">×</button>'
 host.append(room)
 // The contact print and the lamp occupy the unused edges of the
 // vertical workspace. Neither is a second slider or a hotspot.
 room.insertAdjacentHTML('beforeend',`
 <svg class="rainLamp33" aria-hidden="true" viewBox="0 0 330 269">
  <defs><radialGradient id="rainCone33" cx=".41" cy=".08" r=".82"><stop stop-color="#ffe3a2" stop-opacity=".28"/><stop offset="1" stop-color="#ffc478" stop-opacity="0"/></radialGradient></defs>
  <path d="M63 0v72" stroke="#0a1a27" stroke-width="5"/><path d="M67 0v70" stroke="#456366" stroke-width="2"/>
  <path d="M9 131L114 112L294 267H0Z" fill="url(#rainCone33)"/>
  <g transform="rotate(-12 64 102)"><path d="M48 58H76V87H48Z" fill="#182e3d"/><path d="M49 61h26v6H50Z" fill="#ae874e"/><path d="M1 126Q22 84 44 77L80 77Q108 91 124 126Z" fill="#275454"/><path d="M1 126H124V134H1Z" fill="#122c35"/><path d="M9 127Q34 142 118 127Z" fill="#f8c680"/><path d="M79 81Q97 96 108 121H91Q91 92 79 81Z" fill="#467377"/><path d="M49 130C49 150 76 151 76 130Z" fill="#ffedbf"/></g>
 </svg>
 <div class="rainProof33" aria-hidden="true"><canvas></canvas><canvas></canvas><canvas></canvas></div>`)
 const back=room.querySelector('button'),glass=room.querySelector('canvas')
 let proof=false
 back.onclick=()=>api.exit()
 if(typeof activityTools22==='function')activityTools22(back,api)
 let u=rainPosition3(api.data.window3),saved=u,pointer=null,touch=null,chafe=-1e5
 const w=glass.width=1620,h=glass.height=780
 let night=rainNight3(api.minute),draw=rainPrint3(glass.getContext('2d'),w,h,night)
 let physicalWidth=glass.clientWidth*(window.devicePixelRatio||1)
 function show(){
   if(!proof&&room.querySelector('.rainProof33').offsetWidth){
    proof=true
    room.querySelectorAll('.rainProof33 canvas').forEach((el,i)=>{
     el.width=250;el.height=121
     rainPrint3(el.getContext('2d'),250,121,false)([.09,.41,.84][i])
    })
   }
   draw(u,physicalWidth)
   room.classList.toggle('night3',night)
   room.style.setProperty('--tab',(7+u*86)+'%')
   room.style.setProperty('--brass33',(25+u*55)+'%')
   room.style.setProperty('--film33',(-86*u)+'px')
   glass.setAttribute('aria-valuenow',String(Math.round(u*100)))
   glass.setAttribute('aria-valuetext',u<.125?'Left roof':u>.875?'Right roof':u<.4?'Leaping':u>.6?'Landing':'Mid-air')
 }
 function set(v){
   const next=rainPosition3(v)
   if(next===u)return
   u=api.data.window3=next
   const now=performance.now()
   if(now-chafe>132){api.play('slide3');chafe=now}
   show()
 }
 function save(){if(saved!==u){saved=u;api.save()}}
 const box=room.firstChild
 function pos(e){
   const bounds=box.getBoundingClientRect()
   return (100*(e.clientX-bounds.left)/bounds.width-7)/86
 }
 box.onpointerdown=e=>{
   if(pointer!==null||e.button!==0)return
   e.preventDefault();pointer=e.pointerId;box.setPointerCapture(pointer)
   const x=pos(e);touch=Math.abs(x-u)<.075?u-x:0
   room.classList.remove('key3')
   if(!touch)set(x)
 }
 box.onpointermove=e=>{if(pointer===e.pointerId)set(pos(e)+touch)}
 box.onpointerup=box.onpointercancel=box.onlostpointercapture=e=>{
   if(pointer===e.pointerId){pointer=null;save()}
 }
 function key(e){
   if(e.altKey||e.ctrlKey||e.metaKey)return
   const step=e.shiftKey?.2:1/36
   const v={ArrowLeft:u-step,ArrowDown:u-step,ArrowRight:u+step,ArrowUp:u+step,Home:0,End:1,PageDown:u-.25,PageUp:u+.25}[e.key]
   if(e.key!=='Escape'&&v===undefined)return
   e.preventDefault();e.stopPropagation()
   if(e.key==='Escape')api.exit()
   else{room.classList.add('key3');set(v);if(!e.repeat)save()}
 }
 // Repaint the still picture only when dusk or dawn passes.
 const fit=()=>{
   const width=glass.clientWidth*(window.devicePixelRatio||1)
   if(width!==physicalWidth){physicalWidth=width;show()}
 }
 window.addEventListener('resize',fit)
 const clock=setInterval(()=>{
   const n=rainNight3(api.minute)
   if(n!==night){night=n;draw=rainPrint3(glass.getContext('2d'),w,h,n);show()}
 },1800)
 window.addEventListener('keydown',key,true);window.addEventListener('keyup',save)
 glass.onfocus=()=>room.classList.add('key3')
 show();glass.focus({preventScroll:true});room.classList.remove('key3')
 return ()=>{clearInterval(clock);save();window.removeEventListener('resize',fit);window.removeEventListener('keydown',key,true);window.removeEventListener('keyup',save);room.remove()}
}
// The maker cuts another length of tubing from the same patched tyre.
// His spare disappears on the next city day. The porridge cook uses the
// same violet sleeve and two yellow bindings on a pot across the water.
function paintDetail3(H){
 const {group:G,box:B,rod:R,cyl:C,move:M,root}=H
 const busker=G(root,3.98,0,-7.15,-.92)
 function length(p,a,b){
   R(p,a,b,.022,'#ae78a3',9)
   const at=t=>a.map((q,i)=>q+(b[i]-q)*t)
   for(const k of [.12,.81])R(p,at(k),at(k+.067),.024,'#ffd16b',9)
 }
 // Pivot and phase match the actual pedal in buildLocal. The projecting
 // ends of the older yellow cord still anchor the rubber sleeve.
 const tread=G(busker,-.047,.046,.027)
 length(tread,[-.071,.073,.13],[.032,.092,.13])
 M(tread,(t,dt,f)=>{
   tread.visible=!!f.fixes?.busker
   tread.rotation.x=-.106+.11*Math.sin(t*8)
 })
 // A second loop immediately covers a pot handle. Its bindings and colour
 // are also visible from head height, where the pedal is hidden by the drum.
 const stand=G(busker,-.124,0,.239,.012)
 const grip=G(stand,-.262,.696,-.012)
 length(grip,[-.273,.068,-.059],[-.273,.068,.059])
 M(grip,(t,dt,f)=>{
   grip.visible=!!f.tube3
   grip.position.y=.696-.008*Math.max(0,Math.sin(t*(f.gifts?.radio?10:7)-1.571))**5
 })
 const spare=G(stand,.262,.618,-.012)
 length(spare,[.273,.093,-.046],[.276,.093,.06])
 length(spare,[.276,.093,.06],[.284,-.143,.129])
 M(spare,(t,dt,f)=>{
   spare.visible=!!f.tube3&&f.cityDay===f.tube3
   spare.position.y=.618-.008*Math.max(0,Math.sin(t*(f.gifts?.radio?10:7)+1.571))**5
 })
 // An oddity carried over from the wash-house. Two cuffs rise together
 // under the eaves, even in the breath where the drums reverse. The hooks
 // run up into the underside of the existing canopy; all clear the door.
 const rail=G(root,-14.62,2.674,-30.47)
 R(rail,[-3.75,0,0],[3.75,0,0],.014,'#303945')
 for(const x of [-3.743,3.743])R(rail,[x,0,0],[x,.308,0],.018,'#865637')
 for(const [i,x] of [-2.79,-1.88,1.83,2.81].entries()){
   const cloth=G(rail,x,0,0)
   const tone=['#679795','#c7c6a5','#afb9a1','#49777f'][i]
   const edge=i%2?'#567c75':'#d6c586'
   B(cloth,0,-.252,0,.39,.472,.035,tone)
   for(const sign of [-1,1]){
     B(cloth,sign*.157,-.013,.01,.024,.107,.052,'#b78148')
     const cuff=G(cloth,sign*.179,-.078,0)
     B(cuff,sign*.08,-.065,0,.197,.149,.038,tone)
     B(cuff,sign*.155,-.063,.023,.019,.147,.012,edge)
     M(cuff,(t,dt,f)=>{
       const sync=!!f.fixes?.wash
       const phase=t*2.51+(sync?0:i*.26)
       const lift=f.reduce?0:Math.max(0,Math.sin(phase))**3
       cuff.rotation.x=-.08-lift*(sync?.89:.54)
       cuff.rotation.z=sign*(-.22+lift*.51)
     })
   }
   C(cloth,0,-.014,.018,.064,.065,.015,'#354653',12).rotation.x=Math.PI/2
   B(cloth,0,-.413,.021,.387,.021,.007,edge)
 }
}
