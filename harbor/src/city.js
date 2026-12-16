// One minute on the street lasts three seconds. The working ledger
// advances only in Ledger.apply or Passage.apply, even if a whole day goes by.
const calendar21={
 open(min){return min>=1140 && min<1440},
 text(min){let m=Math.floor(min)%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')},
 step(d,n){
  const total=d.minute+Math.max(0,n)
  d.cityDay+=Math.floor(total/1440);d.minute=total%1440
  d.clock=(d.minute<325||d.minute>1310)?1:d.minute>406&&d.minute<1040?2:0
 },
 until(d,when){return (when-Math.floor(d.minute)+1440)%1440||1440},
 daylight(m){
  const smooth=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
  return smooth((m-300)/155)*(1-smooth((m-987)/182))
 },
 name(m){return m<300?'Night':m<450?'First light':m<690?'Morning':m<1010?'Afternoon':m<1160?'Dusk':'Evening'}
}
// Colour and wet highlights follow the city clock, never the shift counter.
function cityLight(H,paints,gl,images){
 const {root,move,group,box,rod,rand}=H,T=THREE,sky=paints.sky,water=paints.water
 const river=group(root),dawn=new T.Color('#ffb978'),cool=new T.Color('#6688b2')
 const horizon=sky.map.image
 let bucket=-1
 const grain=group(root)
 const stars=[]
 for(let i=0;i<114;i++){
  const angle=rand()*Math.PI*2,hi=rand()*45+16,x=Math.sin(angle)*91,z=Math.cos(angle)*91
  const mesh=box(grain,x,hi,z,.068+rand()*.13,.1,.1,'#ffedc0');stars.push(mesh)
 }
 // Real crests, with the longest band in the direction of the pilot lamp.
 for(let i=0;i<10;i++){
  let p=group(river)
  for(let j=0;j<21;j++){
   const x=16+rand()*55,z=-5.23+(rand()-.5)*(.12*x+1)
   box(p,x,-1.306,z,.032+rand()*.14,.015,.06+rand()**2*.63,rand()<.5?'#8fa7ae':'#ddcba4')
  }
  move(p,(t,d,f)=>{p.position.y=.04*Math.sin(.7*t+i);p.position.x=Math.sin(t*.81+i)*.28;p.visible=Math.sin(i+t*.71)>.14})
 }
 const data={squall:{value:0},overcast:{value:0},sun:{value:0},haze:{value:0},t:{value:0}}
 if(gl){
  sky.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,data)
   shader.fragmentShader='uniform float sun,haze,overcast;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    float h=smoothstep(.13,.68,vMapUv.y);
    vec3 clear=mix(mix(vec3(.69,.76,.72),vec3(.14,.42,.63),h),mix(vec3(.49,.58,.59),vec3(.11,.21,.27),h),overcast);
    float l=dot(diffuseColor.rgb,vec3(.28,.56,.16));
    float cloud=smoothstep(.20,.45,vMapUv.y);
    float a=clamp((l*.63+cloud*.82)*sun,0.,.88);
    diffuseColor.rgb=mix(diffuseColor.rgb,clear,a);
    diffuseColor.rgb+=vec3(.095,.054,.043)*haze*smoothstep(.09,.21,vMapUv.y)*(1.-smoothstep(.21,.53,vMapUv.y));
   `)
  }
  water.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,data)
   shader.fragmentShader='uniform float sun,haze,t,squall;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
    vec2 st=vMapUv;
    float s=sin(st.y*1204.+sin(st.x*46.+t))*sin(st.x*89.-t*.57);
    float wave=sin(182.*st.x+6.*sin(st.y*144.+t*.41)-t*.63);
    st.y+=s*(.004+squall*.005); st.x+=wave*(.002+squall*.003);
    vec3 basin=texture2D(map,st).rgb;
    vec3 sea=mix(vec3(.009,.043,.081),vec3(.053,.252,.297),sun);
    diffuseColor.rgb=basin*.82+sea*(.49+.12*wave+.11*s)+vec3(.012,.025,.031)*haze;
    diffuseColor.rgb+=vec3(.24,.26,.28)*smoothstep(.81-.18*squall,.99,wave*s);
   `)
  }
  sky.needsUpdate=water.needsUpdate=true
 }
 const source={};for(const k of ['shade','bloom','heat'])source[k]=paints[k].opacity
 move(river,(t,dt,f)=>{
  const m=f.minute||0,sun=calendar21.daylight(m),haze=Math.max(0,1-Math.min(Math.abs(m-376),Math.abs(m-1105))/115)
  const front=sky34(f),cloud=front.wet+.65*front.mist
  data.squall.value=front.wind;data.overcast.value=cloud
  data.sun.value=sun*(1-.16*front.wet);data.haze.value=haze*(1-cloud*.78);data.t.value=t
  if(!gl&&typeof saltSky22==='function'&&bucket!==Math.round(sun*14)){
   bucket=Math.round(sun*14);saltSky22(horizon.getContext('2d'),horizon.width,horizon.height,bucket/14)
   sky.map.needsUpdate=true
  }
  grain.visible=sun<.16&&cloud<.43
  sky.color.setRGB(.64+sun*.47+haze*.36,.72+sun*.42+haze*.14,.94+sun*.24)
  sky.color.multiplyScalar(1-.22*front.wet)
  water.color.setRGB(.67+sun*.53,.76+sun*.54,.89+sun*.36)
  for(const k of ['heat','bloom'])paints[k].opacity=source[k]*(1-sun*.85)
 })
}
// The same hinged cabinet, torn slip, printing head, carbon pad and person
// that are used at arm's length. The wider shore holds no second ticket state.
function streetStall(H,p,tag,glow){
 const {box:B,group:G,move:M,rod:R,sign:S}=H
 const dark='#152e38',brass='#d49f56',cream='#e2debb'
 const interior=G(p),q={...H,root:interior,chapter:1,shift:1}
 // Convert the visitor to the same local frame as the clerk. Only
 // deliberate focus lifts her gaze. Her hands stay attached to the crate.
 let attention=0,local
 M(G(interior),(t,dt,f)=>{
  const meet=f.focus==='market'&&f.marketGuest
  attention+=((meet?1:0)-attention)*(f.reduce?1:1-Math.exp(-dt*(meet?8:4)))
  const eye=meet&&f.eye?{x:p.position.z-f.eye.z,y:f.eye.y,z:f.eye.x-p.position.x}:undefined
  local={...f,eye,focus:meet?'min':''}
 })
 const min=buildPerson({...q,move:(part,fn)=>M(part,(t,dt)=>fn(t,dt,local))},'min',-.94,.15,.36)
 const machine=G(interior),inside={...q,root:machine}
 buildMachine(inside)
 // Re-space just the root mounts. All moving parts keep their local axes.
 for(const obj of machine.children){
  if(obj.position.z< -2){obj.visible=false;continue}
  if(obj.position.x>2){obj.position.set(1.36,0,-.035);obj.scale.setScalar(.67);obj.rotation.y=-.12}
  else if(obj.position.z>1){obj.position.set(-1.688,1.241,-.04);obj.rotation.y=.13}
  else{obj.position.set(.016,.945,.205);obj.rotation.y=0}
 }
 const base=G(interior,-1.688,.505,-.04)
 B(base,0,0,0,.76,1.01,.74,'#1e5155')
 B(base,0,.477,0,.798,.052,.761,'#577c7a')
 B(base,0,.449,0,.798,.013,.761,'#95ac9e')
 B(base,0,-.442,0,.779,.064,.756,'#172f3a')
 B(base,0,.058,.376,.67,.678,.022,'#1d484e')
 B(base,0,.069,.387,.601,.624,.03,'#245158')
 for(let i=0;i<5;i++)B(base,-.131,.256-.037*i,.404,.214,.017,.009,dark)
 for(let d of [-1,1])B(base,.29*d,.136,.394,.027,.172,.023,'#607875')
 // Thumb cutout and a lower stack of torn scraps. The numbered slip
 // belongs in the press. No ticket is implied by the pedestal itself.
 B(base,.097,-.063,.435,.312,.112,.062,'#142935')
 for(let i=0;i<3;i++){
  const m=B(base,.087+i*.014,-.113-i*.015,.466+i*.004,.138,.193,.012,i===2?'#9eb6ac':'#a19274')
  m.rotation.z=(i-1)*.216
 }
 B(interior,.012,.462,0,.84,.926,.84,'#64433a')
 B(interior,.012,.935,0,.91,.06,.92,brass)
 tag(interior,.02,.66,.43,.6,.183,'BOOK',dark,cream,-.075,true)
 const locker=buildLocker(q,1.36,-.035,-.12);locker.scale.setScalar(.67)
 B(p,0,2.72,-.06,4.55,.13,1.38,'#184452')
 for(let i=0;i<15;i++) B(p,-2.1+i*.3,2.64,.53,.296,.168,.11,i%3?'#1a7875':'#ecd8ac')
 R(p,[-2.12,2.54,.5],[2.12,2.54,.5],.016,dark)
 tag(p,-.44,2.311,.019,2.25,.347,'NIGHT MARKET',dark,cream,-.04)
 tag(p,1.32,2.34,.06,1.04,.314,'19 – 24',cream,dark,.026,true)
 const light=G(p,-.9,2.54,.304);glow(light,0,0,0,1.81);B(light,0,0,0,1.63,.036,.037,cream)
 const shutter=G(p,0,2.48,.664)
 for(let i=0;i<23;i++){
  B(shutter,0,-.1*i,0,4.48,.099,.034,i%3?'#345463':'#305060')
  B(shutter,0,-.1*i-.041,.021,4.45,.008,.017,'#698b8a')
 }
 tag(shutter,-.773,-1.018,.037,1.207,.48,'19:00',dark,cream,-.067,true)
 tag(shutter,.923,-1.743,.033,.59,.39,'04',cream,dark,.032)
 const slip=G(p,.05,.96,.495)
 B(slip,0,.067,0,.289,.139,.018,cream)
 for(let i=0;i<4;i++)B(slip,-.026,.107-i*.024,.014,.182,.008,.009,dark)
 M(slip,(t,dt,f)=>{slip.visible=f.printed&&!f.skipped&&!!s.book;slip.rotation.x=.165*Math.sin(t*2)})
 M(min,(t,dt,f)=>{
  min.visible=!!f.marketGuest&&calendar21.open(f.minute)
  const idle=f.reduce?0:Math.sin(t*.81)
  min.rotation.y=.31+.07*idle*(1-attention)-.14*attention
  min.position.x=-.94-.034*attention
 })
 M(shutter,(t,dt,f)=>{
  const open=calendar21.open(f.minute)
  shutter.visible=!open||f.minute>1431
  shutter.scale.y=open?.06+(f.minute-1431)/65:1
 })
 M(light,(t,dt,f)=>light.visible=calendar21.open(f.minute))
}
function linerOffset(sail){
 const p=Math.max(0,1-sail)
 return {x:-15*p*p,z:75*p*p*(1+.2*sail)}
}
// Salt Pier Port Office • two prints on the same stock. North stays up.
// Traced shops go on the pencil layer. A printed route never moves the player.
function coastChart(d,aboard){
 const ink='#173949',water='#548f90',pine='#28696a',cream='#f2e9cb',white='#fff6da',sky='#a8c7b6',brass='#e0ad54',red='#bb573d',blue='#304f83'
 const {view,boat}=d,base=aboard?47:8.2,sw=aboard?1152:1600,sh=aboard?760:1436
 const X=x=>aboard?565+base*x:314+base*x,Y=z=>aboard?425+base*(z-21):718+base*z
 const p=(path,c=ink,line='none',width=1,more='')=>`<path d="${path}" fill="${c}" stroke="${line}" stroke-width="${width}" ${more}/>`
 const l=(path,c=ink,w=1.6,attr='')=>p(path,'none',c,w,attr)
 const r=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`
 const o=(x,y,r,c,line='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${line}" stroke-width="${w}"/>`
 const at=(x,y,a,scale=1,rotation=0)=>`<g transform="translate(${x} ${y}) rotate(${rotation}) scale(${scale})">${a}</g>`
 const tx=(x,y,msg,size=22,c=ink,face='Voice',tilt=0,anchor='middle',edge='',space=0)=>`<text transform="translate(${x} ${y}) rotate(${tilt})" text-anchor="${anchor}" font-family="${face},ShoreSerif,serif" font-size="${size}" letter-spacing="${space}" fill="${c}"${edge?' paint-order="stroke" stroke="'+edge+'" stroke-width="5"':''}>${msg}</text>`
 const seq=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('')
 let seed=9182
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const seen=k=>d.visits?.[k]||d.traced?.[k]||d.seen?.[k]||d.gifts?.[k]
 const defs=`<defs>
   <pattern id="whScreen" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(23)">${o(2,2,1.25,'#264c542f')}</pattern>
   <pattern id="whSlats" width="8" height="7" patternUnits="userSpaceOnUse">${r(0,0,8,7,'#f0dbac')+l('M0 0H8','#bd845e88',1.4)}</pattern>
   <pattern id="whWater" width="111" height="64" patternUnits="userSpaceOnUse">${l('M4 8q8 4 16 0t16 0t16 0M29 14h13m9 31q9 3 17-1t19 1m-29 6h17m11-25h14M1 34h7M7 57h17M77 5h13','#c9dbc444',1.35)}</pattern>
   <pattern id="whShade" width="5" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">${r(1,0,1.55,6,'#162b3f58')}</pattern>
  </defs>`
 const compass=at(aboard?1047:1476,103,o(0,0,34,'none',cream,1)+o(0,0,29,'none',cream,2)+seq(16,i=>at(0,0,l('M0 -30v4',cream,1),1,i*22.5))+p('M0 -44L9 -9L39 0L7 7L0 42L-8 8L-40 0L-8 -9Z',white,ink,1.6)+p('M0 -44L0 0L-8 -9ZM0 42L0 0L7 7ZM0 0L39 0L9 -9ZM0 0L-40 0L-8 8Z',ink)+o(0,0,4,brass,ink)+tx(0,-49,'N',17,white,'Pier'))
 // Sky and water are printed in two plates. An uninked rim follows the coast.
 const sea=r(10,10,sw-20,sh-20,water)+r(10,10,sw-20,sh-20,'url(#whWater)')+
   seq(aboard?64:155,i=>at(19+random()*(sw-66),22+random()*(sh-56),l('M0 0q6 3 11 0t11 0m-13 4h6',i%3?'#dde1be75':'#21445355',1),.43+random()*.88))
 const fish=p('M-30 1L-44 -11Q-41 -1 -46 10L-30 5Q-10 21 17 13L37 4L30 1L37 -2Q13 -23 -16 -10Z',brass,ink,2)+p('M-18 -9L-4 -20L7 -13M-6 10L-2 20L5 10',red,ink,1.4)+l('M-31 2Q10 -6 18 1M-16 -9L-24 8M-6 -12L-14 11M6 -12L-2 14M19 -10Q9 -1 18 12',ink,1.8)+o(24,-4,3,white,ink,2)
 const gull=l('M-17 -4Q-4 -4 0 4Q4 -7 15 -8',cream,2.7)
 const beacon=p('M-13 0L-7 -46H7L13 0Z',white,ink,2.1)+p('M-12 -7H12L11 -14H-11ZM-10 -23H10L9 -29H-9ZM-8 -37H8L7 -42H-7Z',red)+r(-12,-48,24,4,ink)+r(-6,-61,12,13,brass)+l('M-6 -48V-61H6V-48M0 -76V-62',ink,2.5)+p('M-12 -60L0 -71L12 -60Z',red,ink,1.6)+r(-3,-8,6,9,ink)+l('M10 -54L68 -64L72 -44Z','#fff4b680',1)+p('M10 -54L68 -64L72 -44Z','#fff4b64f')
 const crane=l('M-27 1L-5 -61H5L21 1M-19 -25H13M-17 -31L13 -19M-14 -22L10 -34M0 -54V-90M-97 -60L0 -88L53 -59',ink,2.8)+p('M-98 -62L55 -62L52 -53H-98Z',brass,ink,2)+seq(15,j=>l('M'+(-97+10*j)+' -61l6 8l5 -8',ink,1.5))+r(-13,-53,26,15,red)+r(-10,-51,21,7,ink)+l('M-96 -53V-24Q-60 -11 -12 -38',ink,1.6)+seq(6,j=>at(-86+j*12,-22+Math.sin((j+.6)*.51)*8-2*j,p('M-4 0H4L3 10L-4 11Z',[white,red,brass][j%3]),1,15))
 const liner=p('M-97 -21L-61 -18L-6 -16L64 -18L101 -22L84 -1L-84 1Z',ink,ink,2)+p('M-89 -8Q0 -2 91 -9L84 0H-85Z',red)+p('M-76 -20L-78 -42H-58L-55 -54H37L55 -44H74L70 -19Z',cream,ink,2)+r(-79,-43,155,4,pine)+r(-54,-56,95,5,ink)+r(-27,-74,25,18,red)+r(-28,-78,27,6,ink)+seq(13,i=>r(-70+11*i,-35,7,9,pine))+seq(14,i=>o(-76+i*11,-14,1.9,cream))+l('M-57 -43V-81M39 -47V-90M-79 -44L-56 -74L-28 -53M-2 -58L39 -83L75 -42',ink,1.7)+p('M40 -89l22 5l-22 4Z',brass)+l('M-121 3q8 5 18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0M-80 11H2m19 1h38m-96 5h53',cream,2)
 const tug=p('M-39 -9Q-11 -4 39 -10L29 0H-29Z',ink)+p('M-23 -8V-23H9V-29H22V-7Z',cream,ink,1.8)+r(-14,-34,10,11,red)+r(-14,-37,10,4,ink)+l('M12 -29V-41M-38 -11H38',ink,2)+seq(4,i=>r(-19+i*10,-20,6,6,pine))+l('M-49 2Q-39 6 -30 2T-12 2T6 2T24 2T42 2M-28 7H21',cream,1.8)
 const waves=(x,y,count)=>at(x,y,seq(count,i=>at(random()*175-80,random()*55-25,l('M0 0h'+(5+random()*64).toFixed(1),i%2?'#d5e1c65c':'#2245514a',1.8))))
 // Sets of irregular tong lau balconies: ochre tile, louvered windows and
 // corrugated awnings. Fit rooflines behind, not across, the walking surface.
 function house(x,y,w,h,c){
  const n=Math.min(5,Math.floor(w/10)),rows=Math.max(1,Math.floor((h-11)/15)),a=w/n
  return at(x,y,p(`M0 0V-${h}L${w} -${h-2}V1Z`,c,ink,1.55)+
   p(`M${w-5} -${h}L${w} -${h-2}V1H${w-6}Z`,'url(#whShade)')+
   r(-2,-h,w+4,3,ink)+r(4,-h-4,8,3,ink)+l(`M5 -${h+4}v-6m-4 3h11`,ink,1.4)+
   seq(rows,q=>seq(n,j=>r(j*a+2,-h+6+q*14,a-4,8,(j+q)%3?ink:white)+r(j*a+3,-h+7+q*14,2,5,sky))+
    r(-1,-h+14+q*14,w+2,2,pine))+
    r(3,-10,w-7,10,ink)+seq(n,j=>p(`M${j*a} -13h${a+1}l-2 6h-${a+1}Z`,j%2?white:red,ink,.7)))
 }
 const stamp=(x,y,word,color=red)=>at(x,y,o(0,0,28,'none',color,2.5)+o(0,0,23,'none',color,1.25)+l('M-13 -12h26M-13 12h26',color,1.7)+tx(0,7,word,18,color,'ShoreSerif'),1,-14)
 const cityTitle=at(262,158,tx(0,0,'SALT PIER',77,ink,'Pier',0,'middle','',2.8)+tx(-2,-3,'SALT PIER',77,white,'Pier',0,'middle','',2.8)+l('M-139 18H139',cream,1.5),1.04,-3)
 const deckTitle=at(255,114,tx(0,0,'PASSENGER DECK',52,ink,'Pier',0,'middle','',2)+tx(-2,-3,'PASSENGER DECK',52,white,'Pier',0,'middle','',2)+l('M-161 14H153',cream,1.4),1,-3)
 const seaText=(x,y,msg,size=23,angle=0)=>tx(x,y,msg,size,white,'Voice',angle,'middle',pine)
 // North keeps the same axis on both prints even while the liner approaches.
 function passengerDeck(){
  const seat=r(-47,-8,101,34,'#33455553')+r(-51,-19,103,33,ink)+seq(4,j=>r(-48,-16+j*8,96,5,j===0?brass:cream))+r(-40,-18,4,36,red)+r(35,-18,4,36,red)
  const buoy=o(0,0,16,'none',ink,10)+o(0,0,16,'none',white,7)+seq(4,j=>at(0,0,r(-5,-20,10,9,red),1,90*j))
  const shape='M150 240L375 234H525V225H608V234H924Q983 233 983 288L985 561Q985 623 915 626L219 625Q148 625 148 563Z'
  const deck=p(shape,'#18485766',pine,20)+p(shape,'url(#whSlats)',cream,13)+l(shape,ink,3)+
    l('M158 566V249H518M615 249H925Q975 249 975 292V560Q976 616 914 616L216 615Q158 615 158 566',pine,2)+
    seq(4,j=>r(526,228+j*7,80,2,ink))+   seq(2,j=>at(j?783:347,236,buoy,.78))+seq(2,j=>at(j?990:142,365,r(-5,-13,10,26,pine)+r(-6,-15,12,4,brass)))+
   seq(2,j=>seq(7,k=>o(j?978:155,270+k*47.5,3.4,pine)))+
   seq(2,j=>seq(5,k=>o((j?625:177)+k*74,241,3,pine)))+
   seq(2,j=>at(j?639:491,247,o(0,0,9,cream,ink,2.4)+o(0,0,6,red)))+
   seq(2,j=>seq(2,k=>at(X((j?1:-1)*(4.32+k*2.9)),Y(21.2),seat)))+
   seq(7,i=>i===3?'':o(X((i-3)*2.32),Y(22.5),6,sky,ink,3))+
   seq(7,i=>i===3?'':at(X((i-3)*2.32),612,r(-16,-4,32,8,pine)+o(0,0,6,brass,ink,1.5)))+
   r(526,607,76,11,pine)+r(531,608,66,6,white)+tx(564,592,'Salon B',23,pine,'Voice',0,'middle',cream)+
   at(932,548,buoy,.84)+
   at(365,433,seq(2,j=>r(-16+j*16,-8,12,19,white))+l('M1 -9v20M-14 -5h8M3 -5h8M-14 0h10M3 0h10',ink,1),1,-9)+
   at(771,432,o(0,0,11,cream,red,2.8)+o(0,0,7,pine)+l('M10 -3c9 -3 11 6 1 7',red,2.4),1,-16)
  const bell=p('M-18 6Q-9 2 -11 -13Q-9 -27 0 -25Q11 -26 11 -13Q12 2 18 6Z',brass,ink,2)+o(0,10,4,ink)+l('M0 -32v6M-12 -1h24',ink,2)+l('M-5 -19Q-8 -15 -8 -6',cream,2)+l('M0 13q4 9 1 16',red,2.4)
  const glass=seq(2,i=>at(i?11:-11,0,p('M-6 7L-9 -11H9L6 7Z',ink)+o(0,-11,9,sky,ink,2)+o(-2,-13,3,white)+r(-7,8,14,5,ink)))+r(-7,-4,14,6,ink)
  return deckTitle+at(819,137,liner,.96)+at(59,331,tug,.83)+at(650,125,gull)+at(626,94,gull,.7)+deck+
   at(X(-6.85),Y(18.1),glass)+at(X(2.76),Y(17.9),bell,1.2)+
   at(X(6.67),Y(18.4),fish,.87,-9)+at(X(-2.65),Y(19.4),r(-25,-13,56,34,'#33455553')+r(-28,-16,54,31,red)+o(8,-8,6,brass)+r(-26,-12,3,22,cream)+l('M-28 -16h54v31h-54ZM-7 -16v-5h13v5M-17 -14v28M15 -14v28',ink,2),1,-8)+
   at(-6,0,tx(569,305,'Gangway',24,pine,'Voice',0,'middle',cream))+l('M563 279V259m-5 6l5 -6l5 6',pine,2)+
   seaText(234,206,'Rail')+seaText(698,211,'Bell')+
   tx(265,481,'Bench',24,pine,'Voice',-4,'middle',cream)+
   (d.visits?.bell?stamp(946,672,'SP',cream):'')+(seen('loom')?tx(900,368,'Wind fish',24,blue,'Voice',4,'middle',cream):'')+
   waves(1017,510,6)+waves(383,665,14)+at(168,692,gull,.88)+at(212,661,gull,.69)+waves(509,115,7)
 }
 function oldTown(){
  const base=10.5,X=x=>420+base*x,Y=z=>440+base*z
  // Boundaries, canal sides and two basins follow the survey in metres.
  const ground='M-28.7 -36.6H-10.45V-33.8H-5.25V-31.65H23.33V-17.72H15.78V.45H24.1V3.15H15.78V6.91H1.55V17H8.8V25.2H-8.8V17H-1.55V6.91H-5.65V-1.8H-11.78V-11.29H-22.46V-17.85H-25.16V-23.16H-28.7Z'
  function metres(path,col,stroke='none',w=1){return at(X(0),Y(0),p(path,col,stroke,w),base)}
  const faded='M-25.16 -23.16H-5.32V-17.83H-25.16ZM-10.45 -33.82H-5.32V-28.4H-10.45ZM-10.26 -11.3H-5.3V-9.8H-10.26ZM-8.35 -4.2H-11.78V-1.79H-8.35Z'
  const quay='M9.48 -28.26H14.58V-23.24H9.48ZM14.58 -28.24H16.92V-27.45H14.58ZM21.59 -31.04H22.42V-28.45H21.59ZM21.83 -21.77H22.42V-18.94H21.83ZM5.78 -6.6V2.5H5.98V-6.6ZM5.78 -8.82H8.14V-7.53H11.92V-8.82H13.45V-6.6H5.78ZM8.25 -4H11.7V.73H8.25ZM8.25 2.66H12.95V6.82H8.25ZM11.7 -3.9H13.08V.62H11.7Z'
  const shore=metres(ground,'none','#254f5933',3.2)+metres(ground,cream,sky,1.2)+metres(ground,cream,ink,.32)+
   metres(faded+quay,'#d6ab69',ink,.18)+metres(faded+quay,'url(#whShade)')+
   metres('M-8.6 17.2H8.55V25H-8.6ZM-1.31 7H1.31V17H-1.31ZM15.59 .56H24V3H15.59Z','#ebc27a')+
   r(330,622,179,80,'url(#whSlats)')+r(407,515,26,100,'url(#whSlats)')+r(584,447,87,24,'url(#whSlats)')
  const path='M420 222H622V128H497V222M420 144H497M604 129V188L588 201V222M420 617V169H164M420 475H494V385H569V459L664 459M494 459H569M222 287H566M420 367H307V287M199 169V67H294'
  const passages=l(path,'#d4bd91',3,'stroke-dasharray="1 7"')+
   r(479,369,5,98,ink)+r(505,446,51,22,cream)+l('M506 459H569','#d4bd91',3,'stroke-dasharray="1 7"')+
   l('M483 350H506V358H545V350H562V371H483Z',ink,2)+r(517,328,15,19,ink)+
   r(485,379,5,19,pine)+r(512,404,43,28,'url(#whShade)')+
   // Distinct stairs and doorway above the wash house.
   seq(14,i=>r(207+i*4.6,60,1.3,17,pine))+l('M206 77H310M223 78V123H245M286 123H310V77',ink,2.2)+l('M235 67h29l-6 -5m6 5l-6 4',ink,2.5)
  // The open ends of the block and both sheds are marked at pavement level.
  const backLane=seq(2,j=>r(617,j?211:112,40,32,'#55877a2b')+
   l(j?'M618 240v-29h38v29':'M618 142v-29h38v29',pine,1.7))+
   seq(2,j=>seq(2,k=>o(521+j*50,112+k*131,2.5,pine)))+
   r(518,149,5,17,pine)+r(511,166,7,8,red)+
   at(X(8.77),Y(-24.28),p('M-10 -3H10Q8 7 0 7T-10 -3Z',red,ink,1.3)+l('M-11 -3H11M-5 7H5',ink,1.8)+l('M0 -6l4 -7m0 7l4 -7',pine,1.3))+
   l('M586 152v43M589 152v43',brass,1.08)+
   at(X(15.24),Y(-26.64),r(-4,-5,8,10,pine)+r(-2,-3,4,3,cream))+
   at(X(20.9),Y(-20.35),p('M-10 -1Q-1 -16 10 -1Z',brass,ink,1.5)+l('M0 -1v7q-3 6 -5 0',ink,1.7))+
   at(X(21.52),Y(-29.75),r(-11,-11,22,22,pine)+tx(0,6,'12',17,white,'Voice',0,'middle'))+
   l('M650 128L683 105',cream,1.8)+seaText(701,102,'Station',21,-3)+
   l('M648 228L674 243',cream,1.8)+seaText(693,260,'Shelter',20,-4)+
   tx(470,192,'Noodles',17,ink,'Voice',-2,'middle',cream)+
   tx(470,161,'Home',18,blue,'Voice',-6,'middle',cream)+l('M494 158L515 155',blue,1.6)
  const blocks=seq(5,j=>house(157+41*j,249,39,[39,43,32,40,38][j],[sky,brass,white,sky,brass][j]))+
   house(311,140,53,44,brass)+house(306,331,55,17,sky)+house(300,420,32,29,brass)+
   house(508,444,36,38,sky)+house(509,508,46,35,brass)+

   r(232,80,70,13,pine)+seq(4,j=>o(240+j*18,86,5,white,ink,1.6))+
   p('M239 196V183H307V196Z',pine,ink,2)+seq(8,j=>r(240+j*8.2,183,4,8,j%2?brass:white))+
   r(128,124,8,35,sky)+o(142,141,9,'none',red,2)+
   l('M292 260Q308 269 327 260',pine,1.6)+seq(4,i=>r(294+i*9,263,6,10,[sky,brass,red,sky][i]))+
   r(333,654,55,12,pine)+r(452,654,55,12,pine)+
   seq(6,j=>o(355+j*26,676,3.3,ink))+p('M553 396h8l12 5v13h-20Z',red,ink,1.3)+
   seq(3,j=>r(552+7*j,396,4,18,cream))+
   at(425,128,beacon)+at(687,193,crane,.52)+at(278,373,fish,.98,-15)+
   l('M579 354V337h22v20M591 337l-12 10M594 357h14l-3 10h-8Z',ink,1.85)+
   at(626,452,p('M-16 0V-16H16V0Z',cream,ink,1.8)+r(-18,-19,36,6,red)+r(-12,-11,24,7,pine))+
   at(554,288,r(-8,-3,16,6,brass)+l('M-9 -4H9m-18 8H9',ink,1.6))
  const tags=tx(245,151,'Lantern Lane',22,ink,'Voice',0,'middle',cream)+
   tx(269,304,'The Cut',22,ink,'Voice',-1,'middle',cream)+tx(405,360,'Fish Street',24,ink,'Voice',-90,'middle',cream)+

   tx(410,230,'Exchange',18,ink,'Voice',-4,'middle',cream)+
   tx(523,264,'North Quay',21,ink,'Voice',-3,'middle',cream)+
   seaText(621,382,'Old Quay',25,-5)+l('M590 384l-22 16',cream,2)+
   tx(644,422,'Market',20,ink,'Voice',-4,'middle',cream)+l('M610 420L558 422m8 4l-8 -4l8 -5',pine,2)+
   tx(416,647,'Liner',20,ink,'Voice',-3,'middle',cream)+
   seaText(486,50,'Breakwater',20,0)
  const outside=at(222,622,liner,1.02,-3)+at(143,509,gull,1.12)+at(91,525,gull,.79)+at(159,484,gull,.88)+
   at(97,252,tug,1.06)+waves(199,648,13)+waves(523,547,8)+waves(1019,664,10)+waves(713,188,9)
  const pencil=blue,word=(x,y,t,k=-5)=>tx(x,y,t,21,pencil,'Voice',k,'middle',cream)
  const known=(k,x,y,label,angle=-5)=>{
   if(!seen(k))return ''
   const a=saltPlaces.find(b=>b.id===k)
   if(!a)return ''
   const u=X(a.x),v=Y(a.z)
   return '<g data-found="'+k+'">'+l('M'+u+' '+v+' L'+x+' '+(y-7),pencil,1.75)+at(u,v,l('M-5 -1Q-4 -6 4 -3Q10 2 2 5Q-7 7 -5 -2L-3 -5',pencil,2))+word(x,y,label,angle)+'</g>'
  }
  const marks=known('back32',562,195,'Bus stop',-3)+known('foundry',201,412,'Repairs')+known('radio',129,330,'Rain cat')+
   known('spin',145,103,'Wash')+known('loft',280,40,'Roof')+
   known('tides',631,510,'Boat shed')+known('skip',562,579,'Stones')+
   known('crane',346,181,'Claw')+known('caps',152,200,'Tea')+
   known('court',86,123,'Hoops')+known('pins',254,178,'Pins')+
   known('ice',320,503,'Ice')+known('cat',379,529,'Cat')+
   known('busker',467,315,'Pots')+known('press',319,455,'Bills')+
   known('oldseat',607,326,'Bench')+known('sleep',347,306,'Shade')+
   known('shelf',262,349,'Shelf')+known('wash',299,254,'Line')+
   known('gate',492,550,'Drum')+known('bowls34',474,171,'Bowls')+
   known('mugs34',698,212,'Tea stall')+known('rings34',664,350,'Floats')+
   (d.gifts?.foundry?stamp(98,416,'RC',cream):'')
  return outside+shore+passages+blocks+backLane+tags+marks
 }
 // All piers and the route on the sheet are taken from the pilot's own
 // coordinates. Stairs and promenades share their footprint with the walk.
 function town(){
  const west=at(X(0),Y(0),at(-420,-440,oldTown()),base/10.5)
  const meter=(x,z,w,h,c)=>r(X(x),Y(z),w*base,h*base,c)
  const drawLand=(x,z,u,v,paper,border,t)=>p('M'+X(x)+' '+Y(z)+'H'+X(u)+'V'+Y(v)+'H'+X(x)+'Z',paper,border,t)
  const ground=[...upper3Ground,...(typeof grove33Ground==='undefined'?[]:grove33Ground),...(typeof tide33Ground==='undefined'?[]:tide33Ground),...(typeof gardens31Ground!=='undefined'?gardens31Ground:[])]
  const plate=ground.map(([x,z,u,v])=>drawLand(x,z,u,v,cream,'#254f5933',21)).join('')+
    ground.map(([x,z,u,v])=>drawLand(x,z,u,v,cream,sky,10)).join('')+
    ground.map(([x,z,u,v])=>drawLand(x,z,u,v,cream,ink,3)).join('')+
    ground.map(([x,z,u,v])=>drawLand(x,z,u,v,cream,cream,.3)).join('')
  const treads=ground.map(([x,z,u,v,a,b,axis])=>{
   if(a===b)return (x===100.26||x===52.56)?meter(x,z,u-x,v-z,'url(#whSlats)'):''
   const t=axis==='x'
   return meter(x,z,u-x,v-z,'#e8c37e')+
    seq(8,k=>t?meter(x+(u-x)*k/8,z,.11,v-z,pine):meter(x,z+(v-z)*k/8,u-x,.11,pine))
  }).join('')
  // Two windows of unprinted paper separate the stairs from the old bath.
  const hill=plate+treads+
    meter(129.1,-35,13.8,14.9,sky)+meter(129.1,-35,13.8,14.9,'url(#whScreen)')+
    at(X(136),Y(-27.5),l('M-48 -53H48V53H-48ZM-48 0H48M-14 -53V-31H14V-53M-14 53V31H14V53',cream,2)+
       o(0,0,12,'none',cream,2)+o(0,-31,8,'none',cream,2)+o(0,31,8,'none',cream,2)+o(0,-43,3,red)+o(0,43,3,red))+
    at(X(114),Y(-29.6),house(-23,0,40,46,brass)+house(19,0,33,57,sky)+house(54,0,29,31,white))+
    at(X(123),Y(-9.2),house(6,0,28,41,brass))+
    at(X(110),Y(-10.3),house(5,0,27,37,sky)+house(33,0,17,24,brass))+
    at(X(111.5),Y(12),house(-18,0,34,29,sky),.91)+
    at(X(111.5),Y(12.8),l('M-18 0H19M-15 -2V15M16 -2V15',ink,1.8)+seq(4,j=>r(-13+7.3*j,.9,6.5,11,j%2?blue:pine)))+
    meter(106.45,5,7.55,.22,pine)+
    meter(117.5,-23.55,5,4.2,d.seen?.dryroom?sky:'#a68664')+
    seq(5,i=>o(X(117.9+i*1.04),Y(-18.6),1.9,pine))+
    l('M'+X(104.9)+' '+Y(-22)+'V'+Y(-3),pine,1.1,'stroke-dasharray="1 5"')

  // A lantern slide, the stepped rain pool and a glasshouse stand on
  // the promenades themselves. Damp imprints gather on a return visit.
  const pavilion=at(X(116),Y(-53),r(-36,-40,72,40,ink)+r(-32,-36,64,32,cream)+
    p('M-30 -6L-12 -21L-3 -20L9 -29L30 -5Z',sky)+o(-19,-26,5,brass)+
    l('M-34 0V6M34 0V6M-37 -40H37',ink,3.4)+
    seq(3,i=>seq(6,j=>r(-31+11*j,15+13*i,8,8,i%2?red:pine)+r(-31+11*j,22+13*i,8,2,ink))))
  const pool=meter(65,-63.65,8,7.3,ink)+meter(65.27,-63.38,7.46,6.76,water)+
    meter(65.27,-63.38,7.46,6.76,'url(#whWater)')+at(X(76.5),Y(-60),o(0,0,14,'none',pine,2)+o(0,0,9,brass,ink,1.8)+
      l('M0 0L2 -9M0 0L-5 1',ink,2))+
    at(X(60.4),Y(-71.1),l('M-25 0H25M-24 -3V10M24 -3V10',ink,2)+seq(6,j=>r(j*7.7-22,1,5.4,9.7,j%3?blue:brass)))+
    meter(57,-54,6,3.8,'url(#whShade)')+at(X(60),Y(-52.4),tug,.57)
  const glass=at(X(120.5),Y(50.5),r(-54,-45,108,90,'#8bb9ae')+
    p('M-53 -32L0 -46L53 -32V-19L0 -32L-53 -19Z',sky)+
    p('M-53 -44L0 -65L53 -44L0 -30Z',pine,ink,1.8)+
    l('M-53 44V-44L0 -30L53 -44V44H-53ZM0 -30V44M-53 13L0 23L53 13',ink,2)+
    seq(7,j=>l('M'+(-42+14*j)+' '+(-30-Math.abs(3-j)*3.7)+'V43',cream,1.4))+
    seq(6,j=>at(-42+j*17,38,p('M0 0Q-20 -20 -3 -18L1 -31L7 -14Q23 -19 0 0Z',j%2?pine:ink),.84))+
    r(-19,19,13,27,cream)+r(-18,21,11,25,pine))
  const garden=glass+meter(117,60,7,5,pine)+meter(117.25,60.25,6.5,4.5,water)+meter(117.25,60.25,6.5,4.5,'url(#whWater)')+
    (typeof gardens31Beds!=='undefined'?gardens31Beds.map(([x,z,u,v])=>z>56||x>128||x<113?
     meter(x,z,u-x,v-z,'#887753')+meter(x+.11,z+.11,u-x-.22,v-z-.22,pine):'').join(''):'')+
    at(X(141),Y(54.4),l('M-16 0H16M-12 0V20M12 0V15M-3 0V10',ink,1.75)+o(-12,20,3.5,red)+o(12,15,3.5,brass)+o(-3,10,3.5,pine))
  const reserve=pool+pavilion+garden
  const lit=haven3.solids.map(({kind,x,z,w,d})=>{
   const a=x-w/2,b=z-d/2
   if(kind==='island'||kind==='annex'||x===54.28)return ''
   if(kind==='rock')return at(X(x),Y(z),p('M-12 8L-5 -8L-1 -8L5 7L10 0L18 8Z',sky,ink,1.5)+l('M-15 10h19m7 0h8m-20 5h8',cream,1.2))
   if(kind==='skiff')return at(X(x),Y(z),tug,.5)
   if(kind==='wall'&&x===66.9)return drawLand(a,b,a+w,b+d,cream,sky,7)+drawLand(a,b,a+w,b+d,cream,ink,2)+
     meter(a+.3,b+.35,w-.6,d-.7,'url(#whScreen)')+at(X(x),Y(z+2.2),beacon,.84)
   if(kind==='house'&&x>39)return meter(a,b,w,d,'url(#whSlats)')+at(X(x),Y(z),house(-16,-2,32,30,sky)+house(-16,32,32,28,white))
   if(kind==='wall')return drawLand(a,b,a+w,b+d,sky,ink,1.5)+meter(a,b,w,d,'url(#whShade)')+
    seq(11,i=>r(X(a+.65+i*1.42),Y(z)-4,5,8,i%2?white:brass))
   if(x>39)return meter(a,b,w,d,'url(#whSlats)')
   return drawLand(a,b,a+w,b+d,'#d8b278',ink,1.75)+meter(a,b,w,d,'url(#whSlats)')+
     at(X(x),Y(z),kind==='pier'?seq(6,j=>r(j*8-23,-5,6,10,j%2?pine:sky)):
      house(-20,3,39,16,sky))
  }).join('')
  // Match the numbered openings on the model to the actual lattice
  // bridge. Its thin girders sit under the ink of a plotted course.
  const legs=haven3.solids.filter(a=>a.x===35.8)
  const spans=legs.slice(0,-1).map((a,k)=>{
   const b=legs[k+1],x=X(a.x+a.w*.42),y=Y(a.z),D=Y(b.z)-y
   const beam=l('M0 0V'+D+'M5 0V'+D,ink,1.25)+
    seq(8,j=>l('M0 '+(j*D/8)+'L5 '+((j+1)*D/8),ink,1))
   return at(x,y,beam+r(6,D/2-9,20,18,pine)+tx(16,D/2+5,'0'+(k+1),14,cream,'Pier'))
  }).join('')
  const heading=haven3.position(boat)
  const stamps=(key,u,v,word)=>{
   if(!seen(key))return ''
   const loc=saltPlaces.find(p=>p.id===key)
   if(!loc)return ''
   const a=X(loc.x),b=Y(loc.z)
   return '<g data-found="'+key+'">'+l('M'+a+' '+b+'L'+u+' '+(v-5),blue,1.25)+o(a,b,3.3,'none',blue,1.8)+
    tx(u,v,word,16,blue,'Voice',-4,'middle',cream)+'</g>'
  }
  const names=(Almanac33.knows(Almanac33.load(d),136,-27)?seaText(1436,407,'Ridge Court',24,-2):'')+
    tx(X(106.7),Y(-11.5),'The Strand',19,ink,'Voice',-90,'middle',cream)+
    tx(X(119),Y(-4.14),'Bath Road',19,ink,'Voice',0,'middle',cream)+
    stamps('boil',1293,748,'Congee')+stamps('switchback',1475,587,'Backspin')+
    stamps('returner',1249,562,'Landing')+stamps('dryroom',1348,530,'Darkroom')+
    stamps('selvedge',1277,836,'Dye rack')+
    stamps('measure3',1009,210,'Water clock')+stamps('basin3',761,282,'Gate')+
    stamps('eaves3',756,119,'Drying line')+stamps('film3',1365,330,'Cinema')+
    stamps('mist31',1418,1105,'Rain wheel')+stamps('folio31',1193,1100,'Leaf press')+
    stamps('bowl31',1363,1340,'Tea')+stamps('bay31',1496,1118,'Bells')
  const extra=stamps('foley33',1405,247,'Sound')+stamps('pocket33',1254,878,'Siu')+
    stamps('cuttings33',1364,1363,'Pui')+stamps('so33',1033,215,'Oilskins')+
    stamps('gutter33',978,138,'Spout')+stamps('boots33',1023,274,'Boots')+
    stamps('kei33',961,1108,'Kei')+stamps('shadow33',982,1177,'Slides')+stamps('glass33',887,1224,'Sea window')+
    stamps('soCase34',1064,249,'Parcels')+stamps('keiCase34',1006,1143,'Parcels')
  const sheds=[[127,-53],[110,20],[121,78],[85,-63],[74,50],[77,56]].map(([u,v])=>at(X(u),Y(v),r(-14,-8,28,15,ink)+p('M-20 -9L-8 -19H12L20 -9Z',red,ink,1.2)+r(-11,-5,8,9,brass)+r(1,-5,10,9,sky))).join('')
  return west+hill+lit+reserve+spans+sheds+names+extra+
    (boat.moving||ferryOn(view,boat)?at(X(heading.x),Y(heading.z),tug,.61):'')
 }
 // Souvenir skyline on the blank part of the survey.
 function vignette(){
  const mountain='M-208 89L-178 75L-154 76L-112 47L-97 50L-68 26L-52 28L-26 -4L-7 -6L16 -21L31 -23L40 -12L64 -9L109 42L139 38L180 77L211 88L200 99H-207Z'
  const blocks=seq(21,j=>{
   const x=-174+j*17,h=14+random()*(j>3&&j<17?67:25)
   return at(x,93-j%3,r(0,-h,15,h,j%4===1?brass:sky)+r(12,-h,5,h,pine)+r(4,-h-4,6,4,ink)+seq(Math.floor(h/7),i=>r(2,-h+i*7+3,7,2.4,ink)))
  })
  return at(262,217,p(mountain,sky)+p(mountain,'url(#whScreen)')+
   p('M-182 96L-74 42L-42 43L-1 23L13 25L31 4L55 29L86 28L142 67L183 97Z',pine)+
   l('M-149 31h63m89 2h44m20 -26h95M129 42h58m-206 -20h29M-77 -2h34',cream,1.5)+blocks+
   r(-177,97,360,6,ink)+r(-185,104,372,4,cream)+
   seq(26,i=>r(-180+random()*304,111+random()*23,6+random()*44,1.9,i%3?sky:cream))+
   at(39,110,liner,.7)+at(-107,-31,gull,1.15)+at(-152,-17,gull,.75)+at(154,0,gull,.8),.89)
 }
 // A second plate in the margin of the printed chart. It keeps only
 // things that actually changed hands. There is no face in the window.
 function foreshore(){
  const paper=p('M-191 -27L-139 -114L117 -137L204 -64L208 72L-159 101Z','#b5ccb730')
  const vapour=seq(35,j=>{
   const a=j*59%310-157
   return r(a,-69+Math.abs(a)*.22+j%6*3.7,5+(j*11%60),j%3?.97:2.24,'#ede5c685')
  })
  const sill=l('M-215 3L212 -14M-174 18L191 3M-87 23L179 10',cream,1.6)
  const distant=at(94,-22,liner,.72,-3)+at(-114,-18,beacon,.55)+
    at(-119,-97,gull,.94)+at(-96,-82,gull,.64)+
    l('M-167 -15L37 -27M-176 -10l138 -7m93 18l31 -2m9 0l53 -2',sky,2.4)
  const skirting=p('M-199 72L113 36L217 49L-90 113L-197 98Z',pine)+
    seq(7,j=>l('M'+(-189+j*29)+' '+(74+j*4)+'l'+(167+j*5)+' -30',ink,2))
  const rail=l('M-166 -8L-165 78M-48 -17L-46 66M110 -27L113 49M172 -31L174 43',ink,5)+
    l('M-194 -5L207 -34M-155 23L190 -9',ink,3)+l('M-193 -8L207 -37',cream,2)+
    at(158,-26,r(-6,-91,9,160,ink)+r(-8,-96,14,8,brass)+
      l('M-2 -93L-55 -86L-5 -66',ink,3)+
      l('M-53 -85L-52 -76',ink,2)+p('M-69 -61L-59 -76H-45L-35 -61Z',ink)+
      p('M-60 -61H-43L-45 -51L-58 -50Z',brass)+o(-51,-58,5,white))
  const seat=at(-18,0,l('M-91 7L-87 88M51 -4L54 65M-44 50L-42 85M100 30L102 57',ink,7)+
    seq(3,i=>p('M-99 '+(5+i*11)+'l162 -19v9l-161 19Z',i===0?brass:'#d69256',ink,1.8))+
    p('M-98 43L65 22L113 36L-53 62Z',cream,ink,2.2)+
    p('M-52 62L113 36V43L-52 70Z',brass,ink,1.8)+
    l('M-84 48L78 27M-68 55L95 32',ink,1.4))
  return at(268,1088,paper+vapour+sill+distant+skirting+rail+seat,1,-3)
 }
 function stub(){
  const c=document.createElement('canvas')
  c.width=390;c.height=180
  const b=c.getContext('2d')
  b.fillStyle=cream;b.fillRect(0,0,390,180)
  marketDie22(b,75,85,102,pine,cream)
  punched22(b,'M-017',154,62,204,55,ink)
  return at(393,1291,p('M-104 -47H105V47H-104Z','#0a273d66')+
    '<image x="-111" y="-51" width="209" height="95" href="'+c.toDataURL()+'"/>'+
    l('M-36 -51V43',pine,1,'stroke-dasharray="4 3"')+
    seq(9,j=>o(-105,-43+j*10,2.45,water))+
    at(-62,-46,r(-31,-10,62,19,'#dac087aa'),1,-11),1,-6)
 }
 // The ferry office punches one keepsake. No ticket is required to sail.
 function passageSlip(){
  const paper='M-87 -32H87V-6Q76 0 87 6V32H-87V6Q-76 0 -87 -6Z'
  const face=p(paper,'#e5bd82',ink,1.5)+r(-81,-27,162,6,pine)+r(-81,21,162,6,pine)+
    at(-48,11,tug,.68)+tx(16,8,'S P',21,ink,'Pier')+
    l('M48 -32V32',pine,1.2,'stroke-dasharray="4 4"')+o(65,1,7,water,ink,1.3)+
    at(-43,-29,r(-21,-9,42,18,'#f0daa688'),1,-9)
  return '<g data-ink="passage">'+at(169,1256,at(3,5,p(paper,'#0a273d66'))+face,1,5)+'</g>'
 }
 const scene=aboard?sea+passengerDeck():Almanac33.sheet(d,sea+town(),vignette()+cityTitle+(seen('light')||d.journey?.sat?foreshore():'')+(d.stub?passageSlip():'')+(typeof s!=='undefined'&&s?.book?stub():''))
 // Accurate point and heading in both prints; never displaced for labels.
 const x=X(view.x),y=Y(view.z),angle=view.yaw*180/Math.PI
 const heading=['north','north-east','east','south-east','south','south-west','west','north-west'][(Math.round(angle/45)%8+8)%8]

 const area=aboard?'Passenger deck':view.x>=100.26?view.z>40?'East Gardens':view.z>=5?'Indigo Reach':
    view.z<=-36?'High Pier':view.x>=128&&view.z<=-19?'Ridge Court':view.x>=110?'Bath Road':'The Strand':
    view.x>=52.56&&view.x<=88&&view.z>=-73&&view.z<=-48?'Rain Pool':
    view.x>=59.3&&view.x<=78.4&&view.z>=48&&view.z<=59.6?'Low Light':view.x>24?'Launch':
    view.x>=5.54&&view.z< -17.8?(view.x<9.48?'Fish Street':view.x<14.58?'Arcade':view.x<17.72?'Bus stop':view.z< -25.25?'Station 12':'Station shelter'):
    view.x>=15.75?'Boat shed':
    view.z>=17?'Passenger deck':view.x>=5.54?view.z< -11?'North Quay':'Old Quay':
    view.x<=-5.2&&view.z< -18.1?(view.z< -34.37&&view.x> -20.5?'Rooftop':'Lantern Lane'):
    view.z>=7?'Gangway':view.z< -11&&view.z>=-17.8?'The Cut':view.z< -17.8?'Exchange':'Fish Street'
 const arrow=at(x,y,o(0,0,15,ink,white,3)+p('M0 -25L11 8L0 4L-11 8Z',brass,white,2.2)+o(0,0,3,ink),1,angle)
 const key=(name,desc,glyph)=>'<button type="button" data-print="'+name+'" aria-label="'+desc+'" title="'+desc+'"><svg aria-hidden="true" width="27" height="27" viewBox="0 0 32 32" stroke-linecap="round">'+l(glyph,'currentColor',2.3)+'</svg></button>'
 const context=aboard?'Gangway ahead of the central aisle.':[
  'Drawn as you walk. '+Almanac33.names(d),
  ...saltPlaces.filter(a=>seen(a.id)&&(a.z<17||a.x>24)).map(a=>a.name)
 ].filter(Boolean).join(' ')
 return '<div class="chartWindow23" tabindex="0" aria-label="Map. Drag or use arrow keys to pan. Plus and minus to zoom. Home to locate.">'+
  '<div class="chartSheet23" data-x="'+x+'" data-y="'+y+'"><svg viewBox="0 0 '+sw+' '+sh+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+area+', facing '+heading+'. '+context+'" stroke-linecap="round" stroke-linejoin="round">'+
  defs+r(0,0,sw,sh,cream)+scene+compass+ '<g class="chartHere23">'+arrow+'</g></svg></div></div>'+
  '<div class="chartTools23">'+key('out','Zoom out','M6 16h20')+key('in','Zoom in','M6 16h20M16 6v20')+key('here','Locate','M16 6a10 10 0 1 0 .01 0M16 3v6m0 14v6M3 16h6m14 0h6M14 16h4M16 14v4')+key('all','Whole map','M5 13V5h8m6 0h8v8M5 19v8h8m6 0h8v-8')+
   (aboard?'':Almanac33.tools(key))+'<span>'+area+' · '+heading+'</span></div>'+
   (aboard?'':'<div class="whCompass33"><b>'+area+'</b><em>'+heading+'</em></div>')
}
let surveyFibres23
function bindChart23(page,d,save,play){
 const panel=page.querySelector('.chartWindow23'),paper=panel.firstElementChild
 const x=+paper.dataset.x,y=+paper.dataset.y
 if(!surveyFibres23){
  const tile=document.createElement('canvas');tile.width=tile.height=199
  const g=tile.getContext('2d'),pix=g.createImageData(199,199)
  let n=192
  for(let i=0;i<pix.data.length;i+=4){
   n=Math.imul(n,1664525)+1013904223>>>0
   pix.data[i]=pix.data[i+1]=pix.data[i+2]=n>>>24
   pix.data[i+3]=255
  }
  g.putImageData(pix,0,0);surveyFibres23='url('+tile.toDataURL()+')'
 }
 paper.style.setProperty('--surveyFibres',surveyFibres23)
 const {width:sheetW,height:sheetH}=paper.querySelector('svg').viewBox.baseVal
 let scale=1,cx=x,cy=y
 function draw(next,px=cx,py=cy){
  const w=panel.clientWidth,h=panel.clientHeight
  const fit=Math.min(w/sheetW,h/sheetH)
  scale=Math.max(fit,Math.min(3,next))
  const limit=(a,max,margin)=>Math.max(Math.min(max/2,margin),Math.min(a,Math.max(max/2,max-margin)))
  cx=limit(px,sheetW,w/(2*scale));cy=limit(py,sheetH,h/(2*scale))
  paper.style.width=(scale*sheetW)+'px'
  paper.style.left=w/2-cx*scale+'px';paper.style.top=h/2-cy*scale+'px'
  panel.style.cursor=scale<=fit?'default':'grab'
 }
 const locate=()=>draw(Math.max(scale,1.12),x,y)
 function act(kind){
  if(kind==='all')draw(0)
  if(kind==='here')locate()
  if(kind==='out'||kind==='in')draw(scale*(kind==='out'?.64:1.56))
 }
 for(const b of page.querySelectorAll('[data-print]'))b.onclick=()=>act(b.dataset.print)
 // Pan with one finger; pinch around the fingers' centre. Toolbar and
 // keyboard controls are the no-drag equivalents. Nothing reaches the street.
 const hands=new Map()
 function hand(){
  const [a,b]=hands.values(),q=panel.getBoundingClientRect()
  return {x:(a.clientX+(b||a).clientX-q.width)/2-q.left,
    y:(a.clientY+(b||a).clientY-q.height)/2-q.top,
    dist:b?Math.max(12,Math.hypot(b.clientX-a.clientX,b.clientY-a.clientY)):0}
 }
 panel.onpointerdown=e=>{
  if(hands.size>=2||e.button!==0)return
  panel.setPointerCapture(e.pointerId)
  hands.set(e.pointerId,e)
 }
 panel.onpointermove=e=>{
  if(!hands.has(e.pointerId))return
  const before=hand()
  hands.set(e.pointerId,e)
  const now=hand(),fit=Math.min(panel.clientWidth/sheetW,panel.clientHeight/sheetH)
  const next=before.dist?Math.max(fit,Math.min(3,scale*now.dist/before.dist)):scale
  draw(next,cx+before.x/scale-now.x/next,cy+before.y/scale-now.y/next)
 }
 panel.onlostpointercapture=panel.onpointercancel=panel.onpointerup=e=>hands.delete(e.pointerId)
 panel.onwheel=e=>{
  if(e.ctrlKey||e.metaKey)return
  e.preventDefault()
  const box=panel.getBoundingClientRect(),dx=e.clientX-box.left-box.width/2,dy=e.clientY-box.top-box.height/2
  const next=Math.min(3,scale*(e.deltaY>0?.80:1.25)),k=1/scale-1/next
  draw(next,cx+dx*k,cy+dy*k)
 }
 panel.parentElement.onkeydown=e=>{
  const k=e.key
  if(e.ctrlKey||e.altKey||e.metaKey)return
  if(k==='-'||k==='='||k==='+')act(k==='-'?'out':'in')
  else if(k==='Home')locate()
  else if(k==='0')draw(0)
  else if(k.startsWith('Arrow'))draw(scale,cx+65*((k==='ArrowRight')-(k==='ArrowLeft'))/scale,cy+65*((k==='ArrowDown')-(k==='ArrowUp'))/scale)
  else return
  e.preventDefault()
 }
 let prev=0,w=0,h=0
 function fit(){
  const ratio=Math.min(panel.clientWidth/sheetW,panel.clientHeight/sheetH)
  if(w===panel.clientWidth&&h===panel.clientHeight)return
  w=panel.clientWidth;h=panel.clientHeight
  if(prev>0&&scale>prev+.001)draw(scale)
  else draw(page.querySelector('.atlasMarks33')?Math.max(w<580?1.32:1.59,ratio):ratio<.58?.88:0,x,y)
  prev=ratio
 }
 fit()
 const observer=new ResizeObserver(()=>{
  if(!panel.isConnected)observer.disconnect()
  else fit()
 })
 observer.observe(panel)
 page._putDown=()=>{observer.disconnect();delete page._atlasEscape}
 if(page.querySelector('.atlasMarks33'))Almanac33.bind(page,d,save,play,(u,v,min)=>draw(Math.max(min,scale),u,v))
}
