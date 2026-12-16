function windMark34(kind,night=false){
 const glyph={
  rain:'M6 17C0 16 2 8 8 9C10 1 22 3 22 10C29 8 30 17 24 17H6M10 20L8 24M17 20L14 26M23 20L21 24',
  wind:'M3 10H17C23 9 20 2 16 5M1 15H24C30 15 29 8 25 9M6 20H17C22 21 19 27 15 25',
  mist:'M6 8L23 8M2 13H14M18 13H27M5 18H20M24 18H28M11 23H25',
  clear:night?'M23 20A11 11 0 0 1 11 4C-1 8 3 25 14 25Q19 25 23 20M22 3V10M19 6H25':'M21 15A6 6 0 1 1 9 15A6 6 0 1 1 21 15M15 2V5M15 25V28M2 15H5M25 15H28M6 6L8 8M22 22L24 24M24 6L22 8M8 22L6 24'
 }
 return '<svg aria-hidden="true" viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="'+glyph[kind]+'"/></svg>'
}
function skyName34(kind){return {wind:'Windy',rain:'Rain',clear:'Clear',mist:'Mist'}[kind]}
function almanac34(d,button){
 const m=Math.floor(d.minute),times=[360,495,570,750,900,1050,1140,1335,30]
 return times.sort((x,y)=>calendar21.until(d,x)-calendar21.until(d,y)).map(t=>{
  const day=d.cityDay+Number(t<=m),sky=weather34({cityDay:day,minute:t})
  return button(({360:'dawn',1140:'evening',30:'late'})[t]||'wait34-'+t,
   '<small>Day '+day+'</small><b>'+calendar21.text(t)+'</b>'+windMark34(sky,t<340||t>=1140)+'<span>'+skyName34(sky)+'</span>')
 }).join('')
}
function passageStub34(d,button,ship){
 const kind=weather34(d)
 const coast='<svg class="ferry34" aria-hidden="true" viewBox="0 0 232 94"><circle cx="170" cy="35" r="26" fill="#bb5335"/><g fill="#689b92"><path d="M0 65V42L18 39V36H30V26L42 23V42H55L57 36H62V55H87L99 62H133L144 51L155 52V42L163 40V49L182 50V29L194 27V41H200V34H220V40H232V66Z"/></g><g fill="#1b4751"><path d="M0 64H49L53 60H63V54H74V40H89V31H93V40H101L103 19H111L113 40H129V44H139V52L156 51L145 67L46 69L39 56L55 57L59 63H0Z"/><path d="M7 59H26V32H23V29H49L53 32H29V59H35V68H1ZM173 64H215V20H211V17H232V20H220V65H232V68H173Z"/><path d="M16 72H207L184 75H132L95 78L61 76H3ZM5 83L106 82L73 85ZM158 80L231 77V79ZM108 88L189 86L123 90Z"/></g><path stroke="#fee8b8" stroke-width="5" stroke-dasharray="8 5" d="M75 49H133"/><path stroke="#d37946" stroke-width="3" d="M103 24H111M59 61H146"/></svg>'
 const chart='<svg aria-hidden="true" viewBox="0 0 121 74"><path fill="#92c0b2" d="M0 0H121V74H0Z"/><g stroke="#20616a" fill="#fbdfaa" stroke-width="1.4"><path d="M-4-2H55L46 10L48 14L31 18L28 33L38 37L24 48L16 45L9 53L-5 51ZM122 36L105 30L99 37L103 44L91 49L82 67L57 78H124Z"/></g><path stroke="#aa4a28" stroke-width="2" stroke-dasharray="4 3" fill="none" d="M14 64Q77 55 65 8"/><path d="M39 0V74L80 74V0Z" fill="#2b4e5326"/><path d="M20 18L16 2M27 12L5 12M18 18L7 25M28 12L37 5" stroke="#ae8a65" fill="none"/></svg>'
 return '<aside class="sleeve34"><div class="ticket34"><strong class="'+(Almanac33.here(d).length>9?'long34':'')+'">'+Almanac33.here(d)+'</strong>'+coast+'<div><b>Day '+d.cityDay+' &nbsp; '+calendar21.text(d.minute)+'</b>'+windMark34(kind,d.minute<340||d.minute>=1140)+'<span>'+skyName34(kind)+'</span></div></div><div class="folds34">'+
  button('map',chart+'<span>'+(ship?'Deck plan':'Map')+'</span>')+
  button('home-photo',flatPhoto32()+'<span>Photo</span>','aria-label="Landlord’s photo"')+'</div></aside>'
}
function wallet34(d,button,ship,settings){
 function row(k,v,key=''){return button(k,'<span>'+v+'</span>'+(key?'<kbd>'+key+'</kbd>':''))}
 const option=(id,checked,text)=>'<label>'+text+'<input id="'+id+'" type="checkbox" '+(checked?'checked':'')+'></label>'
 const slider=(name,attr,val)=>'<label>'+name+'<input aria-label="'+name+'" type="range" max="100" value="'+Math.round(val*100)+'" '+attr+'></label>'
 const controls=slider('Volume','id="volume"',level)+slider('Water & streets','data-mixer="ambient"',d.ambient)+slider('Hands & footsteps','data-mixer="effects"',d.effects)+
  row('sound',muted?'Sound on':'Mute')+option('help22',document.body.classList.contains('assist22'),'High contrast marks')+option('reduce',reduce,'Reduce motion')+
  (document.fullscreenEnabled?row('fullscreen',document.fullscreenElement?'Window':'Full screen'):'')+
  (safeStorage.get('works-here:harbor:1')&&!s.commands.length?row('legacy','Bring old ledger ashore'):'')+row('bag','‹ Pocket')
 const choices=row('pause34','Pause','P')+(ship?row('arrival','Crossing'):row('rest','Sit until…'))+row('journal','On loan')+
  (ship?'':row('duty','Ledger')+row('home-shade',d.journey.umbrella?'Fold umbrella':'Open umbrella')+(d.view.z>=17.28&&Math.abs(d.view.x)<10&&!d.boat.moving?row('resail','Replay crossing'):''))
 return passageStub34(d,button,ship)+'<div class="leaf34">'+(settings?controls:choices+row('settings34','Settings')+(finished34()?row('credits','Credits'):'')+row('reset34','Start over'))+'</div>'
}
