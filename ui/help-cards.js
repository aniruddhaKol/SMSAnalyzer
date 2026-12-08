// First-run help cards: shown once after SMS access is granted and the inbox has loaded. Closing at any point counts as skip.
const helpCardTitles=['Target budget','Custom categories','Exclude account','Overview period','Incomplete period','Financial SMS','Trends'];
let helpCardIndex=0;
function helpCardsOpen(){return !!document.querySelector('.help-cards-overlay');}
function renderHelpCard(){
 const box=document.querySelector('.help-cards-overlay');if(!box)return;
 const last=helpCardTitles.length-1;
 box.querySelector('.help-card-image').src='assets/help-cards/card-'+(helpCardIndex+1)+'.webp';
 box.querySelector('.help-card-image').alt=helpCardTitles[helpCardIndex];
 box.querySelector('.help-cards-count').textContent=(helpCardIndex+1)+' / '+helpCardTitles.length;
 box.querySelector('[data-help-card=prev]').disabled=helpCardIndex===0;
 box.querySelector('[data-help-card=next]').setAttribute('aria-label',helpCardIndex===last?'Finish':'Next card');
}
function showHelpCards(){
 if(helpCardsOpen())return;helpCardIndex=0;
 const box=document.createElement('div');box.className='help-cards-overlay';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','How SMSAnalyzer works');
 box.innerHTML='<div class="help-cards-panel"><button class="dialog-x bevel help-cards-close" data-help-card="close" aria-label="Close help cards"><img class="ic action-icon themed-action-art" src="assets/close-wood.png" alt="" aria-hidden="true"></button><img class="help-card-image" src="" alt=""><div class="help-cards-nav"><button class="bevel help-cards-step" data-help-card="prev" aria-label="Previous card"><img class="ic action-icon themed-action-art" src="assets/back-wood.png" alt="" aria-hidden="true"></button><span class="help-cards-count" aria-live="polite"></span><button class="bevel help-cards-step help-cards-next" data-help-card="next" aria-label="Next card"><img class="ic action-icon themed-action-art" src="assets/back-wood.png" alt="" aria-hidden="true"></button></div></div>';
 document.body.appendChild(box);renderHelpCard();
}
function closeHelpCards(){document.querySelector('.help-cards-overlay')?.remove();if(!prefs.helpCardsSeen){prefs.helpCardsSeen=true;save();}}
function maybeShowHelpCards(){if(prefs.helpCardsSeen||!native||screen==='welcome'||!Android.hasPermission())return;showHelpCards();}
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-help-card]');if(!button)return;
 const action=button.dataset.helpCard,last=helpCardTitles.length-1;
 if(action==='close')return closeHelpCards();
 if(action==='prev'&&helpCardIndex>0)helpCardIndex--;
 else if(action==='next'){if(helpCardIndex===last)return closeHelpCards();helpCardIndex++;}
 renderHelpCard();
});
const helpCardsBack=window.goBack;window.goBack=()=>{if(helpCardsOpen()){closeHelpCards();return true;}return helpCardsBack();};
