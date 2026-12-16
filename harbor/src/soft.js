// Salt Pier on a CPU. The same scene, camera, hinged doors and atlas UVs as the
// WebGL pass. Nothing is captured from the GPU. Draw only on requested frames.
function softPier(canvas,cutout=false){
 const ctx=canvas.getContext('2d',{alpha:cutout})
 if(!ctx)throw Error('The pier needs an unused drawing surface.')
 const T=THREE,mv=new T.Matrix4(),pigments=new WeakMap(),papers=new WeakMap()
 const lut=new Uint8Array(8193)
 for(let i=0;i<lut.length;i++){
  const x=i/8192
  lut[i]=Math.round(255*(x<=.0031308?12.92*x:1.055*x**(1/2.4)-.055))
 }
 // Pixels use the native byte order of a canvas ImageData buffer.
 const little=new Uint8Array(new Uint32Array([1]).buffer)[0]===1
 function rgb(r,g,b){
  const a=lut[Math.min(8192,(r*8192+.5)|0)]||0
  const c=lut[Math.min(8192,(g*8192+.5)|0)]||0
  const d=lut[Math.min(8192,(b*8192+.5)|0)]||0
  return little?(0xff000000|a|c<<8|d<<16):(a<<24|c<<16|d<<8|255)
 }
 function plain(c){return rgb(c.r,c.g,c.b)}
 // printShop already baked the lamp and face angle into linear vertex colours.
 function inks(attribute,stride){
  if(!attribute)return null
  let a=pigments.get(attribute)
  if(a&&a.v===attribute.version)return a.p
  const c=attribute.array,p=new Uint32Array(Math.ceil(c.length/stride))
  for(let i=0,j=0;i<c.length;i+=stride)p[j++]=rgb(c[i],c[i+1],c[i+2])
  pigments.set(attribute,{v:attribute.version,p})
  return p
 }
 function texture(map,alpha){
  let t=papers.get(map)
  if(!t||t.version!==map.version){
   const image=map.image,w=image.width,h=image.height
   const data=image.getContext('2d').getImageData(0,0,w,h).data
   t={w,h,pixels:new Uint32Array(data.buffer),alpha:alpha*255,version:map.version}
   papers.set(map,t)
  }
  // The two eye expressions share an atlas. UV offsets can change every draw
  // without changing texture.version. Receipt reprints update the pixels too.
  t.su=map.repeat.x*t.w;t.ou=map.offset.x*t.w
  t.sv=(map.flipY?-1:1)*map.repeat.y*t.h;t.ov=(map.flipY?1-map.offset.y:map.offset.y)*t.h
  return t
 }
 let W=0,H=0,cx,cy,fx,fy,near,far,im,pixels,depth,grain
 function resize(w,h){
  if(!(w>0&&h>0))return
  const s=Math.min(1,Math.sqrt(860000/(w*h)))
  w=Math.max(1,Math.round(w*s));h=Math.max(1,Math.round(h*s))
  if(W===w&&H===h)return
  W=canvas.width=w;H=canvas.height=h
  cx=W*.5-.5;cy=H*.5-.5
  im=ctx.createImageData(W,H)
  pixels=new Uint32Array(im.data.buffer);depth=new Float32Array(W*H)
  grain=new Int8Array(W*H)
  let seed=43907
  for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){
   seed=(Math.imul(seed,1664525)+1013904223)|0
   const n=seed>>>24
   // Fixed register. Paper fibres and angled cuts don't swim as the eye turns.
   const hatch=((x*13+y*8+(n&3))&63)<7?1:0
   grain[i]=n>253?43+(n&3)*4:n<2?-21:(((n>>4)-8)*.68)-hatch*11
  }
 }
 function finish(){
  const b=im.data
  for(let i=0,j=0;i<grain.length;i++,j+=4){
   const k=grain[i],r=b[j],g=b[j+1],l=b[j+2]
   if(k>40){
    b[j]=r+((250-r)*k>>8);b[j+1]=g+((224-g)*k>>8);b[j+2]=l+((169-l)*k>>8)
   }else{
    // Preserve thin dark type and the paper of the old slip.
    const cut=k< -9&&(r+g+l<175||r+g+l>560)?k>>2:k
    const edge=j+4<b.length?(b[j+4]-r):0
    b[j]=r+cut+(edge>>3);b[j+1]=g+cut;b[j+2]=l+cut
   }
   b[j+3]=cutout&&depth[i]<=Math.fround(1/far)?0:255
  }
  ctx.putImageData(im,0,0)
 }

 // Rasterise at pixel centres. 1/d, u/d and v/d are affine in screen space.
 // Flat and textured triangles share depth, including ink on the swinging door.
 function triangle(ax,ay,az,bx,by,bz,dx,dy,dz,ink,map,au,av,bu,bv,du,dv){
  az=1/az;bz=1/bz;dz=1/dz
  ax=cx+fx*ax*az;bx=cx+fx*bx*bz;dx=cx+fx*dx*dz
  const x0=Math.max(0,Math.ceil(Math.min(ax,bx,dx))),x1=Math.min(W-1,Math.floor(Math.max(ax,bx,dx)))
  if(x0>x1)return
  ay=cy+fy*ay*az;by=cy+fy*by*bz;dy=cy+fy*dy*dz
  const y0=Math.max(0,Math.ceil(Math.min(ay,by,dy))),y1=Math.min(H-1,Math.floor(Math.max(ay,by,dy)))
  if(y0>y1)return
  const abx=bx-ax,aby=by-ay,adx=dx-ax,ady=dy-ay,area=abx*ady-aby*adx
  if(Math.abs(area)<1e-7)return
  const uX=ady/area,uY=-adx/area,vX=-aby/area,vY=abx/area
  const db=bz-az,dd=dz-az
  let samples=null,mw=0,mh=0
  if(map){
   samples=map.pixels;mw=map.w;mh=map.h
   au=(au*map.su+map.ou)*az;av=(av*map.sv+map.ov)*az
   bu=(bu*map.su+map.ou)*bz-au;bv=(bv*map.sv+map.ov)*bz-av
   du=(du*map.su+map.ou)*dz-au;dv=(dv*map.sv+map.ov)*dz-av
  }
  // Clip long spans against the three half-planes before depth tests. The
  // one-pixel guard keeps nearly horizontal shared edges watertight.
  const left=x0-ax,wide=x1-x0>48,wx=-uX-vX,uxInv=1/uX,vxInv=1/vX,wxInv=1/wx
  for(let y=y0;y<=y1;y++){
   const top=y-ay
   let u=left*uX+top*uY,v=left*vX+top*vY
   let i=y*W+x0,x=x0,last=x1
   if(wide){
    let first=0,end=x1-x0
    const w=1-u-v
    if(uX>0)first=Math.max(first,-u*uxInv)
    if(vX>0)first=Math.max(first,-v*vxInv)
    if(wx>0)first=Math.max(first,-w*wxInv)
    if(uX<0)end=Math.min(end,-u*uxInv)
    if(vX<0)end=Math.min(end,-v*vxInv)
    if(wx<0)end=Math.min(end,-w*wxInv)
    if(end<first-1)continue
    const off=Math.max(0,Math.floor(first))
    u+=uX*off;v+=vX*off;i+=off;x+=off
    last=Math.min(x1,x0+Math.ceil(end))
   }
   for(;x<=last;x++,u+=uX,v+=vX,i++){
    if(u< -1e-7||v< -1e-7||u+v>1.0000001)continue
    const z=az+db*u+dd*v
    if(z<depth[i])continue
    if(map){
     const tx=Math.min(mw-1,Math.max(0,((au+bu*u+du*v)/z)|0))
     const ty=Math.min(mh-1,Math.max(0,((av+bv*u+dv*v)/z)|0))
     const p=samples[tx+ty*mw]
     if((little?p>>>24:p&255)<map.alpha)continue
     pixels[i]=p
    }else pixels[i]=ink
    depth[i]=z
   }
  }
 }
 // Sutherland–Hodgman against the near plane. Large ground triangles can
 // cross the eye while both feet and the far quay are still in view.
 const src=new Float64Array(15),cut=new Float64Array(20)
 function clipped(ax,ay,az,bx,by,bz,dx,dy,dz,ink,map,au,av,bu,bv,du,dv){
  src[0]=ax;src[1]=ay;src[2]=az;src[3]=au;src[4]=av
  src[5]=bx;src[6]=by;src[7]=bz;src[8]=bu;src[9]=bv
  src[10]=dx;src[11]=dy;src[12]=dz;src[13]=du;src[14]=dv
  let n=0
  for(let i=0,j=10;i<15;j=i,i+=5){
   const end=src[i+2],start=src[j+2]
   if((start<near)!==(end<near)){
    const k=(near-start)/(end-start)
    for(let l=0;l<5;l++)cut[n++]=src[j+l]+k*(src[i+l]-src[j+l])
   }
   if(end>=near)for(let l=0;l<5;l++)cut[n++]=src[i+l]
  }
  for(let i=5;i+5<n;i+=5){
   triangle(cut[0],cut[1],cut[2],cut[i],cut[i+1],cut[i+2],cut[i+5],cut[i+6],cut[i+7],ink,map,cut[3],cut[4],cut[i+3],cut[i+4],cut[i+8],cut[i+9])
  }
 }
 function stroke(ax,ay,az,bx,by,bz,ink){
  if(az<near){
   const k=(near-az)/(bz-az);ax+=k*(bx-ax);ay+=k*(by-ay);az=near
  }else if(bz<near){
   const k=(near-bz)/(az-bz);bx+=k*(ax-bx);by+=k*(ay-by);bz=near
  }
  az=1/az;bz=1/bz
  ax=cx+fx*ax*az;ay=cy+fy*ay*az;bx=cx+fx*bx*bz;by=cy+fy*by*bz
  const dx=bx-ax,dy=by-ay
  let lo=0,hi=1
  if(dx!==0){const a=-ax/dx,b=(W-ax)/dx;lo=Math.max(lo,Math.min(a,b));hi=Math.min(hi,Math.max(a,b))}
  if(dy!==0){const a=-ay/dy,b=(H-ay)/dy;lo=Math.max(lo,Math.min(a,b));hi=Math.min(hi,Math.max(a,b))}
  if(lo>hi)return
  const count=Math.max(1,Math.ceil((hi-lo)*Math.max(Math.abs(dx),Math.abs(dy))))
  for(let j=0;j<=count;j++){
   const k=lo+(hi-lo)*j/count,x=Math.round(ax+dx*k),y=Math.round(ay+dy*k)
   if(x<0||x>=W||y<0||y>=H)continue
   const i=y*W+x,z=(az+(bz-az)*k)*1.0004
   if(z>=depth[i]){pixels[i]=ink;depth[i]=z}
  }
 }
 const sheets=[],frustum=new T.Frustum(),viewProjection=new T.Matrix4()
 let eyeView
 function drawObject(obj){
  if(!obj.isMesh&&!obj.isLine)return
  const g=obj.geometry,mat=obj.material
  if(!g?.attributes.position||!mat?.visible)return
  if(obj.frustumCulled&&!frustum.intersectsObject(obj))return
  const m=mv.multiplyMatrices(eyeView,obj.matrixWorld).elements
  const A=m[0],B=m[4],C=m[8],D=m[12],E=m[1],F=m[5],G=m[9],I=m[13]
  const J=-m[2],K=-m[6],L=-m[10],M=-m[14]
  const p=g.attributes.position.array,uv=g.attributes.uv?.array,idx=g.index?.array
  const count=idx?idx.length:p.length/3,edge=obj.isLine,stride=edge?2:3
  const cols=inks(g.attributes.color,stride*3),base=plain(mat.color)
  const map=mat.map&&uv?texture(mat.map,mat.alphaTest):null
  for(let s=0,k=0;s+stride<=count;s+=stride,k++){
   const a=(idx?idx[s]:s)*3,b=(idx?idx[s+1]:s+1)*3
   const x=p[a],y=p[a+1],z=p[a+2],r=p[b],q=p[b+1],w=p[b+2]
   const az=J*x+K*y+L*z+M,bz=J*r+K*q+L*w+M
   const ink=cols?cols[k]:base
   if(edge){
    if(Math.max(az,bz)<near||Math.min(az,bz)>far)continue
    stroke(A*x+B*y+C*z+D,E*x+F*y+G*z+I,az,A*r+B*q+C*w+D,E*r+F*q+G*w+I,bz,ink)
    continue
   }
   const d=(idx?idx[s+2]:s+2)*3,h=p[d],j=p[d+1],l=p[d+2],dz=J*h+K*j+L*l+M
   if(Math.max(az,bz,dz)<near||Math.min(az,bz,dz)>far)continue
   const ax=A*x+B*y+C*z+D,bx=A*r+B*q+C*w+D,dx=A*h+B*j+C*l+D
   const ay=E*x+F*y+G*z+I,by=E*r+F*q+G*w+I,dy=E*h+F*j+G*l+I
   let au=0,av=0,bu=0,bv=0,du=0,dv=0
   if(map){
    const i0=a/3*2,i1=b/3*2,i2=d/3*2
    au=uv[i0];av=uv[i0+1];bu=uv[i1];bv=uv[i1+1];du=uv[i2];dv=uv[i2+1]
   }
   if(Math.min(az,bz,dz)<near)clipped(ax,ay,az,bx,by,bz,dx,dy,dz,ink,map,au,av,bu,bv,du,dv)
   else triangle(ax,ay,az,bx,by,bz,dx,dy,dz,ink,map,au,av,bu,bv,du,dv)
  }
 }
 // Render the skyline and other canvas prints after the solid geometry.
 // Hidden texels then never reach the perspective division or alpha test.
 function opaqueFirst(obj){
  if(obj.material?.map)sheets.push(obj)
  else drawObject(obj)
 }
 function draw(world,eye){
  if(!W||!H)return
  world.updateMatrixWorld()
  eye.updateMatrixWorld()
  eyeView=eye.matrixWorldInverse
  frustum.setFromProjectionMatrix(viewProjection.multiplyMatrices(eye.projectionMatrix,eyeView))
  fx=eye.projectionMatrix.elements[0]*W*.5;fy=-eye.projectionMatrix.elements[5]*H*.5
  near=eye.near;far=eye.far
  pixels.fill(world.background?.isColor?plain(world.background):rgb(.01,.06,.08))
  depth.fill(1/far)
  world.traverseVisible(opaqueFirst)
  for(const sheet of sheets)drawObject(sheet)
  sheets.length=0
  finish()
 }
 return {resize,draw}
}
