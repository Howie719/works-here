// Salt Pier, D8. Local origin is at the centre of the feet, front is +Z.
// The service hatch pivots about its left knuckle rather than its centre.
function buildLocker(H,x=0,z=0,ry=0){
 const {root,group,box,cyl,face,sign,move,chapter}=H
 const cabinet=group(root,x,0,z,ry),dock=chapter===2
 const black='#071e27',ink='#102f38',deep='#184148',body='#23555a',aqua='#3b7874',
   worn='#518c81',edge='#90b29a',silver='#b4c7a5',cream='#d9dfd0',gold='#c89f68',
   flame='#b66d4c',rust='#764b3a',brown='#603e32'
 const slips=[]
 let writeHandover
 // A single re-inked sheet on the working hinge. The named plane can be
 // picked even as the door swings. World centre when shut: (1.86827, 1.614, .03928).
 function handover(door){
   const sheet=group(door,-.090,-.006,.066)
   sheet.rotation.z=-.066
   const w=.490,h=.412
   const cut=[[0,0],[.49,0],[.49,.330],[.409,.412],[0,.412]]
   const under=(dx,dy,z,c)=>face(sheet,cut.map(([u,v])=>[u-w/2+dx,h/2-v+dy,z]),c)
   under(.010,-.014,-.015,ink)
   under(.003,-.005,-.009,'#c29c67')
   // One dog ear comes off the enamel. Its underside catches the lamp.
   face(sheet,[[.164,-.206,.001],[.245,-.124,.001],[.174,-.132,.019]],'#d7b77e')
   face(sheet,[[.164,-.206,.001],[.174,-.132,.019],[.156,-.131,.002]],'#b28156')
   face(sheet,[[.174,-.132,.019],[.245,-.124,.001],[.174,-.124,.007]],'#fff5d4')
   const tape=group(sheet,-.019,.203,.008)
   tape.rotation.z=.128
   box(tape,.002,-.004,-.003,.181,.045,.004,'#906334')
   box(tape,0,0,0,.184,.046,.004,'#dab573')
   box(tape,-.008,.017,.003,.154,.004,.001,'#f2d091')
   for(const i of [-1,1])for(let j=0;j<5;j++){
     const xx=i*.091,y=-.023+j*.009
     face(tape,[[xx,y,.003],[xx+i*(j%2?.008:.004),y+.003,.003],[xx,y+.01,.003]],'#dab573')
   }
   let ctx,prior
   const page=sign(sheet,0,0,0,w,h,c=>{ctx=c},735,618)
   page.name='door-note'
   const map=page.material.map
   // Keep the time readable at the approach distance. A block-print reference,
   // a wet stamp and a felt pen leave different edges on this bit of stock.
   writeHandover=note=>{
     if(prior&&prior.id===note.id&&prior.stamp===note.stamp&&prior.by===note.by&&
       prior.until===note.until&&prior.line===note.line)return
     prior={...note}
     const c=ctx,stampInk=note.stamp==='CLOSED'?'#a33e2a':note.stamp==='LOCKED'?'#136459':'#284e61'
     c.clearRect(0,0,735,618)
     c.save()
     c.beginPath()
     for(const [x,y] of cut)c.lineTo(1500*x,1500*y)
     c.closePath();c.clip()
     c.fillStyle='#eee7d3';c.fillRect(0,0,735,618)
     c.fillStyle='#ded7c4';c.fillRect(0,356,735,262)
     c.fillStyle='#fff9dc';c.fillRect(0,349,735,7)
     c.fillStyle='#ce9d6e';c.fillRect(0,356,735,3)
     c.fillStyle='#dbb687';c.fillRect(0,0,6,618)
     c.fillStyle='#87a291';c.fillRect(20,473,678,3)
     c.lineCap='round';c.lineJoin='round'
     function mark(text,font,x,y,width,colour,weight=0,angle=0){
       c.save();c.translate(x,y);c.rotate(angle)
       c.textAlign='center';c.font=font;c.fillStyle=c.strokeStyle=colour
       if(weight){c.lineWidth=weight;c.strokeText(text,0,0,width)}
       c.fillText(text,0,0,width);c.restore()
     }
     mark(note.id,'600 101px Plex',201,142,349,black,3)
     c.save();c.translate(552,104);c.rotate(-.106)
     c.fillStyle=stampInk;c.fillRect(-149,-54,298,108)
     c.fillStyle='#fff5cb'
     for(let j=0;j<40;j++)c.fillRect(-144+(j*87)%285,(j%2?-55:48)+(j*13)%7,3+j%11,1+j%5)
     mark(note.stamp,'97px Pier',0,36,272,'#fff5d6')
     c.restore()
     mark(note.until,'221px Kalam',362,346,644,'#0c272e',13,-.019)
     c.strokeStyle=stampInk;c.lineWidth=8
     c.beginPath();c.moveTo(85,364);c.quadraticCurveTo(281,342,650,351)
     c.lineTo(580,358);c.stroke()
     mark(note.line,'116px Kalam',363,467,650,black,7,-.014)
     mark('— '+note.by,'105px Kalam',416,578,344,'#104854',5,-.047)
     marketDie22(c,91,547,114,deep,cream)
     marketNumber22(c,155,520,89,deep)
     c.restore()
     map.needsUpdate=true
   }
   return sheet
 }
 let seed=4811
 const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const b=(...args)=>box(cabinet,...args)
 const dot=(g,x,y,z,R,c)=>{
   const pin=cyl(g,x,y,z,R,R,.008,c,8)
   pin.rotation.x=Math.PI/2
 }
 function nick(g,x,y,z,w,h,c){
   face(g,[[x,y,z],[x+w*.13,y+h,z],[x+w*.57,y+h*.64,z],[x+w,y+h*.12,z]],c)
 }
 // Open carcass, with dark insulated reveals, drip tray, and rubber shoes.
 for(const i of [-1,1]){
   for(const j of [-1,1])b(i*.985,.057,j*.397,.20,.114,.18,black)
   b(i*1.094,1.727,-.012,.098,3.20,1.13,body)
   b(i*1.083,1.69,.534,.118,3.101,.083,edge)
   b(i*1.126,1.69,.578,.024,3.11,.014,aqua)
   b(i*1.025,1.69,.532,.028,3.08,.091,ink)
   for(const y of [.25,1.31,1.94,3.15])dot(cabinet,i*1.073,y,.581,.011,deep)
 }
 b(0,1.706,-.546,2.185,3.21,.108,ink)
 b(0,.137,-.006,2.315,.136,1.145,black)
 b(0,.18,.526,2.269,.085,.104,aqua)
 b(0,.205,.583,2.265,.024,.018,edge)
 b(0,1.09,-.025,.062,1.785,1.126,deep)
 for(const y of [.264,.816,1.31,1.932]){
   b(0,y,-.028,2.09,.064,1.067,ink)
   b(0,y,.529,2.046,.036,.053,aqua)
 }
 // The open bay is lined with pressed metal. Rails stop a crate sliding across bays.
 b(-.515,1.617,-.452,.968,.552,.046,worn)
 b(-.518,1.352,-.017,.952,.022,1.013,edge)
 for(let i=0;i<11;i++)b(-.946+.087*i,1.37,.01,.015,.013,.938,silver)
 for(let i=0;i<6;i++)b(-.525,1.62+i*.034,-.421,.79,.012,.029,deep)
 b(-.513,1.877,.301,.83,.029,.075,cream)
 // A deep projecting rain cap casts an ink-black line over the light box.
 b(0,2.66,-.007,2.108,1.414,1.092,ink)
 b(0,3.324,.023,2.349,.137,1.279,black)
 b(0,3.392,.02,2.344,.092,1.256,aqua)
 b(0,3.4,.651,2.335,.018,.029,edge)
 b(0,3.302,.665,2.31,.092,.026,cream)
 b(0,3.272,.686,2.29,.017,.012,'#fff8da')
 b(0,2.607,.553,2.044,1.262,.047,black)
 b(0,2.61,.576,1.986,1.196,.021,cream)
 // Brush-cut enamel numerals. Ochre backing shows through below the white.
 sign(cabinet,0,2.61,.591,1.935,1.139,(c,W,h)=>{
   c.scale(W/900,h/528)
   c.fillStyle=dock?'#214667':'#174653'
   c.fillRect(0,0,900,528)
   for(let i=0;i<92;i++){
     c.fillStyle=r()>.7?'#315868':'#103a44'
     let u=r()*900,v=r()*528
     c.fillRect(u,v,1+r()*13,.5+r()*2)
   }
   const digits=(color,dx,dy)=>{
     c.save(); c.translate(dx,dy); c.fillStyle=color
     c.beginPath()
     c.moveTo(263,62)
     c.bezierCurveTo(128,61,70,141,68,274)
     c.bezierCurveTo(65,416,131,473,255,471)
     c.bezierCurveTo(396,468,445,390,448,253)
     c.bezierCurveTo(449,126,396,59,263,62)
     c.moveTo(260,146)
     c.bezierCurveTo(302,144,316,166,315,262)
     c.bezierCurveTo(313,346,305,389,257,390)
     c.bezierCurveTo(214,389,199,368,200,272)
     c.bezierCurveTo(202,180,214,147,260,146)
     c.fill('evenodd')
     c.beginPath()
     if(!dock){
       for(const [X,Y] of [[458,307],[643,65],[786,64],[785,302],[842,302],[841,391],[786,390],[786,412],[765,422],[785,425],[785,463],[662,464],[662,391],[459,392]])c.lineTo(X,Y)
       c.closePath()
       c.moveTo(567,304);c.lineTo(663,180);c.lineTo(663,303);c.closePath()
     }else{
       c.moveTo(647,57)
       c.bezierCurveTo(482,57,426,181,539,250)
       c.bezierCurveTo(400,314,473,473,648,472)
       c.bezierCurveTo(845,472,899,314,771,248)
       c.bezierCurveTo(881,175,812,57,647,57)
       c.moveTo(707,180);c.ellipse(652,180,55,46,0,0,Math.PI*2)
       c.moveTo(716,343);c.ellipse(652,343,64,53,0,0,Math.PI*2)
     }
     c.fill('evenodd')
     c.restore()
   }
   digits('#b88f60',4,8);digits('#e4e7cf',0,0)
   c.fillStyle='#a4b9ac'
   c.fillRect(0,2,748,3);c.fillRect(2,3,3,506)
   for(let i=0;i<96;i++){
     const X=i%2?891-r()*12:r()*18, Y=r()*528
     c.fillStyle=r()>.5?'#eadcb8':'#6c5239'
     c.fillRect(X,Y,r()*9,1+r()*12)
   }
 },900,528)
 // Cap screws hold the top plate. A local keymaker sets his brass tab
 // at one corner, away from the two large numerals.
 for(const x of [-.949,.949])for(const y of [2.092,3.127]){
   dot(cabinet,x,y,.598,.019,body)
   dot(cabinet,x,y,.606,.015,gold)
   b(x,y,.611,.02,.004,.002,brown).rotation.z=1+x+y
 }
 if(!dock)sign(cabinet,.887,2.121,.601,.133,.109,(c,w,h)=>marketDie22(c,91,75,175,gold,ink),182,150)
 // Ventilated compressor covers on both sides. The public-facing side carries
 // a creased thermal docket attached with one strip of tape.
 for(const side of [-1,1]){
   const wall=group(cabinet,side*1.146,0,-.009,side*Math.PI/2)
   const s=(...args)=>box(wall,...args)
   s(0,1.727,0,1.081,3.04,.009,deep)
   for(let i=0;i<26;i++){
     s(-.51+i*.041,1.32,.008,.012,2.18,.009,i%5?body:aqua)
   }
   s(0,2.736,.012,.87,.808,.025,black)
   for(let i=0;i<17;i++){
     const q=2.384+i*.044
     s(0,q,.026,.813,.023,.026,aqua)
     s(0,q+.009,.04,.808,.006,.007,edge)
   }
   for(const i of [-1,1]){
     s(.512*i,1.69,.017,.018,3.104,.019,worn)
     s(.449*i,2.74,.03,.038,.823,.021,body)
     for(const y of [2.368,3.112])dot(wall,.449*i,y,.045,.013,edge)
   }
   if(side===-1){
     const slip=group(wall,.08,.95,.035);slip.rotation.z=.05
     box(slip,.012,-.019,-.007,.447,.774,.009,ink)
     box(slip,0,0,0,.446,.772,.009,cream)
     box(slip,0,.259,.008,.395,.159,.008,flame)
     for(let j=0;j<8;j++){
       const w=.155+r()*.206
       box(slip,-.177+w/2,.119-j*.049,.009,w,j===0?.025:.012,.003,ink)
     }
     box(slip,-.007,.379,.01,.173,.065,.013,'#dac285').rotation.z=-.08
     face(slip,[[.147,-.386,.007],[.223,-.317,.007],[.166,-.34,.047]],'#d6bf8b')
     const patch=group(wall,-.134,1.638,.025)
     patch.rotation.z=-.135
     box(patch,0,0,0,.241,.135,.007,edge)
     box(patch,-.058,0,.01,.076,.102,.008,rust)
     for(let j=0;j<4;j++)box(patch,.047,.039-j*.023,.009,.086,.008,.005,deep)
   }
 }
 // Each leaf has a separate gasket, rolled edge, two hinge barrels and a
 // recessed latch. Faces are drawn in locker-local coordinates.
 let leaf,lever,occupied,carton,paper,assembly=group(cabinet)
 for(const side of [-1,1])for(let row=0;row<3;row++){
   const active=side===-1&&row===0
   const height=[.55,.431,.474][row],yc=[1.62,1.061,.54][row]
   const pivot=group(active?assembly:cabinet,.979*side,yc,.559)
   const door=group(pivot,-.471*side,0,0)
   const d=(...args)=>box(door,...args)
   const lock=-.30*side
   d(0,0,-.048,.967,height+.026,.101,black)
   d(0,0,.006,.929,height,.053,active?'#316765':body)
   d(0,height/2-.014,.036,.93,.024,.009,worn)
   d(-.45,0,.036,.022,height,.009,aqua)
   d(.455,0,.036,.011,height,.008,ink)
   d(0,-height/2+.013,.038,.922,.021,.011,deep)
   for(const t of [-1,1]){
     const h=t*(height*.31)
     d(side*.41,h,.047,.105,.053,.022,deep)
     cyl(door,side*.467,h,.04,.025,.025,.108,ink,8)
     cyl(door,side*.467,h+.02,.04,.026,.026,.021,edge,8)
     dot(door,side*.391,h,.06,.009,worn)
   }
   if(row){
     for(let j=0;j<4;j++){
       const y=-.05-j*.026
       d(.122*side,y,.037,.322,.018,.009,black)
       d(.122*side,y+.009,.044,.313,.006,.009,worn)
     }
   }else{
     for(let i=0;i<29;i++){
       const u=-.392+i*.024,top=height*.424,end=top-(.07+(.32-r()*.09)*(1-i/30))
       face(door,[[u,top,.042],[u+.006,top,.042],[u+(top-end)*.47,end,.042]],i%5?worn:edge)
     }
   }
   // Chipped powder coating, mostly on the outside corners.
   for(let i=0;i<16;i++){
     const cx=i%2?side*(.39+r()*.055):(r()-.5)*.755
     const cy=(i%3?1:-1)*(height/2-r()*.025-.013)
     nick(door,cx,cy,.046,(.045*r()+.003)*-side,-.006-r()*.011,i%4?(i%2?edge:ink):rust)
   }
   d(lock,0,.05,.18,.269,.034,black)
   d(lock,.078,.073,.134,.06,.016,deep)
   d(lock,.078,.086,.117,.037,.012,active?gold:silver)
   // The open flag has two separated ends. The closed one has a check,
   // so changes stay legible in monochrome and through the wire screen.
   if(active){
     d(lock,.078,.094,.035,.04,.003,deep)
     d(lock-.046,.078,.094,.006,.041,.003,cream)
   }
   d(lock+.064,-.034,.077,.003,.053,.002,edge)
   for(const i of [-1,1])dot(door,lock+i*.069,-.11,.069,.008,worn)
   dot(door,lock,-.031,.074,.06,ink)
   dot(door,lock,-.031,.082,.048,worn)
   const turn=group(door,lock,-.031,.09)
   box(turn,0,-.01,0,.046,.119,.037,black)
   box(turn,-.003,-.009,.021,.031,.104,.011,silver)
   box(turn,.002,-.017,.028,.007,.045,.004,ink)
   if(active){
     leaf=pivot;lever=turn
     occupied=group(door,lock,.078,.096)
     box(occupied,0,0,0,.125,.047,.006,'#b2d1c5')
     box(occupied,-.008,-.003,.005,.009,.023,.004,ink).rotation.z=.762
     box(occupied,.009,.001,.005,.009,.033,.004,ink).rotation.z=-.746
     if(chapter===1)paper=handover(door)
     else{
       paper=group(door,-.182,.008,.054)
       paper.rotation.z=-.081
       box(paper,0,0,0,.209,.295,.01,cream)
       for(const word of ['LOCKED','DRYING']){
         const slip=sign(paper,0,0,.011,.202,.283,(g,W,V)=>{
           g.fillStyle=cream;g.fillRect(0,0,W,V)
           g.fillStyle=word==='LOCKED'?deep:rust;g.fillRect(9,27,W-18,85)
           g.font='65px Pier';g.fillStyle=cream;g.textAlign='center';g.fillText(word,W/2,98)
           g.font='79px Pier';g.fillStyle=deep;g.fillText('D8',W/2,209)
           g.font='37px Kalam';g.fillText(word==='DRYING'?'3 min':'key in book',W/2,265)
         },216,302)
         slips.push([move(slip,()=>{}),word])
       }
       box(paper,0,.138,.012,.086,.043,.011,'#d5b477')
     }
   }else turn.rotation.z=Math.PI/2
 }
 // Bent plinth edge, exposed primer, and rust picked out from the uprights.
 for(let i=0;i<37;i++){
   let X=(i%2?1:-1)*(1.045+.053*r()),Y=.23+r()*2.847
   nick(cabinet,X,Y,.593,.018+.016*r(),-.067*r(),i%3?body:rust)
 }
 for(let i=0;i<19;i++)nick(cabinet,-1.11+r()*2.09,.185,.596,.017+r()*.087,-.015*r(),i%4?black:brown)
 // Separate insulated crate travels in only during a successful deposit.
 carton=group(assembly,-.51,1.4,.04)
 box(carton,0,.13,0,.757,.243,.717,'#d0b884')
 box(carton,0,.268,0,.777,.055,.737,cream)
 box(carton,0,.224,.358,.747,.029,.012,flame)
 for(const u of [-.225,.225]){
   box(carton,u,.15,.364,.053,.294,.023,body)
   box(carton,u,.302,0,.053,.011,.731,body)
 }
 box(carton,0,.114,.365,.222,.111,.012,cream)
 for(let j=0;j<3;j++)box(carton,0,.143-j*.025,.375,.165,.01,.008,ink)
 let wasStored=null,began=-Infinity
 const smooth=v=>v<=0?0:v>=1?1:v*v*(3-2*v)
 function pose(t,dt,flags){
   const filled=!!flags.stored
   if(wasStored!==null&&!wasStored&&filled)began=t
   if(!filled||flags.reduce)began=-Infinity
   wasStored=filled
   const age=t-began,locked=filled&&age>=1.39
   leaf.rotation.y=-1.72*(smooth(age/.39)-smooth((age-1.05)/.38))
   lever.rotation.z=smooth((age-1.39)/.16)*Math.PI/2*(filled?1:0)
   carton.visible=filled&&age>.36
   carton.position.z=.03+1.08*(1-smooth((age-.38)/.62))
   occupied.visible=locked
   if(chapter===1){
     paper.visible=!!flags.doorNote&&(!filled||locked)
     if(paper.visible)writeHandover(flags.doorNote)
   }else{
     paper.visible=!!(locked||flags.dry)
     for(const [slip,word] of slips)slip.visible=word===(locked?'LOCKED':'DRYING')
   }
 }
 // Keep every moving pivot separate when press.js batches the painted faces.
 // Start visible so bake() sees every surface. The first update sets the state.
 for(const obj of [carton,lever,paper,occupied])move(obj,()=>{})
 move(leaf,pose)
 return cabinet
}
