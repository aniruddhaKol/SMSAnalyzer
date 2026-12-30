// Aniruddha DuttaChowdhury · ADChowdhury
// Explicit local corrections; original inbox records are never modified.
let trainingQuery='',trainingDirection='all';
function smsSearchMatch(m,query){const text=[m.sender,m.body,m.payee?.label,m.source?.label,m.debit,m.credit].join(' ').toLowerCase();return String(query||'').trim().toLowerCase().split(/\s+/).filter(Boolean).every(word=>text.includes(word));}
function trainingTreatmentName(value){return ({salary:'Salary',own:'Self-transfer',payment:'Payment',income:'Income / credit',refund:'Refund / reversal',ignore:'Not a transaction',unresolved:'Keep automatic payment treatment'})[value]||'Keep automatic payment treatment';}
function trainingTreatmentOptions(value='unresolved',incoming=true,outgoing=true){const items=[['unresolved','Keep automatic treatment'],...(outgoing?[['payment','Payment to someone']]:[]),...(incoming?[['salary','Salary'],['income','Income / credit'],['refund','Refund / reversal']]:[]),['own','Self transfer'],['ignore','Not a transaction']];if(!items.some(([key])=>key===value))items.push([value,trainingTreatmentName(value)]);return items.map(([key,label])=>'<option value="'+key+'" '+(value===key?'selected':'')+'>'+label+'</option>').join('');}
function trainingSearchPage(){const rows=trainingBase().filter(m=>searchRuleMatches({query:trainingQuery,direction:trainingDirection},m)).sort((a,b)=>b.date-a.date);return '<section class="card"><h2>Find & teach SMS</h2><p class="muted">Search the loaded inbox by sender, name, UPI ID, keyword or amount. Review suggested categories, then teach this SMS or matching messages.</p><label for="training-query">Search SMS</label><div class="training-filter"><input id="training-query" type="search" placeholder="Name, salary, order, amount…" value="'+esc(trainingQuery)+'">'+trainingButton('searchSms','Search','',true)+'</div><label for="training-direction">Message type</label><select id="training-direction">'+[['all','All SMS'],['incoming','Incoming amounts'],['outgoing','Outgoing amounts'],['other','Other SMS']].map(([value,label])=>'<option value="'+value+'" '+(value===trainingDirection?'selected':'')+'>'+label+'</option>').join('')+'</select><div class="dialog-actions">'+trainingButton('reloadSms',loading?'Loading…':'Reload SMS',loading?'disabled':'')+trainingButton('teachMatches','Teach matches','',true)+'</div><small>'+rows.length+' matching SMS · all loaded history</small></section>'+rows.slice(0,trainingLimit).map(m=>'<section class="card">'+trainingSnippet(m)+'<small class="training-suggestion">Suggested: '+esc(m.incomeType==='salary'?'Salary':m.isEcommerce?'Orders':groupNames[m.group]||'Other')+(m.duplicate?' · duplicate excluded':'')+'</small><div class="dialog-actions">'+trainingButton('teachSimilar','Teach similar','data-key="'+recordKey(m)+'"')+trainingButton('reviewRecord','Categorise','data-key="'+recordKey(m)+'"',true)+'</div></section>').join('')+(rows.length>trainingLimit?trainingButton('moreReview','Load 20 more'):'')+(!rows.length?emptyListImage():'');}
function trainingSearchDialog(rule=null,m=null){trainingEditId=rule?.id||null;const direction=rule?.direction||(m?(m.credit>0?'incoming':m.debit>0?'outgoing':'other'):trainingDirection),suggested=m?(m.incomeType==='salary'?'salary':m.isEcommerce?(m.body.match(/amazon|amzn|blinkit|flipkart|meesho|myntra|ajio|nykaa|bigbasket|zepto|jiomart|instamart/i)||[''])[0]:m.payee?.label||''):trainingQuery;modal('<h2>Teach matching SMS</h2><div class="training-form"><label>Rule name<input id="search-rule-name" maxlength="80" value="'+esc(rule?.name||'')+'" placeholder="A name for this rule"></label><label>Words to match<input id="search-rule-query" maxlength="160" value="'+esc(rule?.query??suggested)+'" placeholder="Employer, UPI ID or distinctive words"></label><label>Sender ID · optional<input id="search-rule-sender" maxlength="80" value="'+esc(rule?.sender??m?.sender??'')+'" placeholder="Sender ID, ignoring routing prefixes"></label><label>Direction<select id="search-rule-direction">'+[['all','All SMS'],['incoming','Incoming amounts'],['outgoing','Outgoing amounts'],['other','Other SMS']].map(([v,label])=>'<option value="'+v+'" '+(direction===v?'selected':'')+'>'+label+'</option>').join('')+'</select></label><label>Treatment<select id="search-rule-treatment">'+trainingTreatmentOptions(rule?.treatment||(m?.incomeType==='salary'?'salary':'unresolved'),direction!=='outgoing'&&direction!=='other',direction!=='incoming'&&direction!=='other')+'</select></label><label>Category<select id="search-rule-category">'+trainingCategoryOptions(rule?.category||(m?.isEcommerce?'topic:4':''))+'</select></label><label class="training-check"><input id="search-rule-existing" type="checkbox" '+(!rule||rule.existing.length?'checked':'')+'> Apply to existing matches</label><label class="training-check"><input id="search-rule-future" type="checkbox" '+(!rule||rule.future?'checked':'')+'> Use for future SMS</label></div><aside class="transfer-disclaimer"><img class="disclaimer-icon" src="assets/disclaimer-warning.png" alt=""><div>All entered words must match. Use distinctive words or an employer name; a bank sender alone does not identify salary or an own transfer. Review the matching SMS before applying.</div></aside><div class="dialog-actions single-action">'+trainingButton('previewSearch','Preview','',true)+'</div>');}
function readSearchRule(){const query=document.querySelector('#search-rule-query').value.trim(),sender=document.querySelector('#search-rule-sender').value.trim(),direction=document.querySelector('#search-rule-direction').value,treatment=document.querySelector('#search-rule-treatment').value,category=document.querySelector('#search-rule-category').value,existing=document.querySelector('#search-rule-existing').checked,future=document.querySelector('#search-rule-future').checked;if(!query)throw Error('Enter distinctive words to match. A sender alone is too broad.');if(!existing&&!future)throw Error('Select existing matches, future SMS, or both.');if(treatment==='salary'&&direction!=='incoming')throw Error('Select Incoming amounts to teach a salary rule.');const prior=training.rules.find(r=>r.id===trainingEditId),rule={id:trainingEditId||'s-'+Date.now(),type:'search',name:document.querySelector('#search-rule-name').value.trim()||query,query,sender,direction,treatment,category,existing:[],future,createdAt:prior?.createdAt||Date.now(),updatedAt:Date.now()};if(existing)rule.existing=trainingBase().filter(m=>searchRuleMatches(rule,m)).map(recordKey);if(existing&&!rule.existing.length)throw Error('No existing SMS match. Adjust the words, sender or direction.');return rule;}
let trainingStorageMigration=false,training,trainingTab='search',trainingLimit=20,trainingPending=null,trainingEditId=null,trainingDraft=null,trainingReviewAll=false;
const trainingCore={names:[...spendNames],colors:[...spendColors],groups:[...groupNames],groupColors:[...groupColors],icons:[...groupIcons]};
const trainingClone=value=>JSON.parse(JSON.stringify(value));
const trainingKey=text=>String(text||'').trim().toLowerCase().replace(/[^a-z0-9@._+-]/g,'');
const recordKeyCache=new WeakMap();
function recordKey(m){if(m.originalKey)return m.originalKey;const cached=recordKeyCache.get(m);if(cached&&cached.date===m.date&&cached.sender===m.sender&&cached.body===m.body)return cached.key;let h=2166136261;const text=m.sender+'|'+m.body;for(let i=0;i<text.length;i++){h^=text.charCodeAt(i);h=Math.imul(h,16777619);}const key=String(m.date)+':'+(h>>>0).toString(36)+':'+text.length;recordKeyCache.set(m,{date:m.date,sender:m.sender,body:m.body,key});return key;}
function defaultTraining(){return {version:2,threshold:10000,categories:[],accounts:[],rules:[],corrections:[]};}
function canonicalTrainingCategory(value){return value==='topic:5'?'4':value==='topic:15'?'0':value==='topic:7'?'3':value==='topic:9'?String(trainingCore.names.indexOf('Healthcare')):value;}
function migrateMergedCategories(config){let changed=false;config.defaultAppearance=config.defaultAppearance||{};
 const appearance=config.defaultAppearance,oldEmi=appearance['EMI & Insurance']||appearance['EMI Insurance']||appearance['EMI & Loans']||appearance['EMI Loans'];
 if(!appearance.EMI&&oldEmi){appearance.EMI={...oldEmi};changed=true;}
 for(const name of ['EMI & Insurance','EMI Insurance','EMI & Loans','EMI Loans'])if(appearance[name]){delete appearance[name];changed=true;}
 for(const name of ['EMI','Transfers']){appearance[name]=appearance[name]||{};if(appearance[name].excludeFromSpend===undefined){appearance[name].excludeFromSpend=true;changed=true;}}
// Grocery, Legal, Entertainment and Educational became built-in categories (v0.2.6). A custom category with the
 // same name folds into the built-in one: its colour, icon and spend setting move across and its rules re-point.
 const builtInAliases={grocery:'Grocery',groceries:'Grocery',legal:'Legal',entertainment:'Entertainment',educational:'Educational',education:'Educational','people':'People','fuel':'Fuel','rent':'Rent','electricity & water':'Electricity & Water','mobile & internet':'Mobile & Internet','subscriptions':'Subscriptions','insurance':'Insurance','transport':'Travel','personal care':'Personal Care','gifts':'Gifts','cash withdrawal':'Cash Withdrawal','bank charges':'Bank Charges','taxes':'Taxes','card emi':'Card EMI','refunds':'Refunds','healthcare':'Healthcare'},replaced=new Map();
 config.categories=(config.categories||[]).filter(c=>{const name=builtInAliases[String(c.name||'').trim().toLowerCase()],index=name?trainingCore.names.indexOf(name):-1;if(index<0)return true;
  const saved=appearance[name]||{};appearance[name]={...saved,color:saved.color||c.color,icon:saved.icon||c.icon,excludeFromSpend:saved.excludeFromSpend??!!c.excludeFromSpend};replaced.set(c.id,String(index));changed=true;return false;});
 if(replaced.size){const walk=node=>{if(Array.isArray(node))node.forEach(walk);else if(node&&typeof node==='object')for(const [key,value] of Object.entries(node)){if(key==='category'&&replaced.has(value))node[key]=replaced.get(value);else walk(value);}};walk(config);}
for(const rule of [...config.rules,...(config.corrections||[])]){const value=canonicalTrainingCategory(rule.category);if(value!==rule.category){rule.category=value;changed=true;}}return changed;}
function initTraining(){try{const value=native&&typeof Android.getTraining==='function'?Android.getTraining():localStorage.getItem('smsanalyzer.training');trainingStorageMigration=!!value&&JSON.parse(value).patternFormat!==2;training=value?restoreCategoryRules(JSON.parse(value)):defaultTraining();}catch(e){training=defaultTraining();}if(!Array.isArray(training.corrections))training.corrections=[];const count=training.rules.length;training.rules=training.rules.filter(r=>r.id!=='confirmed-abhimanyu');const merged=migrateMergedCategories(training);if(merged||count!==training.rules.length){try{persistTraining(training);}catch(e){/* Retry migration on the next launch. */}}try{initKnowledgeCategories();}catch(e){/* Keep the previous saved rules if storage is unavailable. */}syncTrainingCategories(training);if(trainingStorageMigration){try{persistTraining(training);trainingStorageMigration=false;}catch(e){toast('Rule migration could not be saved. Your previous rules are kept.');}}}
function persistTraining(value){const json=serializeTraining(value);if(native&&typeof Android.saveTraining==='function'){if(!Android.saveTraining(json))throw Error('Rules could not be saved');}else localStorage.setItem('smsanalyzer.training',json);}
function syncTrainingCategories(config){const appearance={...(config.defaultAppearance||{})};if(!appearance['Bills & Utilities']&&appearance.Bills)appearance['Bills & Utilities']=appearance.Bills;spendNames.splice(0,spendNames.length,...trainingCore.names,...config.categories.map(c=>c.name));spendColors.splice(0,spendColors.length,...trainingCore.names.map((name,i)=>appearance[name]?.color||trainingCore.colors[i]),...config.categories.map(c=>c.color));groupNames.splice(0,groupNames.length,...trainingCore.groups,...config.categories.map(c=>c.name));groupColors.splice(0,groupColors.length,...trainingCore.groups.map((name,i)=>appearance[name]?.color||trainingCore.groupColors[i]),...config.categories.map(c=>c.color));groupIcons.splice(0,groupIcons.length,...trainingCore.groups.map((name,i)=>appearance[name]?.icon||trainingCore.icons[i]),...config.categories.map(c=>c.icon||'category'));}
function recipientMatches(rule,m){return !!m.payee&&rule.aliases.some(a=>trainingKey(a)===trainingKey(m.payee.label)||trainingKey(a)===trainingKey(m.payee.key));}
function ruleApplies(rule,m){if((rule.excluded||[]).includes(recordKey(m)))return false;return (rule.historyAll&&m.date<=rule.createdAt)||(rule.existing||[]).includes(recordKey(m))||(rule.future&&m.date>=rule.createdAt);}
function hydrateTrainingSeeds(){let changed=false;for(const rule of training.rules){if(rule.seedPending&&rawMessages.length){rule.existing=rawMessages.map(m=>classify({...m})).filter(m=>recipientMatches(rule,m)).map(recordKey);delete rule.seedPending;changed=true;}}if(changed){try{persistTraining(training);}catch(e){toast(e.message);}}}
function trainingCategory(m, value, config) {
    value = canonicalTrainingCategory(value);
    if (String(value).startsWith('action:')) {
        const action = String(value).slice(7);
        m.trainingAction = action;
        if (action === 'others') {
            m.spam = false;
            m.transferKind = null;
            m.amount = m.duplicate ? 0 : m.debit;
            m.incomeType = m.credit ? 'other' : null;
            delete m.customCategoryId;
            m.group = 12;
            m.spendGroup = 5;
            m.trainingCategory = true;
        } else if (['own', 'salary', 'refund', 'income', 'ignore', 'payment'].includes(action)) {
            delete m.customCategoryId;
            trainingTreatment(m, action);
            m.trainingTreatment = action;
        }
        return;
    }
    if (value === '') return;
    delete m.trainingAction;
    if (String(value).startsWith('topic:')) {
        const topic = Number(value.slice(6));
        if (![2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15].includes(topic)) return;
        delete m.customCategoryId;
        m.group = topic;
        m.spam = topic === 11;
        m.trainingCategory = true;
        // A payment tagged Government counts as Taxes and one tagged Personal as People,
        // so the topic does not leave it on its previous spend category.
        const spend = {
            3: 2,
            4: 1,
            5: 4,
            7: 3,
            8: trainingCore.names.indexOf('Taxes'),
            10: trainingCore.names.indexOf('People'),
            12: 5,
            15: 0,
            17: 6,
            18: 7,
            19: 8,
            20: 9,
        };
        if (m.debit > 0 && spend[topic] !== undefined) {
            m.spendGroup = spend[topic];
            m.isEmiRepayment = topic === 7;
        }
        if (topic === 4) m.isEcommerce = true;
        if (topic === 13) m.isInvestment = true;
        return;
    }
    const custom = config.categories.findIndex((c) => c.id === value);
    if (custom >= 0) {
        m.spam = false;
        m.spendGroup = trainingCore.names.length + custom;
        m.group = trainingCore.groups.length + custom;
        m.customCategoryId = value;
    } else {
        const index = Number(value);
        if (!Number.isInteger(index) || index < 0 || index >= trainingCore.names.length) return;
        delete m.customCategoryId;
        m.spam = false;
        m.spendGroup = index;
        m.group =
            index >= 6
                ? trainingCore.groups.indexOf(trainingCore.names[index])
                : index === 3
                  ? 7
                  : !m.debit && index === 0
                    ? 15
                    : !m.debit && index === 4
                      ? 5
                      : m.credit > 0
                        ? 1
                        : index === 2 && !m.debit
                          ? 3
                          : 0;
    }
    m.isEmiRepayment = m.debit > 0 && m.spendGroup === 3;
    m.trainingCategory = true;
}
function trainingTreatment(m,value){if(value==='ignore'){m.amount=0;m.credit=0;m.incomeType=null;m.ignored=true;if(!m.trainingCategory)m.group=m.isOtp?2:/offer|promotion|discount/i.test(m.body)?6:12;}if(value==='refund'&&m.credit>0){m.incomeType='refund';m.group=1;}if(value==='income'&&m.credit>0){m.incomeType='other';m.transferKind=null;m.group=1;}if(value==='salary'&&m.credit>0){m.incomeType='salary';m.transferKind=null;m.group=16;}if(value==='own'){m.incomeType=m.credit>0?'self-transfer':null;m.transferKind=m.credit>0?'own-credit':'own';m.amount=0;m.group=14;}if(value==='payment'&&m.debit>0&&!m.duplicate){m.amount=m.debit;m.transferKind=null;if(m.group===14)m.group=m.isEmiRepayment?7:0;}}
function trainingSenderKey(sender){return String(sender||'').toLowerCase().replace(/^[a-z]{2}-/,'').replace(/-[spgt]$/,'');}
function searchRuleMatches(rule,m){return (!rule.direction||rule.direction==='all'||(rule.direction==='incoming'?m.credit>0:rule.direction==='outgoing'?m.debit>0:!m.credit&&!m.debit))&&(!rule.sender||trainingSenderKey(m.sender)===trainingSenderKey(rule.sender))&&smsSearchMatch(m,rule.query);}
function ownedSource(m,config){return m.sourceKind==='account'&&config.accounts.some(a=>!isCardAccount(a)&&a.bank===m.source.key&&a.last4===m.sourceAccount);}
function matchOwnedTransfers(records,config){return classifyOwnedTransfers(records,config);}
function trainingCategoryStamp(rule){const value=Number(rule.updatedAt||rule.createdAt||String(rule.id||'').match(/-(\d{13})(?:$|-)/)?.[1]||0);return Number.isFinite(value)?value:0;}
function trainingCategoryKnown(value,config){if(String(value).startsWith('action:'))return ['own','salary','refund','income','ignore','payment','others','duplicate','recipient','recurring'].includes(String(value).slice(7));if(value==null||String(value)==='')return false;if(String(value).startsWith('topic:'))return [2,3,4,5,6,7,8,9,10,11,12,13,15].includes(Number(String(value).slice(6)));return config.categories.some(c=>c.id===value)||Number.isInteger(Number(value))&&Number(value)>=0&&Number(value)<trainingCore.names.length;}
function analyzeWithTraining(raw,config=training,parsed=null,options={}){syncTrainingCategories(config);const index=buildTrainingIndex(config),searchRules=index.search,learningRules=index.learning,transactionRules=new Map(),resetKeys=new Set(config.categoryResets||[]);for(const rule of [...config.rules.filter(r=>r.type==='transaction'),...(config.corrections||[])]){const list=transactionRules.get(rule.key)||[];list.push(rule);transactionRules.set(rule.key,list);}const records=parsed||reconcileTransactions(assembleSmsRecords(raw).map(m=>classify({...m})));for(let position=0;position<records.length;position++){if(options.indices&&!options.indices.has(position))continue;const m=records[position],key=recordKey(m);applyGenericKnowledge(m,config);if(resetKeys.has(key)&&(m.debit>0||m.credit>0)){m.group=12;m.spendGroup=5;m.transferKind=null;m.amount=m.duplicate?0:m.debit;m.incomeType=null;delete m.customCategoryId;}m.trainingOriginalPayee=m.payee?{...m.payee}:null;const learningBaseline={...m};let categoryStamp=-Infinity;const applyCategory=rule=>{if(!trainingCategoryKnown(rule.category,config))return;const stamp=trainingCategoryStamp(rule);if(stamp>=categoryStamp){trainingCategory(m,rule.category,config);categoryStamp=stamp;}};for(const rule of index.recipientsFor(m)){if(!index.applies(rule,m))continue;m.payee={...payeeIdentity(rule.name),key:'trained:'+rule.id};m.trainedRecipient=true;m.trainingRule=rule.id;applyCategory(rule);if(rule.treatment!=='unresolved'){trainingTreatment(m,rule.treatment);m.trainingTreatment=rule.treatment;}break;}
 for(const rule of searchRules.filter(r=>index.applies(r,m)&&searchRuleMatches(r,m))){applyCategory(rule);trainingTreatment(m,rule.treatment);if(rule.treatment!=='unresolved')m.trainingTreatment=rule.treatment;m.trainingRule=rule.id;}
 for(const rule of learningRules.filter(r=>index.applies(r,m)&&(index.runtime.get(r).existing.has(key)||index.runtime.get(r).match(learningBaseline)))){applyCategory(rule);trainingTreatment(m,rule.treatment);if(rule.treatment!=='unresolved')m.trainingTreatment=rule.treatment;m.trainingRule=rule.id;if(rule.recipientName){m.payee={...payeeIdentity(rule.recipientName),key:'learned:'+rule.id};m.trainedRecipient=true;}if(rule.recurring)m.recurring=true;}
 for(const rule of [key,...(m.aliasKeys||[])].flatMap(k=>transactionRules.get(k)||[])){applyCategory(rule);trainingTreatment(m,rule.treatment);m.trainingTreatment=rule.treatment;if(rule.recipientName){m.payee=payeeIdentity(rule.recipientName);m.trainedRecipient=true;}if(rule.recurring)m.recurring=true;if(rule.id?.startsWith('x-'))m.singleCorrection=true;}
 if(m.trainingAction)trainingCategory(m,'action:'+m.trainingAction,config);
 }
 if(options.capture)options.capture(records);
 matchOwnedTransfers(records,config);
 for(const rule of [...config.rules,...(config.corrections||[])].filter(r=>r.type==='duplicate')){const keep=records.find(m=>recordKey(m)===rule.keep),drop=records.find(m=>recordKey(m)===rule.drop);if(keep&&drop&&!keep.duplicate&&!drop.duplicate&&Math.abs((keep.debit||keep.credit)-(drop.debit||drop.credit))<.005&&(keep.debit>0)===(drop.debit>0)){drop.duplicate=true;drop.duplicateReason='Confirmed duplicate · '+rule.id;drop.amount=0;drop.credit=0;}}
 // Unknown completed transactions retain direction and totals, but belong to Others.
 for(const m of records){if(!m.ignored&&!m.customCategoryId&&!m.trainingCategory&&!m.trainingTreatment&&!m.isInvestment&&!m.incomeType&&m.spendGroup===5&&[0,1].includes(m.group)&&!['own','own-credit','card-settlement'].includes(m.transferKind)&&(m.debit>0||m.credit>0))m.group=12;}
 return records;}
