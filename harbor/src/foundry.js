// A spring-driven wire shuttle. Motion on the chart, letter outcomes and
// the faint dry run all read the same mechanical model.
function mountFoundry(host,api){
 'use strict'
 const D=api.data,copy=v=>JSON.parse(JSON.stringify(v)),PI=Math.PI,TAU=2*PI
 // Each letter includes one optional, playable pattern folded under the note.
 // Index the tacks left to right in rows of seven. Bearings rotate clockwise.
 const mail=[
  ['Window seat','A light for my window, please.','Uki','My chair no longer faces the dark.',14,0,[16,18,20],'S','S'],
  ['Rain check','When I run for the bus, I forget to bring in the washing. Can one pull take it all in?','Lau','The line winds round the corner now.',8,0,[11,25],'SSSRS','SSS'],
  ['Tea for two','My bell sticks. Could it turn the sign at the far end of the lane, too?','Nam','People across the lane turn my sign back.',22,3,[16,10,3],'SRLRL','SR'],
  ['Night ferry','We hung four lamps on the roof. Let them go round in a ring like the old ferry.','Six boys','We fixed the loop to a bicycle wheel.',32,0,[34,13,10,31],'SSL','SS', [8,18,26]],
  ['Ice wagon','The bypass is shut. Thread round the shutters to trip the cold-store latch.','Fo','My hand stays on the trolley now.',34,2,[26,18,9,0],'SRSLS','SR',[7,10,20,25,29]],
  ['Pigeon post','The birds peck the parcel bell. Call me, double back for the mail sack, then wake the birds.','Room 8','We saved a length of cord for the birds.',24,3,[27,11,15,31],'RSSUS','RSS',[5,7,13,22,29]],
  ['Lift line','Those old gears still drag the wire one quarter-turn right. I left them in.','Yun','The hoist shakes our kitchen lights.',30,0,[24,9,29,25,18],'SLLS','SL',[10,20,26],[19,23]],
  ['Two markets','Our letter chutes run under the street. One end smells of ink. The other smells of eel.','Luk','Paper slides both ways under the road.',5,1,[6,21,32,12,4],'LRLSS','LR',[0,8,17,23],[13],[7,20]],
  ['Rehearsal','A dancer copies me in the shop glass. When she takes over, left and right swap.','Wing','We go round in opposite directions now.',9,2,[0,22,30,27,12,5],'SSRRLS','SS',[3,11,16,21],[],[],[17,1]],
  ['Overtime','Deliver my supper, water the plants, tug my sleeve. I keep losing an hour here.','Unit 9','My sleeve lifts before I feel hungry.',11,1,[16,9,32,33,20,4],'SRSLUR','SR',[0,7,12,23,30],[],[],[17,10]],
  ['The book cart','The lending library goes back and forth between two tenements. It owes itself a book.','Nam','The same book came back with a new last page.',5,1,[4,25,27,19,31,9,0],'RLSSRSU','RLS',[3,10,15,28,32],[],[33,20],[11,21]],
  ['Half a moon','Hang the lights, then reverse the moon. The bright half is keeping my customers up.','Star Inn','Guests can turn the moon away from their beds.',7,0,[9,17,14,23,18,26,34],'SSLULRR','SSL',[0,5,19,31],[],[30,21],[11,3]],
  ['Spare stairs','The lift broke. We pass the hot bowls through the stairwell. I need a way to ring each floor.','Wing','Nobody has to shout up the stairs.',30,0,[24,8,19,12,27,3,2],'SLSLRLUS','SL',[4,7,13,21,32],[28,20],[11,26],[18,29]],
  ['Boat of paper','I can still see where the tide cut through our street. Draw it all the way home.','No name','Copper wire shows the old shoreline.',29,0,[31,17,3,12,9,28],'SSLLRRLS','SS',[0,13,16,23,32],[34,24],[8,6],[25,27]],
  ['Behind the rain','We rigged a rain curtain across the yard. Can you pull the stars through the holes?','Uki','The rain falls inside out for a moment.',31,0,[32,18,10,16,23,2,12,20],'SLLRRLRS','SL',[0,6,15,21,24],[13,8],[17,29],[25,5]],
  ['Unclaimed reel','Build your own chart. Tap brass pins to add lamps, stops, gears or mirrors. Tap the fish to turn it.','Anyone','A wire traces its own little orbit.',17,0,[],'SL','SL']
 ].map(([name,wish,by,reply,start,dir,marks,sample,seed,blocks=[],cams=[],tubes=[],swaps=[]],i)=>({name,wish,by,reply,start,dir,marks,sample,seed,blocks,cams,tubes,swaps,i}))
 const last=mail.length-1
 D.work??={}; D.loans??={}; D.visits=(D.visits||0)+1
 D.free??={dir:0,marks:[],blocks:[],cams:[],swaps:[]}
 D.page=mail[D.page]?Number(D.page):0
 const dirs=['east','south','west','north'],legend={S:'Straight',R:'Right',U:'Back',L:'Left'}
 const glyph=s=>s.split('').map(ch=>legend[ch]).join(' · ')
 // Copies kept in the drawer are immutable. A left-handed mechanism returns
 // after the player has left the shop, or after they lend another pattern.
 function swapped(s){return s.replace(/[LR]/g,c=>c==='L'?'R':'L')}
 function arrangement(){
   const m=mail[D.page],free=D.page===last
   let b=free?{...m,...D.free}:m
   if(D.mirror&&D.loans[D.page]){
     const turn=p=>34-p
     b={...D.loans[D.page].chart}
     for(const key of ['marks','blocks','cams','tubes','swaps'])b[key]=b[key].map(turn)
     b.start=turn(b.start);b.dir=(b.dir+2)%4
     b.name='Back stairs';b.by='Left hand'
     b.wish='I ran your fish upside down. My left key turns right. Try it through the other end of town.'
   }
   return b
 }
 let chart=arrangement()
 const draftID=()=>String(D.page)+(D.mirror?'b':'')
 if(D.mirror&&!D.loans[D.page])D.mirror=false
 const tape=()=>D.work[draftID()]??chart.seed
 D.benchSeed=chart.seed
 const play=s=>{if(!api.muted)api.play(s)}
 const maxSlots=8
 const kit={press:'SSL',tides:'SRSLS'}
 const notes={press:'Offcut from the print shop',tides:'A bridge traced on rice paper'}
 let turnFrom=0,turnTo=0,stopped=false,machine,animated=0,pending=null,began=0,auto=false,cursor=-1,undo=[],layer='',status='',drawerPage=0,drag=null,hint=0
 function init(){
   return {at:chart.start,d:chart.dir,ch:0,n:0,idx:0,mask:!!D.mirror,seen:new Set(),trace:[],stop:'',done:false,lit:[],fault:null}
 }
 function tick(m,belt){
   if(!belt||m.stop)return
   const key=[m.at,m.d,m.idx,m.mask,m.ch].join('/')
   if(m.seen.has(key)){m.stop='Back in a loop.';return}
   m.seen.add(key)
   const from=m.at,d0=m.d
   const sym=belt[m.idx]
   m.idx=(m.idx+1)%belt.length
   m.d=(m.d+'SRUL'.indexOf(sym)*(m.mask?-1:1)+4)%4
   const x=from%7+[1,0,-1,0][m.d],y=Math.floor(from/7)+[0,1,0,-1][m.d],to=y*7+x
   if(x<0||x>6||y<0||y>4||chart.blocks.includes(to)){
      m.stop=x<0||x>6||y<0||y>4?'At the rim.':'Cork stop.'
      m.fault={at:from,dir:m.d};return
   }
   const seg={from,to,d0,d:m.d}
   m.trace.push(seg);m.n++;m.at=to
   const k=chart.marks.indexOf(to)
   if(k>=0){
     if(D.page===last){if(!m.lit.includes(to))m.lit.push(to)}
     else if(k===m.ch){m.ch++;m.lit.push(to)}
     else if(k>m.ch){m.stop='Lamp '+(k+1)+' needs '+(m.ch+1)+' first.';m.fault={at:to}}
   }
   if(chart.cams.includes(to))m.d=(m.d+1)%4
   if(chart.swaps.includes(to))m.mask=!m.mask
   if(chart.tubes.includes(to))m.at=seg.jump=chart.tubes[chart.tubes.indexOf(to)^1]
   if(D.page!==last&&m.ch===chart.marks.length){
     m.done=true;m.stop=D.mirror?'The return copy works across town.':'All lamps lit.'
   }
 }
 // Show the path as far as the end of a single belt. Let winding reveal the rest.
 function forecast(){
   const trial=init(),s=tape()
   for(let i=0;i<s.length;i++)tick(trial,s)
   return trial
 }
 function entry(){
   if(D.mirror)return 'Left-hand copy. Bends start reversed.'
   if(D.page===last)return 'Tap a pin to change it.'
   if(D.page===0)return 'Wind the wheel.'
   if(D.page===1&&tape()==='SSS')return 'The strip repeats.'
   if(chart.tubes.length)return 'Funnels connect underground.'
   if(chart.swaps.length)return 'Mirrors swap left and right.'
   if(chart.cams.length)return 'Gears turn the fish right.'
   return 'Light the numbers in order.'
 }
 function rewind(text=''){auto=false;pending=null;machine=init();began=0;status=text||entry()}
 rewind()
 function report(){
   const m=pending?.before||machine
   return (D.page===last&&auto?'Wire slips free.':'')||m.stop||status||'Facing '+dirs[m.d]+(m.mask?' · reversed':'')+'   /   '+(m.idx+1)+' · '+legend[tape()[m.idx]]
 }
 // Contact happens at the end of the stroke. Rapid manual steps can finish
 // the previous stroke early without emitting a delayed or duplicate click.
 function land(){
    const striker=pending
    if(!striker)return
    pending=null;play(striker.note)
    if(machine.done&&!D.mirror){D.good??={};D.good[D.page]=tape();api.save()}
 }
 function step(now,sense=1){
   land()
   if(!tape()){status='Fit a piece below the chart first.';auto=false;return}
   if(machine.stop)rewind()
   const m=machine,n=m.n,c=m.ch,v=m.mask,a=m.lit.length
   const before={...m,lit:m.lit.slice()}
   status=''
   tick(m,tape());began=now
   turnFrom=turnTo;if(n!==m.n)turnTo+=sense
   if(m.stop)auto=false
   pending={before,note:m.fault?'jam':n===m.n?'switch':v!==m.mask?'lock':c!==m.ch||a!==m.lit.length?'stamp':chart.tubes.includes(m.at)?'drawer':'fit'}
   if(api.reduce||n===m.n)land()
 }
 function set(s,msg){
   if(tape()!==s){
     undo.push([tape(),cursor,copy(D.free)])
     if(undo.length>80)undo.shift()
   }
   D.work[draftID()]=s
   cursor=-1
   rewind(msg||(!s?'Blank strip.':s.length===8?'Strip full.':'Wind the wheel.'))
   api.save()
 }
 function lend(){
   if(D.mirror)return
   const s=tape(),ok=machine.done||(D.page===last&&machine.n>0)
   if(!ok){status='Try the run before sending it out.';return}
   const n=D.loans[D.page]
   if(n?.s===s&&JSON.stringify(n.chart)===JSON.stringify(chart)){layer='loan';play('unfold');return}
   D.lastLoan=D.page
   D.issued=(D.issued||0)+1
   D.loans[D.page]={s,chart:copy(chart),visit:D.visits,issued:D.issued}
   if(!n||D.work[D.page+'b']===swapped(n.s))D.work[D.page+'b']=swapped(s)
   api.publish('Tin Fin · '+(D.page===last?'Free spool':chart.name),chart.reply+' '+s+' · '+machine.n+' pulls.')
   play('handoff');api.save()
   layer='loan'
 }
 function pin(p){
   if(D.page!==last||D.mirror)return
   undo.push([tape(),cursor,copy(D.free)])
   if(p===chart.start)D.free.dir=(D.free.dir+1)%4
   else{
     const kinds=['marks','blocks','cams','swaps'],a=kinds.findIndex(k=>D.free[k].includes(p))
     if(a>=0)D.free[kinds[a]]=D.free[kinds[a]].filter(t=>t!==p)
     if(a<3)D.free[kinds[a+1]].push(p)
   }
   chart=arrangement()
   rewind(p===chart.start?'Facing '+dirs[chart.dir]:'Tap again to change this pin.')
   api.save();play('switch')
 }
 // paint materials
 host.innerHTML='<div class="tfShop"><div class="tfBox" tabindex="-1" role="group" aria-label="Tin Fin. A wire fish at the repair bench"><canvas aria-hidden="true"></canvas><div class="tfKeys"></div><div class="tfRead" role="status" aria-live="polite"></div></div></div>'
 const shop=host.firstChild,box=shop.firstChild,canvas=box.firstChild,keys=canvas.nextSibling,read=keys.nextSibling
 let c=canvas.getContext('2d'),cache=document.createElement('canvas'),W,H,dpr,scale,mobile,spots={},Ox=0,Oy=0,regions=[],seed=1,oldKey=''
 const room=document.createElement('canvas')
 room.setAttribute('aria-hidden','true');room.className='tfRoom';shop.prepend(room)
 const leave=document.createElement('button')
 leave.type='button';leave.dataset.tf='exit';leave.textContent='×';leave.className='tfLeave'
 leave.setAttribute('aria-label','Return to the street')
 leave.onclick=()=>act('exit')
 shop.append(leave)
 if(typeof activityTools22==='function')activityTools22(leave,api)
 const rng=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const ink='#122b33',black='#071820',gold='#d2b784',cream='#f1f0dd',paper='#d7e0d7',teal='#296460',oxide='#79412d'
 const pressed=['#0c1821','#314550','#647884','#273f4d','#132735','#0f1a23']
 const brass=['#c5a577','#e1d5ae','#af8659','#7a624b','#b98652']
 const steel=['#97b7bb','#c9d7d0','#66838d','#213a47','#658288']
 const linen=['#f0eedf','#e7e7d8','#d7ded4','#bcccc9']
 const shade=(a,b,d,color=black+'bb')=>{c.shadowColor=color;c.shadowOffsetX=a*dpr;c.shadowOffsetY=b*dpr;c.shadowBlur=d*dpr}
 function paint(g,stops){stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g}
 const band=(y,h,a,x=0,w=0)=>paint(c.createLinearGradient(x,y,x+w,y+h),a)
 const bulb=(x,y,r,a)=>paint(c.createRadialGradient(x,y,0,x,y,r),a)
 const withPose=(x,y,a,fn)=>{c.save();c.translate(x,y);if(a)c.rotate(a);fn();c.restore()}
 function finish(fill,line,t=1){
    if(fill){c.fillStyle=fill;c.fill()}
    if(line){c.lineWidth=t;c.strokeStyle=line;c.stroke()}
 }
 function circle(x,y,r,f,l,t,ry=r){
   c.beginPath();c.ellipse(x,y,r,ry,0,0,TAU);finish(f,l,t)
 }
 function poly(v,f,l,t=1){
   c.beginPath();c.moveTo(v[0],v[1]);for(let i=2;i<v.length;i+=2)c.lineTo(v[i],v[i+1]);if(f)c.closePath();finish(f,l,t)
 }
 const stroke=(v,color,d)=>poly(v,null,color,d)
 function plate(x,y,w,h,r,f,l,t=1){
   c.beginPath()
   if(c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h)
   finish(f,l,t)
 }
 function type(text,x,y,s,clr=cream,font='WharfText',weight=700,align='center',width=900){
   c.font=weight+' '+s+'px '+font+', sans-serif';c.fillStyle=clr;c.textAlign=align;c.textBaseline='middle';c.fillText(text,x,y,width)
 }
 function lines(text,x,y,w,s=22,lh=26,col=ink,font='WharfText',bold=500){
   let str=''
   for(const word of text.split(' ')){
     c.font=bold+' '+s+'px '+font+',sans-serif'
     if(str&&c.measureText(str+' '+word).width>w){
       type(str,x,y,s,col,font,bold,'left',w);y+=lh;str=''
     }
     str+=str?' '+word:word
   }
   type(str,x,y,s,col,font,bold,'left',w)
   return y+lh
 }
 function rag(x,y,w,h,clr){
   const ry=()=>rng()*4-2,a=[x+2,y+5,x+7,y]
   for(let i=14;i<w-10;i+=11)a.push(x+i,y+ry())
   a.push(x+w-4,y+1,x+w,y+7)
   for(let i=11;i<h-12;i+=17)a.push(x+w+ry(),y+i)
   a.push(x+w-3,y+h-7,x+w-10,y+h)
   for(let i=w-13;i>5;i-=10)a.push(x+i,y+h+ry())
   a.push(x+3,y+h-2,x,y+h-10)
   for(let i=h-13;i>10;i-=7)a.push(x+ry(),y+i)
   poly(a,clr)
 }
 function grit(x,y,w,h,n,range=2){
   c.save();c.clip()
   for(let i=0;i<n;i++){
      c.fillStyle=rng()<.5?'#bac8c622':'#07172121'
      c.fillRect(x+w*rng(),y+h*rng(),.4+range*rng()**3,.3+1.5*rng())
   }
   c.restore()
 }
 function screw(x,y,r=10){
   withPose(x,y,(x+y)*.22,()=>{
     circle(0,0,r*1.1,ink,'#c39352',1)
     circle(0,0,r*.87,band(-r,1.9*r,steel))
     stroke([-r*.57,1,r*.57,1],paper,3)
     stroke([-r*.57,0,r*.57,0],black,3)
   })
 }
 function wheel(x,y,r,N,a,material=brass){
   const pts=[]
   for(let i=0;i<N*4;i++){
      const missing=N===16&&Math.floor(i/4)===14
      const angle=i*TAU/(N*4)+a,R=r*(i%4<2&&!missing?1:.85)
      pts.push(x+Math.cos(angle)*R,y+Math.sin(angle)*R)
   }
   poly(pts,band(y-r,2*r,material),ink,2)
   circle(x,y,r*.71,band(y-r,2*r,pressed),gold,1.5)
   for(let i=0;i<5;i++){
      const b=TAU*i/5+a
      stroke([x,y,x+.76*r*Math.cos(b),y+.76*r*Math.sin(b)],gold,.12*r)
   }
   circle(x,y,r*.26,gold,ink,2)
 }
 // One camera for the basin, its dry-dock edges and every moving part
 // inside it. Coordinates are in peg spacings. Foreground rows are wider.
 let axis=null
 const quayWindows=[]
 function P(x,z,h=0){
   if(axis){
     const {u,v,ca,sa}=axis,a=x-u,b=z-v
     x=u+ca*a-sa*b;z=v+sa*a+ca*b
   }
   const d=1-.033*z-.0267*h
   return [582+(x-4)*99/d,192+(64*z-h*80)/d]
 }
 const at=i=>P(i%7,Math.floor(i/7),.056)
 const fp=(pts,col,line,t)=>poly(pts.map(p=>P(...p)).flat(),col,line,t)
 const wire=(pts,col,t)=>stroke(pts.map(p=>P(...p)).flat(),col,t)
 function oval(x,z,y,r,col,line,t,q=r){
    const pts=[]
    for(let a=0;a<24;a++)pts.push([x+r*Math.cos(a*TAU/24),z+q*Math.sin(a*TAU/24),y])
    fp(pts,col,line,t)
 }
 // The front and side of a shop, jetty or stair share the same footprint.
 function block(x,z,w,l,y,h,top,face,side,edge){
   const a=x-w/2,b=x+w/2,f=z+l/2,r=z-l/2,v=y+h,u=(axis?(4-x)*axis.ca+(18-z)*axis.sa:4-x)>0?b:a
   fp([[u,r,y],[u,f,y],[u,f,v],[u,r,v]],side,edge,.7)
   fp([[a,f,y],[b,f,y],[b,f,v],[a,f,v]],face,edge,.7)
   fp([[a,r,v],[b,r,v],[b,f,v],[a,f,v]],top,edge,.7)
 }
 function spun(x,y,r,h,fill,top,rim='#241f1b',s=.67){
   // A turned post. The brushed highlight stays under the same lamp as it revolves.
   const ry=r*s
   circle(x,y,r,fill,rim,1.3,ry)
   plate(x-r,y-h,2*r,h,0,fill)
   circle(x,y-h,r,top,rim,1.1,ry)
 }
 const alloy=(x,r,a=['#513b29','#c48d4c','#fee1a2','#b57437','#75422b','#cf9857','#6b4a30'])=>band(0,0,a,x-r,r*2)
 function socket(x,y,s){
   withPose(x,y,0,()=>{
     c.scale(s,s)
     circle(3,3,15,'#0e263055',null,0,8)
     circle(0,1,9,'#0d3440','#95c6ab93',.8,6)
     spun(0,0,6.6,4,alloy(0,6.6),'#cfb16e','#283236',.65)
     circle(0,-4,3.3,'#41635b','#feeca5',1,2.1)
     stroke([-4,-6,-2,-7,1,-7],'#f6f1cc',1.5)
   })
 }
 function plank(x,z,w,l,h){
    block(x,z,w,l,0,h,'#b88c56','#694632','#392d28','#142e35')
    for(let a=-w*.45;a<w*.5;a+=.055)wire([[x+a,z-l*.5,h],[x+a,z+l*.5,h]],'#63482b',.8)
    for(let j of [-1,1])for(let k of [-1,1]){
      const [a,b]=P(x+j*w*.44,z+k*l*.41,h)
      spun(a,b,2.3,4,'#422c26','#d3aa67',ink,.61)
    }
 }
 function shopBlock(x,z,w,l,height,i){
   const paint=['#d39865','#aab597','#daa678','#e0cc9f','#81ab9f','#d28b64','#d6bd8d'][i%7]
   const shade=['#914837','#497267','#ac633f','#ae8d62','#446b69','#994639','#9d7759'][i%7]
   const roof=['#81755b','#8f5a40','#76755e','#418180','#aa6141','#458686','#606e6d'][i%7]
   const floors=Math.max(1,Math.round(height/.153)),dy=height/floors,front=z+l/2
   const div=Math.max(2,Math.round(w/.102))
   block(x,z,w,l,.045,height,roof,paint,shade,'#202c2b')
   for(let k=0;k<floors;k++){
     const y=.047+k*dy
     for(let j=0;j<div;j++){
       const a=x-w*.46+j*w*.93/div,b=a+.68*w*.93/div
       const v=y+dy*.76,glow=(j+2*k+i)%5===0
       fp([[a,front,y+.022],[b,front,y+.022],[b,front,v],[a,front,v]],glow?'#ffce79':'#233c40','#543e32',.8)
       if(!glow&&!axis&&k===floors-1&&j===1){
          const points=[[a,front,y+.022],[b,front,y+.022],[b,front,v],[a,front,v]].map(p=>P(...p)).flat()
          const [cx,cy]=P((a+b)/2,front,(y+.022+v)/2)
          quayWindows.push({points,x:cx,y:cy,water:P(x,-.625)})
       }
       if(glow)wire([[a+.01,front,v-.009],[b-.007,front,v-.009]],'#fff7b8',1.65)
       if(w>.26)wire([[(a+b)/2,front,y+.027],[(a+b)/2,front,v]],'#514634',.74)
     }
     if(k>0&&i%3!==1){
       block(x,front+.012,w+.021,.068,y-.007,.023,'#a7b69f','#515446','#524438')
       wire([[x-w/2,front+.045,y+.04],[x+w/2,front+.045,y+.04]],'#293335',1.2)
     }
   }
   const h=.05+height
   block(x,z,w+.032,l+.034,h,.035,roof,'#373e37','#1a2e32','#122d32')
   wire([[x-w/2,z-l/2,h+.035],[x+w/2,z-l/2,h+.035]],'#e0c89c',1.2)
   if(i%3===1){
      const u=x-.03,v=z-.01
      block(u,v,w*.61,l*.72,h+.035,.055,'#9cb1a1','#566e61','#545340')
      wire([[u,v,h+.09],[u,v,h+.23]],'#152e32',1.35)
      wire([[u-.06,v,h+.196],[u+.042,v,h+.196]],'#393b32',1.12)
   }else if(i%3===2){
     const [a,b]=P(x+w*.15,z-l*.16,h+.04)
     spun(a,b,5.5,7,alloy(a,6,steel),'#d4cfaa','#1a3537',.6)
     stroke([a+2,b-10,a+2,b-15,a+6,b-15],'#283438',1.4)
   }
   if(i%2===0&&w>.21){
     const a=x-w*.5,f=front,v=.18
     for(let n=0;n<6;n++){
       const u=a+n*w/6
       fp([[u,f,v],[u+w/6,f,v],[u+w/6,f+.083,v-.04],[u,f+.083,v-.04]],n%2?'#f2e3b2':i%4?'#cc5c3b':'#42837d')
       wire([[u,f+.083,v-.04],[u+w/6,f+.083,v-.04]],'#704234',1.7)
     }
   }
 }
 // Walls and rockwork stay off all 35 travelling axes. The lamp beside a
 // flat lights that flat's window only when the fish actually makes contact.
 function islet(x,z,w,l,k){
   const yaw=[.37,-.38,.28,-.26,.32,-.36,-.31,.35,.21][k]
   axis={u:x,v:z,ca:Math.cos(yaw),sa:Math.sin(yaw)}
   const shore=[],out=[]
   for(let j=0;j<14;j++){
     const a=j*TAU/14,r=.75+rng()*.27
     shore.push([x+w*.55*Math.cos(a)*r,z+l*.58*Math.sin(a)*r,.044])
     out.push([x+w*.62*Math.cos(a)*r,z+l*.66*Math.sin(a)*r,0])
   }
   fp(out,'#0a323a','#94c8ad',1.35)
   fp(shore,'#6e735e','#2d3731',1.6)
   for(let j=0;j<7;j++){
     const [u,v]=shore[j],q=.04+.03*rng()
     block(u,v,q,q,0,.037+rng()*.034,'#a89671','#5a5944','#3e4842')
   }
   plank(x+w*.32,z+.05,w*.38,l*.93,.074)
   if(k!==5&&k!==2){
      // A tree made of stamped and folded metal behind the house.
      const [u,v]=P(x-.206,z-.052,.056)
      stroke([u,v,u-1,v-21],'#503e2d',2.35)
      for(const [i,[dx,dy,r]] of [[-4,-15,7],[4,-16,6],[0,-23,7],[-3,-18,6]].entries()){
         circle(u+dx,v+dy,r,band(v+dy-r,2*r,[i%2?'#84ac63':'#adc277','#456c4c','#263e39']),'#30493c',.59)
         stroke([u+dx-4,v+dy-2,u+dx-2,v+dy-4,u+dx,v+dy-3],'#cdd78f',.9)
      }
   }
   if(k===2||k===5){
     // Cast beacon house and its striped metal tower.
     shopBlock(x-.077,z+.032,.221,.21,.162,3)
     const [a,b]=P(x+.083,z-(k===5?-.026:.06),.053)
     spun(a,b,8.2,17,alloy(a,8,linen),paper,ink)
     spun(a,b-10,8,6,alloy(a,8,['#743629','#de6339','#993420']),'#a24022','#533226')
     spun(a,b-17,10,3,ink,gold)
     spun(a,b-21,5,8,'#e5aa4e','#fff5ae')
     poly([a-8,b-29,a,b-36,a+8,b-29,a,b-26],'#a8442e',ink,1.1)
     circle(a-2,b-25,2,'#fffac5')
   }else{
     shopBlock(x-w*.15,z-l*.12,w*.39,l*.57,.19+(k%3)*.071,k+4)
     shopBlock(x+w*.12,z+l*.08,w*.36,l*.48,.14+(k%2)*.076,k+2)
   }
   axis=null
 }
 function launchHull(x,z,a,len,i){
   const pos=(d,f,h)=>[x+len*(d*Math.cos(a)-f*Math.sin(a)),z+len*(d*Math.sin(a)+f*Math.cos(a)),len*h]
   const face=(p,...args)=>fp(p.map(q=>pos(...q)),...args)
   const rib=(p,...args)=>wire(p.map(q=>pos(...q)),...args)
   const hull=[[-.47,-.12],[-.27,-.16],[.26,-.13],[.56,0],[.28,.15],[-.3,.16],[-.46,.12]]
   const paint=i%2?'#bd5437':'#2f7778'
   face(hull.map(([d,f])=>[d+.05,f+.06,.01]),'#0c3842ac')
   face(hull.map(([d,f])=>[d,f,.046]),'#522f27','#96b9aa',1.7)
   face(hull.map(([d,f])=>[d,f,.12]),paint,ink,1.8)
   face(hull.map(([d,f])=>[d*.84,f*.73,.13]),'#d7b579','#eed6a3',1.2)
   face([[-.34,.104,.13],[.03,.104,.13],[.03,.104,.245],[-.34,.104,.245]],'#f7ddb3',ink,.85)
   for(let j=0;j<3;j++)rib([[-.314+j*.108,.108,.189],[-.249+j*.108,.108,.189]],ink,2.85)
   face([[-.38,-.12,.245],[.035,-.12,.245],[.035,.12,.245],[-.38,.12,.245]],paint,ink,1.1)
   rib([[.16,0,.15],[.16,0,.37]],ink,1.35)
   face([[.16,0,.37],[.005,0,.322],[.16,0,.29]],i%2?'#ffe499':'#f17a43')
   rib([[.27,.014,.127],[.35,.02,.128]],ink,2)
 }
 function basin(){
   // Raised casting. The inside wall, rubber gasket and filled well each
   // have their own lip; the drop towards the observer is deliberately visible.
   function frame(m,h,col,line,t){
      const rounded=[[-.48-m,-1.31-m],[6.46+m,-1.31-m],[6.65+m,-1.14-m],[6.65+m,4.46+m],[6.48+m,4.62+m],[-.48-m,4.62+m],[-.66-m,4.46+m],[-.66-m,-1.14-m]]
      fp(rounded.map(([x,z])=>[x,z,h]),col,line,t)
   }
   frame(.31,-.36,band(300,310,['#112523','#071b21','#213837']),black,6)
   frame(.31,-.16,band(200,393,['#558d79','#2b615b','#20413c','#63866f']),ink,3)
   frame(.31,.052,band(12,572,['#a1c7a3','#487b69','#376457','#688c6d','#678a72']),'#a8bd96',3)
   frame(.254,.07,band(0,0,['#325f51','#6b9480','#5a897e','#1e534e','#376259'],0,929),'#173d35',1.7)
   frame(.127,.063,band(0,0,['#774927','#c5a45d','#f3ce88','#8a6136','#dab367'],25,878),ink,2.6)
   frame(.089,.061,'#5d402a','#e9d5a0',1.4)
   frame(.074,-.017,'#112729',black,2)
   frame(.007,-.025,band(106,445,['#29545b','#217779','#338680','#277577','#1a5962']),'#4b9580',1.4)
   c.save();c.clip()
   c.fillStyle=bulb(347,250,533,['#5ac3a481','#45978844','#071e2a7a']);c.fillRect(-3,0,970,610)
   for(let i=0;i<540;i++){
      const x=rng()*889+25,y=102+452*rng(),w=4+24*rng()**2
      poly([x-w,y,x-w*.13,y-rng()*5,x+w,y+rng(),x+w*.24,y+3*rng()],rng()>.53?'#0e59654d':'#a7e6c12e')
   }
   for(let i=0;i<1630;i++){
     const x=rng()*894+18,y=95+rng()*470
     stroke([x,y,x+3+rng()**2*21,y-.2+rng()*.8],rng()>.29?'#dbfff034':'#073a454d',.38+rng()*1.35)
   }
   // A pool of light from the gooseneck above the left edge of the machine.
   c.fillStyle=bulb(209,196,643,['#84ddbc2f','#579e7710','#08213244']);c.fillRect(-3,0,970,610)
   for(const [x,y,r] of [[205,256,57],[517,445,43],[674,321,71]]){
     for(let i=0;i<4;i++){
       c.beginPath();c.ellipse(x,y,r+8*i,r*.48+4*i,.04,.44+i*.25,1.26+i*.25)
       finish(null,'#b4f2cb44',.94)
     }
   }
   for(let i=0;i<16;i++){
     const x=136+i*47,y=124+22*rng()
     for(let j=0;j<24;j++){
       const q=x+(rng()-.5)*25,v=y+1.67*j
       stroke([q,v,q+16*rng(),v],j%5===0?'#ffc47286':'#223e3c60',1+rng()*2.5)
     }
   }
   // Fine guide wires under the water. Small saddles interrupt each run.
   for(let i=0;i<35;i++)for(const j of [i%7===6?-1:i+1,i>=28?-1:i+7])if(j>=0){
      const a=P(i%7,Math.floor(i/7),-.042),b=P(j%7,Math.floor(j/7),-.042)
      stroke([...a,...b],'#082e3a5e',2.5)
      stroke([a[0]-1,a[1]-1,b[0]-1,b[1]-1],'#d1ecbc55',1)
   }
   const isles=[[.47,.55,.68,.57],[1.48,.55,.51,.47],[4.5,.5,.58,.5],[5.5,1.5,.56,.46],[2.5,1.5,.56,.48],[.5,2.5,.54,.49],[3.5,2.53,.62,.51],[1.48,3.54,.58,.46],[4.51,3.53,.47,.42]]
   for(const [x,z,w,l] of isles){
      oval(x+.062,z+.05,0,w*.66,'#0e3d4740',null,0,l*.58)
      for(let j=0;j<12;j++){
        const a=x+(rng()-.5)*.35,v=z+.13+j*.019
        wire([[a,v,0],[a+.096*rng(),v,0]],j%4===1?'#f9d9957e':'#143a4580',1.5)
      }
   }
   c.restore()
   quayWindows.length=0
   // Tong lau, rain awnings and a folded crane on the back quay.
   plank(3,-.93,7.16,.52,.061)
   for(const [i,h] of [.43,.67,.38,.51,.32,.18,.16,.23,.21,.33,.27,.283,.38,.63,.52,.27,.34,.57].entries()){
      if(i===8||i===9||i===14)continue
      const x=-.4+i*.39
      shopBlock(x,-.99+rng()*.1,.32+rng()*.055,.35+rng()*.08,h,i+2)
   }
   function crane(x,z){
     const [a,b]=P(x,z,.07)
     block(x,z,.18,.21,.06,.16,'#cf9a55','#95532d','#6e4737',ink)
     for(let p of [-1,1])stroke([a+p*6,b-11,a+p*3,b-44],ink,4.4)
     for(let p of [-1,1])stroke([a+p*6,b-11,a+p*3,b-44],'#d59748',2.45)
     stroke([a-14,b-24,a,b-55,a+48,b-49,a+48,b-15],ink,1.4)
     stroke([a-16,b-23,a+48,b-48],ink,5)
     stroke([a-16,b-23,a+48,b-48],'#eab459',2.85)
     plate(a-16,b-29,11,10,1,'#c07637',ink,1)
     stroke([a+48,b-18,a+49,b-13,a+46,b-11,a+44,b-13],ink,1.6)
   }
   crane(2.78,-.92);crane(5.04,-.91)
   for(let i of [0,1,3,4,5])plank(i+.43,-.624,.21,.34,.043)
   launchHull(3.51,-.46,.07,.78,1)
   launchHull(5.47,-.45,.1,.68,0)
   for(const [i,v] of isles.entries())islet(...v,i)
   launchHull(3.49,.47,.06,.72,0);launchHull(1.47,1.5,-.04,.565,1)
   launchHull(4.6,2.5,-.09,.71,1);launchHull(5.46,3.47,.18,.67,0)
   for(let i=0;i<35;i++){
      const [x,y]=P(i%7,Math.floor(i/7),.005)
      socket(x,y,1/(1-.033*Math.floor(i/7)))
   }
   for(let j=0;j<10;j++){
     const z=-1.24+j*.64
     for(const x of [-.872,6.862])screw(...P(x,z,.07),j%3===0?6.6:4.4)
   }
 }
 // All touch targets are measured in the same planes used by their parts.
 // An affine jig is enough for the flat punch bed and upright crank plate.
 let workPlane=null
 function area(name,fn){
   workPlane=spots[name]
   const [x,y,a,b,u,v]=workPlane
   c.save();c.transform(a,v,u,b,x,y);fn();c.restore()
   workPlane=null
 }
 function local(name,x,y){
   const [u,v,a,b,j,k]=spots[name],det=a*b-j*k
   return [((x-u)*b-(y-v)*j)/det,((y-v)*a-(x-u)*k)/det]
 }
 function hit(id,title,x,y,w,h,dragging=false){
    if(workPlane){
      const [o,p,a,b,j,k]=workPlane,dx=o+a*x+j*y,dy=p+b*y+k*x
      // Keep the thumb area; small diagonal edges meet at the key centres.
      regions.push({id,title,x:dx+j*h*.5,y:dy+k*w*.5,w:w*a,h:h*b,dragging})
    }else regions.push({id,title,x:Ox+x,y:Oy+y,w,h,dragging})
 }
 function roomDraw(){
   // The uninterrupted bench also fills extra space beside very wide screens.
   const w=room.clientWidth,h=room.clientHeight
   const ratio=Math.min(1.45,devicePixelRatio)
   room.width=Math.floor(w*ratio);room.height=Math.floor(h*ratio)
   c=room.getContext('2d');c.scale(ratio,ratio)
   c.fillStyle='#0b1a1c';c.fillRect(0,0,w,h)
   const d=Math.max(w/13,h/9)
   for(let i=-1;i<h/d+1;i++){
      const y=i*d+h*.07
      plate(-2,y,w+4,d-3,2,band(y,d,['#79604c','#594637','#614739','#423025']))
      for(let j=0;j<390;j++){
         const x=rng()*w,v=y+rng()*(d-6),r=10+rng()**2*250
         stroke([x,v,x+.3*r,v+rng()*3-1,x+r,v+rng()*2],rng()<.55?'#ffd6a721':'#1e1d2590',.5+rng()*.95)
      }
      stroke([0,y,w,y],'#d9b07866',1.3)
   }
   c.fillStyle=band(0,h*.4,['#07111bda','#1129317d','#0c273028']);c.fillRect(0,0,w,h)
   c.fillStyle=bulb(w*.42,h*.46,Math.max(w*.59,h*.75),['#9ed8b62e','#17303544','#07151c9a']);c.fillRect(0,0,w,h)
   // The tools continue beyond the cabinet. They are on the bench below
   // the casting, so even an unusually wide window exposes no black matte.
   c.save()
   c.translate((w-W*scale)*.5,(h-H*scale)*.5)
   c.scale(scale,scale)
   const matte=['#243336','#72918a','#42575a','#2d4449','#536161']
   function spanner(x,y,a){
     withPose(x,y,a,()=>{
       shade(7,11,10)
       plate(-13,-16,26,236,9,band(0,0,matte,-13,26),'#233136',2)
       circle(0,221,25,band(203,40,matte),'#252a28',2)
       shade(0,0,0)
       circle(0,221,15,'#392e27','#253136',2)
       circle(1,224,13,'#46382d','#89958b',1)
       poly([-10,30,-29,4,-27,-29,-17,-34,-14,-6,0,5,18,-5,17,-34,29,-22,31,0,11,30],band(-35,68,matte),'#17272e',2)
       stroke([-25,-24,-23,1,-13,14],'#93a694',2)
       stroke([0,48,0,177],'#223235',13)
       stroke([1,48,1,177],'#42595b',9)
       stroke([-9,41,-9,181],'#a1ac922d',2.5)
     })
   }
   spanner(33,63,.32)
   spanner(-34,106,.25)
   // A repairer's tracing and a length of stripped enamel wire.
   withPose(W-266,82,-.135,()=>{
     shade(2,6,6);rag(-76,-53,190,139,band(-50,133,['#929383','#677d76']));shade(0,0,0)
     for(let i=0;i<13;i++)stroke([-70+i*14,-50,-70+i*14,76],'#25444740',.84)
     for(let i=0;i<9;i++)stroke([-66,-45+14*i,103,-45+14*i],'#25444740',.84)
     for(let i=0;i<3;i++)circle(23,6,16+i*11,null,'#19373a',1.2)
     stroke([-44,-16,20,-31,81,-18],'#19373a',1.3)
     stroke([-44,16,20,41,81,18],'#19373a',1.3)
     for(let x of [-46,83])circle(x,1,14,null,'#19373a',1.6)
   })
   withPose(W-40,94,-.194,()=>{
     shade(3,5,4);circle(6,4,67,'#342a24','#192629',3,39);shade(0,0,0)
     for(let j=0;j<12;j++){
       const r=43+j*1.39
       circle(0,-j*1.52,r,null,band(-49,79,['#78402e','#a16c43','#5f3629','#af7041']),2.7,r*.58)
     }
     circle(0,-18,44,'#38291e','#6c412e',4,26)
     circle(0,-18,41,'#161f23','#a77c4b',3,23)
     c.beginPath();c.moveTo(32,-49);c.bezierCurveTo(70,-7,120,2,89,68);c.bezierCurveTo(58,103,31,170,67,224)
     finish(null,'#552c24',5);finish(null,'#bd8053',1.9)
   })
   for(const [x,y,r] of [[-65,411,10],[-37,442,8],[-70,455,6],[23,382,9],[W+29,316,8],[W+39,342,12],[W+7,349,6],[W+21,273,7]]){
     shade(3,6,4);screw(x,y,r);shade(0,0,0)
   }
   c.fillStyle=band(45,350,['#06182496','#06182036','#0d242c4b'])
   c.fillRect(-w/scale,-h/scale,W+2*w/scale,H+2*h/scale)
   c.restore()
 }
 function base(){
   const g=mobile?953:1324,r=mobile?891:1259,b=H-84
   function casing(col,line,weight){
     c.beginPath();c.moveTo(15,b-45)
     c.lineTo(95,114);c.quadraticCurveTo(106,86,136,83)
     c.lineTo(r-36,83);c.quadraticCurveTo(r,83,r+6,130)
     c.lineTo(g,b-56);c.quadraticCurveTo(g+5,b+2,g-44,b+2)
     c.lineTo(59,b+2);c.quadraticCurveTo(13,b+2,15,b-45)
     c.closePath();finish(col,line,weight)
   }
   shade(10,20,26,'#020e15d9')
   withPose(0,45,0,()=>casing('#101e22','#0b1719',5))
   shade(0,0,0)
   withPose(0,36,0,()=>casing(band(0,0,['#9c633e','#71432c','#533022','#865837','#533323','#a57445','#382722'],10,g),'#2a201d',3))
   for(let i=0;i<6;i++)stroke([50,b+4+i*5,g-42,b+4+i*5],i%2?'#cba4863d':'#1a202057',1.4)
   withPose(0,14,0,()=>casing(band(0,0,['#112626','#47675b','#124140','#102e30','#32524a','#0c262a'],10,g),ink,4))
   withPose(0,7,0,()=>casing(band(0,0,['#4f3524','#cf9c56','#f3cf8b','#9b6a42','#694327','#d3ad66','#855538'],10,g),ink,2))
   casing(band(54,b,['#427868','#3c7063','#245458','#2e6059','#183939','#38675e']),'#93ad85',2)
   grit(1,72,g,b,16000,4)
   c.save();c.clip()
   for(let i=0;i<150;i++){
     const x=22+rng()*(g-35),y=b-rng()**3*24
     stroke([x,y,x+rng()*14+1,y-rng()*3],'#dab77885',.4+rng()*1.2)
   }
   c.restore()
   for(let i of [0,1,2]){
     const x=mobile?730:1059
     stroke([x+i*8,113,x+i*8,b-22],'#95b69948',2.2)
   }
   area('chart',()=>{
     // The enamel lintel sits behind the roofs, lit through the cut letters.
     shade(2,7,8)
     plate(114,19,737,123,31,band(0,0,['#243e39','#70917a','#32706b','#154241','#526a58','#142e2f'],105,750),black,4)
     shade(0,0,0)
     plate(119,18,725,96,29,band(17,93,['#95ad89','#517467','#1f4a45','#162d31']),'#142b2f',2)
     plate(130,29,702,79,20,band(21,83,['#171e23','#203936','#173032','#0a1c21']),'#e7bf74',2.4)
     for(let j of [0,1]){
       const x=j?699:163
       for(let k=0;k<12;k++){
         const a=x+k*8
         stroke([a,49,a-7,73],'#060f15',5.5)
         stroke([a+2,49,a-5,73],'#5a7866',1.4)
       }
       screw(x-19,48,5.7);screw(x+108,55,5.7)
       for(let i=0;i<3;i++){
         const X=j?655-i*16:305+i*16
         circle(X,56,6,'#cb9960',black,2);circle(X,55,3.5,'#ffe691')
         circle(X,55,18,bulb(X,55,18,['#ffd38444','#ffd47700']))
       }
     }
     type('TIN',417,60,52,'#8b4528','Pier',400,'center',102)
     type('FIN',546,60,52,'#8b4528','Pier',400,'center',102)
     type('TIN',415,57,52,'#fce4ab','Pier',400,'center',102)
     type('FIN',544,57,52,'#fce4ab','Pier',400,'center',102)
     withPose(479,55,-.22,()=>{
        poly([-20,-12,-9,-5,2,-10,15,-8,23,-1,16,8,2,10,-9,6,-21,11,-17,1],'#db9f56','#efcf8b',1)
        circle(12,-2,2.7,ink)
        for(let i=-1;i<2;i++)stroke([i*5,-5,i*5-3,0,i*5,5],oxide,1.4)
     })
     basin()
     // Cast apron carries the message strip and the two thumb latches.
     shade(1,5,4)
     poly([12,565,924,565,931,604,902,616,33,617,13,607],band(561,58,['#8ba58a','#407569','#1c4743','#153331']),ink,2.3)
     shade(0,0,0)
     plate(168,570,579,40,12,'#071a21','#a89b67',2)
     plate(174,574,567,32,8,band(571,37,['#0e2728','#243f39','#172e31']),black,1)
     for(let u of [73,852]){
       plate(u-44,569,88,42,10,band(569,49,brass),ink,2)
       plate(u-40,570,80,35,9,band(571,40,['#537974','#224143','#103136']),black,2)
     }
     for(let x of [137,777])screw(x,590,7)
   })
   area('belt',()=>{
      shade(3,8,9)
      plate(6,-5,789,183,26,band(-5,183,['#94734e','#412b22','#30231f','#6b4630']),black,4)
      shade(0,0,0)
      plate(5,-10,789,173,23,band(-8,180,['#c6ae7a','#826345','#3a4842','#252b2e','#6a7468']),'#192026',2)
      plate(15,-4,768,89,12,'#152529','#83623a',3)
      plate(14,83,768,78,12,band(84,85,['#48625b','#293f40','#162e33','#203e40']),ink,2)
      grit(12,84,766,80,2900,4)
      for(let x of [28,763])for(let y of [96,149])screw(x,y,6)
   })
   area('letter',()=>{
      // A piece of sealed end grain forms the inclined writing rest.
      shade(5,12,11)
      plate(-6,1,367,412,26,band(0,0,['#754229','#be8753','#744529','#4d352a','#bb8a55','#422a22'],0,361),black,3)
      shade(0,0,0)
      plate(-6,-8,364,414,21,band(0,405,['#b98956','#896045','#855133','#b98552']),'#432c20',3)
      for(let i=0;i<280;i++){
        const x=rng()*350,y=rng()*393+2
        stroke([x,y,x+rng()*40-20,y+3],i%2?'#fed79538':'#35251d40',.9)
      }
      stroke([8,395,345,395],'#e2ad76',2)
   })
   area('handle',()=>{
      shade(2,11,11)
      plate(-10,-10,372,294,54,band(0,0,['#35271f','#9f6839','#b9975f','#443427','#8b653d','#241d1b'],-6,366),black,4)
      shade(0,0,0)
      plate(-10,-19,372,292,51,band(-18,286,['#91a887','#4e796a','#244d45','#12353a','#376459']),ink,3)
      plate(-4,-13,360,281,47,null,'#a6b69a',1.5)
      for(let i=0;i<19;i++)stroke([126+i*8,227,119+i*8,252],'#102d32',4)
      for(let x of [106,331])for(let y of [6,249])screw(x,y,6)
      for(let i=0;i<26;i++){
         const a=rng()*TAU,r=124+rng()*7
         c.beginPath();c.arc(225,135,r,a,a+.05+rng()*.56);finish(null,i%2?'#efd29542':'#0d252678',rng()*2+.3)
      }
      circle(225,143,119,'#0920268c')
      circle(225,140,109,band(12,223,pressed),ink,4)
      circle(225,139,101,'#162c2f','#967044',3)
   })
 }
 function tab(id,title,x,y,w,h,words,tint=paper,enamel=ink,tilt=-.03,font='WharfText'){
   withPose(x+w*.5,y+h*.5,tilt,()=>{
     shade(1,4,3)
     rag(-w*.48,-h*.43,w*.96,h*.86,tint);shade(0,0,0)
     if(words==='◀'||words==='▶'){
       const d=words==='◀'?-1:1
       stroke([-d*9,-16,d*9,0,-d*9,16],enamel,6)
     }else type(words,0,0,Math.min(27,h*.47),enamel,font,700,'center',w-17)
   })
   hit(id,title,x,y,w,h)
 }
 // Tiny folded copper launch. Hull rings turn in camera space, while the
 // slotted tail pivot, blue paddle and brass pinion have independent joints.
 function fish(x,z,a,action,run){
   const ca=Math.cos(a),sa=Math.sin(a),h=.213+.046*action
   const joint=(l,b,v)=>[x+ca*l-sa*b,z+sa*l+ca*b,h+v]
   const point=(...p)=>P(...joint(...p))
   const panel=(points,fill,edge=ink,t=1.35)=>fp(points.map(p=>joint(...p)),fill,edge,t)
   const line=(points,color,t)=>wire(points.map(p=>joint(...p)),color,t)
   const [ax,ay]=point(0,0,0),[bx,by]=point(.38,0,0),size=1/(1-.033*z)
   const ripple=[]
   for(let i=0;i<32;i++){
     const b=i*TAU/32,f=joint(.06+.466*Math.cos(b),.209*Math.sin(b),0)
     ripple.push([f[0]+.046,f[1]+.052,0])
   }
   fp(ripple,'#07182099','#194045',1)
   if(run)for(let side of [-1,1]){
     const points=[]
     for(let i=0;i<13;i++){
       const p=joint(.1-i*.078,side*(.15+i*.014+.021*Math.sin(i+action)),0)
       points.push([p[0],p[1],.015])
     }
     wire(points,'#e6f8ca99',2.2)
     wire(points.slice(4),'#b1ffdf',.82)
   }
   const [u,v]=P(x,z,.07)
   spun(u,v,7,Math.max(2,v-ay),alloy(u,7),gold,ink,.6)
   const swing=.081*action
   for(let s of [-1,1]){
     panel([[-.255,0,.02],[-.56,s*.244+swing,.071],[-.488,swing,.017]],s===1?'#d47836':'#ffbf60')
     line([[-.326,0,.044],[-.535,s*.19+swing,.077]],'#ffefb8',2.5)
   }
   // Side cuts are sorted from hull bottom to crown. A narrow strip of
   // yellow under the leading edge catches the lamp as it rounds the corner.
   const profile=[[-.339,.052],[-.264,.144],[-.178,.184],[-.082,.204],[.01,.208],[.118,.2],[.235,.157],[.306,.09],[.397,.028]]
   const facets=[],n=18
   const angle=(l,r,i)=>[l,r*Math.cos(i*TAU/n),r*.88*Math.sin(i*TAU/n)]
   for(let j=0;j<profile.length-1;j++){
     const [l,r]=profile[j],[m,s]=profile[j+1]
     for(let i=0;i<n;i++){
       const points=[angle(l,r,i),angle(m,s,i),angle(m,s,i+1),angle(l,r,i+1)]
       const t=(i+.5)*TAU/n,depth=((l+m)*sa+(r+s)*(Math.cos(t)*ca*.82+Math.sin(t)*.6))*.5
       const light=.69*Math.sin(t)+.28*sa*Math.cos(t)-.24*ca*Math.cos(t)-.23*(r-s)/.1
       const k=Math.max(0,Math.min(6,Math.floor(2.25+5*light)))
       const shade=j>=4?['#684326','#995c2d','#bf793a','#dda64f','#eebf68','#f6cd81','#ffe9aa']:['#4b261c','#853c24','#ae4d24','#c9672c','#eb8740','#f3a456','#ffcc7a']
       facets.push([depth,points,shade[k]])
     }
   }
   facets.sort((a,b)=>a[0]-b[0])
   for(const [,p,f] of facets)panel(p,f,f,.83)
   const start=Math.atan2(.85,ca*.78)-PI/2
   for(let i=1;i<6;i++){
      const [l,r]=profile[i]
      const curved=[]
      for(let j=0;j<=16;j++){
         const t=start+j*PI/16
         curved.push([l,r*Math.cos(t),r*.88*Math.sin(t)])
      }
      line(curved,'#743922',3.25*size)
      line(curved.map(([l,r,h])=>[l+.01,r,h]),'#fddc8f',1.4*size)
   }
   const side=Math.cos(a)<0?-1:1
   panel([[-.26,0,.113],[-.259,0,.333],[.01,0,.239],[.084,0,.147]],'#c57033','#71371d')
   line([[-.24,0,.314],[-.009,0,.228]],'#ffe8a2',2.4)
   for(let i=0;i<3;i++)line([[-.213+i*.06,0,.29-i*.017],[-.19+i*.07,0,.158]],'#743f23',1.3)
   for(let d of [-1,1]){
     const [ex,ey]=point(.164,d*.135,.103)
     if(sa*sa<.41&&d!==side)continue
     circle(ex,ey,9.2*size,'#542c19','#ffdd8f',1.55)
     circle(ex,ey,7.2*size,bulb(ex-2,ey-3,9*size,['#467782','#101e26','#071218']))
     circle(ex-2*size,ey-2.3*size,2.45*size,'#fff5cc')
     circle(ex+3*size,ey+2*size,1.02*size,'#dfd091')
   }
   for(let s of [-1,1]){
      panel([[.277,s*.105,.063],[.46,0,.061],[.308,0,-.046]],s===1?'#f6d285':'#ffe7af','#754524',.95)
   }
   const fin=side*(.313-.03*action)
   panel([[-.015,side*.16,.145],[-.27,fin,.086],[-.136,fin*1.09,.053],[.028,side*.17,.052]],'#27636d','#182a2a',1.3)
   line([[-.245,fin,.086],[-.136,fin*1.09,.053],[-.008,side*.194,.055]],'#cceadd',1.65)
   screw(...point(-.01,side*.17,.122),4.2*size)
   screw(...point(-.317,0,.058),4.4*size)
   // Only a small sight on the nose faces in the next travel direction.
   withPose(bx,by,Math.atan2(by-ay,bx-ax),()=>{
      poly([8,-6,20,0,8,6,11,0],'#ffeeb6','#442e1e',1.2)
   })
 }
 function light(x,y,r,k,on,next){
   withPose(x,y,0,()=>{
     c.scale(r,r)
     if(on){
        for(let j=0;j<6;j++)stroke([-13+j*2,14+j*3,13-j,14+j*3],j%2?'#edbb648c':'#fbdf894a',1.7)
     }
     circle(7,6,27,'#0b2c32ae',null,0,12)
     poly([-11,-13,18,-16,34,4,26,11,3,13],'#0c242a57')
     spun(0,4,21,6,alloy(0,21),band(-16,33,['#f6d697','#907040']),'#172d30',.57)
     spun(0,-3,13,11,alloy(0,13,['#472a23','#e5d2a0','#b37549','#693821']),gold,ink,.61)
     for(let d of [-1,1])stroke([d*14,-4,d*16,-20],ink,2.6)
     const a=-23
     if(on)circle(0,a,47,bulb(0,a,47,['#ffed8eff','#ffbc5088','#ffdf8900']))
     circle(1,a+4,21,'#583e2d','#0d292e',2.3)
     circle(0,a,21.6,band(a-22,43,['#fff2aa','#d39845','#7e492d','#c59052']),ink,1.4)
     circle(0,a,17.6,on?bulb(-6,a-6,26,['#ffffd4','#ffd65c','#de7b2c']):band(a-20,39,['#0e252c','#153539','#224849']),ink,1.6)
     if(next&&D.page!==last)for(let i=0;i<8;i++)withPose(0,a,i*PI/4,()=>stroke([0,-25,0,-29],'#fff5ba',2.7))
     if(on&&D.page!==last)stroke([-9,a,-2,a+7,10,a-8],ink,4.2)
     else if(D.page!==last)type(k+1,0,a+.7,mobile?28:25,on?ink:'#fff4c2','WharfMono')
     else circle(0,a,9,on?gold:paper)
     stroke([-12,a-14,-9,a-16,-6,a-17],'#fff3bd',1.45)
   })
 }
 function chartDraw(f){
   const m=machine,shown=pending?.before||machine,trial=!m.n&&!m.stop?forecast():null
   // Each contact also closes the circuit to a window above the docks.
   // The lit windows stay on until an actual rewind or a new strip.
   for(let i=0;i<shown.lit.length;i++){
      const q=quayWindows[(i*5+D.page*3+1)%quayWindows.length]
      if(!q)continue
      const {points,x,y,water}=q
      circle(x,y,22,bulb(x,y,22,['#ffdf83d4','#ffc04b39','#ffc04b00']))
      poly(points,'#ffec98','#864b25',.65)
      stroke([x,y-3,x,y+3],'#a07138',.75)
      for(let j=0;j<7;j++){
         const a=water[0]+4*Math.sin(j*7.2),v=water[1]+j*3.2
         stroke([a-3-j*.57,v,a+4+j*.39,v],j%2?'#f5da87b0':'#dfaa5459',1.3)
      }
   }
   for(const seg of (trial||m).trace){
     const [x,y]=at(seg.from),[u,v]=at(seg.to)
     const v0=!trial&&seg===m.trace.at(-1)?f:1
     if(trial){c.setLineDash([4,7]);stroke([x,y,u,v],'#ffedabdc',4.2);c.setLineDash([])}
     else {
       stroke([x+2,y+3,x+(u-x)*v0+2,y+(v-y)*v0+3],'#11293294',8)
       stroke([x,y,x+(u-x)*v0,y+(v-y)*v0],'#743b22',6)
       stroke([x,y,x+(u-x)*v0,y+(v-y)*v0],'#eda951',4.5)
       stroke([x-1,y-1,x+(u-x)*v0-1,y+(v-y)*v0-1],'#fff5b7',1.4)
     }
   }
   if(chart.tubes.length){
      const [a,b]=chart.tubes.map(at)
      c.setLineDash([2,11]);stroke([...a,...b],'#95f1d5',3);c.setLineDash([])
   }
   for(let i=0;i<35;i++){
     const [x,y]=at(i),k=chart.marks.indexOf(i),on=shown.lit.includes(i),r=1/(1-.033*Math.floor(i/7))
     let role=''
     if(k!==-1){
        light(x,y,r,k,on,k===shown.ch)
        role='lamp '+(k+1)+(on?' lit':'')
     }else if(chart.blocks.includes(i)){
       spun(x,y+5,23*r,18*r,alloy(x,23*r,['#623626','#bf603c','#843726','#4a2822']),'#9c4833',ink,.7)
       for(const d of [-1,1])stroke([x-10*r,y-(12+7*d)*r,x+10*r,y-(12-7*d)*r],cream,4.5*r)
       role='stop'
     }else if(chart.cams.includes(i)){
       spun(x,y+4,22*r,10*r,alloy(x,22*r),gold)
       wheel(x,y-11,25*r,10,.17+(m.at===i?f*PI/2:0))
       circle(x,y-11,16*r,ink)
       c.beginPath();c.arc(x,y-11,10*r,.49,PI*2-.42);finish(null,paper,3.6)
       poly([x+2,y-17,x+17,y-18,x+12,y-8],paper);role='turn right'
     }else if(chart.tubes.includes(i)){
       spun(x,y+6,25*r,10*r,alloy(x,25*r,steel),steel[2])
       circle(x,y-6,20*r,black,'#b0ffdf',2.3,13*r)
       circle(x,y-4,11*r,black,'#87c8bf',2.1,7*r);role='tunnel'
     }else if(chart.swaps.includes(i)){
       spun(x,y+6,21,8,alloy(x,22,steel),steel[1])
       poly([x,y-42,x+25,y-18,x,y+7,x-25,y-18],band(y-44,53,['#b2f8e3','#87b6d5','#c8d8ee','#50739a']),black,2)
       stroke([x-9,y-24,x-14,y-18,x-9,y-12],ink,3)
       stroke([x+9,y-24,x+14,y-18,x+9,y-12],ink,3)
       stroke([x,y-33,x,y-4],ink,3);role='mirror'
     }
     if(D.page===last&&!D.mirror){
        const [top,bottom]=[P(i%7,Math.floor(i/7)-.52)[1],P(i%7,Math.floor(i/7)+.48)[1]]
        hit('pin'+i,i===chart.start?'Turn starting bearing':'Pin '+(i+1)+' '+role,x-47*r,top-8,94*r,bottom-top)
     }
   }
   if(m.n&&m.at!==chart.start){
      const [u,v]=at(chart.start)
      withPose(u,v,chart.dir*PI/2,()=>poly([-7,-10,13,0,-7,10],paper,ink,2.1))
   }
   if(shown.fault){
      const [u,v]=at(m.fault.at),b=(m.fault.dir??0)*PI*.5
      circle(u+37*Math.cos(b),v+37*Math.sin(b),27,bulb(u+37*Math.cos(b),v+37*Math.sin(b),27,['#ed5b39','#ed5b3900']))
   }
   const seg=m.trace.at(-1),moving=seg&&f<1
   const roll=p=>(chart.marks.includes(p)||chart.swaps.includes(p)||chart.cams.includes(p)||chart.tubes.includes(p)) ? .44 : 0
   const between=(p,q)=>moving?p+(q-p)*f:q
   let x=m.at%7,z=Math.floor(m.at/7)+roll(m.at),angle=m.d*PI/2
   if(moving){
      x=between(seg.from%7,seg.to%7)
      z=between(Math.floor(seg.from/7)+roll(seg.from),Math.floor(seg.to/7)+roll(seg.to))
      const turn=((seg.d-seg.d0+5)%4-1)*Math.min(1,f*3.5)
      angle=(seg.d0+turn+(chart.cams.includes(seg.to)?Math.max(0,4*f-3):0))*PI/2
   }
   fish(x,z,angle,moving&&!api.reduce?Math.sin(f*TAU):0,moving)
 }
 function flag(sym,x,y,r,a=0,deep=4){
   withPose(x,y,a,()=>{
      c.scale(r/36,r/36)
      const fills={S:['#80b8a5','#3d8075','#205349'],L:['#89b0bb','#456e89','#213e51'],R:['#edb562','#bd702c','#8b3d1c'],U:['#d5927d','#a44d3e','#702b29']}
      const face=fills[sym]
      shade(1,4,3)
      plate(-34,-29+deep,68,60,10,band(0,0,[face[2],face[1],face[2],'#1c282b'],-34,68),'#101f21',2)
      shade(0,0,0)
      for(let j=0;j<3;j++)stroke([14+j*3,29,14+j*3,29+deep],ink+'b2',1.4)
      plate(-34,-31,68,59,10,band(-31,63,[face[0],face[1],face[1],face[2]]),'#12282d',2.1)
      plate(-30,-27,60,51,8,band(-31,64,['#e4ebcf40','#051e240f','#04232923','#e6f1e021']),'#fffbcf32',.95)
      stroke([-29,-19,-27,-24,-23,-26,19,-26],cream+'a3',1.7)
      stroke([-28,17,-25,22,-20,23,16,23],'#031a2038',1.4)
      c.translate(0,-2)
      if(sym==='S'){
         stroke([0,18,0,-10],cream,6.4)
         poly([-13,-6,0,-21,13,-6],cream)
      }else if(sym==='U'){
         c.beginPath();c.moveTo(-12,17);c.lineTo(-12,-3);c.bezierCurveTo(-12,-23,12,-23,12,-3);c.lineTo(12,9);finish(null,cream,6)
         poly([2,4,12,19,23,4],cream)
      }else{
        if(sym==='R')c.scale(-1,1)
        stroke([10,17,10,-7,-7,-7],cream,7)
        poly([-5,-19,-21,-7,-5,5],cream)
      }
   })
 }
 let interest='',contact='',pressTimer
 const held=id=>contact===id&&!api.reduce
 function touch(id){
   if(api.reduce||!id)return
   contact=id;clearTimeout(pressTimer)
   pressTimer=setTimeout(()=>{contact='';draw()},133)
   draw()
 }
 function lit(id){return !layer&&interest===id&&!api.reduce}
 function beltDraw(f){
   // The pawl catches once per completed pull. A jam can't pull the paper.
   const load=pending&&turnFrom!==turnTo&&!api.reduce?Math.sin(PI*f):0
   const pitch=14*(machine.n&&pending&&turnFrom!==turnTo?f:0)
   plate(22,10,752,74,10,black)
   withPose(0,0,0,()=>{
     c.beginPath();c.rect(26,10,746,74);c.clip()
     c.translate(pitch,0)
     poly([-6,12,410,15-4*load,794,12,794,82,379,80+4*load,-6,82],band(11,71,linen))
     for(let k=0;k<8;k++){
       const x=41+k*90
       plate(x,13,89,69,0,band(0,0,['#946b343d','#ffffff15','#ffffff10','#5536210d'],x,89))
       for(let h=0;h<31;h++){
         const q=x+((h*21.51+k*13)%80),v=18+(h*16.11%59)
         stroke([q,v,q+5,v-.4],h%2?'#68533421':'#fff8d966',.75)
       }
     }
     for(let i=-1;i<55;i++)for(const y of [17,78]){
       const x=36+14*i
       circle(x,y+.99,2.38,'#ffefcc')
       circle(x,y,2.39,ink)
     }
   })
   for(let i=0;i<7;i++){
     const x=129+i*90+load*6
     stroke([x,23,x+1,73],'#b8895f',2)
     stroke([x+2,24,x+3,71],'#ffefcc',1)
   }
   for(let i of [0,1]){
     const x=i?761:35
     shade(3,4,4)
     plate(x-11,6,22,82,8,alloy(x,11),ink,2);shade(0,0,0)
     plate(x-7,25,14,45,4,ink)
     for(let k=0;k<4;k++)plate(x-5,27+((k*11+pitch*.785714)%44),10,5,2,gold)
     screw(x,14,5);screw(x,79,5)
   }
   const s=tape(),active=machine.n||machine.stop
   for(let i=0;i<8;i++){
      const x=84+90*i,sel=cursor===i
      if(i<s.length){
         if(sel||i===(pending?.before||machine).idx&&active){
           plate(x-39,8,78,78,12,'#803c19',gold,4)
           poly([x-12,-1,x+12,-1,x,12],cream,black,2)
         }
         if(drag?.moved&&drag.id==='slot'+i)c.globalAlpha=.4
         flag(s[i],x+load*5,sel||lit('slot'+i)?38:46,33,Math.cos(i*5)*.052)
         c.globalAlpha=1
         hit('slot'+i,'Punch '+(i+1)+' · '+legend[s[i]]+(sel?', selected':''),x-42,7,84,78,true)
      }else{
         circle(x,48,8.5,'#fffadd')
         circle(x,46,8.8,band(37,18,['#63472e','#af895a','#e4c08f']),'#845635',1)
         circle(x,45,6.4,band(37,14,['#211e1b','#46291d','#684832']))
      }
   }
   for(const [i,sym] of [...'SLRU'].entries()){
      const x=85+i*132,id='tool'+sym,down=held(id)
      withPose(x,126,Math.sin(i+2)*.025,()=>{
         plate(-46,-32,92,71,14,band(-32,72,['#183033','#0d1c20','#4c6356']),'#667665',1.7)
         plate(-40,-30,80,67,13,black)
         flag(sym,0,down?1:lit(id)?-11:-7,36,.002,down?3:11)
      })
      hit(id,(cursor===-1?'Append ':'Replace with ')+legend[sym],x-62,88,124,85,true)
   }
   // Two stamped steel rockers to the right of the four replaceable dies.
   for(const [i,id] of ['cut','undo'].entries()){
      const x=594+i*117,down=held(id)
      withPose(x,126,0,()=>{
         plate(-45,-32,90,70,14,'#09191e','#53675d',2)
         plate(-39,-26,78,60,10,band(-26,60,['#405e56','#293334','#233538']),'#192525',1)
         c.translate(0,down?2:lit(id)?-10:-6)
         plate(-39,-28,78,58,10,band(-28,59,['#64766c','#3d5a55','#294541']),'#112a2e',1.9)
         stroke([-34,-19,-30,-23,26,-23],'#c3cfac88',1.3)
         if(!i){
           for(const d of [-1,1]){
             circle(-16,d*12,7.5,null,paper,3.7)
             stroke([-10,d*8,21,-d*15],paper,3.8)
           }
           circle(0,0,2.8,ink,steel[1],1)
         }else{
           c.beginPath();c.moveTo(11,17);c.quadraticCurveTo(40,-16,-18,-7);finish(null,paper,4.5)
           stroke([-8,-19,-22,-7,-7,4],paper,4.4)
         }
      })
      hit(id,i?'Undo the last change':'Cut selected punch or last punch',x-54,88,108,85)
   }
 }
 function castGear(x,y,r,a){
   // The tooth missing opposite the blue patch is also absent underneath.
   const points=[],N=16
   for(let j=0;j<N*4;j++){
      const theta=j*TAU/(N*4)+a,R=r*(j%4<2&&Math.floor(j/4)!==14?1:.85)
      points.push([x+R*Math.cos(theta),y+R*Math.sin(theta)])
   }
   shade(3,9,9)
   poly(points.map(([u,v])=>[u+3,v+10]).flat(),'#563523',black,2.5)
   shade(0,0,0)
   for(let j=0;j<points.length;j++){
     const [u,v]=points[j],[p,q]=points[(j+1)%points.length]
     // Only exposed side faces are laid down. Worn tops catch light.
     if((p-u)*10-(q-v)*3<0)poly([u,v,p,q,p+3,q+10,u+3,v+10],(q-v)>0?'#6c4931':'#a97942','#483021',.83)
   }
   poly(points.flat(),band(y-r,2*r,['#dac187','#f5d88d','#ae7946','#eac07d','#a16a3b']),'#32271f',2.5)
   for(let j=0;j<points.length;j+=4){
      if(j===56)continue
      const [u,v]=points[j],[p,q]=points[j+1]
      stroke([u,v,p,q],'#f6dc9e',2)
      const k=j*TAU/64+a+PI/64,X=x+(r-18)*Math.cos(k),Y=y+(r-18)*Math.sin(k)
      circle(X,Y,2.8,'#68442b','#e7c988',1.2)
      if(j%8===0)stroke([X-1,Y,X+1,Y+2],'#382a1f',1.3)
   }
   circle(x,y,96,'#231e1d','#6b4f33',3)
   circle(x,y,92,'#0d2025','#f2db99',1.7)
 }
 function grip(x,y,down){
   // A turned wooden grip stands proud of the gear. Its highlight and
   // steel shaft stay in world space while the arm circles the hub.
   const t=down?13:22
   circle(x+8,y+10,29,'#11212688',null,0,20)
   spun(x,y,15,14,alloy(x,15,steel),'#dbbb7b',ink,.75)
   spun(x,y-8,20,t,alloy(x,20,['#5f2c20','#bf6436','#e88742','#a2482a','#75311f','#47251c']),'#a74424','#401e18',.85)
   for(let j=0;j<3;j++){
      c.beginPath();c.ellipse(x,y-13-j*4,19,16,0,.11,PI-.13)
      finish(null,j===0?'#dc8a55':'#703222',1.35)
   }
   y-=t+9
   circle(x,y+3,25,band(y-21,46,['#b16c40','#d88b42','#834228']),'#2d211d',2.1,22.5)
   circle(x,y,23,bulb(x-9,y-11,31,['#f1ad65','#c46336','#8b3a22','#50291f']),'#e7a765',1.1,21.4)
   for(let j=0;j<6;j++){
      c.beginPath();c.ellipse(x+1,y,9+j*2,8+j*2,-.29,-2.97+j*.16,.12+j*.15)
      finish(null,j===3?'#fbba6c80':'#632e248f',1.2)
   }
   screw(x,y,7)
   if(lit('wind'))circle(x,y,25,null,'#ffedb0',1.85,23)
 }
 // Two independent rims. The lower run is behind the return at the
 // crossing, so the flax can travel without sawing against itself.
 function handleDraw(f){
   const n=turnFrom+(turnTo-turnFrom)*f,turn=n*PI/8
   const A=49,B=225,y=135,r=41,R=81
   const phi=Math.acos((R+r)/(B-A)),vx=Math.cos(phi),vy=Math.sin(phi)
   const ax=A+r*vx,ay=y-r*vy,bx=B-R*vx,by=y+R*vy
   castGear(B,y,119,-turn-PI/2-PI/32)
   shade(2,6,6)
   spun(A,y+9,53,9,alloy(A,53,steel),ink,black,.95)
   circle(A,y,53,band(y-40,91,steel),ink,4)
   shade(0,0,0)
   const verd=['#658f88','#246466','#1a4348','#0f333a','#346264']
   function drum(x,rad,angle,left){
     const body=left?verd:brass,hub=left?brass:verd
     circle(x,y,rad+10,band(y-rad,rad*2,body),ink,2)
     circle(x,y,rad+4,'#382e25')
     circle(x,y,rad-3,band(y-rad,2*rad,body),black,2)
     circle(x,y,rad-10,bulb(x+5,y+16,rad*.89,['#375051','#14282b','#051820']),ink,2)
     withPose(x,y,angle,()=>{
       for(let j=0;j<6;j++)withPose(0,0,j*TAU/6,()=>{
          shade(2,4,3);poly([-7,-rad+8,-5,0,6,0,8,-rad+8],band(-rad,rad,body),ink,1.4);shade(0,0,0)
          stroke([-5,-rad+10,-4,-rad*.32],left?'#97c9ba':'#f7dba8',1.6)
          circle(0,-rad+8,2.8,ink)
          circle(0,-rad+9,1.7,steel[1])
       })
       // Keeper's ivory witness mark. Uneven size makes the direction
       // legible even when both wheels rest on the same spoke pattern.
       poly([-5,-rad-10,-4,-rad-4,4,-rad-5,7,-rad-10],cream)
       circle(0,0,left?18:35,band(-30,62,hub),black,2)
       if(left){screw(0,0,10);circle(0,-13,2,cream)}
     })
   }
   drum(A,r,turn*R/r,true);drum(B,R,-turn,false)
   // Lay the rope continuously from the left drum's upper tangent.
   // Dashes are spaced an integer number of twists per circumference.
   const wrap=TAU-2*phi,run=Math.hypot(bx-ax,by-ay),length=run*2+wrap*(R+r)
   const stride=length/Math.round(length/7.5)
   function twine(make){
     c.save()
     c.beginPath();make()
     c.lineCap='round';finish(null,'#0d1d24',11);finish(null,'#8b613e',8);finish(null,'#e8d6ab',6)
     c.setLineDash([stride*.24,stride*.76]);c.lineCap='butt'
     c.lineDashOffset=-turn*R;finish(null,'#855635',5)
     c.lineDashOffset+=1.8;finish(null,'#fbefce',3)
     c.restore()
   }
   twine(()=>{
     c.moveTo(ax,ay)
     c.lineTo(bx,by)
     c.arc(B,y,R,PI-phi,-PI+phi,true)
     c.lineTo(ax,2*y-ay)
     c.arc(A,y,r,phi,TAU-phi)
   })
   // The rear run passes below the lip before reappearing.
   twine(()=>{c.moveTo(ax,ay);c.lineTo(bx,by)})
   withPose(B,y,-turn,()=>{
     for(let i=0;i<16;i++)withPose(0,0,TAU*i/16,()=>stroke([0,-95,0,-89],cream,2))
     withPose(0,0,-PI/4,()=>{
       poly([-22,-106,14,-103,16,-91,-19,-89],band(-106,30,['#9fcfb9','#418a83','#28575a']),ink,2)
       stroke([-20,-102,-7,-101,16,-101],paper,1.5);screw(-7,-98,5)
     })
     shade(3,6,5)
     plate(-14,-95,28,106,12,band(0,0,['#35434a','#e9ddbf','#819993','#485c61','#9caaa0'],-14,28),ink,2.2)
     shade(0,0,0)
     plate(-7,-80,14,61,6,'#355052','#b6b6a0',1.1)
     circle(0,-86,22,band(-110,52,brass),ink,2.7)
   })
   grip(B-86*Math.sin(turn),y-86*Math.cos(turn),held('wind')||drag?.id==='wind')
   circle(B,y,30,band(y-30,60,verd),ink,2)
   circle(B,y,26,null,'#afcfc09e',1)
   if(auto){for(const s of [-1,1])stroke([B+s*6,y-10,B+s*6,y+10],cream,5)}
   else {
     c.beginPath();c.arc(B,y,15,-.3,-PI*1.69,true);finish(null,cream,3.8)
     stroke([B+1,y+14,B+11,y+13,B+9,y+3],cream,3.8)
     circle(B,y,4,gold,ink,1)
   }
   hit('wind',auto?'Pause the fish':'Wind or resume the machine',106,-10,244,265,true)
   // Separate thumb latches bracket the drive instead of covering it.
   for(let i=0;i<2;i++){
     const ypos=i?231:40
     const id=i?'reset':'step',drop=held(id)?2:lit(id)?-8:-4
     withPose(A,ypos,i?.047:-.052,()=>{
       circle(0,5,39,black)
       spun(0,7,35,7-drop,alloy(0,35,steel),band(-37,75,steel),black,.96)
       c.translate(0,drop)
       circle(0,0,29,band(-34,67,['#49746d','#1c4141','#162e33']),'#1c2c2c',2)
       c.beginPath();c.arc(0,0,24,3.57,5.02);finish(null,'#cbd2b567',1.7)
       if(!i){
         poly([-11,-14,7,0,-11,14],cream);stroke([12,-13,12,13],cream,4)
       }else for(const j of [-1,1])poly([j*8+7,-13,j*8-9,0,j*8+7,13],cream)
     })
     hit(i?'reset':'step',i?'Rewind to start':'Move by one punch',-6,ypos-43,110,86)
   }
 }
 function inkStamp(n){
   // Faded corner vignettes wired into each tiny stage.
   const t=n/Math.max(1,chart.marks.length),line='#254945',lamp=n?'#cc7833':line
   const p=(...a)=>stroke(a,line,3),area=(...a)=>poly(a,line)
   switch(D.page){
    case 0:
     p(-34,-17,-31,4,-11,4,-8,20);p(-29,5,-29,20)
     p(7,19,21,19);p(14,19,14,-7)
     poly([1,-5,8,-21,20,-21,28,-5],lamp)
     if(n)for(let i=0;i<4;i++)stroke([6+i*6,-1,(i-2)*14,7+12*t],gold,3)
     break
    case 1:
     p(-42,16,-42,-16,43,-14,43,17)
     for(let i=0;i<3;i++)withPose(-30+i*28*(1-.65*t),-12,0,()=>area(-10,4,-4,1,0,4,5,1,10,5,7,10,5,8,6,24,-5,24,-5,9,-8,11))
     break
    case 2:case 9:
     p(-24,-18,15,-18);p(-24,-21,-24,16)
     withPose(3,-13,t*.83,()=>{
       poly([-16,16,-11,10,-10,4,-6,-1,-2,-3,-1,-10,4,-10,5,-3,10,4,12,11,16,16],lamp)
       circle(0,19,3,line)
     })
     break
    case 3:case 13:
     withPose(-10+t*20,0,.06,()=>{
       area(-34,0,35,-3,24,9,-19,11)
       if(D.page===3){
         area(-19,-2,-19,-12,15,-11,14,-2)
         p(-12,-9,-13,-17,8,-17,8,-12)
       }else p(-17,-4,3,-20,6,-5)
     })
     p(-41,17,-26,15,-9,18,4,16,27,18,44,15)
     break
    case 4:case 10:
     withPose(-14+22*t,0,0,()=>{
       p(-31,-20,-23,-20,-20,6,23,6,25,-15)
       for(const u of [-12,15])circle(u,14,6,null,line,3)
       for(let i=0;i<3;i++)plate(-15+i,-2-i*7,30-i*2,5,1,line)
     })
     break
    case 5:
     withPose(10*t,0,-t*.42,()=>{
       area(-15,6,-34,-5,-18,-6,-3,4,13,-4,24,-5,30,-2,22,3,17,10,6,15,-5,15)
       area(-4,6,-24,-17,-3,-12,11,6);circle(20,-2,1.6,paper)
     })
     break
    case 6:case 12:
     p(-33,-18,-33,15,-19,15,-19,-18,33,-18,33,19)
     p(-28,-12,-19,-12,-23,-4,-31,-4,-31,4,-21,4)
     plate(-4,6-23*t,27,16,1,line)
     break
    case 7:
     for(const u of [-28,28])area(u-12,15,u-12,-10,u,-21,u+12,-10,u+12,15)
     p(-22,19,-22,22,22,22,22,19)
     plate(-15+23*t,9,9,8,0,line)
     break
    case 8:
     for(const d of [-1,1])withPose(d*22,0,0,()=>{
       c.scale(d,1);circle(0,-16,5,line)
       p(0,-9,0,4,-8,18);p(0,4,8,19-11*t)
       p(-16,6-18*t,0,-6,14,-2+9*t)
     })
     break
    case 11:
     circle(0,-3,18,line);circle(11-22*t,-6,14,'#ebcf99')
     p(-30,-14,-30,-6);p(-34,-10,-26,-10);p(27,4,27,12);p(23,8,31,8)
     break
    default:
     for(let i=0;i<7;i++){
       const x=i*12-35,y=Math.sin(i+.7)*6+12-14*t
       p(x,-18,x,y);circle(x,y+3,3,lamp)
     }
   }
 }
 function letterDraw(){
   withPose(180,199,.052,()=>{
     shade(4,9,12);rag(-154,-171,308,365,'#bb9d69');shade(0,0,0)
   })
   withPose(179,198,.014,()=>{
     rag(-162,-176,322,367,'#ad9c69');rag(-164,-174,327,370,'#d6cbab')
   })
   withPose(178,196,-.05,()=>{
     shade(5,8,7);rag(-165,-179,330,375,band(-186,390,linen));shade(0,0,0)
     grit(-165,-182,330,376,820,1.5)
     // Blue pencil ruling, deckle fibres and the shadow of a brief fold.
     for(let i=0;i<6;i++)stroke([-157,-20+i*24,157,-19+i*24],'#29777b23',1)
     stroke([-147,-174,-148,186],'#b17c6340',1.3)
     stroke([-164,12,-32,9,157,15],'#605a421d',2)
     stroke([-164,14,-32,12,157,17],'#fffdf08d',2)
     for(let i=0;i<90;i++){
       const x=rng()*313-158, y=rng()*349-167
       stroke([x,y,x+1+14*rng(),y+2*rng()-1],'#8364522c',.8)
     }
     c.fillStyle='#7d402609';c.fillRect(-160,12,320,106)
     type((D.page===last?'Free spool':String(D.page+1).padStart(2,'0')+'  /  '+last)+(D.loans[D.page]?'   •   Lent':''),0,-134,20,oxide,'WharfMono',600,'center',182)
     type(chart.name,0,-87,40,ink,'Voice',700,'center',285)
     lines(chart.wish,-139,-43,280,mobile?23:22,24,ink,'WharfText')
     type('~ '+chart.by,133,101,28,oxide,'Voice',700,'right',135)
     withPose(-94,96,-.064,()=>inkStamp((pending?.before||machine).lit.length))
     // Fold the end of a phosphor bronze clip over two steel spring leaves.
     shade(2,5,4,'#261b1666')
     plate(-40,-192,80,34,5,band(-192,35,['#364743','#303937','#9f884e']),ink,1.5)
     shade(0,0,0)
     for(const j of [-1,1]){
       screw(32*j,-180,5.5)
       plate(12*j-6,-188,12,31,3,alloy(12*j,6,steel),'#263030',1)
     }
     plate(-28,-176,56,15,5,band(-176,15,['#875f32','#fbdfa1','#ab8149','#5c462d']),'#342c20',1.25)
     for(let i=0;i<8;i++)stroke([-9+2.6*i,-176,-8+2.6*i,-162],i%2?'#493326':'#ba9d60',1.5)
     poly([-16,-162,16,-162,19,-154,-19,-154],band(-162,9,['#6e6d54','#c6bd93','#7a653f']),ink,1.1)
     stroke([-15,-156,12,-156],'#f6dfab',1.15)

   })
   hit('prev','Previous letter, or free spool',8,24,72,81)
   stroke([51,46,34,61,52,75],ink,4)
   hit('next','Next letter',279,24,74,81)
   stroke([302,39,320,53,306,69],ink,4)
   if(D.mirror)tab('original','Return to the original draft',36,320,282,68,'My original',ink,cream,.016)
   else if((machine.done&&!pending)||(D.page===last&&(pending?.before||machine).n&&!auto))tab('lend','Lend a copy to the neighborhood',38,319,276,66,'Lend a copy',teal,cream,.02)
   else {
     const tip=lit('hint')?314:334
     poly([224,390,338,tip-4,337,388],'#91673d')
     poly([224,390,338,tip-4,332,390],band(330,55,['#776d56','#c4af83','#d9cc9e']))
     shade(1,4,6,'#33271677')
     poly([224,390,337,tip-5,253,tip+9],band(329,61,['#a39f84','#f7f1d9','#d0d1b7']),'#d7d3b7',1)
     shade(0,0,0)
     stroke([229,387,286,357,335,tip-5],'#fcfae0',1)
     c.beginPath();c.arc(189,359,12,0,TAU);finish(null,teal,2)
     stroke([184,359,190,353,196,359,190,353,190,366],teal,2.5)
     stroke([205,360,245,349,238,347,245,349,242,354],teal,2)
     hit('hint','Lift flap for fittings and pattern',51,316,273,76)
   }
 }
 function header(){
   type(report(),458,590,mobile?28:23,'#f7e6b4','WharfText',600,'center',545)
   withPose(73,588-(lit('drawer')?2:0),-.033,()=>{
     stroke([-19,-2,-17,11,17,11,19,-2,-19,-2,-16,-11,16,-11,19,-2],paper,2.8)
     stroke([-5,2,-3,6,5,6,7,2],gold,2.6)
   })
   hit('drawer','Open archive drawer',15,555,116,66)
   type('?',852,588-(lit('help')?2:0),34,paper,'Voice',700)
   hit('help','How to run a belt',801,555,103,66)
 }
 function fitLine(title,text,y){
   type(title,10,y,30,oxide,'Voice',700,'left')
   return lines(text,10,y+33,630,24,28)
 }
 function flap(){
   c.fillStyle='#061419b3';c.fillRect(0,0,W,H)
   const s=mobile?1.285:1.1
   Ox=(W-686*s)/2;Oy=(H-710*s)/2
   regions=[]
   const titles={help:'Tin Fin',drawer:'The drawer',hint:chart.name,loan:'On loan'}
   withPose(Ox,Oy,0,()=>{
     c.scale(s,s)
     withPose(342,360,.026,()=>{
       shade(12,13,16)
       rag(-338,-341,679,691,'#87633c')
       shade(0,0,0)
     })
     rag(-2,10,683,691,band(10,690,linen))
     grit(0,10,680,690,1770,3)
     type(titles[layer],30,66,60,ink,'Pier',400,'left',430)
     tab('back','Close note',505,32,144,66,'Close',ink,cream,.037)
     c.translate(20,0)
     if(layer==='help'){
       fitLine('Splice a belt','Tap the four dies below the fish to add moves. Each one turns relative to its nose, then takes one step. The belt repeats.',132)
       fitLine('Watch the wire','Chalk dots preview the first pass. Wind to run it, or Step once. Light each number in turn. A cork cross blocks the way.',300)
       fitLine('Borrow the idea','Tap a punch to replace it, or drag to move it. Letters keep separate drafts. Try Free spool before letter one.',466)
       type('S L R U  ·  fit a move      Space  ·  wind      Enter  ·  step',316,618,20,oxide,'WharfMono',600,'center',612)
       tab('hint','See this letter’s mechanics',170,633,293,60,'Under the flap',teal,cream,.013)
     }else if(layer==='hint'){
       fitLine(D.mirror?'Returned from the back stairs':'A pencil note',D.page===last?'Tap any pin to change its fitting. Your wire can wander, snag or run in circles. Lend a working length after one step.':'Start facing '+dirs[chart.dir]+'. Light the numbered lamps from 1 to '+chart.marks.length+'. '+(D.mirror?'The fish reads bends in reverse.':'The belt loops after its last punch.'),136)
       let y=288
       const detail=(title,txt)=>{type(title,12,y,26,oxide,'Voice',700,'left');type(txt,151,y,23,ink,'WharfText',500,'left',465);y+=45}
       detail('Cross','A stopper. Turn before it.')
       if(chart.cams.length||D.page===last)detail('Gear','Turns the fish right as it arrives.')
       if(chart.swaps.length||D.page===last)detail('Diamond','Swaps left and right until the next one.')
       if(chart.tubes.length)detail('Ring','Emerges at the twin ring, facing the same way.')
       if(D.page!==last){
         const pat=D.mirror?swapped(D.loans[D.page].s):chart.sample
         if(!hint)tab('peek','See an optional sample',102,505,422,74,'Unfold a rubbing',teal,cream,-.02)
         else{
           type('A neighbor used this belt',315,504,27,ink,'WharfText')
           for(let i=0;i<pat.length;i++)flag(pat[i],315+(i-(pat.length-1)/2)*73,570,33)
           tab('try','Install sample, undo to restore old belt',166,616,298,67,'Fit this pattern',teal,cream,-.01)
         }
       }else{
         tab('blank','Remove all free spool fittings',125,542,389,71,'Clear the brass pins',ink,cream)
       }
     }else if(layer==='loan'){
       fitLine('A tracing leaves the shop','The neighbor kept a rubbing. Your own machine and belt stay here.',149)
       const loan=D.loans[D.page].s
       for(let i=0;i<loan.length;i++)flag(loan[i],315+(i-(loan.length-1)/2)*73,294,33)
       lines('“'+chart.reply+'”',33,393,560,40,47,oxide,'Voice',700)
       lines('After your next visit or another loan, look in the drawer for a left-handed copy.',13,551,611,25,31)
       tab('next','Next letter',181,614,300,70,'Next letter',teal,cream)
     }else{
       const a=Object.keys(D.loans).map(Number).sort((a,b)=>D.loans[b].issued-D.loans[a].issued)
       const gifts=Object.keys(kit).filter(k=>api.has(k))
       const count=Math.max(1,Math.ceil((a.length+gifts.length)/4));drawerPage=Math.min(drawerPage,count-1)
       if(!a.length&&!gifts.length)fitLine('One loose screw','Lend a working belt. Next time you come in, somebody may have left a copy for the other end of town.',160)
       ;[...a,...gifts].slice(drawerPage*4,drawerPage*4+4).forEach((id,i)=>{
         const y=140+i*93
         if(typeof id==='number'){
           const a=D.loans[id]
           const returned=a.visit<D.visits||a.issued<D.issued
           type(mail[id].name,6,y,28,ink,'WharfText',700,'left',292)
           type(a.s,8,y+33,25,oxide,'WharfMono',600,'left')
           tab('paste'+id,'Copy into current belt',303,y-17,148,68,'Copy',ink,cream)
           if(returned)tab('mirror'+id,'Try the return copy in a new draft',456,y-17,174,68,'Borrow',teal,cream,.02)
         }else{
           type(notes[id],8,y+13,26,oxide,'Voice',700,'left',382)
           tab('gift'+id,'Try '+notes[id],422,y-18,199,65,'Trace',teal,cream)
         }
       })
       if(count>1){
         tab('earlier','Previous page',148,495,120,52,'‹',ink,cream)
         type((drawerPage+1)+' / '+count,325,523,25,ink,'WharfMono')
         tab('later','Next page',381,495,120,52,'›',ink,cream)
       }
       type('Copy into this belt. Borrow opens a left-handed draft.',317,569,23,ink,'WharfText',500,'center',616)
       tab('free','Open Free spool',-4,606,191,65,'Free spool',teal,cream)
       tab('empty','Clear all punches',194,606,164,65,'New belt',ink,cream,.01)
       if(D.good?.[D.page]&&!D.mirror)tab('best','Restore last good belt',366,606,261,65,'Last working belt',ink,cream)
       else tab('try','Use the sample',366,606,261,65,'Sample',ink,cream)
     }
   })
   for(const r of regions){
     r.x=Ox+(r.x-Ox+(r.id==='back'?0:20))*s
     r.y=Oy+(r.y-Oy)*s
     r.w*=s;r.h*=s
   }
   Ox=Oy=0
 }
 function switchLetter(i,mirror=false){
   D.page=(i+mail.length)%mail.length;D.mirror=mirror
   cursor=-1;undo=[];chart=arrangement();D.benchSeed=chart.seed;rewind()
   api.save();play('page')
 }
 function act(id){
   if(stopped)return
   if(id!=='exit')land()
   const n=parseInt(id.replace(/\D/g,''),10),wasLayer=layer
   layer=''
   if(id==='exit'){api.exit();return}
   else if(id==='next'||id==='prev')switchLetter(D.page+(id==='next'?1:-1))
   else if(id==='original')switchLetter(D.page)
   else if(id==='free')switchLetter(last)
   else if(id==='reset'){rewind();cursor=-1;play('undo')}
   else if(id==='lend')lend()
   else if(id==='wind'||id==='step'){
      cursor=-1
      if(id==='step'){auto=false;step(performance.now())}
      else if(auto)auto=false
      else{
        if(machine.stop)rewind()
        if(!tape())status='Fit a piece first.'
        else{auto=true;play('wind');step(performance.now())}
      }
   }
   else if(id==='drawer'||id==='help'||id==='hint'||id==='peek'){
      auto=false;layer=id==='peek'?'hint':id;drawerPage=0;hint=id==='peek';play('unfold')
   }
   else if(id==='earlier'||id==='later'){
      layer='drawer';const count=Math.ceil((Object.keys(D.loans).length+Object.keys(kit).filter(k=>api.has(k)).length)/4)
      drawerPage=(drawerPage+(id==='later'?1:-1)+count)%count;play('page')
   }
   else if(id==='undo'){
      const prev=undo.pop()
      if(prev){
        D.work[draftID()]=prev[0];cursor=prev[1];D.free=prev[2];chart=arrangement()
        rewind('Undone.');play('undo');api.save()
      }else{auto=false;status='First draft.'}
   }
   else if(id==='back')play('paperClose')
   else if(id.startsWith('slot')){
      cursor=n===cursor?-1:n;auto=false;play('lift')
      rewind(cursor<0?'The next punch goes at the end.':'Punch '+(cursor+1)+' · choose a replacement below.')
   }
   else if(id.startsWith('tool')){
      const s=tape(),ch=id.slice(-1)
      if(cursor===-1&&s.length>=8){rewind('Belt full. Tap a punch to replace it.');play('jam')}
      else{set(cursor<0?s+ch:s.slice(0,cursor)+ch+s.slice(cursor+1));play('fit')}
   }else if(id==='cut'){
      const i=cursor===-1?tape().length-1:cursor
      if(i>=0){set(tape().slice(0,i)+tape().slice(i+1));play('switch')}
   }else if(id==='blank'){
      undo.push([tape(),cursor,copy(D.free)])
      D.free={dir:0,marks:[],blocks:[],cams:[],swaps:[]};chart=arrangement();rewind();api.save();play('undo')
   }else if(id==='try'||id==='best'||id==='empty'||id.startsWith('paste')||id.startsWith('gift')){
      const s=id==='best'?D.good[D.page]:id==='empty'?'':id==='try'?(D.mirror?swapped(D.loans[D.page].s):chart.sample):id.startsWith('gift')?kit[id.slice(4)]:D.loans[n].s
      set(s,'Fitted.');play('borrow')
   }else if(id.startsWith('mirror'))switchLetter(n,true)
   else if(id.startsWith('pin'))pin(n)
   draw()
   if(wasLayer!==layer)box.focus({preventScroll:true})
 }
 function sync(){
   const key=regions.map(r=>r.id+'|'+r.title).join('/')
   if(key!==oldKey&&!drag){
     const focus=document.activeElement?.dataset?.tf
     oldKey=key
     keys.replaceChildren()
     for(const r of regions){
       const b=document.createElement('button')
       b.type='button';b.setAttribute('aria-label',r.title);b.dataset.tf=r.id
       if(r.dragging)b.className='tfDrag'
       Object.assign(b.style,{left:(r.x*100/W)+'%',top:(r.y*100/H)+'%',width:(r.w*100/W)+'%',height:(r.h*100/H)+'%'})
       keys.append(b)
       if(r.id===focus)b.focus({preventScroll:true})
     }
     if(focus&&!box.contains(document.activeElement))box.focus({preventScroll:true})
   }
   const s=layer?({loan:chart.reply,drawer:'Belt archive',help:'Fit punches. The belt repeats. Each turns relative to the fish, then advances one step. Light lamps in order.',hint:hint?glyph(D.mirror?swapped(D.loans[D.page].s):chart.sample):chart.wish})[layer]:chart.name+'. '+chart.wish+' '+report()+' '+glyph(tape())+'. '+[machine.at%7+1,Math.floor(machine.at/7)+1].join(',')+' facing '+dirs[machine.d]+'. '+chart.marks.map((p,i)=>'Lamp '+(i+1)+' at '+(p%7+1)+','+(Math.floor(p/7)+1)).join('. ')
   if(read.textContent!==s)read.textContent=s
 }
 function draw(now=performance.now()){
   if(stopped||!W)return
   regions=[];seed=11
   c.clearRect(0,0,W,H);c.drawImage(cache,0,0,W,H)
   const u=pending?Math.min(1,Math.max(0,(now-began)/216)):1
   const f=u*u*(3-2*u)
   if(u===1)land()
   area('chart',()=>{header();chartDraw(f)});area('belt',()=>beltDraw(f));area('letter',letterDraw);area('handle',()=>handleDraw(f))
   if(layer)flap()
   if(drag?.moved&&drag.id!=='wind'){
     const s=drag.id.startsWith('tool')?drag.id.slice(-1):tape()[+drag.id.slice(4)]
     if(s)flag(s,drag.x,drag.y,40,-.16)
   }
   sync()
   if((auto||f<1)&&!animated)animated=requestAnimationFrame(loop)
 }
 function loop(t){
   animated=0
   if(stopped)return
   if(auto&&t-began>416)step(t)
   draw(t)
 }
 function size(){
   if(stopped)return
   seed=351
   const w=shop.clientWidth,h=shop.clientHeight
   if(!w||!h)return
   mobile=w/h<1.00
   const reach=mobile?Math.round(Math.max(0,Math.min((h/w-1.55)*415,241))):0
   W=mobile?970:1360;H=mobile?1492+reach:868
   scale=Math.min(w/W,h/H)
   if(scale<.305)scale=Math.min(.305,w/W)
   dpr=Math.max(.68,Math.min(2.1,devicePixelRatio*scale))
   box.style.width=(scale*W)+'px';box.style.height=(scale*H)+'px'
   for(const el of [canvas,cache]){
      el.width=Math.floor(W*dpr);el.height=Math.floor(H*dpr)
      c=el.getContext('2d');c.scale(dpr,dpr);c.lineJoin=c.lineCap='round'
   }
   spots=mobile?
    {chart:[8,38,1.02,1+reach*.00099,0,0],belt:[16,677+reach*.616,1.17,1.05+reach*.00085,-.012,0],
     letter:[38,886+reach*.766,1.34,1.32+reach*.00053,-.022,.012],handle:[545,978+reach*.795,1.06,1.07+reach*.00052,.021,.023]}:
    {chart:[14,-1,1,1,0,0],letter:[927,77,1.033,1.021,.04,.023],handle:[957,513,.99,.949,.031,.026],belt:[20,634,1.16,.936,-.026,-.003]}
   roomDraw()
   c=cache.getContext('2d');seed=351
   base()
   c=canvas.getContext('2d');oldKey='';draw()
 }
 function coords(e){
    const a=canvas.getBoundingClientRect()
    return [(e.clientX-a.left)*W/a.width,(e.clientY-a.top)*H/a.height]
 }
 // Only move the part under a real pointer. Nothing pulses by itself.
 function hover(id){
   if(interest===id||api.reduce||stopped)return
   interest=id
   if(!drag)draw()
 }
 keys.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!drag)hover(e.target.dataset.tf||'')})
 keys.addEventListener('pointerleave',()=>hover(''))
 let ignoreAt=-999
 keys.addEventListener('pointerdown',e=>{
   ignoreAt=-999
   const id=e.target.dataset.tf
   if(e.isPrimary&&e.button===0)touch(id)
   if(!id||!e.isPrimary||e.button!==0||!e.target.classList.contains('tfDrag'))return
   const [x,y]=coords(e)
   drag={id,px:x,py:y,x,y,index:e.pointerId,moved:false}
   e.target.setPointerCapture(e.pointerId)
 })
 keys.addEventListener('pointermove',e=>{
   if(!drag||drag.index!==e.pointerId)return
   const [x,y]=coords(e),d=drag
   if(!d.moved&&Math.hypot(x-d.px,y-d.py)<10)return
   d.moved=true;d.x=x;d.y=y
   if(d.id==='wind'){
     auto=false
     const [X,Y]=local('handle',x,y),[p,q]=local('handle',d.px,d.py)
     const a=Math.atan2(Y-135,X-225),b=Math.atan2(q-135,p-225)
     if(Math.min(Math.abs(a-b),TAU-Math.abs(a-b))>PI/8){
       if(!machine.stop||!d.turned)step(performance.now(),Math.sin(a-b)<0?1:-1)
       d.turned=true;d.px=x;d.py=y
     }
   }
   draw()
 })
 keys.addEventListener('pointercancel',()=>{drag=null;draw()})
 keys.addEventListener('pointerup',e=>{
   if(!drag||drag.index!==e.pointerId)return
   const d=drag;drag=null
   if(!d.moved){draw();return}
   ignoreAt=performance.now()
   const [x,y]=local('belt',...coords(e)),i=Math.floor((x-39)/90)
   if(d.id!=='wind'&&y>-15&&y<98&&i>=0&&i<8){
      const s=tape().split('')
      if(d.id.startsWith('tool'))s.splice(Math.min(i,s.length),1,d.id.slice(-1))
      else s.splice(i,0,...s.splice(+d.id.slice(4),1))
      set(s.join(''));play('fit')
   }
   draw()
 })
 keys.addEventListener('click',e=>{
   if(e.detail&&performance.now()-ignoreAt<255)return
   if(e.target.dataset.tf)act(e.target.dataset.tf)
 })
 function keydown(e){
   if(stopped||e.ctrlKey||e.metaKey||e.altKey)return
   const k=e.key.toLowerCase()
   if((k==='enter'||k===' ')&&e.target.matches('button'))return
   const id=k==='escape'?(layer?'back':'exit'):layer?'':({s:'toolS',l:'toolL',r:'toolR',u:'toolU',z:'undo',backspace:'cut',enter:'step',' ':'wind',arrowleft:'prev',arrowright:'next',h:'help',d:'drawer'})[k]
   if(id){e.preventDefault();e.stopPropagation();if(!e.repeat){touch(id);act(id)}}
 }
 window.addEventListener('keydown',keydown,true)
 const observer=new ResizeObserver(size)
 observer.observe(shop);size()
 box.focus({preventScroll:true})
 document.fonts.ready.then(size)
 return ()=>{stopped=true;clearTimeout(pressTimer);observer.disconnect();cancelAnimationFrame(animated);window.removeEventListener('keydown',keydown,true);shop.remove()}
}

