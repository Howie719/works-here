// Salt Pier stationery. All cuts and plates use local coordinates. There is
// no painted table in this file: the book sits on the machine's actual desk.
const stock22=(()=>{
 const path=(d,c,a=1,extra='')=>'<path d="'+d+'" fill="'+c+'" opacity="'+a+'" '+extra+'/>'
 const line=(d,c,w=1,a=1,extra='')=>path(d,'none',a,'stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" '+extra)
 const group=(s,attr='')=>'<g '+attr+'>'+s+'</g>'
 const put=(x,y,s,ang=0,xs=1,ys=xs)=>group(s,'transform="translate('+x+' '+y+') rotate('+ang+') scale('+xs+' '+ys+')"')
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const ellipse=(x,y,rx,ry,c,a=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" opacity="'+a+'"/>'
 const words=(s,x,y,h,c,font='WharfMono',space=1,anchor='middle')=>'<text x="'+x+'" y="'+y+'" font-family="'+font+',monospace" font-weight="600" font-size="'+h+'" text-anchor="'+anchor+'" letter-spacing="'+space+'" fill="'+c+'">'+s+'</text>'
 const shades=(id,palette,x='1',y='0')=>'<linearGradient id="reg-'+id+'" x2="'+x+'" y2="'+y+'">'+palette.split(' ').map((col,i,v)=>'<stop offset="'+(i/(v.length-1)).toFixed(3)+'" stop-color="#'+col+'"/>').join('')+'</linearGradient>'
 const fill=id=>'url(#reg-'+id+')'
 const night='#101f2b',lead='#254154',teal='#266c73',dim='#647e7b',frost='#e1e9dc'
 // Bundled strokes, so the grain is static through every movement of a leaf.
 function nap(x,y,w,h,count,seed=2017,tint=lead,a=.15){
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  let d=''
  for(let i=0;i<count;i++){
   d+='M'+Math.round(x+rand()*w)+' '+Math.round(y+rand()*h)+'l'+(1+Math.floor(rand()*rand()*6))+' '+Math.round(rand()*2-1)
  }
  return line(d,tint,.92,a)
 }
 // The chipped stem and the tide cuts belong to the market, not the typeface.
 const chopPath='M2 37V9L12 6L25 21L37 4L49 7V23L44 27L49 28V37H38V21L25 35L13 21V37Z M1 41Q9 36 18 41T34 41Q42 37 50 40L49 46Q42 43 34 47T18 47Q10 43 2 48Z'
 const marketM='M0 69V1H9L20 27L31 1H41V39L34 43L41 44V69H31V27L20 50L10 27V69Z'
 function chop(c){
  return path(chopPath,c)
 }
 function screw(x,y,r,angle=0){
  return put(x,y,ellipse(1,2,11,11,night,.7)+ellipse(0,-1,9,9,'#718990')+
   path('M-9 -2A9 9 0 0 1 9 -2Q5 -5 2 -4L-2 -6L-5 -4Z','#abc0bd')+
   put(0,-.4,line('M-7 1L7 0',night,3.4)+line('M-6 3H6',frost,1.2,.48),angle),0,r/10)
 }
 // Single-stroke numerals are cut two ways. The counter pencil traces the
 // curved forms and the roll has square ends. The carbon copies a second
 // fainter image, slightly displaced towards the open edge.
 const pencil={
  '0':'M28 6C9 2 -5 62 12 66C32 74 49 5 29 4L23 8',
  '1':'M5 25L26 4L14 65M9 65L29 63',
  '2':'M7 21C12 -3 41 -3 36 18Q33 33 3 64Q17 60 36 63',
  '3':'M8 9L37 4L16 30C53 20 31 86 1 58',
  '4':'M28 3L3 42L40 40M29 19L22 66',
  '5':'M39 4L14 7L7 31C44 5 42 73 6 64L1 59',
  '6':'M35 5Q14 13 7 41C-5 82 36 68 34 44Q31 27 6 43',
  '7':'M5 10L40 5Q18 31 10 65M8 36L30 33',
  '8':'M22 31C5 27 5 7 26 4C49 3 29 28 20 32C-10 53 4 73 24 64C42 57 27 36 18 31',
  '9':'M36 12C36 -6 2 8 7 31Q12 44 36 17L19 66',
  M:'M0 66L14 3L20 46L42 4L34 65L39 62',
  F:'M22 5L9 65M11 9L44 5M5 35L32 31',T:'M5 7L44 4M26 6L13 66',
  D:'M16 7L4 64C37 62 52 5 19 5L8 6','-':'M7 36L31 32'
 }
 const type={
  '0':'M12 5H28L36 13V56L28 64H12L4 56V13Z',
  '1':'M6 18L22 5V64M8 64H36',
  '2':'M4 18V12L11 5H29L36 12V25L4 53V64H36',
  '3':'M5 6H36L18 32H30L36 38V56L28 64H11L4 57',
  '4':'M28 65V5L3 45H39',
  '5':'M35 5H6V30H28L36 38V56L28 64H12L4 56',
  '6':'M33 5H17L4 20V56L12 64H28L36 56V39L28 31H5',
  '7':'M4 10V5H36V10L12 65',
  '8':'M12 5H28L35 12V27L27 34H12L4 26V13ZM11 34L4 41V56L12 64H28L36 56V42L28 35',
  '9':'M35 37H11L4 30V13L12 5H28L36 13V48L23 64H7',
  T:'M2 6H38M20 7V64',F:'M5 65V6H36M5 32H29',
  D:'M5 5H22L36 18V52L23 64H5Z','-':'M8 35H31'
 }
 function serial(id,method,c){
  const hand=method==='pen'||method==='relief'
  const scale=id.length>4?.965:1.03,step=55
  const paint=Array.from(id).map((v,i)=>{
   const glyph=(hand?pencil:type)[v]
   const art=!hand&&v==='M'?path(marketM,c)
    :glyph?line(glyph,c,hand?5.6:9.3,1,hand?'':'style="stroke-linecap:square;stroke-linejoin:miter"'):''
   return put((i-(id.length-1)/2)*step-20,hand?[0,3,-2,3,0][i%5]:0,art,hand?[-2,2,3,-1,-3][i%5]:0)
  }).join('')
  return put(153,72,paint,hand?-2:0,scale,1.12)
 }
 return {type,pencil,marketM,chopPath,path,line,group,put,repeat,ellipse,words,shades,fill,night,lead,teal,dim,frost,nap,chop,screw,serial}
})()

// 306 by 216, including the deckled edges. Same physical ticket for the
// printer mouth, the register, and the view after a passenger hands it back.
function paperTicket22({method='roller',city=false,number='T-03',stub=false,blank=false,mirror=false}={}){
 const {path,line,put,repeat,group,ellipse,words,lead,teal,dim,frost,nap,chop,serial}=stock22
 const id=String(number).replace(/[^0-9MTDF-]/g,'').slice(0,6)
 const sample=id.startsWith('T'),ferry=id.startsWith('F'),market=id.startsWith('M'),carbon=method==='carbon',hand=method==='pen'||method==='relief'
 const ink=carbon?'#264b8a':hand?'#234360':'#163c43'
 const color=ferry?'#276293':sample?'#426d74':market?teal:'#38587a'
 const edge='M3 3L40 3L41 5L43 3L125 2L194 3L263 2L303 3L304 91C286 98 287 116 304 121L304 211L282 212L279 210L274 214L211 212L183 215L175 211L169 213L158 211L152 214L109 212L106 210L105 213L99 211L82 214L28 212L26 210L22 212L3 212L2 121C18 117 20 100 2 92Z'
 const field=path(edge,stub?'#cbd5c9':carbon?'#dae1d8':market?'#efe1bd':'#e7e6d5')+
   path('M4 3L252 2L12 34Z','#ffffff',.18)+path('M4 207L204 207L302 202V211L196 212L182 214L173 210L155 212L40 210L7 212Z','#927f5d',.18)+
   line('M4 6H301',frost,2,.8)
 if(blank)return field+nap(10,9,282,198,106,1424,lead,.11)
 const heading=stub?'STUB':sample?'TEST':ferry?'FERRY':market?'MARKET':'CITY'
 const small=ferry?(id.endsWith('7')?'08 A':'08 B'):market?'04':sample?'07':'01'
 const digits=serial(id,method,ink)
 const emblem=ferry?path('M1 25H50L39 37H12ZM10 11H41V21H10ZM22 1H29V11H22ZM4 41Q13 36 22 41T40 41L48 40V46Q42 44 38 47T20 47Q14 43 4 48Z',color):chop(color)
 const header=put(22,12,emblem,0,.72)+words(heading,73,40,21,color,'WharfMono',1.8,'start')+words(small,277,41,27,color,'WharfMono',1.6,'end')
 const register=market?words('23:30',22,191,21,color,'WharfMono',1,'start'):
  repeat(11,i=>path('M'+(22+7*i)+' 173l4 -1v'+(12+i%3*3)+'l-4 1Z',color,.8))
 const fish=group(path('M-66 0Q-42 -51 32 -14L72 -35L57 0L72 35L32 16Q-32 56 -66 0Z',color)+
  ellipse(-37,-5,5,5,frost)+line('M-18 -22Q-5 -4 -18 22M36 -10V11',frost,3),'opacity=".075"')
 const imprint=header+line('M21 54L282 53',color,1.6,.65)+
   put(142,111,fish,-15,1.47)+
   (carbon?put(-2.5,2,group(digits,'opacity=".25"')):'')+digits+
   register+line('M117 189H278',dim,1.35,.72)+
   (method==='roller'?repeat(19,i=>path('M'+(127+8*i)+' 172h'+(1+i%4)+'v16h-2Z',color)):'')
 const old=city&&market&&!stub
 const wear=old?path('M139 2L156 2L155 211L150 211L150 130L142 74Z',lead,.085)+
    line('M154 3L152 210','#fffde3',2,.64)+path('M4 184L32 212L4 212Z','#b09f80',.18)+
    line('M26 8L5 47M234 208L262 206L297 175',lead,1,.22):''
 return field+(mirror?put(306,0,imprint,0,-1,1):imprint)+wear+nap(11,10,281,194,160,stub?112:79,ink,.15)
}

// The left-hand counterfoil stays put. Only the loose leaf, blue tissue or
// pencil stroke moves. The same notch fits the municipal and the old copy.
function paperDesk22({method='pen',phase='idle',city=false,number='T-03',verb=''}={}){
 const {path,line,put,group,repeat,ellipse,words,shades,fill,night,lead,teal,dim,frost,nap,chop,screw}=stock22
 const pen=method==='pen'||method==='relief',carbon=method==='carbon'
 const blank=phase==='blank',idle=phase==='idle',loose=phase==='loose'
 const align=verb==='show',check=phase==='verify',twins=verb==='stack'
 const drawn=!(idle||blank)||align
 const ticket=opts=>paperTicket22({method,city,number,...opts})
 const tag=(name,art)=>group(art,'class="cs-'+name+'"')
 const cover=city?'#2a5066':'#206263'
 const defs='<defs>'+shades('muslin','b6c2b7 e2e4d4 d7d6bd b6bcae 879d9f')+
   shades('page','8c9e9f c9c9b6 d9dbcd d7ded1 b9c7bf')+
   shades('leaf','233d6b 375d89 284679 20395e','.13','1')+
   shades('bronze','694f37 9e7749 d2ad6e b18c55 7b623c')+
   shades('steel','425c67 97b1b4 68858a 395863')+
   shades('handle','582f2f 9b5141 b3684c 803c35 492b31')+
   '<pattern id="reg-cloth" width="5" height="5" patternUnits="userSpaceOnUse">'+
    line('M1 0V5M0 2H5',frost,1,.079)+'</pattern></defs>'
 const book='M264 253Q265 241 278 239L707 201Q739 197 769 212Q790 201 837 199L1245 196Q1266 197 1268 211L1322 760Q1323 780 1309 782L821 819Q793 824 754 805Q724 824 693 822L230 808Q209 806 211 789Z'
 const under=put(7,37,path(book,night,.35))+put(1,20,path(book,'#0c1c29',.8))+
  put(0,11,path(book,'#143742'))+path(book,cover)+path(book,fill('cloth'))+line('M234 778L279 262L715 220M837 216L1249 211L1300 759L798 801','#9fc7b3',2,.39,'stroke-dasharray="7 6"')+
  path('M261 264L264 242L309 236L288 248L271 279Z M227 740L259 781L305 810L226 807L213 795Z M1261 199L1269 215L1273 262L1214 197Z M1264 783L1317 704L1322 769L1311 782Z',fill('bronze'))+
  screw(274,251,5,3)+screw(227,792,6,53)+screw(1303,765,6,-13)+screw(1255,210,5,-45)+
  path('M708 222L741 208L798 222L810 815L779 808L737 814L692 821Z','#112937')+
  path('M757 684L808 707L819 829L826 903L802 884L783 909L771 793Z','#964a43')+
  line('M789 776L804 866','#d5ac77',2,.54,'stroke-dasharray="4 3"')
 const topLeft='M299 250Q495 196 707 215Q758 218 765 241L757 774Q697 730 556 733Q388 735 253 768Z'
 const topRight='M765 241Q844 183 1068 203L1241 221L1290 739Q1093 712 952 721Q812 727 757 774Z'
 let pages=''
 for(let i=7;i>=1;i--){
  pages+=put(-i*1.6,4*i,path(topLeft,['#86948b','#b3b8a6','#9ba697','#c4c6b2'][i%4]))+
    put(i*1.2,4*i,path(topRight,['#9da997','#c3c9b1','#949b90','#848e87'][i%4]))
 }
 pages+=path(topLeft,fill('muslin'))+path(topRight,fill('page'))+
  path('M654 213Q754 207 765 240L757 774Q715 742 639 741Q703 663 683 358Z',lead,.075)+
  path('M299 250Q457 208 639 213Q420 223 308 283L266 663L300 353L287 384Z',frost,.42)+
  path('M784 228L806 219L787 293L773 628L775 752L758 773L749 753L764 236Z','#4a5960',.23)+
  path('M1184 715L1284 675L1290 738Z','#63787c',.25)+
  path('M1220 702L1283 675L1238 727Z','#e6e9d7')+line('M1239 727L1282 675','#f5f1db',2)+
  nap(310,252,903,449,810,136,lead,.108)
 // Old and new bindings have a slightly different pattern of holes.
 for(let i=0;i<6;i++){
  const x=764-i*1.46,y=269+89*i
  pages+=ellipse(x,y,4,7,'#5a645e')+ellipse(x-2,y-1,3,4,night)+
   line('M'+(x-2)+' '+y+'q5 20 0 41',i%2?dim:frost,3)
 }
 const ruled=repeat(7,i=>line('M320 '+(282+i*63)+'q194 -38 406 -18 M812 '+(259+i*63)+'q215 -23 387 -2','#608182',1.4,.46))
 const island=path('M383 316Q420 299 450 301L438 309L530 306Q529 313 521 313L553 311L550 319L408 324Z','#405764',.11)
 const printed=ruled+island+put(390,320,words(city?'PIER':'07',0,0,39,'#46666a','Pier',2),-6)+
  put(552,296,chop('#3d6a67'),-8,.81)+
  put(666,308,words('04',0,0,24,dim),-3)+
  line('M339 262L306 685M1173 249L1212 688','#8d644f',2,.43)+
  line('M836 282q35 -34 36 0t-20 11l13 -29m22 0l-11 31m24 -11q11 -22 18 -9l-10 17q14 -2 16 -11m7 -7l24 5m10 -7l-6 13m33 -12q-28 22 -9 21l21 -20m9 -2l-11 16M825 299q77 -9 135 -8m-112 14l78 -10',lead,2.4,.66)+
  put(1154,301,words('– 08 –',0,0,17,dim),5)+
  repeat(4,i=>line('M'+(345+i*11)+' 667l-10 23',lead,3,.67))+
  line('M325 683L379 669M1078 672q31 -9 80 -5M1084 679l35 -2',lead,3,.68)+
  put(706,701,words('17',0,0,21,dim,'Voice'),-5)+put(814,706,words('18',0,0,21,dim,'Voice'),2)
 const clamp=put(437,206,
  path('M-18 37L-17 71Q-13 80 -1 80H131L135 29Z',night,.19)+
  path('M-26 20H125V69L114 74H-18L-26 67Z','#514435')+
  path('M-26 12H121V60L115 67H-21L-26 62Z',fill('bronze'))+
  path('M-24 13H117L113 33L-23 35Z','#bea372')+
  line('M-23 56H116M-25 15H120','#f2d39a',2.1,.75)+
  line('M-22 54H115','#5f4935',2,.85)+
  line('M-17 31Q46 -84 114 31',night,9)+line('M-17 29Q46 -86 114 29','#849592',5)+
  screw(-13,29,7,14)+screw(110,29,7,34)+
  repeat(7,i=>path('M'+(27+i*6)+' 20h3v19h-3Z','#473d31',.56)),-5)
 const carbonLeaf='M0 0L355 1L368 5L369 63L367 122L368 227L366 251L329 257L245 264L118 257L76 258L5 253Q-4 121 0 0Z'
 function blue(used){
  const rubbing=used?put(340,24,group(ticket({stub:true}),'opacity=".14"'),0,-1,1):''
  return put(5,10,path(carbonLeaf,night,.34))+path(carbonLeaf,fill('leaf'))+rubbing+
   path('M2 4L363 5L352 18L39 19L2 47Z','#697f9e',.29)+
   path('M6 248L68 205L180 252L203 260L50 254Z M289 5L366 4L344 36L335 65L302 90Z',night,.22)+
   path('M366 250L367 204L306 256L327 257Z','#769ab8')+
   path('M366 204L340 248L305 257Z','#adc3ce')+
   line('M6 10L349 6L362 9L362 34M363 192L305 246M21 231L31 246L62 247','#a2c9d2',2,.59)+
   repeat(27,i=>line('M'+(10+13*i)+' 191l'+(13+i%4)+' -'+(6+i%7*3),'#b6d7e9',1,.22))+
   nap(7,15,347,220,340,34,'#c1dbe6',.2)
 }
 function sheet(stub,unprinted=false){
  return path('M6 8H309L310 218Q210 221 158 220L6 219Z',night,.19)+
   path('M3 5H305V213L8 216Z','#a99e85')+ticket({stub,blank:unprinted})
 }
 // Full-size working edges remain in the old pointer coordinate system.
 const tab=put(872,305,blue(false),5.3,1.145)
 const left=put(364,353,sheet(true,carbon&&!drawn),-2,1.34)
 const fork=repeat(26,i=>ellipse(770+.34*i,349+10.15*i,1.35,2.8,dim))
 const joined=put(770,339,sheet(false),-2,1.34)
 const turned=put(884,294,sheet(false),8,1.33)
 const rub=tag('grip',put(809,319,blue(false),2.2,1.13))
 let papers=(!carbon&&!align&&!check&&!twins?tab:'')+left
 if(align||check||twins){
  papers+=align?tag('mobile',put(913,273,sheet(false),9,1.25)):tag('pair',put(790,338,sheet(false),-2,1.34))
 }else if(carbon){
  papers+=joined+(idle?rub:tag('peel',put(1230,244,blue(true),10,.82)))
 }else{
  papers+=idle?fork+tag('grip',joined):blank?tag('tear',turned):tag('marked',turned)
 }
 const slash='M527 607Q583 582 713 552L651 573L724 560'
 if(drawn&&pen)papers+=tag('mark',line(slash,'#1d4361',6,.97))
 if(twins&&pen)papers+=tag('mark',line('M950 595Q1053 565 1165 536L1083 559','#1d4361',6))
 // A broken ink seal bridges the two edges. Its interrupted impression
 // leaves the type and the gutter visible, including on the old folded slip.
 if(check){
  const seal=path('M-31 -1L-22 -9L-8 5L20 -20L26 -17L-8 18Z',teal)+
    line('M-43 6C-53 -46 15 -57 36 -24M40 -17C64 35 -23 68 -42 14',teal,5.5)+
    line('M-26 -21Q-14 -38 10 -34M-19 27Q-5 38 13 31T34 9',teal,2.6)+
    repeat(15,i=>put(0,0,path('M-2 -45H2L1 -37L-2 -39Z',teal),i*24))+
    path('M-44 -23L-33 -13L-40 -16ZM-4 45L15 37L11 42ZM20 -17L25 -17L14 -11Z',frost,.78)+
    nap(-41,-44,83,88,215,357,frost,.51)
  papers+=put(775,575,group(seal,'opacity=".93"'),-12,1.16)
 }
 const clip=put(332,357,path('M5 7L37 5L56 288L29 293L13 290L0 282Z',night,.38)+
  path('M0 0H34L49 278L34 285L17 282L10 270Z',fill('steel'))+
  line('M3 3L14 270','#e1e4d2',2)+screw(17,22,9,2)+screw(30,265,8,77)+
  repeat(15,i=>path('M'+(29+.78*i)+' '+(31+i*14)+'l9 5l-8 5Z','#47646e')),5)
 // A pencil of the same ochre as the one on the three-dimensional counter.
 function pencil(){
  return path('M3 9L54 -9H386L416 0V19L382 25L67 26Z',night,.22)+
   path('M0 0L57 -17H396V17H57Z','#b68c54')+
   path('M0 0L56 -17L61 -8L53 -3L62 4L58 17Z','#ecd5a8')+
   path('M0 0L55 4L58 17Z','#b49674')+
   path('M0 0L19 -5L25 0L19 5Z','#1b333f')+
   path('M62 -15H354V-7L59 -7Z','#f0b660')+
   path('M60 -7H351V6L58 6L54 0Z','#c48e44')+
   path('M60 6H351V17L58 17Z','#8c5832')+
   path('M352 -17H396Q409 -17 409 -5V7Q409 17 398 17H352Z','#b3685c')+
   path('M344 -18H381V18H344Z',fill('steel'))+
   repeat(3,i=>line('M'+(352+8*i)+' -16V16',night,2,.55))+
   repeat(3,i=>line('M'+(70+7*i)+' -14V15','#315257',4))+
   line('M131 -11L234 -12L219 -10M313 -10L340 -10','#f4deb0',1.5)+
   words('HB',304,4,15,lead,'WharfMono',2)+nap(109,-10,223,24,90,307,night,.27)
 }
 const tool=blank?put(528,604,pencil(),152,.98):put(481,689,pencil(),3,.99)
 const base=under+pages+printed+clamp
 const stamp=put(238,413,
   ellipse(26,26,108,58,night,.36)+ellipse(12,22,86,48,night,.48)+
   path('M-82 -37H82V56L71 61H-73L-82 56Z',night)+
   path('M-82 -40L78 -40L82 -34V40L75 46H-74L-82 39Z','#784c36')+
   path('M-82 -43L-78 -48H72L81 -41V29L77 34H-76L-82 30Z','#b58257')+
   path('M-68 31H63V43H-68Z','#dbc182')+screw(-59,36,4,3)+screw(54,36,4,31)+
   ellipse(0,-5,46,32,'#584232')+ellipse(0,-10,43,29,fill('bronze'))+
   path('M-36 -108Q-15 -58 -26 -23Q-18 -1 16 -12L27 -24Q17 -60 36 -106Z',fill('handle'))+
   ellipse(0,-114,55,46,fill('handle'))+ellipse(0,-126,51,38,'#9c5642')+
   ellipse(0,-130,39,28,'#ba8761')+ellipse(0,-130,36,25,'#733635')+
   put(-19,-149,chop('#e9c594'),0,.75)+
   nap(-68,-34,45,54,28,113,lead,.23),-16)
 const bookView=base+papers+clip+(!carbon||!idle?tool:put(459,688,pencil(),2.8,.99))+stamp
 if(!loose)return defs+bookView
 // A lifted receipt fills the light. Its visible number is the same as the
 // one in the register, whose old edges still show below the receipt.
 return defs+group(base+left+clip+tool+stamp,'style="filter:brightness(.57) saturate(.72)"')+
  tag('hold',put(451,260,path('M5 7L319 7L313 223L9 227Z',night,.38)+ticket({}),-4,2.11))
}

// Locker 04. The door and the hook share a centre line so phone crops keep
// the cast number, eye of the latch and both hanging tags in view.
function doorPlate22(){
 const {path,line,put,repeat,ellipse,shades,fill,night,lead,teal,dim,frost,nap,chop,screw}=stock22
 const defs='<defs>'+shades('cabinet','122333 263e4c 506370 1e3749 112836','1','.4')+
  shades('enamel','315765 426f76 6a9693 3d6873 243f54','.73','.77')+
  shades('rib','385662 83a7a0 618586 304557 1d3247','0','1')+
  shades('latch','384b52 7d9893 a2b4a5 79958f 496366')+
  shades('brass','6c4a39 b58849 e4c486 b59465 73543b','1','.52')+
  shades('iron','293b49 617879 d3d3b4 93ada4 486674')+
  '<pattern id="reg-mill" width="322" height="213" patternUnits="userSpaceOnUse">'+
  nap(2,4,315,205,235,453,night,.25)+nap(2,4,315,205,169,385,frost,.16)+
  line('M37 138l97 -2m-86 3l36 -1m190 50l40 1M220 25h30',frost,1,.084)+'</pattern></defs>'
 const plate='M117 0H1391L1394 1024H123Z'
 const foundry=path('M0 0H1536V1024H0Z',fill('cabinet'))+
  path('M85 0H1426V1024H85Z','#0d202d')+
  path('M106 0H1399L1413 1024H111Z','#1d3947')+
  path(plate,fill('enamel'))+
  path('M117 0H138L143 1024H123Z','#172e41',.65)+
  path('M1357 0L1391 0L1394 1024H1365Z','#7d9b98',.76)+
  line('M143 0L148 1024M1357 0L1365 1024','#a4bfb2',3,.56)+
  path('M0 648L1178 0H1536V305L245 1024H0Z',night,.235)+
  path('M542 1024L1536 398V477L673 1024Z',night,.19)+
  path('M164 0H189L164 380ZM1230 0H1247L1240 296Z M0 67L168 0H302L2 200Z',night,.16)+
  path('M0 0H1536V1024H0Z',fill('mill'))
 function vents(x,y){
  const outline='M-179 0Q-184 -23 -154 -23L158 -23Q182 -20 178 -1L166 5H-166Z'
  return put(x,y,repeat(3,i=>put(0,50*i,
    put(4,11,path(outline,night,.45))+
    path('M-167 4Q-160 -15 -131 -15H126L165 5Z','#122835')+
    path(outline,fill('rib'))+line('M-160 -22H155','#a4bfad',2,.49)+
    line('M-168 6H167','#142d3c',6,.9)+
    path('M-124 -19L-75 -18L-104 -16L-152 -18Z M29 4L117 2L38 0Z',frost,.24)+
    nap(-156,-19,308,20,34,85+i,night,.19))),-.9)
 }
 const grille=vents(400,88)+vents(1094,84)+vents(413,847)+vents(1107,838)
 function hinge(x,y){
  const half=put(-4,-101,path('M-62 -10H76Q97 -10 97 8V209H-58Z',night,.61)+
   path('M-65 -15H72L89 3V192L78 201H-64Z',fill('latch'))+
   path('M-49 -13L73 -13L87 4H-55Z',frost,.35)+
   screw(58,27,11,-23)+screw(58,162,11,7)+
   repeat(3,i=>put(0,68*i,path('M-43 -5L-37 -11H17L22 -5V57L12 60H-33L-43 54Z',night)+
    path('M-43 -6L-38 -10H12L18 -5V49L9 53H-33L-43 49Z',fill('iron'))+
    line('M-33 -9H11','#c2d4be',3,.72)+line('M-28 48H13',night,3,.55))))
  return put(x,y,half)
 }
 const hinges=hinge(119,296)+hinge(123,777)
 const left04=path('M-2 -42L14 -57L58 -57L72 -43V-5L51 -7V-32L45 -37H25L20 -31V-4L-2 -5Z M-2 2L20 1V31L27 37H46L51 32V2L72 1V41L57 57H13L-2 43Z'+
  ' M112 -57H136L112 -12L102 5H125V-30L134 -47H145V5H155V24H145V57H124V24H78V5Z','#dee1c2')+
  path('M1 -26L19 -31L19 -27L8 -23ZM33 36L39 38L37 44ZM122 -41L132 -51L128 -41Z M127 33L139 29L146 30L137 31L126 41Z','#487781')+
  nap(2,-56,151,112,73,198,night,.32)
 const marking=put(561,277,left04,-1,.82,.97)+
   put(876,247,chop('#b2c9ae'),3,1.31)+
   line('M877 320L942 318M882 327L906 326','#b2c9ae',2,.59)+
   put(1072,704,line('M-23 -15L-34 9M-13 -18L-21 10M3 -21L-7 8M12 -20L3 9M-40 6L31 -13M32 -18L26 4','#b5c9b0',3,.45),8)
 const wear=path('M144 490L168 477L155 510L170 488L169 531L146 551Z M1360 395L1354 398L1355 438L1362 481L1363 504L1321 487L1350 489L1347 434L1335 423Z M1328 740L1359 684L1353 715L1343 733L1348 741Z','#a28e6d',.49)+
   path('M145 495L157 488L150 508L158 514L146 545Z M1354 416L1362 496L1347 490L1352 478Z',night,.65)+
   line('M145 550L170 529L176 502M1348 483L1314 478 M1318 738L1346 698M246 731L242 766L289 742M747 374L797 446M1244 275L1200 310L1209 309L1196 325 M761 383L804 410L825 439',frost,2,.38)+
   line('M730 412L817 445L787 445L824 466M817 393L855 404 M710 451L754 468M725 466L765 478M676 226L650 233',night,2,.21)+
   nap(705,230,125,232,202,141,frost,.23)
 const plateShape='M-49 -67Q-49 -79 -38 -80H36Q49 -80 49 -65V61Q49 79 34 79H-35Q-49 78 -49 62Z'
 const ironPlate=put(9,14,path(plateShape,night,.4))+put(2,6,path(plateShape,night))+
   path(plateShape,fill('latch'))+line('M-47 65V-66Q-46 -77 -36 -78H36','#bac4ae',2,.78)+
   path('M-36 -68L14 -69L-29 -63L-43 -37ZM38 29V58L9 59Z','#e8d59e',.28)+
   screw(-31,-60,9,-14)+screw(29,-60,9,-61)+screw(-30,56,10,88)+screw(31,56,10,32)+
   nap(-42,-73,84,141,80,83,night,.24)
 const elbow='M-3 -4Q-4 75 29 75Q72 73 65 11'
 const hook=put(758,291,ironPlate+
   put(3,4,ellipse(0,0,38,42,'#243945'))+ellipse(0,0,36,38,fill('brass'))+
   ellipse(-1,-1,27,28,'#765f45')+ellipse(-1,-3,24,26,'#193440')+
   put(19,27,line(elbow,night,31,.43))+put(4,6,line(elbow,'#263945',34))+
   line(elbow,'#97764f',29)+put(-2,-4,line(elbow,'#ceb37c',18))+
   put(-6,-7,line(elbow,'#eed7a9',4,.93))+
   ellipse(67,7,23,23,'#644938')+ellipse(65,3,21,22,fill('brass'))+
   ellipse(61,-2,13,13,'#e2c68d')+line('M50 -3Q56 -13 65 -13','#f0e0bb',3,.69),-4)
 const key=put(1246,526,
   put(8,9,ellipse(0,0,66,68,night,.66))+ellipse(0,0,65,66,fill('latch'))+
   ellipse(-2,-2,53,54,'#243c48')+ellipse(-4,-2,43,44,fill('brass'))+
   path('M-31 -2L-5 -31L22 -8L14 -15L-27 -6Z','#eadab4',.47)+
   path('M-9 -27H-3V-9H3V5H-3V25H-15V6H-9V-7H-13V-24Z',night)+
   line('M-13 -29H0M-8 -7V4H-14V26','#e9d3a3',2,.7)+
   nap(-30,-27,53,55,45,619,night,.28),-8)
 return '<svg class="iceDoor" viewBox="0 0 1536 1024" width="1536" height="1024" preserveAspectRatio="xMidYMid slice" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+
   defs+'<style>@media(max-aspect-ratio:13/20){.iceDoor .reg-sign22{transform-origin:768px 0;transform:translateY(-50px) scale(.9,1)}}</style>'+
   foundry+hinges+wear+key+'<g class="reg-sign22">'+grille+marking+hook+'</g></svg>'
}
