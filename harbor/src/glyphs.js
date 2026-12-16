// Two ink passes, like the marks at the counter. All silhouettes in a 40-unit square.
const strokes={
 ledger:'M3 7Q11 4 19 9L20 35Q12 29 3 32L2 9M20 35L21 9Q27 4 36 5L37 30Q29 29 20 35M7 12L15 14M8 17L16 19M8 22L13 23M26 12L32 10M25 17L30 15M29 6L29 22L32 19L35 21',
 mute:'M3 15L11 14L21 6L22 34L11 25L4 26L3 15M10 16L11 25M27 15L36 24M36 14L27 25',
 sound:'M3 15L11 14L21 6L22 34L11 25L4 26L3 15M10 16L11 25M27 13Q33 19 27 26M32 9Q42 19 33 30',
 menu:'M4 9L35 8M7 20L36 19M3 30L33 29',
 home:'M8 20L8 34L17 33L17 24L24 24L24 33L33 33L32 19M2 21L20 5L38 20M8 14L8 7L13 7L13 11',
 notes:'M7 6L28 4L30 32L25 30L21 33L17 31L12 34L9 32ZM31 9L35 10L35 36L15 37M13 13L24 12M14 18L23 17M14 23L20 22',
 fold:'M4 13L20 26L36 12M6 21L20 33L34 20',
 printer:'M10 14L9 4L29 4L30 13M10 30L4 30L3 14L36 13L37 29L31 29M9 24L32 24M13 25L11 37L17 35L21 37L25 35L30 36L28 25M29 19L31 19M17 30L24 30',
 file:'M5 29L34 29L35 36L5 36ZM10 28L12 22L17 21L17 16Q9 4 19 4Q29 3 23 15L23 21L28 21L30 28',
 lock:'M6 15L34 14L34 35L7 36ZM13 15L12 10Q12 3 20 3Q28 3 28 11L28 14M20 22L20 28M19 23L21 23',
 arrow:'M3 21L36 19M24 8L37 19L24 31M33 18L23 12',
 eye:'M2 21Q19 -3 38 18Q22 42 2 21M20 13A7 7 0 1 1 19 13M19 18L21 21M19 20L22 18',
 return:'M4 15L25 14Q36 14 35 24Q35 33 21 33L14 33M14 4L3 15L16 24',
 full:'M4 15L4 5L15 4M25 4L36 5L36 15M36 25L36 35L25 35M15 36L4 36L4 25'
}
function brush(name,n=32){
 const p=strokes[name]
 return '<svg class="wood '+name+'" width="'+n+'" height="'+n+'" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+p+'"/><path d="'+p+'" transform="translate(.8 .55) skewX(-1)" stroke-width="1.6" opacity=".8"/></svg>'
}
function pointGlyph(main){
 return main?'<svg aria-hidden="true" width="40" height="45" viewBox="0 0 40 45"><path fill="#09282b" d="M0 18L18 0L39 18L18 43Z"/><path fill="#fdf3d3" d="M2 18L18 1L37 18L18 40Z"/><path fill="#e5471b" d="M6 18L18 5L33 18L18 34Z"/><path fill="#fff3cb" d="M11 17L18 21L27 15L19 27Z"/></svg>':'<svg aria-hidden="true" width="18" height="20" viewBox="0 0 18 20"><path fill="#07262aca" stroke="#fff1d6" stroke-width="1.7" d="M2 10L9 2L16 10L9 18Z"/></svg>'
}
function furnish(){
 for(const [sel,i] of [['#ledger','ledger'],['#menu','menu'],['[data-where=reset]','return']]){
  const b=$(sel);if(!b.ariaLabel)b.setAttribute('aria-label',b.title||b.textContent.trim()||(i==='return'?'Entrance':i))
  b.innerHTML=brush(i);b.removeAttribute('title')
 }
 $('#mark').innerHTML=chop()
}
