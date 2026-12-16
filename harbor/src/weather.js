// A few moving things with local causes: steam comes from a vent, paper birds
// hang over the cable, rain runs off the eaves. They have no collision or UI.
function saltWeather(H,gl,paints,ship){
 const {root,group:G,move:M,box:B,cyl:C,rod:R,torus:O,face:F,rand:r,sign:S}=H
 const T=THREE,pi=Math.PI,tau=2*pi,ink='#172839',lime='#ecdfa5',rust='#a04932',damp='#397472'
 // The watchman's patched binoculars now have glass, rings and a tripod.
 const glass=G(ship,-6.85,0,1.1,.65)
 for(let i of [-1,1]){
  const a=G(glass,i*.128,1.33,0);a.rotation.x=1.33
  for(const z of [-.311,-.141,.31])C(a,0,z,0,.152,.152,.07,ink).rotation.x=0
  C(a,0,.35,0,.117,.128,.049,'#679c96');C(a,0,.375,0,.083,.091,.021,ink)
  C(a,0,.047,.065,.043,.043,.67,rust)
  C(a,0,.042,0,.137,.139,.441,'#325562',16)
  for(let j=0;j<4;j++)C(a,0,.145+j*.033,0,.143,.143,.014,ink,16)
  C(a,0,.389,0,.074,.074,.016,'#345868',18)
  C(a,0,.402,0,.062,.062,.017,'#1c3547',18)
  C(a,.022,.417,.029,.017,.017,.009,'#8db7bc',8)
  for(let j=-1;j<2;j++)C(a,0,.295+j*.025,0,.159,.159,.012,j===0?'#967852':'#2c444b',16)
  C(a,0,-.351,0,.136,.138,.029,'#6d8c90',16)
  C(a,0,-.372,0,.109,.119,.027,'#153346',16)
  R(a,[i*.092,.376,.063],[i*.087,.376,.052],.013,'#cbc6a0')
 
 }
 C(glass,0,1.205,0,.085,.084,.089,rust)
 C(glass,0,1.314,.244,.041,.055,.149,'#937a4d',12).rotation.x=Math.PI/2
 C(glass,0,1.314,.325,.041,.041,.04,ink,10).rotation.x=Math.PI/2
 R(glass,[0,1.12,0],[0,1.38,0],.067,ink);R(glass,[-.123,1.33,0],[.123,1.33,0],.037,rust)
 for(let i of [-1,1]){
  const h=G(ship,i*8.91,0,2.32);h.scale.set(.394,.319,.898)
  B(h,0,1.18,0,1.3,.09,1.04,ink)
  for(let dx of [-.46,.46])B(h,dx,.55,.501,.09,1.18,.043,'#ddad61')
  for(let j=0;j<4;j++)B(h,0,.26+j*.22,.515,.69,.037,.031,ink)
 }
 // The exact turns of a printed toy are imitated by a noodle shop shutter.
 // A delayed note on paper stays readable with all sound turned off.
 const shutter=G(root,-5.06,0,2.38,1.35)
 B(shutter,0,1.88,0,.77,.91,.07,ink)
 const leaves=[]
 for(let i=0;i<6;i++){let l=G(shutter,0,2.23-i*.14,.044);B(l,0,0,0,.7,.127,.04,i%2?damp:'#356466');leaves.push(l)}
 B(shutter,0,1.86,.056,.65,.81,.018,'#ffa342')
 for(let i=0;i<leaves.length;i++){
  leaves[i].position.z=.134
  M(leaves[i],(t,dt,f)=>{leaves[i].rotation.x=f.gifts.foundry?-.74+.54*Math.sin(t*3.09-i*.52):-.18})
 }
 // Dripping kettle on one side of the street and low suspended heat over it.
 const kettle=G(root,-4.28,0,2.5,1.33)
 C(kettle,0,.496,0,.34,.41,.97,ink);C(kettle,0,.96,0,.39,.39,.107,rust)
 C(kettle,0,1.115,0,.248,.137,.28,'#897057');C(kettle,0,1.28,0,.117,.264,.109,'#ca864d')
 for(const y of [.171,.252,.887])C(kettle,0,y,0,.418-(y*.056),.418-(y*.056),.027,'#4b6870',16)
 C(kettle,0,1.34,0,.083,.074,.036,ink,12)
 C(kettle,0,1.369,0,.049,.047,.059,rust,10)
 C(kettle,0,1.398,0,.074,.074,.019,'#c4935b',12)
 R(kettle,[.365,1.349,0],[.385,1.376,0],.064,'#9f8964',10)
 R(kettle,[.385,1.376,0],[.39,1.387,0],.047,ink,10)
 O(kettle,0,1.3,0,.21,.016,ink,12);R(kettle,[.152,1.06,0],[.368,1.36,0],.05,'#b47042')
 const sky=G(root)
 for(let i=0;i<10;i++){
  const bird=G(sky,0,0,0)
  for(let k of [-1,1]){
   let g=G(bird);F(g,[[0,0,0],[k*.37,.125,0],[k*.72,.023,.024],[k*.31,.056,.014]],i%4?ink:lime)
   M(g,t=>g.rotation.z=k*(.095+.33*Math.sin(4*t+2.7*i)))
  }
  M(bird,t=>{const a=t*.042+i*.065;bird.position.set(Math.cos(a)*24+9,7+i*.28+.36*Math.sin(a*9+i),-16+Math.sin(a)*22-i*.58);bird.rotation.y=-a-1.4})
 }
 // Multi-coloured laundry cart outside the cut; the drying linen was once a sail.
 const cart=G(root,3.72,0,-2.62,-.98)
 for(let i of [-1,1]){
  const axle=G(cart,.52*i,.325,.236)
  O(axle,0,0,0,.306,.045,ink,14)
  for(let j=0;j<5;j++)R(axle,[0,0,0],[.304*Math.cos(j*tau/5),.304*Math.sin(j*tau/5),0],.017,'#a76c43')
  B(cart,.814*i,.915,-.186,.056,1.12,.056,rust)
 }
 B(cart,0,.564,0,1.76,.14,.824,damp);B(cart,0,.771,0,1.64,.31,.63,'#8f643d')
 R(cart,[-.81,1.47,-.17],[.81,1.47,-.17],.021,ink)
 for(let i=0;i<7;i++){
  const q=G(cart,-.72+i*.237,1.48,-.168)
  B(q,0,-.219,0,.189,.438+r()*.11,.025,[lime,'#c24c30','#477988'][i%3])
  M(q,(t,dt,f)=>{
   const wind=sky34(f).wind
   q.rotation.x=(.21+wind*.33)*Math.sin(2.5*t+i*.66+wind*Math.sin(t*3))-.18-wind*.45
  })
 }
 // Impressions leave physical traces with no HUD. A tag can still be read in the dark.
 // The cart wears three refillable soap tins rather than a printed label.
 for(const k of [-1,0,1]){
  B(cart,.46*k,.769,.343,.407,.221,.049,'#3c6567')
  B(cart,.46*k,.785,.371,.378,.139,.022,k===1?'#5c8e86':'#27555c')
  R(cart,[.46*k-.07,.829,.39],[.46*k+.07,.829,.39],.012,'#bea371')
  for(let j=-1;j<2;j++)B(cart,.46*k+j*.073,.75,.388,.033,.026,.012,'#73938a')
 }
 for(let i=0;i<7;i++){
  const x=-.72+i*.237
  B(cart,x-.042,1.474,-.15,.021,.088,.026,i%2?'#c4a36f':'#bb7d54').rotation.z=.125
  B(cart,x+.044,1.467,-.15,.021,.092,.026,'#b99e76').rotation.z=-.05
 }
 if(gl){
  // Steam is a translucent particle volume, never covering the whole image.
  const steam=paints.shade.map
  for(let i=0;i<13;i++){
   const sprite=new T.Sprite(new T.SpriteMaterial({map:steam,color:'#ffe2bd',transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
   kettle.add(sprite)
   M(sprite,t=>{
    const n=(t*.34+i/13)%1;sprite.scale.set(.25+n*.77,.41+n,1)
    sprite.material.color.setRGB(3,2.35,1.8);sprite.material.opacity=.9*Math.sin(n*pi)
    sprite.position.set(.36+Math.sin(n*4+t+i*.15)*.11,1.34+n*1.76,.03+.41*n)
   })
  }
  const map=paints.heat.map
  for(let [x,y,z] of [[-.15,.03,5.8],[3.21,.03,3],[-1.31,.03,-5.6],[1.28,.03,-10.1],[-3.4,.03,-15],[3.81,.03,-22]]){
   const obj=new T.Mesh(new T.PlaneGeometry(1.21+r()*1.6,4+r()*7),new T.MeshBasicMaterial({map,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
   obj.position.set(x,y,z);obj.rotation.x=-pi/2;root.add(obj)
   M(obj,t=>obj.material.opacity=.27+.062*Math.sin(t*.9+x))
  }
 }
 // Each square of rain is planted in world space, including the moving
 // crossing. Refill only the far edge of the field, behind the horizon
 // of legible drops. No streaks inside the workrooms or waiting shelters.
 const roof34=[
  [22.05,-24.22,23.02,-22.68],[9.43,-31.65,14.61,-17.98],[14.57,-27.96,16.93,-24.84],
  [18.62,-22.2,22.71,-18.5],[18.62,-31.49,22.71,-27.9],
  [80.41,-65.63,86.66,-57.92],[72.11,46.85,78.13,51.8],
  [124.3,-55.2,130.5,-51.1],[107.12,16.7,113.19,21.3],[117.8,75.4,124.2,79.46],
  [5.22,-27.9,9.47,-22.8],[106,8.11,116,16.9],[111,-6.3,117,-1.68]
 ]
 const count=gl?165:49,N=count*3*6
 const drops=new Float32Array(N*9)
 const geometry=new T.BufferGeometry(),attr=new T.BufferAttribute(drops,3)
 geometry.setAttribute('position',attr)
 const rain=new T.LineSegments(geometry,new T.LineBasicMaterial({color:'#d9ece3',transparent:true,opacity:0,depthWrite:false}))
 rain.frustumCulled=false;root.add(rain)
 const keys=[]
 function fill(x,z){
  const slot=((x%3+3)%3)*3+(z%3+3)%3,id=x*1009+z
  if(keys[slot]===id)return
  keys[slot]=id
  let seed=(id*65537+199)>>>0,at=slot*N
  const sample=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
  for(let i=0;i<count;i++){
   const u=(x+sample())*11,v=(z+sample())*11,y=sample()*5.7,l=.045+sample()*.116
   if(roof34.some(([a,b,c,d])=>u>a&&u<c&&v>b&&v<d)){drops.fill(0,at,at+18);at+=18;continue}
   for(let j=-1;j<=1;j++){
    const h=y+j*5.7
    drops[at++]=u;drops[at++]=h;drops[at++]=v
    drops[at++]=u+.18*l;drops[at++]=h-l;drops[at++]=v+.065*l
   }
  }
  attr.needsUpdate=true
 }
 M(rain,(t,dt,f)=>{
  const sky=sky34(f)
  rain.visible=sky.wet>.005&&!f.reduce
  if(!rain.visible||!f.eye)return
  const x=Math.floor(f.eye.x/11),z=Math.floor(f.eye.z/11)
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)fill(x+i,z+j)
  rain.position.y=Math.floor(f.eye.y/5.7)*5.7+1.7-((t*4.8)%5.7)
  rain.material.opacity=sky.wet*(.233+calendar21.daylight(f.minute)*.1)
 })
}
// Small places where the house paint has thinned. Use a world-sized sheet so
// throwing the view left and right does not drag highlights across the walls.
function saltPigment(root,paint) {
 const wash=paint.road.map
 function apply(shader){
  shader.uniforms.harborWash={value:wash}
  shader.vertexShader='varying vec3 localSalt;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalSalt = position;')
  shader.fragmentShader='varying vec3 localSalt;\nuniform sampler2D harborWash;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 wh = vec2(localSalt.x + .68*localSalt.z,localSalt.y-.71*localSalt.z);
   vec3 fleck = texture2D(harborWash,abs(fract(wh*.18+.57)*2.-1.)).rgb;
   float relief=clamp((fleck.r+.81*fleck.g+.3*fleck.b)*2.2-.24,-.08,.18);
   diffuseColor.rgb*=1.+relief;
   diffuseColor.rgb+=vec3(.021,.037,.04)*max(0.,relief-.11);
  `)
 }
 root.traverse(o=>{if(o.isMesh&&o.material?.vertexColors&&!o.material.map)o.material.onBeforeCompile=apply})
}

// Project real street lamps through a broken film of water. The fleck
// stays in paving coordinates, only the reflected image moves with the eye.
// No second scene or cube render. CPU uses the same dry plate and geometry.
function saltGlaze23(H,paints,gl){
 if(!gl)return
 const damp34={value:0},day={value:0},hull={value:new THREE.Vector2()},skyline={value:paints.sky.map}
 H.move(H.group(H.root),(t,dt,f)=>{
  day.value=calendar21.daylight(f.minute);damp34.value=sky34(f).wet
  const boat=ferryPosition(f.boat)
  hull.value.set(boat.x,boat.z)
 })
 function world(shader){
  shader.vertexShader='varying vec3 whSurface;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n whSurface=(modelMatrix*vec4(position,1.)).xyz;')
  shader.fragmentShader='varying vec3 whSurface;\n'+shader.fragmentShader
 }
 paints.road.onBeforeCompile=shader=>{
  world(shader)
  shader.uniforms.whDay=day;shader.uniforms.damp34=damp34
  shader.fragmentShader=`
   uniform float whDay,damp34;
   float reflection23(vec2 p,vec2 source, float height, float wide){
    vec2 ray=source-cameraPosition.xz;
    vec2 axis=ray*inversesqrt(.01+dot(ray,ray));
    vec2 uv=p-mix(cameraPosition.xz,source,cameraPosition.y/(height+cameraPosition.y));
    vec2 dist=vec2(dot(axis,uv)*.45,dot(vec2(-axis.y,axis.x),uv)*wide);
    return 1./(1.+8.*dot(dist,dist));
   }
  `+shader.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    vec2 p=whSurface.xz;
    float water=.056+.011*sin(p.x*3.1+sin(p.y*3.67)*.58)+.009*sin(3.84*p.y-2.51*p.x)+.004*sin(p.y*17.3+p.x*6.71+sin(p.x*8.5)*2.1);
    float wear=diffuseColor.r;
    float film=smoothstep(.031,.056,water)*smoothstep(.017,.039,wear);
    float variation=clamp(1.+(water-.055)*13.+(wear-.046)*6.,.48,1.22);
    vec2 gleam=p+vec2(6.3*water-0.34,6.2*wear-.23);
    float lamps=reflection23(gleam,vec2(4.56,-3.36),3.58,1.8)+reflection23(gleam,vec2(4.56,-10.),3.58,2.1)+reflection23(gleam,vec2(4.56,5.84),3.58,1.9);
    float shop=reflection23(gleam,vec2(-3.8,-4.31),4.33,1.38);
    float eaves=reflection23(gleam,vec2(-4.,3.4),3.,2.41)+reflection23(gleam,vec2(-4.,-8.3),2.72,1.5);
    vec3 wet=vec3(.32,.219,.133)*lamps+vec3(.51,.204,.051)*shop+vec3(.069,.195,.192)*eaves;
    float street=1.-smoothstep(1.8,5.9,abs(p.x));
    diffuseColor.rgb*=mix(.88,1.16,whDay)*mix(.88,1.01,variation);
    diffuseColor.rgb*=1.-.15*damp34;
    diffuseColor.rgb+=film*variation*(.73+.79*damp34)*(mix(vec3(.008,.016,.029),vec3(.029,.055,.066),whDay)*street+wet*(1.-.81*whDay));
  `)
 }
 const oldWater=paints.water.onBeforeCompile
 paints.water.onBeforeCompile=shader=>{
  oldWater(shader)
  world(shader)
  shader.uniforms.whHull=hull
  shader.uniforms.whSky=skyline
  shader.fragmentShader=`
   uniform vec2 whHull;
   uniform sampler2D whSky;
   float lightTrack(vec2 p, vec2 source, float k){
    vec2 D=source-cameraPosition.xz;
    vec2 C=p-cameraPosition.xz;
    float d=max(1.,length(D));
    float travel=dot(C,D)/d;
    float side=dot(C,vec2(D.y,-D.x))/d;
    side=side/(k+.022*max(0.,travel));
    return smoothstep(0.,.25,travel/d)*(1.-smoothstep(d-2.,d+1.,travel))/(1.+3.*side*side);
   }
  `+shader.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec3 sight=normalize(whSurface-cameraPosition);
    vec2 d=mat2(.98007,-.19867,.19867,.98007)*sight.xz;
    float scale=max(.001,max(abs(d.x),abs(d.y)));
    float u=(abs(d.x)>abs(d.y)?-d.y*sign(d.x):-d.x*sign(d.y))/scale;
    float v=.135+(-sight.y*.833)/scale;
    vec2 skyUV=vec2(.5+.5*u+.024*s, v+.022*wave+.009*s);
    vec3 coast=texture2D(whSky,vec2(clamp(skyUV.x,.0,1.),clamp(skyUV.y,.136,.75))).rgb;
    float skim=clamp(1.13+sight.y,0.,1.);
    diffuseColor.rgb=mix(diffuseColor.rgb,coast*(.86+sun*.91),.064+.49*skim*skim);
    vec2 f=whSurface.xz+vec2(s,wave)*.61;
    vec3 lamp=vec3(.94,.52,.216)*lightTrack(f,vec2(100.4,-51.),.38)
      +vec3(.31,.63,.55)*lightTrack(f,vec2(102.,60.),.52)
      +vec3(.54,.61,.74)*lightTrack(f,vec2(53.,-61.),.47)
      +vec3(.85,.49,.32)*lightTrack(f,vec2(69.47,54.72),.38)
      +vec3(.212,.559,.537)*lightTrack(f,whHull,.86)
      +vec3(.966,.491,.149)*lightTrack(f,vec2(23.33,.68),.37)
      +vec3(.349,.393,.407)*lightTrack(f,vec2(.38,-29.84),.421);
    float mark=smoothstep(.36,.93,s*wave+.24*wave);
    diffuseColor.rgb+=lamp*(.106+.82*mark)*(1.-sun*.83);
    vec2 wake=(whSurface.xz-whHull)/vec2(4.25,3.31);
    diffuseColor.rgb*=.59+.41*smoothstep(.28,1.368,dot(wake,wake)+.093*wave);
   `)
 }
}
