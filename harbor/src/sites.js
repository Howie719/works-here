// The Last Crossing / Carbon Paper. Local +z points out of the counter,
// +x runs along it towards the water. World coordinates resume at the mast.
function buildSite(H) {
  const {root,group,box,cyl,ball,face,rod,line,torus,sign,move,rand,chapter}=H
  if(chapter!==2 && chapter!==3) return
  const pi=Math.PI, sin=Math.sin, cos=Math.cos
  const ink='#09242e', black='#061d26', sea='#17434a', blue='#256064', teal='#43817b',
    sage='#96b7a2', ivory='#e4e5d0', flax='#c9c698', scarlet='#ad5b42', sun='#d9b071',
    coral='#c98564', rust='#733931'
  const shop=group(root,-2.44,0,-.55,pi/2)
  const hook=(g,A,B,r,c=ink)=>rod(g,A,B,r,c,6)
  function cord(g,a,b,sag,r=.012,color=ink) {
    const points=Array.from({length:13},(_,i)=>{
      const t=i/12
      return a.map((v,k)=>v+(b[k]-v)*t-(k===1?sag*4*t*(1-t):0))
    })
    for(let i=0;i<12;i++)hook(g,points[i],points[i+1],r,color)
  }
  function dial(g,x,y,z,r,d,c,n=14) {
    const body=cyl(g,x,y,z,r,r,d,c,n)
    body.rotation.x=pi/2
    return body
  }
  // Narrow gouges expose primer and the undercoat along the board edges.
  function wear(g,x,y,z,w,h,n,tone=flax) {
    for(let i=0;i<n;i++) {
      const u=x+w*(rand()-.5), v=y+h*(rand()-.5), d=.016+rand()*.093
      face(g,[[u,v,z],[u+d,v+.007,z],[u+.22*d,v+.006+rand()*.012,z]],i%4?tone:ink)
    }
  }
  function stack(g,x,y,z,angle,depth=5) {
    const pad=group(g,x,y,z,angle)
    box(pad,0,.009,0,.247,.018,.321,rust)
    for(let i=0;i<depth;i++) {
      box(pad,(rand()-.5)*.022,.02+i*.007,0,.22,.007,.3,i%3?ivory:flax).rotation.y=(rand()-.5)*.135
    }
    const top=.018+depth*.007
    for(let i=0;i<6;i++)box(pad,-.014,top,-.074+i*.024,.126+rand()*.036,.002,.004,blue)
    box(pad,.051,top,.089,.067,.003,.019,scarlet)
  }
  // Canvas across the counters. The short folds are separate planes, so the
  // colour break remains legible from underneath and at street level.
  function awning(ferry) {
    const g=shop, start=-2.02, end=2.13, pieces=ferry?13:9
    const back=ferry?-2.34:-1.72, h=ferry?2.45:2.52
    const stripes=ferry?[teal,sage,blue,'#bed1b0']:[sea,blue,'#235559',blue]
    const edge=(i,z)=>[start+(end-start)*i/pieces,h+.17*(.4-z)-.071*sin(pi*i/pieces),z]
    for(let i=0;i<pieces;i++) {
      const [x,y,z]=edge(i,.4),[u,v]=edge(i+1,.4)
      const a=edge(i,back), b=edge(i+1,back), color=stripes[i%4]
      face(g,[a,b,[u,v,z],[x,y,z]],color)
      face(g,[a,[x,y,z],[x+.019,y-.004,z]],ink)
      face(g,[[x,y,z],[u,v,z],[u,v-.105,z],[u-.06,v-.16,z],[x+.047,y-.165,z],[x,y-.114,z]],color)
      face(g,[[x,y,z+.002],[u,v,z+.002],[u,v-.026,z+.002],[x,y-.02,z+.002]],i%2?flax:sea)
      face(g,[[x,y-.02,z+.003],[x+.031,y-.126,z+.003],[x,y-.105,z+.003]],sea)
      if(i%2===0) hook(g,a,[x,y-.017,z],.019,ink)
    }
    hook(g,edge(0,.39),edge(pieces,.39),.019,ink)
    for(const i of [0,pieces]) {
      const [x,y,z]=edge(i,.4)
      face(g,[[x,y,z],edge(i,back),[x,y-.066,back]],blue)
      const braceX=x<0?(ferry?-1.806:-1.934):(ferry?1.956:1.982)
      hook(g,[x,y-.028,z],[braceX,y-.62,ferry?(x<0?-.785:-.079):-.502],.022,ink)
      hook(g,[x,y-.064,back],[x,y-.062,z],.018,teal)
    }
    // The counter light is a caged warm tube.
    box(g,.045,h-.111,-.144,1.48,.078,.19,ink)
    box(g,.045,h-.157,-.127,1.34,.044,.106,ivory)
    for(let i=-1;i<=1;i+=2)box(g,.045+i*.608,h-.158,-.127,.027,.06,.141,blue)
  }
  function buoy(g) {
    const ring=group(g,0,1.251,.156)
    ring.rotation.z=.24
    // Four cloth straps wrap the whole rounded cross section.
    const n=48,k=10
    function pos(a,b) {
      const v=.354+.099*cos(b*2*pi/k)
      return [v*cos(a*2*pi/n),v*sin(a*2*pi/n),.098*sin(b*2*pi/k)]
    }
    for(let i=0;i<n;i++)for(let j=0;j<k;j++){
      const band=(i+2)%12
      const c=band===0||band===4?ink:band<4?
        [flax,ivory,ivory,ivory,sage,sea,blue,teal,teal,sage][j]:
        [scarlet,coral,scarlet,scarlet,rust,ink,rust,rust,rust,rust][j]
      face(ring,[pos(i,j),pos(i+1,j),pos(i+1,j+1),pos(i,j+1)],c)
    }
    torus(ring,0,0,.005,.455,.011,ink,48)
    torus(ring,0,0,.005,.25,.011,ink,40)
    for(let i=0;i<4;i++){
      const p=group(ring)
      p.rotation.z=i*pi/2
      cord(p,[.437,0,0],[0,.437,0],-.163,.012,flax)
      const pts=[]
      for(let j=2;j<12;j++) pts.push(pos(j,2).map((v,k)=>v+(k===2?.003:0)))
      line(p,pts,ivory)
    }
    hook(g,[-.05,1.69,.08],[0,1.845,.02],.023,ink)
    hook(g,[0,1.845,.02],[.13,1.675,.08],.02,flax)
    dial(g,0,1.843,.028,.046,.055,rust)
  }
  function kiosk() {
    const g=shop
    // Clipped corner faces the arriving passenger.
    box(g,.449,1.22,-1.138,2.98,2.44,2.136,sea)
    box(g,-1.407,1.22,-1.477,.741,2.44,1.464,blue)
    const corner=group(g,-1.415,0,-.38,-pi/4)
    box(corner,0,1.225,-.063,1.05,2.45,.122,blue)
    for(let i=0;i<7;i++)box(corner,(i-3)*.147,1.18,.002,.128,2.29,.023,i%3?teal:blue)
    for(const i of [-1,1])box(corner,.509*i,1.22,.021,.037,2.44,.057,ink)
    for(const y of [.105,2.084])box(corner,0,y,.029,1.02,.077,.064,ink)
    wear(corner,-.03,.425,.018,.88,.46,25)
    buoy(corner)
    const side=group(g,-1.795,0,-1.494,-pi/2)
    box(side,0,1.175,0,1.493,2.35,.044,teal)
    for(let i=0;i<11;i++)box(side,-.69+i*.134,1.17,.028,.017,2.29,.026,sea)
    box(side,0,1.195,.04,1.15,1.27,.093,ink)
    for(let i=0;i<12;i++)box(side,.004,.649+i*.099,.097,1.084,.067,.077,blue).rotation.x=-.2
    for(const y of [.135,2.028,2.29])box(side,0,y,.06,1.51,.061,.09,sage)

    // The recess has a dark back, catching only reflected slashes of sky.
    box(g,-.012,1.462,-.058,2.06,1.068,.056,black)
    box(g,-.012,1.49,-.013,1.993,.82,.032,sea)
    for(const [x,w] of [[-.954,.15],[-.65,.039],[.039,.057],[.611,.19]]) {
      face(g,[[x,1.187,.012],[x+w,1.187,.012],[x+w+.314,1.868,.012],[x+.314,1.868,.012]],blue)
    }
    for(const x of [-1.052,-.566,.558,1.023])box(g,x,1.447,.052,.062,.919,.105,ink)
    for(const y of [1.179,1.889])box(g,0,y,.048,2.08,.062,.11,sage)
    box(g,0,.56,-.01,2.124,1.051,.124,teal)
    for(let i=0;i<17;i++)box(g,-.98+i*.123,.511,.054,.021,.873,.025,blue)
    for(const y of [.076,.88])box(g,.434,y,.073,3.048,.087,.118,ink)
    box(g,.014,.994,.187,2.292,.099,.486,ink)
    box(g,.014,1.029,.194,2.283,.05,.481,flax)
    box(g,-.008,1.054,.429,2.281,.022,.028,ivory)
    wear(g,-.044,.945,.434,2.139,.053,21)
    box(g,.014,1.103,.075,.62,.091,.206,ink)
    box(g,.014,1.147,.089,.579,.022,.206,sage)
    stack(g,.66,1.055,.238,.23)
    cyl(g,-.737,1.074,.261,.105,.11,.043,ink)
    ball(g,-.737,1.116,.261,.086,.078,.086,sun)
    cyl(g,-.737,1.201,.261,.032,.02,.032,rust)
    box(g,0,2.101,.023,2.154,.39,.135,ink)
    sign(g,0,2.1,.096,2.058,.328,(ctx,w,h)=>{
      ctx.fillStyle=ivory;ctx.fillRect(0,0,w,h)
      ctx.textAlign='center';ctx.textBaseline='middle'
      pierLetter22(ctx,'TICKETS',w*.566,h*.516,w*.72,h*.72,ink,ivory)
      ctx.fillStyle=scarlet
      ctx.beginPath();ctx.moveTo(17,49);ctx.lineTo(94,49);ctx.lineTo(78,68);ctx.lineTo(32,68);ctx.fill()
      ctx.fillRect(32,31,45,12);ctx.fillRect(49,17,11,10)
      for(let i=0;i<3;i++)ctx.fillRect(23+23*i,76+i%2*3,19,5)
    },640,102)
    // A tide curve, rather than a fixed timetable that would expire next shift.
    box(g,1.493,1.18,-.008,.92,2.333,.141,blue)
    box(g,1.483,1.445,.088,.848,1.103,.088,ink)
    const chart=sign(g,1.478,1.455,.14,.783,1.024,(ctx,w,h)=>{
      ctx.fillStyle=ivory;ctx.fillRect(0,0,w,h)
      pierLetter22(ctx,'TIDES',w/2,65,w-57,71,sea,ivory)
      for(let i=0;i<10;i++){
        ctx.fillStyle=teal;ctx.fillRect(21,133+23*i,293,1)
        ctx.fillRect(21+32*i,133,1,207)
      }
      ctx.lineWidth=9;ctx.strokeStyle=scarlet
      ctx.beginPath();ctx.moveTo(20,310);ctx.bezierCurveTo(71,302,57,134,138,156)
      ctx.bezierCurveTo(210,166,221,339,311,212);ctx.stroke()
      ctx.fillStyle=ink;ctx.fillRect(19,348,290,3)
      // Pencil ticks along the predicted first and second high water.
      for(const [x,y,t] of [[138,151,'06'],[250,286,'12']]){
        ctx.beginPath();ctx.arc(x,y,9,0,Math.PI*2);ctx.fill()
        ctx.font='48px Voice';ctx.fillText(t,x-21,401,57)
      }
    },336,440)
    chart.rotation.z=-.025
    box(g,1.487,2.005,.159,.255,.042,.052,rust)
    for(const x of [1.115,1.85])box(g,x,.478,.081,.053,.819,.057,sea)
    wear(g,1.39,.491,.069,.69,.64,16)
    for(const x of [-1.806,1.956]){
      const z=x<0?-.785:-.079
      box(g,x,1.265,z,.084,2.53,.095,ink)
      hook(g,[x,1.905,z],[x,2.353,.33],.029,sea)
    }
    cord(g,[-1.785,2.32,-.721],[-.54,2.474,.09],.217,.017)
    awning(true)
  }
  function receiver(g) {
    // Green enamel, the old scale behind glass, a pair of Bakelite knobs.
    const r=group(g,-.08,1.083,-.13,-.1)
    box(r,0,.296,-.048,1.232,.572,.477,ink)
    box(r,0,.31,.192,1.171,.486,.038,sage)
    box(r,0,.599,-.026,1.298,.058,.535,teal)
    box(r,-.327,.327,.226,.423,.393,.043,ink)
    for(let i=0;i<9;i++)box(r,-.328,.159+i*.042,.257,.368,.018,.024,teal)
    box(r,.236,.406,.222,.627,.193,.054,ink)
    sign(r,.23,.406,.252,.576,.156,(ctx,w,h)=>{
      ctx.fillStyle=sun;ctx.fillRect(0,0,w,h)
      ctx.fillStyle=ink
      for(let i=0;i<44;i++)ctx.fillRect(13+11*i,83,2,i%4?21:42)
      ctx.font='bold 29px Plex, monospace'
      ctx.fillText('88   92   96   100   104',18,51,474)
      ctx.fillStyle=scarlet;ctx.fillRect(213,1,6,h)
    },512,138)
    for(const [x,rad] of [[.425,.091],[.201,.056],[.046,.053]]) {
      dial(r,x,.187,.235,rad+.012,.068,blue)
      dial(r,x,.187,.29,rad,.083,ink)
      dial(r,x,.187,.337,.83*rad,.01,x>.3?coral:teal)
      box(r,x+.018,.187+rad*.392,.349,.015,rad*.62,.012,ivory).rotation.z=-.39
    }
    for(const s of [-1,1]) {
      hook(r,[.369*s,.579,0],[.369*s,.721,0],.022,ink)
      hook(r,[.369*s,.721,0],[.316*s,.763,0],.024,ink)
    }
    hook(r,[-.319,.763,0],[.319,.763,0],.032,ink)
    cord(r,[-.58,.065,.21],[-.787,.449,.15],.182,.012,black)
    const mic=group(g,-.855,1.06,-.015,-.4)
    cyl(mic,0,.036,0,.124,.142,.071,ink)
    hook(mic,[0,.035,0],[0,.433,0],.029,blue)
    ball(mic,0,.463,0,.121,.176,.095,flax)
    for(let i=0;i<6;i++)box(mic,0,.38+i*.032,.092,.136,.013,.022,ink)
    box(mic,.11,.472,.031,.033,.082,.025,scarlet)
    // A spiral handset lead hanging over the front of the bench.
    const path=[]
    for(let i=0;i<=94;i++){
      const t=i/94
      path.push([-.827+.515*t+.023*sin(t*112),1.062-.379*sin(pi*t),.414+.027*cos(t*112)])
    }
    line(g,path,black)
    hook(g,[-.825,1.065,.07],path[0],.009,black)
    hook(g,path.at(-1),[-.326,1.187,.154],.009,black)
  }
  function roofDesk() {
    const g=shop
    awning(false)
    for(const x of [-1.934,1.982]){
      for(const z of [-1.632,-.502]){
        box(g,x,1.283,z,.065,2.567,.071,ink)
        box(g,x,.137,z,.177,.274,.181,teal)
      }
      hook(g,[x,1.713,-1.632],[x,2.495,-.297],.025,teal)
    }
    box(g,.024,1.087,-1.636,3.91,2.145,.064,sea)
    for(let i=0;i<21;i++){
      box(g,-1.85+i*.186,1.123,-1.59,.105,2.01,.036,i%5?blue:teal)
    }
    box(g,0,1.754,-1.523,3.84,.039,.068,ink)
    cord(g,[-1.945,2.372,-.556],[1.977,2.305,-.57],.254,.012,ink)
    cord(g,[-1.922,2.378,-.494],[.477,1.26,-1.144],.575,.023,black)
    for(let i=0;i<5;i++) {
      const x=.452+i*.237,y=2.095+.017*i+.009*i*i
      const slip=group(g,x,y,-.56)
      slip.rotation.z=(rand()-.48)*.24
      box(slip,0,-.163,0,.189,.357,.011,i%3?ivory:flax)
      for(let j=0;j<4;j++)box(slip,-.019,-.076-.037*j,.007,.087+.037*rand(),.011,.006,j?blue:ink)
      box(slip,.038,-.268,.008,.065,.048,.005,scarlet).rotation.z=.2
      box(slip,0,0,0,.029,.074,.034,ink)
    }
    for(const x of [-1.067,1.588])for(const z of [.247,-.598]) {
      box(g,x,.513,z,.083,1.027,.084,ink)
      hook(g,[x,.701,z],[x+.272*(x<0?1:-1),.968,z],.026,teal)
    }
    box(g,.278,.963,-.171,2.867,.123,1.114,blue)
    box(g,.278,1.033,-.171,2.897,.05,1.14,flax)
    box(g,.278,1.009,.397,2.912,.056,.024,ink)
    wear(g,.283,.927,.392,2.77,.061,47,sage)
    receiver(g)
    stack(g,.759,1.061,.156,-.144)
    stack(g,1.302,1.06,.114,.083,12)
    for(let i=0;i<3;i++) {
      box(g,1.084,1.133+.163*i,-.422,.831,.123,.361,ink)
      box(g,1.084,1.17+.163*i,-.225,.798,.057,.056,teal)
      box(g,1.034,1.14+.163*i,-.169,.305,.069,.028,i===0?sun:ivory)
    }
    // The compact cabinet has a fan on the alley side and louvres at the desk.
    const cab=group(g,-1.641,0,-.235)
    box(cab,0,.599,0,.921,1.13,.93,sage)
    box(cab,0,1.173,0,.997,.063,1.017,ink)
    box(cab,0,1.217,0,.966,.052,.983,ivory)
    box(cab,0,.554,.472,.77,.872,.028,blue)
    for(let i=0;i<11;i++)box(cab,0,.204+i*.069,.505,.692,.035,.044,sage).rotation.x=-.34
    box(cab,-.182,1.056,.472,.353,.059,.022,scarlet)
    const grille=group(cab,-.466,.596,0,-pi/2)
    box(grille,0,0,0,.756,.779,.056,ink)
    for(let i=0;i<5;i++){
      const blade=group(grille,0,0,.034)
      blade.rotation.z=i*pi*.4
      face(blade,[[0,0,0],[.075,.311,0],[-.114,.301,0],[-.123,.156,0]],teal)
    }
    for(let i=0;i<5;i++)torus(grille,0,0,.047,.069+i*.069,.009,blue,22)
    for(let i=0;i<4;i++)box(grille,0,0,.056,.017,.718,.011,teal).rotation.z=i*pi/4
    dial(grille,0,0,.063,.078,.024,sage)
    box(grille,-.169,.445,.026,.324,.068,.029,scarlet)
    for(const x of [-.36,.36])box(cab,x,.054,0,.091,.108,.783,ink)
    cord(g,[-1.388,.818,.254],[-.833,.261,-.55],.285,.017,black)
    const tool=group(g,-.43,0,.038,.19)
    box(tool,0,.167,0,.717,.322,.417,rust)
    box(tool,0,.321,0,.749,.088,.426,coral)
    for(const x of [-.214,.214])box(tool,x,.285,.222,.077,.117,.023,ink)
    for(const x of [-.172,.172])box(tool,x,.428,0,.042,.197,.046,ink)
    box(tool,0,.516,0,.368,.038,.045,ink)
  }
  function mast() {
    const g=group(root,2.972,0,-2.15)
    const corner=(n,y)=>[(n%2?1:-1)*(.478-.078*y),y,(n<2?1:-1)*(.478-.078*y)]
    box(g,0,.137,0,1.166,.275,1.156,blue)
    for(let i=0;i<4;i++) {
      const j=[1,3,0,2][i]
      hook(g,corner(i,.212),corner(i,4.457),.047,ink)
      for(let k=0;k<6;k++) {
        const h=.25+k*.7
        hook(g,corner(i,h),corner(j,h),.028,ink)
        hook(g,corner(i,h),corner(j,h+.698),.017,k%2?sea:ink)
      }
    }
    box(g,0,4.416,0,.382,.148,.382,scarlet)
    hook(g,[0,4.203,0],[0,5.386,0],.039,ink)
    ball(g,0,5.431,0,.085,.081,.085,sun)
    const boom=group(g,0,3.521,.128,.334)
    hook(boom,[-.845,0,0],[.865,0,0],.026,ink)
    for(let i=0;i<7;i++)hook(boom,[-.735+.222*i,0,-.14-.056*i],[-.735+.222*i,0,.14+.056*i],.018,ink)
    hook(g,[.14,3.841,.112],[1.646,.167,1.374],.01,ink)
    box(g,1.646,.103,1.374,.203,.206,.214,blue)
    cord(g,[.255,3.22,.125],[1.738,2.195,2.659],.53,.014,ink)
    const post=[4.645,3.161,.819]
    hook(root,[post[0],0,post[2]],post,.043,ink)
    let start=[2.467,3.063,-1.68]
    hook(root,[2.741,3.065,-1.943],start,.035,blue)
    cord(root,start,post,.266,.014,ink)
    // Laundry on the roof. The clips are fixed and each hem turns in the wind.
    for(const [t,style] of [[.212,0],[.49,1],[.79,2]]) {
      const x=start[0]+(post[0]-start[0])*t, z=start[2]+(post[2]-start[2])*t
      const g=group(root,x,3.063+.098*t-1.064*t*(1-t),z,-.84)
      const cloth=group(g)
      for(const k of [-1,1])box(g,k*.159,0,.012,.029,.089,.037,ink)
      const panel=(a,c)=>face(cloth,a.map(([x,y,z=0])=>[x,y,z]),c)
      if(style===0) {
        panel([[-.197,.006],[.195,.006],[.247,-.701],[-.229,-.668]],ivory)
        for(const k of [-1,1])panel([[k*.18,0],[k*.405,-.118],[k*.337,-.305],[k*.166,-.256]],ivory)
        panel([[-.192,0,.007],[-.101,-.156,.007],[-.147,-.531,.007],[-.217,-.661,.007]],sage)
        panel([[.063,-.172,.014],[.176,-.177,.014],[.149,-.294,.014],[.063,-.268,.014]],coral)
        panel([[-.112,0,.007],[.114,0,.007],[.052,-.088,.007],[-.066,-.085,.007]],teal)
        const seam=[[-.20,.009],[-.405,-.118],[-.337,-.305],[-.206,-.251],[-.229,-.668],[.247,-.701],[.216,-.25],[.337,-.305],[.405,-.118],[.195,.006]]
        line(cloth,seam.map(([x,y])=>[x,y,.018]),ink)
      }else if(style===1) {
        for(const k of [-1,1])panel([[0,.014],[k*.207,.014],[k*.312,-.685],[k*.111,-.681]],sea)
        panel([[-.023,0,.01],[.203,-.01,.01],[.253,-.527,.01]],blue)
      }else{
        panel([[-.322,.008],[.325,-.004],[.262,-.866],[-.271,-.817]],scarlet)
        panel([[-.243,0,.013],[-.091,-.003,.013],[-.287,-.679,.013]],rust)
        panel([[-.271,-.699,.018],[.267,-.732,.018],[.264,-.773,.018],[-.273,-.74,.018]],coral)
      }
      move(cloth,(time,dt,f)=>{cloth.rotation.x=f.reduce?-.111:-.156+.147*sin(time*1.93+t*3.74)})
    }
    box(root,4.602,.258,.762,.558,.53,.548,sea)
    box(root,4.602,.531,.762,.643,.076,.623,teal)
  }
  if(chapter===2) kiosk()
  else { roofDesk(); mast() }
}
