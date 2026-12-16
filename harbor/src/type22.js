// Salt Pier lettering and scene plates. Dimensions are in local artisan
// units. No fonts or random state are shared with the rest of the scene.
function saltStudio22(g,seed){
 const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const pick=arr=>arr[Math.floor(r()*arr.length)]
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
 function line(x,y,X,Y,c,k=1){
  g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=c;g.lineWidth=k;g.stroke()
 }
 function arc(x,y,R,c,a=0,b=Math.PI*2,k=0){
  g.beginPath();g.arc(x,y,R,a,b)
  if(k){g.lineWidth=k;g.strokeStyle=c;g.stroke()}
  else{g.fillStyle=c;g.fill()}
 }
 function poly(c,...v){
  g.beginPath();g.moveTo(v[0],v[1])
  for(let i=2;i<v.length;i+=2)g.lineTo(v[i],v[i+1])
  g.fillStyle=c;g.fill()
 }
 function grain(w,h,n,span=6){
  for(let j=0;j<n;j++)rect(r()*w,r()*h,.75+r()**4*span,r()*1.42+.34,pick(['#ecf4ed19','#0c1d311d','#2040591d','#efc5ad1b']))
 }
 return {r,pick,rect,line,arc,poly,grain}
}
// Bent wire at the arcade, a square-cut M in market ink, open O plates
// and slotted letters at sea. The negative spaces survive at map scale.
const saltCuts22={
 A:'M0 10L3 0L6 10M1.2 6H4.8',B:'M0 5H4L6 3.5V1.5L4 0H0V10H4L6 8.5V6.5L4 5',
 C:'M6 2L4 0H2L0 2V8L2 10H4L6 8',D:'M0 0H3L6 2.5V7.5L3 10H0Z',
 E:'M6 0H0V10H6M0 5H4',F:'M6 0H0V10M0 5H4',G:'M6 2L4 0H2L0 2V8L2 10H6V6H3',
 H:'M0 0V10M6 0V10M0 5H6',I:'M1 0H5M3 0V10M1 10H5',J:'M6 0V8L4 10H2L0 8V7',
 K:'M0 0V10M0 6L6 0M2 4L6 10',L:'M0 0V10H6',M:'M0 10V0L3 5.6L6 0V10',N:'M0 10V0L6 10V0',
 O:'M0 2L2 0H4L6 2V8L4 10H2L0 8Z',P:'M0 10V0H4L6 1.5V4L4 5.5H0',
 Q:'M0 2L2 0H4L6 2V8L4 10H2L0 8ZM3 7L6 10',R:'M0 10V0H4L6 1.5V4L4 5.5H0M3 5.5L6 10',
 S:'M6 1.5L4 0H2L0 1.5V3L1.5 5H4.5L6 6.5V8.5L4 10H2L0 8.5',T:'M0 0H6M3 0V10',
 U:'M0 0V8L2 10H4L6 8V0',V:'M0 0L3 10L6 0',W:'M0 0L1 10L3 5L5 10L6 0',
 X:'M0 0L6 10M0 10L6 0',Y:'M0 0L3 5L6 0M3 5V10',Z:'M0 0H6L0 10H6',
 '0':'M0 2L2 0H4L6 2V8L4 10H2L0 8Z','1':'M1 2L3 0V10M1 10H5',
 '2':'M0 2L2 0H4L6 2V4L0 9V10H6','3':'M0 0H6L2 5H4L6 6.5V8.5L4 10H0',
 '4':'M5 10V0L0 6V7H6','5':'M6 0H0V5H4L6 7V8L4 10H0','6':'M6 0H3L0 4V8L2 10H4L6 8V6L4 4H0',
 '7':'M0 0H6L2 10','8':'M2 5L0 3V1.5L2 0H4L6 1.5V3L4 5H2L0 7V8.5L2 10H4L6 8.5V7L4 5',
 '9':'M0 10H3L6 6V2L4 0H2L0 2V4L2 6H6','/':'M0 10L6 0','-':'M0 5H6',
 '<':'M6 0L0 5L6 10','>':'M0 0L6 5L0 10','↑':'M3 10V0M0 3L3 0L6 3','↓':'M3 0V10M0 7L3 10L6 7','←':'M6 5H0M3 2L0 5L3 8','→':'M0 5H6M3 2L6 5L3 8'
}
function saltCutLine22(g,words,x,y,w,h,fg,bg,mode='block'){
 const letters=Array.from(words.trim().replace(/ +/g,' '))
 const half=mode==='wire',len=letters.length*9.1-3,ax=Math.min(w/(len+1.7),h/9.8),ay=Math.min(h/11.6,ax*1.64)
 g.save();g.translate(x-ax*len/2,y-ay*5);g.scale(ax,ay)
 g.lineJoin=half?'round':'bevel';g.lineCap=half?'round':'square'
 for(const t of letters){
  if(saltCuts22[t]){
   const p=new Path2D(saltCuts22[t])
   if(half){
    g.lineWidth=2;g.strokeStyle='#77d7ce45';g.stroke(p)
    g.lineWidth=.59;g.strokeStyle=fg;g.stroke(p)
   }else{
    g.lineWidth=mode==='press'?1.92:mode==='port'?1.66:1.45;g.strokeStyle=fg;g.stroke(p)
    g.fillStyle=bg
    if(t==='M'){g.fillRect(-1.11,3.08,2.3,1.04);g.fillRect(5.31,7.75,2,.52)}
    if(mode==='port'&&/[ABDQORP04689]/.test(t))g.fillRect(2.66,-1.2,.75,12.4)
    if(mode==='press'&&/[DERPT]/.test(t))g.fillRect(-1,6.68,1.34,.45)
   }
  }
  g.translate(9.1,0)
 }
 g.restore()
}
function saltShop22(g,w,h,name,fg,bg,sub='',shop=''){
 const key=name.replace(/[\s　]/g,'')
 const seed=Array.from(name).reduce((j,k)=>Math.imul(101,j)+k.codePointAt(0),57)
 const {rect,line,poly,r,pick,arc,grain}=saltStudio22(g,seed)
 const cx=w*.5,cy=h*.5
 const style=shop||(
 /PLAY24|CHANGE/.test(key)?'arcade':
 /SPIN|WASH/.test(key)?'wash':
 /HOPKEE/.test(key)?'ice':
 /MILKTEA|冰室/.test(key)?'milk':
 /^HOI$/.test(key)?'grocer':
 /HOILEE/.test(key)?'cans':
 /SHUTTER/.test(key)?'fold':
 /SHUNFUNG|TINFIN|REPAIRCLUB|nothingtoo|BORROWED/.test(key)?'yard':
 /INDIGO|試色|藍棚|南豐/.test(key)?'dye':
 /NIGHTMARKET|MARKET04|M\/|BOOK|04\//.test(key)?'press':
 /FERRY|BOARD|CABIN|LANDING|SALON|OUTWARD|候船|SALTPIER|K-07/.test(key)?'port':
 /TIN[T ]?IDE/.test(key)?'tide':
 /SIGNALS/.test(key)?'radio':
 /冰/.test(key)?'ice':
 /[a-z]/.test(name)||/照|印|門牌|風從|傘|匙|等退|留|19:00/.test(key)?'hand':
 /橋底|勝負/.test(key)?'court':'lane')
 const palette={
  press:['#e9e1cd','#254552'],wash:['#f1f3df','#316962'],milk:['#7b3d39','#e8ddc2'],
  arcade:['#b2e8d5','#182b42'],dye:['#d3dfd9','#353d65'],port:['#f3e4ba','#214153'],
  yard:['#ebcb84','#233d42'],tide:['#254456','#bacfc6'],radio:['#cee5cf','#243248'],ice:['#f1ead8','#3a697f'],
  court:['#f2ddae','#883f41'],grocer:['#f0dbc0','#35585d'],cans:['#dcd3bd','#314858'],fold:['#273b4c','#c1c8b8']
 }
 if(palette[style])[fg,bg]=palette[style]
 g.save()
 const font='ShoreSerif,"Noto Serif CJK TC", "Noto Serif CJK SC", serif'
 function copy(t,x,y,W,H,c=fg,face){
  g.save();g.fillStyle=c;g.textAlign='center';g.textBaseline='middle'
  g.font=(face==='script'?'':'bold ')+H+'px '+(face==='script'?'Voice, "KaiTi", '+font:face==='mono'?'WharfMono, ShoreSans,"Noto Sans CJK TC", monospace':font)
  g.fillText(t,x,y+H*.032,W)
  g.restore()
 }
 function screw(x,y){
  const size=Math.min(w,h)*.031
  arc(x,y,size*1.25,'#122432')
  arc(x,y,size,'#79908e')
  line(x-.7*size,y+.3*size,x+.7*size,y-.3*size,'#2b3945',size*.36)
 }
 function cut(t,x,y,W,H,c=fg,mode=style){
  if(Array.from(t.replace(/ /g,'')).every(ch=>saltCuts22[ch]))saltCutLine22(g,t,x,y,W,H,c,bg,mode)
  else copy(t,x,y,W,H*.94,c,mode==='hand'?'script':['arcade','yard','dye','port','radio','cans'].includes(mode)?'mono':'')
 }
 if(style==='hand'||style==='milk'){
  poly(bg,w*.013,h*.077,w*.84,h*.009,w*.99,h*.046,w,h*.86,w*.96,h*.976,w*.61,h*.942,w*.14,h*.997,0,h*.963)
  for(let j=0;j<10;j++)rect(w*r(),h*r(),w*.35,1,'#a1866221')
 }else{
  rect(0,0,w,h,bg)
  rect(0,0,w,h*.037,'#cdeae52d');rect(0,h*.927,w,h*.073,'#020e2046')
 }
 let label=name.replace(/\s+/g,' '),caption=sub
 if(style==='grocer'){
  // A bottle crate with one white tile where the old glazed one cracked.
  const cells=Array.from(key),gap=Math.min(w*.15,h*.55),left=cx-(cells.length-1)*gap/2
  g.save();if(!caption)g.translate(0,h*.112)
  for(let i=0;i<cells.length;i++){
   const x=left+gap*i
   rect(x-gap*.48,h*.064,gap*.95,h*.644,i===1?'#d4ceb3':'#b6c5b4')
   copy(cells[i],x,h*.395,gap*.83,h*.503,i===1?'#815045':bg)
  }
  if(caption)copy(caption,cx,h*.854,.758*w,.169*h,fg,'script')
  for(let q of [-1,1]){
   const x=cx+q*w*.368
   arc(x,h*.471,h*.147,'#7a9896');arc(x,h*.471,h*.106,bg)
   line(x,h*.364,x,h*.218,'#7a9896',.066*h)
   rect(x-.071*h,.204*h,.142*h,.028*h,'#a2bbb0')
  }
  g.restore()
 }else if(style==='cans'){
  for(let i of [-1,1]){
   const x=cx+w*.409*i
   rect(x-.13*h,h*.19,.26*h,.59*h,'#698483')
   for(let j=0;j<5;j++)rect(x-.163*h,h*(.18+j*.15),h*.326,h*.032,j%4===0?fg:'#aab6a7')
  }
  cut(label,cx,h*(caption?.39:.5),.71*w,h*.539,fg,'port')
  if(caption)copy(caption,cx,h*.796,.72*w,h*.161,fg,'mono')
 }else if(style==='fold'){
  // Chained leaves show how the wheel opens the physical shortcut.
  for(let q of [-1,1]){
   const x=cx+w*.327*q
   rect(x-h*.061,h*.183,.122*h,.654*h,fg)
   for(let i=0;i<3;i++){
    const u=x-(i+1)*q*h*.165
    poly(i%2?'#506369':'#618683',u,h*.32,u+.165*q*h,h*.209,u+.165*q*h,h*.699,u,h*.824)
   }
   line(cx+h*.09*q,cy,cx+h*.432*q,cy,fg,.038*h)
   line(cx+h*.312*q,h*.36,cx+h*.455*q,cy,fg,.047*h)
   line(cx+h*.312*q,h*.64,cx+h*.455*q,cy,fg,.047*h)
  }
  screw(.046*w,cy);screw(.954*w,cy)
 }else if(style==='yard'){
  const t=key.startsWith('TINFIN')?'TIN FIN':label
  // Old cut brass punches. The arc is a record of a missing cog.
  const R=Math.min(w*.127,h*.35),a=w*.109
  for(let j=0;j<11;j++){g.save();g.translate(a,cy);g.rotate(j*Math.PI/6);rect(-R*.086,-R,R*.172,R*.41,fg);g.restore()}
  arc(a,cy,R*.65,fg);arc(a,cy,R*.26,bg);arc(a,cy,R*.124,'#8a6852')
  if(/^[a-z]/.test(t))copy(t,w*.575,cy,w*.705,h*.69,fg,'script')
  else cut(t,w*.575,cy,w*.74,h*.676,fg,'press')
  screw(w*.964,cy)
 }else if(style==='wash'||style==='tide'||style==='radio'){
  const a=w*.106,R=Math.min(w*.074,h*.32)
  if(style==='radio'){
   for(let d=-3;d<=3;d++){const H=R*(d===0?1:d%2?.63:.22);line(a+d*R*.32,cy-H,a+d*R*.32,cy+H,fg,R*.108)}
  }else if(style==='wash'){
   for(let j=0;j<3;j++)arc(a,cy,R*(.36+j*.32),fg,j*.79,j*.79+Math.PI*1.63,R*.119)
  }else{
   for(let j=-1;j<=1;j++)for(let k=0;k<29;k++)line(a+(k/14-1)*R,cy+(j*.51+.18*Math.sin(k*.273))*R,a+((k+1)/14-1)*R,cy+(j*.51+.18*Math.sin((k+1)*.273))*R,fg,.115*R)
  }
  cut(label,.579*w,caption?h*.37:cy,w*.761,h*(caption?.505:.705),fg,style==='radio'?'wire':'block')
  if(caption)copy(caption,w*.58,.796*h,w*.73,.196*h,fg,'mono')
 }else if(style==='ice'){
  for(let i=0;i<9;i++)poly('#b8dece8a',w*i/9,0,w*(i+.65)/9,0,w*(i+.28)/9,h*(.105+.12*r()))
  copy(label,cx,caption?.416*h:.54*h,.85*w,h*(caption?.514:.60))
  if(caption)copy(caption,cx,.811*h,.82*w,.16*h)
 }else if(style==='arcade'){
  // Back-painted letters and a dashed tube. The last bulb has gone out.
  g.shadowBlur=h*.1;g.shadowColor='#7ad5b278'
  g.save();g.translate(.507*w,(caption?.382:.505)*h);g.transform(1,0,-.095,1,0,0)
  copy(label,1,2,.811*w,h*(caption?.54:.624),'#a0495c')
  copy(label,-1,-1,.811*w,h*(caption?.54:.624),fg);g.restore()
  g.shadowBlur=0
  if(caption)cut(caption,cx,h*.791,.74*w,.216*h,'#ffc498','wire')
  for(let j=0;j<4;j++)for(let k of [.052,.948])arc(k*w,h*(.199+j*.19),.032*h,j===3&&k<.5?'#36424e':'#efbd77')
 }else if(style==='dye'){
  for(let j=0;j<8;j++)line(0,h*(j+.4)/8,w,h*(j+.36)/8,'#e3eee719',.011*h)
  for(let j=0;j<3;j++)rect(w*(.023+j*.031),.128*h,.028*w,h*(.66+j*.067),['#7898b9','#7dc7cc',fg][j])
  cut(label.replace('TEST STRIP',''),w*.555,h*.51,w*.816,h*.64)
 }else if(style==='milk'||style==='hand'){
  const t=key.startsWith('Donotrefresh')?'PRINT':label
  g.save();g.translate(cx,h*(caption?.394:.523));g.transform(1,-.021,-.156,1,0,0)
  copy(t,0,0,.892*w,h*(caption?.504:.628),fg,'script')
  g.restore()
  if(caption)copy(caption,cx,h*.8,w*.891,h*.189,fg,'script')
  if(style==='milk')for(let i=0;i<2;i++)arc(.071*w+i*h*.062,h*.212,h*.077,'#9c6655',0,Math.PI*2,h*.028)
 }else{
  if(style==='press'){
   if(key==='BOOK'){label='BOOK';caption=''}
   if(key==='NIGHTMARKET')label='MARKET'
   if(key==='M/017')label='M-017'
  }
  if(style==='court'&&key==='橋底')label='COURT'
  if(style==='port'&&key==='OUTWARD')label='∞'
  const capped=!!caption
  cut(label,cx,h*(capped?.371:.50),w*(w>2*h?.832:.85),h*(capped?.521:.681))
  if(capped)copy(caption,cx,h*.792,w*.845,h*.19,fg,'mono')
  if(['port','lane','press'].includes(style)&&w>h*1.36)for(const i of [.048,.952])screw(i*w,cy)
 }
 grain(w,h,w*h/165,style==='press'?12:6)
 g.restore()
}