// The bench seen from the street. The shuttle, lost tooth, biscuit-tin
// patch and scuffed blue fin have the same handedness as the close view.
function paintClubFish(H,p){
 const {group:G,box:B,ball:E,torus:O,face:F,cyl:C,rod:R,sign:S,move:M}=H
 const ink='#152937',gold='#c49d62',light='#ead6ab',rust='#8a482d',copper='#b66843',slate='#517e84',cream='#e9e7d3'
 const pi=Math.PI,tau=pi*2
 const joint=(...a)=>M(G(...a),()=>{})
 const body=joint(p,0,.94,0)
 const disc=(g,x,y,z,r,d,c,n=14)=>{C(g,x,y,z,r,r,d,c,n).rotation.x=pi/2}
 const nut=(g,x,y,z,r,t)=>{
   disc(g,x,y,z,r,.02,light,6)
   B(g,x,y,z+.012,r*1.45,r*.26,.004,ink).rotation.z=t
 }
 // Tilted reservoir, real brass tacks and the copper guide wire.
 const chart=G(body,-.333,.219,-.132)
 chart.rotation.x=-1.12
 B(chart,0,0,0,1.814,1.124,.099,ink)
 B(chart,0,0,.057,1.776,1.084,.025,gold)
 B(chart,0,0,.077,1.731,1.044,.021,'#286d6b')
 // At street distance the basin is still a set of solids. Roofs sit above
 // the back lip; the striped beacon and low launch occupy gaps between tacks.
 for(const s of [-1,1])B(body,-.333+s*.803,.652,-.586,.044,.31,.048,'#274140')
 const lintel=G(body,-.333,.863,-.591)
 B(lintel,0,0,0,1.819,.254,.078,'#24514e')
 B(lintel,0,0,.042,1.756,.201,.009,gold)
 B(lintel,0,0,.048,1.736,.185,.008,ink)
 S(lintel,0,.007,.055,.82,.15,(c,w,h)=>{
   c.fillStyle=ink;c.fillRect(0,0,w,h)
   c.font='92px Pier,WharfText';c.fillStyle='#fce4ab'
   c.textAlign='center';c.textBaseline='middle';c.fillText('TIN   FIN',w/2,h*.51,w*.81)
 },540,106)
 for(const s of [-1,1]){
   for(let n=0;n<3;n++)disc(lintel,s*(.392+n*.046),0,.052,.014,.019,light,7)
   for(let n=0;n<7;n++)B(lintel,s*(.547+n*.04),0,.055,.016,.087,.008,'#446661').rotation.z=-.23
   nut(lintel,s*.827,0,.052,.021,.53)
 }
 function hut(g,x,y,z,n,h,w=.103){
   const loc=G(g,x,y,z)
   B(loc,0,h/2,0,w,h,.082,[light,'#9db3a0','#d1966b'][n%3])
   B(loc,0,h,.001,w+.011,.015,.096,[slate,rust,'#5f7766'][n%3])
   for(const k of [-1,1])B(loc,k*w*.208,h*.565,.042,w*.28,h*.348,.004,(n+k)%4?ink:'#ffda84')
   if(n%3===0)B(loc,0,h*.268,.048,w*.98,.011,.027,'#b25136')
 }
 for(let i=0;i<14;i++)hut(body,-1.112+i*.118,.495,-.49,i,.102+.027*(i*7%4))
 for(let k=0;k<7;k++){
   const [x,y]=[[.47,.55],[4.5,.5],[2.5,1.5],[.5,2.5],[3.5,2.53],[1.48,3.54],[4.51,3.53]][k]
   const islet=G(chart,(x-3)*.244,(2-y)*.207,.09)
   islet.rotation.x=1.12
   C(islet,0,.004,0,.069,.074,.019,'#726e54',7)
   B(islet,.053,.017,0,.036,.018,.104,'#b18a52')
   hut(islet,-.012,.008,0,k,.073+(k%3)*.009,.077)
   if(k===1||k===3){
      C(islet,.039,.067,0,.015,.021,.116,cream,8)
      C(islet,.039,.083,0,.02,.022,.028,'#a4442b',8)
      C(islet,.039,.135,0,.002,.028,.022,'#ac4a2e',8)
   }
 }
 for(const [x,y] of [[3.49,.47],[1.47,1.5],[4.6,2.5],[5.46,3.47]]){
   const boat=G(chart,(x-3)*.244,(2-y)*.207,.097)
   boat.rotation.x=1.12
   B(boat,-.017,.008,0,.123,.027,.046,'#ad4b30')
   F(boat,[[.043,.022,-.023],[.089,.022,0],[.043,.022,.023]],gold)
   B(boat,-.03,.032,0,.063,.024,.038,cream)
   B(boat,-.03,.045,0,.069,.008,.043,slate)
 }
 for(let k=-3;k<=3;k++){
   R(chart,[k*.244,-.42,.09],[k*.244,.42,.09],.006,slate,4)
   for(let j=-2;j<=2;j++){
     if(k===-3)R(chart,[-.732,j*.207,.09],[.732,j*.207,.09],.006,slate,4)
     disc(chart,k*.244,j*.207,.097,.028,.024,gold,7)
   }
 }
 for(let k of [-1,1])for(let j of [-1,1])nut(chart,k*.827,j*.476,.103,.033,k+.85*j)
 // Connecting rod, seat and curved wire skids support the shuttle above the pins.
 C(body,-.329,.305,.115,.044,.065,.161,ink,8)
 C(body,-.329,.315,.115,.069,.068,.048,light,8)
 R(body,[-.31,.34,.03],[.716,.344,.055],.018,rust)
 const fish=joint(body,-.326,.532,.1)
 fish.rotation.x=-.28;fish.scale.setScalar(.766)
 const fin=joint(fish,-.346,0,0)
 for(const k of [-1,1]){
   F(fin,[[.096,0,0],[-.297,k*.239,0],[-.21,k*.022,.044],[-.26,-k*.049,0]],gold)
   F(fin,[[.031,0,.017],[-.26,k*.202,.024],[-.146,k*.033,.059]],rust)
   R(fin,[0,.01,.042],[-.226,k*.142,.046],.009,light,4)
 }
 F(fish,[[-.265,.11,0],[-.308,.337,0],[.022,.285,0],[.093,.123,0]],gold)
 F(fish,[[-.257,.007,0],[-.28,-.28,0],[.065,-.111,0]],gold)
 for(let i=0;i<4;i++)R(fish,[-.208+i*.059,.139,.034],[-.276+i*.082,.316-i*.012,.027],.009,rust,4)
 E(fish,-.065,.005,0,.363,.21,.156,copper,22)
 // Cold oxide only in the grooves. The same sections of the ribs
 // are polished by the brass shuttle every time the fish is lifted.
 for(let j=0;j<4;j++){
   const x=-.264+j*.076
   for(let k=-2;k<=2;k++){
     const y=.061*k+.017*(j%2)
     const z=.156*Math.sqrt(1-((x+.065)/.363)**2-((y-.005)/.21)**2)
     if(!Number.isFinite(z))continue
     const t=G(fish,x,y,z+.003)
     t.rotation.x=-1.25*y/.21; t.rotation.y=.62*(x+.065)/.363
     R(t,[-.005,-.013,0],[.006,.006,.001],.004,k===2?light:'#487072',4)
     R(t,[.006,.006,.001],[.021,.013,0],.004,k===2?light:rust,4)
   }
 }
 for(let i=0;i<4;i++){
   const m=G(fish,-.286+i*.077,0,0)
   m.rotation.y=pi/2;m.rotation.x=-.163;m.scale.set(.745,1,1)
   const r=[.168,.191,.209,.212][i]
   O(m,0,0,0,r,.016,rust,14)
   O(m,0,0,-.014,r,.01,light,14)
 }
 // Tarnished brass scales with offset punched dimples and a broken highlight.
 for(let j=0;j<4;j++){
   const x=-.254+j*.076
   for(let k=-1;k<=1;k++){
     const y=k*.077+.016*(j%2)
     const z=.156*Math.sqrt(1-((x+.065)/.363)**2-((y-.005)/.21)**2)
     E(fish,x,y,z,.014,.014,.007,rust,5)
     E(fish,x+.002,y+.005,z+.003,.01,.009,.007,light,5)
   }
 }
 E(fish,.147,0,0,.226,.196,.158,gold,24)
 // Three short jet-cut gills, brass edges rolled around each slot.
 for(let i=0;i<3;i++){
   const x=.236+.028*i,y=-.026+i*.005
   const z=.158*Math.sqrt(1-((x-.147)/.226)**2-(y/.196)**2)
   const g=G(fish,x,y,z+.002);g.rotation.y=.54*(x-.147)/.15
   R(g,[.003,.026,0],[-.008,-.018,0],.008,'#684831',6)
   R(g,[.012,.021,0],[.002,-.018,0],.004,light,5)
 }
 for(const k of [-1,1]){
   disc(fish,.182,.057,.135*k,.095,.041,ink)
   O(fish,.182,.057,.161*k,.088,.009,light,14)
   E(fish,.183,.058,.159*k,.057,.057,.007,'#203c4a',14)
   E(fish,.186,.055,.165*k,.046,.046,.011,'#0a2029',12)
   E(fish,.211,.081,.176*k,.023,.023,.007,cream,9)
   E(fish,.16,.032,.173*k,.009,.008,.004,slate,6)
   R(fish,[.068,.13,.135*k],[.013,0,.168*k],.012,rust)
   R(fish,[.014,-.009,.168*k],[.089,-.146,.1*k],.012,rust)
 }
 for(let i=0;i<6;i++){
   const x=.082+i*.033,y=-.086-.013*Math.sin(i*.73)
   const z=.158*Math.sqrt(1-((x-.147)/.226)**2-(y/.196)**2)
   disc(fish,x,y,z+.007,.009,.008,rust,6)
 }
 R(fish,[.098,-.067,.147],[.133,-.073,.148],.004,light,4)
 R(fish,[.16,-.075,.147],[.204,-.079,.139],.004,light,4)
 for(const k of [-1,1])F(fish,[[.302,.065,k*.052],[.482,0,.013],[.302,-.074,k*.052]],light)
 R(fish,[.307,-.006,.063],[.468,-.006,.015],.008,'#783c2a')
 // The tail pivots on the same slotted screw as in the close view.
 // A spring sits in a shallow aperture between the last two copper ribs.
 disc(fish,-.315,0,.106,.05,.027,ink,10)
 nut(fish,-.315,0,.122,.038,.44)
 R(fish,[-.286,-.066,.124],[-.117,-.102,.141],.023,ink,6)
 for(let k=0;k<5;k++){
   const x=-.262+k*.03,y=-.071-k*.006,z=.138+k*.004
   R(fish,[x-.01,y-.02,z],[x+.01,y+.021,z],.006,light,4)
 }
 const paddle=joint(fish,-.036,-.046,.166)
 F(paddle,[[.027,.023,0],[-.244,-.108,0],[-.107,-.193,.006],[.042,-.054,.007]],slate)
 R(paddle,[-.244,-.109,.009],[-.107,-.193,.014],.014,cream)
 for(let k=0;k<3;k++)R(paddle,[-.037,-.043,.01],[-.196+.039*k,-.108-.023*k,.014],.004,light,4)
 nut(paddle,0,0,.017,.036,.39)
 // One tooth is missing. The mismatched nut holds a blue scrap over it.
 const axle=G(body,.984,.432,-.012)
 axle.rotation.x=-.35;axle.scale.setScalar(.912)
 const wheel=joint(axle)
 disc(wheel,0,0,0,.348,.106,ink,28)
 O(wheel,0,0,.065,.308,.044,gold,28)
 for(let j=0;j<16;j++){
   const part=G(wheel);part.rotation.z=tau*j/16
   if(j!==2)B(part,0,.366,0,.072,.077,.077,j%2?gold:light)
   else {B(part,0,.342,.115,.112,.085,.015,slate).rotation.z=.16;nut(part,-.011,.344,.128,.023,.18)}
   if(j!==2){
     B(part,0,.332,.096,.04,.012,.006,light).rotation.z=.1
     disc(part,0,.302,.112,.013,.013,rust,6)
   }
   if(j%2===0)R(part,[0,0,.065],[0,.288,.065],.023,gold,6)
 }
 // A salvaged spool guides the cord under the rim of the punched drum.
 // The two groove tangencies share their proportions with handleDraw.
 const spacing=.646,rr=.26,rr2=.132,offset=.146
 const core=joint(axle,-spacing,0,0),patina='#34787b'
 B(axle,-.504,-.018,-.064,.491,.105,.081,ink)
 B(axle,-.645,-.077,-.036,.061,.23,.068,slate)
 disc(core,0,0,.034,.052,.193,copper,10)
 disc(core,0,0,.101,.149,.045,ink,24)
 O(core,0,0,.12,.138,.016,slate,24)
 O(core,0,0,.134,.11,.011,patina,24)
 for(let i=0;i<6;i++){
   const spoke=G(core); spoke.rotation.z=i*tau/6
   B(spoke,0,.07,.129,.034,.102,.027,patina)
   B(spoke,-.011,.076,.144,.008,.08,.004,slate)
   disc(spoke,0,.103,.146,.008,.008,light,6)
 }
 B(core,0,.135,.169,.018,.024,.006,cream)
 disc(core,0,0,.15,.053,.028,gold,12)
 nut(core,0,0,.168,.027,.41)
 // The front and back runs have separate planes and never cut the crank.
 function flax(lo,hi,segments,dark=false){
   R(axle,lo,hi,.0125,dark?'#bc965e':'#e3cca3',6)
   for(let j=0;j<segments;j++){
     const pt=u=>lo.map((v,i)=>v+(hi[i]-v)*u)
     R(axle,pt((j+.21)/segments),pt((j+.46)/segments),.0129,'#8c5c37',5)
   }
 }
 const angle=Math.acos((rr+rr2)/spacing)
 const arc=(x,r,from,to,steps)=>{
   const pts=[]
   for(let i=0;i<=steps;i++){
     const a=from+(to-from)*i/steps
     pts.push([x+r*Math.cos(a),r*Math.sin(a),offset+.017*(1-2*i/steps)])
     if(i)flax(pts[i-1],pts[i],1)
   }
   return pts
 }
 const big=arc(0,rr,-pi+angle,pi-angle,31),little=arc(-spacing,rr2,angle,tau-angle,16)
 flax(little.at(-1),big.at(-1),12,true)
 flax(little[0],big[0],12)
 disc(wheel,0,0,.118,.115,.091,patina)
 O(wheel,0,0,.172,.096,.012,light,18)
 B(wheel,0,.129,.195,.062,.334,.039,slate)
 nut(wheel,0,0,.22,.061,-.47)
 disc(wheel,0,.267,.266,.062,.154,rust,14)
 O(wheel,0,.267,.322,.058,.005,copper,14)
 nut(wheel,0,.267,.346,.038,.382)
 B(body,.984,.074,-.007,.481,.144,.334,ink)
 // The working strip can be different from the last carbon on the clip.
 const guide=G(body,-.319,.116,.536)
 guide.rotation.x=-.57
 B(guide,0,0,0,1.803,.264,.102,ink)
 B(guide,0,0,.048,1.784,.211,.032,gold)
 B(guide,0,0,.069,1.712,.195,.015,ink)
 const tape=S(guide,0,0,.082,1.667,.175,()=>{},800,84)
 // Short throw punches at the front of the inclined paper bed.
 for(let i=0;i<4;i++){
    const g=G(guide,-.654+.25*i,-.145,.057)
    B(g,0,0,0,.168,.084,.036,ink)
    B(g,0,.013,.022,.139,.083,.036,['#418579',slate,'#c87c32','#a45142'][i])
    const bar=(x,y,w,h)=>B(g,x,y,.044,w,h,.006,cream)
    if(i===0){
      bar(0,.008,.012,.04)
      F(g,[[-.024,.022,.048],[0,.048,.048],[.024,.022,.048]],cream)
    }else if(i<3){
      const d=i===1?-1:1
      bar(-d*.016,.008,.012,.041);bar(0,.026,.044,.011)
      F(g,[[d*.012,.043,.048],[d*.039,.026,.048],[d*.012,.009,.048]],cream)
    }else{
      bar(-.023,.011,.012,.049);bar(.001,.034,.059,.012)
      bar(.024,.018,.012,.037)
      F(g,[[.005,.008,.048],[.024,-.017,.048],[.043,.008,.048]],cream)
    }
 }
 const copy=joint(body,.879,.149,.549)
 copy.rotation.z=-.064;copy.rotation.x=-.49
 B(copy,0,0,0,.539,.279,.035,rust)
 const card=S(copy,0,0,.022,.502,.239,()=>{},420,200)
 B(copy,0,.116,.038,.102,.047,.023,slate)
 const loose=joint(guide,-.897,0,.091)
 B(loose,0,-.091,0,.149,.343,.019,cream)
 B(loose,0,-.21,.012,.128,.019,.003,slate)
 R(guide,[-.831,-.115,.098],[-.831,.104,.098],.026,gold)
 R(guide,[.83,-.113,.098],[.83,.111,.098],.032,gold)
 function strip(mesh,s,loan){
   const tex=mesh.material.map,c=tex.image.getContext('2d'),w=tex.image.width,h=tex.image.height
   c.fillStyle=loan?'#a3c6b9':'#e6e4d2';c.fillRect(0,0,w,h)
   c.fillStyle=ink
   for(let i=7;i<w;i+=18)for(const y of [6,h-9])c.fillRect(i,y,6,4)
   if(loan){c.textAlign='center';c.font='bold 57px Voice,serif';c.fillText('on loan',w/2,76,w*.93)}
   c.save();c.scale(w/800,1);c.translate(0,loan?96:0)
   for(let j=0;j<s.length;j++){
     const ch=s[j]
     c.save();c.translate(50+j*100,42)
     c.fillStyle={S:slate,R:'#bc712c',L:'#426988',U:'#9c5a52'}[ch]||ink
     c.fillRect(-32,-29,64,58)
     c.lineCap='round';c.lineJoin='round';c.strokeStyle=c.fillStyle=cream;c.lineWidth=7
     c.beginPath()
     if(ch==='S'){
       c.moveTo(0,19);c.lineTo(0,-13);c.stroke()
       c.beginPath();c.moveTo(-13,-6);c.lineTo(0,-22);c.lineTo(13,-6)
     }else if(ch==='U'){
       c.moveTo(-11,18);c.lineTo(-11,-8);c.bezierCurveTo(-11,-24,11,-24,11,-8);c.lineTo(11,9);c.stroke()
       c.beginPath();c.moveTo(1,4);c.lineTo(11,21);c.lineTo(21,4)
     }else{
       if(ch==='R')c.scale(-1,1)
       c.moveTo(11,18);c.lineTo(11,-9);c.lineTo(-11,-9);c.stroke()
       c.beginPath();c.moveTo(-6,-21);c.lineTo(-23,-9);c.lineTo(-6,3)
     }
     c.closePath();c.fill()
     c.restore()
   }
   c.restore()
   for(let i=0;i<550;i++){
     c.fillStyle=i%2?'#fdf4c455':'#67371933'
     c.fillRect((i*109.1)%w,(i*83.153)%h,1+i%5,1)
   }
   tex.needsUpdate=true
 }
 let before,carbon
 M(body,(t,dt,f)=>{
   const d=f.game?.foundry||{},id=String(d.page||0)+(d.mirror?'b':'')
   const work=d.work?.[id]??d.benchSeed??'S'
   const loan=d.loans?.[d.lastLoan]||(d.loans&&Object.values(d.loans).sort((a,b)=>b.issued-a.issued)[0])
   if(work!==before){strip(tape,work,false);before=work}
   if(loan?.s!==carbon){if(loan)strip(card,loan.s,true);carbon=loan?.s}
   copy.visible=!!loan
   const clock=loan&&!f.reduce?t:0, phase=(clock*1.84)%1, v=phase<.52?phase/.52:1
   const bite=.5-.5*Math.cos(pi*v)
   wheel.rotation.z=(Math.floor(clock*1.84)+bite)*pi/8
   core.rotation.z=-wheel.rotation.z*rr/rr2
   const force=Math.sin(pi*bite)
   paddle.rotation.z=force*.36;fin.rotation.y=.274*force
   fish.position.y=.532+.017*force;loose.rotation.z=-.236+.25*force
   tape.position.x=.018*force
 })
}
