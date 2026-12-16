// The small duplicate kept at Market 04. Only summarise entries actually in this shift.
function wrap(){
 const a=Ledger.summary(s),final=s.night===3
 if(s.skipped)return '<header class="carbonTop"><div><small>'+nights[s.night].date+' / City desk</small><h2>Night '+s.night+'</h2></div>'+
  btn('online',s.online.at(-1).id,'traceInk')+'</header><article class="customer">'+report(a)+'</article>'+
  '<div class="slipActions">'+action(final?'closeStory':'handover',final?'Close the book':'Next shift')+btn('retry','Replay','quiet','back')+'</div>'
 const minStored=a.min==='stored'
 const line=s.night===1?'“Tomorrow, then. I’ll keep my half.”':
  !minStored?'“I’ll take these back. Leave my number.”':
  a.pending.length?'“Call before I haul it back.”':
  s.changed?'“The text came just in time. They’re closing the tea stall.”':
  s.cover?'“I can reopen. Last ferry’s gone.”':
  '“Same chip in the M. See you tomorrow.”'
 const id=s.night===1||!minStored||s.changed?'min':a.pending.length?'leung':s.cover?'mei':'yan'
 const slip='<header class="carbonTop"><div><small>'+nights[s.night].date+' / '+s.edition+'</small><h2>Night '+s.night+'</h2></div>'+
  '<button class="traceInk" data-act="receipt" aria-label="Open receipt M-017">'+marketStub22()+'</button></header>'
 const remedy=Ledger.canRepair(s)?benchButton('query','Check 12 for the next shift · 1 min',true):s.night===2&&s.repaired?'<p class="bookEntry">'+s.repairResult+'</p>':''
 const reply=s.night===1&&!minStored?'<p class="departed">Bus gone. M-017 issued, box outside. Call stall 07 tomorrow.</p>':s.night===2&&!minStored?'<p class="departed">The bus pulls away. Her box went with her.</p>'+remedy:'<div class="replyInk"><div><b>'+names[id]+'</b><p>'+line+'</p></div></div>'
 return slip+'<article class="customer">'+report(a)+'</article>'+reply+
  '<div class="slipActions">'+action(final?'closeStory':'handover',final?'Close the book':s.night===1&&minStored?'Hand over':'Tag door 04')+
   btn('retry','Replay','quiet','back')+'</div>'
}
