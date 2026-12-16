// The paper remembers pavement underfoot, not destinations picked on a menu.
// A visit is a sparse rubbing, a crossing is a separate trail of blue dots.
const Almanac33=(()=>{
 const X=x=>314+8.2*x,Y=z=>718+8.2*z
 const ports=['Salt Pier','Indigo Reach','High Pier','Low Light','Rain Pool','East Gardens']
 const emblem=['pier','indigo','film','beam','rain','leaf']
 function region(x,z){
  if(x<29.5)return 0
  if(x>=94)return z>39?5:z<-32?2:1
  if(z>43&&x>53&&x<79)return 3
  if(z<-45&&x>46&&x<89)return 4
  return -1
 }
 function visit(a,x,z,day){
  const i=region(x,z)
  if(i>=0&&!a.ports.some(p=>p.i===i))a.ports.push({i,x,z,day})
  const k=Math.round(x/4)+','+Math.round(z/4)
  if(!a.rubs[k])a.rubs[k]=[+x.toFixed(1),+z.toFixed(1)]
 }
 function load(d){
  if(d.chart33&&d.chart33.rubs&&Array.isArray(d.chart33.ports)&&Array.isArray(d.chart33.notes)&&d.chart33.wakes)return d.chart33
  const a=d.chart33={ports:[],rubs:{},wakes:{},notes:[]}
  // Import places actually observed in an older file, never the entire island.
  for(const p of saltPlaces)if((d.traced?.[p.id]||d.visits?.[p.id])&&!deckPlace(p))visit(a,p.x,p.z,0)
  return a
 }
 function record(d){
  if(d.sail<1||!Number.isFinite(d.view.x+d.view.z))return
  const a=load(d),{x,z}=d.view,b=d.boat
  const sailing=ferryOn(d.view,b)&&b.moving&&!b.call
  if(sailing){
   const p=haven3.position(b)
   const k=Math.round(p.x/2.4)+','+Math.round(p.z/2.4)
   if(!a.wakes[k])a.wakes[k]=[+p.x.toFixed(2),+p.z.toFixed(2)]
  }else visit(a,x,z,d.cityDay)
 }
 function knows(a,x,z,radius=10.6){
  return Object.values(a.rubs).some(([u,v])=>(u-x)**2+(v-z)**2<radius*radius)
 }
 function stamp(i){
  return [
   'M-14 4H14L8 11H-9ZM-10 3V-3H0V-8H7V3M2 -9V-13',
   'M-13 -11H13M-11 -10V11H-3V-10M1 -10V6H10V-10M-11 5H-4',
   'M-14 -10H14V7H-14ZM-8 8L-11 13M8 8L11 13M-5 -5L5 -1L-5 3Z',
   'M-7 12L-4 -4H4L7 12ZM-5 -8H5V-4H-5ZM-6 -9L0 -14L6 -9M-9 -6L-14 -9M9 -6L14 -9M-9 -4L-14 -2M9 -4L14 -2',
   'M0 -14C-3 -9 -9 -3 -9 3A9 9 0 0 0 9 3C9 -3 4 -8 0 -14ZM-4 2Q-4 5 0 7M-15 13Q-8 11 0 13T15 13',
   'M-10 12Q-16 -9 11 -13Q14 11 -10 10M-13 14L6 -8M-4 4L-5 -4M-1 0L6 1'
  ][i]
 }
 function seal(i,x,z){
  return '<g transform="translate('+x+' '+z+') rotate(-8)" stroke="#a54832" fill="none" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><circle r="21"/><circle r="18" stroke-width=".8" stroke-dasharray="20 2 5 1"/><path d="'+stamp(i)+'"/></g>'
 }
 function sheet(d,original,decoration){
  const a=load(d)
  // Offset facets keep the print edge irregular. Only known streets receive ink.
  const fields=Object.values(a.rubs)
  let clip=''
  for(const [x,z] of fields){
   const h=x*7+z*2
   for(let i=0;i<18;i++){
    const u=i*Math.PI/9,r=94+4*Math.cos(h+i*2.7)+2*Math.sin(i*5-h)
    clip+=(i?'L':'M')+Math.round(X(x)+r*Math.cos(u))+' '+Math.round(Y(z)+r*Math.sin(u))
   }
   clip+='Z'
  }
  const wakes=Object.values(a.wakes).map(([x,z])=>'<circle cx="'+X(x)+'" cy="'+Y(z)+'" r="3.1" fill="#315c65" stroke="#fcf1ce" stroke-width="1.3"/>').join('')
  const blue='#376c72',cr='#f0e5c8'
  const labels=[[184,410],[1274,930],[1207,175],[845,1260],[835,92],[1271,1045]]
  const seals=a.ports.map(({i})=>{
   const [u,v]=labels[i]
   return '<g data-coast="'+emblem[i]+'" transform="translate('+u+' '+v+')">'+seal(i,0,0)+'<text x="29" y="9" font-size="26" font-family="Voice,serif" fill="#1b414a" stroke="'+cr+'" stroke-width="6" paint-order="stroke">'+ports[i]+'</text></g>'
  }).join('')
  const field='<defs><pattern id="grid33" patternUnits="userSpaceOnUse" width="82" height="82"><path d="M82 0H0V82" stroke="#386769" stroke-width="1.15" opacity=".15" fill="none"/><path d="M39 41h4m-2 -2v4" stroke="#386769" opacity=".23" fill="none"/></pattern><clipPath id="rub33"><path d="'+clip+'"/></clipPath></defs>'+
    '<rect x="10" y="10" width="1580" height="1416" fill="#e9e0c4"/><rect x="11" y="11" width="1578" height="1414" fill="url(#grid33)" stroke="#456467" stroke-width="3"/>'+
    '<rect x="25" y="25" width="1550" height="1386" fill="none" stroke="'+blue+'" opacity=".55"/>'+
    '<g opacity=".46" stroke="'+blue+'" stroke-width="1.8" fill="none">'+Array.from({length:18},(_,i)=>'<path d="M'+(112+(i*251)%1350)+' '+(183+(i*167)%1170)+'q6 5 12 0t12 0t12 0m-30 7q6 4 12 0t12 0"/>').join('')+'</g>'
  return field+'<path fill="#739e9855" stroke="#7d958273" stroke-width="7" d="'+clip+'"/><g data-rubbings="'+fields.length+'" clip-path="url(#rub33)">'+original+'</g>'+decoration+
    '<g data-wakes="'+Object.keys(a.wakes).length+'">'+wakes+'</g>'+seals+'<g class="atlasMarks33"></g>'
 }
 function names(d){return load(d).ports.map(p=>ports[p.i]).join(', ')}
 function tools(key){
  return key('pen','Write on the map','M5 26L6 19L22 3L29 10L13 26L5 27ZM7 19L13 25M19 7L25 13M18 28H29')+
   key('index','Places and notes','M5 5H23V28H5ZM23 8H28V13H23M23 18H28V23H23M10 12H18M10 17H16')
 }
 function bind(page,d,save,play,focus){
  const a=load(d),panel=page.querySelector('.chartWindow23'),paper=page.querySelector('.chartSheet23')
  const marks=paper.querySelector('.atlasMarks33')
  if(!marks)return
  // Type belongs on top of the traced silhouette. Only a name whose
  // midpoint is already under the ink is shown, and never half a word.
  const root=marks.ownerSVGElement, layer=paper.querySelector('[data-rubbings]')
  const ink=paper.querySelector('#rub33 path'),toPaper=root.getScreenCTM().inverse()
  const textNodes=Array.from(layer.querySelectorAll('text')).map(t=>{
    const box=t.getBBox(),matrix=toPaper.multiply(t.getScreenCTM())
    const mid=new DOMPoint(box.x+box.width/2,box.y+box.height/2).matrixTransform(matrix)
    return {t,matrix,visible:ink.isPointInFill(mid)}
  })
  for(const {t,matrix,visible} of textNodes){
   if(!visible){t.remove();continue}
   t.setAttribute('transform',matrix.toString());root.insertBefore(t,marks)
  }
  const controls=page.querySelector('.chartTools23')
  const pen=controls.querySelector('[data-print=pen]'),list=controls.querySelector('[data-print=index]')
  const leaf=page.querySelector('.whLeaf')
  const box=document.createElement('aside');box.className='memoPad33';box.hidden=true;leaf.append(box)
  let draft=null,selected=-1
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
  const colors=['#af432e','#245681','#276144']
  const icons=['M-10 -4C-11 -11 -3 -14 0 -7C3 -14 12 -11 10 -4Q10 1 0 10Q-10 1 -10 -4Z','M-7 10V-11M-7 -10Q-1 -13 4 -9L10 -9V3Q5 5 0 1L-7 1','M-10 0Q-6 -12 11 -10Q10 9 -8 8ZM-12 12L6 -6']
  function draw(){
   let points=a.notes.map((n,j)=>({...n,j})).filter(n=>n.j!==selected)
   if(draft)points.push({...draft,j:-1})
   marks.innerHTML=points.map(({x,z,word,hue,j})=>{
    const u=X(x),v=Y(z),side=u>1320?-1:1,ink=colors[hue]
    return '<g transform="translate('+u+' '+v+')" data-note="'+j+'"><g transform="translate(0 -35) rotate(-9)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" stroke="'+ink+'"><path d="M-6 16L-5 35L4 16" fill="'+ink+'"/><circle r="17" fill="#fff4d4"/><path d="'+icons[hue]+'" fill="none"/></g><text x="'+side*23+'" y="-29" text-anchor="'+(side<0?'end':'start')+'" font-family="Voice, sans-serif" fill="'+ink+'" font-size="19" stroke="#fff5d9" stroke-width="5" paint-order="stroke">'+esc(word||'')+'</text><circle cy="-34" r="22" fill="transparent"/></g>'
   }).join('')
  }
  function close(){
   box.hidden=true;box.replaceChildren();draft=null;selected=-1;draw()
   pen.setAttribute('aria-pressed','false');list.setAttribute('aria-pressed','false')
   panel.classList.remove('marking33')
  }
  function editor(j=-1){
   close();selected=j
   draft=j<0?{x:+d.view.x.toFixed(2),z:+d.view.z.toFixed(2),word:'',hue:0}:{...a.notes[j]}
   focus(X(draft.x),Y(draft.z),1.05)
   box.hidden=false;pen.setAttribute('aria-pressed','true');panel.classList.add('marking33')
   box.innerHTML='<button type="button" class="shut33" aria-label="Cancel note">×</button><small>Tap a place you’ve seen.</small><input maxlength="26" autocomplete="off" aria-label="Note on this spot" placeholder="Write a few words…"><div class="inkRow33">'+icons.map((icon,i)=>'<button type="button" data-ink33="'+i+'" aria-label="'+['Heart','Flag','Leaf'][i]+'" aria-pressed="'+(i===draft.hue)+'"><svg viewBox="-14 -14 28 28" width="24" height="24"><path d="'+icon+'" stroke="'+colors[i]+'" stroke-width="2.3" fill="none" stroke-linecap="round"/></svg></button>').join('')+(j<0?'':'<button class="erase33" type="button">Erase</button>')+'<button class="keep33" type="button">Keep</button></div>'
   const field=box.querySelector('input')
   field.value=draft.word
   field.oninput=()=>{draft.word=field.value;draw()}
   box.querySelectorAll('[data-ink33]').forEach((b,i)=>b.onclick=()=>{draft.hue=i;box.querySelectorAll('[data-ink33]').forEach(t=>t.setAttribute('aria-pressed',String(t===b)));draw();play('tuck')})
   const done=()=>{save();play('folio');close();pen.focus({preventScroll:true})}
   box.querySelector('.shut33').onclick=close
   if(j>=0)box.querySelector('.erase33').onclick=()=>{a.notes.splice(j,1);done()}
   box.querySelector('.keep33').onclick=()=>{draft.word=field.value.trim();if(j<0)a.notes.push(draft);else a.notes[j]=draft;done()}
   field.onkeydown=e=>{if(!e.isComposing&&e.key==='Enter'){e.preventDefault();box.querySelector('.keep33').click()}}
   draw()
  }
  function index(){
   close();box.hidden=false;list.setAttribute('aria-pressed','true')
   box.innerHTML='<button class="shut33" type="button" aria-label="Close index">×</button><small>My crossings</small><div class="stubs33"></div>'
   box.querySelector('.shut33').onclick=close
   function row(icon,label,day,fn){
    const b=document.createElement('button');b.type='button'
    b.innerHTML='<svg width="35" height="35" viewBox="-24 -24 48 48">'+icon+'</svg><b>'+esc(label)+'</b><i>'+day+'</i>'
    b.onclick=fn;box.querySelector('.stubs33').append(b)
   }
   for(const {i,x,z,day} of a.ports)row(seal(i,0,0),ports[i],day?'Day '+day:'',()=>{close();focus(X(x),Y(z),1.04);play('folio')})
   a.notes.forEach(({word,hue},j)=>row('<path d="'+icons[hue]+'" fill="none" stroke="'+colors[hue]+'" stroke-width="3"/>',word||['Heart','Flag','Leaf'][hue],'✎',()=>editor(j)))
  }
  pen.onclick=()=>draft?close():editor()
  list.onclick=()=>list.getAttribute('aria-pressed')==='true'?close():index()
  box.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();close();pen.focus()}if(e.key!=='Tab')e.stopPropagation()}

  page._atlasEscape=()=>{if(box.hidden)return false;close();return true}
  let tap
  panel.addEventListener('pointerdown',e=>{tap=e.isPrimary?{x:e.clientX,y:e.clientY,target:e.target.closest('[data-note]')}:null})
  panel.addEventListener('pointercancel',()=>tap=null)
  panel.addEventListener('pointerup',e=>{
   const q=tap;tap=null
   if(!q||Math.hypot(e.clientX-q.x,e.clientY-q.y)>7)return
   if(!draft){if(q.target)editor(+q.target.dataset.note);return}
   const b=paper.getBoundingClientRect(),x=((e.clientX-b.x)*1600/b.width-314)/8.2,z=((e.clientY-b.y)*1436/b.height-718)/8.2
   const near=knows(a,x,z)||Object.values(a.wakes).some(([u,v])=>Math.hypot(x-u,z-v)<3)
   if(!near){box.querySelector('small').textContent='I haven’t been there yet.';return}
   box.querySelector('small').textContent='Tap a place you’ve seen.'
   draft.x=+x.toFixed(2);draft.z=+z.toFixed(2);play('tuck');draw()
  })
  close()
 }
 function here(d){
  if(d.sail<1)return 'Southbound'
  return ports[region(d.view.x,d.view.z)]||'Launch'
 }
 return {record,load,knows,sheet,names,tools,bind,here}
})()
