const graphics={
 cabinet:'M4 2h16v19H4zM4 10h16M7 5v2m0 6v3M7 21v1m10-1v1',
 train:'M4 16V5q0-3 8-3t8 3v11l-2 3H6zM4 11h16M5 5h14M12 5v6M8 15h.2m7.5 0h.2M8 19l-3 3m11-3 3 3',
 staff:'M8 8v2a4 4 0 0 0 8 0V8m-9 0V6a5 4 0 0 1 10 0v2M6 8h13M4 22v-3l5-3 3 3 3-3 5 3v3',
 arrow:'M3 12h17m-7-7 7 7-7 7',
 back:'M21 12H4m7-7-7 7 7 7',
 menu:'M3 5h18M3 12h18M3 19h18',
 more:'m9 5 7 7-7 7',
 down:'m5 9 7 7 7-7',
 close:'M5 5l14 14M19 5 5 19',
 book:'M12 6c-2-2-5-2-10-2v15c5 0 8 0 10 2 2-2 5-2 10-2V4c-5 0-8 0-10 2v15',
 mute:'M3 9h4l5-4v14l-5-4H3zM16 10l5 5m0-5-5 5',
 sound:'M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6m3-9q6 6 0 12',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
 wifi:'M2 7Q12 0 22 7M6 11q6-4 12 0M9 15q3-2 6 0M12 19v.5',
 pin:'M19 10q0 4-7 11-7-7-7-11a7 7 0 1 1 14 0m-4 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 receipt:'M5 3l3 2 4-2 4 2 3-2v18l-3-2-4 2-4-2-3 2zM9 9h6M9 13h6',
 intake:'M12 2v10m-4-4 4 4 4-4M5 7H3v13h18V7h-2M3 14h5l1 2h6l1-2h5',
 route:'M3 4h7v7H3zm11 0h7v7h-7zM3 15h7v6H3zm11 0h7v6h-7z',
 check:'M12 2l8 3v6q0 6-8 11-8-5-8-11V5zM8 11l3 3 5-5',
 tick:'m4 12 5 5L20 6',
 edit:'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4',
 copy:'M9 8h12v13H9zM15 5V3H3v12h3',
 share:'M12 15V3M7 8l5-5 5 5M4 12v9h16v-9',
 lock:'M5 10h14v11H5zm2 0V7a5 5 0 0 1 10 0v3m-5 5v2',
 swap:'M3 7h17m-5-5 5 5-5 5M21 17H4m5-5-5 5 5 5',
 info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5m0-9v.2'
}
function icon(name,size=18){
 return '<svg width="'+size+'" height="'+size+'" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="square" stroke-linejoin="round"><path d="'+graphics[name]+'"/></svg>'
}
function pixel(name){
 const shapes={
  logo:'<path fill="#ff9255" d="M4 1h16v2h2v3h2v5h-2v10h-1v2H3v-2H2V11H0V6h2V3h2z"/><path fill="#10191e" d="M4 11h16v10H4zM6 3h2v6H5V6h1zm5 0h2v6h-2zm5 0h2v3h1v3h-3z"/><path fill="#ffd49a" d="M0 9h5v2H0zm8 0h3v2H8zm5 0h3v2h-3zm6 0h5v2h-5zM5 1h14v1H5z"/><path fill="#ff9255" d="M6 13h5v8H6zm7 0h5v5h-5z"/>',
  moon:'<path fill="#ffd090" d="M8 2h5v2h-3v3H8v6h2v2h6v-2h3v-2h2v5h-2v3h-3v2H7v-2H4v-3H2V8h2V5h4zM18 1h2v2h2v2h-2v2h-2V5h-2V3h2z"/>',
  cabinet:'<path d="M3 1h18v22H3z" fill="currentColor"/><path fill="#122025" d="M5 4h14v6H5zm0 8h14v9H5z"/><path fill="currentColor" d="M7 6h2v3H7zm0 8h2v4H7z"/>',
  train:'<path fill="currentColor" fill-rule="evenodd" d="M5 1h14v2h2v14h-2v2h-1v2h2v2h-4v-2H8v2H4v-2h2v-2H5v-2H3V3h2zM5 5v6h6V5zm8 0v6h6V5zm-7 9v2h3v-2zm9 0v2h3v-2zM9 2v1h6V2z"/>',
  staff:'<path fill="currentColor" fill-rule="evenodd" d="M8 2h8v2h2v7h-2v2H8v-2H6V4h2zm1 3v5h6V5zM6 15h12v2h3v5h-3v-3H6v3H3v-5h3z"/>',
  signal:'<path fill="currentColor" d="M1 16h4v5H1zm6-4h4v9H7z"/><path opacity=".35" fill="currentColor" d="M13 7h4v14h-4zm6-5h4v19h-4z"/>',
  paper:'<path fill="currentColor" fill-rule="evenodd" d="M4 1h16v22h-3v-2h-3v2h-4v-2H7v2H4zM7 5v2h10V5zm0 5v2h10v-2zm0 5v2h6v-2z"/>'
 }
 return '<svg class="px pixel-'+name+'" viewBox="0 0 24 24" aria-hidden="true" shape-rendering="crispEdges">'+shapes[name]+'</svg>'
}
// A cut paper horizon, with the offset sun of a two-pass print.
function chop(){
 return '<svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true"><path d="M1 29a31 31 0 0 1 62 0H39L29 19l-9 10zM1 34h62l-6 10H7zM6 48q7 5 13 0t13 0 13 0 13 0l-3 7q-6-4-10 0-6 5-13 0-6-4-13 0l-7 0zM22 60q5-4 10 0t10 0q-10 7-20 0Z"/></svg>'
}
