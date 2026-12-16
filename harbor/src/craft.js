// Salt Pier No. 7. Orthographic parts, in workbench units. The crank pivot,
// feed distance and the mouth clip use the same frame as the pointer handler.
function craftScene(method,phase,city=false,number='T-03',verb=''){
 const {path:P,line:L,put:G,group:layer,ellipse:E,repeat:R,words:W,nap,chop,screw,shades,fill:F}=stock22
 const paper=method!=='roller'||['loose','verify'].includes(phase)||['show','stack'].includes(verb)
 const idle=phase==='idle',blank=phase==='blank',mirror=phase==='mirror',fit=verb==='right'&&idle
 const fitted=!fit&&!blank&&verb!=='wind'
 const ink='#0a1b26',linen='#dce8da',sea='#4f8a89',gold='#d2ae70',steel='#7595a0',light='#b9d2c8',shadow='#081923'
 const rect=(x,y,w,h,c,r=0,a=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" opacity="'+a+'"/>'
 const C=(x,y,r,c,a=1)=>E(x,y,r,r,c,a)
 let seed=713
 const rnd=x=>Math.floor((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296*x)
 const defs='<defs>'+
  shades('sky','0c182a 25405a 658891 8fa9a5','0','1')+
  shades('channel','527f87 24515e 163141 0e202e','0','1')+
  shades('wood','547276 2a454d 283c46 172434 091926','0','1')+
  shades('arm','584837 b69057 f0d6a2 c89c61 86633c','1','.2')+
  shades('base','1a3546 548381 365f62 173e48 102737','0','1')+
  shades('shell',city?'a9c4cc 799da9 557984 3f606a 29434d':'83b8ac 4e9290 387579 2a6067 1f4855','0','1')+
  shades('roll','93a49e d2d4bf f3efda f0e8cf d7d5be a3b4a9 697c78','0','1')+
  shades('metal','4f666f a2b4ae 68838a 374f5c 253e4e 0c2230','0','1')+
  shades('brass','6f593b c1a673 f4d397 cbab71 a77e49 5b4530','0','1')+
  shades('rim','819ea8 4d6f81 264759 1e3648','0','1')+
  shades('grip','642d29 a24430 c0593a d2724b 9c3e30 70322d 4d2a2b','1','.14')+
  '<pattern id="fiber22" patternUnits="userSpaceOnUse" width="193" height="149">'+nap(0,0,193,149,520,709,'#eef2dc',.17)+nap(0,0,193,149,370,883,'#020e19',.22)+'</pattern>'+
  '<clipPath id="feed22"><path d="M666 430H1062V663H666Z"/></clipPath></defs>'
 function horizon(){
  const windows=R(88,i=>{
   const x=-800+i*36,y=150+rnd(119),w=12+rnd(34)
   return rect(x,y,w,181,'#203a4d',0,.3+rnd(4)/10)+rect(x+4,y-7,w*.58,11,'#284256',0,.7)+
    R(rnd(7),j=>rect(x+3+rnd(w-5),y+8+rnd(85),2+rnd(5),2+rnd(3),j%5?light:'#ffde9d',0,.25+rnd(6)/10))
  })
  const gantry=G(64,306,P('M-40 0L2 -42L12 -161L17 -163L25 -46L56 0H45L10 -36L-30 0Z M-66 -91L130 -124L132 -117L-66 -77Z','#19394a')+
   L('M-58 -81L14 -162L126 -121M15 -157L19 -59M108 -118L108 -48L104 -42M13 -155L-26 -87','#19394a',3)+C(16,-164,3,'#ffe4a8'))
  const ferry=G(1501,308,P('M-144 -18L140 -18L121 0H-109ZM-106 -23L-90 -49H102L107 -21ZM-49 -53L-40 -72H50L55 -53Z','#123240')+
   L('M-72 -45V-94M-75 -84L-6 -52M-50 -77H55M-110 -49H114',ink,4)+R(14,i=>rect(-85+i*13,-43,8,13,i%4?'#dcc695':'#668f8e',1))+
   C(-71,-94,4,linen))
  return rect(-2400,-2150,6300,2450,'#0d1d2d')+rect(-2400,-490,6300,800,F('sky'))+
   P('M-1300 206L-488 60L-217 129L-121 82L107 135L324 241L1109 184L1365 119L1483 85L1568 118L1905 21L3020 210V369H-1300Z','#446175')+
   P('M-1100 129L-127 177L44 232L343 192L703 231L1345 241L1625 161L2807 119V363H-1100Z','#2d5060')+
   windows+gantry+G(117,84,gantry,0,.73)+G(1240,40,gantry,0,.88)+
   rect(-2300,305,6190,470,F('channel'))+R(115,i=>{
    const x=-360+rnd(2230),y=305+rnd(222)
    return L('M'+x+' '+y+'l'+(1+rnd(56))+' -1',i%3?light:ink,1+rnd(3),.12+rnd(17)/100)
   })+R(23,i=>{
    const x=rnd(2160)-231,c=i%4?light:'#ffd699'
    return C(x,296,2+rnd(2),c)+R(9,j=>rect(x+rnd(13)-7,310+j*j*1.7,2+rnd(7+j),1+rnd(3),c,0,.5-j*.043))
   })+ferry+
   L('M-470 -98Q28 162 506 -147L586 -1205M206 -1200L506 -147M900 -1200L1008 -186L1194 -1310M1008 -186Q1396 138 2077 5',ink,5,.85)+
   L('M-700 523L3120 542',ink,44)+L('M-700 500L3120 519','#82a2a3',4)+
   L('M-200 405L2500 424',ink,14)+L('M-200 397L2500 416',steel,3)+R(9,i=>rect(i*386-87,401,13,130,'#122937'))
 }
 function table(){
  return rect(-2510,548,6110,2250,ink)+rect(-2510,548,6110,628,F('wood'))+
   R(127,i=>{const x=rnd(2910)-640,y=551+rnd(517);return L('M'+x+' '+y+'q'+rnd(109)+' 1 '+(rnd(160)+22)+' -3',i%3?ink:'#83a0a3',1+rnd(3),.18)})+
   R(7,i=>G(0,551+52*i+10*i*i,L('M-1510 20L2780 -22',shadow,5+i*.7,.88)+L('M-1510 26L2780 -16','#a2bdb8',1+i*.38,.29)+
    R(4,j=>E(-216+j*600,17-j*6,4+i,2+i*.45,ink,.64))))+
   (paper?'':E(852,702,631,77,shadow,.39)+E(872,682,582,67,shadow,.72))
 }
 function gear(){
  const polar=(r,d)=>[Math.round(Math.sin(d*Math.PI/180)*r*10)/10,-Math.round(Math.cos(d*Math.PI/180)*r*10)/10].join(' ')
  const teeth=()=>Array.from({length:30},(_,i)=>[[153,-6],[154,-4],[170,-2.5],[170,2.5],[154,4]].map(([r,a])=>polar(r,i*12+a)).join('L')).join('L')
  const cut='M'+teeth()+'Z'+Array.from({length:6},(_,i)=>{
   const b=i*60
   return 'M'+polar(64,b+15)+'Q'+polar(107,b+8)+' '+polar(118,b+11)+'A118 118 0 0 1 '+polar(118,b+49)+'Q'+polar(107,b+52)+' '+polar(64,b+45)+'Q'+polar(53,b+29)+' '+polar(64,b+15)+'Z'
  }).join('')
  const disk=(x,y,color)=>G(x,y,P(cut,color,1,'fill-rule="evenodd"'))
  const round=(r,col,w=2)=>'<circle r="'+r+'" fill="none" stroke="'+col+'" stroke-width="'+w+'"/>'
  const crank='M-23 -14Q-7 -37 18 -20L46 22L40 159Q31 181 9 162L12 46L-17 20Q-28 4 -23 -14Z'
  return disk(6,14,'#091521')+disk(1,8,'#1b3343')+disk(0,-3,light)+disk(0,0,F('rim'))+
   round(143,ink,4)+round(139,steel,2)+round(125,'#a5b6ae')+round(48,shadow,4)+
   R(30,i=>G(0,0,L('M-5 -165L-3 -156',i%4?steel:gold,3)+L('M-2 -131L2 -131',steel,2),i*12))+
   R(6,i=>G(0,0,screw(0,-98,8,i*28),60*i))+
   C(0,3,44,ink)+C(0,0,41,F('brass'))+C(0,0,34,shadow)+
   G(6,13,P(crank,shadow,.84))+G(0,5,P(crank,'#5d4638'))+P(crank,F('arm'))+
   L('M-18 -16Q-6 -28 13 -20L44 24M15 47L13 144','#f4d8a3',3)+L('M24 49L22 115','#9d7547',4)+
   C(0,0,25,'#5e4a36')+C(0,-1,21,F('brass'))+P('M-13 -7L-1 -15L12 -8L13 6L2 14L-13 8Z','#4d423a')+
   screw(0,0,11,-41)+G(26,156,C(3,7,31,shadow)+C(0,0,30,F('brass'))+C(0,0,24,ink)+
     P('M-19 1Q-15 14 -26 31Q-46 75 -16 91Q12 104 31 80Q40 57 24 27L19 0Z',F('grip'))+
     E(0,66,34,31,'#ab4a37')+E(0,65,30,28,F('grip'))+E(0,66,14,13,'#692f2c')+screw(0,64,10,28)+
     L('M-11 17L-16 33M-25 59Q-19 42 0 41M-21 78L-14 83','#e49b6b',3,.85)+
     L('M19 29L26 43M-17 22L18 21','#632f29',3,.76))
 }
 function cylinder(){
  return rect(-198,-8,396,16,F('metal'),5)+rect(-157,-34,316,68,ink,11)+rect(-154,-32,308,63,F('brass'),9)+
   R(6,i=>G(-145+49*i,0,rect(0,-38,44,76,ink,6)+rect(1,-37,41,72,F('metal'),6)+
    rect(3,-22,37,42,'#153035',5)+G(21,13,W(('00'+number.replace(/[^0-9]/g,'')).slice(-3).padStart(6,'0')[i],0,0,37,'#eed9ae','WharfMono'),0,mirror?1:-1,1)+rect(4,-32,35,4,gold,1)))+
   R(2,i=>G(i?155:-172,0,rect(0,-31,17,62,F('brass'),3)+L('M7 -29V29',ink,2)))+
   P('M-16 -44L16 -44L0 -59Z',gold)
 }
 function closed(){
  return G(130,673,rect(-8,21,253,153,ink,8,.76)+rect(-4,11,247,152,'#142735',8)+rect(3,8,235,146,'#c7bfa3',6)+
   L('M9 149H235M9 144H229','#817f74',2)+P('M177 125L241 126L241 142L301 179L175 170Z','#416ba1')+
   rect(-4,-6,247,147,'#6a91a3',8)+rect(-5,-4,247,146,'#244557',7)+
   rect(0,-5,27,147,'#172e40',6)+L('M33 -4V138','#608492',3)+L('M42 9L224 9M42 128H155M174 128H224',steel,2,.72)+
   G(59,24,chop('#9eb8b6'),0,.78,.65)+W('07',174,109,54,linen,'Pier')+
   L('M191 -7L187 144','#101e2d',10)+L('M190 -7L186 144','#79a39f',3)+
   R(8,i=>rect(238,12+14*i,7,10,steel,1))+
   G(-44,116,rect(0,0,203,14,ink,2)+rect(0,-3,198,12,'#b89060',1)+P('M198 -3L225 2L198 9Z','#dec696')+P('M216 0L226 2L216 5Z',ink)+rect(21,-4,11,14,'#243338'),-13),-13,1,.96)
 }
 function badge(){
  const fish='M-75 0Q-41 -54 24 -22L50 -7L75 -23L70 -1L77 25L49 11Q-25 62 -75 0Z'
  return G(475,544,rect(-104,-57,214,121,ink,12)+rect(-105,-60,213,116,'#987953',12)+
   rect(-104,-60,210,110,'#c8b98a',12)+P(fish,'#285464')+P('M-68 4Q-16 8 41 10Q-18 49 -68 4Z','#9caf9d')+
   L('M-29 -21Q-15 -7 -31 18M1 -22Q17 -3 6 16M27 -14Q33 -1 26 10','#d2bf89',5)+
   C(-45,-7,7,'#dfd8b3')+C(-46,-7,3,ink)+P('M-16 -28L7 -42L12 -25Z M-18 26L-1 40L5 22Z','#315d64')+
   L('M-54 26L-39 32M32 22L35 22M40 18L41 18',ink,2)+screw(-89,0,6,45)+screw(90,0,6,-28),-6)
 }
 function machine(){
  const shell='M314 648L298 470Q293 354 398 327L456 308L489 197Q507 128 568 128L1165 128Q1250 128 1264 222L1289 308L1348 383L1358 620Q1358 665 1310 666L348 667Q316 666 314 648Z'
  const skirt='M283 635L270 442Q268 369 353 347L495 326L618 326L595 635Z'
  return G(0,5,rect(338,620,155,72,shadow,17)+rect(1165,620,152,72,shadow,17)+
    rect(332,628,165,43,F('metal'),13)+rect(1158,628,161,41,F('metal'),10))+
   // Rear casting, foot, a pair of separate cable clips.
   G(-16,14,P(shell,shadow))+P(shell,F('base'))+G(0,-8,P(shell,F('shell')))+
   P('M303 556L452 416L498 208Q511 146 563 145L650 144L609 648H322Z','#2e6067')+
   rect(296,622,1063,47,'#142f3b',14)+rect(299,618,1057,36,F('base'),11)+
   L('M327 622L1334 621',sea,3)+P(skirt,F('shell'))+P('M270 440L280 612L319 633L313 425Q323 372 392 356Q276 358 270 440Z',ink,.37)+
   L('M282 410Q291 363 369 350L474 336',light,4)+
   G(398,253,rect(-17,13,53,64,ink,7)+rect(-15,6,45,65,F('arm'),5)+rect(-21,-3,57,15,F('metal'),5)+E(7,-2,26,6,'#a6bdae')+
    L('M-2 5V35',linen,3,.6)+rect(-31,42,74,38,F('rim'),7))+
   L('M435 310Q384 299 366 354Q343 421 371 466L364 632',shadow,14)+
   L('M438 306Q384 295 365 353Q342 418 372 466L364 632','#958166',4)+
   L('M457 308Q410 301 390 356L386 424',ink,10)+
   R(2,i=>G(319,403+i*159,rect(5,6,83,19,ink,4)+rect(0,0,84,21,F('brass'),3)+screw(10,10,7,13)+screw(72,10,6,-40)))+
   rect(574,158,598,181,ink,43)+rect(594,178,561,139,'#142737',32)+
   rect(517,212,678,55,F('metal'),13)+rect(576,186,60,111,F('brass'),9)+rect(1071,182,58,118,F('metal'),11)+
   R(2,i=>G(i?1061:611,160,rect(0,0,29,161,ink,10)+rect(2,1,23,158,F('metal'),8)+L('M19 15V135',shadow,4)))+
   // Wound roll, core, the free end and pressure bar.
   rect(636,150,427,178,ink,31)+rect(643,146,416,178,F('roll'),25)+
   E(1047,234,13,86,'#8e9d91')+E(1048,233,10,83,'#c4bc9f')+E(1048,237,5,28,shadow)+
   rect(701,222,311,130,F('roll'),6)+P('M702 217L1012 217L1012 311L703 311Z','#efead5',.47)+
   L('M680 176L1008 174M663 201L661 269M712 280L708 239M816 189H876M1031 204Q1036 214 1034 228',linen,2.6,.59)+
   nap(663,166,358,143,372,414,'#425965',.12)+
   P('M509 152L556 113L1176 113Q1228 111 1247 150L1110 156L1081 136L605 138L572 164Z','#6b9e9b')+
   L('M523 140L559 116H1168L1194 119M614 137L1066 135',light,3,.85)+
   R(2,i=>G(i?1164:570,104,rect(0,0,43,20,F('arm'),4)+E(21,1,22,6,gold)+L('M10 2L27 -2',ink,3)))+
   P('M580 313H1190L1185 625H560L560 347Z',F('shell'))+
   L('M560 616L560 360Q561 312 602 314L1121 314',light,4,.79)+
   L('M552 608L552 358Q552 315 588 309M604 611L1129 611',ink,4,.72)+
   rect(639,326,447,58,shadow,19)+rect(648,335,429,38,F('metal'),14)+
   (fitted?G(863,351,layer(cylinder(),'class="cs-strike"'),0,.98,.84):rect(651,349,418,6,ink,3))+
   // The mouth. Only paper past the shearing edge can be seen.
   rect(649,398,430,104,'#214853',15)+rect(646,392,431,91,F('metal'),13)+rect(663,403,398,65,'#0b1821',9)+
   rect(677,416,370,32,'#030f16',6)+rect(682,454,357,13,F('brass'),4)+
   G(597,476,chop('#aad0b9'),0,.74)+W(city?'01':'07',617,562,41,'#b4d0c3','Pier')+
   rect(707,544,293,36,'#112f3b',4)+R(14,i=>rect(714+i*20,546,6,34,'#34636a',2))+
   layer(G(710,429,layer(rect(5,11,307,214,ink,6,.42)+paperTicket22({method,city,number,blank:blank||idle,mirror}),'class="cs-'+(idle?'feedStart':'feed')+'"')),'clip-path="url(#feed22)"')+
   L('M704 424H1022',steel,5)+R(31,i=>P('M'+(707+i*10)+' 425l5 9 5 -9Z','#92a6a0'))+
   R(5,i=>screw([591,590,1100,445,665][i],[370,588,572,380,349][i],i===4?9:13,[-24,29,44,-23,57][i]))+
   (city?G(441,523,rect(-44,-83,142,165,ink,17)+rect(-33,-72,120,144,'#20434d',11)+W('12',28,-3,70,'#c1e7c6','Pier')+L('M-12 23H68M-12 38H32',sea,6)+C(70,52,5,light)):badge())+
   G(1214,434,C(2,12,173,ink,.6)+C(0,0,149,F('brass'))+C(0,0,142,shadow)+C(0,0,117,'#274853')+
    R(16,i=>G(0,0,L('M0 -125V-83',ink,6),22.5*i))+layer(gear(),'class="cs-'+(idle?'still':'turn')+'"'))+
   R(5,i=>G([444,552,606,993,358][i],[662,176,614,314,357][i],L('M0 0L9 0M14 -1L28 -1M6 3H11',gold,2,.72),[0,0,0,0,-14][i]))+
   (verb==='wind'?L('M1328 605Q1473 534 1403 339M1397 368L1402 334L1434 348',linen,6,.94,'class="cs-hint"'):'')
 }
 const landscape=paper?G(0,-930,horizon()+G(0,-293,table(),0,1,1.54)):horizon()+table()
 const tools=paper?paperDesk22({method,phase,city,number,verb}):machine()+layer(closed(),'class="folio22"')+
  (fit?layer(G(845,571,rect(-240,-62,480,135,ink,54,.45)+cylinder(),-7,1.43),'class="cs-fit"'):'')
 return '<div class="benchLight '+(paper?'book':'press')+'"><svg xmlns="http://www.w3.org/2000/svg" class="craftScene" viewBox="0 0 1536 1024" role="img" aria-label="'+(paper?'Counter book':'Hand press')+'">'+defs+landscape+tools+
  rect(-2100,-780,5600,3000,'url(#fiber22)',0,.65)+'</svg></div>'
}
