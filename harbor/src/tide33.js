// The repair bench and the lantern stall keep town hours independent
// of the market's night book. Both sample tables can be used after closing.
function tideHours34(d){
 const m=d.minute??720
 return {on:m>=345&&m<1320,tea:m>=750&&m<820,early:m<720,
  bag:m>=360&&m<660?'soCase34':m>=870&&m<1230?'keiCase34':''}
}
const tide33Places=[
 ['so33','Mrs So · Oilskin repairs',85.12,-62.04,-Math.PI/2,1.34,2.12],
 ['gutter33','Rain spout',84.10,-68.08,0,1.17,1.91],
 ['boots33','Boot rack',83.92,-57.05,0,1.00,1.84],
 ['kei33','Kei · Slide lanterns',74.48,50.06,0,1.35,1.96],
 ['shadow33','Shadow lamp',76.79,55.36,-Math.PI/2,1.20,2.01],
 ['glass33','Sea window',69.31,59.10,Math.PI,1.27,1.68],
 ['soCase34','Oilskin parcels',84.73,-59.01,Math.PI,1.28,1.84],
 ['keiCase34','Lantern parcels',76.96,50.24,0,1.28,1.88]
]
const tide33Icons={
 so33:d=>tideHours34(d).on?'talk':'read',kei33:d=>tideHours34(d).on?'talk':'read',
 soCase34:d=>tideHours34(d).bag==='soCase34'?'talk':'touch',
 keiCase34:d=>tideHours34(d).bag==='keiCase34'?'talk':'touch',
 gutter33:'turn',boots33:'touch',shadow33:'turn',glass33:'touch'
}
const tide33Ground=[
 [79,-69,88,-54,3.6,3.6,'x'],
 [71.8,49,78.4,59.6,0,0,'x'],
 [65.3,57,71.8,59.6,0,0,'x']
]
const tide33Walls=[
 [80.5,-65.5,81.25,-65.34],[83.43,-65.5,86.6,-65.34],
 [80.5,-65.34,80.66,-63.42],[80.5,-60.92,80.66,-58.16],
 [86.44,-65.34,86.6,-58.16],[80.5,-58.16,81.25,-58],
 [83.43,-58.16,86.6,-58],
 [73.1,53,77.9,53.16],[73.1,53.16,73.26,54.13],
 [73.1,56.62,73.26,57.84],[77.74,53.16,77.9,57.84],
 [73.1,57.84,73.63,58],[75.52,57.84,77.9,58]
]
// The open edges lead out over water. Each inner rail corresponds to an
// actual break in the older handrail, with clearance for its end stanchion.
const tide33Barriers=[
 [78.89,-69.5,79.02,-68.46],[78.89,-65.71,79.02,-57.75],[78.89,-54.61,79.02,-53.5],
 [78.16,-64.23,78.86,-60.64],
 [71.74,48,71.86,49.49],[71.74,52.82,71.86,54.08],[71.74,56.72,71.86,57],
 [64.95,56.94,65.47,57.06],[68.47,56.94,71.8,57.06]
]
const tide33Furniture=[
 [84.64,-63.44,86.44,-60.71],[85.81,-60.66,86.5,-58.26],
 [83.65,-65.38,86.49,-64.92],[80.61,-60.72,81.11,-58.37],
 [82.51,-68.75,85.69,-67.78],[82.59,-57.96,85.25,-56.78],
 [73.06,49.24,75.89,50.66],[76.14,49.34,77.79,50.48],
 [83.89,-59.29,85.55,-58.17],
 [76.54,54.05,77.76,56.81],[75.97,53.1,77.77,53.62],
 [68.08,58.94,70.54,59.54]
]
function tide33Height(x,z){
 for(const [a,b,c,d,h] of tide33Ground)if(x>=a&&x<=c&&z>=b&&z<=d)return h
 return null
}
function tide33Free(x,z,b){
 const rain=x>=78.61&&x<=88.02&&z>=-69.2&&z<=-53.8
 const lamp=x>=71.42&&x<=78.42&&z>=48.8&&z<=59.61||x>=65.13&&x<=71.82&&z>=56.63&&z<=59.61
 if(!rain&&!lamp)return null
 function floor(u,v){
  if(rain)return u>=73&&u<=79&&v>=-73&&v<=-48||u>=79&&u<=88&&v>=-69&&v<=-54
  return u>=62&&u<=71.8&&v>=48&&v<=57||
    u>=71.8&&u<=78.4&&v>=49&&v<=59.6||u>=65.3&&u<=71.8&&v>=57&&v<=59.6
 }
 for(const u of [x-.29,x+.29])for(const v of [z-.29,z+.29])if(!floor(u,v))return false
 const hits=([a,b,c,d])=>Math.max(a-x,0,x-c)**2+Math.max(b-z,0,z-d)**2<.256**2
 return !tide33Walls.some(hits)&&!tide33Furniture.some(hits)&&!tide33Barriers.some(hits)
}
function tide33Sight(x,z,X,Z,b){
 if(Math.min(x,X)>88.1||Math.max(x,X)<65||Math.max(z,Z)<-69.1||Math.min(z,Z)>59.7)return true
 const spot=tide33Places.find(a=>Math.abs(X-a[2])+Math.abs(Z-a[3])<.025)
 if(spot&&(x-X)*Math.sin(spot[4])+(z-Z)*Math.cos(spot[4])<.04)return false
 if(spot&&spot[0]==='glass33'&&Math.hypot(x-69.47,z-54.72)<1.71)return false
 const dx=X-x||1e-10,dz=Z-z||1e-10
 for(const [a,h,c,d] of tide33Walls){
  const x0=(a-x)/dx,x1=(c-x)/dx,z0=(h-z)/dz,z1=(d-z)/dz
  if(Math.max(0,Math.min(x0,x1),Math.min(z0,z1))<Math.min(.999,Math.max(x0,x1),Math.max(z0,z1)))return false
 }
 return true
}
const tide33Ready=(sample,d)=>!!sample&&Number.isFinite(sample.day)&&sample.day<(d.cityDay??1)
const tide33Motion={water:-1e6,boot:-1e6,slide:-1e6,parcel:-1e6,turn:-1e6}
function tide33Action(id,d,api,cmd=''){
 const {button,glance,play,saveShore,leavePage,showHint}=api
 const g=(d.game??={}).tide33??={},day=d.cityDay??1
 const later=tide33Ready(g.spout,d),shoal=tide33Ready(g.slide,d)
 const act=(op,label)=>button('tide33-'+op,label,'class="choice32"')
 function keep(sound){if(sound)play(sound);saveShore()}
 function away(line,sound){keep(sound);leavePage();if(line)showHint(line,3750)}
 const hold=(msg,actions='',art='')=>glance(id,msg,actions,art)
 if(id==='so33'||id==='kei33'||id==='soCase34'||id==='keiCase34'){
  return tidePost34(id,d,cmd,g,{act,hold,keep,away,later,shoal})
 }
 if(id==='gutter33'){
  if(cmd==='left'||cmd==='right'){
   g.tip=cmd==='left'?-1:1;delete g.poured;keep('hinge')
  }
  if(cmd==='pour'){
   g.poured=(g.tip||0)+2;tide33Motion.water=performance.now();keep('drip33')
  }
  const tip=g.tip||0,wet=g.poured===tip+2,chosen=g.spout?.tip===tip
  if(cmd==='leave'&&tip&&wet&&!chosen){
   g.spout={day,tip}
   return away(tip<0?'The tin lip sits over the boot.':'The tin lip sits over the bowl.','switch')
  }
  const msg=wet?(tip<0?'A drop squeezes out at the heel.':tip>0?'Each drop rocks the enamel bowl.':'Straight through the pinhole. The boards get it all.'):
   chosen?(later?'A strip of tin is missing from the roll.':'The wedge holds.'):'The collector still has a little water in it.'
  return hold(msg,act('left','Tip left')+act('right','Tip right')+act('pour','Pour a cup')+(tip&&wet&&!chosen?act('leave','Wedge it here'):''),tide33RainArt(tip,wet))
 }
 if(id==='boots33'){
  if(cmd==='heel'){
   tide33Motion.boot=performance.now()
   return away(later?(g.spout.tip<0?'The left heel whistles. A little stream runs down the tin.':'The right sole lets out a bubble. The bowl rings.'):'Both heels are dry.',later?'drip33':'hinge')
  }
  return hold(later?(g.spout.tip<0?'A strip of tin like yours, bent under the left boot.':'Mrs So’s put a second lip under the right boot. The white bowl fits exactly.'):'Two boots hanging up by their toes.',act('heel','Squeeze the heels'))
 }
 if(id==='shadow33'){
  if(cmd==='fork'||cmd==='key'){
   g.tail=cmd;g.lit=false;keep('drawer')
  }
  if(cmd==='on'){
   g.lit=!g.lit;tide33Motion.slide=performance.now();keep(g.lit?'beam33':'switch')
  }
  const tail=g.tail,lit=g.lit,chosen=tail&&g.slide?.tail===tail
  if(cmd==='hang'&&tail&&lit&&!chosen){
   g.slide={day,tail};return away('Kei slips your cutout under the window clip.','paper')
  }
  return hold(lit?(tail?(chosen?'The clip’s still holding.':tail==='fork'?'Four tines trail behind the bowl of the spoon.':'The key’s round bow makes a loop of light.'):'Just the spoon.'):
   'A spoon, a fork and a cupboard key.',act('fork','Fit the fork')+act('key','Fit the key')+act('on',lit?'Light off':'Light on')+
   (lit&&tail&&!chosen?act('hang','Leave a tracing'):''),tide33LampArt(tail,lit))
 }
 if(id==='glass33'){
  if(cmd==='turn'){
   g.reverse=!g.reverse;tide33Motion.slide=performance.now()
   return away(shoal?'The little one turns a beat later.':g.reverse?'The shutter faces the sea.':'The shutter faces the pier.','hinge')
  }
  return hold(shoal?'A small fish follows the '+(g.slide.tail==='fork'?'four prongs.':'loop of the key.') :g.slide?'A tracing, waiting under the clip.':'There’s a narrow slot behind the frosted glass.',act('turn','Turn the shutter'))
 }
}
// Two little contact views, assembled from the same pieces as the models.
function tide33RainArt(tip,wet){
 const run=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const water='#83cfcb',x=tip<0?100:tip>0?460:280
 return '<svg class="tideArt33" viewBox="0 0 560 316" role="img" aria-label="'+(tip<0?'Left edge above the rubber boot':tip>0?'Right edge above the enamel bowl':'Tin level above a hole')+(wet?', water pouring':'')+'">'+
 '<path d="M26 286L532 280L550 297L31 306Z" fill="#203d43"/><path d="M275 102L231 282H333L286 102Z" fill="#84513d" stroke="#302e32" stroke-width="5"/><path d="M265 211H300L311 251H252Z" fill="#493639"/>'+
 '<path d="M246 -5V40Q246 51 266 52H281V68" fill="none" stroke="#223f46" stroke-width="30"/><path d="M241 -5V40Q241 47 267 47H277V62" fill="none" stroke="#779993" stroke-width="15"/>'+
 '<g transform="rotate('+(tip*9)+' 280 110)"><path d="M67 92L494 92L475 122H84Z" fill="#315764" stroke="#183441" stroke-width="4"/><path d="M69 92L487 92L469 105H85Z" fill="#a3c0aa"/><path d="M82 107H478" stroke="#d6c9a1" stroke-width="3"/>'+
 run(8,i=>'<circle cx="'+(99+i*51)+'" cy="115" r="2.7" fill="#0d293d"/>')+
 '<path d="M261 108H299L289 135H271Z" fill="#bd7245"/><circle cx="280" cy="115" r="7" fill="#ebc372" stroke="#3c4845" stroke-width="2"/></g>'+
 '<path d="M73 176L125 172L136 254Q182 260 175 282H65Z" fill="#cb8744" stroke="#263841" stroke-width="5"/><path d="M64 273L175 271V285H64Z" fill="#172e3a"/><path d="M76 200H126M75 206H127" stroke="#fae0aa" stroke-width="3"/><ellipse cx="99" cy="175" rx="29" ry="6" fill="#1e414a" stroke="#e6bd72" stroke-width="3"/>'+
 '<g transform="rotate('+(wet&&tip>0?5:0)+' 454 267)"><path d="M383 225Q387 291 456 284T530 225Z" fill="#e4dbbc" stroke="#193544" stroke-width="4"/><ellipse cx="457" cy="225" rx="74" ry="15" fill="#5c8480" stroke="#245762" stroke-width="7"/><path d="M406 244Q453 271 509 243" stroke="#478a7d" fill="none" stroke-width="5"/></g>'+
 (wet?'<g fill="'+water+'"><path d="M276 60h8v39h-8z"/>'+run(tip<0?3:tip>0?6:8,i=>'<ellipse cx="'+(x+(i%2)*3)+'" cy="'+(tip?147+i*11:144+i*18)+'" rx="3.2" ry="5"/>')+
 (tip<0?'<path d="M69 256Q34 248 31 284" fill="none" stroke="'+water+'" stroke-width="4"/>':tip>0?'<ellipse cx="460" cy="221" rx="25" ry="6" stroke="#bee8d7" stroke-width="2" fill="none"/>':'<ellipse cx="279" cy="289" rx="46" ry="5"/>')+'</g>':'')+'</svg>'
}
function tide33LampArt(tail,lit){
 const ink=lit?'#1c3841':'#a3b5a4',gold=lit?'#dfb35f':'#aa7750'
 return '<svg class="tideArt33" viewBox="0 0 560 316" role="img" aria-label="'+(lit?'Lit slide':'Unlit slide')+(tail==='key'?', key tail':tail==='fork'?', fork tail':', spoon alone')+'">'+
 '<path d="M76 9H484L497 276H65Z" fill="#243a45" stroke="#111f32" stroke-width="6"/><path d="M95 27H465L473 248H86Z" fill="'+(lit?'#e2ac62':'#20343e')+'"/>'+
 (lit?'<ellipse cx="280" cy="137" rx="169" ry="106" fill="#f3d79d"/><ellipse cx="280" cy="137" rx="144" ry="91" fill="#f7e6b2"/>':'')+
 '<path d="M117 38L96 233M441 38L465 234" stroke="'+(lit?'#f6d193':'#344f54')+'" stroke-width="2"/>'+
 '<g transform="rotate(-7 270 136)" fill="'+ink+'"><ellipse cx="233" cy="132" rx="73" ry="42"/><path d="M276 123Q299 132 365 127L364 141Q301 135 276 144Z"/><circle cx="195" cy="121" r="6" fill="'+(lit?'#f5dda0':'#405057')+'"/>'+
 (tail==='key'?'<circle cx="382" cy="133" r="30" stroke="'+ink+'" stroke-width="13" fill="none"/><path d="M316 134h18v27h-9v-8h-9Z"/>':tail==='fork'?'<path d="M329 127Q356 96 369 98H413V104H371V114H415V121H371V133H416V140H371V151H414V158H369Q350 157 329 140Z"/>':'')+'</g>'+
 '<path d="M51 269H509V294H51Z" fill="#904e3f" stroke="#1a3039" stroke-width="5"/><rect x="124" y="299" width="45" height="11" fill="#142837"/><rect x="390" y="298" width="46" height="11" fill="#142837"/><circle cx="280" cy="282" r="17" fill="#173443" stroke="#563b36" stroke-width="3"/><circle cx="280" cy="282" r="10" fill="'+gold+'"/><path d="M280 276V287" stroke="#403233" stroke-width="3"/></svg>'
}
function tide33Paint(H,root,gl){
 const {box:B,group:G,rod:R,cyl:C,ball:E,face:F,sign:S,move:M,torus:O}=H
 const pi=Math.PI,h=pi/2,tau=2*pi,both=[-1,1],sin=Math.sin,cos=Math.cos
 const ink='#112939',navy='#193746',blue='#28515f',iron='#566c72',tile='#347370',pale='#8fb3a3',
  mint='#5c9988',rope='#b49365',paper='#eee0bb',wood='#8b5940',red='#b4533b',rust='#7d4238',
  light='#ffe1a1',gold='#db9e51',sea='#80c3be',plum='#634151',smoke='#52616c'
 const rain=G(root,0,3.6,0),low=G(root),state=f=>f.game?.tide33||{}
 let seed=708
 const random=()=>((seed=Math.imul(1664525,seed)+1013904223)>>>0)/4294967296
 const rep=(n,f)=>{for(let i=0;i<n;i++)f(i)}
 const bar=(p,a,b,r,c)=>R(p,a,b,r,c,7)
 const flat=(p,a,b,c,d,y,deep,col)=>B(p,(a+c)/2,y-deep*.5,(b+d)/2,c-a,deep,d-b,col)
 function sign(p,x,y,z,w,v,text,bg,fg,brush=false){
  B(p,x,y,z-.037,w+.036,v+.034,.071,ink)
  S(p,x,y,z,w,v,(g,W,V)=>{
   g.fillStyle=bg;g.fillRect(0,0,W,V)
   g.strokeStyle=fg;g.lineWidth=2;g.strokeRect(8,8,W-16,V-16)
   g.fillStyle=fg;g.font=Math.round(V*(brush?.78:.69))+'px '+(brush?'Voice':'Pier')+',WharfText'
   g.textAlign='center';g.textBaseline='middle';g.fillText(text,W*.5,V*.52,W*.88)
   for(const s of both)for(const t of both){
    g.beginPath();g.arc(s>0?W-18:18,t>0?V-18:18,4,0,tau);g.fill()
   }
   rep(620,i=>{g.fillStyle=i%3?'#19303c2b':'#f7dfa528';g.fillRect(random()*W,random()*V,random()**2*11+1,random()*2+.3)})
  },640,Math.max(110,Math.round(640*v/w))).material.side=THREE.FrontSide
 }
 function planks(p,a,b,c,d,wooden){
  const m=S(p,(a+c)/2,.005,(b+d)/2,c-a,d-b,(g,W,V)=>{
   g.fillStyle=wooden?'#392d30':'#293f4c';g.fillRect(0,0,W,V)
   const n=Math.ceil((d-b)/(wooden?.227:.574)),v=V/n,jobs=wooden?['#956349','#9a6f52','#87624e','#835b44']:['#506a73','#526b70','#48616d','#506b70']
   for(let i=0;i<n;i++){
    const u=W/(wooden?Math.ceil((c-a)/3.4):Math.ceil((c-a)/.81))
    for(let j=0;j<W/u+1;j++){
     const x=u*(j-(i%2)*.5),y=i*v
     g.fillStyle=jobs[Math.floor(random()*4)];g.fillRect(x+1,y+1,u-2,v-2)
     g.fillStyle=wooden?'#e7bd793e':'#cde5ce40';g.fillRect(x+2,y+2,u-5,1.35)
     if(wooden)for(let s of [5,u-6])for(let t of [.27,.72]){g.fillStyle='#4c4039';g.fillRect(x+s,y+v*t,2,2)}
    }
   }
   rep(5200,i=>{g.fillStyle=i%3?'#121e2722':'#ffe5bc1f';g.fillRect(random()*W,random()*V,random()**4*(wooden?34:6)+1,random()*2+.7)})
  },Math.max(400,Math.round((c-a)*79)),Math.max(260,Math.round((d-b)*75)))
  m.rotation.x=-h
 }
 function fence(p,x,z,X,Z,n,color){
  for(let j=0;j<=n;j++){
   const u=x+(X-x)*j/n,v=z+(Z-z)*j/n
   B(p,u,.526,v,.066,1.052,.066,color);B(p,u,.112,v,.106,.224,.106,ink)
   B(p,u,.834,v,.082,.062,.082,paper)
  }
  for(const y of [.38,.68,1.048])bar(p,[x,y,z],[X,y,Z],y===1.048?.043:.019,y===1.048?rope:color)
 }
 function bulb(p,x,y,z,len){
  R(p,[x,y,z],[x,y-len,z],.017,ink)
  C(p,x,y-len,z,.058,.259,.182,blue,11)
  C(p,x,y-len-.092,z,.251,.251,.018,gold,11)
  E(p,x,y-len-.119,z,.083,.117,.083,light,8)
 }
 // Rain Pool stands on a high sea wall. Low Light is a short timber walk.
 flat(rain,79,-69,88,-54,-.002,5.59,iron)
 planks(rain,79,-69,88,-54,false)
 for(const i of [1,2]){
  const [a,b,c,d]=tide33Ground[i]
  flat(low,a,b,c,d,-.002,.29,wood);planks(low,a,b,c,d,true)
  for(let j=0;j<4;j++){
   const x=a+.28+(c-a-.56)*j/3
   B(low,x,-.32,(b+d)*.5,.255,.227,d-b,navy)
   const n=i===1?4:2
   rep(n,k=>{
    const z=b+.23+(d-b-.46)*k/(n-1)
    C(low,x,-1.07,z,.14,.182,2.105,ink,9);C(low,x,-.525,z,.173,.174,.143,iron,9)
   })
  }
 }
 for(const [x,z,X,Z,n] of [[79,-68.94,87.93,-68.94,6],[87.93,-68.94,87.93,-54.07,9],[87.93,-54.07,79,-54.07,6]]){
  fence(rain,x,z,X,Z,n,blue)
  rep(n+1,i=>{
   const u=x+(X-x)*i/n,v=z+(Z-z)*i/n
   B(rain,u,-2.54,v,.384,5.07,.38,blue)
   for(const y of [-.27,-3.31,-4.19])B(rain,u,y,v,.411,.139,.41,y===-.27?rope:ink)
  })
 }
 for(const edge of [[71.8,49.061,78.337,49.061,5],[78.337,49.061,78.337,59.537,7],[78.337,59.537,65.364,59.537,9],[65.364,59.537,65.364,57,2]])fence(low,...edge,tile)
 // The backs of both workshops are fully clad. Entryways have lintels
 // and pitched roof sheets rest on a pair of ridge beams.
 for(const [a,b,c,d] of tide33Walls){
  const top=b<0?3.02:2.91,p=b<0?rain:low,col=b<0?tile:blue
  flat(p,a,b,c,d,top,top,col)
  const long=c-a>d-b,w=(long?c-a:d-b),n=Math.floor(w/.258)
  const strip=G(p,(a+c)/2,0,(b+d)/2,long?0:h)
  for(let i=0;i<=n;i++)B(strip,-w*.5+i*w/n,1.49,0,.021,2.96,.18,b<0?'#2e6361':'#22404e')
  for(const y of [.19,1.1,2.41])B(strip,0,y,0,w,.075,.212,y<1?ink:b<0?mint:iron)
 }
 function roof(p,x,z,w,d,y,col){
  const frame=G(p,x,y,z)
  B(frame,0,.061,0,w,.125,d,ink)
  B(frame,0,.429,0,.13,.81,d+.21,col)
  for(const k of both){
   B(frame,k*(w*.5-.135),-.042,0,.13,.207,d+.08,wood)
   const r=G(frame,k*w*.25,.469,0);r.rotation.z=k*-.708/(w*.5)
   B(r,0,0,0,w*.5+.19,.09,d+.225,col)
   B(r,k*(w*.25+.064),.042,0,.08,.161,d+.26,iron)
   const n=Math.ceil(d/.371)
   for(let i=0;i<=n;i++)B(r,0,.052,(i/n-.5)*d,w*.5+.16,.063,.037,i%4?col:iron)
   F(frame,[[0,.83,k*(d/2+.027)],[-w/2,.104,k*(d/2+.027)],[w/2,.104,k*(d/2+.027)]],col)
  }
  rep(5,i=>{B(frame,0,-.082,(i-2)*d*.218,w-.1,.19,.126,wood)})
 }
 roof(rain,83.55,-61.75,6.58,7.98,3.02,'#416e6b')
 roof(low,75.50,55.5,5.226,5.4,2.91,'#784742')
 flat(rain,80.58,-65.43,86.52,-58.08,.022,.03,wood)
 const hall=G(rain,0,.022,0);planks(hall,80.58,-65.43,86.52,-58.08,true)
 flat(low,73.19,53.08,77.83,57.91,.024,.031,smoke)
 const booth=G(low,0,.024,0);planks(booth,73.19,53.08,77.83,57.91,false)
 function entrance(p,x,z,ry,width,y,name,sun){
  const frame=G(p,x,0,z,ry)
  B(frame,0,y-.291,0,width+.17,.593,.19,sun?tile:navy)
  for(const k of both){
   B(frame,k*width*.5,1.24,0,.096,2.48,.218,sun?wood:rust)
   B(frame,k*width*.5,.14,0,.115,.279,.254,ink)
   B(frame,k*width*.5,2.283,0,.15,.197,.262,gold)
  }
  sign(frame,0,y-.337,.135,width-.09,.386,name,sun?paper:plum,sun?navy:light,sun)
  B(frame,0,.033,.029,width,.061,.275,wood)
 }
 entrance(rain,80.57,-62.17,-h,2.5,3.02,'Oilskins',true)
 entrance(rain,82.34,-65.42,pi,2.18,3.02,'Repairs',true)
 entrance(rain,82.34,-58.08,0,2.18,3.02,'Mrs So',true)
 entrance(low,73.19,55.375,-h,2.49,2.91,'LANTERNS',false)
 entrance(low,74.575,57.91,0,1.89,2.91,'SLIDES',false)
 // A narrow barred window gives the two buildings different silhouettes.
 function panes(p,x,y,z,ry,w,v,c){
  const q=G(p,x,y,z,ry)
  B(q,0,0,0,w+.108,v+.11,.046,ink)
  for(let k of both)B(q,k*w*.25,0,.029,w*.5-.047,v-.054,.023,k>0?c:iron)
  for(let i of [-1,0,1])B(q,0,i*v*.239,.059,w,.027,.047,navy)
  B(q,0,-v*.53,.051,w+.154,.069,.244,wood)
 }
 panes(rain,85.01,1.789,-65.538,pi,2.18,1.068,'#dfb678')
 panes(rain,86.64,1.76,-62.42,h,2.38,1.228,'#d5b272')
 panes(low,76.47,1.765,52.963,pi,1.91,1.025,'#96694d')
 panes(low,76.82,1.75,58.039,0,1.489,1.14,'#ce9b63')
 bulb(rain,83.55,3.02,-62.78,.52);bulb(rain,84.96,3.02,-60.08,.498)
 bulb(low,74.3,2.91,55.54,.368)
 // The mender's table is perpendicular to the lamp fitter's. People look
 // up from the work in front of them. Neither calls to passing visitors.
 function table(p,w,z,c){
  B(p,0,.842,z,w,.098,.61,c)
  B(p,0,.706,z+.212,w-.011,.208,.069,ink)
  for(const k of both)for(const s of both){
   B(p,k*(w*.5-.104),.413,z+.231*s,.102,.827,.102,wood)
   B(p,k*(w*.5-.104),.112,z+.231*s,.12,.134,.124,ink)
  }
  B(p,0,.286,z-.195,w-.158,.095,.067,wood)
 }
 const so=G(rain,85.36,.026,-62.04,-h),kei=G(low,74.48,0,49.76)
 table(so,2.53,.431,wood);table(kei,2.636,.563,'#936445')
 tide33Worker(H,so,true);tide33Worker(H,kei,false)
 // Oilcloth thrown over the chipped edge, a short treadle machine, a
 // bobbin, loose chalk and a thumb worn metre screwed into the counter.
 B(so,.122,.906,.485,1.018,.023,.415,gold)
 B(so,.122,.736,.751,1.014,.368,.025,gold)
 for(let k of both)B(so,.122+k*.37,.737,.771,.015,.342,.009,paper)
 B(so,-.598,.922,.428,.598,.067,.315,navy)
 B(so,-.367,.962,.427,.158,.013,.245,'#a9643e')
 B(so,-.784,1.076,.413,.114,.315,.143,blue)
 B(so,-.604,1.251,.413,.457,.103,.138,blue)
 C(so,-.415,1.198,.414,.071,.032,.167,ink,9)
 const needle=G(so,-.415,1.174,.415)
 R(needle,[0,0,0],[0,-.235,0],.009,paper)
 B(needle,0,-.226,0,.052,.017,.057,iron)
 const shuttle=G(so,-.88,1.144,.411)
 rep(3,i=>{
  const theta=i*pi/3
  R(shuttle,[0,.113*sin(theta),.113*cos(theta)],[0,-.113*sin(theta),-.113*cos(theta)],.009,rope)
 })
 M(shuttle,(t,dt,f)=>{
  const m=tideHours34(f),v=!f.reduce&&m.on&&!m.tea&&(m.early||weather34(f)==='rain')
  const a=v?Math.max(0,Math.min(2.4,t%4-.6))*pi*5:0
  shuttle.rotation.x=a;needle.position.y=1.174-(1-cos(a))*.011
 })
 M(needle,()=>{})
 O(so,-.88,1.144,.411,.122,.022,iron,14).rotation.y=h
 R(so,[-.884,1.144,.411],[-.783,1.144,.411],.021,iron)
 for(let i=0;i<3;i++){
  const x=.771+i*.129
  C(so,x,.983,.504,.064,.064,.177,[paper,red,navy][i],10)
  for(const k of both)C(so,x,.983+k*.081,.504,.073,.073,.017,rope,10)
 }
 B(so,-.984,.901,.667,.439,.022,.086,rope)
 rep(17,i=>B(so,-1.18+i*.024,.914,.684,.003,.003,i%4?.023:.048,ink))
 // Three hanging oilskins, each built around a wire hanger.
 const hangs=G(rain,84.98,0,-65.083)
 bar(hangs,[-1.19,2.35,0],[1.19,2.35,0],.029,ink)
 for(let k of both)bar(hangs,[1.141*k,2.35,0],[1.141*k,2.35,-.341],.036,iron)
 for(let j=-1;j<=1;j++){
  const hinge=G(hangs,j*.763,2.35,.026),q=G(hinge,0,-2.35,0),colour=[gold,'#b86841','#d9aa55'][j+1]
  M(hinge,(t,dt,f)=>{
   hinge.rotation.z=f.reduce||weather34(f)!=='wind'?0:.058*sin(t*2.13+j*.82)
   hinge.rotation.x=f.reduce||weather34(f)!=='wind'?0:-.046*(1+cos(t*1.61-j*.71))
  })
  O(q,0,2.278,0,.078,.013,iron,9)
  for(const k of both){
   bar(q,[0,2.218,0],[.212*k,2.086,0],.014,iron)
   B(q,.245*k,1.779,.005,.152,.677,.151,colour).rotation.z=.19*k
  }
  B(q,0,1.481,0,.43,1.189,.183,colour)
  B(q,0,1.479,.099,.017,1.183,.012,wood)
  B(q,0,.986,.103,.415,.037,.01,paper)
  rep(5,i=>E(q,.016,1.9-i*.158,.115,.015,.015,.008,ink,6))
 }
 const shelf=G(rain,80.848,.02,-59.544,h)
 for(let j of both)B(shelf,j*1.037,1.164,0,.071,2.31,.422,navy)
 rep(4,i=>{
  B(shelf,0,.39+i*.508,0,2.08,.064,.435,wood)
  rep(5,j=>{
   const r=G(shelf,(j-2)*.381,.585+i*.508,0)
   C(r,0,0,0,.151,.151,.376,[tile,gold,blue,pale,rust][(i+j)%5],9).rotation.x=h
   C(r,0,0,.189,.063,.063,.015,ink,10).rotation.x=h
  })
 })
 // The optician has a different pair of hands, a lens on a stem and
 // square glass mounts in a grooved wooden tray.
 const hood=G(kei)
 for(const k of both){
  B(hood,1.319*k,1.373,-.223,.083,2.74,.105,tile)
  bar(hood,[1.319*k,1.932,-.223],[1.319*k,2.554,.831],.044,iron)
 }
 B(hood,0,2.607,.316,2.95,.117,1.516,rust).rotation.x=.04
 B(hood,0,2.528,.862,2.77,.083,.143,wood)
 sign(hood,0,2.281,.964,2.34,.414,'KEI   •   OPTICS',navy,paper)
 bulb(hood,.98,2.581,.432,.329)
 B(kei,-.493,.93,.524,.501,.074,.272,navy)
 bar(kei,[-.493,.949,.51],[-.493,1.315,.51],.018,gold)
 O(kei,-.493,1.375,.51,.179,.027,gold,19)
 O(kei,-.493,1.375,.51,.15,.008,sea,20)
 R(kei,[-.621,1.399,.528],[-.560,1.499,.528],.012,paper)
 B(kei,.693,.928,.462,.746,.068,.369,wood)
 for(let j=0;j<7;j++){
  const q=G(kei,.404+j*.096,1.045,.491,.167)
  B(q,0,0,0,.038,.187,.251,j%2?plum:navy)
  B(q,0,0,.127,.035,.061,.007,paper)
 }
 const cabinet=G(low,76.951,0,50.164)
 B(cabinet,0,.475,0,1.48,.95,.532,blue)
 rep(4,i=>{
  B(cabinet,0,.137+i*.222,.272,1.433,.205,.035,iron)
  for(const k of both)B(cabinet,k*.413,.136+i*.222,.301,.182,.034,.042,gold)
 })
 tidePostalWalk34(H,rain,low,so,kei)
 // A lamp and tea tins on the room's high shelf.
 const shelf2=G(low,76.87,0,53.371)
 B(shelf2,0,1.199,0,1.686,.078,.423,red)
 for(let i of both)B(shelf2,.708*i,.612,-.37/2,.078,1.2,.099,navy)
 rep(5,i=>{C(shelf2,(i-2)*.29,1.386,.027,.129,.118,.293,[rust,blue,iron,tile,plum][i],10)})
 // The pivot pins are level. A wedge, the water line and the catch body
 // react separately. Leaving a test alone never lends it to the mender.
 function boot(p,x,y,z,colour){
  const g=G(p,x,y,z)
  E(g,.056,.075,0,.216,.09,.125,colour,9)
  B(g,.056,.027,0,.419,.051,.223,ink)
  C(g,-.029,.253,0,.128,.108,.402,colour,10)
  C(g,-.029,.461,0,.137,.137,.027,rope,10)
  C(g,-.029,.478,0,.109,.111,.011,ink,10)
  for(const y of [.316,.366])C(g,-.029,y,0,.13,.125,.017,paper,10)
  return g
 }
 function bowl(p,x,y,z){
  const g=G(p,x,y,z)
  C(g,0,.099,0,.261,.127,.193,paper,14)
  C(g,0,.189,0,.269,.267,.023,tile,14)
  C(g,0,.206,0,.248,.249,.009,sea,14)
  return g
 }
 function gutter(p,x,y,z,w){
  const q=G(p,x,y,z)
  B(q,0,0,0,w,.041,.233,iron)
  for(const k of both){
   B(q,0,.061,.106*k,w,.101,.029,mint).rotation.x=.185*k
   B(q,0,.116,.118*k,w,.017,.02,pale)
  }
  return q
 }
 const proof=G(rain,84.10,0,-68.287)
 B(proof,0,.439,0,3.1,.083,.741,wood)
 for(const k of both)for(const v of both)B(proof,k*1.416,.201,v*.252,.109,.451,.081,ink)
 B(proof,0,.834,0,.153,.799,.145,wood)
 B(proof,0,1.261,0,.219,.071,.296,rust)
 const lip=gutter(proof,0,1.201,.034,2.144)
 C(proof,0,1.221,.189,.046,.057,.163,gold,10).rotation.x=h
 B(proof,0,1.174,.192,.136,.158,.059,red)
 boot(proof,-1.009,.482,.063,gold)
 const dish=bowl(proof,1.027,.484,.017)
 const wedge=G(proof,0,1.076,.06)
 B(wedge,0,0,0,.471,.089,.224,rope)
 B(wedge,-.134,.047,0,.211,.024,.197,wood)
 for(const y of [1.871,2.372]){
  bar(proof,[-1.361,y,-.23],[1.361,y,-.23],.042,blue)
 }
 for(let k of both)B(proof,k*1.368,1.389,-.23,.113,2.768,.095,tile)
 sign(proof,0,2.183,-.162,1.968,.347,'Water test',paper,tile,true)
 C(proof,.102,1.14,-.255,.055,.059,2.099,iron,8)
 bar(proof,[.102,1.805,-.248],[.002,1.805,.041],.061,iron)
 C(proof,0,1.731,.042,.078,.062,.165,rope,9)
 let incline
 M(lip,(t,dt,f)=>{
  const v=state(f),tip=v.tip||0
  incline=incline==null||f.reduce?tip:incline+(tip-incline)*(1-Math.exp(-dt*12))
  lip.rotation.z=-incline*.18
  wedge.visible=!!v.spout&&v.spout.tip===tip
  wedge.position.x=.461*tip
 })
 M(wedge,()=>{})
 M(dish,(t,dt,f)=>{
  const v=state(f),age=performance.now()-tide33Motion.water
  dish.rotation.z=v.tip===1&&v.poured===3&&!f.reduce&&age<1800?.155*sin(age*.021)*Math.exp(-age*.00183):0
 })
 const run=G(proof),under=G(proof)
 C(run,0,1.466,.047,.011,.018,.391,sea,6)
 rep(4,i=>E(under,0,-.044-i*.062,0,.013,.021,.013,sea,6))
 M(run,(t,dt,f)=>{
  const v=state(f),age=performance.now()-tide33Motion.water
  run.visible=under.visible=!f.reduce&&age<2850&&!!v.poured
  under.position.x=1.038*(v.tip||0);under.position.z=.028
  under.position.y=(v.tip?1.044:1.203)-.059*((age%166)/166)
 })
 M(under,()=>{})
 // South rack. The added channel retains the direction the visitor chose.
 const rack=G(rain,83.92,0,-57.507)
 B(rack,0,1.788,0,2.452,.109,.083,ink)
 B(rack,0,.378,.08,2.389,.079,.527,wood)
 for(const k of both){
  B(rack,k*1.143,.927,0,.084,1.834,.109,tile)
  B(rack,k*1.143,.065,0,.19,.13,.294,ink)
  bar(rack,[k*.488,1.813,0],[k*.488,1.548,.103],.019,rope)
  const q=boot(rack,k*.489,1.596,.106,k<0?gold:'#b2693d')
  q.rotation.z=pi
  B(rack,k*.48,1.612,.125,.115,.144,.212,wood)
  M(q,(t,dt,f)=>{
   const age=performance.now()-tide33Motion.boot
   q.rotation.z=pi+(f.reduce||age>1600?0:sin(age*.016)*.239*k*Math.exp(-age*.00156))
  })
 }
 const added=G(rack)
 const other=gutter(added,0,.925,.083,1.731)
 const tray=bowl(added,.843,.417,.111)
 B(added,0,.651,.065,.106,.477,.084,wood)
 C(added,0,.902,.196,.048,.048,.173,gold,10).rotation.x=h
 const drip=G(added)
 rep(4,i=>E(drip,0,-.044-i*.069,0,.014,.021,.012,sea,6))
 M(added,(t,dt,f)=>{
  const g=state(f)
  added.visible=tide33Ready(g.spout,f)
  const tip=g.spout?.tip||1
  other.rotation.z=-.17*tip;tray.position.x=.851*tip
  drip.position.set(.828*tip,.782,.087)
  drip.visible=!f.reduce&&performance.now()-tide33Motion.boot<1480
 })
 M(other,()=>{});M(tray,()=>{});M(drip,()=>{})
 // The projected silhouette has a spoon bowl and either four separate tines
 // or the open bow of the key. The paper copy is kept on the sea side.
 function fish(p,x,y,z,size,col,cut){
  const q=G(p,x,y,z);q.scale.setScalar(size)
  E(q,-.157,0,0,.292,.154,.021,col,14)
  E(q,-.303,.036,.025,.022,.022,.009,cut,9)
  B(q,.167,0,0,.39,.041,.025,col)
  const key=G(q),fork=G(q)
  O(key,.439,0,0,.095,.024,col,15)
  B(key,.208,-.036,0,.05,.082,.026,col)
  B(key,.187,-.07,0,.054,.026,.026,col)
  B(fork,.354,.001,0,.054,.201,.026,col)
  rep(4,i=>B(fork,.443,-.093+i*.062,0,.166,.024,.024,col))
  M(key,()=>{});M(fork,()=>{});M(q,()=>{})
  return {q,show(tail){key.visible=tail==='key';fork.visible=tail==='fork'}}
 }
 const boothLamp=G(low,77.385,.03,55.36,-h)
 table(boothLamp,2.203,.29,wood)
 B(boothLamp,0,1.641,-.263,2.27,1.503,.098,navy)
 B(boothLamp,0,1.644,-.199,2.134,1.356,.041,'#45636b')
 const sun=G(boothLamp)
 B(sun,0,1.644,-.158,2.083,1.306,.051,'#e2b66e')
 E(sun,0,1.645,-.109,.945,.598,.019,light,18)
 const sample=fish(sun,0,1.627,-.075,1.433,navy,light)
 M(sun,(t,dt,f)=>{
  const v=state(f)
  sun.visible=!!v.lit;sample.show(v.tail)
  sample.q.rotation.z=f.reduce?0:.062*sin(t*.84)
 })
 for(const k of both){
  B(boothLamp,k*1.022,1.651,-.134,.054,1.455,.108,wood)
  C(boothLamp,k*.942,2.192,-.068,.022,.022,.043,gold,7).rotation.x=h
 }
 B(boothLamp,0,.996,.271,.724,.191,.519,ink)
 B(boothLamp,0,1.184,.249,.596,.327,.323,red)
 rep(7,i=>B(boothLamp,-.228+i*.077,1.212,.417,.045,.111,.009,ink))
 C(boothLamp,0,1.032,.536,.085,.093,.117,gold,11).rotation.x=h
 const lever=G(boothLamp,0,1.032,.61)
 B(lever,0,.048,0,.027,.113,.036,navy)
 M(lever,(t,dt,f)=>{lever.rotation.z=state(f).lit?.79:-.79})
 const cutout=fish(boothLamp,.687,.925,.321,.556,iron,gold)
 cutout.q.rotation.x=-h
 M(cutout.q,(t,dt,f)=>cutout.show(state(f).tail))
 const window=G(low,69.31,0,59.257,pi)
 for(const k of both){
  B(window,k*1.1,1.137,0,.107,2.267,.113,blue)
  B(window,k*1.1,.104,0,.233,.206,.246,ink)
 }
 B(window,0,2.247,0,2.461,.122,.56,wood)
 B(window,0,1.339,0,2.101,1.577,.134,tile)
 B(window,0,1.339,.078,1.924,1.427,.035,'#89b5ad')
 for(const s of both){
  B(window,0,1.347+s*.713,.119,2.001,.056,.085,iron)
  B(window,1.003*s,1.337,.114,.063,1.444,.098,iron)
 }
 B(window,0,.497,.009,2.149,.121,.406,wood)
 const dial=G(window,0,.478,.222)
 O(dial,0,0,0,.107,.019,gold,13)
 B(dial,0,0,0,.024,.198,.025,gold)
 const old=fish(window,-.172,1.486,.127,1.311,blue,pale)
 const little=fish(window,.508,1.017,.137,.652,'#325363',pale)
 const paperSlip=G(window,.612,1.734,.138)
 B(paperSlip,0,0,0,.299,.386,.012,paper);B(paperSlip,0,.178,.018,.049,.123,.039,wood)
 E(paperSlip,-.029,0,.014,.057,.029,.005,iron,9)
 B(paperSlip,.037,0,.017,.078,.008,.007,iron)
 B(window,.607,2.009,.114,.058,.201,.06,rope)
 M(paperSlip,(t,dt,f)=>{const g=state(f);paperSlip.visible=!!g.slide&&!tide33Ready(g.slide,f)})
 let facing=1,following=1
 M(dial,(t,dt,f)=>{
  const g=state(f),next=g.reverse?-1:1
  facing=f.reduce?next:facing+(next-facing)*(1-Math.exp(-dt*13))
  following=f.reduce?next:following+(facing-following)*(1-Math.exp(-dt*5))
  old.q.visible=little.q.visible=tide33Ready(g.slide,f)
  old.show(g.slide?.tail);little.show('fork')
  old.q.scale.x=1.311*facing;little.q.scale.x=.652*following
  old.q.position.x=-.174*facing;little.q.position.x=.516*following
  old.q.position.y=1.486+(f.reduce?0:.049*sin(t*1.04))
  little.q.position.y=1.017+(f.reduce?0:.051*sin(t*1.04-.82))
  dial.rotation.z=facing*.936
 })
}
// Two neighbours, with the tools in reach of their hands. The oilskin
// mender has a knotted cloth, the lamp fitter wears a jeweller's loupe.
function tide33Worker(H,p,so){
 const {group:G,box:B,ball:E,cyl:C,rod:R,torus:O,face:F,move:M}=H
 const ink='#142938',dark='#263f49',skin=so?'#e09d65':'#cf8156',shade=so?'#a66747':'#98553d',
  shirt=so?'#386f6a':'#b65640',apron=so?'#cf904c':'#234f5d',trim=so?'#fee1aa':'#76a99a',
  hair=so?'#4a494b':'#222e36',denim='#304553',light='#f0cc8e'
 const actor=G(p,0,0,so?-.02:.078)
 if(!so)actor.scale.y=1.049
 M(actor,(t,dt,f)=>actor.visible=tideHours34(f).on)
 const side=[-1,1]
 for(const k of side){
  R(actor,[k*.106,.862,-.018],[k*.156,.456,.014],.117,denim,9)
  R(actor,[k*.156,.464,.014],[k*.136,.103,.01],.091,dark,9)
  E(actor,k*.136,.082,.052,.107,.085,.173,ink,8)
 }
 const body=G(actor,0,.839,0),head=G(body,0,.707,.024)
 C(body,0,.208,0,.208,.191,.516,shirt,11).scale.z=.15
 E(body,0,.358,.013,.263,.141,.154,shirt,11)
 B(body,0,.171,.162,.355,.548,.032,apron)
 B(body,0,.04,.193,.247,.149,.021,so?'#ac653f':'#284652')
 B(body,0,.105,.205,.251,.015,.011,trim)
 B(body,.083,.11,.201,.019,.136,.011,light).rotation.z=-.15
 C(body,0,.502,.014,.066,.086,.176,shade,9)
 E(head,0,.002,.013,.138,.172,.144,skin,14)
 E(head,0,.083,-.019,.152,.128,.158,hair,13)
 E(head,0,-.027,.156,.021,.034,.048,skin,8)
 E(head,0,-.053,.185,.026,.01,.014,shade,8)
 R(head,[-.033,-.087,.141],[.037,-.085,.141],.0055,ink,6)
 for(const k of side){
  R(body,[k*.187,.381,.012],[k*.291,.189,.162],.083,shirt,9)
  const elbow=G(body,k*.293,.191,.156),fore=G(elbow,-k*.293,-.191,-.156)
  R(fore,[k*.293,.191,.156],[k*.154,.109,.38],.056,skin,8)
  E(fore,k*.152,.103,.379,.069,.047,.074,skin,8)
  rep(3,i=>R(fore,[k*.158,.093+i*.01,.416],[k*(.087+i*.021),.077+i*.008,.458],.012,skin,6))
  tideHand34(H,fore,elbow,k,so)
  R(body,[k*.117,.447,.077],[k*.107,.335,.17],.021,apron,7)
  E(head,k*.134,-.018,.008,.029,.048,.034,skin,7)
  E(head,k*.054,.007,.141,.026,.012,.007,'#fae2bb',8)
  E(head,k*.053,.006,.149,.01,.011,.006,ink,8)
  R(head,[k*.026,.034,.148],[k*.08,.041,.13],.007,hair,6)
  if(so){
   E(head,k*.138,-.068,.015,.011,.013,.011,light,6)
   O(head,k*.056,.003,.153,.04,.005,ink,12)
   R(head,[k*.093,.013,.149],[k*.139,.001,.017],.005,ink,6)
  }
 }
 if(so){
  B(head,0,.01,.155,.043,.007,.008,ink)
  E(head,0,.115,-.011,.162,.11,.155,'#95483f',11)
  E(head,0,.084,-.159,.092,.074,.083,hair,9)
  for(const k of side){
   F(head,[[0,.21,.028],[k*.083,.252,.074],[k*.058,.177,.118],[0,.151,.139]],'#cf6549')
   R(head,[k*.147,.096,.044],[0,.141,.135],.009,light,6)
  }
 }else{
  for(let i=-3;i<=3;i++)E(head,i*.039,.121+.015*Math.cos(i),.091,.048,.052,.053,hair,8)
  O(head,-.055,.003,.174,.046,.012,ink,13)
  O(head,-.055,.003,.19,.043,.006,light,13)
  R(head,[-.174,.008,.021],[-.092,.013,.173],.008,ink,7)
  for(const k of side)E(head,k*.029,-.069,.148,.035,.009,.011,hair,8).rotation.z=.173*k
 }
 function rep(n,f){for(let i=0;i<n;i++)f(i)}
 let look=0
 M(head,(t,dt,f)=>{
  const goal=f.focus===(so?'so33':'kei33')?1:0
  look=f.reduce?goal:look+(goal-look)*(1-Math.exp(-7*dt))
  const rest=tideHours34(f).tea
  head.rotation.x=(rest?.08:.342)-.342*look+(f.reduce?0:.025*Math.sin(t*1.73))
  head.rotation.y=(rest?-.51:so?-.27:.276)*(1-look)+(f.reduce?0:.052*Math.sin(t*.74))
  head.rotation.z=so?.054:-.069
 })
}
