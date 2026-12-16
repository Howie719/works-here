// The desk and the scene already give important actions their own voice.
// Capture the old control before rendering removes it. At the window bubble
// phase, play only the small cue that the game hasn't already supplied.
;(() => {
  const ear=window.HarborSound;
  if (!ear) return;
  const dialog=document.querySelector('#dialog');
  const audio=document.querySelector('#audio');
  const close=kind=>kind==='menu'?'tuck':
    ['ledger','versions','history','contents','guide','walking','credits'].includes(kind)?'coverClose':'paperClose';
  const pending=new WeakMap();
  const folded=()=>document.body.classList.contains('folded');
  function remember(e,voice){
    if(voice) pending.set(e,{voice,action:ear.action});
  }
  function finish(e){
    const cue=pending.get(e);
    pending.delete(e);
    if(!cue||cue.action!==ear.action) return;
    ear.play(dialog?.open&&dialog.dataset.kind==='badcopy'&&cue.voice==='reveal'?'reject':cue.voice);
  }
  function buttonCue(b){
    const {act='',where,sim}=b.dataset;
    // A street fitting or boat part owns the complete contact sound.
    // Neither a quiet failure nor an exit adds a generic page sound.
    if(b.closest('#whActivity,#salt,[data-salt]'))return;
    if(b.disabled||b.closest('[data-fieldplay]')||b.matches('[data-point]')||act==='sound') return;
    if(b.matches('summary')) return b.parentElement.open?'paperClose':'page';
    if(b.matches('input[type=text],input:not([type]),textarea')) return 'pencil';
    if(b.matches('input')) return;
    if(b.matches('.skip')) return 'page';
    if(b.matches('[data-activate],[data-walk-to]')) return 'page';
    if(sim) return 'choice';
    if(where==='reset') return 'undo';
    if(where==='full') return 'switch';
    if(where==='watch') return b.getAttribute('aria-expanded')==='true'?'tuck':'drawer';
    if(where==='orders'||where==='tuck') return folded()?'page':'paperClose';
    if(where==='map') return 'coverOpen';
    switch(act.split('-')[0]){
      case 'dismiss':return close(dialog?.dataset.kind);
      case 'menu':return 'drawer';
      case 'ledger':case 'contents':case 'versions':case 'guide':return 'coverOpen';
      case 'backedit':case 'revise':case 'home':case 'retry':case 'replay':return 'undo';
      case 'actual':case 'wait':case 'ask':case 'pass':case 'clip':return 'choice';
      case 'handover':case 'paste':return 'pencil';
      case 'download':case 'make':return 'stack';
      case 'acceptCopy':case 'resumeCopy':case 'openCode':case 'previewCopy':return 'reveal';
      case 'edit':case 'compose':case 'field':return 'lift';
      case 'update':return 'reveal';
      default:return 'page';
    }
  }
  window.addEventListener('click',e=>{
    if(!document.body.classList.contains('walking'))return;
    const b=e.target.closest?.('button,summary,.skip,input,textarea');
    if(b) return remember(e,buttonCue(b));
    if(e.target===dialog&&dialog.open){
      const r=dialog.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)
        remember(e,close(dialog.dataset.kind));
    }
  },true);
  // Native Escape and a mobile back gesture issue cancel on a modal. A
  // programmatic close on publication or storage must never add this sound.
  dialog?.addEventListener('cancel',()=>ear.play(close(dialog.dataset.kind)));
  window.addEventListener('keydown',e=>{
    if(!document.body.classList.contains('walking'))return;
    if(dialog?.open||e.altKey||e.ctrlKey||e.metaKey||e.repeat||
       e.target.closest?.('input,textarea,select,[contenteditable]')) return;
    const key=e.key.toLowerCase();
    if(key==='escape'&&document.querySelector('#places:not([hidden])')){
      // The map consumes Escape before the event reaches the window.
      ear.play('tuck');
      return;
    }
    if(key==='q') remember(e,folded()?'page':'paperClose');
    else if(['escape','home','r'].includes(key)) remember(e,'undo');
  },true);
  window.addEventListener('change',e=>{
    if(e.target.closest?.('[data-fieldplay]')) return;
    if(e.target.matches('input[type=checkbox]')) remember(e,'switch');
    else if(e.target.matches('select,input[type=radio]')) remember(e,'choice');
  },true);
  for(const kind of ['click','keydown','change']) window.addEventListener(kind,finish);
  window.addEventListener('input',e=>{
    if(e.target.id==='volume') ear.play('volume');
  });
  // Enabling audio is asynchronous. A failed enable never plays a success cue.
  if(audio) new MutationObserver(records=>{
    if(audio.getAttribute('aria-pressed')==='true'&&records.some(r=>r.oldValue==='false'))
      ear.play('switch');
  }).observe(audio,{attributes:true,attributeFilter:['aria-pressed'],attributeOldValue:true});
})();
