// Negative cuts belong to one brass die, used on the casing, counter and tickets.
function marketDie22(c,x,y,w,ink,paper){
 c.save();c.translate(x,y);c.scale(w/100,w/100)
 c.fillStyle=ink
 c.fill(new Path2D('M-50 31L-8 -39Q0 -49 7 -39L38 12L31 11L44 22L50 36L12 36L10 32L7 36L-47 36Z'))
 c.fillStyle=paper
 if(typeof stock22!=='undefined'&&stock22.chopPath){
   c.translate(-19,-7);c.scale(.77,.78)
   c.fill(new Path2D(stock22.chopPath))
 }else c.fill(new Path2D('M-26 25L-21 -3L-11 -4L0 10L11 -4L21 -3L23 9L17 12L24 13L26 25H15L13 10L1 23H-2L-13 10L-15 25Z'))
 c.restore()
}
// Use the exact punches cut for the close-up ticket. Small standalone previews
// can still be rendered with only the bundled typeface and no desk UI.
function punched22(c,number,x,y,width,height,color,hand=false){
 const stock=typeof stock22!=='undefined'&&stock22
 c.save();c.translate(x,y);c.fillStyle=c.strokeStyle=color
 if(stock?.marketM&&stock?.type){
   c.scale(width/(number.length*55-14),height/69)
   c.lineWidth=hand?5.6:9.3;c.lineJoin=hand?'round':'miter';c.lineCap=hand?'round':'square'
   for(const v of number){
     const d=hand?stock.pencil?.[v]:stock.type[v]
     if(!hand&&v==='M')c.fill(new Path2D(stock.marketM))
     else if(d)c.stroke(new Path2D(d))
     c.translate(55,0)
   }
 }else{
   c.textAlign='left';c.font=height*1.24+'px Pier';c.fillText(number,0,height,width)
 }
 c.restore()
}
function marketNumber22(c,x,y,w,ink){
 // Block numerals filed by hand. Shared by the pad lid and the brass key.
 c.save();c.translate(x,y);c.scale(w/104,w/104);c.fillStyle=ink
 c.fill(new Path2D('M2 10Q3 2 15 1L32 0Q44 0 44 15L43 52Q41 65 32 65L11 66Q0 65 0 51ZM16 17L15 48Q15 54 20 54L25 54Q29 54 29 48L30 16Q30 12 25 12L21 12Q16 12 16 17ZM50 38L77 0L95 1L94 38H104V50H94L93 66H79V50H50ZM65 38L80 38V16Z'),'evenodd')
 c.restore()
}
// The reference roller, its copy and the counter book occupy three different places.
// Centre the close-ups on the working bits. A hit on the actual grip counts as a hit
// on the press, even when the shaft has rotated to the front of the casing.
function rigSpots(f){
 const winding=f?.rig?.fitted
 return {
  roller:{point:[-.75,1.73,-3.53],size:[1.22,1.73,.84],cam:[.23,1.61,-2.56,-.715,1.205,-3.65],hit:[-.73,.87,-3.68]},
  press:{point:winding?[-1.035,1.421,2.03]:[-1.49,1.49,2.36],size:[1.14,1.61,.886],cam:[-.678,1.504,2.997,-1.544,1.248,2.108],hit:[-1.515,.86,2.093]},
  seal:{point:[-1.898,1.36,.18],size:[.65,.52,.878],cam:[-1.219,1.638,-.149,-1.99,1.025,.203],hit:[-1.998,1.09,.182]}
 }
}
function buildMachine(H){
 const {root,group,box,cyl,ball,rod,line,face,sign,move}=H
 const pi=Math.PI,ink='#0a232c',shadow='#103038',black='#071920',steel='#467477',
  blue='#1f6478',rim='#74b3ad',sky='#a6cbad',deep='#113c50',opal='#4a99a0',
  brass='#b18656',sun='#e2bb7f',glint='#f9e7b9',bronze='#795441',wood='#855341',
  scarlet='#b04f40',flame='#ff7638',wine='#68382d',padRed='#18544f',paper='#f0ebd3',
  buff='#c7b492',honey='#c99766'
 let seed=70271
 const fuzz=()=>((seed=Math.imul(seed,1103515245)+12345>>>0)/4294967296)
 const state=f=>f.rig||{}
 const fit=f=>!!state(f).fitted
 function axle(g,x,y,z,r,len,c,n=12){
   const m=cyl(g,x,y,z,r,r,len,c,n)
   m.rotation.z=-pi/2
   return m
 }
 function screw(g,x,y,z,r=.008,c=sun){
   const pin=cyl(g,x,y,z,r,r,.007,c,7)
   pin.rotation.x=pi/2
   box(g,x,y,z+.0046,r*1.38,r*.24,.002,bronze).rotation.z=.23+x*3
 }
 function chip(g,x,y,z,w,h,c){
   face(g,[[x,y,z],[x+w*.22,y+h,z],[x+w,y+.7*h,z],[x+w*.39,y+.24*h,z]],c)
 }
 // One cast wheel for both machines. Bore through the web, so the holes
 // move over stationary highlights on the bearing plate as the wheel turns.
 function casting(parent,outline,depth,color,bevel=.004){
   const geometry=new THREE.ExtrudeGeometry(outline,{depth,bevelEnabled:!!bevel,
     bevelThickness:bevel,bevelSize:bevel,bevelSegments:1,curveSegments:6})
   const ob=new THREE.Mesh(geometry,new THREE.MeshBasicMaterial({color,side:THREE.DoubleSide}))
   parent.add(ob);return ob
 }
 function windingGear(g,live){
   const mount=live?group(g,.241,.002,.163,-pi*.5):group(g,.292,-.002,.011)
   axle(mount,.018,0,0,.147,.026,ink,24)
   axle(mount,.037,0,0,.139,.019,steel,24)
   axle(mount,.049,0,0,.128,.009,black,24)
   axle(mount,.067,0,0,.047,.055,brass)
   for(let k=0;k<4;k++){
     const stud=group(mount);stud.rotation.x=k*pi/2+.35
     axle(stud,.055,.103,0,.009,.011,bronze,6)
   }
   const wheel=group(mount,.091,0,0)
   const web=new THREE.Shape()
   web.absarc(0,0,.133,0,2*pi)
   for(let i=0;i<6;i++){
     const a=2*pi*i/6,bore=new THREE.Path()
     bore.absarc(.085*Math.sin(a),.085*Math.cos(a),.032,0,2*pi,true)
     web.holes.push(bore)
   }
   const plate=casting(wheel,web,.028,'#34647a',.002)
   plate.rotation.y=pi/2;plate.position.x=-.014
   for(let i=0;i<30;i++){
     const t=group(wheel);t.rotation.x=i*pi/15
     box(t,0,.144,0,.03,.024,.016,brass)
     box(t,0,.156,0,.027,.004,.015,i%4?sun:buff)
     box(t,0,.131,0,.036,.014,.029,brass)
     box(t,.019,.13,0,.003,.006,.026,sun)
   }
   axle(wheel,.018,0,0,.046,.022,ink)
   axle(wheel,.026,0,0,.04,.018,brass)
   box(wheel,.049,.081,0,.029,.17,.034,brass)
   box(wheel,.064,.081,0,.004,.17,.033,sun)
   box(wheel,.067,.083,0,.003,.106,.012,brass)
   axle(wheel,.052,0,0,.036,.039,sun)
   axle(wheel,.076,0,0,.023,.014,bronze,6)
   axle(wheel,.084,0,0,.013,.006,glint,6)
   axle(wheel,.061,.166,0,.026,.045,brass)
   axle(wheel,.1,.166,0,.017,.046,shadow)
   axle(wheel,.113,.166,0,.026,.015,sun)
   const spindle=group(wheel,.115,.166,0);spindle.rotation.z=-pi/2
   cyl(spindle,0,.016,0,.035,.028,.027,wine,12)
   cyl(spindle,0,.064,0,.039,.034,.072,scarlet,12)
   cyl(spindle,0,.108,0,.033,.04,.018,'#b96552',12)
   cyl(spindle,0,.118,0,.027,.033,.007,wine,12)
   cyl(spindle,0,.123,0,.012,.016,.007,sun,8)
   box(spindle,-.035,.069,0,.002,.057,.004,honey)
   const start=pi*188/180
   wheel.rotation.x=start
   let prev=null,turn=-10
   move(wheel,(t,dt,f)=>{
     const r=state(f),step=r.mode==='test'?.5:(r.crank??f.crank??Number(f.printed))
     if(prev!==null&&step!==prev&&step>prev&&live)turn=t
     prev=step
     const q=Math.min(1,Math.max(0,(t-turn)/.70))
     wheel.rotation.x=start+(f.reduce?0:live?2*pi*q*q*(3-2*q):
       (f.focus==='roller'||r.mode==='find')?.157*Math.sin(t*3.1):0)
   })
   return mount
 }
 // A low trolley on the pier. Its blue enamel and wheel echo the borrowed parts.
 const cart=group(root,-.78,0,-3.69,.114)
 box(cart,0,.021,0,1.04,.021,.64,black)
 for(const x of [-1,1])for(const z of [-1,1]){
    box(cart,.386*x,.469,.234*z,.076,.87,.08,deep)
    box(cart,.386*x,.093,.234*z,.098,.071,.099,ink)
    box(cart,.38*x,.514,.275*z,.015,.851,.006,opal)
 }
 box(cart,0,.463,0,.739,.801,.486,shadow)
 for(let j=0;j<7;j++){
   const x=.099*(j-3)
   box(cart,x,.464,.243,.095,.78,.019,j%2?deep:blue)
   line(cart,[[x-.016,.188,.254],[x-.034,.469,.254],[x-.031,.675,.254]],steel)
 }
 box(cart,0,.198,.238,.852,.059,.076,blue)
 box(cart,0,.195,.281,.797,.009,.008,opal)
 box(cart,0,.864,0,1.026,.098,.7,wood)
 box(cart,0,.921,0,1.044,.033,.712,sky)
 box(cart,0,.942,0,1.044,.013,.71,'#abc2b5')
 for(let j=0;j<12;j++)chip(cart,fuzz()-.51,.83+fuzz()*.055,.351,.04*fuzz(),.006,bronze)
 // Handlettered enamel ferry plate with a wake and two chipped bolt holes.
 box(cart,0,.666,.283,.879,.288,.043,black)
 sign(cart,0,.666,.308,.847,.267,(c,w,h)=>{
   c.fillStyle=paper;c.fillRect(0,0,w,h)
   c.fillStyle=deep;c.fillRect(7,7,w-14,h-14)
   pierLetter22(c,'FERRY',357,90,316,106,paper,deep)
   c.fillStyle=scarlet;c.fillRect(45,68,96,26)
   c.fillStyle=paper;c.fillRect(83,34,24,33)
   c.beginPath();c.moveTo(21,96);c.lineTo(165,96);c.lineTo(143,126);c.lineTo(42,126);c.fill()
   c.strokeStyle=sky;c.lineWidth=9;c.beginPath()
   for(let i=0;i<13;i++)c.lineTo(24+11*i,144+Math.sin(i*pi/2)*5)
   c.stroke()
 },568,179)
 for(const x of [-1,1])screw(cart,x*.385,.665,.311,.011)
 const machine=group(cart,-.067,1.183,.002)
 box(machine,0,-.185,0,.645,.094,.5,ink)
 box(machine,0,-.086,-.002,.57,.159,.454,deep)
 box(machine,0,-.092,.229,.559,.129,.039,blue)
 box(machine,0,-.16,.23,.556,.014,.044,rim)
 for(const x of [-.251,.251])screw(machine,x,-.094,.25)
 for(const x of [-.244,.244]){
   box(machine,x,.082,-.019,.085,.382,.334,blue)
   box(machine,x,.078,.172,.089,.296,.073,opal)
   box(machine,x,.103,.21,.034,.231,.009,rim)
   screw(machine,x,.201,.216,.014)
   screw(machine,x,-.007,.216,.014)
   box(machine,x,.25,-.019,.083,.058,.309,rim)
   box(machine,x,.279,.087,.052,.008,.088,sky)
 }
 // Paper core, pinch rollers and bent strip, collared with brass ferrules.
 axle(machine,0,.211,-.053,.094,.375,buff,16)
 axle(machine,0,.222,-.04,.088,.342,paper,16)
 for(const x of [-1,1]){
    axle(machine,.186*x,.208,-.054,.065,.03,wood)
    axle(machine,.204*x,.207,-.054,.026,.053,brass)
    axle(machine,.202*x,.069,.15,.056,.038,sun)
 }
 axle(machine,0,.069,.15,.055,.379,ink,16)
 axle(machine,0,.026,.211,.014,.433,sun)
 axle(machine,0,.146,.154,.011,.428,steel)
 box(machine,0,.178,.08,.312,.147,.004,paper).rotation.x=-.76
 box(machine,0,.077,.088,.312,.112,.008,paper)
 const sample=group(machine,.008,.29,.024)
 sample.rotation.x=-.2;sample.rotation.z=-.061
 sign(sample,0,.121,.005,.268,.258,(c,w,h)=>{
   c.fillStyle=paper;c.fillRect(0,0,w,h)
   c.strokeStyle=deep;c.lineWidth=4;c.strokeRect(10,10,w-20,h-20)
   c.fillStyle=blue;c.fillRect(10,10,w-20,51)
   pierLetter22(c,'FERRY',w/2,36,221,37,paper,blue)
   punched22(c,'F-08',38,89,244,93,ink)
   c.fillStyle=blue
   for(let j=0;j<7;j++)c.fillRect(24+j*40,213,18,15)
   for(let j=0;j<44;j++)c.fillRect(24+j*6.18,248,1+3*fuzz(),31)
 },320,308)
 const handleLabel=(g,x,y,z,width,height)=>{
  sign(g,x,y,z,width,height,(c,w,h)=>{
   c.fillStyle=glint;c.fillRect(0,0,w,h)
   c.fillStyle=deep;c.fillRect(4,4,w-8,h-8)
   pierLetter22(c,'MEI 08',w/2,h/2,w-31,61,glint,deep)
  },264,82)
 }
 handleLabel(machine,0,-.094,.251,.294,.091)
 windingGear(machine,false)
 // The counter, street model and first-person view share a forward-facing
 // handle. It can turn before power returns. Only the type bar is borrowed.
 const press=group(root,-1.62,1.208,2.06,.61)
 for(const x of [-.281,.281])for(const z of [-.127,.117]){
   box(press,x,-.215,z,.088,.032,.083,black)
   box(press,x,-.195,z,.069,.021,.066,brass)
 }
 const shell=new THREE.Shape()
 shell.moveTo(-.347,-.17);shell.lineTo(-.336,.008)
 shell.quadraticCurveTo(-.332,.11,-.238,.11);shell.lineTo(.208,.11)
 shell.quadraticCurveTo(.299,.11,.317,.04);shell.lineTo(.345,-.17);shell.closePath()
 casting(press,shell,.326,'#367378',.013).position.z=-.17
 box(press,0,-.181,0,.727,.029,.371,ink)
 box(press,0,-.171,.184,.694,.007,.008,steel)
 for(const x of [-.294,.271]){
   box(press,x,-.165,.186,.033,.006,.006,sun)
   screw(press,x,-.137,.17,.009)
 }
 // Removable spool, two stepped cheeks, axle pin, rolled sheet and throat.
 const paperX=-.058
 for(const s of [-1,1]){
   const x=paperX+s*.192
   box(press,x,.14,-.033,.036,.105,.16,deep)
   axle(press,x,.185,-.034,.08,.036,deep,18)
   axle(press,x,.183,-.034,.046,.05,brass)
   axle(press,x+s*.02,.183,-.034,.022,.038,sun,6)
   box(press,x,.127,.062,.024,.023,.127,brass)
   screw(press,x,.118,.128,.009)
 }
 axle(press,paperX,.183,-.034,.096,.347,buff,22)
 axle(press,paperX,.183,-.034,.098,.329,paper,22)
 face(press,[[-.222,.191,.065],[.106,.191,.065],[.106,.11,.131],[-.222,.11,.131]],paper)
 axle(press,paperX,.114,.134,.014,.378,brass)
 box(press,paperX,.061,.17,.405,.096,.025,ink)
 box(press,paperX,.063,.185,.37,.057,.011,black)
 box(press,paperX,.015,.19,.408,.009,.019,brass)
 box(press,paperX,.103,.188,.413,.007,.016,rim)
 for(const x of [-.248,.132])screw(press,x,.052,.19,.008)
 const type=group(press,paperX,.068,.192)
 move(type,(_,dt,f)=>type.visible=fit(f))
 axle(type,0,0,0,.021,.343,steel,12)
 for(let j=-6;j<=6;j++){
   axle(type,.024*j,0,0,.022,.004,sun,8)
   box(type,.024*j+.009,.002,.021,.011,.014,.002,paper)
 }
 // A stitched fish patch over one dent and the two screws of the type hatch.
 const patch=group(press,-.272,-.079,.174);patch.rotation.z=.138
 sign(patch,0,0,0,.151,.084,(c,w,h)=>{
   c.fillStyle='#dbc187';c.fill(new Path2D('M11 59Q64 -13 168 48L216 18L200 58L213 93L165 74Q73 137 11 59Z'))
   c.fillStyle=deep;c.beginPath();c.arc(52,50,7,0,2*pi);c.fill()
   c.strokeStyle=bronze;c.lineWidth=5;c.stroke(new Path2D('M20 70Q40 79 59 60M74 31Q102 52 76 87M157 50L179 78'))
   c.strokeStyle=steel;c.lineWidth=11;c.stroke(new Path2D('M99 31L111 84M126 36L140 74'))
 },226,120)
 for(const x of [-.053,.048])screw(patch,x,.002,.002,.004)
 const badge=sign(press,.066,-.115,.172,.067,.06,(c,w,h)=>marketDie22(c,76,68,145,buff,ink),152,136)
 badge.rotation.z=-.038
 screw(press,-.297,.017,.167,.011)
 for(let i=0;i<5;i++)box(press,.349,-.124+i*.026,-.03,.009,.01,.159,deep)
 for(let j=0;j<6;j++)chip(press,-.237+.041*j,.013,.2,.008+.011*fuzz(),.003,sun)
 windingGear(press,true)
 // The cursor blinks on a torn strip. The test and live sheets share its exit.
 const feed=group(press,paperX,.041,.21);feed.rotation.x=-.32
 const jam=group(feed)
 box(jam,0,-.024,0,.309,.049,.004,paper)
 for(let j=0;j<14;j++){
   const x=-.143+.022*j
   face(jam,[[x-.011,-.048,0],[x,-.054-fuzz()*.004,0],[x+.011,-.048,0]],paper)
 }
 const cursor=group(jam,-.113,-.025,.003)
 box(cursor,0,0,0,.011,.027,.002,blue)
 move(jam,(t,d,f)=>jam.visible=f.night===1&&!f.printed&&state(f).mode!=='test')
 move(cursor,(t,d,f)=>cursor.visible=(f.focus==='press'||f.eye&&Math.hypot(f.eye.x+1.62,f.eye.z-2.06)<1.6)&&(f.reduce||t%1.46<.77))
 for(const trial of [true,false]){
   const sheet=group(feed)
   box(sheet,0,-.104,0,.294,.209,.005,buff)
   sign(sheet,0,-.104,.0035,.291,.207,(c,w,h)=>{
     c.fillStyle=paper;c.fillRect(0,0,w,h)
     const dye=trial?blue:deep
     marketDie22(c,60,51,80,dye,paper)
     c.fillStyle=dye;c.font='600 35px WharfMono';c.fillText(trial?'TEST':'23:30',120,69)
     punched22(c,trial?'T-03':'M-017',28,109,w-62,89,dye)
     for(let i=0;i<26;i++)c.fillRect(14+14*i,232,9,5)
     if(!trial)marketNumber22(c,282,25,75,dye)
   },390,277)
   let began=-10,wasOut=null
   move(sheet,(t,dt,f)=>{
     const r=state(f)
     sheet.visible=trial?r.mode==='test':!!f.printed&&f.night===1&&(!r.method||r.method==='roller')&&!r.stamped&&!r.collected&&f.focus!=='seal'&&r.mode!=='test'
     if(sheet.visible&&wasOut===false)began=t
     wasOut=sheet.visible
     sheet.scale.y=f.reduce?1:Math.max(.033,Math.min(1,(t-began-.08)*1.64))
   })
 }
 const link=group(press,-.319,.006,.222)
 move(link,(_,dt,f)=>{link.visible=!!state(f).linked})
 box(link,0,0,0,.105,.242,.047,deep)
 box(link,0,.003,.024,.089,.222,.016,opal)
 for(const y of [-1,1])screw(link,0,y*.084,.034,.011)
 sign(link,0,.002,.034,.079,.118,(c,w,h)=>{
    c.fillStyle=deep;c.fillRect(0,0,w,h)
    marketNumber22(c,14,11,70,paper)
    c.fillStyle=sun;c.fillRect(45,61,6,24)
    punched22(c,'12',16,92,63,41,paper)
 },96,144)
 const light=group(press,-.116,.073,.169)
 move(light,(_,dt,f)=>{light.visible=!fit(f)&&['fault','find','carry'].includes(state(f).mode)})
 box(light,-.181,0,0,.026,.026,.012,scarlet)
 box(light,-.181,0,.006,.006,.03,.006,paper).rotation.z=-.8
 book()
 function book(){
   // A patched wooden ledge faces the player, with the pad to the left of the book.
   const shelf=group(root,-2.042,.945,.234,1.565)
   box(shelf,0,-.009,.014,.728,.06,.564,wood)
   box(shelf,0,.025,.012,.723,.013,.557,brass)
   box(shelf,0,.037,.011,.691,.019,.538,deep)
   box(shelf,0,.041,.281,.716,.029,.017,black)
   for(let j=0;j<9;j++)chip(shelf,-.354+.047*j,.004,.298,.012+.021*fuzz(),.003,bronze)
   const pad=group(shelf,-.19,.048,.073,-.057)
   box(pad,0,.012,0,.246,.028,.211,black)
   box(pad,0,.031,0,.24,.02,.209,brass)
   box(pad,0,.047,0,.213,.016,.184,padRed)
   box(pad,0,.056,0,.194,.005,.164,ink)
   const lid=group(pad,0,.032,-.112)
   lid.rotation.x=.93
   box(lid,0,0,-.105,.244,.013,.205,ink)
   const name=sign(lid,0,.008,-.105,.216,.178,(c,w,h)=>{
     c.fillStyle=paper;c.fillRect(0,0,w,h)
     marketNumber22(c,45,50,183,padRed)
     for(let i=0;i<12;i++)c.fillRect(28+19*i,194,12,4)
   },276,228)
   name.rotation.x=-pi/2
   const pages=group(shelf,.134,.05,-.012,.058)
   box(pages,0,.023,0,.36,.033,.436,ink)
   box(pages,0,.042,0,.34,.029,.42,buff)
   for(let j=0;j<3;j++)box(pages,-.004,.036+.008*j,.211,.32,.003,.003,paper)
   const carbon=group(pages,.092,.055,.017,-.09)
   box(carbon,0,0,0,.232,.004,.423,'#385881')
   face(carbon,[[.116,0,.213],[.116,.034,.14],[.056,.013,.2]],'#809fc0')
   move(carbon,(_,dt,f)=>carbon.position.x=state(f).method==='carbon'?.121:.092)
   box(pages,.002,.059,0,.334,.009,.419,paper)
   // Cotton binding, rubbed blue where fingers turn the pages.
   box(pages,-.166,.059,0,.018,.013,.427,blue)
   for(let n=0;n<8;n++){
     const z=.183-.052*n
     box(pages,-.164,.067,z,.027,.003,.003,buff).rotation.y=.062*n
     box(pages,-.178,.055,z,.003,.026,.004,buff)
   }
   const ruled=sign(pages,0,.0643,0,.327,.411,(c,w,h)=>{
     c.fillStyle=paper;c.fillRect(0,0,w,h)
     marketDie22(c,43,38,60,deep,paper);marketNumber22(c,92,20,55,deep)
     c.fillStyle=buff
     for(let i=0;i<10;i++)c.fillRect(12,73+42*i,w-24,3)
     c.fillStyle=bronze;c.fillRect(48,72,2,h-81)
     c.strokeStyle=blue;c.lineWidth=4
     c.stroke(new Path2D('M21 97l8 6 11-24 M20 141l7 4 14-21 M63 92q16-25 22-3l18-11-5 11 40-5 M63 137l26-11-7 8 41-7'))
     c.fillStyle=bronze
     for(let j=0;j<26;j++)c.fillRect(6+15*j,161,9,3)
     c.font='38px Pier';c.fillText('07',60,207)
     c.fillStyle='#b6763422'
     for(let j=0;j<17;j++)c.fillRect(294+j*5,412-j*3,4,110)
   },398,500)
   ruled.rotation.x=-pi/2
   // A smooth brass jaw, a lifted corner and a pencil worn down to a stub.
   box(pages,.089,.071,-.206,.134,.019,.039,bronze)
   box(pages,.089,.082,-.198,.128,.005,.029,sun)
   axle(pages,.089,.084,-.213,.009,.137,glint)
   const curl=group(pages)
   face(curl,[[.076,.065,.208],[.164,.065,.126],[.12,.106,.165]],buff)
   face(curl,[[.076,.065,.208],[.091,.075,.101],[.164,.065,.126],[.12,.106,.165]],'#fffbde')
   const pencil=group(shelf,.085,.061,.242,-.081)
   axle(pencil,0,0,0,.013,.232,sun,6)
   axle(pencil,.104,0,0,.014,.028,brass)
   axle(pencil,.122,0,0,.013,.017,opal)
   cyl(pencil,-.135,0,0,.003,.013,.038,honey,6).rotation.z=pi/2
   axle(pencil,-.154,0,0,.003,.014,ink)
   for(let j=0;j<3;j++)axle(pencil,-.097+j*.009,0,0,.014,.004,deep,6)
   const bar=group(shelf,.12,.135,-.117,.04)
   axle(bar,0,0,0,.014,.31,bronze)
   for(const end of [-.14,.14])box(bar,end,-.017,0,.023,.048,.04,brass)
   move(bar,(_,dt,f)=>bar.visible=state(f).sample==='clip')
   if(H.shift>1){
     // Pin the misprint facing into the shop. Outside, light passes through the back.
     const sample=group(shelf,.089,.103,-.231,-.27)
     move(sample,(_,dt,f)=>sample.visible=!!state(f).shelf)
     const ferryWindow=group(root,-.40,1.35,-3.42,.16)
     move(ferryWindow,(_,dt,f)=>ferryWindow.visible=['gift','copy'].includes(state(f).sample))
     box(ferryWindow,0,0,-.018,.35,.255,.014,bronze)
     sign(ferryWindow,0,0,0,.334,.241,(ctx,w,h)=>{
       ctx.fillStyle='#fcdfa4';ctx.fillRect(0,0,w,h)
       ctx.fillStyle='#274451';ctx.font='101px Pier';ctx.fillText('T-03',19,110,w-36)
       ctx.fillRect(12,129,w-24,4);ctx.font='600 27px WharfMono';ctx.fillText('FERRY',22,168)
     },270,196)
     rod(sample,[0,-.077,-.035],[0,.382,-.035],.007,bronze)
     box(sample,0,.367,-.012,.044,.032,.057,brass)
     const leaf=sign(sample,0,.29,0,.205,.163,(ctx,w,h)=>{
       ctx.translate(w,0);ctx.scale(-1,1)
       ctx.fillStyle='#fbe8ae';ctx.fillRect(0,0,w,h)
       ctx.fillStyle='#406275';ctx.font='121px Pier';ctx.fillText('T-03',24,177,w-46)
       for(let j=0;j<14;j++)ctx.fillRect(12+21*j,202,11,6)
       ctx.fillStyle='#fff9d25c';ctx.fillRect(0,0,w,h)
       ctx.fillStyle='#cd8e4938';ctx.fillRect(0,74,w,6);ctx.fillRect(12,0,34,h)
     },320,254)
     leaf.rotation.y=pi;leaf.rotation.z=-.049
     box(sample,0,.359,.009,.046,.029,.009,sun)
   }
   const slip=group(pages,-.006,.067,.01,-.168)
   move(slip,(_,dt,f)=>{
     const atDesk=f.focus==='seal'||f.eye&&Math.hypot(f.eye.x+1.219,f.eye.z+.149)<.36
     slip.visible=!!f.printed&&(state(f).stamped||state(f).collected||atDesk||f.night===1&&state(f).method&&state(f).method!=='roller')
   })
   move(curl,()=>curl.visible=!slip.visible)
   box(slip,0,.001,0,.288,.003,.357,wood)
   function printBook(c,w,h,method='roller'){
     // A clerk and a passenger share the ink, but the clerk signs the stub.
     // No mark on the paper should imply that a locker has been reserved.
     const carbon=method==='carbon',hand=method==='pen'||method==='relief'
     c.fillStyle=carbon?'#dbe4dd':'#f0e7d1';c.fillRect(0,0,w,h)
     if(carbon)punched22(c,'M-017',35,39,344,91,'#28577d63')
     punched22(c,'M-017',31,35,344,91,carbon?'#264b8a':hand?'#234360':ink,hand)
     c.fillStyle=blue;c.fillRect(26,146,w-51,36)
     marketNumber22(c,54,150,45,paper);marketDie22(c,350,164,40,paper,blue)
     c.fillStyle=ink;c.font='600 34px WharfMono';c.fillText('BY 23:30',36,238)
     for(let j=0;j<32;j++)c.fillRect(15+j*12,446,8,3)
   }
   const sheet=sign(slip,0,.0036,0,.282,.35,printBook,406,504)
   sheet.rotation.x=-pi/2
   let edition='roller'
   move(sheet,(_,d,f)=>{
     const method=state(f).method||'roller'
     if(edition===method)return
     edition=method
     const map=sheet.material.map
     printBook(map.image.getContext('2d'),406,504,method)
     map.needsUpdate=true
   })
   // The same diagonal crosses the hand-written stub. Carbon leaves two impressions.
   for(const method of ['pen','relief','carbon','roller']){
     const mark=sign(slip,0,.0042,.145,.27,.035,(ctx,w,h)=>{
       ctx.fillStyle=method==='carbon'?'#245daf':blue
       if(method==='roller'){
         for(let j=0;j<60;j++)ctx.fillRect(22+j*5.72,9,1+3*fuzz(),33)
         return
       }
       punched22(ctx,'M-017',7,6,121,38,ctx.fillStyle,method!=='carbon')
       if(method==='carbon'){punched22(ctx,'M-017',10,9,121,38,'#2a5a9a77');ctx.fillRect(144,9,215,26)}
       else ctx.fill(new Path2D('M288 52L338 2 347 2 302 52Z'))
       if(method==='relief'){ctx.font='48px Voice';ctx.fillText('Yan',195,46)}
     },390,52)
     mark.rotation.x=-pi/2
     move(mark,(_,d,f)=>mark.visible=(state(f).method||'roller')===method)
   }
   const impression=sign(slip,.019,.0046,.053,.188,.114,(c,w,h)=>{
      c.strokeStyle=padRed;c.lineWidth=15;c.strokeRect(9,10,w-18,h-18)
      marketNumber22(c,33,53,140,padRed)
      c.beginPath();c.moveTo(200,99);c.lineTo(240,136);c.lineTo(311,56);c.stroke()
      c.clearRect(17,14,17,5);c.clearRect(311,144,19,9)
      for(let i=0;i<128;i++)c.clearRect(fuzz()*w,fuzz()*h,3+fuzz()*9,1+fuzz()*3)
   },340,205)
   impression.rotation.x=-pi/2;impression.rotation.z=.139
   const seal=group(shelf,-.19,.104,.076)
   box(seal,0,.004,0,.184,.01,.11,wine)
   box(seal,0,.023,0,.203,.033,.136,wood)
   box(seal,0,.043,0,.197,.01,.129,honey)
   box(seal,0,.025,.069,.163,.022,.002,brass)
   for(const x of [-.071,.071])screw(seal,x,.024,.07,.005)
   cyl(seal,0,.06,0,.048,.059,.025,bronze)
   cyl(seal,0,.076,0,.041,.044,.008,sun)
   cyl(seal,0,.111,0,.029,.039,.073,wine)
   cyl(seal,0,.15,0,.056,.029,.045,scarlet)
   ball(seal,0,.187,0,.065,.049,.065,scarlet)
   cyl(seal,0,.228,0,.043,.048,.012,wine)
   cyl(seal,0,.236,0,.035,.035,.007,glint)
   const paint=group(seal,0,.241,0)
   const cap=sign(paint,0,0,0,.06,.06,c=>marketDie22(c,64,64,124,padRed,glint),128,128)
   cap.rotation.x=-pi/2
   let previous=null,began=-10
   move(seal,(t,dt,f)=>{
     const signed=!!state(f).stamped
     if(signed&&previous===false)began=t
     previous=signed
     // A quick downstroke, a short press, then an easier return to the pad.
     const q=f.reduce||!signed?1:Math.min(1,(t-began)/.80)
     const a=Math.min(1,q/.30,(1-q)/.48)
     const z=Math.min(1,Math.max(0,(a-.08)/.67))
     const x=z*z*(3-2*z),height=.171*Math.sin(pi*a)
     seal.position.set(-.19+x*.33,.107+height+.014*x,.076-.022*x)
     seal.rotation.y=-.057+.072*x
     seal.rotation.z=-.21*Math.sin(2*pi*x)
     impression.visible=signed&&q>=.30
   })
 }
 // A much-used hold token hangs on the fixed seam, clear of the swinging receipt.
 const wall=group(root,2.71,0,-.16,-.575)
 const tag=group(wall,0,1.979,.621)
 move(tag,(t,dt,f)=>{tag.visible=!!state(f).hold&&!f.stored})
 box(tag,0,0,0,.055,.052,.099,bronze)
 for(const side of [-1,1])rod(tag,[0,0,.054],[side*.09,-.17,.082],.005,brass,4)
 const plaque=group(tag,0,-.247,.086)
 plaque.rotation.z=.066
 box(plaque,0,0,0,.249,.189,.023,wood)
 box(plaque,0,0,.015,.238,.175,.011,buff)
 sign(plaque,0,0,.024,.217,.153,(c,w,h)=>{
   c.fillStyle=paper;c.fillRect(0,0,w,h)
   c.fillStyle=ink;c.font='95px Voice';c.textAlign='center';c.fillText('Min',w/2,107)
 },217,153)
}
