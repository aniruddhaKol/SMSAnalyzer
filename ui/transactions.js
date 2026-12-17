// Aniruddha DuttaChowdhury · ADChowdhury
// Sender identity is a source; body text supplies merchant/recipient evidence.
function accountToken(text){const hit=text.match(/\b(?:a\/?c|ac|account)(?:\s*(?:no\.?|number))?\s*[:#.-]?\s*([xX*0-9]{4,})/i);const digits=hit?hit[1].replace(/\D/g,''):'';return digits.length>=4?digits.slice(-4):null;}
function referenceToken(text){const hit=text.match(/\b(?:UPI\s*(?:Ref(?:erence)?|ID)|UTR|(?:Txn|Transaction)\s*(?:Ref|ID)|Ref(?:erence)?(?:\s*no\.?)?)\s*[:#.-]?\s*([A-Z0-9]{6,})/i);return hit?hit[1].toUpperCase():null;}
// Payee names repeat across SMS and rules; reuse results until the merchant catalogue changes.
const payeeIdentityCache=new Map();
function payeeIdentity(text){let found=payeeIdentityCache.get(text);if(!found){found=payeeIdentityUncached(text);if(payeeIdentityCache.size>50000)payeeIdentityCache.clear();payeeIdentityCache.set(text,found);}return {...found};}
function payeeIdentityUncached(text){const key=text.toUpperCase().replace(/[^A-Z0-9]/g,'');const known=[[/^(?:AMAZON(?:INDI|INDIA|IN|PAY|PAYINDIA|RETAIL|SELLERSERVICES)?(?:PVTLTD|PRIVATELIMITED)?|AMZN(?:PAY)?)$/,'Amazon'],[/^SWIGGY(?:LIQU|LIQUOR|INSTAMART)?$/,'Swiggy'],[/^ZOMATO(?:LIMITED|LTD)?$/,'Zomato'],[/^BLINKIT/,'Blinkit'],[/^MEESHO(?:TECH|TECHNOLOGIES)?$/,'Meesho'],[/^AIRINDIA(?:L|LIMITED|LTD)?$/,'Air India'],[/^PVRINOX(?:LI|LIMITED|LTD)?$/,'PVR INOX'],[/^FLIPKART(?:INTERNET|PAYMENTS)?$/,'Flipkart'],[/^(?:AIRTEL|BHARTIAIRT?|BHARTIAIRTEL|AIRTELPREPAID|AIRTELRECHARGE)$/,'Airtel']];const alias=known.find(([pattern])=>pattern.test(key)),label=alias?alias[1]:catalogueMerchant(text)?.name||text.trim();const business=/shop|store|mart|enterprise|trader|limited|ltd|pvt/i.test(label);const person=!business&&(/^(?:md|mohd|mohammed|muhammad)\b/i.test(label)||/^mr\b|^mrs\b|^ms\b/i.test(label)||/\b(?:bera|biswa|biswas|majumd|majumdar|sarkar|bairagi|dutta|chowdhury|das)\b/i.test(label));const kind=/air india|airline|airways|indigo/i.test(label)?'airline':/zomato|swiggy|cafe|restaurant|dhaba|kitchen|biryani|vegit|eatery/i.test(label)?'eatery':person?'person':'shop';return {key:alias?alias[1].toUpperCase():key,label,kind};}
// "Sent Rs.30 to  on 16-12-26" has no name; the date must never become a payee or a rule name.
function dateLikeText(text) {
    return /^(?:on|dt|dated)\b|\b\d{1,2}[-/.]\d{1,2}[-/.]\d{2,4}\b/i.test(text);
}
function validPayee(text){return text&&text.length<=80&&/[a-z]/i.test(text)&&!dateLikeText(text)&&!/(?:\[account\]|\[recipient\]|\[sender\]|^loan\b|^your\b|^a\/?c\b|^account\b|balance|limit|not you|sms block|^\d|^rs\.?|^inr\b|^http|\{payeeName\})/i.test(text);}
function mandateToken(body){if(!/\b(?:autopay|auto[- ]?debit|mandate)\b/i.test(body))return null;const hit=body.match(/\b(?:Refer\s+UM|UM|Mandate|Ref(?:erence)?)\s*(?:no\.?|number|id)?\s*[:#.-]?\s*([a-z0-9]{8,64})\b/i);return hit?hit[1].toUpperCase():null;}
function extractPayee(body){
 const mandatePayee=/\b(?:autopay|auto[- ]?debit|mandate)\b/i.test(body)&&body.match(/\b(?:autopay|auto[- ]?debit|mandate)\b[\s\S]{0,100}?\b(?:towards|for)\s+([^\r\n]+?)(?=\s+(?:is scheduled|scheduled|on|ref|refer|regards)\b|[.;]|$)/i);
 if(mandatePayee&&validPayee(mandatePayee[1].trim()))return payeeIdentity(mandatePayee[1].trim());
 const lines=body.split(/\r?\n/).map(s=>s.trim()).filter(Boolean),limit=lines.findIndex(line=>/^(?:avl|available)\.?\s*(?:limit|balance)/i.test(line));
 if(/\bcard\b/i.test(body)&&limit>0&&validPayee(lines[limit-1]))return payeeIdentity(lines[limit-1]);
 const hit=body.match(/\b(?:spent|paid|payment|purchase|card|used)\b[\s\S]{0,160}?\bat\s+([^\n;]+?)(?=\s+(?:on|using|via|with|ref|avl|available)\b|\.|$)/i);
 if(hit&&validPayee(hit[1].trim()))return payeeIdentity(hit[1]);
 const upiTarget=body.match(/\bto\s+(?:UPI(?:\s+ID)?\s*[:.-]?\s*)?([a-z0-9][a-z0-9._-]*@[a-z][a-z0-9.-]*)/i);if(upiTarget)return payeeIdentity(upiTarget[1].replace(/[.;,]+$/,''));
 const recipient=body.replace(/\b(Mr|Mrs|Ms)\./gi,'$1').match(/\b(?:transferred to|transfer to|trf to|sent\b[^\n]{0,120}?\bto)\s+([^\n]+?)(?=\s+(?:on|dt|via|ref(?:no|erence)?|a\/?c|ac|avl|available)\b|\.|$)/i);
 return recipient&&validPayee(recipient[1].trim())?payeeIdentity(recipient[1]):null;
}
// UPI and bank transfers to a plain 2-4 word name ("RAVI CHAURASIA") count as People; business words keep it a merchant.
function personLikeName(label) {
    const name = String(label || '').replace(/^(?:mr|mrs|ms|md|mohd|dr|shri|smt)\.?\s+/i, '').trim();
    if (!/^[a-z]+(?:\s+[a-z]+){1,3}$/i.test(name)) {
        return false;
    }
    if (/\b(?:shop|store|stores|mart|enterprises?|traders?|trading|limited|ltd|pvt|private|services?|servi|cent(?:re|er)|fuels?|petroleum|medical|medicos?|pharma\w*|hospital|clinic|bank|travels?|tours?|agency|agencies|industries|foods?|hotel|restaurant|bazaa?r|electricals?|electronics|motors|automobiles|garments|jewell?ers|sweets|hardware|stationery|company|co|corporation|solutions|technologies|infotech|associates|and|the|rolls|kathi|bhandar|bhander|sanchar|saloon|salon|insuranc\w*|pg|golgappe?|globals?|motors?|dasakarma)\b/i.test(name)) {
        return false;
    }
    return !catalogueMerchant(name);
}
function cardPaymentReceipt(body){return /\bcredit\s+card\b/i.test(body)&&/\bpayment\b[\s\S]{0,100}\breceived\b[\s\S]{0,50}\b(?:towards|for|on)\b/i.test(body)&&!/\b(?:refund|reversal|cashback|failed|declined)\b/i.test(body);}
function describePayment(m){
 m.debit=m.amount;
 m.source=merchantIdentity(m.sender);
 m.sourceKind=/\bcard\b/i.test(m.body)||m.source.label==='Scapia'?'card':'account';
 m.sourceCard=/\bscapia\b/i.test(m.body)&&m.source.label!=='Scapia'?'Scapia':null;
 const instructionSource=m.body.match(/\bfrom\s+([xX*0-9]{4,})\s+to\s+bene/i);m.sourceAccount=(instructionSource?instructionSource[1].replace(/\D/g,'').slice(-4):null)||accountToken(m.body)||accountToken(m.body.replace(/\bcard\s*(?:no\.?|number)?\s*/ig,'account '));
 m.reference=referenceToken(m.body);
 if(beneficiaryConfirmation(m.body)){m.credit=0;m.amount=0;m.debit=0;m.confirmationAmount=transactionAmount(m.body);m.sourceAccount=null;}
 m.payee=extractPayee(m.body);
 if (m.spendGroup === 5 && m.payee && (m.payee.kind === 'person' || (!/\bcard\b/i.test(m.body) && personLikeName(m.payee.label)))) {
     m.spendGroup = 10;
 }
 m.isEmiRepayment=m.debit>0&&m.loan&&/\b(?:emi|repayment|repaid|instalment|installment)\b|standing instruction[\s\S]*\bloan\b/i.test(m.body);
 m.isBankTransfer=m.debit>0&&!m.loan&&/\b(?:transferred|transfer|sent\s+(?:rs\.?|inr|₹)|neft|imps|rtgs|trf to)\b/i.test(m.body);
 const target=m.body.match(/\b(?:transferred to|transfer to|to\s+(?:(?:your|bene(?:ficiary)?)\s+)?(?:a\/?c|account))\b[\s\S]{0,120}/i);
 m.destinationAccount=destinationToken(m.body)||(target?accountToken(target[0]):null);
 const explicitOwn=m.isBankTransfer&&/\b(?:self[- ]?transfer|own account|between (?:my|your|own) accounts)\b/i.test(m.body);
 const cardSettlement=m.debit>0&&!m.loan&&/\bcredit card\b[\s\S]{0,50}\b(?:payment|bill|repayment)\b|\bpayment\b[\s\S]{0,50}\bcredit card\b/i.test(m.body);
 m.transferKind=explicitOwn?'own':cardSettlement?'card-settlement':m.isBankTransfer?'unmatched':null;
 if(cardPaymentReceipt(m.body)&&!m.isOtp){m.cardSettlementAmount=transactionAmount(m.body);m.credit=0;m.amount=0;m.debit=0;m.incomeType=null;m.transferKind='card-settlement';m.group=14;}
 if(m.transferKind==='own'||m.transferKind==='card-settlement'){m.amount=0;m.group=14;}
 return m;
}
function reconcileTransactions(records){
 records.forEach(m=>{m.detectedCredit=m.credit;m.detectedDebit=m.debit;});
 consolidateAlerts(records);
 reconcileCardPayments(records);
 return records;
}
function consolidateAlerts(records){
 const duplicate=(m,reason)=>{m.duplicate=true;m.duplicateReason=reason;m.amount=0;m.credit=0;};
 const exact=new Map(),refs=new Map();
 for(const m of [...records].sort((a,b)=>a.date-b.date)){
  if(!m.debit&&!m.credit)continue;
  const side=m.debit>0?'debit':'credit',value=m.debit||m.credit,body=m.body.toLowerCase().replace(/\s+/g,' ').trim(),key=m.source.key+'|'+side+'|'+body;
  const same=exact.get(key);if(same&&Math.abs(same.date-m.date)<=2*86400000){duplicate(m,'Repeated identical alert');continue;}exact.set(key,m);
  if(m.reference){const refKey=m.source.key+'|'+side+'|'+value+'|'+m.reference,prior=refs.get(refKey);if(prior&&Math.abs(prior.date-m.date)<=2*86400000){duplicate(m,'Repeated transaction reference');continue;}refs.set(refKey,m);}
 }
 const loanReceipts=records.filter(m=>!m.duplicate&&m.isEmiRepayment&&/standing instruction[\s\S]*successfully executed/i.test(m.body));
 for(const receipt of loanReceipts){const candidates=records.filter(m=>m!==receipt&&!m.duplicate&&!m.isEmiRepayment&&m.isBankTransfer&&m.source.key===receipt.source.key&&m.sourceAccount&&m.sourceAccount===receipt.sourceAccount&&Math.abs(m.debit-receipt.debit)<0.005&&Math.abs(m.date-receipt.date)<=30*60000);if(candidates.length===1)duplicate(candidates[0],'Debit also confirmed by loan standing instruction');}
 for(const receipt of records.filter(m=>!m.duplicate&&m.debit>0&&/recharge[\s\S]*(?:successful|completed)/i.test(m.body))){const provider=payeeIdentity(receipt.source.label),candidates=records.filter(m=>m!==receipt&&!m.duplicate&&m.sourceKind==='card'&&m.payee?.key===provider.key&&Math.abs(m.debit-receipt.debit)<0.005&&Math.abs(m.date-receipt.date)<=30*60000);if(candidates.length===1)duplicate(receipt,'Recharge also reported by source card');}
}
function budgetSpend(data){return totalSpend(data);}
function monthlyBudgetRecords(now=new Date()){const start=new Date(now.getFullYear(),now.getMonth(),1).getTime();return messages.filter(m=>m.date>=start&&m.date<=now.getTime());}


// A co-branded card app also sells travel: require a unique matching issuer receipt.
function reconcileCardPayments(records){
 const receipts=records.filter(m=>m.cardSettlementAmount>0&&!m.duplicate),debits=records.filter(m=>m.debit>0&&!m.duplicate&&!m.isOtp);
 const route=(debit,receipt)=>{const key=String(debit.payee?.label||'').replace(/[^a-z]/gi,'').toLowerCase();return key==='scapia'?['AXIS BANK','FEDERAL BANK'].includes(receipt.source.key):key&&merchantIdentity(debit.payee.label).key===receipt.source.key;};
 const same=(debit,receipt)=>Math.abs(debit.debit-receipt.cardSettlementAmount)<.005&&Math.abs(debit.date-receipt.date)<=2*86400000&&route(debit,receipt);
 for(const debit of debits){const matches=receipts.filter(r=>same(debit,r));if(matches.length!==1||debits.filter(d=>same(d,matches[0])).length!==1)continue;debit.amount=0;debit.transferKind='card-settlement';debit.group=14;debit.settlementMatch='Matching issuer card-payment receipt';}
}
