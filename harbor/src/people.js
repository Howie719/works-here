// Four ink portraits continued into the street. Metres, +Z looks out.
function buildPerson(H,id,x,z,ry=0) {
  const {root,group,box,ball,cyl,face,rod,line,torus,sign,move}=H
  const min=id==='min', leung=id==='leung', yan=id==='yan', mei=id==='mei'
  const C={ink:'#09242e',dark:'#10303a',navy:'#17434a',green:'#256064',sea:'#4e8983',mint:'#96b19c',cream:'#f5e6be',hot:'#e6401e',red:'#9f2d21',orange:'#fa632d',gold:'#ffb961',brown:'#824337'}
  const {ink,dark,navy,green,sea,mint,cream,hot,red,orange,gold,brown}=C
  const skin=leung?'#dc935a':yan?'#e8b278':'#ffbf87', light=leung?'#f6bd7d':'#ffdaa1', shade=leung?'#93523d':'#bd6a4a'
  const atMarket=min&&H.chapter===1
  const actor=group(root,x,0,z,ry)
  const mat=atMarket?group(actor):actor
  if(atMarket)move(mat,(t,d,f)=>mat.visible=!f.rig?.gone)
  actor.name='person-'+id
  const person=group(mat)
  person.scale.setScalar(leung?1.045:yan?1.036:mei?.974:1)
  const pi=Math.PI,sin=Math.sin,cos=Math.cos
  const top=group(person,0,.88,0)
  const head=group(top,0,.651,.045)
  const suit=min?cream:leung?green:yan?sea:navy, hem=min?mint:leung?navy:yan?green:dark, seam=min?'#fff2cb':leung?sea:yan?mint:green
  const darkP=leung?dark:ink, fabric=leung?navy:dark
  // Contoured horizontal slices. [height, half breadth, half depth, z, x]
  function skinRing(parent,levels,n,col,change){
    const cols=Array.isArray(col)?col:[col]
    const rings=levels.map(([y,w,d,z=0,x=0],j)=>Array.from({length:n},(_,i)=>{
      const theta=i*pi*2/n
      let v=[x+w*sin(theta),y,z+d*cos(theta)]
      return change?change(v,j,i,theta):v
    }))
    rings.slice(1).forEach((r,j)=>{
      for(let i=0;i<n;i++){
        let k=(i+1)%n, t=Math.abs(i+.5-n/2)*2/n
        const color=cols[Math.min(cols.length-1,t>.83?0:t>.62?1:t>.43?2:3)]
        face(parent,[rings[j][i],rings[j][k],r[k],r[i]],color)
      }
    })
    face(parent,rings[0],cols.at(-1))
    face(parent,rings.at(-1),cols[0])
    return rings
  }
  const triangle=(p,c,...v)=>face(p,v,c)
  function join(p,from,to,r1,r2,col,segments=9){
    const d=new THREE.Vector3(...to).sub(new THREE.Vector3(...from))
    const m=cyl(p,(from[0]+to[0])/2,(from[1]+to[1])/2,(from[2]+to[2])/2,r2,r1,d.length(),col,segments)
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize())
    return m
  }
  // Feet: weight on one of two legs; a bent knee, turn-outs and work shoes.
  const s=yan||leung?-1:1
  const oval=(p,cx,cy,cz,w,d,col)=>face(p,Array.from({length:16},(_,i)=>[cx+w*sin(i*pi/8),cy,cz+d*cos(i*pi/8)]),col)
  oval(mat,.02,.003,-.045,.46,.235,dark)
  oval(mat,.01,.004,0,.34,.19,ink)
  for(const k of [-1,1]){
    const limbStart=person.children.length
    const free=s===k, foot=group(person,k*(free?.142:.113),0,free?.085:-.072,k*(free?.34:.15))
    const ankle=[foot.position.x,.11,foot.position.z],knee=[k*(free?.126:.101),.491,free?.122:-.029],hip=[k*.082,.882,-.012]
    oval(foot,0,.006,.046,.082,.156,'#051a22')
    skinRing(foot,[[.012,.06,.132,.049],[.039,.064,.136,.049],[.073,.06,.124,.046],[.106,.055,.083,.009],[.136,.052,.059,0]],12,[dark,ink,'#061f29'])
    box(foot,.003,.048,.169,.066,.009,.012,green)
    for(let j=0;j<3;j++) rod(foot,[-.028,.083+j*.006,.109-.013*j],[.028,.084+j*.006,.11-.013*j],.003,green,4)
    join(person,hip,knee,leung?.107:.098,.08,fabric)
    join(person,knee,ankle,.085,.061,darkP)
    ball(person,...knee,.084,.071,.082,fabric,8)
    const [a,b,c]=ankle,[d,e,f]=knee
    join(person,[a,.113,c],[a,.155,c],.066,.069,green,8)
    triangle(person,green,[a-k*.018,.127,c+.062],[d-k*.033,.505,f+.078],[a-k*.033,.194,c+.058])
    triangle(person,ink,[d-.057,.537,f+.06],[d+.055,.48,f+.06],[d-.02,.471,f+.089])
    triangle(person,green,[d-k*.062,.534,f+.052],[k*.048,.832,.088],[d-k*.032,.553,f+.084])
    for(const j of [0,1,2])line(person,[[a-.044,.173+j*.023,c+.054],[a+.01,.159+j*.017,c+.073],[a+.056,.184+j*.013,c+.05]],ink)
    if(leung&&H.walkingLeg)H.walkingLeg(person,person.children.slice(limbStart),k)
  }
  skinRing(person,[[.806,.167,.092,-.015],[.914,.187,.114,0],[.98,.154,.104]],12,[navy,dark,ink])
  const width=leung?1.12:mei?.92:1
  const wardrobe=group(top)
  wardrobe.scale.x=width
  skinRing(wardrobe,[[-.024,.184,.122],[.012,.196,.125],[.086,.163,.115],[.21,.174,.126],[.318,.2,.145,.014],[.407,.20,.12,.009],[.46,.142,.091],[.49,.068,.062]],12,[suit,hem,hem,suit])
  // Fabric darts, seams, printed shadows and collar.
  for(const k of [-1,1]){
    triangle(wardrobe,hem,[k*.161,.392,.084],[k*.098,.268,.142],[k*.159,.049,.065])
    if(!min)triangle(wardrobe,seam,[k*.123,.402,.108],[k*.107,.39,.116],[k*.073,.279,.152])
    triangle(wardrobe,hem,[k*.04,.113,.121],[k*.152,.183,.068],[k*.077,.136,.114])
    line(wardrobe,[[k*.139,.421,.084],[k*.177,.402,.065],[k*.151,.218,.067],[k*.172,.005,.069]],dark)
    triangle(wardrobe,seam,[k*.181,.014,.055],[k*.115,.022,.106],[k*.152,.048,.077])
  }
  skinRing(top,[[.427,.07,.065,.018],[.476,.06,.062,.025],[.59,.052,.053,.031]],10,[shade,shade,brown])
  triangle(top,skin,[-.031,.542,.078],[.037,.537,.073],[.022,.469,.086])
  if(min){
    // Tied cross-back apron and inset pocket
    skinRing(wardrobe,[[-.255,.205,.151,.04],[-.226,.206,.155,.038],[-.045,.202,.151,.004],[.014,.205,.14,.003],[.069,.181,.13,.005]],14,[hot,red,'#782f29',red])
    for(const k of [-1,1]){
      const apron=[[0,.029,.151],[k*.142,.029,.091],[k*.13,.225,.104],[k*.113,.33,.145],[0,.33,.172]]
      face(wardrobe,apron,k<0?hot:orange)
      const strap=[
        [.095,.321,.15,.137],[.093,.386,.137,.12],[.091,.408,.125,.108],[.086,.445,.095,.081],
        [.078,.473,.054,.039],[.078,.481,.013,.009],[.078,.474,-.045,-.031],
        [.075,.45,-.087,-.073],[.064,.41,-.112,-.105],[-.024,.305,-.137,-.138],
        [-.093,.182,-.116,-.123],[-.14,.05,-.098,-.106]]
      const edge=([x,y,inner,outer])=>[[k*x,y,inner],[k*(x+.03),y,outer]]
      for(let i=1;i<strap.length;i++){
        const [a,b]=edge(strap[i-1]),[c,d]=edge(strap[i])
        face(wardrobe,[a,b,d,c],i<5?hot:red)
      }
      box(wardrobe,k*.108,.331,.15,.04,.018,.01,dark)
      box(wardrobe,k*.108,.334,.157,.031,.006,.004,cream)
      triangle(wardrobe,red,[k*.14,-.251,.145],[k*.085,-.225,.182],[k*.145,-.007,.112])
      line(wardrobe,[[k*.17,-.243,.122],[k*.082,-.247,.183],[0,-.248,.196]],cream)
    }
    box(wardrobe,0,.147,.154,.152,.104,.014,red)
    box(wardrobe,0,.141,.161,.143,.09,.008,hot)
    line(wardrobe,[[-.06,.176,.166],[-.06,.112,.166],[.061,.112,.166],[.061,.176,.166]],cream)
    box(wardrobe,-.031,.19,.159,.046,.064,.007,cream).rotation.z=.08
  }else{
    triangle(top,mei?cream:dark,[-.072,.47,.094],[0,.245,.157],[.072,.47,.094])
    for(const k of [-1,1]){
      face(top,[[k*.061,.49,.047],[k*.14,.445,.082],[k*.086,.332,.15],[k*.018,.394,.145]],mei?cream:seam)
      triangle(top,hem,[k*.14,.445,.082],[k*.086,.332,.15],[k*.124,.337,.132])
      line(top,[[k*.063,.469,.087],[k*.09,.36,.145],[k*.136,.439,.095]],navy)
      if(leung){
        face(top,[[k*.108,.45,.084],[k*.151,.42,.083],[k*.143,.3,.14],[k*.1,.3,.159]],orange)
        face(top,[[k*.143,.3,.14],[k*.1,.3,.159],[k*.099,.001,.139],[k*.147,.001,.103]],hot)
        rod(top,[k*.106,.435,.11],[k*.107,.28,.161],.007,cream,4)
        rod(top,[k*.107,.28,.161],[k*.104,.006,.137],.006,cream,4)
      }
      if(yan) {
        const v=[[k*.067,.477,.083],[k*.073,.329,.163],[0,.153,.151]]
        rod(top,v[0],v[1],.01,hot,4);rod(top,v[1],v[2],.01,hot,4)
      }
      if(mei)face(top,[[k*.062,.491,.055],[k*.108,.462,.076],[k*.021,.35,.166],[0,.383,.155]],hot)
    }
    if(yan){
      box(top,0,.10,.16,.082,.105,.011,dark)
      box(top,0,.10,.167,.069,.091,.006,cream)
      box(top,0,.127,.172,.07,.02,.006,hot)
      box(top,-.014,.091,.172,.029,.035,.006,sea)
      for(let j=0;j<3;j++) box(top,.016,.102-j*.01,.172,.018,.003,.003,green)
    }
    if(mei){
      ball(top,0,.359,.165,.03,.03,.024,hot)
      triangle(top,hot,[-.014,.351,.185],[.025,.354,.18],[.09,.235,.157])
      triangle(top,red,[-.014,.351,.185],[.025,.354,.18],[.004,.192,.171])
    }
    if(leung) rod(top,[0,.011,.137],[0,.296,.166],.005,mint)
  }
  // Both hands share the same pivot as the load. This keeps the grip in
  // contact when the crate becomes light or a clerk angles a page to read.
  const axisY=min?.102:yan?.131:.087, axisZ=min?.068:yan?.052:.042
  const pivot=group(top,0,axisY,axisZ)
  const carry=group(pivot,0,-axisY,-axisZ)
  const tray=min?group(carry,0,.082,.345):null
  const book=yan||mei?group(carry,0,yan?.246:.149,yan?.342:.245):null
  if(book){
    book.rotation.x=yan?-1.12:-.14
    book.rotation.z=yan?-.055:.095
  }
  function finger(p,a,b,c,r=.009){
    join(p,a,b,r,r*.95,skin,6)
    ball(p,...b,r,r,r,skin,6)
    join(p,b,c,r*.96,r*.78,light,6)
    ball(p,...c,r*.8,r*.8,r*.8,light,6)
  }
  for(const k of [-1,1]){
    const sh=[k*.191*width,.367+k*(min?.009:.004),.009]
    const elbow=[k*(leung?.254:yan?.235:.228),axisY,axisZ]
    const wrist=min?[k*.212,.145,.274]:leung?[k*.177,.042,.301]:
      yan?(k<0?[-.139,.217,.271]:[.164,.297,.288]):
      (k<0?[-.128,.117,.19]:[.107,.073,.207])
    ball(top,...sh,.075,.08,.085,suit,9)
    const rolled=sh.map((v,i)=>v*.38+elbow[i]*.62)
    join(top,sh,rolled,.082,.074,suit)
    join(top,rolled,elbow,.052,.044,skin)
    const sleeve=join(top,sh.map((v,i)=>v*.46+elbow[i]*.54),rolled,.078,.079,seam)
    // Narrow triangular breaks in the cuff and the fabric at the armpit.
    triangle(top,hem,[sh[0]+k*.058,.391,.061],[sh[0]+k*.038,.312,.088],[sh[0]+k*.025,.309,.093])
    triangle(top,seam,[sh[0]+k*.011,.376,.096],[sh[0]-k*.012,.299,.104],[sh[0]+k*.027,.244,.105])
    line(top,Array.from({length:10},(_,j)=>new THREE.Vector3(.0795*sin(j*2*pi/9),-.004,.0795*cos(j*2*pi/9))
      .applyQuaternion(sleeve.quaternion).add(sleeve.position).toArray()),hem)
    ball(top,...elbow,.046,.044,.047,skin,9)
    join(carry,elbow,wrist,.046,.029,skin)
    const cuff=wrist.map((v,i)=>v*.86+elbow[i]*.14)
    if(k===1&&(yan||leung)){
      join(carry,wrist,cuff,.034,.035,dark)
      ball(carry,wrist[0]+.009,wrist[1]+.03,wrist[2]-.011,.015,.008,.019,mint,8)
    }
    if(min){
      // Prawns are heavy. Fingers hook under the raised rail from outside,
      // with the thumb along its top and the forearm kept off the packets.
      ball(carry,...wrist,.029,.029,.029,skin,8)
      join(carry,wrist,[k*.211,.148,.346],.029,.027,skin)
      ball(tray,k*.212,.066,-.014,.022,.031,.048,skin,9)
      for(let j=0;j<4;j++){
        const dz=.032-j*.019
        const curl=j===3?.006:0
        finger(tray,[k*.215,.061,dz],[k*.196,.039+curl,dz],[k*.175,.053,dz-.005],.0102-j*.0005)
      }
      finger(tray,[k*.207,.081,-.041],[k*.189,.106,-.012],[k*.177,.093,.022],.013)
    }else if(leung){
      // The bar stays 950 mm above the pier. Close the fingers over it.
      join(carry,wrist,[k*.154,.051,.351],.03,.035,skin)
      ball(carry,k*.154,.054,.352,.041,.026,.033,skin,8)
      for(let j=0;j<4;j++){
        const xx=k*(.124+j*.019),reach=.004*(j-1)**2
        finger(carry,[xx,.056-reach*.42,.359],[xx+.002*k,.043+reach*.22,.385],
          [xx+.002*k,.014+reach,.381],.0104-j*.0003)
        join(carry,[xx+.002*k,.014+reach,.381],[xx,.01+reach,.364],.008,.006,skin,6)
      }
      finger(carry,[k*.134,.048,.329],[k*.115,.029,.335],[k*.114,.014,.353],.014)
    }else if(yan){
      if(k<0){
        // His left hand supports the spine, thumb on the page edge.
        join(carry,wrist,[-.134,.203,.343],.03,.029,skin)
        ball(carry,-.134,.21,.34,.03,.029,.045,skin,8)
        for(let j=0;j<4;j++){
          const dy=-.048+.018*j
          finger(book,[-.145,dy,-.029],[-.121,dy,-.034],[-.097,dy,-.027])
        }
        finger(book,[-.151,-.014,-.012],[-.135,.015,.024],[-.104,.042,.021],.013)
      }else{
        // The pen shaft is held between forefinger and thumb.
        join(carry,wrist,[.093,.302,.346],.031,.026,skin)
        ball(book,.086,.024,.055,.039,.044,.026,skin,9)
        for(let j=0;j<3;j++){
          const r=.017*j
          finger(book,[.07+r,-.006,.05],[.062+r,-.027+j*.002,.035],[.05+r,-.011,.026])
        }
        finger(book,[.074,.032,.055],[.039,.014,.067],[.027,.002,.045],.011)
        finger(book,[.06,-.009,.069],[.044,.012,.056],[.036,.014,.034],.011)
        rod(book,[.007,.009,.017],[.112,.018,.133],.0057,ink)
        rod(book,[.096,.017,.116],[.108,.018,.128],.0063,hot)
        join(book,[-.001,.008,.011],[.011,.009,.024],.001,.0058,gold,6)
      }
    }else{
      // Mei carries a closed carbon book against her hip.
      const dy=k<0?-.017:-.067
      join(carry,wrist,[k*.106,.149+dy,.24],.029,.031,skin)
      ball(book,k*.108,dy,-.014,.028,.045,.027,skin,9)
      for(let j=0;j<4;j++){
        const yy=dy+.026-j*.017
        finger(book,[k*.121,yy,-.02],[k*.092,yy,-.041],[k*.061,yy+.006,-.029])
      }
      finger(book,[k*.122,dy+.016,-.002],[k*.096,dy+.027,.027],[k*.067,dy+.044,.028],.013)
    }
  }
  // Hollow market crate. The structural ribs, floor and handholds remain
  // after the six wrapped trays and the removable stall label go into cold storage.
  if(min){
    box(tray,0,-.069,0,.338,.012,.269,red)
    box(tray,0,-.059,0,.315,.007,.244,'#66332a')
    for(let j=-3;j<=3;j++) box(tray,.043*j,-.052,0,.008,.009,.255,red)
    for(const k of [-1,1]){
      box(tray,k*.164,-.003,0,.014,.136,.258,hot)
      box(tray,k*.164,.071,0,.021,.017,.273,red)
      for(const l of [-1,1]){
        box(tray,k*.166,.006,l*.128,.021,.156,.022,red)
        box(tray,k*.18,.069,l*.064,.046,.027,.016,orange)
        // Printed edge catches stay visible from the narrow approach.
        line(tray,[[k*.175,.081,l*.126],[k*.156,.081,l*.126],[k*.156,.067,l*.126]],gold)
      }
      box(tray,k*.194,.071,0,.027,.021,.143,red)
      box(tray,k*.194,.084,0,.03,.008,.149,orange)
      box(tray,0,-.047,k*.128,.321,.044,.014,hot)
      box(tray,0,.046,k*.128,.321,.043,.014,hot)
      box(tray,0,.073,k*.131,.339,.017,.022,red)
      box(tray,0,.082,k*.131,.342,.005,.024,orange)
      for(let j=-4;j<=4;j++)box(tray,j*.038,0,k*.128,.013,.057,.014,hot)
      for(let j=-1;j<=1;j++)box(tray,j*.126,-.005,k*.137,.012,.13,.006,red)
    }
    const load=group(tray)
    move(load,(t,d,f)=>load.visible=!f.minEmpty)
    for(let i=0;i<3;i++)for(let j=0;j<2;j++){
      const pack=group(load,(i-1)*.098,.059+.002*((i+j)%3),j*.112-.056,.021*(i-j))
      box(pack,0,-.041,0,.091,.128,.103,cream)
      box(pack,0,.024,0,.095,.014,.107,mint)
      box(pack,0,.033,0,.019,.004,.105,red)
      box(pack,0,.008,.052,.019,.049,.003,red)
      box(pack,.021,.033,0,.017,.004,.036,cream)
      for(let l=0;l<3;l++)line(pack,[[.016,.036,.008*l],[.027,.036,.008*l]],green)
    }
    // Her own half of the paper travels with her, even after the cabinet is emptied.
    if(H.chapter===1&&H.shift>1){
      const old=group(load,.003,.161,.147,.13)
      move(old,(t,d,f)=>old.visible=!!f.printed)
      old.rotation.x=-.35;old.rotation.z=.09
      box(old,0,0,0,.205,.204,.004,cream)
      sign(old,0,0,.0025,.201,.2,(g,w,h)=>{
        g.fillStyle='#ffefc5';g.fillRect(0,0,w,h)
        g.fillStyle=red;g.fillRect(0,0,w,60)
        g.textAlign='center';g.font='47px Pier';g.fillStyle=cream;g.fillText('MARKET   04',w/2,48)
        g.fillStyle=ink;g.font='113px Pier';g.fillText('M-017',w/2,174,w-18)
        g.strokeStyle=red;g.setLineDash([8,4]);g.lineWidth=3;g.beginPath();g.moveTo(0,191);g.lineTo(w,191);g.stroke()
        g.fillStyle=red;g.font='65px Pier';g.fillText('23:30',w/2,261)
        g.font='600 26px WharfMono';g.fillStyle=ink;g.fillText('NM 1.1  /  14 OCT',w/2,302)
        g.fillStyle='#b1764426';g.fillRect(88,0,9,h);g.fillRect(0,186,w,7)
      },320,320)
      box(old,.075,-.086,.006,.022,.054,.009,dark)
      box(old,.075,-.071,.012,.013,.012,.005,mint)
    }
    // Folded goods tag with a screen-printed 07.
    const tag=group(load,-.023,.046,.149)
    tag.rotation.z=-.045
    box(tag,0,0,0,.122,.068,.005,cream)
    for(let j=0;j<3;j++)box(tag,-.026,.013-j*.012,.003,.047-j*.006,.005,.002,green)
    for(const j of [-1,1]){
      box(tag,.015+.008*j,0,.003,.005,.033,.002,ink)
      box(tag,.015,j*.014,.003,.016,.005,.002,ink)
    }
    box(tag,.04,.014,.003,.018,.005,.002,ink)
    box(tag,.043,-.002,.003,.005,.032,.002,ink).rotation.z=-.29
    box(tag,-.027,.032,.004,.012,.024,.004,dark)
  }else if(leung){
    const trolley=group(mat,0,0,.63)
    oval(trolley,0,.006,.022,.39,.488,ink)
    for(const k of [-1,1]){
      rod(trolley,[k*.213,.107,-.179],[k*.213,.958,-.253],.018,sea)
      rod(trolley,[k*.213,.105,-.13],[k*.213,.105,.351],.018,dark)
      for(const r of [-.147,.304]){
        const wheel=group(trolley,k*.224,.071,r)
        cyl(wheel,0,0,0,.073,.073,.041,ink,14).rotation.z=pi/2
        cyl(wheel,0,0,0,.038,.038,.048,mint).rotation.z=pi/2
        box(wheel,0,.058,0,.032,.082,.025,green)
      }
    }
    rod(trolley,[-.227,.95,-.253],[.227,.95,-.253],.019,dark)
    box(trolley,0,.149,.084,.527,.039,.618,sea)
    const cargo=group(trolley)
    move(cargo,(t,d,f)=>cargo.visible=!f.leungEmpty)
    for(let k=0;k<2;k++){
      const bin=group(cargo,-.008,.25+k*.183,.095,k*.065)
      box(bin,0,0,0,.458,.168,.469,k?green:mint)
      box(bin,0,.083,0,.474,.024,.487,k?sea:cream)
      for(const j of [-1,1]){
        box(bin,j*.118,0,0,.024,.197,.488,hot)
        box(bin,0,.021,j*.237,.125,.033,.014,dark)
      }
    }
  }else if(yan){
    // One stitched ledger, two facing sheets. A paper marker and a
    // second, shorter carbon leaf project beyond the page block.
    box(book,0,0,-.015,.285,.207,.011,dark)
    for(const k of [-1,1]){
      const page=group(book,k*.068,0,-.003)
      page.rotation.y=-k*.052
      box(page,0,0,0,.133,.196,.017,mint)
      box(page,0,0,.011,.133,.194,.006,cream)
      box(page,0,.071,.015,.11,.014,.002,k<0?green:red)
      box(page,-.024,0,.015,.002,.117,.002,sea)
      for(let j=0;j<7;j++){
        const yy=.049-.018*j
        line(page,[[-.055,yy,.016],[.054,yy,.016]],green)
        if(j<4)box(page,-.039,yy-.006,.015,.018,.004,.002,j===2?red:navy)
        if(j<3)line(page,[[-.016,yy-.009,.016],[-.006,yy-.004,.016],[0,yy-.008,.016],[.009,yy-.006,.016],[.034,yy-.009,.016]],ink)
      }
    }
    for(let j=-2;j<=2;j++)rod(book,[-.009,.033*j,.014],[.009,.033*j,.014],.0021,green,4)
    box(book,.084,.102,-.004,.032,.023,.005,hot)
    box(book,-.089,-.102,-.003,.036,.019,.002,sea)
  }else{
    box(book,0,0,-.02,.191,.238,.008,navy)
    box(book,0,0,-.003,.184,.227,.029,cream)
    box(book,0,0,.013,.191,.238,.006,green)
    box(book,-.088,0,.014,.022,.237,.012,dark)
    box(book,.017,.024,.019,.108,.127,.002,cream)
    box(book,.017,.071,.021,.089,.013,.002,red)
    for(let j=0;j<5;j++)box(book,.009,.049-j*.017,.021,j===4?.044:.073,.004,.002,navy)
    box(book,.054,0,.024,.006,.242,.004,red)
    box(book,.008,.126,0,.038,.027,.003,hot)
    box(book,-.038,.124,0,.029,.023,.003,mint)
    box(book,-.088,-.072,.022,.021,.028,.003,cream)
  }
  // The print wraps from ear to ear. Its UV coordinates stay in register
  // with the changing widths of the temples, cheeks and jaw.
  const jaw=leung?1.12:min?1.035:1
  const rows=[
    [ .12,.025,.046,-.01],[ .103,.060,.075,-.007],[ .078,.078,.09,-.005],
    [ .043,.085,.097,-.002],[ .017,.085,.098,-.003],[ .006,.084,.095,-.001],
    [-.011,.085,.096,.001],[-.029,.085,.098,.002],[-.044,.081,.096,.004],
    [-.062,.077*jaw,.09,.009],[-.082,.071*jaw,.082,.016],[-.104,.055*jaw,.064,.032],
    [-.12,.033*jaw,.038,.052],[-.127,.012,.019,.061]]
  const mesh=sign(head,0,0,0,.2,.25,(ctx,W,H)=>{
    ctx.scale(W/1024,H/512)
    const fill=(c,d)=>{ctx.fillStyle=c;ctx.fill(new Path2D(d))}
    const stroke=(c,w,d)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.stroke(new Path2D(d))}
    const ellipse=(c,x,y,rx,ry=rx)=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,2*pi);ctx.fillStyle=c;ctx.fill()}
    ctx.fillStyle=light;ctx.fillRect(0,0,512,512)
    fill(skin,'M0 0H512V159L446 131L396 163L359 151L375 129L298 141L268 180L256 159L220 197L181 177L145 215L161 262L148 313L171 353L146 383L210 451L257 482L363 440L402 351L451 309L512 283V512H0Z')
    fill(shade,'M0 0H123L94 177L71 206L109 242L82 269L124 297L135 354L120 391L167 441L230 482L343 475L431 378L463 270L493 226L457 199L423 87L393 0H512V512H0Z')
    fill(green,'M0 154L84 190L57 297L103 347L72 385L156 435L228 487H346L453 417L495 346L505 184L512 153V512H0Z')
    fill(mint,'M48 132L138 205L144 238L195 271L226 266L245 244L230 291L128 278L172 324L100 286L108 372L179 430L140 424L68 378L76 278L18 245 M283 248L369 208L431 228L413 269L364 293L300 277 M246 269L231 310L209 321L226 341L286 338L277 316Z')
    for(const j of [-1,1]){
      ctx.save()
      if(j>0){ctx.translate(512,0);ctx.scale(-1,1)}
      fill(skin,'M109 237Q164 180 227 224L236 242L197 229L167 252Z')
      const brow=leung?'M111 216L155 191L195 194L231 183L227 208L185 215L148 209Z':yan?'M114 211L167 184L225 200L228 212L162 197Z':min?'M107 213Q147 175 184 190L223 179L219 199Q184 207 167 199Z':'M112 202Q141 176 185 186L225 193L223 204L150 191Z'
      fill(ink,brow)
      stroke(brown,3,'M139 224Q180 203 215 223 M152 270L182 278L210 268')
      ctx.save()
      ctx.translate(0,leung?8:0)
      fill('#fff1cf','M128 241Q179 211 222 244Q182 271 128 241')
      const pupil=182
      ellipse(ink,pupil,242,17,15)
      ellipse('#ffefbe',pupil-4,237,4.8)
      fill(ink,'M119 230L142 233Q187 210 226 246Q181 226 133 247Z M131 246Q171 262 218 246L203 254L168 259Z')
      stroke(ink,3,'M147 220Q178 208 200 219')
      if(min||mei)fill(ink,'M134 244L113 224L141 237L131 217L150 231L163 219L160 231Z')
      if(min||leung){
        stroke(brown,3.2,'M100 243L131 241 M104 261L134 249 M119 267L137 253 M149 266Q175 281 206 266')
      }
      ctx.restore()
      for(let j=0;j<6;j++)stroke(ink,2.8,'M'+(57+j*10)+' '+(259+j*8)+'l-21 42')
      for(let y=0;y<3;y++) for(let u=0;u<5-y;u++)ellipse(brown,128+14*u+y*7,292+10*y,2.6)
      if(min||leung) stroke(brown,3.5,'M213 335L197 349L189 372')
      ctx.restore()
    }
    // Nose folds continue into the shallow projecting planes.
    fill(shade,'M247 251L240 290L216 322L227 335L266 339L292 330L274 306L271 281L259 314Z')
    stroke(ink,5,'M221 314Q207 327 234 334 M287 314Q306 330 278 335 M227 325L239 329 M274 329L284 325')
    if(leung){
      fill(ink,'M150 394L181 360L207 340L247 334L259 340L294 333L342 351L371 394L322 374L314 380L293 365L266 369L244 363L218 373L208 366L191 383L186 374Z')
      for(const j of [-1,1])for(let i=0;i<5;i++){
        stroke(green,4,'M'+(256+(i*12+20)*j)+' '+(343+i*3)+'l'+(j*13)+' 15')
        for(let y=0;y<3;y++)stroke(brown,3.5,'M'+(256+(i*26+y*7)*j)+' '+(420+y*13-i*3)+'l-4 9')
      }
      stroke(brown,3,'M196 161L256 174L313 160 M231 190L245 208 M274 204L283 188 M184 376L181 397 M337 374L342 395')
    }
    if(min||mei){
      fill(hot,'M184 372L236 358L254 363L277 357L325 370L290 392L249 396L219 391Z')
      fill('#fff2c9','M202 373L304 370L273 382L225 378Z')
    }
    fill(ink,mei?'M178 361L209 368L267 369L304 367L337 355L325 369L304 373L249 375L198 372Z M212 377L286 381L262 384Z':min?'M179 378L211 369L266 369L302 366L336 372L304 373L250 375L216 373Z M211 378L291 380L257 385Z':'M171 386L207 372L246 372L271 375L293 372L340 386L299 381L263 382L242 380L210 380Z')
    stroke(brown,5,'M219 398Q257 405 291 398')
    if(mei)ellipse(ink,163,307,4.2)
    if(yan)stroke(brown,4,'M235 389L276 390')
    for(let i=0;i<7;i++)stroke(brown,2.4,'M'+(151+i*12)+' '+(385+i*7)+'l-15 25')
    ctx.setTransform(1,0,0,1,0,0)
    ctx.drawImage(ctx.canvas,0,0,W/2,H,W/2,0,W/2,H)
    ctx.translate(W/2,0)
    ctx.scale(W/1024,H/512)
    for(const side of [-1,1]){
      ctx.save()
      if(side>0){ctx.translate(512,0);ctx.scale(-1,1)}
      ctx.translate(0,leung?8:0)
      fill(skin,'M100 224L131 210L177 211L211 219L232 239L225 267L169 270L137 263L103 246Z')
      fill(shade,'M110 239Q170 259 229 242L201 264L152 263Z')
      stroke(ink,6,'M120 236Q154 261 222 245')
      stroke(brown,2,'M139 225Q171 218 203 228')
      ctx.restore()
    }
  },768,384)
  mesh.material.map.repeat.x=.5
  const pts=[],uv=[],index=[]
  const N=26, sweep=1.85
  rows.forEach(([y,w,d,off],j)=>{
    for(let i=0;i<=N;i++){
      const th=(i/N-.5)*2*sweep
      pts.push(sin(th)*w,y,cos(th)*d+off)
      uv.push(i/N,(y+.127)/.247)
      const a=j*(N+1)+i
      if(i<N&&j<rows.length-1)index.push(a,a+N+1,a+1,a+1,a+N+1,a+N+2)
    }
  })
  const geo=new THREE.BufferGeometry()
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pts,3))
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2))
  geo.setIndex(index)
  mesh.geometry.dispose()
  mesh.geometry=geo
  // Tapered back of the skull. Nose is built of four colored planes.
  ball(head,0,.016,-.031,.086,.126,.092,ink,16)
  ball(head,0,-.047,.017,.078,.071,.061,shade,12)
  const tip=[.001,-.034,leung?.131:.124], bridge=[0,.005,.094],nostril=[0,-.044,.102]
  for(const k of [-1,1]){
    const wing=[k*(leung?.018:.013),-.037,.099]
    face(head,[bridge,wing,tip],k>0?light:skin)
    face(head,[wing,tip,nostril],k>0?shade:brown)
    line(head,[wing,nostril,[0,-.043,.109]],dark)
    ball(head,k*.086,-.019,-.004,.017,.033,.019,skin,10)
    ball(head,k*.094,-.018,.006,.009,.019,.012,shade,8)
    rod(head,[k*.098,-.012,.011],[k*.093,-.026,.011],.003,brown)
    if(min||mei)ball(head,k*.091,-.047,.006,mei?.009:.006,mei?.01:.007,.007,mei?hot:cream)
  }
  if(yan){
    for(const k of [-1,1]){
      const frame=[[.008,.018,.113],[.068,.019,.092],[.079,.011,.083],[.074,-.022,.087],[.059,-.029,.095],[.021,-.026,.112],[.012,-.017,.114],[.008,.018,.113]]
      for(let j=1;j<frame.length;j++){
        const mir=v=>[v[0]*k,v[1],v[2]]
        rod(head,mir(frame[j-1]),mir(frame[j]),.0038,ink)
      }
      rod(head,[.078*k,.012,.088],[.097*k,.003,-.017],.0037,dark)
      rod(head,[.061*k,.016,.097],[.073*k,.005,.088],.0017,cream,4)
    }
    rod(head,[-.012,.009,.114],[.012,.009,.114],.0035,dark)
  }
  // Sculpted hairline, ink streaks, hair ties and work cap.
  const hairR=leung?.099:.101
  skinRing(head,[[.06,.09,.108,-.008],[.079,hairR,.119,-.013],[.114,.082,.102,-.02],[.139,.055,.076,-.024],[.149,.029,.038,-.023]],18,[dark,ink,navy,ink],(v,j,i,t)=>{
    if(!j)v[1]-=.138*(1-cos(t))/2
    return v
  })
  for(const k of [-1,1]){
    const hair=group(head,k*.082,.041,-.018)
    ball(hair,0,0,0,.016,.061,.051,ink,9)
    triangle(hair,dark,[k*.014,.024,.039],[k*.007,-.059,.036],[k*.003,-.033,.019])
    for(let j=0;j<3;j++)triangle(head,j===0&&leung?mint:green,[k*.09,.082,-.07+.015*j],[k*.097,.062,-.039+.016*j],[k*.099,.019,-.045+.017*j])
  }
  if(leung){
    skinRing(head,[[.043,.099,.121,-.015],[.061,.101,.122,-.016],[.119,.087,.104,-.021],[.145,.055,.061,-.021],[.153,.03,.042,-.021]],18,[green,sea,navy,green])
    ball(head,0,.158,-.023,.017,.008,.02,dark)
    const brim=group(head,0,.047,.115)
    brim.rotation.x=.112
    ball(brim,0,-.005,0,.101,.008,.069,ink,20)
    ball(brim,0,.002,0,.102,.0065,.071,sea,20)
    for(const k of [-1,1])line(head,[[k*.063,.061,.082],[k*.058,.118,.056],[k*.025,.149,.023]],ink)
    const crest=group(head,0,.091,.098)
    crest.rotation.x=-.31
    box(crest,0,0,0,.051,.034,.01,orange)
    triangle(crest,cream,[-.018,-.007,.006],[0,.012,.006],[.016,-.007,.006])
  }else if(min){
    ball(head,-.029,.06,-.125,.068,.068,.069,ink,13)
    ball(head,-.044,.059,-.143,.057,.058,.057,navy,12)
    for(let i=0;i<3;i++) {
      const band=torus(head,-.035,.064,-.117,.06-i*.004,.005,green,15)
      band.rotation.x=.55*i
      band.rotation.y=.52*i
    }
    const scarf=group(head,0,.044,-.023)
    scarf.rotation.x=-.39
    skinRing(scarf,[[0,.104,.14],[.021,.108,.141],[.038,.103,.139]],20,[hot,orange,hot,red])
    for(const k of [-1,1])triangle(scarf,red,[k*.103,.012,.031],[k*.03,.016,.14],[k*.099,.017,.065])
    ball(scarf,-.102,.022,-.003,.029,.021,.024,hot)
    for(const k of [-1,1]){
      face(scarf,[[-.095,.015,.004],[-.151,k*.073,-.014],[-.123,k*.084,-.044]],orange)
      face(scarf,[[-.095,.015,.004],[-.151,k*.073,-.014],[-.148,k*.047,.012]],red)
    }
  }else if(mei){
    for(const k of [-1,1]){
      const tuft=group(head,k*.08,.001,-.049)
      tuft.rotation.z=k*.164
      ball(tuft,0,0,0,.034,.12,.083,ink,12)
      for(let i=0;i<6;i++){
        const depth=.04-.02*i
        join(tuft,[.002*k,.051,depth],[k*(.025+i*.004),-.104-i*.004,depth-.02],.026,.003,i%2?dark:navy,8)
        line(tuft,[[k*.024,.068,depth],[k*.029,.013,depth],[k*.044,-.087,depth-.02]],green)
      }
    }
    ball(head,0,-.031,-.067,.103,.095,.07,dark,14)
    for(let i=0;i<2;i++)rod(head,[-.104,.058+i*.013,.031],[-.078,.032+i*.013,.069],.0049,orange,5)
  }
  if(!leung){
    for(let i=0;i<6;i++){
      const start=[.059-i*.017,.113+.013*sin(i),.059+.006*i]
      const end=[.022-i*.021,.067-.017*cos(i*3),.104-i*i*.002]
      face(head,[start,end,[end[0]+.038,end[1]+.026,end[2]-.001]],i%2?dark:ink)
      line(head,[start,[end[0]+.011,end[1]+.016,end[2]+.001]],green)
    }
  }
  if(yan){
    for(let i=0;i<14;i++){
      const t=i*2*pi/14,pt=[.077*sin(t),.103,.091*cos(t)-.019]
      const tip=[.096*sin(t+.55),.136+.023*cos(i*1.3),.1*cos(t+.55)-.016]
      join(head,pt,tip,.034,.002,i%3===0?navy:dark,5)
      line(head,[[.102*sin(t),.097,.112*cos(t)-.01],tip],sea)
    }
  }
  // The carrier pivots about the elbow line. Tilt exposes the lower ribs
  // in the empty tray. Breathing alone never changes an order or its time.
  const seed=min?0:leung?1.8:mei?3.6:4.9
  const ear=min?.043:leung?.032:yan?-.065:-.066
  let then,rest=0,look=0,unloaded=0,full=false,raisedAt=-10,lift=0
  move(pivot,(t,dt,flags)=>{
    const snap=flags.reduce||then===undefined||t<then
    const elapsed=snap?0:t-then
    then=t
    const ease=snap?1:1-Math.exp(-7*elapsed)
    const wants=(min&&flags.minEmpty)||(leung&&flags.leungEmpty)
    unloaded+=((wants?1:0)-unloaded)*ease
    const focused=flags.focus===id
    look+=((focused?1:0)-look)*ease
    rest=flags.reduce?0:sin(t*(1.47+seed*.06)+seed)
    if(min){
      // She starts to lift, sees 04 is in use, then lets the weight settle.
      const stopped=atMarket&&flags.night===2&&flags.rig?.matched&&flags.stored&&!wants
      if(stopped&&!full&&!snap)raisedAt=t+(focused?.47:.16)
      full=stopped
      const dtLift=t-raisedAt
      const a=stopped&&!flags.reduce?Math.max(0,Math.min(1,dtLift/.31,(1.02-dtLift)/.45)):0
      lift=a*a*(3-2*a)
      pivot.rotation.x=-.015+.188*unloaded+rest*.009-look*.031-.25*lift
    }else if(yan){
      pivot.rotation.x=.018+.08*look+rest*.015
    }else if(mei){
      pivot.rotation.x=-.028-.09*look+rest*.011
    }
  })
  move(top,()=>{
    // A cart handle is fixed to the ground. Keep its travel under 3 mm.
    top.position.y=.88+rest*(leung?.0017:.0037)+.016*lift
    top.rotation.z=leung?.004*rest:(min?-.025:yan?.024:-.024)+.006*rest
    top.rotation.y=leung?0:min?-.027+.049*unloaded:yan?.037:-.042
  })
  let lastLook
  move(head,(t,dt,f)=>{
    const snap=f.reduce||lastLook===undefined||t<lastLook
    const elapsed=snap?0:t-lastLook
    lastLook=t
    const dx=(f.eye?.x??0)-x,dz=(f.eye?.z??5.35)-z
    const yaw=Math.atan2(dx*cos(ry)-dz*sin(ry),dz*cos(ry)+dx*sin(ry))
    const dist=Math.hypot(dx,dz)
    const pitch=Math.atan2(1.53*person.scale.y-(f.eye?.y??1.64),Math.max(.5,dist))
    // Only follow a visitor on the public side of the counter. A clerk
    // consulting the book also looks up at the person waiting in front.
    const near=Math.max(0,Math.min(1,(2.85-dist)*.78))
    const faceTo=Math.abs(yaw)<1.12?Math.max(look,near*.78):0
    const glance=f.reduce?0:Math.max(0,sin(t*.57+seed)-.64)/.36
    const loose=f.reduce?0:.027*sin(t*.75+seed)
    const yIdle=min?-.116+.28*glance:leung?.088+.15*glance:yan?-.16:.12-.18*glance
    const xIdle=yan?.365-.31*glance:leung?.069-.068*glance:min?.008+.16*glance:.105-.11*glance
    const followY=Math.max(-.62,Math.min(.62,yaw-top.rotation.y))
    const followX=Math.max(-.3,Math.min(.3,pitch))
    const settle=snap?1:1-Math.exp(-10*elapsed)
    const gaze=yIdle+(followY-yIdle)*faceTo+loose*(1-faceTo)
    head.rotation.y+=(gaze+(.64-gaze)*lift-head.rotation.y)*settle
    head.rotation.x+=(xIdle+(followX-xIdle)*faceTo+rest*.012-head.rotation.x)*settle
    head.rotation.z=ear*(1-.65*faceTo)+rest*.01
    // One static atlas, no canvas updates or texture uploads per frame.
    // Never leave a closed eyelid on a slow renderer or in reduced motion.
    const phase=(t+seed*.71)%(4.1+seed*.29)
    const blink=!snap&&elapsed<.063&&phase>.23&&phase<.352
    mesh.material.map.offset.x=blink?.5:0
  })
  // Keep the shoes and trolley with this person when the desk changes hands.
  move(actor,()=>{})
  return actor
}