function rebuildTraining(){messages=analyzeWithTraining(rawMessages);analysisCleared=false;if(typeof queueAnalysisCache==='function')queueAnalysisCache();}
function trainingBase(){return reconcileTransactions(assembleSmsRecords(rawMessages).map(m=>classify({...m})));}
function trainingButton(action,label,extra='',primary=false){return '<button class="'+(primary?'primary':'secondary')+'" data-training="'+action+'" '+extra+'>'+label+'</button>';}
function smsListActionRow(m,edit,due=false){return '<div class="sms-notice-actions">'+(due?calendarPill(dueText(m)):'<span aria-hidden="true"></span>')+edit+'</div>';}
function trainingSnippet(m,full=false,includeDate=true){const dueAmount=isBillDueNotice(m)?billNoticeAmount(m.body):0;return '<div class="training-sms" data-sms-key="'+recordKey(m)+'"><div><strong>'+esc(m.payee?.label||m.source.label)+'</strong><b'+(dueAmount?' class="bill-due-amount"':'')+'>'+(dueAmount?money(dueAmount):learningValue(m)?flowMoney(learningValue(m),learningFlow(m)):'—')+'</b></div><small>'+(includeDate?smsDateTime(m.date)+' · ':'')+(m.credit>0?'Incoming · ':m.debit>0?'Outgoing · ':'')+(typeof notificationMark==='function'?notificationMark(m):'')+esc(m.source.label)+(m.sourceAccount?' · ••'+esc(m.sourceAccount):'')+'</small><p>'+esc(full?m.body:m.body.slice(0,340))+(!full&&m.body.length>340?'…':'')+'</p></div>';}
function trainingRuleTitle(rule){if(rule.type==='recipient')return rule.name;if(rule.type==='learning')return rule.name||'Learned rule';if(rule.type==='search')return rule.name||'Matching SMS';if(rule.type==='duplicate')return 'Duplicate alerts';return 'Payment correction';}
function legacyTrainingPage(){const tabs=[['accounts','Accounts'],['categories','Categories'],['rules','Rules'],['recipients','Recipients']];if(!tabs.some(([key])=>key===trainingTab))trainingTab='rules';return '<div class="training-tabs" role="group" aria-label="Training sections">'+tabs.map(([key,label])=>'<button data-training-tab="'+key+'" aria-pressed="'+(trainingTab===key)+'">'+label+'</button>').join('')+'</div>'+smsDisclaimer('Rules stay on this phone. Original SMS are never edited.')+trainingManagementBody();}
function trainingCategoryName(value){value=canonicalTrainingCategory(value);if(String(value).startsWith('action:'))return trainingActionCategories.find(([v])=>v===String(value).slice(7))?.[1]||'Automatic';if(String(value).startsWith('topic:'))return groupNames[Number(value.slice(6))]||'Automatic';const c=training.categories.find(c=>c.id===value);return c?c.name:spendNames[Number(value)]||'Automatic';}
const trainingActionCategories=[['payment','Actual expense'],['own','Self-transfer'],['salary','Salary'],['refund','Refund / reversal'],['income','Income / credit'],['others','Others'],['ignore','Not a transaction'],['duplicate','Duplicate SMS notification'],['recipient','Recipient identity'],['recurring','Recurring payment']];
function trainingCategoryOptions(value='',review=false){
 value=canonicalTrainingCategory(value);const selected=String(value)==='topic:3'?'2':['','5','topic:12'].includes(String(value))?'action:others':String(value);
 const sourceEntries=[...trainingActionCategories.filter(([key])=>review||!['duplicate','recipient','recurring'].includes(key)).map(([key,label])=>['action:'+key,label]),...trainingCore.names.flatMap((name,i)=>i===5?[]:[[String(i),name]]),...[2,4,6,7,8,9,10,11,13].map(i=>['topic:'+i,groupNames[i]]),...training.categories.map(c=>[c.id,c.name])];
 const entries=[...new Map(sourceEntries.map(([key,label])=>[String(canonicalTrainingCategory(key)),[String(canonicalTrainingCategory(key)),label]])).values()];
 entries.sort((a,b)=>a[1].localeCompare(b[1],'en',{sensitivity:'base'})||a[0].localeCompare(b[0]));
 return entries.map(([key,label])=>'<option value="'+esc(key)+'" '+(key===selected?'selected':'')+'>'+esc(label)+'</option>').join('');
}
function trainingRecipientDialog(rule=null,payee=''){trainingEditId=rule?.id||null;const aliases=rule?.aliases||[payee].filter(Boolean);modal('<h2>'+(rule?'Edit recipient':'Teach recipient')+'</h2><div class="training-form"><label>Display name<input id="teach-name" maxlength="80" value="'+esc(rule?.name||payee)+'"></label><label>Names / UPI IDs · one per line<textarea id="teach-aliases" rows="3">'+esc(aliases.join('\n'))+'</textarea></label><label>Category<select id="teach-category">'+trainingCategoryOptions(rule?.category||'')+'</select></label><label>Payment treatment<select id="teach-treatment"><option value="payment" '+(rule?.treatment==='payment'?'selected':'')+'>Payment to recipient</option><option value="unresolved" '+(!rule||rule.treatment==='unresolved'?'selected':'')+'>Keep automatic treatment</option><option value="own" '+(rule?.treatment==='own'?'selected':'')+'>Own-account transfer</option></select></label><p class="muted">Own-account transfer excludes matching outgoing payments from spending. Use only for an account you own.</p><label class="training-check"><input id="teach-existing" type="checkbox" '+(!rule||rule.existing.length?'checked':'')+'> Apply to existing matches</label><label class="training-check"><input id="teach-future" type="checkbox" '+(!rule||rule.future?'checked':'')+'> Use for future messages</label></div><div class="dialog-actions single-action">'+trainingButton('previewRecipient','Preview','',true)+'</div>');}
function readRecipientRule(){const name=document.querySelector('#teach-name').value.trim(),aliases=[...new Set(document.querySelector('#teach-aliases').value.split('\n').map(x=>x.trim()).filter(Boolean))],category=document.querySelector('#teach-category').value,treatment=document.querySelector('#teach-treatment').value,existing=document.querySelector('#teach-existing').checked,future=document.querySelector('#teach-future').checked;if(!name||!aliases.length)throw Error('Enter a name and at least one alias.');if(!existing&&!future)throw Error('Choose existing messages, future messages, or both.');const conflict=training.rules.find(r=>r.type==='recipient'&&r.id!==trainingEditId&&r.aliases.some(a=>aliases.some(b=>trainingKey(a)===trainingKey(b))));if(conflict)throw Error('An alias already belongs to '+conflict.name+'. Edit that recipient instead.');const rule={id:trainingEditId||'r-'+Date.now(),type:'recipient',name,aliases,category,treatment,existing:[],future,createdAt:Date.now()};if(existing)rule.existing=trainingBase().filter(m=>recipientMatches(rule,m)).map(recordKey);return rule;}
async function trainingPreview(config,title,matched=null){const dialog=document.querySelector('#dialog');trainingDraft=dialog.open?{title:document.querySelector('#dialog-title').textContent,nodes:[...document.querySelector('#dialog-content').childNodes],scroll:document.querySelector('#dialog-content').scrollTop}:null;const before=messages,after=await previewTrainingAsync(config),beforeSpent=totalSpend(before),afterSpent=totalSpend(after),beforeMap=new Map(before.map(m=>[recordKey(m),m]));if(matched===null)matched=after.filter(m=>{const old=beforeMap.get(recordKey(m));return old&&JSON.stringify([old.amount,old.credit,old.payee?.label,old.spendGroup,old.transferKind,old.incomeType,old.group,!!old.duplicate])!==JSON.stringify([m.amount,m.credit,m.payee?.label,m.spendGroup,m.transferKind,m.incomeType,m.group,!!m.duplicate]);});syncTrainingCategories(training);trainingPending=config;const snippets=matched.slice(0,4).map(m=>trainingSnippet(m,true)).join('');modal('<h2>'+esc(title)+'</h2><div class="payee-preview-layout"><div class="payee-preview-scroll"><p>'+matched.length+' existing matching alert'+(matched.length===1?'':'s')+'.</p><div class="training-impact"><span>Spending before<strong>'+flowMoney(beforeSpent,'debit')+'</strong></span><span>Spending after<strong>'+flowMoney(afterSpent,'debit')+'</strong></span><span>Monthly budget spend before<strong>'+money(budgetSpend(before.filter(m=>{const now=new Date();return m.date>=new Date(now.getFullYear(),now.getMonth(),1).getTime()&&m.date<=now.getTime();})))+'</strong></span><span>Monthly budget spend after<strong>'+money(budgetSpend(after.filter(m=>{const now=new Date();return m.date>=new Date(now.getFullYear(),now.getMonth(),1).getTime()&&m.date<=now.getTime();})))+'</strong></span></div>'+smsDisclaimer('All loaded history for spending. Recipient grouping alone does not merge payments. Confirmed self-transfers are tagged Transfers and excluded from expense and income totals.')+snippets+(matched.length>4?'<p class="muted">First four matches shown.</p>':'')+'</div><div class="dialog-actions payee-preview-actions">'+trainingButton('previewBack','Back')+trainingButton('commit','Apply','',true)+'</div></div>');}
function trainingAccountDialog(account=null){trainingEditId=account?.id||null;const bank=account?.bank||indianBanks.find(b=>b.code==='SBIN').key;modal('<h2>My account</h2><div class="payee-preview-layout account-editor-layout"><div class="payee-preview-scroll account-editor-scroll"><div class="training-form">'+accountAutocomplete('account-bank','Bank',bank)+'<label>Last four digits<input id="account-last4" inputmode="numeric" maxlength="4" value="'+esc(account?.last4||'')+'"></label>'+accountAutocomplete('account-type','Account type',account?.type==='bank'?'other':account?.type||'savings')+'<label>Your name variants · comma separated<input id="account-owner-names" maxlength="500" value="'+esc((training.ownNames||[]).join(', '))+'"></label>'+ownerNameChip()+'<label>Own UPI IDs / recipient aliases · comma separated<input id="account-aliases" maxlength="500" value="'+esc((training.ownAliases||[]).join(', '))+'"></label><label>Account nickname<input id="account-name" maxlength="60" value="'+esc(account?.name||'')+'"></label>'+ruleOptionToggle('account-exclude-spend','Exclude from spending',!!account?.excludeFromSpend,false)+'</div>'+smsDisclaimer('Save only accounts you own. Matching source and destination suffixes help identify internal transfers; unfamiliar destinations remain separate.')+'</div><div class="dialog-actions payee-preview-actions">'+trainingButton('accountBack','Back')+trainingButton('previewAccount','Preview','',true)+'</div></div>');}

