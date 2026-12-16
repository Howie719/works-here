// Coordinates in metres. Each maker can work in a local frame. Pigment faces
// are lit once in world space. Each moving group keeps its own local batch.
function printShop(chapter,root){
 const T=THREE, movers=[], stock=new Map(),paint=new Map(),maps=[], dynamic=new Set()
 let seed=80827
 function rand(){seed=Math.imul(1664525,seed)+1013904223|0;return (seed>>>0)/4294967296}
 function add(parent,ob,x=0,y=0,z=0){parent.add(ob);ob.position.set(x,y,z);return ob}
 function group(p,x,y,z,ry=0){const g=add(p,new T.Group(),x,y,z);g.rotation.y=ry;return g}
 function made(key,fn){if(!stock.has(key))stock.set(key,fn());return stock.get(key)}
 function color(c){
  if(c&&c.isMaterial)return c
  if(!paint.has(c))paint.set(c,new T.MeshBasicMaterial({color:c,side:T.DoubleSide}))
  return paint.get(c)
 }
 function mesh(p,g,x,y,z,c){return add(p,new T.Mesh(g,color(c)),x,y,z)}
 function box(p,x,y,z,w,h,d,c){
  const m=mesh(p,made('b',()=>new T.BoxGeometry()),x,y,z,c)
  m.scale.set(w,h,d);return m
 }
 function cyl(p,x,y,z,r,b,h,c,n=12){
  const f=Math.max(r,b)||1, a=r/f,q=b/f
  const m=mesh(p,made('c/'+n+'/'+a+'/'+q,()=>new T.CylinderGeometry(a,q,1,n)),x,y,z,c)
  m.scale.set(f,h,f);return m
 }
 function ball(p,x,y,z,w,h,d,c,n=10){
  const m=mesh(p,made('s/'+n,()=>new T.SphereGeometry(1,n,Math.max(4,Math.round(n*.66)))),x,y,z,c)
  m.scale.set(w,h,d);return m
 }
 function face(p,pts,c){
  const g=new T.BufferGeometry(),arr=[]
  for(let i=1;i<pts.length-1;i++)arr.push(...pts[0],...pts[i],...pts[i+1])
  g.setAttribute('position',new T.Float32BufferAttribute(arr,3))
  return mesh(p,g,0,0,0,c)
 }
 function rod(p,a,b,r,c,n=6){
  const v=new T.Vector3().fromArray(a),d=new T.Vector3().fromArray(b).sub(v)
  v.addScaledVector(d,.5)
  const m=cyl(p,v.x,v.y,v.z,r,r,d.length(),c,n)
  m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())
  return m
 }
 function line(p,pts,c){
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pts.flat(),3))
  return add(p,new T.Line(geo,new T.LineBasicMaterial({color:c})))
 }
 function torus(p,x,y,z,r,t,c,n=24){
  return mesh(p,made('t/'+n+'/'+r+'/'+t,()=>new T.TorusGeometry(r,t,6,n)),x,y,z,c)
 }
 function sign(p,x,y,z,w,h,draw,W=512,H=256){
  const paper=document.createElement('canvas')
  paper.width=W;paper.height=H
  const ctx=paper.getContext('2d')
  draw(ctx,W,H)
  const map=new T.CanvasTexture(paper)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;maps.push(map)
  const mat=new T.MeshBasicMaterial({map,alphaTest:.39,side:T.DoubleSide})
  const m=add(p,new T.Mesh(new T.PlaneGeometry(w,h),mat),x,y,z)
  return m
 }
 function move(obj,f){dynamic.add(obj);movers.push(f);return obj}
 function bake(){
  root.updateMatrixWorld(true)
  const point=new T.Vector3(),ab=new T.Vector3(),ac=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3()
  function collect(container){
   const P=[],C=[],L=[],K=[],sources=[]
   let vertices=0
   const into=new T.Matrix4().copy(container.matrixWorld).invert()
   function visit(ob){
    if(ob!==container&&dynamic.has(ob)){collect(ob);return}
    if(!ob.visible)return
    if(ob!==container&&(ob.isMesh||ob.isLine)&&ob.material?.color&&!ob.material.map&&!ob.material.transparent){
     sources.push(ob)
     if(container===root&&ob.isMesh)vertices+=ob.geometry.index?.count??ob.geometry.attributes.position.count
    }
    for(const child of ob.children)visit(child)
   }
   visit(container)
   // Split only very large static worlds. A close-up room or moving group
   // keeps its original single batch and ordering. Ink wires stay separate.
   const cellWidth=8,minTriangles=450
   const cells=vertices>60000*3?new Map():null
   for(const ob of sources){
    const g=ob.geometry,attr=g.attributes.position,index=g.index,n=index?index.count:attr.count
    const m=new T.Matrix4().multiplyMatrices(into,ob.matrixWorld)
    const {r,g:gr,b:bl}=ob.material.color
    const get=(i,v)=>v.fromBufferAttribute(attr,index?index.getX(i):i).applyMatrix4(m)
    const ink=(arr,f)=>arr.push(r*f,gr*f,bl*f)
    if(ob.isLine){
     for(let j=1;j<n;j+=ob.isLineSegments?2:1){
      get(j-1,point);get(j,b);L.push(point.x,point.y,point.z,b.x,b.y,b.z);ink(K,1);ink(K,1)
     }
    }else{
     let pos=P,col=C
     if(cells){
      // Classify a complete source mesh by its transformed origin. Leave
      // long beams and upper roofs in the shared batch, so a street
      // corner's bounding sphere doesn't expand across half the town.
      const e=m.elements
      if(!g.attributes.normal)get(0,point)
      else point.set(e[12],e[13],e[14])
      if(point.y<cellWidth&&m.getMaxScaleOnAxis()<cellWidth){
       const key=Math.floor(point.x/cellWidth)+'/'+Math.floor(point.z/cellWidth)
       let cell=cells.get(key)
       if(!cell){cell=[[],[]];cells.set(key,cell)}
       pos=cell[0];col=cell[1]
      }
     }
     for(let j=0;j+2<n;j+=3){
      get(j,point);get(j+1,b);get(j+2,c)
      let f=1
      if(g.attributes.normal){
       ab.subVectors(b,point);ac.subVectors(c,point);ab.cross(ac).normalize()
       f=.69+.30*ab.z+.55*ab.y-.08*ab.x
       f=Math.min(1.38,Math.max(.38,f))
      }
      pos.push(point.x,point.y,point.z,b.x,b.y,b.z,c.x,c.y,c.z);ink(col,f);ink(col,f);ink(col,f)
     }
    }
    ob.removeFromParent()
   }
   const batches=[[P,C,false],[L,K,true]]
   if(cells)for(const cell of cells.values()){
    const [p,c]=cell
    // A few scattered fittings don't justify an extra draw call.
    if(p.length<minTriangles*9){
     for(let i=0;i<p.length;i++){P.push(p[i]);C.push(c[i])}
    }else batches.push(cell)
   }
   let pigment
   for(const [pos,col,wire] of batches){
    if(!pos.length)continue
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    g.setAttribute('color',new T.Float32BufferAttribute(col,3))
    if(cells)g.computeBoundingSphere()
    const obj=wire?new T.LineSegments(g,new T.LineBasicMaterial({vertexColors:true})):new T.Mesh(g,pigment??=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}))
    container.add(obj)
   }
  }
  collect(root)
  stock.clear();paint.clear()
 }
 function dispose(){
  root.traverse(ob=>{ob.geometry?.dispose();ob.material?.dispose()})
  for(const map of maps)map.dispose()
  root.clear()
 }
 return {root,group,box,cyl,ball,face,rod,line,torus,sign,move,rand,chapter,bake,dispose,update(t,d,flags){for(const fn of movers)fn(t,d,flags)}}
}
// Two screen registrations. A fixed noise plate runs across objects and sky.
// Differently angled strokes bite into the midtones, leaving sign type intact.
function inkPass(renderer){
 const T=THREE,target=new T.WebGLRenderTarget(8,8,{depthBuffer:true,stencilBuffer:false})
 target.texture.colorSpace=T.SRGBColorSpace
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const bytes=new Uint8Array(256*256*4)
 let rng=2468224
 for(let i=0;i<bytes.length;i++){rng=Math.imul(1664525,rng)+1013904223|0;bytes[i]=rng>>>24}
 const noise=new T.DataTexture(bytes,256,256)
 noise.wrapS=noise.wrapT=T.RepeatWrapping;noise.needsUpdate=true
 const uniforms={plate:{value:target.texture},paper:{value:noise},px:{value:new T.Vector2(1,1)}}
 const material=new T.ShaderMaterial({uniforms,depthTest:false,depthWrite:false,vertexShader:`
 varying vec2 u;
 void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
 varying vec2 u;
 uniform sampler2D plate;
 uniform sampler2D paper;
 uniform vec2 px;
 vec3 readInk(vec2 at){
  vec3 v=texture2D(plate,at).rgb;
  return max(1.055*pow(max(v,vec3(.00001)),vec3(.416667))-.055,vec3(.025));
 }
 void main(){
  vec2 q=gl_FragCoord.xy;
  vec4 grain=texture2D(paper,q/256.);
  vec4 grain2=texture2D(paper,(q+vec2(4.,76.))/568.);
  vec2 off=(grain2.xy-.5)*.67+(grain.xy-.5)*.73;
  vec2 st=u+px*off;
  vec3 col=readInk(st);
  vec3 other=readInk(st+vec2(1.13*px.x,.41*px.y));
  float edge=smoothstep(.20,.82,length(other-col));
  float light=dot(col,vec3(.24,.58,.18));
  float mid=smoothstep(.13,.42,light)*(1.-smoothstep(.68,.9,light));
  float cut=sin((q.x+q.y*.64+off.x*.44)*1.52);
  float cut2=sin((q.x*.4-q.y)*1.55);
  col=mix(col,vec3(.032,.125,.15),mid*(.086*smoothstep(.78,.98,cut)+.051*smoothstep(1.4,1.78,cut+cut2)));
  col.r=mix(col.r,other.r,edge*.19);
  col+=.041*(grain.z-.5)+.024*(grain2.a-.5);
  col=mix(col,vec3(.98,.89,.69),smoothstep(.991,1.,grain.w)*(.08+.13*grain2.b));
  col=mix(col,vec3(.025,.11,.13),smoothstep(.985,.999,grain.y)*.25);
  float corner = smoothstep(.21,.78,length(u-.5));
  col *= 1.024-.34*corner;
  col = mix(vec3(.037,.047,.095),col,vec3(.99,.994,.982));
  col += vec3(.019,.002,-.015)*light - vec3(.013,.002,-.019)*(1.-light);
  gl_FragColor=vec4(col,1.);
 }`})
 scene.add(new T.Mesh(new T.PlaneGeometry(2,2),material))
 return {resize(w,h){target.setSize(w,h);uniforms.px.value.set(1/w,1/h)},draw(world,eye){
  renderer.setRenderTarget(target);renderer.render(world,eye)
  renderer.setRenderTarget(null);renderer.render(scene,cam)
 }}
}

// Use the local rasterizer on machines which would implement the complete
// WebGL ink shader in software. Probe a throwaway surface before requesting
// any context on a game canvas, so the latter stays available for 2D fallback.
let pierGPU
function pierContext(canvas){
 const options={alpha:false,antialias:false,powerPreference:'high-performance'}
 if(pierGPU==null){
  const gl=document.createElement('canvas').getContext('webgl2',{...options,failIfMajorPerformanceCaveat:true})
  const ext=gl?.getExtension('WEBGL_debug_renderer_info')
  pierGPU=!!gl&&!(ext&&/swiftshader|llvmpipe|software/i.test(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)))
  gl?.getExtension('WEBGL_lose_context')?.loseContext()
 }
 return pierGPU?canvas.getContext('webgl2',options):null
}