// The far shore is drawn all the way to the waterline, ready for mirrored
// neighbours. Volume comes from successive ridges, then occupied windows.
function saltSky22(g,w,h,day=0){
 const {rect,line,poly,r,pick,grain}=saltStudio22(g,7037)
 g.save();g.scale(w/2172,h/1304)
 function ramp(a,b){
  const x=parseInt(a,16),y=parseInt(b,16)
  return 'rgb('+[16,8,0].map(n=>Math.round((x>>n&255)*(1-day)+(y>>n&255)*day)).join(',')+')'
 }
 const sky=g.createLinearGradient(0,140,0,1160)
 ;[['172339','739eb2'],['293d59','97bec8'],['445c75','b7d3cd'],['80939c','e3e3c9']].forEach((pair,j)=>sky.addColorStop([0,.65,.858,1][j],ramp(...pair)))
 rect(0,0,2172,1304,sky)
 for(let i=0;i<51;i++){
  const x=r()*2350-119,y=420+r()*569,W=34+r()**1.4*545,H=2+r()*20
  poly(pick(['#d5f1e913','#9cc7d019','#0c20361f']),x,y,x+W*.34,y-H,x+W*.32,y-H*.58,x+W*.59,y-H*.75,x+W*.92,y-H*.21,x+W,y,x+W*.37,y+H*.45)
 }
 function hill(i,c,k,offset){
  const points=[-4,1167]
  let v=0
  for(let x=-4;x<=2178;x+=4){
   v=.91*v+(r()-.5)*4.5
   const ridge=Math.sin(x*.0041+i)*.5+Math.sin(x*.0103+i)*.18+Math.sin(x*.019-i)*.089
   points.push(x,1128-offset-(.76+ridge)*k+v)
  }
  points.push(2178,1167);poly(c,...points)
 }
 hill(.61,ramp('536c81','93aeb5'),111,62)
 hill(1.04,ramp('3e566e','7998a4'),96,28)
 hill(1.85,ramp('374d65','628390'),55,25)
 for(const [left,right,density] of [[0,566,82],[681,758,41],[835,944,60],[1720,2158,89]]){
  for(let pass=0;pass<2;pass++){
   let x=left
   while(x<right){
    const H=12+r()**2*(pass?.45:1)*density,W=7+r()*22,y=1128-H
    const pane=pass?ramp('233951','4d6878'):ramp('304761','617f90')
    rect(x,y,W,H,pane);rect(x+W*.81,y,W*.19,H,'#122b423e')
    rect(x+.12*W,y-5,W*.4,5,pane)
    for(let a=x+2;a<x+W-3;a+=5){
     for(let b=y+3;b<1124;b+=5)if(r()<.17)rect(a,b,1.6+r()*1.36,1.5,pick(['#95b9c7','#7996a8','#75939e','#b3b9ae','#ffe1a8']))
    }
    if(r()<.073){line(x+4,y-21,x+4,y,pane,1.35);rect(x+2.5,y-23,3,2.5,'#df9d86')}
    x+=W+r()*10-4
   }
  }
 }
 // Cranes at a container pier and the last light on a dry rock.
 for(let x of [998,1041,1116]){
  const k=x===1116?1:.66,c=ramp('2b4056','425e73')
  g.save();g.translate(x,1128);g.scale(k,k)
  line(-11,1,0,-39,c,5);line(15,1,0,-39,c,4)
  line(0,-73,0,-25,c,3);line(-27,-42,72,-42,c,3)
  line(-28,-42,0,-73,c,1.7);line(0,-73,61,-42,c,1.7)
  rect(-15,-46,12,10,c);line(42,-42,42,-26,c,1.4);g.restore()
 }
 rect(0,1126,2172,191,ramp('2e485f','4d7889'))
 for(let i=0;i<205;i++){
  const x=r()*2172
  if(x<1204||x>1658)rect(x,1123-r()*3,r()*6+1,1+r()*2,pick(['#8faaa9','#f1dbad','#c5d8ce','#728898']))
 }
 rect(1376,1115,3,12,'#324b5f');rect(1375,1111,5,4,'#d4ecd9')
 grain(2172,1304,15000,4)
 g.restore()
}
function saltSea22(g,w,h){
 const {rect,line,r,pick}=saltStudio22(g,559)
 g.save();rect(0,0,w,h,'#275267')
 for(let j=0;j<4400;j++){
  const x=r()*(w+140)-140,y=r()*h,size=r()**3*147+2
  const c=pick(['#0a30465c','#0d274157','#14334a5b','#35758755','#42707950','#537f9163'])
  line(x,y,x+size*.88,y+Math.sin(x)*3,c,1+r()**1.66*7)
  if(j%13===1)rect(x+size*.3,y-2,size*.51,1+r(),j%3?'#7fa6b161':'#b5d8d06b')
 }
 g.restore()
}
function saltFacade22(g,w,h,variant){
 const {rect,line,r,pick,grain,poly,arc}=saltStudio22(g,121*variant+1)
 const plaster=['#466572','#6b7477','#647678','#6d6967','#515e70','#48716d','#546574'][variant]
 rect(0,0,w,h,plaster)
 for(let i=0;i<1450;i++)rect(r()*w,r()*h,1+r()**2*34,1+r()**4*135,pick(['#091a3015','#17243010','#e6efdc0b','#f3e3bc0e']))
 const trim='#2c4150',dark='#122739',edge='#85948e'
 function frame(x,y,W,H){
  rect(x-3,y-3,W+6,H+6,edge);rect(x,y,W,H,dark)
  const lit=r()<.135
  const c=lit?pick(['#d7bd8b','#a8b9ab','#abcbc6','#daa471']):pick(['#203344','#2a475b','#3b5263','#102236'])
  rect(x+3,y+3,W-6,H-6,c);rect(x+3,y+3,W-6,7,'#182a415b')
  if(r()<.58){
   poly(lit?'#866e6177':'#7c929b40',x+2,y+3,x+W*.61,y+3,x+W*.40,y+H*.84,x+W*.27,y+H*.74,x+2,y+H*.92)
   for(let i=0;i<3;i++)rect(x+6+6*i,y+3,2,H*.73,'#34475742')
  }
  rect(x+W/2,y,3,H,dark);rect(x,y+H*.27,W,3,dark)
  if(lit){rect(x+W*.67,y+H-21,14,21,'#665b52');rect(x+W*.66,y+H-24,16,4,'#665b52')}
  rect(x-6,y+H,W+12,8,trim);rect(x-4,y+H,W+9,2,'#93a8a6')
  if(r()<.37){
   const x1=x+W-45,y1=y+H+8
   rect(x1-2,y1,51,37,'#27384b97');rect(x1,y1,46,29,'#9baca4')
   for(let d=0;d<6;d++)rect(x1+5,y1+5+d*3,13,1.5,trim)
   arc(x1+32,y1+14,11,trim);arc(x1+32,y1+14,4,'#779193')
   for(let d=0;d<3;d++)rect(x1+21,y1+8+d*6,23,1,'#94a296')
   line(x1+2,y1+19,x1-18,y1+19,trim,3);rect(x1-18,y1+19,3,23,trim)
  }
 }
 for(let j=0;j<4;j++){
  const y=42+j*172
  rect(0,y-29,w,9,'#11233779');rect(0,y-32,w,2,edge)
  const cols=variant===6?1:variant%3===0?2:3
  for(let n=0;n<cols;n++)frame(35+(n+.035)*(w-54)/cols,y+5,Math.min(111,(w-61)/cols*.782),87)
  if(variant===6){for(let k=0;k<9;k++)rect(233,y+k*9,99,4,trim)}
  if((variant+j)%3===1){
   const f=y+112
   rect(0,f,w,20,trim);rect(0,f,w,5,edge)
   for(let n=0;n<27;n++)rect(n*14,f-42,2,44,dark)
   rect(0,f-44,w,3,dark)
   for(let n=0;n<4;n++){
    let x=60+n*68
    rect(x,f-42,50,36+r()*34,pick(['#455a6e','#77575d','#a3a58b','#627c81']))
    rect(x+10,f-41,2,38,'#12192636')
   }
  }
 }
 rect(0,706,w,h-706,'#132635');rect(0,709,w,13,trim)
 for(let n=0;n<2;n++){
  const x=14+n*189
  rect(x,723,167,179,trim)
  for(let i=0;i<21;i++)rect(x,723+i*9,167,5,'#384f59')
 }
 for(let x of [8,18,w-24]){
  rect(x+3,0,11,h,'#14273a91');rect(x,0,7,h,'#536772');rect(x+1,0,1.7,h,edge)
  for(let n=0;n<6;n++)rect(x-2,n*157+43,11,5,trim)
 }
 const damp=g.createLinearGradient(0,0,0,h)
 damp.addColorStop(0,'#33557620');damp.addColorStop(.62,'#10274212');damp.addColorStop(1,'#06162ba3')
 rect(0,0,w,h,damp)
 grain(w,h,2800)
}
function saltRoad22(g,w,h){
 const {rect,r,line,grain,pick}=saltStudio22(g,5273)
 rect(0,0,w,h,'#182939')
 for(let i=0;i<12;i++)for(let j=-1;j<9;j++){
  const x=j*w/8+(i%2)*w/16,y=i*h/12
  rect(x+1,y+1,w/8-2,h/12-2,pick(['#364959','#374c57','#364a55','#324654','#364956','#344657']))
  rect(x+2,y+1,w/8-5,2,'#badee319');rect(x+1,y+1,2,h/12-3,'#a3bec316')
  if(r()<.18){
   for(let n=0;n<8;n++)rect(x+r()*120,y+r()*72,1+r()*32,1+r()*2,'#91bbc327')
  }
  if(r()<.11)line(x,y+17,x+29,y+2,'#273b49',1.2)
 }
 for(let j=0;j<270;j++){
  const x=r()*w,y=r()*h
  for(let i=0;i<21;i++)rect(x+r()*63,y+r()*38,1+r()**3*21,1+r()*4,pick(['#15283342','#43505d39','#637b8340']))
 }
 grain(w,h,19000,5)
}
function saltBills22(g,w,h){
 const {rect,r,line,poly,pick,grain,arc}=saltStudio22(g,334)
 rect(0,0,w,h,'#2b4957')
 for(let i=0;i<31;i++){
  const x=r()*(w+124)-115,y=r()*(h+130)-116
  g.save();g.translate(x,y);g.rotate(r()*.35-.17)
  const fg=pick(['#bac8bf','#c6b69b','#d2d7c3']),bg=pick(['#86534f','#324963','#3b696a','#304b52'])
  poly(fg,0,0,169,3,168,205,143,202,163,208,133,234,0,219)
  rect(11,13,149,130,bg)
  for(let j=0;j<5;j++)rect(17,j*9+158,r()*69+68,3,bg)
  const t=pick(['潮','VII','✳','26','?'])
  switch(i%6){
   case 0:{
    // A clearance notice with a perforated row of telephone slips.
    saltCutLine22(g,String(39+i),82,69,107,87,fg,bg,'press')
    for(let q=0;q<8;q++)line(15+20*q,192,15+20*q,234,bg,1.4)
    break
   }
   case 1:{
    poly(fg,29,104,141,105,120,124,47,123);rect(51,76,68,24,fg)
    for(let j=0;j<4;j++)rect(57+j*15,82,9,9,bg)
    arc(121,44,18,fg);rect(48,97,78,3,bg)
    break
   }
   case 2:{
    for(let j=1;j<6;j++)arc(85,77,j*11,fg,j*.2,4.9+j*.2,4)
    break
   }
   case 3:{
    poly(fg,20,43,62,73,111,37,148,81,99,112,58,87,23,110)
    arc(116,70,6,bg);line(72,74,89,95,bg,4)
    break
   }
   default:
    g.font='bold 108px ShoreSerif,"Noto Serif CJK TC",serif';g.fillStyle=fg;g.fillText(t,24,118)
  }
  for(let k=0;k<35;k++)line(r()*150,r()*211,r()*35+32,127,'#e0e5ce0e')
  if(i%2)poly('#c3bfaecc',128,208,166,172,169,204)
  if(i%4===1)rect(22,-6,63,21,'#ac9c85ba')
  g.restore()
 }
 // A hand-printed web cursor sits on a scrap with a separate moving caret.
 g.save();g.translate(170,548);g.rotate(-.093)
 poly('#d5ccac',0,4,158,0,157,101,131,108,129,106,122,118,0,112)
 rect(8,14,142,14,'#365361');for(let n=0;n<3;n++)arc(16+n*9,21,2.46,'#c4c59c')
 line(20,74,119,74,'#355651',2);line(20,88,91,88,'#355651',2)
 poly('#43667a',80,36,80,81,89,74,97,95,106,91,95,69,115,69)
 g.restore()
 grain(w,h,9000,12)
}
