// Carbon Paper, Exchange desk. All dimensions are in metres. The hit boxes
// and the printed slips share the same layout, including the second deal.
function trayDeal(round){
 // [across the desk, toward its front, angle], indexed M, F, F again.
 return round===2?[[.395,-.011,-.065],[-.395,-.001,.077],[.001,.015,-.047]]:
                    [[-.006,-.013,.035],[-.395,.008,-.071],[.394,.013,.096]]
}
function traySpots(aspect=innerWidth/innerHeight,round=1){
 // Frame the three tickets as a set even when held vertically. The hands
 // approach from +Z, leaving the near edge of the table clear of labels.
 const clamp=(n,a,b)=>Math.min(b,Math.max(a,n))
 const fov=Math.max(clamp(51+(1.8-aspect)*10,44,68),Math.min(99,360/Math.PI*Math.atan(.383/aspect)))
 const height=Math.max(.95,1.346/aspect),d=height/(2*Math.tan(fov*Math.PI/360))
 const plane=.895,aim=1.45+height*(aspect<.8?.046:.066),cam=[0,plane+d*.961,aim+d*.278,0,plane,aim]
 return {tray:{point:[0,.989,1.434],hit:[0,.768,1.45],size:[1.36,.29,.77],cam},
         tickets:trayDeal(round).map(([x,z])=>({point:[x,plane,z+1.45],size:[.351,.055,.497],cam,hit:[x,plane,z+1.45]}))}
}

