// One set of hand-cut marks at every reach distance. Text is on the button,
// not encoded in the picture. The broken stroke always sits on the right.
function reach22(kind='touch'){
 const paths={
  touch:'M9 18 6 15Q3 13 5 11Q6.5 10 10 13L9 5Q9 2 11 2Q13 2 13 5L14 12L14 8Q15 6 17 8L18 12L18 9Q19 7 21 9L22 13L22 11Q24 10 25 12L25 17Q25 21 22 25L12 26L9 18Z',
  turn:'M25 10Q21 2 13 3C0 4 0 23 12 25Q20 26 24 19M24 4L25 11L18 10M12 14a2 2 0 1 1 4 0a2 2 0 1 1-4 0M15 13L19 7',
  read:'M2 5Q9 3 14 7Q18 4 25 4L26 21Q19 20 14 24Q10 20 3 22ZM14 7V24M6 10L10 11M6 14L10 15',
  talk:'M14 3C6 3 1.8 6.7 1.8 12Q1.8 17 7.8 20L5.3 25.4L14.6 21C22 21 26 17.3 26 12Q26 3 14 3Z',
  slide:'M9 14H2L6 10M2 14L6 18M19 14H26L22 10M26 14L22 18M11 6L17 5L17 22L11 23ZM14 10V18',
  wind3:'M22 15a9 9 0 1 1-6-10M15 10a5 5 0 1 0 3 4M14 15L24 5M17 5H24V12',
  thread3:'M12 14C11 7 3 5 3 11C3 15 8 15 12 14C14 6 21 5 21 10C22 16 16 15 12 14V25M17 11Q16 4 22 3Q26 3 26 9L24 21',
  peg3:'M5 4L10 25L15 17L20 25L23 4L16 10L13 5ZM12 14a2 2 0 1 1 4 0a2 2 0 1 1-4 0',
  loop3:'M5 21C0 17 3 9 9 8C14 7 18 9 21 7L20 12C12 17 6 7 6 18Q6 21 14 21M20 17L15 21L20 25M16 4L21 7',
  tin31:'M3 9Q3 7 6 7H22Q25 7 25 9L24 22H4ZM3 12H25M9 7V4H19V7M8 7V22M14 12V16H17V12M6 18H22',
  fold3:'M3 5L23 4L25 14L16 24L4 25ZM15 24L14 14L24 13M9 15L12 13L9 10M11 13L8 13Q2 13 3 5',
  paste3:'M2 24L4 12L24 11L26 23ZM7 12L10 4L17 3L20 11M4 19L24 18M8 20V23M13 20V23M19 19V23',
  mirror3:'M14 2V26M3 22L10 6V22ZM25 22L18 6V22Z',
  take:'M3 17L6 23L22 22L25 16M14 17L14 3M8 11L14 17L20 11',
  lift:'M3 19L5 24H23L25 18M14 18V3M7 10L14 3L21 10',
  gate:'M3 24L4 4L19 3L19 24ZM10 14H26M22 9L26 14L22 19',
  look:'M2 14Q13 -2 26 14Q14 30 2 14ZM10 14A4 4 0 1 1 18 14A4 4 0 1 1 10 14',
  map:'M2 6L10 3L18 7L26 4L25 22L18 25L10 21L3 24ZM10 4L10 21M18 7L18 24',
  bag:'M10 9L10 6Q11 1 14 2Q18 2 18 8M5 8L23 8L25 23Q15 27 3 23ZM5 9L14 16L23 9M13 17H15'
 }
 const dots=kind==='talk'?'<g fill="currentColor" stroke="none"><circle cx="8" cy="12" r="1.65"/><circle cx="14" cy="12" r="1.65"/><circle cx="20" cy="12" r="1.65"/></g>':''
 return '<svg class="reach22" viewBox="-2 -2 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+(paths[kind]||paths.touch)+'"/>'+dots+'</svg>'
}
function guide22(state){
 document.body.classList.toggle('assist22',state)
 document.body.classList.toggle('guidePins',state)
 for(const input of document.querySelectorAll('#help22,#showPins'))input.checked=state
 safeStorage.put('wh-pins',state?'yes':'no')
}
document.addEventListener('keydown',e=>{
 if(e.key.toLowerCase()!=='h'||e.ctrlKey||e.metaKey||e.altKey||e.repeat||e.target.closest('input,textarea,[contenteditable=true]'))return
 guide22(!document.body.classList.contains('assist22'))
})
document.addEventListener('change',e=>{if(e.target.matches('#help22,#showPins'))guide22(e.target.checked)})
