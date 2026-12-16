// The same metres are used by the miniature, pilot and full-size channels.
// +X east, +Z south. Heading 0 points down the forward deck toward +X.
const haven3=(()=>{
 const ports=[
  {id:'salt',name:'Salt Pier',x:27.4,z:1.8},
  {id:'indigo',name:'Indigo Reach',x:96.7,z:10},
  {id:'hill',name:'High Pier',x:96.7,z:-51},
  {id:'light',name:'Low Light',x:56,z:52},
  {id:'pool',name:'Rain Pool',x:49,z:-61},
  {id:'gardens',name:'East Gardens',x:96.7,z:60}
 ]
 const bounds={x0:24.1,x1:100.1,z0:-81,z1:81}
 const solids=[
  {kind:'house',x:35.8,z:-13.35,w:6.4,d:2.3},
  {kind:'house',x:35.8,z:-2.6,w:6.4,d:2.3},
  {kind:'pier',x:35.8,z:9.2,w:6.4,d:2.4},
  {kind:'skiff',x:39,z:-19.1,w:1.85,d:6.15},
  {kind:'pier',x:60.65,z:52,w:2.7,d:2.4},
  {kind:'wall',x:66.9,z:52.5,w:9.8,d:9},
  {kind:'island',x:67.5,z:-60.5,w:23,d:25},
  {kind:'pier',x:54.28,z:-61,w:3.44,d:2.5},
  {kind:'house',x:61,z:-12,w:4.5,d:12},
  {kind:'wall',x:71,z:20,w:16,d:3.6},
  {kind:'rock',x:32.75,z:-30.4,w:3.5,d:3.8},
  {kind:'rock',x:26.4,z:19,w:3.6,d:4.8},
  {kind:'rock',x:43.5,z:42.9,w:4,d:4},
  {kind:'rock',x:77,z:-31,w:5,d:5},
  {kind:'rock',x:86,z:66,w:4.7,d:4},
  {kind:'rock',x:40,z:-53,w:4.8,d:4},
  {kind:'rock',x:38,z:66,w:3.8,d:6},
  {kind:'annex',x:83.5,z:-61.5,w:9,d:15},
  {kind:'annex',x:75.1,z:54.3,w:6.6,d:10.6},
  {kind:'annex',x:68.55,z:58.3,w:6.5,d:2.6}
 ]
 // Launch is 5.15 m by 3.07 m with clipped corners. Fender circle 2.84.
 const radius=2.94, clamp=(v,a,b)=>Math.max(a,Math.min(v,b))
 const gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z), point=(x,z)=>({x,z})
 const copy=({x,z})=>point(x,z), wrap=u=>Math.atan2(Math.sin(u),Math.cos(u))
 const course=(a,b)=>Math.atan2(b.z-a.z,b.x-a.x)
 function free(x,z,margin=0){
  const r=radius+margin
  if(!(x>=bounds.x0+r&&x<=bounds.x1-r&&z>=bounds.z0+r&&z<=bounds.z1-r))return false
  for(const q of solids){
   const u=Math.max(0,Math.abs(x-q.x)-q.w*.5),v=Math.max(0,Math.abs(z-q.z)-q.d*.5)
   if(u*u+v*v<r*r)return false
  }
  return true
 }
 // Distance to each obstacle is a convex quadratic on the portions of a
 // segment cut by its four edges. Test the sides and the rounded corners.
 function clear(x,z,X,Z){
  if(!free(x,z)||!free(X,Z))return false
  const u=X-x,v=Z-z,len2=u*u+v*v
  if(len2<1e-12)return true
  for(const q of solids){
   const a=q.x-q.w*.5,b=q.x+q.w*.5,c=q.z-q.d*.5,d=q.z+q.d*.5
   if(Math.max(x,X)<a-radius||Math.min(x,X)>b+radius||Math.max(z,Z)<c-radius||Math.min(z,Z)>d+radius)continue
   for(const i of [a,b]){
    if(u&&i>=Math.min(x,X)&&i<=Math.max(x,X)&&Math.abs(z+v*(i-x)/u-q.z)<q.d*.5+radius)return false
    for(const j of [c,d]){
     if(v&&j>=Math.min(z,Z)&&j<=Math.max(z,Z)&&Math.abs(x+u*(j-z)/v-q.x)<q.w*.5+radius)return false
     const t=clamp(((i-x)*u+(j-z)*v)/len2,0,1)
     if((i-x-t*u)**2+(j-z-t*v)**2<radius**2)return false
    }
   }
  }
  return true
 }
 const reach=(a,b)=>clear(a.x,a.z,b.x,b.z)
 const chain=a=>a.map(p=>Array.isArray(p)?point(...p):copy(ports[p]))
 // Give each departure a view with a distinct profile. The channel under
 // the houses, the outer arch and the long run outside the sea wall
 // rejoin only at the mill. These are also swept-hull regression routes.
 const lanes=[
  chain([0,[28.1,-5.9],[30.3,-7.98],[41.5,-7.98],[50,-6.2],[55.4,-3.8],[62,-.45],[79,4.8],[90,9.35],1]),
  chain([0,[31,4.1],[41.7,4.1],[58,9.4],[73,12.8],[87,11.8],1]),
  chain([0,[28.3,12.5],[32.3,16],[41,19],[57,26.3],[69,28.5],[79.3,26],[85.5,20],[91,12.9],1]),
  chain([0,[27.9,-16.6],[31.6,-23],[36.96,-25.47],[49.2,-29.1],[65,-36.2],[77,-40],[86.8,-46.3],2]),
  chain([0,[29.37,10.4],[32.5,17.75],[35.2,29.7],[36.1,42.6],[37.9,47],[42.3,49.5],[48.2,51.5],3]),
  chain([0,[28,-15],[31.6,-23.6],[41,-26],[46.1,-38],[47.35,-51.2],4]),
  chain([0,[28.3,12.5],[32.3,16],[44.5,22.4],[57,31],[70.5,35.8],[80,45.5],[88.1,55.2],[93,59],5])
 ]
 // An overnight run follows the outer lights instead of hugging a fence
 // at the edge of the chart. The drop-off at the mill is a spur, not
 // a mandatory stop on the long service from High Pier to the gardens.
 const services=[
  [1,2,chain([1,[91,6],[86,-2],[84,-16],[83,-30],[86,-42],[91,-49],2])],
  [1,5,chain([1,[90.5,14],[85,23],[83,29],[82,40],[87,51],[93,58],5])],
  [2,5,chain([2,[90,-48],[86.6,-40],[85,-29],[87,-2],[88,15],[86,31],[87,47],[92,56.4],5])],
  [3,5,chain([3,[57,58],[61,62],[69.6,66],[77,65],[84,59.4],[91,58.2],5])]
 ]
 const valid=path=>Array.isArray(path)&&path.length>=2&&path.length<=4096&&path.every((p,i)=>p&&Number.isFinite(p.x)&&Number.isFinite(p.z)&&free(p.x,p.z)&&(!i||reach(p,path[i-1])))
 const berth=p=>ports.findIndex(q=>p&&gap(p,q)<.03)
 function route(d,points){
  if(!valid(points))return false
  const path=points.map(copy),start=berth(path[0]),end=berth(path.at(-1))
  if(start<0||end<0||start===end)return false
  path[0]=copy(ports[start]);path[path.length-1]=copy(ports[end])
  if(!valid(path))return false
  const b=d.boat??={}
  b.water=31
  b.plan=path
  b.routeVersion=(b.routeVersion||0)+1
  return true
 }
 // Ordered waypoints around each corner. Fresh visibility connections mean
 // the coxswain can take over even inside an unprinted backwater.
 const pins=lanes.flat().concat(chain([[27.6,-34],[38,-32.6],[47.8,0],[47.8,17.8],[28,34],[28,-76],
  [47,-76.6],[60,-77.05],[80.2,-76.74],[92,-74],[92,-55],[87,-39],[93,42],
  [78,64],[32,76],[71,76],[96,74],[45,68],[51,-44],[58,-43],[50.7,-58]]))
 for(const q of solids)for(let i=0;i<16;i++){
  const u=Math.cos(i*Math.PI/8),v=Math.sin(i*Math.PI/8)
  const p=point(q.x+Math.sign(u)*q.w*.5+u*(radius+.29),q.z+Math.sign(v)*q.d*.5+v*(radius+.29))
  if(free(p.x,p.z))pins.push(p)
 }
 let paths=null
 function pilot(src,dst){
  if(!src||!dst||!free(src.x,src.z)||!free(dst.x,dst.z))return null
  if(reach(src,dst))return [copy(src),copy(dst)]
  if(!paths)paths=pins.map((a,i)=>pins.map((b,j)=>i!==j&&reach(a,b)?gap(a,b):Infinity))
  const best=pins.map(p=>reach(src,p)?gap(src,p):Infinity),before=pins.map(()=>-1),done=new Set()
  let total=Infinity,end=-1
  for(;;){
   let i=-1,cost=Infinity
   for(let k=0;k<best.length;k++)if(!done.has(k)&&best[k]<cost){i=k;cost=best[k]}
   if(i<0||cost>=total)break
   done.add(i)
   if(cost+gap(pins[i],dst)<total&&reach(pins[i],dst)){total=cost+gap(pins[i],dst);end=i}
   for(let j=0;j<best.length;j++)if(cost+paths[i][j]<best[j]){
    best[j]=cost+paths[i][j];before[j]=i
   }
  }
  if(end<0)return null
  const list=[copy(dst)]
  for(let k=end;k>-1;k=before[k])list.unshift(copy(pins[k]))
  list.unshift(copy(src))
  return list
 }
 function serviceRoute(from,to,minute){
  if(from===to||!ports[from]||!ports[to])return null
  if(!from||!to){
   const stop=from||to
   const window=minute<335||minute>1070?1:minute<720?0:2
   const path=lanes[stop===1?window:stop+1].map(copy)
   return from?path.reverse():path
  }
  const line=services.find(([u,v])=>u===from&&v===to||u===to&&v===from)
  if(!line)return pilot(ports[from],ports[to])
  const path=line[2].map(copy)
  return line[0]===from?path:path.reverse()
 }
 const position=(b={})=>b.moving&&Number.isFinite(b.x+b.z)?point(b.x,b.z):copy(ports[b.side]||ports[0])
 const angle=b=>b?.moving?b.h||0:0
 const local=(x,z,b)=>{
  const p=position(b),a=angle(b),u=x-p.x,v=z-p.z
  return point((u*Math.cos(a)+v*Math.sin(a))/.78,(v*Math.cos(a)-u*Math.sin(a))/.73)
 }
 const manualControls=new WeakMap()
 function length(path){
  let n=0
  for(let i=1;i<path.length;i++)n+=gap(path[i],path[i-1])
  return n
 }
 function launch(b,path,call=false,kind='line'){
  if(!valid(path)||berth(path.at(-1))<0)return false
  b.aft=false;b.water=31;b.rudder=0;b.h=angle(b)
  b.moving=true;b.manual=false;b.call=call;b.kind=kind
  b.path=path.map(copy);b.dest=berth(path.at(-1));b.idx=1
  b.x=path[0].x;b.z=path[0].z
  b.length=length(path);b.travel=0;b.progress=0;b.speed=0;b.menu=false
  delete b.paused;delete b.lastBump;delete b.aground;manualControls.delete(b)
  return true
 }
 function moor(b,i){
  b.aft=false;b.water=31;b.rudder=0;b.side=i;b.h=0;b.moving=false;b.x=ports[i].x;b.z=ports[i].z
  b.manual=false;b.speed=0;b.call=false;b.menu=false;b.progress=0
  delete b.path;delete b.idx;delete b.lastBump;delete b.aground;delete b.paused
  manualControls.delete(b)
 }
 function steer(b,dt,forward,side){
  if(!b?.moving||!b.manual)return false
  manualControls.set(b,{f:clamp(forward/1.8,-1,1),s:clamp(side/1.8,-1,1)})
  return true
 }
 function manShip(b,dt,f,s){
  // The tiller has weight. Reverse first takes the way off the hull,
  // and a released control drifts a short distance before falling still.
  const response=s?5.4:7.3
  b.rudder=((b.rudder||0)-s)*Math.exp(-response*dt)+s
  b.h=wrap(b.h+b.rudder*dt*(.76+.11*Math.min(1,Math.abs(b.speed))))
  const speed=f*(f>=0?2.85:1.42)*(b.aft?-1:1)
  const accel=!f?3.9:b.speed*speed<0?3.45:1.78
  b.speed+=(speed-b.speed)*(1-Math.exp(-accel*dt))
  if(Math.abs(b.speed)<.004)b.speed=0
  const x=b.x+Math.cos(b.h)*dt*b.speed,z=b.z+Math.sin(b.h)*dt*b.speed
  if(!clear(b.x,b.z,x,z)){
   b.aground=true;b.speed=0;b.lastBump=copy(b)
  }else{
   if(b.speed&&(!b.lastBump||gap(b,b.lastBump)>.18)){b.aground=false;delete b.lastBump}
   b.x=x;b.z=z
  }
 }
 function cruise(b,dt){
  const dest=b.path[b.idx]
  if(!dest){
   // The two-ended launch aligns both gates before the gangway lowers.
   b.speed=0
   const delta=wrap(-b.h)
   b.rudder=clamp(delta*2,-1,1)
   b.h=wrap(b.h+clamp(delta,-dt*.79,dt*.79))
   if(Math.abs(b.h)<.001)moor(b,b.dest)
   return
  }
  const distance=gap(b,dest),diff=wrap(course(b,dest)-b.h)
  if(distance<.0001){b.idx++;return}
  b.rudder=clamp(diff*2,-1,1)
  b.h=wrap(b.h+clamp(diff,-dt*.85,dt*.85))
  const final=b.idx===b.path.length-1, turn=Math.abs(diff)
  const pace=b.call?2.5:b.kind==='hop'?2.21:b.kind==='chart'?1.56:clamp(b.length/69,1.38,1.78)
  const next=b.path[b.idx+1]
  const corner=next?Math.abs(wrap(course(dest,next)-course(b,dest))):Math.PI
  const brake=Math.min(1,(final?.11:.16)+distance*.285)
  const v=pace*Math.max(0,1-turn/.82)*(1-(1-brake)*Math.min(1,corner/.92))
  b.speed+=(v-b.speed)*(1-Math.exp(-1.88*dt))
  const step=Math.min(distance,Math.max(0,b.speed)*dt*(turn>.65?0:1))
  b.travel+=step
  b.progress=Math.min(1,b.travel/(b.length||1))
  b.x+=(dest.x-b.x)*step/distance
  b.z+=(dest.z-b.z)*step/distance
  if(step===distance)b.idx++
 }
 function tick(dt,view,b){
  if(!b?.moving||!(dt>0))return false
  const p=position(b),a=angle(b),carrying=!b.call,manual=b.manual
  const input=manualControls.get(b)
  manualControls.delete(b)
  let t=Math.min(dt,240)
  while(b.moving&&t>1e-7){
   const s=Math.min(t,.05);t-=s
   if(b.manual)manShip(b,s,input?.f||0,input?.s||0)
   else cruise(b,s)
  }
  if(carrying){
   const q=position(b),delta=wrap(angle(b)-a),u=view.x-p.x,v=view.z-p.z
   view.x=q.x+u*Math.cos(delta)-v*Math.sin(delta)
   view.z=q.z+u*Math.sin(delta)+v*Math.cos(delta)
   // While steering the horizon turns with the person. Looking out while
   // seated keeps a distant point steady through the turns.
   if(manual)view.yaw=wrap((view.yaw||0)+delta)
  }
  return true
 }
 // 3.0 saved both player and launch in absolute metres. Do this once,
 // before walk restoration looks for the nearest legal floor in 3.1.
 const legacyPorts=chain([0,[48.7,10],[48.7,-27],[36,26]])
 const oldBerth=p=>legacyPorts.findIndex(q=>p&&gap(q,p)<.03)
 function upgradeRoute(path){
  if(!valid(path))return null
  const first=oldBerth(path[0]),last=oldBerth(path.at(-1))
  if(first<0||last<0||last===first)return null
  const depart=first?pilot(ports[first],path[0]):[copy(ports[0])]
  const arrive=last?pilot(path.at(-1),ports[last]):[copy(ports[0])]
  if(!depart||!arrive)return null
  const points=[...depart,...path.slice(1,-1).map(copy),...arrive]
  return valid(points)?points:null
 }
 function migrate(d,b){
  const v=d.view||{},i=legacyPorts[b.side]?b.side:0,p=legacyPorts[i]
  const old=b.moving&&Number.isFinite(b.x+b.z)?b:p
  const onBoard=b.moving?!b.call:Math.abs(v.z-p.z)<1.38&&Math.abs(v.x-p.x)<3.61
  let side=i
  if(b.moving&&b.call&&legacyPorts[b.dest])side=b.dest
  else if(b.moving&&!b.call){
   for(let j=0;j<legacyPorts.length;j++){
    if(gap(legacyPorts[j],old)<gap(legacyPorts[side],old))side=j
   }
  }
  if(onBoard){
   if(b.moving)Object.assign(v,copy(ports[side]))
   else {v.x+=ports[side].x-p.x;v.z+=ports[side].z-p.z}
  }else if(v.x>=52.26){
   if(v.x<56&&Math.abs(v.z+27)<=1.25)v.z-=24
   else if(v.x<56.31&&Math.abs(v.z+27)<=1.25)v.x=56.45
   v.x+=48
  }else if(v.x>=39.3&&v.x<52&&v.z>=22&&v.z<=31){v.x+=20;v.z+=26}
  const tide=d.game?.tides
  if(tide){
   const chart=upgradeRoute(tide.course3),draft=upgradeRoute(tide.working3)
   if(chart)tide.course3=chart
   if(draft)tide.working3=draft
  }
  const oldPlan=upgradeRoute(b.plan)
  if(oldPlan)b.plan=oldPlan
  moor(b,side)
 }
 function restore(d,oldWater=d.version===30){
  const b=d.boat??={}
  if(oldWater&&b.water!==31)migrate(d,b)
  b.water=31
  if(!ports[b.side])b.side=0
  if(b.plan&&(!valid(b.plan)||berth(b.plan[0])<0||berth(b.plan.at(-1))<0||berth(b.plan[0])===berth(b.plan.at(-1))))delete b.plan
  b.menu=false
  if(!b.moving)return
  const saved=Number.isFinite(b.x+b.z+b.h+b.speed)&&free(b.x,b.z)
  const ok=saved&&(b.manual||valid(b.path)&&Number.isInteger(b.idx)&&b.idx>0&&b.idx<=b.path.length&&berth(b.path.at(-1))===b.dest&&(!b.path[b.idx]||reach(b,b.path[b.idx])))
  if(!ok){
   // On a legacy save a fixed ferry was halfway across. Moor it at the
   // nearer of the original berths, without dropping the player in water.
   const i=b.progress>=.5?(b.side===1?0:1):b.side
   if(!b.call)Object.assign(d.view,copy(ports[i]))
   moor(b,i)
  }
 }
 const desk=(d)=>{
  if(d.sail<1||d.view?.x<21)return -1
  return ports.findIndex((p,i)=>{
   const near=(d.view.x-p.x)*(i?1:-1)
   return near>3.21&&near<5.86&&Math.abs(d.view.z-p.z)<1.31
  })
 }
 const hopTime=d=>d.minute>=300&&d.minute<480||d.minute>=1230&&d.minute<1410
 const nearPort=b=>b.manual?ports.findIndex(q=>gap(b,q)<=6.8&&reach(b,q)):-1
 const ready=b=>b.plan&&berth(b.plan[0])===b.side
 const reverse=b=>b.plan&&berth(b.plan.at(-1))===b.side
 function key(d){
  const b=d.boat
  return [desk(d),b.menu,b.manual,b.aground,b.call,b.kind,b.dest,b.routeVersion,nearPort(b)].join('.')
 }
 const icons={
  salt:'M1 10 10 4l9 6M4 9v5m12-5v5M1 14h18M5 14v4m10-4v4M9 10h2',
  indigo:'M10 2C8 6 4 9 4 12a6 6 0 0 0 12 0c0-3-4-6-6-10ZM7 12q0 2 2 3',
  hill:'M1 17h5v-4h4V9h4V5h5M2 11 9 4m-5 0h5v5',
  light:'M6 17h8l-1.6-8H7.6ZM7 5h6v4H7ZM6 5l4-3 4 3M2 6h2m12 0h2M7 13h6',
  pool:'M2 10a8 7 0 0 1 16 0H2Zm8-8v1m0 7v5a2 2 0 0 0 4 0M7 10q0-5 3-7 3 2 3 7',
  gardens:'M4 16C2 4 9 5 17 2c1 9-1 16-13 14Zm-2 2L13 7m-4 4v-3m-2 5h4',

  take:'M10 1v6m0 6v6M1 10h6m6 0h6M3.5 3.5l4.5 4.5m4 4 4.5 4.5m0-13L12 8m-4 4-4.5 4.5M16 10a6 6 0 1 1-12 0 6 6 0 1 1 12 0M12 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  bell:'M3 15q2-2 2-5 0-6 5-6t5 6q0 3 2 5ZM9 17q1 2 2 0M10 2v2M2 5l1-1m14 0 1 1',
  cast:'M3 17Q1 4 8 5q4 1 2 4t-5 0q-2-3 1-4m6-2h6v6m0-6L9 13q-3 4-6 4',
  back:'M17 3Q2 3 3 10t14 6m-4-4 4 4-5 3',
  chart:'M2 14V5l5-2 6 3 5-2v10l-5 2-6-3-5 2M7 3v4m6 5v4M5 10q2-4 5 0t5-1',
  helm:'M3 16 10 2l7 14-7-4Z',
  close:'M5 5l10 10M15 5 5 15',
  anchor:'M10 5v13m-8-8q1 7 8 8 7-1 8-8M7 7h6M2 10l4 2m12-2-4 2M12 3a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  line:'M1 12q7-2 9-2t9 2l-3 5H4ZM5 11V6h10v5M10 6V3',
  hop:'M2 10h16l-4 5H7Zm4-2 8-5m-7 4 6 10'
 }
 const icon=k=>'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
 function cmd(k,g,label,words=''){
  return '<button type="button" class="quay3" data-glyph="'+g+'" data-salt="sea3-'+k+'" aria-label="'+label+'">'+icon(g)+(words?'<span>'+words+'</span>':'')+'</button>'
 }
 function buttons(d){
  const b=d.boat
  let inner=''
  if(b.moving&&b.call){
   if(desk(d)===b.dest)inner='<span class="seaWaiting">'+icon('line')+'</span>'
  }else if(b.moving||ferryOn(d.view,b)){
   if(b.menu){
    const targets=ports.map((p,i)=>!b.moving&&i===b.side?'':cmd('to'+i,p.id,p.name,p.name)).join('')
    inner=targets+cmd('more','close','Close')
   }else if(b.manual){
    const pier=nearPort(b)
    const dock=pier<0?'':cmd('to'+pier,'anchor','Moor at '+ports[pier].name)
    inner=dock+cmd('bow','helm','Look ahead')+(b.paused?cmd('resume','back','Follow the route'):'')+cmd('more','line','Moor at a pier')
   }else if(b.moving){
    inner=cmd('bow','helm','Look ahead')+cmd('take','take','Take the helm')+cmd('more','line','Change landing')
   }else{
    if(ready(b)||reverse(b))inner+=cmd('plan','chart','Sail the traced course',ports[berth(ready(b)?b.plan.at(-1):b.plan[0])].name)
    const next=b.side?0:1
    if(!ready(b)&&!reverse(b))inner+=cmd('to'+next,'cast','Cast off to '+ports[next].name,ports[next].name)
    inner+=cmd('more','line','All sailings')+cmd('take','take','Take the helm')
    if(hopTime(d)&&b.side!==(d.minute<480?4:3))inner+=cmd('hop','hop','Ride with the early crew')
   }
  }else{
   const i=desk(d)
   if(i>=0&&b.side!==i)inner=cmd('call','bell','Ring for the boat')
  }
  return inner?'<div class="cast3'+(b.menu?' seaMenu':'')+'">'+inner+'</div>':''
 }
 function press(k,d,{walk,updateTown,saveShore,showHint,play}){
  const b=d.boat,p=position(b),v=d.view
  const op=k.slice(5)
  walk.halt()
  if(op==='call'){
   const i=desk(d)
   if(i<0||b.side===i||b.moving)return
   if(launch(b,pilot(p,ports[i]),true))play('bell')
  }else{
   if(!ferryOn(v,b)||b.call)return
   showHint('')
   if(op==='more'){
    b.menu=!b.menu
   }else if(op==='take'){
    if(b.manual)return
    if(b.moving&&b.path)b.paused={path:b.path.slice(b.idx),dest:b.dest}
    else delete b.paused
    // From the far shore the aft wheel already faces the water. Keep
    // the same familiar controls at either end, with no forced U-turn.
    b.aft=!b.moving&&!!b.side
    b.h=angle(b);b.x=p.x;b.z=p.z;b.rudder=0
    if(!b.moving)b.speed=0
    b.moving=true;b.manual=true;b.menu=false
    v.yaw=wrap(b.h+(b.aft?-1:1)*Math.PI*.5);v.pitch=-.07
    play('fit')
    if(!b.tried){
     b.tried=true
     showHint(typeof matchMedia==='function'&&matchMedia('(pointer:coarse)').matches?'Drag left to steer. Down reverses.':'W S   ·   A D',2600)
    }
   }else if(op==='bow'){
    if(!b.moving)return
    v.yaw=wrap(b.h+(b.aft?-1:1)*Math.PI*.5);v.pitch=-.07
   }else{
    let path,kind='line'
    if(op==='plan'&&!b.moving&&b.plan){
     if(ready(b))path=b.plan
     else if(reverse(b))path=b.plan.slice().reverse()
     kind='chart'
    }else if(op==='hop'&&!b.moving&&hopTime(d)){
     path=pilot(p,ports[d.minute<480?4:3])
     if(berth(p)===berth(path.at(-1)))path=pilot(p,ports[0])
     kind='hop'
    }else if(op==='resume'&&b.manual&&b.paused){
     const rest=b.paused.path
     path=pilot(p,rest[0]||ports[b.paused.dest])
     if(path)path.push(...rest.slice(1))
     kind=b.kind
    }else if(/^to[0-5]$/.test(op)){
     const dest=+op.slice(-1)
     if(!b.moving&&dest===b.side)return
     path=b.moving?pilot(p,ports[dest]):serviceRoute(b.side,dest,d.minute)
    }
    if(!launch(b,path,false,kind))return
    if(kind!=='hop')showHint(ports[b.dest].name,3200)
    play('ferry')
   }
  }
  updateTown(true);saveShore();walk.refresh()
 }
 return {ports,bounds,solids,lanes,services,serviceRoute,free,clear,route,upgradeRoute,restore,press,key,buttons,steer,angle,local,position,tick,valid,pilot,launch,moor}
})()