function trainingRecordDialog(m,rule=null){editingSingleCorrection=null;trainingEditId=rule?.id||null;modal('<h2>Review SMS</h2>'+trainingSnippet(m)+'<input type="hidden" id="transaction-key" value="'+recordKey(m)+'"><div class="training-form"><label>Treatment<select id="transaction-treatment">'+trainingTreatmentOptions(rule?.treatment||'unresolved',m.credit>0,m.debit>0)+'</select></label><label>Category<select id="transaction-category">'+trainingCategoryOptions(rule?.category||'')+'</select></label></div><p class="muted">Applies to this alert. Salary remains credited income. Self transfer is tagged Transfers and excluded from spending.</p><div class="dialog-actions single-action">'+trainingButton('previewTransaction','Preview','',true)+'</div>');}

function trainingCompare(m){const candidates=trainingBase().filter(c=>!c.duplicate&&recordKey(c)!==recordKey(m)&&Math.abs((c.debit||c.credit)-(m.debit||m.credit))<.005&&(c.debit>0)===(m.debit>0)&&Math.abs(c.date-m.date)<=2*86400000);modal('<h2>Compare alerts</h2><p>Keep this alert:</p>'+trainingSnippet(m)+'<p>Choose another alert only if it describes the same payment. Equal amount or recipient alone is insufficient.</p>'+candidates.slice(0,20).map(c=>trainingSnippet(c)+trainingButton('previewDuplicate','Same payment · preview','data-keep="'+recordKey(m)+'" data-drop="'+recordKey(c)+'"',true)).join('')+(!candidates.length?emptyListImage():''));}
function trainingMessage(key){return trainingBase().find(m=>recordKey(m)===key);}
document.addEventListener('click',async e=>{const button=e.target.closest('button');if(!button)return;if(button.dataset.trainingTab){trainingTab=button.dataset.trainingTab;trainingLimit=20;render();return;}const action=button.dataset.training;if(!action)return;try{
 if(action==='searchSms'){trainingQuery=document.querySelector('#training-query').value.trim();trainingDirection=document.querySelector('#training-direction').value;trainingLimit=20;render();}
 if(action==='reloadSms'){trainingQuery=document.querySelector('#training-query').value.trim();if(native){if(!Android.hasPermission()){access();return;}if(!loading){refreshReason='pull';loading=true;render();Android.refresh();}}else toast('Inbox refresh is available on Android.');}
 if(action==='teachMatches')trainingSearchDialog();
 if(action==='editSearch')trainingSearchDialog(training.rules.find(r=>r.id===button.dataset.id));
 if(action==='teachSimilar'){const m=trainingMessage(button.dataset.key);trainingSearchDialog(null,m);}
 if(action==='previewSearch'){const config=trainingClone(training),rule=readSearchRule();config.rules=config.rules.filter(r=>r.id!==rule.id);config.rules.push(rule);await trainingPreview(config,'Categorise matching SMS?',trainingBase().filter(m=>searchRuleMatches(rule,m)&&ruleApplies(rule,m)));}
 if(action==='newRecipient')trainingRecipientDialog();
 if(action==='editRecipient')trainingRecipientDialog(training.rules.find(r=>r.id===button.dataset.id));
 if(action==='teachRecord'){const m=trainingMessage(button.dataset.key);const existing=training.rules.find(r=>r.type==='recipient'&&recipientMatches(r,m));trainingRecipientDialog(existing||null,m.payee?.label||'');}
 if(action==='previewRecipient'){const rule=readRecipientRule(),config=trainingClone(training);config.rules=config.rules.filter(r=>r.id!==rule.id);config.rules.push(rule);await trainingPreview(config,'Apply recipient rule?',trainingBase().filter(m=>recipientMatches(rule,m)&&ruleApplies(rule,m)));}
 if(action==='accountBack'){document.querySelector('#dialog').close();return;}
 if(action==='addAccount')trainingAccountDialog();
 if(action==='editAccount')trainingAccountDialog(training.accounts.find(a=>a.id===button.dataset.id));
 if(action==='previewAccount'){const bank=document.querySelector('#account-bank').value,last4=document.querySelector('#account-last4').value.trim(),name=document.querySelector('#account-name').value.trim();if(!bank)throw Error('Choose a bank from the suggestions.');if(!bankAccountTypes.some(([key])=>key===document.getElementById('account-type').value))throw Error('Choose an account type from the suggestions.');if(!/^\d{4}$/.test(last4))throw Error('Enter exactly four account digits.');const config=trainingClone(training),id=trainingEditId||'a-'+Date.now();if(config.accounts.some(a=>a.id!==id&&a.bank===bank&&a.last4===last4))throw Error('This account is already saved.');config.accounts=config.accounts.filter(a=>a.id!==id);config.dismissedAccounts=(config.dismissedAccounts||[]).filter(key=>key!==bank+'|'+last4);config.accounts.push({id,bank,last4,name,type:document.querySelector('#account-type').value,excludeFromSpend:!!document.querySelector('#account-exclude-spend')?.checked});config.ownNames=document.querySelector('#account-owner-names').value.split(',').map(x=>x.trim()).filter(Boolean);config.ownAliases=document.querySelector('#account-aliases').value.split(',').map(x=>x.trim()).filter(Boolean);await trainingPreview(config,'Save owned account?',trainingBase().filter(m=>m.source.key===bank&&m.sourceAccount===last4));}
 if(action==='removeAccount')confirmRemoveAccount(button.dataset.id);
 if(action==='reviewRecord')trainingRecordDialog(trainingMessage(button.dataset.key));
 if(action==='editTransaction'){const rule=training.rules.find(r=>r.id===button.dataset.id),m=trainingMessage(rule.key);if(!m)throw Error('This SMS is not in the loaded inbox. Remove the rule to undo it.');trainingRecordDialog(m,rule);}
 if(action==='previewTransaction'){const config=transactionEditorConfig();await trainingPreview(config,'Apply payment correction?',[trainingMessage(document.querySelector('#transaction-key').value)]);}
 if(action==='compare')trainingCompare(trainingMessage(button.dataset.key));
 if(action==='previewDuplicate'){const config=trainingClone(training),keep=trainingMessage(button.dataset.keep),drop=trainingMessage(button.dataset.drop);if(!keep||!drop)throw Error('Reload the inbox before comparing.');if(config.rules.some(r=>r.type==='duplicate'&&(r.drop===recordKey(keep)||r.keep===recordKey(drop)||r.drop===recordKey(drop))))throw Error('An alert is already part of a duplicate rule. Remove that rule first.');config.rules.push({id:'d-'+Date.now(),type:'duplicate',keep:recordKey(keep),drop:recordKey(drop)});await trainingPreview(config,'Count these as one payment?',[keep,drop]);}
 if(action==='removeRule')confirmTrainingRemoval('rule',button.dataset.id);
 if(action==='newCategory')trainingCategoryDialog();
 if(action==='editCategory')trainingCategoryDialog(training.categories.find(c=>c.id===button.dataset.id));
 if(action==='previewCategory')await saveCategoryEditor();
 if(action==='removeCategory')confirmTrainingRemoval('category',button.dataset.id);
 if(action==='threshold'){const value=Number(document.querySelector('#review-threshold').value);if(!Number.isFinite(value)||value<1)throw Error('Enter a positive review amount.');const config=trainingClone(training);config.threshold=value;persistTraining(config);training=config;render();}
 if(action==='moreReview'){trainingLimit+=20;appendListPage(button,trainingSearchPage(),'.card:has(>.training-suggestion)');return;}
 if(action==='previewBack'){trainingPending=null;if(!restoreTrainingPreviewDraft()){if(!returnRulePatternToGroup()){document.querySelector('#dialog').close();render();}}}
 if(action==='removeCorrection')confirmTrainingRemoval('correction',button.dataset.id);
 if(action==='commit'){merchantLimit=4;if(!trainingPending)throw Error('Open a new preview.');await commitTrainingAsync(trainingPending);trainingPending=null;if(!finishIndividualCorrection()&&!returnRulePatternToGroup()){document.querySelector('#dialog').close();render();}toast('Training saved');}
 }catch(error){trainingError(error.message);}});
function trainingError(message){const content=document.querySelector('#dialog[open] #dialog-content');if(!content){toast(message);return;}let error=content.querySelector('.training-error');if(!error){error=document.createElement('p');error.className='training-error';error.setAttribute('role','alert');content.prepend(error);}error.textContent=message;error.scrollIntoView({block:'nearest'});}

document.addEventListener('change',e=>{if(e.target.id==='training-all'){trainingReviewAll=e.target.checked;trainingLimit=20;render();}});

document.addEventListener('change',e=>{
 if(e.target.id==='training-direction'){trainingDirection=e.target.value;trainingQuery=document.querySelector('#training-query').value.trim();trainingLimit=20;render();}
 if(e.target.id==='search-rule-direction'){const select=document.querySelector('#search-rule-treatment'),value=select.value,direction=e.target.value;select.innerHTML=trainingTreatmentOptions(value,direction!=='outgoing'&&direction!=='other',direction!=='incoming'&&direction!=='other');}
});
document.addEventListener('keydown',e=>{if(e.target.id==='training-query'&&e.key==='Enter'){e.preventDefault();document.querySelector('[data-training=searchSms]').click();}});


