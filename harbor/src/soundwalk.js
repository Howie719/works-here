// Material boundaries in metres, following the visible floor of each scene.
// Query the actual heel contact, not the closest attraction. On the launch
// only deck-relative motion counts, even when a ship is changing position.
function harborFloor(x,z,gate,aboard){
  if(aboard)return 'launch'
  if(x>=79&&x<=88&&z<=-54&&z>=-69)return x>=80.5&&x<86.6&&z>=-65.5&&z< -58?'plank':'stone'
  if((x>=71.8&&x<=78.4&&z>=49&&z<=59.6)||(x>=65.3&&x<71.8&&z>=57&&z<=59.6))return x>73.1&&x<77.9&&z>53&&z<58?'stone':'plank'
  if(x>=104&&x<=114&&z>15&&z<=21.5||x>=115&&x<=127&&z>73&&z<80)return 'plank'
  if(x>=59&&x<=71&&z>=48&&z<=57)return x<62.3?'plank':'paving'
  if(x>=52.5&&x<80&&z>=-73.2&&z<=-47.8){
    if(x<56)return 'plank'
    return x>=65&&x<73?'paving':'stone'
  }
  if(x>=100&&z>=42){
    if(x<108)return 'plank'
    if(x>112.8&&x<127.2&&z>44.8&&z<56.2)return 'tile'
    return 'paving'
  }
  if(x>=100&&x<104)return 'plank'
  if(x>=104&&z<=5){
    if(x<110||z< -36)return 'paving'
    if(x>=128&&z<=-19)return 'court'
    if(x>=128&&z<-5||z<=-25)return 'stairs'
    if(z>=-8)return 'tile'
    return z<-18?'club':'stone'
  }
  if(z>=17&&x<15)return 'deck'
  if(z>=7&&Math.abs(x)<1.5)return 'gangway'
  if(x>=104)return 'mill'
  // Timber piers end at the short striped threshold on either boat end.
  if(x>=5.54&&x<=23.4&&z<=-17.7&&z>=-31.58){
    if(x>9.45&&x<14.58)return z< -26.18&&z> -27.95?'tile':'passage'
    return x>=14.58&&x<16.98?'lane':'paving'
  }
  if(x>=15.6&&x<=24.1)return 'plank'
  if(x>24.1)return 'grate'
  if(x>=8.25&&x<=12.95&&z>=.73&&z<=2.66&&gate)return 'passage'
  if(x>5.78&&z>-10.92){
    if(x<=8.25&&z<2.64&&z>=-6.6)return 'lane'
    return 'paving'
  }
  if(x<=-4.9&&z>=-11.05&&z<=-1.35)return 'club'
  if(x< -5.24&&z< -23.15){
    if(z<=-34.4&&x>=-20.5)return x< -14.2?'stairs':'plank'
    if(x<=-20.12&&z>=-33.6&&z<=-23.39)return 'court'
    if(x>=-18.76&&x<=-10.48&&z>=-34.14&&z<=-29.47||
       x>=-20.42&&x<=-10.49&&z>=-26.97&&z<=-23.15)return 'tile'
    if(x>=-20.31&&x<=-10.41&&(Math.abs(z+29.29)<.092||Math.abs(z+27.1)<.092))return 'grate'
    return 'paving'
  }
  return 'stone'
}
// Salt Pier in metres. The street and the counter share a running surf loop,
// compressor, roof and engine. Change the acoustic path, never restart a wave.
function makeHarborWalk({ctx,air,fx,send,beds,close,distant,gain,loop,object,playObject,
  cabinetPos,fanPos,enginePos,waterPos,roofPos,nearPos,farPos}) {
  const [cabinet,fan,wind,engine,water,roof,rain]=beds
  const shared=[cabinetPos,fanPos,enginePos,waterPos,roofPos,nearPos,farPos]
  const previous=new Map()
  const smooth=(a,b,x)=>{
    const s=Math.max(0,Math.min(1,(x-a)/(b-a)))
    return s*s*(3-2*s)
  }
  // Repeated frames at rest schedule no new automation events.
  function move(param,v,t=.074,eps=.001){
    if(Math.abs(previous.get(param)-v)<eps)return
    previous.set(param,v)
    param.setTargetAtTime(v,ctx.currentTime,t)
  }
  function path(emitter,side,hz){
    move(emitter.pan,side,.048,.004)
    move(emitter.low,hz,.092,8)
  }
  function source(to){
    const pan=ctx.createStereoPanner(), lp=ctx.createBiquadFilter()
    lp.type='lowpass';lp.Q.value=-3
    lp.connect(pan).connect(to)
    return {node:gain(lp,0),pan:pan.pan,low:lp.frequency}
  }
  const edge=source(air), drip=source(air), bell=source(fx), washer=source(air), milk=source(fx)
  // A silent source stays silent. Modulation sits above the distance fader.
  const tideline=gain(edge.node,.79)
  breath(tideline,.0607,.16);breath(tideline,.107,.044)
  loop(tideline,object('ripple',false),.963,.6)
  loop(drip.node,object('scupper',false),1,.3)
  loop(washer.node,object('drum',false),1,.24)
  const ceramic=source(air),stove=source(air)
  let bowlsAt=0,stew
  function cool(){
    move(stove.node.gain,0)
    if(stew){stew.stop(ctx.currentTime+.5);stew=null}
  }
  // A source is fixed to a place. As the launch passes it moves through
  // the stereo field even if the player keeps looking at the horizon.
  // Only tails within earshot and motors that are running occupy voices.
  const landings31=new Map()
  function marker31(name){
    if(!landings31.has(name))landings31.set(name,{...source(air),next:0})
    return landings31.get(name)
  }
  function rest31(q){
    if(q?.contact){
      q.contact.gain.setTargetAtTime(0,ctx.currentTime,.017)
      q.contact=null
    }
  }
  function start31(q){
    // The hand cue already contains two seconds of the motor running
    // up. Hold the free-running motor below it until that cue tails out.
    if(!q.input||!(q.clearAt>ctx.currentTime))return
    const level=q.input.gain
    level.cancelScheduledValues(ctx.currentTime)
    level.setTargetAtTime(.07,ctx.currentTime,.017)
    level.setTargetAtTime(1,q.clearAt,.145)
  }
  function fade31(q){
    move(q.node.gain,0,.129)
    if(q.loop){
      // Isolate this tail before a fast restart. Reuse of the destination
      // gain must not bring the dying loop back up for a second time.
      const old=q.loop,input=q.input
      input.gain.cancelScheduledValues(ctx.currentTime)
      input.gain.setTargetAtTime(0,ctx.currentTime,.089)
      old.onended=()=>{old.disconnect();input.disconnect()}
      old.stop(ctx.currentTime+.55)
      previous.delete(old.playbackRate)
      q.loop=q.input=null
    }
  }
  function motor31(name,pan,level,hz,rate){
    if(level<.006&&!landings31.has(name))return
    const q=marker31(name)
    if(level<(q.loop?.0024:.006)){fade31(q);return}
    path(q,pan,hz)
    if(!q.loop){
      q.input=gain(q.node,1)
      q.loop=loop(q.input,object(name,false),rate,0)
      if(name==='wake31'||name==='pilot32')q.loop.loopStart=name==='wake31'?.27:2/13
      start31(q)
    }
    move(q.loop.playbackRate,rate,.204,.006)
    move(q.node.gain,level,.187)
  }
  const cabinetLamp=source(air)
  let onRoof=false
  const soles=gain(fx,.38)
  // Slow air pockets disturb the two shorelines at different rates. These
  // are sub-audio control signals, so the mix remains quiet between waves.
  function breath(bus,hz,depth){
    const slow=ctx.createOscillator(),amount=ctx.createGain()
    slow.frequency.value=hz;amount.gain.value=depth
    slow.connect(amount).connect(bus.gain);slow.start()
  }

  // The narrow stone lane and the wooden passage have different echoes.
  // Close hand actions already have a dedicated return in listen.js.
  const wall=ctx.createGain()
  wall.gain.value=0
  soles.connect(wall)
  for(const [length,amount,pan] of [[.021,.134,-.72],[.038,.097,.69],[.067,.062,-.28]]){
    const delay=ctx.createDelay(.1),level=ctx.createGain(),p=ctx.createStereoPanner()
    delay.delayTime.value=length;level.gain.value=amount;p.pan.value=pan
    wall.connect(delay).connect(level).connect(p).connect(fx)
  }
  const hull=source(air)
  let swell,pose,stride=.49,foot=false,stepDelay=0,rest=0,suppress=false
  function resetStride(){
    suppress=true
    stride=.49;stepDelay=0;rest=0
  }
  function pace(view,old,aboard,dt,allowSteps){
    if(!allowSteps||!old||suppress||old.room!=='street'||view.room!=='street'||
       old.gate!==view.gate||dt<=0||dt>.35){
      stride=.49;stepDelay=0;rest=0;suppress=false
      return
    }
    const {x,z,yaw,gate,deckX,deckZ}=view
    const relative=old.aboard&&aboard
    const dx=relative?deckX-old.deckX:x-old.x,dz=relative?deckZ-old.deckZ:z-old.z
    const distance=Math.hypot(dx,dz)
    stepDelay-=dt
    if(distance<.00001||view.walking===false||old.aboard!==aboard){
      rest+=dt
      if(rest>.235)stride=.49
      return
    }
    // Do not turn a restored position into heel contacts.
    if(distance>Math.min(1.37,Math.max(.705,dt*6.6+.08))){
      stride=.49;rest=0;stepDelay=0;return
    }
    rest=0
    const region=harborFloor(x,z,gate,aboard)
    const speed=Math.min(4.3,distance/dt)
    // The second flight runs north. The two stone runs at Rain Pool rise
    // eastward, with the cadence of steps but no clang of a steel tread.
    const rainSteps=x>=65&&x<73&&(z>=-68&&z<=-64||z>=-56&&z<=-52)
    const gardenSteps=x>=132&&x<138&&z>=57&&z<=61
    const southStair=x>=128&&z<0
    const onStairs=(region==='stairs'||rainSteps||gardenSteps)&&(southStair?Math.abs(dz)>Math.abs(dx):Math.abs(dx)>Math.abs(dz))
    const run=smooth(2.22,3.88,speed)
    // Each iron tread is 35 cm. The runner takes two at a time.
    const levelStep=.511+.208*smooth(.28,2.1,speed)+run*.174
    const step=onStairs?(gardenSteps?.5:speed<1.56?.35:.7):levelStep*(foot?1.021:.979)
    stride+=distance/step
    if(stride<1||stepDelay>0)return
    // At low frame rates the feet may have crossed a seam since impact.
    const back=Math.min(1,(stride-1)*step/distance)
    stride%=1;foot=!foot;stepDelay=.151
    const offset=foot?.074:-.074
    const shoe=harborFloor(x-dx*back+offset*Math.cos(yaw),z-dz*back+offset*Math.sin(yaw),gate,aboard)
    const strength=.65+.251*smooth(.16,2.05,speed)+.218*run
    const rampSlope=shoe==='gangway'?1+.073*dz/distance:1
    const slope=onStairs?((southStair?dz>0:dx<0)?1.126:.916):rampSlope
    playObject(shoe,soles,foot,{weight:strength*slope,run})
  }
  let nearCue,farCue,nearWeight,farWeight,atWindow
  function endSwell(){
    if(!swell)return
    move(hull.node.gain,0)
    swell.stop(ctx.currentTime+.55);swell=null
  }
  function leave(){
    if(!pose)return
    pose=null;resetStride()
    // Return ownership of all common panners to the counter camera.
    previous.clear()
    for(const e of shared){
      e.lastPan=e.lastAmp=undefined
      move(e.low,18000);move(e.pan,0);move(e.amp,1)
    }
    move(edge.node.gain,0);move(drip.node.gain,0);move(washer.node.gain,0);move(wall.gain,0)
    move(cabinetLamp.node.gain,0);onRoof=false
    endSwell();cool();move(ceramic.node.gain,0)
    for(const q of landings31.values()){fade31(q);rest31(q)}
    previous.clear()
  }
  function update(view,allowSteps){
    const {x,z,yaw,room,gate,deckX,deckZ}=view, old=pose
    const minute=Number.isFinite(view.minute)?Math.floor(view.minute*4)/4:1200
    const sail=Number.isFinite(view.sail)?Math.floor(view.sail*1800)/1800:1
    const dt=Number.isFinite(view.dt)?view.dt:0
    const inRoom=room!=='street', aboard=Number.isFinite(deckX)&&Number.isFinite(deckZ)
    if(!old) for(const e of shared)move(e.amp,1)
    pace(view,old,aboard,dt,allowSteps)
    const rising=!!view.rising
    const {bearing31=0,rudder31=0,reel31=0,sluice31=0,launchX31,launchZ31}=view
    const quay32=!!view.quay32,shoreSeconds=quay32?Math.floor((view.shoreSeconds||0)*20)/20:0
    const reverse=view.speed3<0
    const speed3=Number.isFinite(view.speed3)?Math.min(1,Math.abs(view.speed3)/2.85):rising?1:0
    if(old && old.x===x && old.z===z && old.yaw===yaw && old.minute===minute && old.cityDay===view.cityDay && old.sail===sail &&
       old.deckX===deckX && old.deckZ===deckZ && old.rising===rising && old.speed3===speed3 &&
       old.bearing31===bearing31&&old.rudder31===rudder31&&old.reverse===reverse&&
       old.reel31===reel31&&old.sluice31===sluice31&&old.launchX31===launchX31&&old.launchZ31===launchZ31&&
       old.quay32===quay32 && old.shoreSeconds===shoreSeconds && old.room===room && old.gate===gate)return
    pose={cityDay:view.cityDay,x,z,yaw,minute,room,gate,quay32,shoreSeconds,deckX,deckZ,aboard,sail,rising,speed3,
      bearing31,rudder31,reverse,reel31,sluice31,launchX31,launchZ31}
    const c=Math.cos(yaw),s=Math.sin(yaw)
    // yaw 0 faces -Z. Right is always local +X, even walking backwards.
    const side=(u,v)=>((u-x)*c+(v-z)*s)/Math.max(.84,Math.hypot(u-x,v-z))
    const near=(u,v,d)=>1/(1+((x-u)**2+(z-v)**2)/(d*d))
    const day=smooth(291,420,minute)*smooth(1200,1050,minute)
    const evening=smooth(1030,1160,minute)*smooth(1440,1409,minute)
    const awake=.23+.77*Math.max(day,evening)
    const focus=inRoom?(room==='radio'?.25:room==='tides'?.57:.39):1
    const ceiling=inRoom?(room==='tides'?1610:room==='radio'?790:1050):15000
    const east=smooth(-11.9,-8.5,z)*smooth(4.86,7.07,x)*smooth(16.8,9.9,z)*smooth(32,23,x)
    const outside=east*smooth(8.11,15.64,x)
    const wash=smooth(-8.6,-13.9,z)*smooth(-5.8,-12.65,x)*smooth(-23,-17.3,z)
    const west=smooth(-18.2,-23.2,z)*smooth(-5.5,-10.45,x)
    const laundry=near(-14.62,-33.19,3.45)*west
    const court=near(-27.6,-28.5,4.21)*west
    const tea=near(-18.39,-26,3.45)*west
    const club=smooth(-4.95,-6.89,x)*smooth(-2.74,-4.19,z)*smooth(-11.4,-9.1,z)
    const deck=smooth(3.52,10.49,z)*smooth(10.55,8.39,Math.abs(x))
    const landing=west*smooth(-29.27,-35.09,z)
    const band=(a,b,v,edge)=>smooth(a-edge,a,v)*smooth(b+edge,b,v)
    const conservatory=band(114,126,x,2.8)*band(46,55,z,2.8)
    const gardens=band(104,144,x,5)*band(42,76,z,7)
    const pond=near(121,62,5.8)*gardens
    const eastCape=smooth(129,141,x)*gardens
    const island=band(56,79,x,4)*band(-73,-48,z,5)
    const pool=near(68,-60.4,6.6)*island
    const screen=near(115.25,-45.25,6.8)*band(108,123,x,4)*band(-58,-38,z,4)
    const inland=smooth(101,113,x)*smooth(9,3,z)
    const mill=smooth(105.24,107.69,x)*band(7,18,z,4)
    const tidal=smooth(20,27,x)*smooth(109.4,100.3,x)*(1-.64*island)
    const window3=smooth(24,30,x)*smooth(47,41,x)*smooth(6.8,2.1,Math.abs(z+7.44))
    const shed=near(61,-12,6.4)
    const mound=near(71,20,6.7)
    const passage31=near(64,52,6.9)
    const fairway=tidal*(1-.74*window3-.32*shed-.18*mound-.46*passage31)
    const seawall=smooth(97,103,x)*smooth(114,103,x)
    const hillcourt=smooth(123,130,x)*band(-36,-19,z,5)
    const hillside=near(129,-21,7.45)*hillcourt
    const cups=near(35.8,-7.44,3.6)*window3
    const kitchen=(minute>=300&&minute<1100?1:0)*inland*near(114.8,-3.35,2.73)
    // Different distances and rhythms keep the open crossing quiet.
    // None of these play just because a point is highlighted, and none
    // holds a timer outside the world update loop.
    function heard(name,X,Z,d,weight,pause,power=1,hz=4930){
      const a=smooth(d,1.9,Math.hypot(x-X,z-Z))*power
      if(a<.005&&!landings31.has(name))return
      const q=marker31(name)
      if(a<.005){fade31(q);return}
      move(q.node.gain,focus*weight*a,.064)
      path(q,.88*side(X,Z),Math.min(ceiling,570+hz*a))
      if(a>.18&&!inRoom&&ctx.currentTime>=q.next){
        playObject(name,q.node,Math.random()<.5)
        q.next=ctx.currentTime+pause*(.83+Math.random()*.55)
      }
    }
    // A low roof returns the rain to the pavement. The west kitchen
    // closes with the shutter. The corner blocks it from the bus platform.
    const block32=band(5.12,23.35,x,1.75)*band(-31.6,-17.8,z,1.83)
    const canopy32=block32*Math.max(band(6.4,9.5,x,.84)*band(-28.6,-22.75,z,.68),
      band(18.91,22.81,x,.91)*band(-23,-18.4,z,.85))
    const showers32=view.weather?.wet??Number(minute>=1310||minute<325)
    const breeze34=view.weather?.wind||0,mist34=view.weather?.mist||0
    const kitchen32=band(5.3,9.51,x,2.63)*band(-28,-21.86,z,2.75)
    const platform32=band(15.91,23.35,x,2.4)*band(-31.6,-17.8,z,2.4)
    const shelter34=Math.max(canopy32,near(83.6,-62,3.79),near(75.14,49.12,2.88),near(127,-53,3.03),near(110,19,3.2),near(121,77,3.16))
    const wet32=showers32*shelter34
    heard('sill32',8.77,-24.28,7,.48,12.6,minute>=1020&&minute<1440?kitchen32:0,3580)
    // The road stays behind the seated listener. Brakes can also be heard
    // from the actual roadside. There is no extra cue for standing up.
    const cycles32=quay32?shoreSeconds:minute*3
    const pass32=((cycles32+39.75)%54.1)
    const street32=quay32?.43:Math.max(platform32*.78,near(.38,-29.45,4.1)*.27)
    const traffic32=marker31('tyres32')
    const axle32=quay32?side(x+1.64*(pass32-2.27),z+8.21):side(17.6,-23.5+2.15*(pass32-2.27))
    path(traffic32,.73*axle32,Math.min(ceiling,quay32?1450:2280))
    move(traffic32.node.gain,focus*street32*(.56+.44*awake),.21)
    if(street32>.09&&!inRoom&&pass32<(quay32?.66:1.11)&&ctx.currentTime>traffic32.next){
      playObject('tyres32',traffic32.node)
      traffic32.next=ctx.currentTime+11
    }
    // World-relative K-07, with a deck-relative listener. Treat both
    // sides of a restored position identically. No step or start-up event.
    let pilotGain=0,pilotSide=0,pilotRate=1
    if(sail<1&&typeof k07Pose32==='function'&&typeof linerOffset==='function'){
      const p=k07Pose32(sail),delta=linerOffset(sail)
      const u=p.x-delta.x,v=p.z-delta.z
      pilotGain=near(u,v,14.1)*smooth(0,.26,p.speed)*(.36+.21*p.speed)
      pilotSide=side(u,v)
      pilotRate=.79+.27*p.speed
    }
    motor31('pilot32',.88*pilotSide,focus*pilotGain,Math.min(ceiling,592+3650*pilotGain),pilotRate)
    heard('net31',61,-12,15,.86,9)
    heard('chain31',71,20,16,.75,12)
    heard('lamp31',68.8,54.7,23,.67,24,.71+.29*(1-day),2250)
    heard('luff31',59.55,-70.28,11,.44,14)
    heard('drip31',73.65,-60.4,10.2,.48,12)
    heard('glass31',120.4,49.9,11,.53,11,.72+.28*day)
    if(old?.reel31&&!reel31)rest31(landings31.get('shuttle31'))
    if(old?.sluice31&&!sluice31)rest31(landings31.get('spring31'))
    motor31('shuttle31',.72*side(115.25,-45.25),
      focus*(reel31?.354:0)*screen,Math.min(ceiling,697+3120*screen),reel31<0?.917:1)
    // Reversing the wheel changes which end discharges. The fountain in
    // the other district shares the water texture, never the valve's state.
    motor31('spring31',.74*(pond>pool?side(118.6,61.2):side(sluice31<0?72.3:64.6,-60.4)),
      focus*Math.max(pool*(sluice31?.62:.131),.31*pond),
      Math.min(ceiling,510+5130*Math.max(pool,pond)),sluice31<0&&pool>pond?.867:1.039)
    path(ceramic,.76*side(35.8,-11.12),Math.min(ceiling,925+6620*cups))
    move(ceramic.node.gain,.56*focus*cups)
    if(cups>.154&&!inRoom&&ctx.currentTime>=bowlsAt){
      playObject('bowls3',ceramic.node)
      bowlsAt=ctx.currentTime+6.63+Math.random()*7.15
    }
    if(kitchen>.064){
      if(!stew)stew=loop(stove.node,object('boil3',false),1,.35)
      path(stove,.74*side(114.8,-3.35),Math.min(ceiling,730+4010*kitchen))
      move(stove.node.gain,.394*focus*kitchen)
    }else cool()
    const exposed=Math.max(smooth(-22.4,-29.62,z)*smooth(7.1,2,Math.abs(x)),landing)
    const late=1-awake
    const ramp=deck*smooth(23.98,15.7,z)
    // The liner moves beneath the player. The ice counter and quayside
    // take shape only at the end of the approach. Do not restart the sea
    // when the voyage ends, or when the player skips to the berth.
    const underway=deck*(1-smooth(.34,1,sail))
    if(underway>.001){
      if(!swell)swell=loop(hull.node,object('hull',false),1,.36)
      path(hull,.68*side(x*.86,16.35),1280+2670*underway)
      move(hull.node.gain,focus*underway*(.27+.16*near(x,16.4,3.5)))
    }else endSwell()
    const lane=east*smooth(4.69,2.16,z)*smooth(-5.53,-2.63,z)*smooth(9.97,7.61,x)
    const door=gate?east*smooth(3.11,.74,Math.abs(z-1.69))*smooth(5.1,8.9,x):0
    const tunnel=door*smooth(13.19,12.28,x)
    const bend=east*smooth(2.71,-4.51,z)*smooth(-11.9,-9.32,z)
    const leak=Math.max(bend,door)
    const light=Math.max(outside,tunnel*.61,bend*smooth(7.01,9.36,x)*.64)
    const hush=1-.34*smooth(2.13,.29,Math.hypot(x-7.48,z+5.16))
    const north=smooth(-11.02,-17.6,z)*smooth(-19.7,-2.8,x)*smooth(29,14,x)
    const river=.84*outside+.29*leak*(1-outside)
    const sea=Math.max(.024,.67*deck,.63*north*(1-west),.54*landing,
      .46*seawall,.81*fairway,.55*eastCape,.18*island,
      river*(1-.74*window3))*(1-.21*late)*(1-.37*mill)*hush
    const foam=Math.max(light*(1-window3),deck,north*(1-west),landing,.76*seawall,fairway,.8*eastCape)
    const cutoff=Math.min(ceiling,(296+521*leak+9190*foam)*(1-.81*mill))
    // On open water two moving strips of wash stay to port and starboard.
    // At either shore they melt into the local shoulders of the harbour.
    const bx=Math.cos(bearing31),bz=Math.sin(bearing31)
    const spread=aboard?smooth(21,30,x)*smooth(108,92,x):0
    const bank=smooth(22,28,x),offshore=smooth(21,32,x)
    const waterX=x<29?17.28:x>130?144:x>91?102:x>55&&island>.25?55:x
    const behind=deck*side(-4.4,14)+(1-deck)*(landing*side(-26,-40)+(1-landing)*side(-1.1,-32))
    const ahead=deck*side(4.4,13.4)+(1-deck)*(landing*side(-9,-40)+(1-landing)*side(10,-19.6))
    const sideA=side(waterX-.27,-5.38*(1-bank)+(z-6.07)*bank)
    const sideB=side(waterX+.28,4.85*(1-bank)+(z+5.81)*bank)
    const seaLeft=spread*side(x+3.1*bz,z-3.1*bx)+(1-spread)*sideA
    const seaRight=spread*side(x-3.1*bz,z+3.1*bx)+(1-spread)*sideB
    const facing=Math.max(east,offshore)
    path(waterPos,.81*(seaLeft*facing+behind*(1-facing)),cutoff)
    path(edge,.79*(seaRight*facing+ahead*(1-facing)),cutoff)
    move(water.gain,focus*.531*sea)
    move(edge.node.gain,focus*(.391+.151*foam)*sea)
    // Machinery follows proximity. The ice fan loses its high frequencies
    // beyond the corner even while the grille is still within earshot.
    const barrier=1-.91*Math.max(lane,bend,outside,tunnel*.65,underway)
    const ice=near(-3.96,4.3,3.58)*barrier
    const locker=near(13.44,-.86,2.33)*Math.max(outside,door*.46)
    const fridge=Math.max(ice,locker)
    const fridgeSide=(side(-3.96,4.3)*ice+side(13.44,-.86)*locker)/(ice+locker)
    path(cabinetPos,.76*fridgeSide,Math.min(ceiling,369+2890*Math.max(barrier,locker)))
    move(cabinet.gain,.047*focus*fridge)
    const extractor=near(3.46,4.38,3.83)*barrier
    const vent=near(-20.5,-14.65,2.99)
    path(fanPos,.74*(side(3.46,4.38)*extractor+side(-20.5,-14.65)*vent)/(extractor+vent),
         Math.min(ceiling,254+6550*barrier*barrier))
    move(fan.gain,focus*(extractor*.229*awake+vent*.081))
    // A moored launch is idling. Its engine remains aft of the listener
    // in local coordinates through both directions of travel.
    const launchX=aboard?x-deckX*bx+deckZ*bz:Number.isFinite(launchX31)?launchX31:27.4
    const launchZ=aboard?z-deckX*bz-deckZ*bx:Number.isFinite(launchZ31)?launchZ31:1.8
    const launchSide=side(launchX-1.36*bx,launchZ-1.36*bz)
    const fx32=view.ferryDX32??-90,fz32=view.ferryDZ32??-16
    const under32=quay32?smooth(42,16,Math.hypot(fx32,fz32)):0
    const cross=quay32?0:aboard?1:smooth(16,2,Math.hypot(x-launchX,z-launchZ))
    const washSide=side(launchX-3.2*bx+rudder31*bz,launchZ-3.2*bz-rudder31*bx)
    const pressure=speed3*(.73+.27*speed3)
    motor31('wake31',.71*(quay32?side(x+fx32-4,z+fz32):washSide),focus*(under32*.162+cross*pressure*(.43+.23*Math.min(1,Math.abs(rudder31)))),
      Math.min(ceiling,1080+3140*speed3),.764+speed3*.516+(reverse?.112:0))
    path(enginePos,.64*(quay32?side(x+fx32,z+fz32):cross*launchSide+(1-cross)*side(-5.2,20.4)),Math.min(441-136*mill+144*speed3,ceiling))
    move(engine.gain,focus*(.019*under32+.008*deck+.027*underway+cross*(.004+.019*speed3)+(aboard?0:.003*north)),.287)
    move(wind.gain,focus*(1+.93*breeze34-.27*mist34)*(1-.4*shelter34)*(.038+.007*(1-day)+.06*foam+.016*exposed+.027*hillcourt+.01*island)
      *(1-.66*club-.32*tunnel-.68*mill-.69*conservatory-.25*screen))
    // Low, steady air and the occasional drip under the awnings. There is
    // no synthesized "success" sound as a player's gaze crosses a workbench.
    const ventSide=canopy32>.15?side(x<14?8.9:21.3,x<14?-24.61:-19.6):conservatory>.01?side(119,45.6):island>.01?side(58,-70):mill>.1?side(109,15):inland>.1?side(114,-4):side(-12.08,-16.97)
    path(roofPos,.73*ventSide,Math.min(ceiling,5100))
    move(roof.gain,focus*(.156*wet32+.24*wash+.104*club+.038*west+.08*inland+.088*mill+.067*island+.083*conservatory+.04*gardens))
    move(rain.gain,focus*(.043*showers32+.009*wet32+.003+.023*wash+.003*(1-day)+.009*club+.008*inland+.012*mill+.019*conservatory+.011*island+.006*gardens))
    path(drip,.8*side(5.82,-.87),Math.min(ceiling,6160))
    move(drip.node.gain,focus*(.61*lane+.212*bend*(1-outside)))
    path(washer,.84*side(-14.62,-33.19),Math.min(ceiling,380+3200*laundry))
    // Separate wet tiled floor from the open roof. Through the slab the
    // motor is still there but the slap of cloth and the starter are lost.
    const top=z<-34.38&&x>-20.52&&x<-10.32
    const afterClose=minute>1250||minute<330
    const spinPower=afterClose?.66:1
    if(top)path(washer,.59*side(-14.62,-33.19),369)
    move(washer.node.gain,focus*laundry*(top?.24:spinPower*.73))
    const sign=near(-14.61,-29.6,1.89)*west
    const arc=(minute>=1095||minute<=348)&&!top
    path(cabinetLamp,.81*side(-14.61,-29.6),322+4624*sign)
    move(cabinetLamp.node.gain,focus*sign*(arc?.27:0))
    // The relay closes once as the tube warms, never on a player's approach.
    if(arc && old && old.minute<1095 && minute>=1095 && minute-old.minute<2 && sign>.12)
      playObject('lampCycle',cabinetLamp.node)
    onRoof=top
    move(wall.gain,.73*lane+.31*bend*(1-outside)+club*.49+tunnel*.42+west*.16+court*.44+laundry*.49+mill*.6+.34*conservatory+.21*island)
    move(send.gain,inRoom?(room==='radio'?.29:.51):.078+.38*lane+.39*club+.21*tunnel+court*.49+.36*mill+.29*conservatory+.17*island)
    // Wet wood can carry above the waves. Inside, preserve material and
    // pace while lowering the whole step, including the reflected tail.
    const wet=Math.max(deck,foam,smooth(.08,.66,sea))
    const city=.235+.082*mill+.26*laundry+.169*tunnel+.066*inland+.065*hillcourt+.18*wash+.076*gardens+.074*conservatory+.042*island
    const road=smooth(1.1,4.9,z)*smooth(5,2,Math.abs(x))
    const landingMix=Math.max(wet,.5*road*awake,.145*road)*(1-.79*mill)*(1-.23*eastCape)
    move(soles.gain,((1-landingMix)*city+landingMix*.81+.058*ramp)*hush,.09)
    // The ship bell has a fixed location. The camera may turn during decay.
    path(bell,.85*side(2.76,17.9),Math.min(ceiling,11400))
    move(bell.node.gain,.43+.83*near(2.76,17.9,3.63))
    // A milk round belongs to the shutter, not to the viewer's hands.
    const nearWindow=!inRoom && Math.hypot(x+16.2,z+14.64)<8.3
    atWindow=nearWindow && minute>=360 && minute<422 && minute%30<2
    if(nearWindow){
      const distance=near(-16.2,-15.13,4.6)
      path(milk,.78*side(-16.2,-15.13),1250+8700*distance)
      move(milk.node.gain,.12+.88*distance)
    }
    const street=near(1.44,3.45,5.2)*barrier
    const shop=near(-10.15,-6.25,3.1)*club
    nearWeight=focus*Math.max(quay32?.59:0,platform32*.61,awake*street,awake*.73*shop,(.49+.30*awake)*court,(.43+.33*awake)*tea,(.18+.52*awake)*hillside)*(1-.81*underway)
    farWeight=focus*sea*(1-.42*mill)*(1-.52*offshore)
    nearCue=quay32?'china':platform32>.23?'wheels':hillside>.14?'rebound':west>.27?(court>tea?'rebound':'china'):shop>street?'rope':'wheels'
    farCue=deck>.49?'rope':exposed>.53?'buoy':'ferry'
    const p=quay32?side(x+4.7,z+8.8):platform32>.23?side(17.3,-21.48):hillside>.14?side(134,-27):west>.27?(court>tea?side(-27.6,-28.5):side(-18.39,-26)):
      shop>street?side(-10.15,-6.25):side(1.44,3.45)
    path(nearPos,.77*p,Math.min(ceiling,quay32?1230:331+5260*barrier))
    path(farPos,.64*(facing*seaRight+(1-facing)*ahead),Math.min(cutoff,1800))
    move(close.gain,nearWeight*.246);move(distant.gain,farWeight*(farCue==='buoy'?.28:.168))
  }
  function drift(){
    if(!pose)return
    if(onRoof&&Math.random()<.49)playObject('buoy',distant)
    else if(nearWeight>.13 && Math.random()<.68*nearWeight+.05)playObject(nearCue,close)
    else if(farWeight>.18 && Math.random()<(farCue==='buoy'?.48:.31))playObject(farCue,distant)
  }
  function action(name){
    if(name==='reel31'||name==='sluice31'){
      const q=marker31(name==='reel31'?'shuttle31':'spring31')
      rest31(q)
      q.contact=gain(fx,1)
      q.clearAt=ctx.currentTime+1.72
      start31(q)
      return q.contact
    }
    if(atWindow && ['milkKnock3','milkPaper3','milkBell3','footfall','drawer','unfold'].includes(name))return milk.node
    return name==='bell' && pose?.room==='street' ? bell.node : fx
  }
  return {update,drift,leave,action,resetStride}
}
