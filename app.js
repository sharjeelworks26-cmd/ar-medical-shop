'use strict';
const T={ // [Urdu, Roman Urdu, English]
shop:['میڈیکل شاپ','Medical Shop','Medical Shop'],today:['آج کی سیل','Aaj ki sale','Today\'s sale'],other_day:['کسی اور دن کی سیل','Kisi aur din ki sale','Sale for another day'],
save:['جمع کریں','Jama karein','Submit'],report:['رپورٹ','Report','Report'],yes:['ہاں','Haan','Yes'],no:['نہیں','Nahi','No'],ok:['ٹھیک ہے','Theek hai','OK'],
confirm:['کیا یہ سیل درست ہے؟','Kya yeh sale theek hai?','Is this sale correct?'],done:['✅ ہو گیا','✅ Ho gaya','✅ Saved'],
allsent:['✅ سب بھیج دیا','✅ Sab bhej diya','✅ All sent'],pending:['اندراج بھیجنا باقی','entries bhejna baqi','entries waiting to send'],
yday:['کل کی سیل لکھنا باقی ہے','Kal ki sale likhna baqi hai','Yesterday\'s sale is missing'],bad:['صحیح رقم لکھیں','Sahi raqam likhein','Enter a valid amount'],
pin:['PIN لکھیں (4 ہندسے)','PIN likhein (4 hindse)','Enter PIN (4 digits)'],newpin:['نیا PIN بنائیں (4 ہندسے)','Naya PIN banayein (4 hindse)','Create a 4-digit PIN'],wrong:['غلط PIN','Ghalat PIN','Wrong PIN'],
month:['مہینہ','Mahina','Month'],days:['اندراج والے دن','Entry wale din','Days entered'],missing:['باقی دن','Missing din','Missing days'],
sales:['کل سیل','Total sale','Total sales'],gross:['منافع','Gross profit','Gross profit'],rent:['کرایہ','Rent','Rent'],other:['دیگر خرچے','Deegar kharche','Other expenses'],
net:['خالص منافع','Net profit','Net profit'],runner:['شاپ مینیجر','Shop Manager','Shop Manager'],inv:['سرمایہ کار','Investor','Investor'],name:['ایپ کا نام','App ka naam','App name'],
loss:['اس مہینے نقصان ہے، جو حصے کے حساب سے تقسیم ہوگا۔','Is mahine nuqsan hai, jo hisse ke hisab se taqseem hoga.','Loss this cycle, split by the same shares.'],
holiday:['آج چھٹی','Chutti','Holiday'],hdays:['چھٹی کے دن','Chutti ke din','Holidays'],pdf:['PDF بنائیں','PDF banayein','Make PDF'],back:['واپس','Wapas','Back'],
lang:['زبان','Zaban','Language'],pct:['منافع %','Profit %','Profit %'],rshare:['شاپ مینیجر % (باقی سرمایہ کار)','Shop Manager % (baqi Investor)','Shop Manager % (rest is Investor)'],cur:['کرنسی','Currency','Currency'],
url:['Apps Script لنک','Apps Script link','Apps Script link'],key:['خفیہ کلید','Secret key','Secret key'],set:['محفوظ کریں','Mehfooz karein','Save settings'],
restore:['شیٹ سے واپس لائیں','Sheet se wapas lao','Restore from Sheet'],clear:['پرانا بھیجا ہوا ڈیٹا صاف کریں','Purana bheja hua data saaf karein','Clear old sent data'],
reset:['پورا ری سیٹ','Poora reset','Full reset'],sure:['کیا آپ کو یقین ہے؟','Kya aap ko yaqeen hai?','Are you sure?'],lose:['اندراج ضائع ہو جائیں گے','entries zaya ho jayengi','unsent entries will be lost'],
extra:['دیگر خرچہ (اختیاری)','Aur kharcha (optional)','Other expense (optional)'],daily:['روزانہ کے خرچے','Daily kharche','Daily expenses'],
range:['حساب کی تاریخیں (شروع → ختم)','Cycle dates (start → end)','Cycle dates (start → end)'],dn:['دن','din','days'],pstart:['شروع کی تاریخ چنیں','Start date chunein','Pick start date'],pend:['اب ختم کی تاریخ چنیں','Ab end date chunein','Now pick end date'],
bulk:['کئی مہینوں کی رپورٹ','Bulk report (kai mahine)','Bulk report'],from:['سے','Se','From'],to:['تک','Tak','To'],bpdf:['سب کی ایک PDF','Sab ki ek PDF','Download combined PDF'],total:['کل میزان','Grand total','Grand total'],
cstart:['حساب شروع ہونے کی تاریخ','Cycle start date','Cycle start date'],cend:['حساب ختم ہونے کی تاریخ','Cycle end date','Cycle end date'],cbad:['ختم ہونے کی تاریخ درست نہیں','End date sahi nahi','End date is not valid'],
soon:['کل مہینہ ختم ہوگا، حساب تیار رکھیں','Kal mahina khatam hoga, hisab tayyar rakhein','The cycle ends tomorrow'],last:['آج مہینہ ختم ہو رہا ہے، حساب کر لیں','Aaj mahina khatam ho raha hai, hisab kar lein','The cycle ends today'],over:['مہینہ ختم ہو گیا، حساب کر لیں','Mahina khatam ho gaya, hisab kar lein','The cycle has ended, settle accounts'],gen:['رپورٹ بنائیں','Report banayein','Generate report'],ishare:['سرمایہ کار %','Investor %','Investor %'],
np:['نیا PIN (خالی = پرانا)','Naya PIN (khali = purana)','New PIN (blank = keep)'],np2:['نیا PIN دوبارہ','Naya PIN dobara','Repeat new PIN'],pinbad:['PIN 4 ہندسے اور دونوں ایک جیسے ہوں','PIN 4 hindse aur dono same hon','PINs must be 4 digits and match'],
future:['⚠️ یہ آنے والی تاریخ ہے','⚠️ Yeh aane wali date hai','⚠️ This is a future date'],fill:['دن کا اندراج باقی ہے، یہاں دبائیں','din ki entry baqi hai, yahan dabayein','days missing, tap to fill'],
date:['تاریخ (کسی بھی دن کی)','Date (kisi bhi din ki)','Date (any day)'],note:['مختصر نوٹ (اختیاری)','Short comment (optional)','Short comment (optional)'],sale:['سیل','Sale','Sale'],exp:['خرچہ','Kharcha','Expense'],hol:['چھٹی','Chutti','Holiday'],all:['سب جمع کریں','Sab jama karein','Submit all'],
buy:['آج کی خریداری (اختیاری)','Aaj ki purchasing (optional)','Purchasing today (optional)'],purchase:['کل خریداری','Total purchasing','Total purchasing'],
admin:['ایڈمن سے رابطہ کریں','Admin se rabta karein','Contact the admin'],areset:['ایڈمن ری سیٹ','Admin Reset','Admin Reset'],askkey:['خفیہ کلید لکھیں','Secret key likhein','Enter the secret key'],
asure:['ایپ اور گوگل شیٹ دونوں صاف کریں؟','App aur Google Sheet dono saaf karein?','Clear both app and Google Sheet?'],none:['کوئی نوٹیفکیشن نہیں','Koi notification nahi','No notifications'],
mode:['اس فون کا استعمال','Is phone ka istemal','This phone is used for'],mentry:['اندراج کرنا','Entry karna','Making entries'],mview:['صرف دیکھنا','Sirf dekhna','View only'],live:['شیٹ سے تازہ ڈیٹا','Sheet se live data','Sync from Sheet'],
forgot:['PIN بھول گئے؟','PIN bhool gaye?','Forgot PIN?'],wrongkey:['غلط خفیہ کلید','Ghalat secret key','Wrong secret key'],
fail:['نہیں ہو سکا۔ انٹرنیٹ، لنک اور کلید دیکھیں۔','Nahi ho saka. Net, link aur key check karein.','Failed. Check internet, link and key.']};
const LOGO=window.LOGO||'logo.png';
const VER=6,NEWS=['Kisi bhi purani date ki entry calendar se daal sakte hain','Dates ab 15-DEC-26 jaisi dikhti hain','Cycle ki start aur end date calendar se set hoti hai','Month khatam hone ka reminder aur Report button','Missing dino ki entry ek saath jama karein','Daily kharcha aur chhota comment add karein','Report mein logo aur kharchon ka 2nd page','Dark/Light theme aur zaban badalne ka button','Currency ab PKR hai'];
const NOTES=[{v:6,date:'2027-01-02',items:['PIN bhool gaye ka option (secret key se)','View only phone par settings Sheet se khud aati hain','Logo dabane ya swipe karne se wapas','Raqam ki misaal ke saath Rupees']},{v:5,date:'2027-01-02',items:['Purchasing ka naya khana (optional)','Har khane mein misaal likhi hai','PIN aur secret key chhupi hui, 👁 se dekhein','Notification swipe kar ke delete karein','Admin Reset button','Google Sheet ab saaf aur aasan format mein','♻️ button se Sheet ka live data']},{v:4,date:'2026-12-31',items:['App ka naam ab AR MEDICAL STORE hai','Zaban ab dropdown list se chunein','Neeche ki copyright line nayi aur chhoti hai']},{v:3,date:'2026-12-31',items:['Upar ke icons chhote kar diye','🔔 mein notification list','Cycle ki start aur end date ek hi khane mein','Kai mahino ki ek saath (bulk) PDF report']},{v:2,date:'2026-12-31',items:NEWS}];
const news=()=>modal('AR MEDICAL STORE mein khush aamdeed!\nNayi tabdeeliyan:\n\n'+NOTES[0].items.map((n,i)=>(i+1)+'. '+n).join('\n'));
function notes(){const list=NOTES.filter(n=>!(S.gone||[]).includes(n.v));
$('view').innerHTML=(list.map(n=>`<details class="card" data-v="${n.v}" dir="ltr"><summary>🔔 <b>App update</b><small>${dmy(n.date)}</small></summary><ol>${n.items.map(i=>`<li>${i}</li>`).join('')}</ol></details>`).join('')||`<p>${t('none')}</p>`)+`<button class="alt" id="bk">${t('back')}</button>`;$('bk').onclick=back;
document.querySelectorAll('details[data-v]').forEach(c=>{let x0=null,dx=0;c.onpointerdown=e=>{x0=e.clientX;dx=0};
c.onpointermove=e=>{if(x0===null)return;dx=e.clientX-x0;c.style.transform=`translateX(${dx}px)`};
c.onpointercancel=()=>{x0=null;c.style.transform=''};
c.onpointerup=async()=>{x0=null;if(Math.abs(dx)>80){(S.gone=S.gone||[]).push(+c.dataset.v);await put();notes()}else c.style.transform=''};
c.onclick=e=>{if(Math.abs(dx)>10)e.preventDefault()}})}
const PH={sale:['کل سیل، مثال: 25000','Kul sale, misaal: 25000','Total sale, e.g. 25000'],extra:['سیل سے خرچہ، مثال: 500','Sale se kharcha, misaal: 500','Spent from sale, e.g. 500'],
buy:['خریدا ہوا مال، مثال: 8000','Kharida maal, misaal: 8000','Stock bought, e.g. 8000'],note:['مثال: بجلی کا بل','Misaal: Bijli ka bill','e.g. Electricity bill'],f_name:['AR MEDICAL STORE'],f_rent:['مثال: 30000','Misaal: 30000','e.g. 30000'],f_other:['مثال: 5000','Misaal: 5000','e.g. 5000'],
f_pct:['10'],f_rshare:['60'],f_ishare:['40'],f_cur:['PKR'],f_url:['https://script.google.com/…/exec'],f_key:['AR-xxxxxxxx'],f_np:['••••'],f_np2:['••••'],ask:['••••']};
function extras(){for(const[id,v]of Object.entries(PH)){const i=$(id);if(i)i.placeholder=(v[+S.cfg.lang]||v[0])+(['sale','extra','buy','f_rent','f_other'].includes(id)?' '+(S.cfg.cur==='PKR'?(+S.cfg.lang?'Rupees':'روپے'):S.cfg.cur):'')}
for(const id of['ask','f_key','f_np','f_np2']){const i=$(id);if(!i||i.parentElement.classList.contains('sec'))continue;const w=document.createElement('span'),b=document.createElement('button');
w.className='sec';b.type='button';b.textContent='👁';i.before(w);w.append(i,b);b.onclick=()=>{const hide=i.type==='password';i.type=hide?'text':'password';b.textContent=hide?'🙈':'👁'}}}
let bad=0;const wrong=()=>modal(++bad>3?t('admin'):t('bad'));
const invalid=id=>$(id).validity.badInput||Number($(id).value)<0;
let S={cfg:{viewer:0,name:'AR MEDICAL STORE',cstart:'',cend:'',theme:'light',lang:0,pct:10,rent:0,other:0,rshare:60,cur:'PKR',pin:'',url:'',key:''},entries:{},months:{}},db,busy=false,screen='home';
const $=id=>document.getElementById(id),t=k=>T[k][+S.cfg.lang];
const iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),now=()=>iso(new Date());
const fmt=n=>(S.cfg.cur?S.cfg.cur+' ':'')+Math.round(n).toLocaleString('en-US');
const idb=()=>new Promise((ok,no)=>{const r=indexedDB.open('shop',1);r.onupgradeneeded=()=>r.result.createObjectStore('s');r.onsuccess=()=>ok(r.result);r.onerror=no});
const store=(mode,f)=>new Promise((ok,no)=>{const x=db.transaction('s',mode),r=f(x.objectStore('s'));x.oncomplete=()=>ok(r.result);x.onerror=no});
const SHARED=['name','cstart','cend','pct','rent','other','rshare','cur'];
const payload=()=>+S.cfg.viewer?[]:Object.entries(S.entries).filter(([,e])=>!e.sent).map(([date,e])=>({date,...e,...month(cyc(date)),cycle:cyc(date)}));
const put=async()=>{await store('readwrite',s=>s.put(S,'state'));await store('readwrite',s=>s.put({url:S.cfg.url,key:S.cfg.key,entries:payload()},'outbox'));
navigator.serviceWorker?.ready.then(r=>r.sync?.register('send')).catch(()=>{})};
function modal(text,{input,cancel,key,forgot}={}){return new Promise(res=>{$('fg').hidden=!forgot;$('fg').textContent=t('forgot');$('fg').onclick=()=>end('__forgot');$('msg').textContent=text;$('ask').hidden=!input;$('ask').value='';$('ask').type='password';extras();$('ask').inputMode=key?'text':'numeric';$('ask').placeholder=key?'AR-xxxxxxxx':'••••';const eb=$('ask').nextSibling;eb.textContent='👁';$('ask').parentElement.hidden=!input;$('no').hidden=!cancel;
$('yes').textContent=cancel?t('yes'):t('ok');$('no').textContent=t('no');$('modal').style.display='grid';
const end=v=>{$('modal').style.display='none';res(v)};$('yes').onclick=()=>end(input?$('ask').value:true);$('no').onclick=()=>end(false)})}
let tries=0;
async function auth(){const p=await modal(t('pin'),{input:1,cancel:1,forgot:1});if(p==='__forgot')return forgot();if(p===S.cfg.pin){tries=0;return true}if(p!==false)await modal(++tries>=3?t('admin'):t('wrong'));return false}
// Reset the PIN with the saved secret key (works offline, deletes nothing)
async function forgot(){if(!S.cfg.key){await modal(t('admin'));return false}const k=await modal(t('askkey'),{input:1,cancel:1,key:1});if(k===false)return false;
if(k.trim()!==S.cfg.key){await modal(++tries>=3?t('admin'):t('wrongkey'));return false}
const a=await modal(t('newpin'),{input:1,cancel:1});if(a===false)return false;const b=await modal(t('np2'),{input:1,cancel:1});if(b===false)return false;
if(!/^\d{4}$/.test(a)||a!==b){await modal(t('pinbad'));return false}S.cfg.pin=a;tries=0;await put();await modal(t('done'));return true}
const month=m=>S.months[m]||{rent:+S.cfg.rent,other:+S.cfg.other,rshare:+S.cfg.rshare};
// Cycles: the first one is cstart..cend, then monthly from the day after cend
const add=(d,n)=>{const[y,m,day]=d.split('-').map(Number);return iso(new Date(y,m-1+n,Math.min(day,new Date(y,m+n,0).getDate()),12))};
const shift=(d,n)=>{const x=new Date(d+'T12:00');x.setDate(x.getDate()+n);return iso(x)};
const MON='JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' ');
const dmy=d=>d?d.slice(8)+'-'+MON[d.slice(5,7)-1]+'-'+d.slice(2,4):'';
// Native date inputs follow the phone's locale, so show our own text over them
function deco(){extras();for(const i of document.querySelectorAll('#view input[type=date]')){
if(!i.parentElement.classList.contains('dw')){const w=document.createElement('span');w.className='dw';i.before(w);w.append(i,document.createElement('span'));}
const v=i.value?dmy(i.value)+' 📅':'📅';if(i.nextSibling.textContent!==v)i.nextSibling.textContent=v}}
function cycle(d){const{cstart:a,cend:b}=S.cfg;if(d>=a&&d<=b)return{key:a,start:a,end:b};
let base=a,n=-1;if(d>b){base=shift(b,1);n=0;while(add(base,n+1)<=d)n++}else while(add(base,n)>d)n--;
const start=add(base,n);return{key:start,start,end:n===-1?shift(a,-1):shift(add(base,n+1),-1)}}
const cyc=d=>cycle(d).key;
const unsent=()=>+S.cfg.viewer?0:Object.values(S.entries).filter(e=>!e.sent).length;
async function call(body){const r=await fetch(S.cfg.url,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({key:S.cfg.key,...body})});const j=await r.json();if(!j.ok)throw j;return j}
async function sync(){if(busy||!S.cfg.url||!navigator.onLine||(!unsent()&&!S.cfgDirty))return;busy=true;
try{const list=payload();const cfg=S.cfgDirty?Object.fromEntries(SHARED.map(k=>[k,S.cfg[k]])):undefined,j=await call({entries:list,cfg});if(j.cfgSaved)S.cfgDirty=false;
list.forEach(x=>{const e=S.entries[x.date];if(e.ts===x.ts)e.sent=true});await put();status()}catch(e){}busy=false}
function status(){if($('st'))$('st').textContent=unsent()?unsent()+' '+t('pending'):t('allsent')}
async function save(holiday){const extra=Math.max(Number($('extra').value)||0,0);const date=$('date').value,sale=holiday?0:Number($('sale').value);
if(invalid('extra')||invalid('buy')||!date||(!holiday&&$('sale').value==='')||!(sale>=0))return wrong();
if(S.entries[date]&&date!==now()&&!await auth())return;
if(!await modal((date>now()?t('future')+'\n':'')+t('confirm')+'\n'+dmy(date)+' : '+(holiday?t('holiday'):fmt(sale)),{cancel:1}))return;
const m=cyc(date);S.months[m]=month(m);
S.entries[date]={sale,holiday,extra,note:$('note').value.trim(),buy:Number($('buy').value)||0,pct:S.entries[date]?.pct??+S.cfg.pct,sent:false,ts:Date.now()};
bad=0;await put();render();sync();modal(t('done'))}
function missingDays(){const first=Object.keys(S.entries).sort()[0],out=[];if(!first)return out;
for(let d=new Date(first+'T12:00');iso(d)<now();d.setDate(d.getDate()+1))if(!S.entries[iso(d)])out.push(iso(d));return out}
// Reminder a day before, on the closing day, and after it until the report is opened
function reminder(){const d=now(),c=cycle(d);if(d===c.end)return['last',c.key];if(d===shift(c.end,-1))return['soon',c.key]}
let pulling=false;
async function pull(){if(pulling)return;pulling=true;try{await sync();const j=await call({action:'restore'});
const view=+S.cfg.viewer&&j.cfg;if(+S.cfg.viewer){if(view)SHARED.forEach(k=>{if(j.cfg[k]!==undefined)S.cfg[k]=j.cfg[k]});S.months={};for(const[d,e]of Object.entries(S.entries))if(e.sent)delete S.entries[d]}
for(const{date,sale,pct,rent,other,rshare,holiday,extra,note,buy}of j.entries){if(!+S.cfg.viewer&&S.entries[date]&&!S.entries[date].sent)continue;
S.entries[date]={sale,pct,holiday,extra,note,buy,sent:true,ts:Date.now()};S.months[cyc(date)]={rent,other,rshare}}
if(view)S.months[cyc(now())]={rent:+S.cfg.rent,other:+S.cfg.other,rshare:+S.cfg.rshare};
await put();render();await modal(t('done'))}catch(e){await modal(t('fail'))}pulling=false}
function home(){const rm=reminder();const d=now(),miss=missingDays().length;
$('view').innerHTML=`${rm?`<div class="note">📅 ${t(rm[0])} <button id="gen" style="min-height:40px;margin:4px 0">${t('gen')}</button></div>`:''}${miss?`<button class="alert" id="ms">⚠️ ${miss} ${t('fill')}</button>`:''}<div id="st"></div>
<label>${t('date')}<input id="date" type="date" value="${d}"></label>
<label>${t('sale')}<input id="sale" type="number" inputmode="decimal" min="0"></label>
<label>${t('extra')}<input id="extra" type="number" inputmode="decimal" min="0"></label>
<label>${t('buy')}<input id="buy" type="number" inputmode="decimal" min="0"></label>
<label>${t('note')}<input id="note" maxlength="60"></label>
<button id="go">${t('save')}</button><button class="alt" id="hol">${t('holiday')}</button><button class="alt" id="rep">${t('report')}</button>`;
$('view').insertAdjacentHTML('beforeend',`<button class="alt" id="live" title="${t('live')}" aria-label="${t('live')}">♻️</button>`);$('live').onclick=pull;
if(+S.cfg.viewer){$('view').querySelectorAll('label,#go,#hol,#ms,.note,#st').forEach(x=>x.remove());$('rep').onclick=()=>{screen='report';render()};return}
const load=()=>{const e=S.entries[$('date').value];$('sale').value=e?.sale??'';$('extra').value=e?.extra||'';$('note').value=e?.note||'';$('buy').value=e?.buy||''};load();status();
$('date').onchange=load;$('go').onclick=()=>save(false);$('hol').onclick=()=>save(true);$('rep').onclick=()=>{screen='report';render()};
if(rm)$('gen').onclick=()=>{screen='report';report(rm[1])};
if(miss)$('ms').onclick=()=>{screen='missing';render()}}
function missing(){const days=missingDays();
$('view').innerHTML=`<table class="xl"><tr><th style="width:30%">${t('date')}</th><th>${t('sale')}</th><th>${t('exp')}</th><th style="width:18%">${t('hol')}</th></tr>
${days.map(d=>`<tr data-d="${d}"><td><bdi dir="ltr">${dmy(d)}</bdi></td><td><input class="s" type="number" inputmode="decimal" min="0"></td><td><input class="x" type="number" inputmode="decimal" min="0"></td><td><input class="h" type="checkbox"></td></tr>`).join('')}</table>
<button id="all">${t('all')}</button><button class="alt" id="bk">${t('back')}</button>`;
$('bk').onclick=back;$('all').onclick=async()=>{const list=[];
for(const tr of document.querySelectorAll('tr[data-d]')){const v=c=>tr.querySelector(c),s=v('.s').value,x=Number(v('.x').value)||0,h=v('.h').checked;
if(s===''&&!h){if(x)return wrong();continue}if(x<0||(!h&&!(Number(s)>=0)))return wrong();
list.push([tr.dataset.d,{sale:h?0:Number(s),holiday:h,extra:x}])}
if(!list.length)return modal(t('bad'));if(!await modal(t('sure')+' ('+list.length+')',{cancel:1}))return;
for(const[d,e]of list){S.months[cyc(d)]=month(cyc(d));S.entries[d]={...e,pct:+S.cfg.pct,sent:false,ts:Date.now()}}
await put();back();sync();modal(t('done'))}}
function totals(m){const es=Object.entries(S.entries).filter(([d])=>cyc(d)===m),c=month(m);
const sales=es.reduce((a,[,e])=>a+e.sale,0),gross=es.reduce((a,[,e])=>a+e.sale*e.pct/100,0),extra=es.reduce((a,[,e])=>a+(e.extra||0),0),net=gross-c.rent-c.other-extra,share=net*c.rshare/100;
const{start,end}=cycle(m),miss=[];
for(let d=start;d<=end&&d<now();d=shift(d,1))if(!S.entries[d])miss.push(d);
const hol=es.filter(([,e])=>e.holiday).length;
const buy=es.reduce((a,[,e])=>a+(e.buy||0),0);return{net,miss,raw:[m,dmy(start)+' → '+dmy(end),es.length-hol,hol,sales,gross,c.rent,c.other,extra,net,share,net-share,buy],
detail:es.filter(([,e])=>e.extra||e.note).sort().map(([d,e])=>[dmy(d),e.extra?fmt(e.extra):'-',e.note||'']),range:dmy(start)+' → '+dmy(end),rows:[['days',es.length-hol],['hdays',hol],['missing',miss.length],['sales',fmt(sales)],['gross',fmt(gross)],['rent',fmt(c.rent)],['other',fmt(c.other)],['daily',fmt(extra)],['net',fmt(net)],['runner',fmt(share),c.rshare],['inv',fmt(net-share),100-c.rshare],['purchase',fmt(buy)]]}}
function report(m=cyc(now())){const r=totals(m);if(cycle(m).end<=now()){S.seen=m;put()}
const list=[...new Set([cyc(now()),m,...Object.keys(S.entries).map(cyc)])].sort().reverse();
$('view').innerHTML=`<label>${t('month')}<select id="m" dir="ltr">${list.map(k=>`<option value="${k}"${k===m?' selected':''}>${dmy(k)} → ${dmy(cycle(k).end)}</option>`).join('')}</select></label>${r.net<0?`<p class="note">${t('loss')}</p>`:''}
<table>${r.rows.map(([k,v,p])=>`<tr><td>${t(k)}${p===undefined?'':' ('+p+'%)'}</td><td>${v}</td></tr>`).join('')}</table>${r.miss.length?`<p class="note">${t('missing')}: <bdi dir="ltr">${r.miss.join(', ')}</bdi></p>`:''}<button id="pdf">${t('pdf')}</button><hr><b>${t('bulk')}</b>${['from','to'].map((k,n)=>`<label>${t(k)}<select dir="ltr" id="${k}">${[...list].reverse().map((c,i)=>`<option value="${c}"${i===(n?list.length-1:0)?' selected':''}>${dmy(c)} → ${dmy(cycle(c).end)}</option>`).join('')}</select></label>`).join('')}<button id="bulk">${t('bpdf')}</button><button class="alt" id="bk">${t('back')}</button>`;
$('m').onchange=()=>report($('m').value);$('pdf').onclick=async()=>share(await draw(r),'report-'+m+'.pdf');
$('bulk').onclick=async()=>{const[a,b]=[$('from').value,$('to').value].sort(),keys=[...list].reverse().filter(k=>k>=a&&k<=b),all=keys.map(totals);
const sum=i=>all.reduce((s,x)=>s+x.raw[i],0),rows=[['days',sum(2)],['hdays',sum(3)],...['sales','gross','rent','other','daily','net','runner','inv'].map((k,i)=>[k,fmt(sum(i+4))]),['purchase',fmt(sum(12))]];
let pages=await draw({rows,detail:[],range:dmy(a)+' → '+dmy(cycle(b).end)},t('total'));for(const x of all)pages=pages.concat(await draw(x));share(pages,'bulk-report.pdf')};$('bk').onclick=back}
// Draw report pages on a canvas (so Urdu renders), then wrap the JPEGs in a minimal PDF
async function draw(r,title){const c=document.createElement('canvas');c.width=1240;c.height=1754;const x=c.getContext('2d'),rtl=+S.cfg.lang===0,pages=[];
const blank=()=>{x.fillStyle='#fff';x.fillRect(0,0,1240,1754);x.fillStyle='#14241f';x.direction='ltr';x.textAlign='center'};
blank();const img=new Image();img.src=LOGO;await img.decode();x.drawImage(img,500,30,240,240);
x.font='bold 56px sans-serif';x.fillText(S.cfg.name+(title?' - '+title:''),620,330,1140);x.font='36px sans-serif';x.fillText(r.range,620,390);x.font='40px sans-serif';
const a=rtl?1140:100,b=rtl?100:1140;
r.rows.forEach(([k,v,p],i)=>{const y=490+i*105;x.direction=rtl?'rtl':'ltr';x.textAlign='start';x.fillText(t(k)+(p===undefined?'':' ('+p+'%)'),a,y);x.direction='ltr';x.textAlign=rtl?'left':'right';x.fillText(String(v),b,y);x.fillRect(100,y+35,1040,1)});
pages.push(c.toDataURL('image/jpeg',.92));
if(r.detail.length){blank();x.font='bold 40px sans-serif';x.fillText(t('daily')+' : '+r.range,620,90);
const h=Math.min(56,1540/(r.detail.length+1));x.font=Math.round(h*.55)+'px sans-serif';x.textAlign='left';x.strokeStyle='#777';
[[t('date').split(' (')[0],t('exp'),t('note')],...r.detail].forEach((row,i)=>{const y=130+i*h;[[60,220],[280,220],[500,680]].forEach(([l,w],k)=>{x.strokeRect(l,y,w,h);x.fillText(row[k],l+10,y+h*.7,w-20)})});
pages.push(c.toDataURL('image/jpeg',.92))}return pages}
async function share(pages,name){const d='q 595 0 0 842 0 0 cm /I Do Q',objs=['<</Type/Catalog/Pages 2 0 R>>',`<</Type/Pages/Kids[${pages.map((_,i)=>3+i*3+' 0 R').join(' ')}]/Count ${pages.length}>>`];
pages.forEach((u,i)=>{const n=3+i*3,jpg=atob(u.split(',')[1]);objs.push(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</I ${n+1} 0 R>>>>/Contents ${n+2} 0 R>>`,
`<</Type/XObject/Subtype/Image/Width 1240/Height 1754/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jpg.length}>>stream\n${jpg}\nendstream`,`<</Length ${d.length}>>stream\n${d}\nendstream`)});
let p='%PDF-1.4\n';const at=objs.map((o,i)=>{const n=p.length;p+=`${i+1} 0 obj\n${o}\nendobj\n`;return n}),xr=p.length;
p+=`xref\n0 ${objs.length+1}\n0000000000 65535 f \n${at.map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')}trailer\n<</Size ${objs.length+1}/Root 1 0 R>>\nstartxref\n${xr}\n%%EOF`;
const file=new File([Uint8Array.from(p,ch=>ch.charCodeAt(0))],name,{type:'application/pdf'});
if(navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file]});return}catch(e){if(e.name==='AbortError')return}}
const l=document.createElement('a');l.href=URL.createObjectURL(file);l.download=name;l.click()}
const span=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5)+1;
const rangeText=()=>{const a=$('f_cstart').value,b=$('f_cend').value;$('range').textContent='📅 '+dmy(a)+' → '+dmy(b)+' ('+span(a,b)+' '+t('dn')+')'};
function picker(){let a=$('f_cstart').value,b=$('f_cend').value,second=false,mon=a.slice(0,7)+'-01';
const o=document.createElement('div');o.id='cal';document.body.append(o);
const draw=()=>{const[y,m]=mon.split('-').map(Number),lead=(new Date(y,m-1,1).getDay()+6)%7,len=new Date(y,m,0).getDate();
o.innerHTML=`<div dir="ltr"><p><b>${dmy(a)} → ${dmy(b)}</b><br>${span(a,b)} ${t('dn')} · ${t(second?'pend':'pstart')}</p><section><button data-n="-1">‹</button><b>${MON[m-1]} ${y}</b><button data-n="1">›</button></section>
<div class="g">${['Mo','Tu','We','Th','Fr','Sa','Su'].map(w=>`<small>${w}</small>`).join('')}${'<i></i>'.repeat(lead)}${Array.from({length:len},(_,i)=>{const d=mon.slice(0,8)+String(i+1).padStart(2,'0');return`<button data-d="${d}" class="${d===a||d===b?'edge':d>a&&d<b?'in':''}">${i+1}</button>`}).join('')}</div>
<button id="cok">${t('ok')}</button><button class="alt" id="cno">${t('back')}</button></div>`;
o.querySelectorAll('[data-n]').forEach(x=>x.onclick=()=>{mon=add(mon,+x.dataset.n);draw()});
o.querySelectorAll('[data-d]').forEach(x=>x.onclick=()=>{const d=x.dataset.d;if(second&&d>a){b=d;second=false}else{a=d;b=shift(add(d,1),-1);second=true}draw()});
$('cok').onclick=()=>{$('f_cstart').value=a;$('f_cend').value=b;o.remove();rangeText()};$('cno').onclick=()=>o.remove()};draw()}
function settings(){const c=S.cfg,f=(k,type='number')=>`<label>${t(k)}<input id="f_${k}" type="${type}"></label>`;
$('view').innerHTML=`<label>${t('lang')}<select id="f_lang"><option value="0">اردو</option><option value="1">Roman Urdu</option><option value="2">English</option></select></label>
<label>${t('mode')}<select id="f_viewer"><option value="0">${t('mentry')}</option><option value="1">${t('mview')}</option></select></label>${f('name','text')}<label>${t('range')}</label><button type="button" class="alt" id="range" dir="ltr"></button><input type="hidden" id="f_cstart"><input type="hidden" id="f_cend">${f('pct')}${f('rent')}${f('other')}${f('rshare')}${f('ishare')}${f('cur','text')}${f('url','url')}${f('key','password')}${f('np','password')}${f('np2','password')}
<button id="ss">${t('set')}</button><button class="alt" id="rs">${t('restore')}</button><button class="alt" id="cl">${t('clear')}</button><button class="bad" id="ar">${t('areset')}</button><button class="bad" id="rt">${t('reset')}</button><button class="alt" id="bk">${t('back')}</button>`;
const keys=['lang','viewer','name','cstart','cend','pct','rent','other','rshare','cur','url','key'];keys.forEach(k=>$('f_'+k).value=c[k]);$('f_ishare').value=100-c.rshare;
const clamp=v=>Math.min(Math.max(+v||0,0),100);$('f_rshare').oninput=()=>$('f_ishare').value=100-clamp($('f_rshare').value);$('f_ishare').oninput=()=>$('f_rshare').value=100-clamp($('f_ishare').value);
$('range').onclick=picker;rangeText();
$('ss').onclick=async()=>{S.cfgDirty=true;const s=$('f_cstart').value,e=$('f_cend').value;if(!s||!e||e<=s||e>shift(s,62))return modal(t('cbad'));const np=$('f_np').value,np2=$('f_np2').value;if(np||np2){if(!/^\d{4}$/.test(np)||np!==np2)return modal(t('pinbad'));c.pin=np}keys.forEach(k=>{const v=$('f_'+k).value.trim();c[k]=['name','cstart','cend','cur','url','key'].includes(k)?v||(k==='name'?c.name:''):Math.max(+v||0,0)});c.pct=Math.min(c.pct,100);c.rshare=Math.min(c.rshare,100);
const m=cyc(now());S.months[m]={rent:c.rent,other:c.other,rshare:c.rshare};for(const[d,e]of Object.entries(S.entries))if(cyc(d)===m){e.sent=false;e.ts=Date.now()}
await put();back();sync()};
$('rs').onclick=pull;
$('cl').onclick=async()=>{if(!await modal(t('sure'),{cancel:1}))return;for(const[d,e]of Object.entries(S.entries))if(e.sent&&cyc(d)!==cyc(now()))delete S.entries[d];await put();modal(t('done'))};
$('ar').onclick=async()=>{const key=await modal(t('askkey'),{input:1,cancel:1,key:1});if(!key||!await modal(t('asure'),{cancel:1}))return;
try{const j=await call({key,action:'adminReset'});if(!j.reset)throw j;S.entries={};S.months={};await put();modal(t('done'))}catch(e){modal(t('fail'))}};
$('rt').onclick=async()=>{if(!await modal((unsent()?unsent()+' '+t('lose')+'\n':'')+t('sure'),{cancel:1}))return;await store('readwrite',s=>s.clear());location.reload()};
$('bk').onclick=back}
function back(){screen='home';render()}
function render(){const h=document.documentElement;h.dataset.theme=S.cfg.theme;$('theme').textContent=S.cfg.theme==='dark'?'☀️':'🌙';$('logo').src=LOGO;$('lg').value=S.cfg.lang;h.lang=+S.cfg.lang===2?'en':'ur';h.dir=+S.cfg.lang===0?'rtl':'ltr';$('title').textContent=document.title=S.cfg.name;({home,report,settings,missing,notes})[screen]()}
(async()=>{db=await idb();const old=await store('readonly',s=>s.get('state'));if(old)S={...old,cfg:{...S.cfg,...old.cfg}};
const day=String(S.cfg.start||15).padStart(2,'0');
if(!S.cfg.cstart){const a=now().slice(0,8)+day;S.cfg.cstart=a>now()?add(a,-1):a;S.cfg.cend=shift(add(S.cfg.cstart,1),-1)}
if(!S.cfg.cur)S.cfg.cur='PKR';
if(S.cfg.name==='AR MEDICAL SHOP')S.cfg.name='AR MEDICAL STORE';
if((S.ver||1)<VER){Object.values(S.entries).forEach(e=>e.sent=false);S.ver=VER;S.cfgDirty=true;if(old)await put()}
for(const k of Object.keys(S.months))if(k.length===7){S.months[k+'-'+day]=S.months[k];delete S.months[k]}
while(!S.cfg.pin){const p=await modal(t('newpin'),{input:1});if(/^\d{4}$/.test(p)){S.cfg.pin=p;await put();screen='settings'}}
new MutationObserver(deco).observe($('view'),{childList:true,subtree:true});$('view').addEventListener('change',deco);
render();sync();navigator.storage?.persist?.();
$('lg').onchange=async()=>{const s=$('sale')?.value,x=$('extra')?.value,d=$('date')?.value,n=$('note')?.value,y=$('buy')?.value;S.cfg.lang=+$('lg').value;await put();render();
if(screen==='home'){$('date').value=d||now();$('sale').value=s??'';$('extra').value=x??'';$('note').value=n??'';$('buy').value=y??''}};
$('bell').onclick=()=>{screen='notes';render()};
if(S.news!==VER){await news();S.news=VER;await put()}$('bell').hidden=false;
$('logo').parentElement.onclick=back;
let sx=null,sy=0;document.addEventListener('touchstart',e=>{sx=e.target.closest('input,select,.card,.xl,#cal,#modal')?null:e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
document.addEventListener('touchend',e=>{if(sx===null||screen==='home')return;const c=e.changedTouches[0];if(Math.abs(c.clientX-sx)>80&&Math.abs(c.clientY-sy)<60)back();sx=null},{passive:true});
$('theme').onclick=async()=>{S.cfg.theme=S.cfg.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=S.cfg.theme;$("theme").textContent=S.cfg.theme==="dark"?"☀️":"🌙";await put()};
$('gear').onclick=async()=>{if(await auth()){screen='settings';render()}};
addEventListener('online',sync);document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(screen==='home'&&!$('sale').value&&!$('extra').value&&!$('note')?.value&&!$('buy')?.value)render();sync()}});
if('serviceWorker'in navigator){const had=navigator.serviceWorker.controller;navigator.serviceWorker.register('sw.js');navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!$('sale')?.value)location.reload()})}})();
