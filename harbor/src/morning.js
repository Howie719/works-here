// A round is a place in city time. A new reply only changes wheels that have
// not struck the sill yet. No timers, no attendance check, no ledger writes.
const milkSecondsPerMinute=3
function milkRound(d){
 const radio=d.game?.radio, log=radio?.sent?.[64]||[], time=Number(d.minute)||0
 const now=(Number(d.cityDay)||0)*1440+time
 const first=now-time+360
 const strike=first+(time<360?-1380:time<390?0:time<420?30:60)
 let call='W'
 for(let i=0;i<log.length&&i<2;i++){
   if(radio.milkAt?.[i]>=strike)break
   if(i===0&&(log[i]==='WW'||log[i]==='WB'))call=log[i]
   if(i===1&&call!=='W'&&log[i]==='WPW')call='WPW'
 }
 return {call,age:(now-strike)*milkSecondsPerMinute,time,first:log[0]}
}
function morningNote(d){
 const {call,age,time,first}=milkRound(d)
 const route='Milk wheels pass the laundry at 06:00, 06:30 and 07:00.'
 if(time>=355&&time<360||time>=385&&time<390||time>=415&&time<420)return 'Bottles chatter down the cut from the print shop. '+route
 if(first&&call==='W')return 'A new strip is waiting for the next round. '+route
 if(call==='W')return 'One knock. The bottle stays outside the shutter. '+route
 if(age<1.1)return 'Something catches in the spokes below the blue shutters. '+route
 return (call==='WB'?'The bell carries across the lane. Both windows stand ajar.':
   call==='WPW'?'Newsprint between the spokes. Upstairs, an empty basket.':
   'Two knocks. The basket comes back empty. The baker is still asleep.')+' '+route
}
function paintMorning(H){
 const {group:G,box:B,ball:E,rod:R,cyl:C,torus:O,sign:S,move:M,face:F}=H
 const amber='#efb756',paper='#ffe4af',cotton='#87c3ad',blue='#286874',ink='#192331',rust='#b65532',sun='#ffda77',wood='#864932'
 const pi=Math.PI, tau=2*pi, limit=x=>Math.min(1,Math.max(0,x)), ease=x=>(x=limit(x),x*x*(3-2*x))
 const joint=(...a)=>M(G(...a),()=>{})
 const home=joint(H.root,-16.2,0,-14.64)
 function bottle(p,x,y,z,full=true){
   C(p,x,y+.124,z,.083,.089,.248,full?paper:cotton,8)
   C(p,x,y+.273,z,.044,.082,.058,full?paper:cotton,8)
   C(p,x,y+.318,z,.043,.043,.045,cotton,8)
   C(p,x,y+.344,z,.052,.05,.02,full?rust:amber,8)
   if(full)C(p,x,y+.126,z,.089,.09,.054,blue,8)
 }
 function name(p,x,y,z,w,h,words){
   S(p,x,y,z,w,h,(g,W,V)=>{
     g.fillStyle=blue;g.fillRect(0,0,W,V)
     g.font='bold '+Math.round(V*.79)+'px Pier,serif';g.textAlign='center'
     g.fillStyle=paper;g.fillText(words,W/2,V*.8,W*.93)
     for(let i=0;i<50;i++){g.fillStyle='#ebad605c';g.fillRect(i*379%W,i*71%V,1+i%11,1)}
   },384,112)
 }
 // Both rooms sit just above the striped awnings. A pulley takes the
 // carrier past the outer eave. The baker's floury sleeve stays opposite.
 function room(baker){
   const p=joint(home,baker?-.48:0,5.18,baker?3.68:-3.46,baker?pi:0)
   const coat=baker?paper:blue,trim=baker?rust:cotton
   B(p,0,0,.04,1.66,1.83,.09,wood)
   B(p,0,0,.1,1.53,1.7,.09,ink)
   B(p,0,-.81,.29,1.88,.13,.88,amber)
   const light=joint(p)
   B(light,0,0,.16,1.39,1.6,.012,sun)
   B(light,0,.55,.173,1.43,.051,.012,amber)
   const leaves=[]
   for(const k of [-1,1]){
     const u=joint(p,k*.76,0,.22)
     leaves.push(u)
     B(u,-k*.377,0,0,.746,1.66,.063,trim)
     for(let j=0;j<9;j++)B(u,-k*.377,.67-j*.164,.045,.62,.115,.076,baker?wood:blue).rotation.x=-.24
     B(u,-k*.66,-.23,.12,.053,.25,.04,amber)
   }
   const person=joint(p,0,-.3,.37)
   E(person,0,-.22,0,.302,.332,.194,coat)
   E(person,0,.164,0,.183,.22,.17,'#b67149')
   E(person,0,.273,-.033,.209,.14,.174,baker?paper:ink)
   if(baker)for(let k of [-1,0,1])E(person,.109*k,.392,0,.133,.112,.14,paper)
   for(const k of [-1,1])E(person,.087*k,.145,.153,.031,.013,.013,ink)
   const sleeve=joint(person,.158,-.092,.101)
   R(sleeve,[0,0,0],[.109,-.28,.173],.092,coat)
   R(sleeve,[.109,-.28,.173],[.01,-.342,.451],.074,coat)
   E(sleeve,.012,-.37,.497,.081,.085,.088,'#bd8054')
   name(p,0,-1.038,.24,1.43,.35,baker?'BREAD  •  5 AM':'MILK  /  6')
   return (open,lean,reach)=>{
     leaves[0].rotation.y=-1.44*open;leaves[1].rotation.y=1.36*open
     light.visible=open>.22
     person.visible=lean>.04;person.position.z=.245+.19*lean
     person.position.y=-.71+.58*lean;person.rotation.x=.32*lean
     sleeve.rotation.x=reach*.81;person.rotation.y=baker?-.29:.1
   }
 }
 const tenant=room(false),baker=room(true)
 // A rope hangs out beyond the awning, with a little shelf and a chipped
 // enamel cup at street height. The return bottle is left on the step.
 R(home,[0,5.74,-3.32],[0,5.66,-1.37],.038,wood)
 R(home,[0,5.48,-3.32],[0,5.66,-1.37],.022,amber)
 O(home,0,5.636,-1.37,.088,.017,amber,10)
 const rope=joint(home,0,5.64,-1.37),basket=joint(home,0,0,-1.37)
 B(rope,0,-.5,0,.018,1,.018,paper)
 B(basket,0,0,0,.5,.045,.34,wood)
 for(const k of [-1,1]){
   B(basket,0,.093,k*.158,.5,.101,.028,rust)
   R(basket,[k*.238,0,0],[0,.633,0],.017,amber)
 }
 const cargo=joint(basket)
 bottle(cargo,0,.02,0)
 const dock=G(home,0,0,-3.14)
 B(dock,0,.34,0,1.1,.68,.49,blue)
 B(dock,0,.68,0,1.18,.049,.56,cotton)
 name(dock,0,.443,.251,.92,.25,'6 • 30 • 7')
 const empties=joint(dock)
 bottle(empties,-.17,.709,.06,false);bottle(empties,.056,.709,-.004,false)
 const slip=joint(dock)
 F(slip,[[.12,.76,.11],[.41,.73,.185],[.456,.717,.35],[.144,.717,.35]],paper)
 B(slip,.289,.616,.356,.32,.206,.009,paper)
 B(slip,.298,.663,.365,.254,.024,.009,ink)
 // The cart's forward axis is local X. The same rolling distance drives
 // the hubs, the deliveryman's feet and the little newspaper flap.
 const cart=joint(home),wheels=[],legs=[]
 B(cart,0,.45,0,1.07,.12,.72,wood)
 for(const k of [-1,1]){
   const wheel=joint(cart,0,.329,k*.392)
   wheels.push(wheel)
   O(wheel,0,0,0,.299,.029,ink,18);O(wheel,0,0,0,.273,.014,amber,16)
   for(let j=0;j<5;j++){
     const x=.276*Math.cos(j*pi/5),y=.276*Math.sin(j*pi/5)
     R(wheel,[-x,-y,0],[x,y,0],.012,cotton,4)
   }
   E(wheel,0,0,0,.067,.067,.067,rust)
   B(cart,0,.64,k*.345,1.06,.196,.038,blue)
   B(cart,k*.51,.64,0,.038,.203,.67,blue)
   R(cart,[-.27,.535,k*.31],[-.894,1.08,k*.31],.031,wood)
   R(cart,[-.93,1.08,k*.31],[-.67,1.08,k*.31],.033,amber)
 }
 name(cart,.014,.635,.37,.917,.17,'FRESH')
 for(let x=-2;x<=2;x++)for(let z=-1;z<=1;z++)bottle(cart,x*.182,.51,z*.192)
 const flap=joint(wheels[1],0,0,.036)
 B(flap,0,.19,0,.141,.229,.008,paper).rotation.z=.13
 for(let k=0;k<4;k++)B(flap,0,.24-k*.029,.009,.103,.012,.009,ink)
 const bell=joint(cart,.389,.941,.228),hammer=joint(cart,.225,.915,.278)
 C(bell,0,.003,0,.041,.086,.107,amber)
 C(bell,0,-.05,0,.091,.092,.013,paper)
 R(hammer,[0,0,0],[.027,.164,0],.018,wood);E(hammer,.027,.169,0,.044,.044,.044,rust)
 const porter=joint(cart,-1.108,0,0)
 E(porter,0,1.031,0,.189,.372,.248,blue)
 E(porter,.044,1.498,0,.146,.189,.152,'#c98759')
 E(porter,.037,1.625,0,.175,.089,.175,rust)
 B(porter,.158,1.61,0,.247,.029,.283,amber)
 B(porter,.132,1.237,0,.152,.077,.414,amber)
 for(const k of [-1,1]){
   E(porter,.164,1.508,.086*k,.015,.021,.009,ink)
   R(porter,[.025,1.26,k*.179],[.076,1.009,k*.297],.077,blue)
   R(porter,[.076,1.009,k*.297],[.316,1.076,k*.31],.057,'#cb8856')
   const leg=joint(porter,0,.781,.139*k)
   R(leg,[0,0,0],[0,-.667,0],.094,ink)
   E(leg,.052,-.689,0,.153,.085,.094,wood)
   legs.push(leg)
 }
 let previous
 M(home,(t,dt,f)=>{
   const {age,time,call}=milkRound(f),ahead=time<360?360-time:time<390?390-time:time<420?420-time:Infinity
   const a=ahead<9/milkSecondsPerMinute?-ahead*milkSecondsPerMinute:age, change=call!=='W', papered=call==='WPW'
   const still=f.reduce,active=a>=-9&&a<23
   const travel=ease((a+9)/8),leave=ease((a-5)/6),turn=ease((a-11)/4),back=ease((a-15)/8)
   // Outbound, turn in the broad end, then return to the print shop.
   const x=-2.29*(1-travel)+4.65*leave+.62*Math.sin(pi*turn)-6.94*back
   const rolling=2.29*travel+4.65*leave+1.95*turn+6.94*back
   cart.position.x=still?active?0:-2.29:x
   cart.position.z=still?-.49:-.49+1.24*(turn-ease((a-21)/2))
   cart.rotation.y=still?0:-pi*(turn+ease((a-21)/2))
   for(let w of wheels)w.rotation.z=still?0:-rolling/.329
   porter.visible=active
   for(let i=0;i<2;i++)legs[i].rotation.z=still?0:(i?1:-1)*.416*Math.sin(rolling*5.35)
   flap.visible=papered
   let beat=0
   if(age<1.3)for(let i=0;i<call.length;i++)beat=Math.max(beat,1-Math.abs(age-i*.488)*4)
   hammer.rotation.z=still?-.21:-.18-beat*1.35
   bell.rotation.z=still||call!=='WB'?0:.56*Math.max(0,1-Math.abs(age-.52)*2.7)
   const lift=change?ease((age-1.36)/3.4)-ease((age-7)/3.6):0
   const take=change&&age>=4.86,up=change?ease((age-1.19)/1.3):0
   const lean=up-ease((age-5.23)/1.62)*(change?1:0),linger=change?up-.64*ease((age-6.96)/2):0
   const level=still?0:lift, reach=1.033*ease((level-.859)/.141)
   basket.position.y=.631+3.83*level;basket.position.z=-1.37-reach
   const drop=5.64-basket.position.y-.633
   rope.scale.y=Math.hypot(drop,reach);rope.rotation.x=Math.atan2(reach,drop)
   cargo.visible=!take||a<0;empties.visible=take;slip.visible=take&&papered
   tenant(linger,still?0:lean,ease((age-3.85)/.98))
   const wakes=call==='WB'?ease((age-1.8)/1.23):0
   baker(wakes*(1-.59*ease((age-7.45)/2)),still?0:wakes*(1-ease((age-6.3)/1.35)),.07)
   const absolute=(Number(f.cityDay)||0)*1440+time,delta=(absolute-previous)*milkSecondsPerMinute
   // Never replay a missed beat on resume, after fast travel or on unmute.
   if(!f.muted&&delta>0&&delta<.46&&age<4&&Math.hypot((f.eye?.x??0)+16.2,(f.eye?.z??0)+14.64)<7.8&&typeof play==='function'){
     const hit=(at,key)=>{if(age>=at&&age-delta<at)play(key)}
     for(let j=0;j<call.length;j++)hit(j*.488,{W:'milkKnock3',B:'milkBell3',P:'milkPaper3'}[call[j]])
     if(change){hit(1.32,'footfall');hit(1.69,'drawer');hit(2.13,'footfall')}
     if(call==='WB')hit(2.66,'unfold')
   }
   previous=absolute
 })
}
