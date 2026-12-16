// Salt Pier. Folded canvas, wire ribs, cut paper steam and a stove made from two oil tins.
function buildStall(H){
  const {root,group,box,cyl,ball,face,rod,line,sign,move,rand}=H
  const K='#0d212c',D='#112b39',B='#1a3948',M='#265461',S='#547d85',
        L='#8ba9aa',P='#e1dec8',Y='#deb481',O='#b37254',R='#7b5149',
        A='#533d40',wine='#392d39', sand='#ae8361',tau=Math.PI*2
  const stall=group(root)
  // Bake each alternate set once. Visibility changes only when the shift changes.
  // Mei takes over the ledger, not the hot-food stall.
  const service=group(stall), packed=group(stall), relief=group(stall)
  const staffed=group(stall), empty=group(stall), lastBoat=group(stall)
  move(service,(_,dt,f)=>{service.visible=!!f.yan})
  move(packed,(_,dt,f)=>{packed.visible=!f.yan})
  move(relief,(_,dt,f)=>{relief.visible=!!f.mei})
  move(staffed,(_,dt,f)=>{staffed.visible=!!(f.yan||f.mei)})
  move(empty,(_,dt,f)=>{empty.visible=!f.yan&&!f.mei})
  move(lastBoat,(_,dt,f)=>{lastBoat.visible=!!f.yan&&(H.shift??f.night)===3})
  const b=(...args)=>box(stall,...args), f=(p,c)=>face(stall,p,c),
        pen=(p,c)=>line(stall,p,c), tie=(a,b,r,c)=>rod(stall,a,b,r,c,6),
        can=(x,y,z,a,d,h,c,n=10)=>cyl(stall,x,y,z,a,d,h,c,n),
        pick=a=>a[Math.floor(rand()*a.length)]
  // Cold outside edge and hot lacquered wall behind Yan. The forward corner stays open.
  b(-3.77,1.57,-.63,.1,3.14,5.94,K)
  for(let i=0;i<9;i++){
    const z=-3.25+i*.65
    b(-3.7,1.6,z,.045,2.96,.638,i%3===0?A:wine)
    b(-3.67,2.29,z,.02,.91,.637,i%2?R:A)
    b(-3.656,2.63,z,.018,.045,.637,O)
    b(-3.61,1.44,z-.31,.085,2.88,.05,K)
    for(let j=0;j<8;j++){
      let u=z-.25+.06*j
      pen([[-3.667,1.0,u],[-3.667,1.72+rand()*.1,u+.19]],A)
    }
  }
  b(-3.03,1.34,-3.51,1.49,2.68,.075,B)
  b(-3.04,1.94,-3.46,1.39,1.32,.03,A)
  for(let j=0;j<9;j++) b(-3.67+j*.16,1.91,-3.43,.024,1.34,.024,wine)
  for(const z of [-3.36,2.17]){
    for(const x of [-3.56,-2.02]){
      b(x,1.37,z,.076,2.74,.076,K)
      b(x+.04,1.49,z+.026,.012,2.29,.014,x>-3?L:S)
      for(const y of [.19,.82,1.02,2.48,2.53])b(x,y,z,.09,.028,.09,y>2?sand:M)
      tie([x,2.32,z], [x+.45,2.66,z],.026,B)
    }
    b(-2.56,2.67,z,2.54,.081,.066,K)
    tie([-2.02,2.18,z],[-1.18,2.68,z],.018,D)
  }
  // Stripes follow the slope and bow into a scalloped hem. Both faces carry pigment.
  const z0=-3.64, z1=2.34, count=11, band=(z1-z0)/count
  function canvas(t,u,lift=0){
    const v=Math.sin(Math.PI*(u%1)), q=Math.sin(Math.PI*t)
    const fold=Math.max(0,(u-count+2)/2)
    return [-4.62+3.47*t+.018*v*t,3.665-1.01*t-.139*q-.045*v*q+lift,z0+u*band+.016*q-.689*fold*(1-t*t)]
  }
  for(let j=0;j<count;j++){
    const red=!(j%2), primary=red?M:P, mid=red?B:'#c5c3ae', low=red?D:'#8d9c97'
    for(let s=0;s<4;s++){
      const a=j+s/4,e=a+.25
      for(let i=0;i<8;i++){
        const t=i/8,h=t+.125
        const color=s===0?mid:s===3&&i>4?mid:primary
        f([canvas(t,a),canvas(h,a),canvas(h,e),canvas(t,e)],color)
        if(s===0 || s===3&&i>5){
          f([canvas(t,a,-.003),canvas(h,a,-.003),canvas(h,a+.04,-.003)],low)
        }
      }
      const hem=(u,y)=>[-1.155+.025*Math.sin((u-j)*Math.PI),y,z0+band*u]
      const bot=u=>2.47-.065*Math.sin((u-j)*Math.PI)+.009*Math.sin(j*1.4)
      f([hem(a,2.674),hem(e,2.674),hem(e,bot(e)),hem(a,bot(a))],s===0?low:mid)
      f([hem(a,bot(a)),hem(e,bot(e)),hem(e,bot(e)-.018),hem(a,bot(a)-.018)],K)
      if(s===1||s===3)pen([hem(a,bot(a)+.025),hem(e,bot(e)+.025)],low)
    }
    const seam=Array.from({length:9},(_,i)=>canvas(i/8,j,-.007))
    pen(seam,red?wine:A)
    for(let k=0;k<7;k++)pen([canvas(.93+rand()*.046,j+.1+k*.044,-.009),canvas(.998,j+.145+k*.044,-.009)],low)
    pen([[-1.123,2.62,z0+band*j],[-1.123,2.53,z0+band*j+.007],[-1.123,2.48,z0+band*j+.019]],D)
  }
  b(-1.157,2.657,-.65,.074,.064,5.99,K)
  b(-1.115,2.671,-.65,.014,.022,5.99,R)
  for(let i=0;i<8;i++)tie(canvas(i/8,0,-.015),canvas((i+1)/8,0,-.015),.031,K)
  // The short end of the canopy carries a separate hipped panel.
  // Radial seams flare towards the street. A little of the dye has bled along each fold.
  const panel=(u,t,offset=0)=>[
    -1.159-.91*(1-t)-u*(1.86+1.43*t),
    3.661-1.013*t-.096*Math.sin(t*Math.PI)-.195*u*t,
    1.619+.716*t+.013*Math.sin(Math.PI*t)*Math.sin(u*14*Math.PI)+offset
  ]
  f([panel(0,1),[-1.16,2.644,1.619],[-2.07,2.878,1.619]],A)
  f([panel(0,0),panel(0,1),[-2.07,2.878,1.619]],R)
  const endStripes=10
  for(let j=0;j<endStripes;j++){
    const colour=j%2?P:M, shadow=j%2?'#98a19a':B, a=j/endStripes,e=(j+1)/endStripes
    for(let m=0;m<7;m++){
      const t=m/7,h=t+1/7
      f([panel(a,t),panel(e,t),panel(e,h),panel(a,h)],colour)
      f([panel(a,t,.005),panel(a+.012,t,.005),panel(a+.031,h,.005),panel(a,h,.005)],shadow)
      pen([panel(a,t,.008),panel(a,h,.008)],D)
      if(m>2){
        f([panel(e-.003,t,.006),panel(e-.012,h,.006),panel(e-.027,h,.006)],shadow)
      }
    }
    for(let m=0;m<13;m++){
      let u=a+.016+m*.006
      pen([panel(u,.9+.025*Math.sin(m)+m*.005,.008),panel(u+.009,1,.008)],shadow)
    }
    tie(panel(a,1),panel(e,1),.03,D)
    const flap=(u,t)=>[panel(u,1)[0],panel(u,1)[1]-.149*t-.037*t*Math.sin(Math.PI*(u-a)*endStripes),2.334]
    for(let m=0;m<4;m++){
      let n=a+m/(4*endStripes),p=n+1/(4*endStripes)
      f([flap(n,0),flap(p,0),flap(p,1),flap(n,1)],m===3?shadow:j%2?'#a7a28a':D)
      pen([flap(n,1),flap(p,1)],K)
    }
  }
  // Dark cut edge under the canopy, cloth returns beside the last stripe.
  b(-3.68,2.95,-.65,.10,.65,5.96,D)
  b(-1.68,2.57,-.65,.068,.058,5.95,K)
  for(let i=0;i<4;i++){
    let a=-3.55+i*1.43
    pen(Array.from({length:10},(_,j)=>[-1.69,2.55-.14*Math.sin(j/9*Math.PI),a+j/9*1.43]),K)
  }
  // Lacquered bottles. The lit edge of each label faces the stove.
  function bottle(x,y,z,r,h,n){
    const body=pick([M,K,B,A,D,wine]),cap=pick([R,sand,K,L]),label=pick([sand,L,P,'#93a4a0',S])
    can(x,y+h*.345,z,r*.96,r,h*.69,body,7)
    can(x,y+h*.75,z,r*.42,r*.96,h*.15,body,7)
    can(x,y+h*.895,z,r*.42,r*.42,h*.15,D,7)
    can(x,y+h*.97,z,r*.48,r*.48,h*.06,cap,7)
    if(n%3)can(x,y+h*.42,z,r*1.02,r*1.02,h*.23,label,7)
    pen([[x+r*.78,y+h*.17,z+r*.61],[x+r*.78,y+h*.68,z+r*.61],[x+r*.31,y+h*.805,z+r*.27]],L)
  }
  for(const [j,y] of [1.25,1.76,2.18].entries()){
    b(-3.452,y,-.65,.465,.074,5.75,K)
    b(-3.213,y+.02,-.65,.024,.024,5.76,j===2?O:sand)
    for(let k=0;k<21;k++){
      const z=-3.29+.258*k
      // Empty spans reveal where the bowls and oil tins once rested.
      if((j===1&&k>12&&k<17)||(j===0&&k>4&&k<11)||(j===2&&k>1&&k<8)||k===11)continue
      if((k+j)%4===0){
        for(let l=0;l<3;l++)can(-3.4,y+.064+l*.054,z,.104,.077,.061,l===1?S:P,9)
      }else bottle(-3.389+rand()*.053,y+.04,z,.049+rand()*.041,.156+rand()*.178,k)
    }
  }
  // Half of a wooden seafood sign. The ink follows the
  // plank instead of being stamped across the canopy as a HUD label.
  const plaque=group(stall,-3.193,1.558,-1.271,Math.PI/2)
  plaque.rotation.z=-.042
  box(plaque,0,0,0,.68,.296,.028,D)
  sign(plaque,0,0,.016,.671,.289,(c,w,h)=>{
    c.fillStyle='#b7ae92';c.fillRect(0,0,w,h)
    c.fillStyle='#2a4950'
    c.fill(new Path2D('M32 40L44 31L66 48L57 62ZM24 81L34 69L60 85L49 97ZM49 108L64 120L42 164L25 154ZM67 63L91 20L108 26L100 40H179V55H94L81 73ZM88 66L163 67L159 99H181V113H157L155 132H172V146H153L151 162L125 166L121 153L138 151V146H73L79 113H65V99H82ZM99 81L91 132H140L146 81Z M111 88L120 81L132 92L122 99ZM105 119L116 113L127 125L117 131Z'),'evenodd')
    c.fillRect(89,99,58,14)
    c.strokeStyle='#9e7047';c.lineWidth=6
    c.stroke(new Path2D('M201 24L209 167M205 27L210 124'))
    punched22(c,'07',242,47,154,107,D)
    c.fillStyle='#efe1b7';c.fillRect(7,8,w-37,4)
    for(let i=0;i<17;i++)c.fillRect(8+(i*173)%413,182-i%6,i%8+2,4)
  },442,190)
  for(const x of [-.305,.305])cyl(plaque,x,.012,.023,.01,.01,.011,sand,7).rotation.x=Math.PI/2
  // Ribbed paper lanterns. Colour is painted per panel, with a broken cream stripe.
  function lantern(x,y,z,k,phase,parent=stall,unlit=false){
    const g=group(parent,x,y,z,-.39)
    g.scale.setScalar(k)
    if(!unlit)tie([x,y+.22*k,z],[-1.68,2.59,z],.009,K)
    const profile=[.082,.133,.167,.184,.193,.196,.193,.181,.159,.131,.081]
    const cols=unlit?[wine,A,A,A,wine,wine,wine,D,D,K,K,K,D,D,D,D,wine,wine]:
      [O,O,Y,P,Y,O,O,R,R,A,A,wine,A,A,A,R,R,O]
    const pt=(i,j,d=0)=>{
      const a=(i+.065*Math.sin(j*.56+phase))*tau/18,r=profile[j]+d
      return [r*Math.sin(a),.241-j*.048+.004*Math.cos(a*2+phase),r*Math.cos(a)]
    }
    for(let j=0;j<10;j++){
      for(let i=0;i<18;i++){
        const color=unlit?cols[i]:(i===3 && j>0 && j<9)?P:(i===3?Y:cols[i])
        face(g,[pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1)],color)
        const under=(i)=>{const p=pt(i,j,.002);p[1]-=.005;return p}
        face(g,[pt(i,j,.002),pt(i+1,j,.002),under(i+1),under(i)],unlit?K:i>7?wine:i<1?A:R)
      }
      if(j%2) line(g,[pt(1,j,.005),pt(2,j,.005),pt(4,j,.005)],unlit?wine:Y)
    }
    for(const i of [0,5,8,12,16])line(g,profile.map((_,j)=>pt(i,j,.003)),unlit?K:i===5?R:A)
    for(const t of [-1,1]){
      cyl(g,0,t*.247,0,.084,.084,.029,K,14)
      cyl(g,0,t*.254,0,.087,.087,.005,sand,14)
    }
    cyl(g,0,-.283,0,.022,.016,.057,Y,6)
    cyl(g,0,-.352,0,.013,.042,.108,R,8)
    for(let i=0;i<6;i++)line(g,[[.016,-.31,0],[.04*Math.sin(i*1.12),-.42-.016*Math.sin(i*17),.04*Math.cos(i*1.12)]],i%2?Y:A)
  }
  lantern(-1.63,2.095,1.862,1.15,2)
  lantern(-1.555,2.132,-.135,1.04,3,staffed)
  lantern(-1.555,2.132,-.135,1.04,3,empty,true)
  lantern(-1.676,2.078,-2.78,1.19,4,stall,true)
  // Fluted counter, enamel skin and a worn folded rim. Surface is exactly .94 m.
  b(-2.285,.434,-.624,.695,.853,5.65,K)
  b(-2.269,.874,-.624,.726,.082,5.71,M)
  b(-2.269,.927,-.624,.735,.026,5.71,L)
  b(-1.899,.914,-.624,.013,.046,5.71,P)
  b(-1.94,.50,-.624,.024,.653,5.59,B)
  for(let k=0;k<34;k++){
    const z=-3.357+.166*k
    b(-1.925,.465,z,.026,.697,.122,k%4===2?M:'#1d4550')
    b(-1.91,.49,z+.054,.02,.643,.012,S)
    for(let i=0;i<4;i++){
      const h=.16+rand()*.49
      pen([[-1.91,h,z-.056],[-1.91,h+.081,z+.051]],D)
    }
  }
  for(const y of [.16,.72]){
    b(-1.915,y,-.624,.034,.042,5.65,D)
    b(-1.896,y+.017,-.624,.008,.008,5.65,y>.5?P:S)
  }
  for(const z of [-3.38,-1.62,.332,1.981]){
    b(-1.92,.46,z,.041,.78,.06,K)
    for(const y of [.16,.72])b(-1.895,y,z,.01,.016,.018,sand)
  }
  for(let k=0;k<47;k++){
    const z=-3.39+rand()*5.4
    pen([[-1.891,.916,z],[-1.891,.902,z+.02+rand()*.1]],S)
  }
  // White wisps have real depth and silhouettes. Their bases stay fixed in the pans.
  function steam(x,y,z,h,phase){
    let plume=group(service,x,y,z,.69)
    for(let s=0;s<3;s++){
      const pt=(i,u)=>{
        let t=i/11
        return [.06*(s-1)+.028*Math.sin(8*t+phase+.54*s)+.042*t*t+u*.017*(1-t*t),t*h*(s===1?1:.7),.024*s+.045*t]
      }
      for(let j=0;j<11;j++){
        if(j>=8 && s!==1 && j%2===0) continue
        face(plume,[pt(j,0),pt(j,1),pt(j+1,1),pt(j+1,0)],s===0?L:s===1?P:'#e5cb96')
      }
    }
    move(plume,(t,dt,flags)=>{
      const a=flags.reduce?0:t
      plume.rotation.z=.14*Math.sin(a*.76+phase)
      plume.scale.y=.93+.106*Math.cos(a*1.16+phase)
    })
  }
  function pan(x,z,r,open){
    can(x,1.011,z,r*.84,r*.86,.142,D,14)
    cyl(service,x,1.044,z,r*.89,r*.89,.031,A,14)
    for(let k=0;k<8;k++){
      const a=k*tau/8
      box(service,x+.845*r*Math.cos(a),1.049,z+.845*r*Math.sin(a),.022,.026,.022,Y)
    }
    can(x,1.152,z,r,r*.79,.157,B,18)
    can(x,1.178,z,r*.976,r*.936,.038,S,18)
    can(x,1.219,z,r*1.025,r*1.025,.026,P,18)
    for(let s of [-1,1])b(x,1.196,z+s*r*1.085,.107,.034,r*.309,K)
    const lid=open?packed:stall
    cyl(lid,x,1.255,z,r*.72,r*.975,.068,M,18)
    cyl(lid,x,1.301,z,r*.32,r*.726,.026,L,18)
    cyl(lid,x,1.339,z,.042,.03,.063,K)
    for(let j=0;j<3;j++) line(lid,[[x+r*.65,1.276,z-.046+j*.013],[x+r*.68,1.28,z+.019+j*.015]],P)
    if(open){
      cyl(service,x,1.235,z,r*.955,r*.955,.012,A,18)
      for(let i=0;i<17;i++){
        const a=tau*i/17,l=(i%2?.737:.406)*r
        ball(service,x+l*Math.cos(a),1.253+rand()*.027,z+l*Math.sin(a),.043,.037,.036,pick([O,Y,sand,P]),6)
      }
      rod(service,[x-.063,1.238,z-.04],[x-.127,1.584,z-.173],.011,D,6)
      rod(service,[x-.112,1.531,z-.151],[x-.139,1.63,z-.192],.016,sand,6)
      steam(x,1.295,z,.436,1+z)
    }
  }
  pan(-2.232,-2.863,.255,false)
  pan(-2.229,-2.105,.242,true)
  pan(-2.228,-1.362,.241,false)
  pan(-2.212,1.451,.271,true)
  for(const z of [-.691,-.34,1.965]){
    for(let i=0;i<(z<0?3:5);i++){
      cyl(service,-2.193,.985+i*.046,z,.141,.073,.087,i%3?P:L,14)
      cyl(service,-2.193,1.028+i*.046,z,.144,.144,.012,D,14)
      cyl(service,-2.193,1.037+i*.046,z,.128,.128,.007,S,14)
    }
  }
  const cup=group(service,-2.264,.94,.99)
  cyl(cup,0,.093,0,.078,.064,.186,R)
  cyl(cup,0,.182,0,.08,.08,.02,Y)
  cyl(cup,0,.196,0,.071,.071,.01,K)
  for(let i=0;i<13;i++){
    const dx=.051*Math.sin(3.35*i),dz=.05*Math.cos(3.35*i)
    rod(cup,[dx*.47,.194,dz*.47],[dx*1.36,.302+rand()*.086,dz*1.48],.006,i%3?P:A,4)
  }
  for(let j=0;j<3;j++){
    const z=.77-j*.164,h=.211+.037*j
    bottle(-2.461,.94,z,.056,h,j)
    const label=sign(stall,-2.405,.94+h*.425,z,.064,.041,(c,w,v)=>{
      c.fillStyle=j?P:sand;c.fillRect(0,0,w,v)
      c.fillStyle=wine;c.beginPath();c.arc(23,32,13,0,tau);c.fill()
      c.fillRect(47,21,37,5);c.fillRect(47,36,26,5)
    },96,62)
    label.rotation.y=1.55
  }
  // On the early sailing Yan has already packed his enamel dinner tins and fare.
  const tin=group(lastBoat,-2.148,.94,.274,1.04)
  for(let i=0;i<2;i++){
    cyl(tin,0,.053+i*.102,0,.108,.101,.105,i?L:M,14)
    cyl(tin,0,.101+i*.102,0,.113,.113,.015,P,14)
  }
  cyl(tin,0,.222,0,.082,.108,.025,S,14)
  for(const side of [-1,1])box(tin,.11*side,.165,0,.014,.32,.022,D)
  box(tin,0,.329,0,.23,.018,.023,D)
  box(tin,0,.33,0,.111,.027,.027,sand)
  const stub=group(tin,.057,.254,.045)
  stub.rotation.z=-.26
  box(stub,0,0,0,.081,.116,.008,P)
  box(stub,0,.034,.005,.081,.022,.004,R)
  box(stub,0,.004,.005,.058,.007,.004,K)
  // The relief clerk brings her carbon pad, ink block and wooden stamp.
  const kit=group(relief,-2.157,.94,-.407,1.22)
  box(kit,0,.019,0,.455,.037,.298,B)
  box(kit,0,.043,0,.44,.012,.279,P)
  box(kit,0,.051,0,.016,.005,.279,M)
  for(let i=0;i<2;i++){
    const x=i?.108:-.108
    box(kit,x,.052,-.104,.161,.003,.022,i?R:S)
    for(let j=0;j<6;j++)box(kit,x,.052,-.059+j*.031,.162,.003,.004,M)
  }
  box(kit,-.129,.061,.031,.112,.019,.086,K)
  box(kit,-.129,.075,.031,.103,.009,.073,R)
  box(kit,.33,.021,.028,.14,.042,.107,A)
  cyl(kit,.33,.081,.028,.027,.046,.08,sand,10)
  ball(kit,.33,.126,.028,.053,.049,.052,R,10)
  cyl(kit,.33,.173,.028,.024,.026,.008,P,10)
  // Stacked slotted produce crates at the front end of the counter.
  for(let k=0;k<3;k++){
    let g=group(stall,-2.894,.012+k*.314,1.825,.088*(k-1))
    const crate=k===1?M:R,edge=k===1?L:Y
    box(g,0,.014,0,.716,.03,.545,D)
    box(g,0,.13,0,.669,.184,.474,K)
    for(const a of [-1,1]){
      for(const h of [.047,.155,.25,.29]){
        box(g,0,h,.27*a,.732,.042,.026,crate)
        box(g,.355*a,h,0,.024,.042,.535,crate)
      }
      for(const u of [-.328,-.109,.109,.328])box(g,u,.158,.274*a,.042,.291,.036,crate)
      for(const u of [-.216,0,.216])box(g,.356*a,.158,u,.033,.291,.044,crate)
      box(g,0,.313,.269*a,.719,.01,.029,edge)
      box(g,.357*a,.313,0,.022,.01,.531,edge)
    }
  }
}
