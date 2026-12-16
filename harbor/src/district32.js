// Fish Street • the two open arcades go round the same tenement.
// Head north at the green corner. The pair of kerb lines ends at the
// new bus plinth. Only the old crossing carries them on to the water.
const district32Places=[
 ['flat32','Fish Street · my gate',9.22,-27.03,-Math.PI/2,1.19,1.79],
 ['noodles32','Noodle window',8.77,-24.28,-Math.PI/2,1.20,1.74],
 ['back32','Bus stop · tiled corner',15.24,-26.64,Math.PI/2,1.32,1.43],
 ['shelter32','Station shelter',20.9,-20.35,-Math.PI/2,1.12,2.1],
 ['station32','Station locker 12',21.52,-29.75,-Math.PI/2,1.27,2.09]
]
function district32Height(x,z){
 return x<16.95||x>23.5||z> -25.25||z< -31.7?0:.12*Math.max(0,Math.min(2.5,x-16.95,-25.25-z))
}
const district32Pillars=[
 [9.62,-18.62],[14.4,-18.62],[9.62,-31.3],[14.4,-31.3],
 [18.89,-18.86],[18.89,-21.88],[22.43,-18.86],[22.43,-21.88],
 [18.89,-31.23],[18.89,-28.11],[22.43,-31.23],[22.43,-28.11],
 [16.77,-24.95],[16.77,-27.87]
]
// These are impenetrable even where a shop window or open grille exposes
// a few centimetres of interior. The entrance itself has a walkable hall.
const district32Walls=[
 [9.48,-26.18,14.58,-23.24],[9.48,-28.26,14.58,-27.95],
 [11.94,-27.95,14.58,-26.18],[8.78,-26.13,9.48,-25.22],
 [21.59,-31.04,22.42,-28.45],[21.83,-21.77,22.42,-18.94],
 [14.59,-27.94,14.89,-24.98],
 ...district32Pillars.map(([x,z])=>[x-.082,z-.082,x+.082,z+.082])
]
const district32Objects=[
 [8.84,-25.15,9.48,-23.29], [14.58,-28.24,16.93,-27.45],
 [21.2,-21.44,21.8,-20.82],[20.89,-20.61,21.44,-20.06],
 [10.96,-26.81,11.96,-26.19],[11.58,-27.96,12,-26.81],
 [9.24,-26.31,9.48,-26.17],[9.24,-27.96,9.48,-27.82],
 [22.47,-24.14,23.19,-22.69],[22.47,-27.99,23.19,-26.75]
]
// Live positions are scoped to a walk, never serialized into a saved game.
const district32Traffic=new WeakMap()
function district32Free(x,z,j={}){
 if(x>22.92||z< -31.28||z> -18.03)return false
 const hit=([a,b,c,d])=>Math.max(a-x,0,x-c)**2+Math.max(b-z,0,z-d)**2<.24**2
 if(district32Walls.some(hit)||district32Objects.some(hit))return false
 if(!j.home&&hit([9.30,-27.92,11.96,-26.21]))return false
 if(j.cartReady&&!j.atShelter&&!j.cartSeen&&hit([19.78,-19.99,21.11,-19.43]))return false
 if(j.cartSeen&&!j.returnedToShelter&&hit([19.79,-29.40,21.14,-28.84]))return false
 if(j.atShelter&&j.cartReady&&!j.cartSeen){
  const v=district32Traffic.get(j)
  if(v){
   const dx=x-v.x,dz=z-v.z
   if(Math.abs(dx*Math.cos(v.yaw)-dz*Math.sin(v.yaw))<.5&&Math.abs(dx*Math.sin(v.yaw)+dz*Math.cos(v.yaw)-.43)<.83)return false
  }
 }
 return true
}
function district32Sight(x,z,X,Z,j={}){
 if(Math.max(x,X)<8.50||Math.min(z,Z)>-17.95||Math.max(z,Z)<-31.48||Math.min(x,X)>23.5)return true
 function crosses([a,b,c,d]){
  const u=X-x||1e-10,v=Z-z||1e-10
  const x0=(a-x)/u,x1=(c-x)/u,z0=(b-z)/v,z1=(d-z)/v
  return Math.max(0,Math.min(x0,x1),Math.min(z0,z1))<Math.min(.999,Math.max(x0,x1),Math.max(z0,z1))
 }
 return !district32Walls.some(crosses)&&(j.home||!crosses([9.30,-27.92,9.47,-26.21]))
}
function flatPhoto32(){
 // Cropped like the owner's phone shot. The door has no number to solve.
 const run=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 return '<svg viewBox="0 0 370 230" role="img" aria-label="A steel folding gate and half of a faded orange drinks machine. No number in the photo." style="display:block;width:100%;max-width:450px;max-height:40vh;margin:auto" xmlns="http://www.w3.org/2000/svg">'+
 '<rect width="370" height="230" fill="#303f45"/><g transform="rotate(-3 185 110)"><rect x="-20" y="-10" width="410" height="262" fill="#51716e"/>'+
 run(14,j=>'<path d="M0 '+j*20+'h400" stroke="#193944" opacity=".4"/>')+
 '<path d="M9 251V-9H285V250" fill="#142937" stroke="#80948e" stroke-width="8"/><path d="M17 190L261 123V223H17Z" fill="#506466"/><path d="M60 188h74v42H60z" fill="#a9784d"/><path d="M54 188h86M98 188v40" stroke="#dab783" stroke-width="5"/>'+
 run(10,i=>'<path d="M'+(18+26*i)+' -10v227" stroke="#607574" stroke-width="6"/><path d="M'+(16+26*i)+' -10v227" stroke="#a4b6a3" stroke-width="1.6"/>')+
 run(8,i=>'<path d="M'+(17+26*i)+' 15l49 96-49 92m49-188-49 96 49 92" fill="none" stroke="#8a9787" stroke-width="2.5"/>')+
 '<rect x="229" y="102" width="25" height="39" fill="#28414a"/><path d="M236 119h26" stroke="#e0ac65" stroke-width="6"/><path d="M301 240V15Q301 8 308 8H401V240Z" fill="#b85136" stroke="#7c4035" stroke-width="6"/><rect x="309" y="24" width="112" height="86" fill="#d1cf9f"/>'+
 run(6,i=>'<rect x="'+(316+16*(i%3))+'" y="'+(35+Math.floor(i/3)*38)+'" width="10" height="21" rx="2" fill="'+['#bc4b35','#568b82','#edb54f'][i%3]+'"/>')+
 '<path d="M310 62h91M310 100h91" stroke="#264a52" stroke-width="6"/><circle cx="359" cy="151" r="20" fill="none" stroke="#e0ad69" stroke-width="7"/><path d="M321 193h96" stroke="#2a373d" stroke-width="13"/></g></svg>'
}
function paintDistrict32(H,gl,tools){
 const {root,group:G,box:B,ball:E,cyl:C,rod:R,torus:O,face:F,sign:S,move:M}=H
 const {light,rug,rail,glow}=tools
 const pi=Math.PI,L=pi/2,ink='#112938',night='#162b39',slate='#38505b',metal='#617d79',
   sea='#39807c',green='#327065',teal='#2f5b59',mint='#7ab1a1',white='#e7dfbc',
   lamp='#f9da98',rust='#ba5138',gold='#d9a85f',brown='#845444',cream='#dcc9a0'
 const two=[-1,1],rep=(n,f)=>{for(let j=0;j<n;j++)f(j)}
 let seed=615
 const rnd=()=>((seed=Math.imul(48271,seed)>>>0)/4294967296)
 const block=(a,b,c,d,h,col,y=0)=>B(root,(a+c)/2,y+h*.5,(b+d)/2,c-a,h,d-b,col)
 function label(p,x,y,z,w,h,txt,fg,bg,size=.65){
  B(p,x,y,z-.036,w+.027,h+.025,.062,ink)
  const item=S(p,x,y,z,w,h,(g,W,V)=>{
   g.fillStyle=bg;g.fillRect(0,0,W,V)
   g.fillStyle=fg;g.font='bold '+Math.floor(V*size)+'px WharfText, sans-serif';g.textBaseline='middle';g.textAlign='center';g.fillText(txt,W*.5,V*.532,W*.88)
   for(let i=0;i<560;i++){g.fillStyle=rnd()>.3?'#172b351a':'#fff6bc26';g.fillRect(rnd()*W,rnd()*V,rnd()**3*11+1,.7+rnd())}
   for(let k of two)for(let m of two){g.fillStyle='#6a7672';g.beginPath();g.arc(W*(.5+k*.469),V*(.5+m*.411),2.3,0,2*pi);g.fill()}
  },Math.min(768,Math.round(w*360)),Math.max(60,Math.round(h*360)))
  item.material.side=THREE.FrontSide
 }
 function tiles(p,x,z,w,h){
  S(p,x,h*.5,z,w,h,(g,W,V)=>{
   g.fillStyle='#243f46';g.fillRect(0,0,W,V)
   const n=Math.round(w/.18),m=Math.ceil(h/.093),a=W/n,b=V/m
   rep(m,j=>rep(n+1,i=>{
    const x=(i-(j%2)*.5)*a,y=j*b
    g.fillStyle=['#35736c','#327168','#418379','#396c65','#34766a'][Math.floor(rnd()*5)]
    g.fillRect(x+.9,y+.9,a-1.8,b-1.75)
    g.fillStyle='#bcceb070';g.fillRect(x+1.2,y+1.6,a-2.5,1.03)
    g.fillStyle='#0d2f4350';g.fillRect(x+a-2.4,y+2,1,b-3)
   }))
   rep(850,j=>{g.fillStyle='#1021322a';g.fillRect(rnd()*W,rnd()*V,.4+rnd()*3,.7+rnd()*8)})
  },Math.ceil(w*155),Math.ceil(h*155))
 }
 // New land is entirely west of the launch's 24.1 m navigation boundary.
 // Both stairs and wheel tracks can approach the 300 mm apron from two sides.
 block(5.55,-31.66,23.33,-17.68,1.87,'#263e48',-1.88)
 block(5.55,-31.67,23.34,-17.66,.20,'#5b6466',-.206)
 for(let i=0;i<3;i++)for(let j=0;j<2;j++)rug(root,'road',8.85+5.78*i,-21.16-7*j,5.782,7.002,.004)
 for(let i=0;i<12;i++){
  const a=16.95+(i+.5)*2.5/12,b=-25.25-(i+.5)*2.5/12
  block(a,-31.61,23.23,b,.032,i%2?'#6a6960':'#716f65',i*.025-.007)
 }
 for(let i=0;i<13;i++)B(root,21.34,.304,-27.83-i*.294,3.75,.008,.012,'#565856')
 for(let i=0;i<4;i++)B(root,19.68+i*.97,.304,-29.68,.011,.008,3.76,'#58575b')
 rail(root,5.78,-31.57,17.38,0,14,1.03,teal)
 rail(root,23.18,-31.57,0,13.85,11,1.22,teal)
 rail(root,15.81,-17.72,7.37,0,5,.88,teal)
 for(let i=0;i<8;i++){
  const z=-18.25-i*1.81
  B(root,23.32,-.75,z,.18,1.85,.28,slate)
  C(root,23.41,-.21,z,.173,.181,.23,brown,8)
  O(root,23.485,-.44,z,.221,.058,ink,12).rotation.y=L
 }
 for(let k=0;k<district32Pillars.length;k++){
  const [x,z]=district32Pillars[k],y=district32Height(x,z),h=k<4?3.26:k<12?2.77:2.51
  B(root,x,y+h/2,z,.16,h,.16,k<4?teal:metal)
  B(root,x,y+.147,z,.223,.292,.227,slate)
  for(const v of [h-.24,.32])B(root,x,y+v,z,.178,.055,.178,k>11?gold:mint)
 }
 // Upper flats span both open passages. A riveted beam and an underside
 // of parallel strips make the two approaches legible from either side.
 for(const z of [-20.76,-30.72]){
  B(root,12,3.16,z,5.24,.22,4.99,slate)
  for(let j=0;j<13;j++)B(root,12,3.038,z-2.36+j*.392,5.19,.03,.36,j%3?teal:'#426a64')
  for(const x of [9.63,14.39])B(root,x,3.015,z,.21,.24,5.06,metal)
  B(root,11.79,3.005,z,1.52,.073,.167,white)
  B(root,11.79,2.967,z,1.42,.026,.118,'#f7dca4')
  glow(root,11.79,2.93,z,1.9)
  if(gl)rug(root,'heat',11.79,z,4.87,3.6,.02)
  const g=G(root,9.51,0,z,-L)
  label(g,0,2.661,.104,2.11,.402,z===-20.76?'SHELTER':'STATION 12',white,teal)
  for(const i of two)B(g,i*.837,2.904,.055,.039,.186,.052,metal)
  const reverse=G(root,14.49,0,z,L)
  label(reverse,0,2.661,.123,1.82,.4,'FISH ST',white,teal)
  for(const i of two)B(reverse,i*.72,2.904,.07,.039,.186,.052,metal)
 }
 for(const [a,b,c,d] of district32Walls.slice(1,3))block(a,b,c,d,3.27,slate)
 // Leave a real one-metre-deep serving window under the flat.
 block(10.72,-26.18,14.58,-23.24,3.27,slate)
 block(9.48,-26.18,10.72,-25.16,3.27,slate)
 block(9.48,-23.40,10.72,-23.24,3.27,slate)
 block(9.48,-25.16,10.72,-23.40,.90,slate)
 block(9.48,-25.16,10.72,-23.40,1.11,slate,2.16)
 const front=G(root,9.48,0,-27.03,-L),rear=G(root,14.58,0,-25.75,L)
 tiles(rear,0,.008,5.02,3.24)
 tiles(G(root,12.03,0,-23.24),0,.008,5.1,3.24)
 tiles(G(root,12.03,0,-28.26,pi),0,.008,5.1,3.24)
 // Two halves of the same address. Behind the folding grille the landing
 // remains open once keyed, with no camera switch or time charge.
 B(front,0,.013,-1.25,1.78,.039,2.53,'#8e887c')
 for(let i=0;i<6;i++)B(front,0,.037,-.2-i*.382,1.76,.009,.015,'#575b59')
 B(front,0,2.82,-1.14,1.84,.905,2.7,teal)
 for(const s of two){
  B(front,s*.847,1.19,.072,.105,2.4,.212,sea)
  B(front,s*.847,.142,.061,.142,.285,.225,slate)
 }
 B(front,0,2.384,.092,1.81,.11,.171,metal)
 B(front,0,2.29,-.96,.638,.077,.27,white)
 B(front,0,2.352,-.96,.138,.132,.15,metal)
 glow(front,0,2.211,-.96,1.62)
 const grille=G(front,-.797,0,.14)
 for(let j=0;j<=10;j++)B(grille,j*.157,1.18,0,.027,2.29,.04,metal)
 for(let j=0;j<9;j++)for(const k of two)for(const h of [.61,1.72]){
  R(grille,[.157*j,h+.557*k,.024],[.157*(j+2),h-.557*k,.024],.008,mint,4)
  E(grille,.157*(j+1),h,.035,.012,.012,.009,ink,6)
 }
 B(grille,1.527,1.07,.046,.125,.231,.046,slate)
 B(grille,1.545,1.083,.086,.169,.029,.053,gold)
 let opening=-1
 M(grille,(t,dt,f)=>{
  const goal=f.journey?.home?1:0
  opening=opening<0||f.reduce?goal:opening+(goal-opening)*(1-Math.exp(-dt*8))
  grille.scale.x=1-.936*opening
 })
 // A mattress under a striped moving blanket, taped cartons and key hooks.
 B(front,-.04,.948,-2.265,1.32,1.89,.237,'#9ba290').rotation.z=.064
 for(let j=0;j<6;j++)B(front,-.067,.75+j*.108,-2.135,1.26,.062,.022,j%2?sea:teal)
 for(const [x,y,z,w,h] of [[.565,.30,-1.79,.534,.603],[.548,.813,-1.829,.482,.42],[-.28,.204,-2.003,.61,.408]]){
  B(front,x,y,z,w,h,.495,'#b38a57');B(front,x,y,z+.249,.069,h,.012,cream)
  B(front,x,y+.5*h,z,.07,.011,.507,cream)
  B(front,x-.114,y+.043,z+.255,.117,.053,.008,'#ddd2af')
 }
 // Vending machine. The same orange shell appears in the cropped photo.
 const vend=G(front,1.352,0,.315)
 B(vend,0,.989,0,.836,1.977,.577,rust)
 B(vend,0,.083,0,.862,.165,.596,ink)
 B(vend,0,1.482,.297,.755,.774,.037,'#c3cea4')
 for(let row=0;row<2;row++){
  for(let i=0;i<5;i++){
   const x=(i-2)*.137,y=1.293+.353*row
   C(vend,x,y,.33,.041,.045,.167,[rust,teal,gold,sea,brown][(i+row)%5],9)
   for(const k of two)C(vend,x,y+k*.08,.33,.043,.043,.011,white,9)
   E(vend,x,y-.13,.328,.023,.012,.009,gold,6)
  }
  B(vend,0,1.148+.35*row,.333,.736,.032,.035,slate)
 }
 O(vend,0,.729,.299,.17,.031,cream,18)
 B(vend,0,.29,.304,.484,.137,.044,ink)
 B(vend,.293,.938,.317,.096,.156,.031,slate)
 B(vend,.293,.967,.336,.064,.009,.01,ink)
 // Noodle window, working light and enamel bowls. The counter is one piece
 // of the facade, so the bright part always remains on the public side.
 const shop=G(root,9.48,0,-24.28,-L)
 noodleKitchen32(H,shop)
 B(shop,0,2.474,.069,1.826,.718,.148,'#162b31')
 B(shop,0,.469,.324,1.75,.93,.617,teal)
 B(shop,0,.961,.315,1.864,.085,.688,'#a07951')
 B(shop,0,2.224,.173,1.828,.123,.494,brown)
 for(let j=0;j<11;j++)B(shop,0,.06+j*.081,.638,1.7,.016,.011,sea)
 for(const i of two)B(shop,i*.862,1.56,.228,.067,1.229,.085,brown)
 for(let j=0;j<6;j++){
  const x=(j-2.5)*.277
  B(shop,x,2.105,.409,.265,.357,.037,j%2?'#a24738':'#943d33')
  B(shop,x,2.001,.432,.202,.021,.009,cream)
 }
 label(shop,0,2.58,.193,1.68,.515,'NOODLES',lamp,'#744033',.60)
 for(let j=0;j<5;j++){
  C(shop,-.543,1.054+j*.037,.405,.167,.11,.098,j%2?white:'#bdd5bc',12)
  C(shop,-.543,1.096+j*.037,.405,.17,.167,.013,teal,12)
 }
 C(shop,.177,1.144,.364,.249,.221,.287,metal,14)
 C(shop,.177,1.3,.364,.247,.257,.041,cream,14)
 C(shop,.177,1.353,.364,.049,.065,.073,ink,9)
 C(shop,.648,1.113,.409,.083,.083,.23,rust,8)
 rep(7,j=>R(shop,[.649+.015*(j%3),1.157,.391],[.68+Math.sin(j*2.1)*.056,1.393+rnd()*.11,.427+.025*Math.cos(j)],.007,gold,5))
 B(shop,0,2.115,.263,1.562,.092,.12,lamp)
 glow(shop,.22,1.973,.34,.72)
 if(gl)rug(shop,'heat',0,1.183,2.75,2.89,.023)
 for(let j=0;j<2;j++){
  const x=j?-.343:.476
  R(shop,[x,1.769,.152],[x,1.936,.152],.006,white)
  C(shop,x,1.773,.153,.081,.086,.158,rust,8)
  B(shop,x,1.769,.238,.041,.097,.007,cream)
 }
 if(typeof sleeveShop32==='function')sleeveShop32(H,shop)
 // Old landing or new bus bay? Both yellow edges run into the cast platform.
 const shade=G(root,15.71,0,-26.38)
 B(shade,0,2.53,0,2.303,.097,3.087,sea)
 for(let i=0;i<14;i++)B(shade,-1.069+i*.164,2.597,0,.035,.046,3.076,metal)
 B(shade,1.11,2.477,0,.131,.161,3.134,teal)
 for(const z of [-1.48,1.48])B(shade,0,2.459,z,2.29,.113,.129,metal)
 B(shade,.028,.166,-1.468,2.36,.329,.802,'#74776b')
 B(shade,.039,.333,-1.065,2.351,.036,.036,'#cdc19a')
 for(const x of [15.85,16.015]){
  for(let j=0;j<16;j++){
   const k=-23.29-j*.259
   B(root,x,.009,k,.054,.009,.214+rnd()*.045,j%5===3?'#b99a5a':'#ecbf64')
  }
  B(root,x,.011,-27.355,.054,.012,.19,gold)
 }
 const bus=G(rear,.89,0,.182)
 B(bus,0,.853,0,.567,1.688,.196,teal)
 B(bus,0,1.54,.12,.492,.669,.069,cream)
 S(bus,0,1.54,.161,.475,.66,(g,w,h)=>{
  g.fillStyle='#e4dfc3';g.fillRect(0,0,w,h);g.fillStyle=teal;g.fillRect(38,38,180,138);g.fillRect(65,24,126,31)
  for(const x of [58,135]){g.fillStyle=cream;g.fillRect(x,60,63,60);g.fillRect(x+4,141,18,10);g.fillStyle=ink;g.fillRect(x+5,166,28,25)}
  rep(7,j=>{g.fillStyle=j%3?slate:rust;g.fillRect(40,218+j*16,99+j%4*20,5)})
 },256,352)
 // A high stairwell window, no back door.
 B(rear,-.746,1.763,.029,1.33,1.436,.061,ink)
 for(const i of two){
  B(rear,-.746+i*.316,1.76,.066,.576,1.319,.038,i===1?'#b49669':'#dfbb76')
  for(let j=0;j<5;j++)B(rear,-.746+i*.316,1.193+j*.242,.098,.563,.019,.022,slate)
 }
 B(rear,-.746,1.017,.096,1.45,.072,.214,metal)
 for(let j=0;j<5;j++)B(rear,-1.244+j*.245,1.775,.134,.016,1.382,.015,ink)
 // The cart can stand clear of the open side. The two sets of legs have
 // independent positions. No second Mr Leung is created at the same time.
 for(const [z,base,kind] of [[-20.37,0,'shelter'],[-29.66,.3,'store']]){
  const roof=G(root,20.66,base,z)
  B(roof,0,2.783,0,3.97,.134,3.51,teal)
  B(roof,0,2.851,0,4.018,.053,3.574,sea)
  for(let i=0;i<13;i++)B(roof,0,2.9,-1.681+i*.28,4.021,.062,.043,metal)
  for(const k of two){
   B(roof,k*1.79,2.661,0,.148,.148,3.515,metal)
   B(roof,0,2.666,k*1.57,3.73,.15,.147,metal)
   B(roof,k*1.405,2.683,0,.109,.103,.383,slate)
   light(roof,k*1.405,2.5,0,.67)
  }
  if(gl)rug(roof,'heat',0,0,3.766,3.041,.015)
 }
 const waiting=G(root,22.12,0,-20.35,-L)
 B(waiting,0,1.311,0,2.877,2.632,.532,slate)
 for(let j=0;j<15;j++)B(waiting,(j-7)*.184,1.385,.273,.163,2.368,.036,j%3?teal:green)
 for(const j of [0,.49,.98,1.47,1.96,2.45])B(waiting,0,j+.109,.313,2.802,.034,.044,metal)
 const seat=G(waiting,-.752,0,.665)
 B(seat,0,.477,0,.729,.092,.384,brown)
 B(seat,0,.635,-.173,.739,.333,.052,'#8b6646')
 for(const k of two)B(seat,k*.29,.244,0,.071,.493,.311,metal)
 const bucket=G(root,21.166,0,-20.35)
 C(bucket,0,.318,0,.228,.16,.632,metal,14)
 for(const h of [.082,.606])C(bucket,0,h,0,.173+.079*h,.187+.067*h,.043,slate,14)
 C(bucket,0,.636,0,.22,.22,.011,ink,14)
 function umbrella(parent,x,y,z,c,k){
  const w=G(parent,x,y,z);w.rotation.z=k
  R(w,[0,0,0],[0,.914,0],.012,brown,6)
  C(w,0,.366,0,.064,.023,.719,c,8)
  C(w,0,.637,0,.064,.064,.039,cream,8)
  O(w,.045,.913,0,.046,.011,brown,10)
  return w
 }
 umbrella(bucket,.052,.156,-.102,sea,-.12).rotation.x=-.17
 umbrella(bucket,.074,.171,.092,rust,-.082).rotation.x=.16
 const first=umbrella(bucket,-.093,.171,.031,gold,.092)
 const store=G(root,22.008,.30,-29.75,-L)
 B(store,0,1.103,0,2.572,2.19,.76,ink)
 for(let i=-1;i<=1;i++){
  const x=i*.83
  B(store,x,1.088,.404,.804,2.069,.077,i?teal:sea)
  B(store,x,1.776,.456,.742,.449,.021,i?slate:night)
  label(store,x,1.781,.494,.682,.388,String(i+12),i?white:lamp,i?slate:night,.81)
  for(let j=0;j<7;j++)B(store,x,.294+j*.061,.447,.498,.021,.018,night)
  for(const h of [.217,1.845])B(store,x-.393,h,.448,.043,.159,.029,metal)
  B(store,x+.217,1.19,.468,.154,.248,.042,ink)
  B(store,x+.214,1.223,.489,.101,.045,.015,cream)
 }
 // One trolley model. Local flags control whether the box is still aboard.
 const person=G(root),legs=[]
 person.rotation.order='YXZ'
 let start,departure,travel=1,local
 M(person,(t,dt,f)=>{
  const j=f.journey||{},waiting=j.cartReady&&!j.atShelter&&!j.cartSeen
  person.visible=!!(!j.returnedToShelter&&(j.cartReady||j.cartSeen))
  if(!person.visible){start=undefined;return}
  if(waiting){start=t;departure=f.eye?.z??-19.71;travel=0}
  else if(f.reduce||j.cartSeen||start===undefined||t<start)travel=1
  else{
   // If someone sprints up the lane, the porter stays ahead. The player
   // never has to wait for a timed sequence, even after resuming a save.
   const lead=(departure-(f.eye?.z??departure))/Math.max(.25,26.56+departure)
   travel=Math.min(1,Math.max(travel,(t-start)/5.46,lead))
  }
  const v=district32Push(travel,f.eye)
  district32Traffic.set(j,v)
  const y=district32Height(v.x,v.z),sx=Math.sin(v.yaw),sz=Math.cos(v.yaw)
  person.position.set(v.x,y,v.z);person.rotation.y=v.yaw
  person.rotation.x=-Math.atan(district32Height(v.x+sx,v.z+sz)-y)
  const stride=Math.sin(travel*16*pi)*Math.min(1,travel*32,(1-travel)*32)
  for(const [leg,k] of legs)leg.rotation.x=k*stride*.31
  const eye=f.eye&&{x:(f.eye.x-v.x)*sz-(f.eye.z-v.z)*sx,y:f.eye.y-y,z:(f.eye.x-v.x)*sx+(f.eye.z-v.z)*sz}
  local={...f,eye,leungEmpty:!!j.cartArrived,focus:f.focus===(waiting?'shelter32':'station32')?'leung':''}
 })
 buildPerson({...H,chapter:2,root:person,move:(ob,fn)=>M(ob,(t,dt,f)=>{if(person.visible)fn(t,dt,local)}),
  walkingLeg(p,parts,k){
   const hinge=G(p,0,.87,0)
   for(const ob of parts){hinge.add(ob);ob.position.y-=.87}
   legs.push([hinge,k]);M(hinge,()=>{})
  }},'leung',0,0,0)
 district32Passer(H,first,umbrella)
}
// A west-facing start, a turn under the shelter and a level arrival at 12.
// Each knot includes the forward tangent for the trolley and its handles.
const district32Route=[
 [20.99,-19.71,-1.51,0],[19.71,-20.48,-.08,-1.24],
 [20.14,-21.74,.53,-1.25],[20.79,-23,.36,-1.25],[20.99,-24.3,.1,-1.3],
 [21.14,-25.6,0,-1.3],[21.14,-26.9,0,-1.3],[21.19,-28.18,-.04,-1.08],[21,-29.12,-.77,0]
]
function district32Push(travel,eye){
 const s=travel*(district32Route.length-1),i=Math.min(district32Route.length-2,Math.floor(s))
 const a=district32Route[i],b=district32Route[i+1],q=s-i,p=1-q
 const coord=k=>a[k]*(1+2*q)*p*p+a[k+2]*q*p*p+b[k]*q*q*(1+2*p)-b[k+2]*q*q*p
 const speed=k=>6*p*q*(b[k]-a[k])+a[k+2]*p*(1-3*q)+b[k+2]*q*(3*q-2)
 let x=coord(0),z=coord(1),yaw=Math.atan2(speed(0),speed(1))
 if(eye&&travel>0&&travel<1){
  const sx=Math.sin(yaw),sz=Math.cos(yaw)
  // Clearance is measured against the whole barrow, not just his shoes.
  const gap=(a,b)=>{
   const u=Math.max(-.07,Math.min(1,(eye.x-a)*sx+(eye.z-b)*sz))
   return Math.hypot(eye.x-a-u*sx,eye.z-b-u*sz)
  }
  if(gap(x,z)<.58){
   const fits=(u,v)=>gap(u,v)>=.58&&district32Free(u,v)&&district32Free(u+sx,v+sz)&&district32Free(u+sx*.5,v+sz*.5)
   outer:for(let r=.07;r<1.7;r+=.07)for(let i=0;i<12;i++){
    const angle=yaw+Math.PI*(i%2?1:-1)*(.5+Math.floor(i/2)/6)
    const u=x+r*Math.sin(angle),v=z+r*Math.cos(angle)
    if(fits(u,v)){x=u;z=v;break outer}
   }
  }
 }
 return {x,z,yaw}
}
// Someone from Fish Street borrows a folded umbrella. This little exchange
// happens once, in real time. A saved return resumes with two in the can.
function district32Passer(H,first,umbrella){
 const {root,group:G,move:M,box:B,ball:E,cyl:C,rod:R}=H
 const walker=G(root),body=G(walker),legs=[],arms=[]
 const ink='#172e38',coat='#af6545',hair='#35444a',skin='#d49669'
 C(body,0,1.05,0,.196,.227,.618,coat,10)
 C(body,0,.765,0,.23,.229,.031,'#79463b',10)
 C(body,0,1.368,0,.087,.093,.166,skin,9)
 E(body,0,1.521,.021,.134,.162,.144,skin,9)
 E(body,0,1.581,-.006,.149,.132,.152,hair,10)
 E(body,0,1.57,-.15,.08,.083,.07,hair,8)
 E(body,0,1.492,.161,.022,.023,.026,skin,7)
 for(const k of [-1,1]){
  E(body,.056*k,1.525,.147,.009,.012,.01,ink,6)
  const leg=G(walker,.104*k,.805,0),arm=G(body,k*.199,1.281,0)
  legs.push(leg);arms.push(arm)
  C(leg,0,-.369,0,.094,.066,.72,ink,8)
  B(leg,0,-.747,.035,.144,.119,.253,'#243237')
  R(arm,[0,0,0],[k*.039,-.289,.043],.077,coat,8)
  R(arm,[k*.039,-.289,.043],[k*.047,-.471,.18],.061,coat,8)
  E(arm,k*.047,-.486,.207,.053,.061,.06,skin,8)
  M(leg,()=>{});M(arm,()=>{})
 }
 const held=G(arms[0],-.047,-.486,.207)
 const folded=umbrella(held,-.047,-.785,0,'#d9a85f',.075)
 folded.scale.y=.86
 M(body,()=>{})
 let before,start,elapsed=12
 M(walker,(t,dt,f)=>{
  const now=!!f.journey?.returnedToShelter
  if(now&&before===false)start=t
  before=now
  if(!now||f.reduce)start=undefined
  elapsed=start===undefined?12:t-start
  first.visible=!now||elapsed<1.82
  walker.visible=now&&elapsed<16.42
  if(!walker.visible)return
  const leave=Math.max(0,elapsed-2.49),grab=Math.max(0,Math.min(1,(elapsed-1.19)*2))
  const step=elapsed<1.48?elapsed:leave,phase=step*7.86,amp=Math.min(1,Math.max(0,(1.54-elapsed)*6,leave*4))
  const bend=Math.min(1,Math.max(0,(elapsed-1.02)*2.24)),south=Math.max(0,leave-10.4)
  let x=20.585-1.54*Math.min(10.4,leave),z=-23.03+Math.min(1.48,elapsed)*1.67+Math.min(1,leave)*.43+south*1.54
  if(f.eye&&leave>.17&&leave<8){
   const room=Math.min(1,(leave-.17)*3,Math.max(0,1.64-Math.abs(x-f.eye.x)))
   if(Math.abs(z-f.eye.z)<.84)z+=(f.eye.z<=-20.23?.84:-.84)*room
  }
  walker.position.set(x,0,z)
  walker.rotation.y=Math.PI*(.5*bend-Math.max(0,Math.min(1,(elapsed-2.01)*2.19))+.5*Math.min(1,south*2))
  body.position.y=.017*Math.abs(Math.sin(phase))*amp
  body.rotation.x=.09*grab*(1-Math.min(1,leave*7))
  legs[0].rotation.x=.38*Math.sin(phase)*amp
  legs[1].rotation.x=-legs[0].rotation.x
  arms[0].rotation.x=-.27*Math.sin(phase)*amp-.74*grab*(1-Math.min(1,leave*7))
  arms[1].rotation.x=.27*Math.sin(phase)*amp
  held.rotation.x=-arms[0].rotation.x+.26
 })
 M(first,()=>{});M(held,()=>{held.visible=!first.visible})
}
