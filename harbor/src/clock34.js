// Only play code uses this clock. Native dialogs, layout and browser time
// stay live. Paused deadlines retain their remaining delay, including RAFs.
function makeTownClock34(){
 let gap=0,stop=null,next=0
 const scheduled=new Map()
 const now=()=>(stop??performance.now())-gap
 function fire(id,stamp){
  const q=scheduled.get(id)
  if(!q||stop!==null)return
  if(q.repeat){q.due=now()+q.ms;arm(id,q)}
  else scheduled.delete(id)
  if(q.paint)q.fn(stamp-gap);else q.fn(...q.args)
 }
 function arm(id,q){
  if(stop!==null)return
  q.handle=q.paint?requestAnimationFrame(t=>fire(id,t)):setTimeout(()=>fire(id),Math.max(0,q.due-now()))
 }
 function disarm(q){
  if(q.paint)cancelAnimationFrame(q.handle)
  else clearTimeout(q.handle)
 }
 function schedule(fn,ms,args,paint=false,repeat=false){
  const id=++next,q={fn,ms,args,paint,repeat,due:now()+ms}
  scheduled.set(id,q);arm(id,q);return id
 }
 function clear(id){
  const q=scheduled.get(id)
  if(q){disarm(q);scheduled.delete(id)}
 }
 function pause(active){
  if(active===(stop!==null))return
  if(active){
   stop=performance.now()
   for(const q of scheduled.values())disarm(q)
  }else{
   gap+=performance.now()-stop;stop=null
   for(const [id,q] of scheduled)arm(id,q)
  }
 }
 return {now,pause,get frozen(){return stop!==null},
  frame:fn=>schedule(fn,0,[],true),clear,
  after:(fn,ms=0,...args)=>schedule(fn,Number(ms)||0,args),
  every:(fn,ms=0,...args)=>schedule(fn,Math.max(1,Number(ms)||0),args,false,true)}
}
const clock34=makeTownClock34()