function buildTray(H){
 const {group,box,cyl,rod,sign,move,root}=H
 const pi=Math.PI,black='#08242b',deep='#10333b',stone='#45706b',green='#235867',cream='#e8e7d5',
       sand='#ad8a64',crab='#834b39',fire='#7ea29f',gold='#cba373'
 const r=group(root,0,0,1.45),round=H.shift||1,upper=.89
 const flat=(base,x,y,z,w,d,fn,n,m)=>{
  const sheet=sign(base,x,y,z,w,d,fn,n,m)
  sheet.rotation.x=-pi/2
  return sheet
 }
 // One worn block prints both ferry tickets; neither copy acquires an
 // accidental visual clue based on a print-order dependent noise pattern.
 function grain(seed){
  let n=seed
  return ()=>{n=(Math.imul(n,1664525)+1013904223)|0;return (n>>>0)/4294967296}
 }
 function wear(c,w,h,seed,count){
  const rnd=grain(seed)
  for(let i=0;i<count;i++){
   c.globalAlpha=.12+rnd()*.4;c.fillStyle=i%2?black:cream
   c.fillRect(rnd()*w,rnd()*h,.8+2*rnd()+(i%9===0?rnd()**6*19:0),1+2*rnd())
  }
  c.globalAlpha=1
 }
 // Folding legs, painted field box, screw heads, shallow drawer with wooden grip.
 for(const side of [-1,1]){
  for(const corner of [-1,1]){
   const x=.571*side,z=.291*corner
   box(r,x,.409,z,.062,.801,.061,stone)
   box(r,x,.078,z,.075,.154,.073,black)
   rod(r,[x,.402,z],[x-.22*side,.723,z],.017,deep)
   rod(r,[x,.25,z],[x,.687,-z],.015,deep)
   box(r,x,.022,z,.102,.034,.09,deep)
  }
  box(r,side*.576,.223,0,.061,.044,.606,black)
 }
 box(r,0,.223,-.294,1.181,.044,.051,black)
 box(r,0,.764,0,1.246,.173,.661,deep)
 box(r,0,.761,.334,1.201,.128,.035,stone)
 for(const side of [-1,1]){
  box(r,side*.125,.755,.374,.033,.048,.075,black)
  box(r,side*.52,.752,.363,.114,.098,.025,deep)
  box(r,side*.52,.779,.378,.084,.029,.012,sand)
 }
 box(r,0,.753,.403,.31,.035,.032,sand)
 box(r,0,.857,0,1.357,.059,.757,black)
 box(r,0,.878,0,1.338,.019,.749,stone)
 box(r,0,.834,.373,1.357,.028,.027,crab)
 for(const edge of [-1,1]){
  box(r,.666*edge,.908,0,.033,.074,.764,sand)
  box(r,.666*edge,.946,0,.035,.005,.718,crab)
  box(r,.645*edge,.917,0,.008,.05,.72,deep)
  box(r,.66*edge,.857,.373,.053,.084,.04,deep)
  for(const z of [-.341,.341]){
   cyl(r,.665*edge,.95,z,.012,.012,.01,black,9)
   box(r,.665*edge,.956,z,.014,.002,.003,sand).rotation.y=.54*edge
  }
 }
 box(r,0,.913,-.36,1.318,.063,.039,stone)
 box(r,0,.948,-.36,1.317,.009,.039,sand)
 // Indigo blotter: old registration rules, scored edges, tide lines left by wet cups.
 flat(r,0,upper,0,1.304,.721,(g,w,h)=>{
  const rand=grain(671)
  g.fillStyle=deep;g.fillRect(0,0,w,h)
  for(let k=0;k<400;k++){
   g.globalAlpha=.04+rand()*.11;g.fillStyle=k%2?stone:black
   g.fillRect(0,rand()*h,w,rand()*11)
  }
  g.lineWidth=2;g.strokeStyle=stone;g.globalAlpha=.55
  for(let i=0;i<3;i++){
   const x=205+i*372
   for(const v of [-1,1])for(const j of [-1,1]){
    const l=x+158*v,m=339+223*j
    g.fillStyle=stone;g.fillRect(l-10,m,20,3);g.fillRect(l,m-10,3,20)
   }
  }
  for(let i=0;i<70;i++){
   g.fillStyle=i%5?stone:sand;g.fillRect(51+i*15.875,h-47,2,i%5?11:21)
  }
  g.globalAlpha=.65
  for(let i=0;i<8;i++){
   g.lineWidth=.9+rand()*3;g.beginPath();g.arc(996,513,105+i,rand()*3,3+rand()*3);g.stroke()
  }
  g.globalAlpha=1;wear(g,w,h,3512,9200)
 },1200,665)
 // Stub of a red carpenter's pencil at the near right edge.
 const pencil=group(r,.339,.905,.303,.048)
 rod(pencil,[-.141,0,0],[.107,0,0],.012,crab)
 rod(pencil,[.111,0,0],[.134,0,0],.013,sand)
 rod(pencil,[.134,0,0],[.147,0,0],.012,deep)
 cyl(pencil,-.157,0,0,.012,.003,.032,sand,6).rotation.z=-pi/2
 rod(pencil,[-.18,0,0],[-.17,0,0],.003,black)
 // Small date wheels sunk into the back rail and a printed brass title strip.
 flat(r,0,.895,-.294,.45,.067,(g,w,h)=>{
  g.fillStyle=sand;g.fillRect(0,0,w,h);g.fillStyle=black;g.fillRect(7,6,w-14,h-12)
  pierLetter22(g,'EXCHANGE',w/2,h/2,w-68,53,cream,black,'press')
  wear(g,w,h,953,418)
 },584,88)
 for(let i=0;i<2;i++){
  const x=-.562+i*.061
  box(r,x,.913,-.295,.053,.042,.06,black)
  flat(r,x,.936,-.295,.047,.058,(g,w,h)=>{
   g.fillStyle=cream;g.fillRect(0,0,w,h)
   punched22(g,i?String(round):'0',21,16,51,83,crab)
  },93,113)
 }
 for(let i=0;i<2;i++){
  const x=.451+i*.092
  box(r,x,.9,-.295,.078,.015,.059,black)
  const lit=box(r,x,.912,-.295,.061,.018,.045,i?gold:fire)
  move(lit,(_,__,f)=>{lit.visible=!!(i?f.tray?.paired:f.tray?.scanned)})
 }
 // A duplicate is an exact second impression. The market press has a broken
 // plate, visible as a tiny missing wedge at the right foot of its triangle.
 function ticketArt(g,w,h,market){
  const color=market?crab:green,stock=market?'#e4dac3':'#dce5db'
  const stroke=(a,b,x,y,k,hue)=>{g.strokeStyle=hue;g.lineWidth=k;g.beginPath();g.moveTo(a,b);g.lineTo(x,y);g.stroke()}
  const shape=(a,k)=>{g.fillStyle=k;g.beginPath();for(const [x,y] of a)g.lineTo(x,y);g.closePath();g.fill()}
  const disk=(r,k)=>{g.fillStyle=k;g.beginPath();g.arc(0,0,r,0,pi*2);g.fill()}
  const write=(text,x,y,size,tint,max)=>{g.fillStyle=tint;g.font=size+'px Pier';g.fillText(text,x,y,max)}
  g.fillStyle=stock;g.fillRect(0,0,w,h)
  g.textAlign='center'
  g.strokeStyle=color;g.lineWidth=5;g.strokeRect(18,18,w-36,h-36)
  g.fillStyle=color;g.fillRect(18,18,w-36,118)
  pierLetter22(g,market?'MARKET':'FERRY',w/2,77,w-105,83,stock,color,market?'press':'port')
  g.save();g.translate(w/2,317);g.rotate(market?-.094:.064)
  if(market){
   const triangle=(a,k)=>shape([[-a*.57,a*.436],[0,-a*.51],[a*.57,a*.436]],k)
   triangle(330,color);triangle(303,stock);triangle(285,color)
   if(typeof stock22!=='undefined'&&stock22.chopPath){
     g.save();g.translate(-71,-22);g.scale(2.82,2.85)
     g.fillStyle=stock;g.fill(new Path2D(stock22.chopPath));g.restore()
   }else write('M',0,98,136,stock,169)
   shape([[125,152],[124,103],[167,153]],stock)
  }else{
   disk(148,color);disk(138,stock);disk(130,color)
   pierLetter22(g,'F',0,-26,92,143,stock,color,'port')
   for(const y of [63,84]){
    g.beginPath();g.moveTo(-78,y)
    for(let x=-78;x<76;x+=39)g.bezierCurveTo(x+15,y-14,x+26,y+12,x+39,y-2)
    g.lineWidth=7;g.strokeStyle=stock;g.stroke()
   }
  }
  g.restore()
  g.setLineDash([15,9]);stroke(31,500,w-31,500,4,color);g.setLineDash([])
  punched22(g,round===1?'017':'018',122,531,308,141,black)
  stroke(51,702,w-51,702,4,color)
  g.fillStyle=black;g.font='600 40px WharfMono';g.fillText(market?round===1?(passage?.batch?.[0]?.sample?'TEST':'NM 1.1'):'NM B':round===1?'D8 A':'D8 B',w/2,752,w-145)
  for(let i=0;i<8;i++)for(const x of [46,w-100]){
   stroke(x+i*7,723,x+i*7,753,i%3===1?5:2,black)
  }
  // One screen, two inks: flecking resists the same places in both ferry copies.
  wear(g,w,h,market?6729:1248,4800)
  g.globalCompositeOperation='destination-out'
  for(const x of [0,w])diskCut(x,500,18)
  for(let i=0;i<=w;i+=12)diskCut(i,market?0:h,3)
  g.globalCompositeOperation='source-over'
  function diskCut(x,y,r){g.fillStyle=black;g.beginPath();g.arc(x,y,r,0,pi*2);g.fill()}
 }
 const deal=trayDeal(round)
 for(let i=0;i<3;i++){
  const [x,z,angle]=deal[i],width=.321,length=.464
  const sheet=group(r,x,upper+.004,z,angle)
  const shadow=group(r,x,upper+.001,z,angle)
  flat(shadow,0,0,0,width+.005,length+.005,(g,w,h)=>{
   g.fillStyle='#071a21';g.fillRect(0,0,w,h)
  },4,4)
  // Warm stock underneath, the face of the slip a millimetre above it.
  box(sheet,0,0,0,width-.009,.003,length-.009,i?cream:sand)
  flat(sheet,0,.0021,0,width,length,(g,w,h)=>ticketArt(g,w,h,!i),552,798)
  const mark=group(sheet)
  for(const dx of [-1,1])for(const dz of [-1,1]){
   box(mark,.17*dx,.001,.213*dz,.012,.012,.07,gold)
   box(mark,.142*dx,.001,.242*dz,.067,.012,.012,gold)
  }
  let began=-1,stacking=false,held=0,lastTime=null
  move(sheet,(t,d,f)=>{
   const drag=f.slipDrag
   if(drag?.card===i){
    const X=x+drag.dx,Z=z+drag.dz
    sheet.position.set(X,upper+.041,Z)
    sheet.rotation.set(-.018,angle+.06*drag.dx,-.03)
    shadow.position.set(X+.018,upper+.009,Z+.015)
    shadow.rotation.y=angle+.06*drag.dx
    held=0;lastTime=t;return
   }
   const flags=f.tray||{},picked=!flags.stacked&&flags.picked===i
   const target=i===2&&!!flags.stacked
   if(target!==stacking){began=target&&lastTime!==null?t:-1;stacking=target}
   const progress=!target?0:f.reduce?1:Math.min(1,(t-began)/.48)
   const u=progress*progress*(3-2*progress),bounce=Math.sin(pi*progress)
   // Use elapsed scene time. Software rendering skips frames on slower phones.
   const elapsed=lastTime===null?d:t-lastTime
   held=f.reduce?Number(picked):held+(Number(picked)-held)*(1-Math.exp(-14*elapsed))
   lastTime=t
   const X=x+(deal[1][0]+.019-x)*u,Z=z+(deal[1][1]-.039-z)*u
   const spin=angle+(deal[1][2]-.059-angle)*u
   sheet.position.set(X,upper+.004+.009*u+.055*held+.137*bounce,Z)
   sheet.rotation.set(-.074*held-.18*bounce,spin,.047*held+.118*bounce)
   shadow.position.set(X+.009+.018*held+.031*bounce,upper+.0015,Z+.008+.014*held+.026*bounce)
   shadow.rotation.y=spin
  })
  // Collect these corners separately from the paper when batching the meshes.
  move(mark,(_,__,f)=>{mark.visible=!f.tray?.stacked&&f.tray?.picked===i})
 }
}
