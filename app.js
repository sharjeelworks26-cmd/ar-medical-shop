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
fail:['نہیں ہو سکا۔ انٹرنیٹ، لنک اور کلید دیکھیں۔','Nahi ho saka. Net, link aur key check karein.','Failed. Check internet, link and key.']};
let S={cfg:{name:'AR MEDICAL SHOP',lang:0,pct:10,rent:0,other:0,rshare:60,cur:'',pin:'',url:'',key:''},entries:{},months:{}},db,busy=false,screen='home';
const $=id=>document.getElementById(id),t=k=>T[k][S.cfg.lang];
const iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),now=()=>iso(new Date());
const fmt=n=>(S.cfg.cur?S.cfg.cur+' ':'')+Math.round(n).toLocaleString('en-US');
const idb=()=>new Promise((ok,no)=>{const r=indexedDB.open('shop',1);r.onupgradeneeded=()=>r.result.createObjectStore('s');r.onsuccess=()=>ok(r.result);r.onerror=no});
const store=(mode,f)=>new Promise((ok,no)=>{const x=db.transaction('s',mode),r=f(x.objectStore('s'));x.oncomplete=()=>ok(r.result);x.onerror=no});
const put=()=>store('readwrite',s=>s.put(S,'state'));
function modal(text,{input,cancel}={}){return new Promise(res=>{$('msg').textContent=text;$('ask').hidden=!input;$('ask').value='';$('no').hidden=!cancel;
$('yes').textContent=cancel?t('yes'):t('ok');$('no').textContent=t('no');$('modal').style.display='grid';
const end=v=>{$('modal').style.display='none';res(v)};$('yes').onclick=()=>end(input?$('ask').value:true);$('no').onclick=()=>end(false)})}
async function auth(){const p=await modal(t('pin'),{input:1,cancel:1});if(p===S.cfg.pin)return true;if(p!==false)await modal(t('wrong'));return false}
const month=m=>S.months[m]||{rent:+S.cfg.rent,other:+S.cfg.other,rshare:+S.cfg.rshare};
// Cycle: 15th to the 14th of next month, named by the month it starts in
const cyc=d=>{const[y,m,day]=d.split('-').map(Number);return iso(new Date(y,m-(day<15?2:1),15)).slice(0,7)};
const unsent=()=>Object.values(S.entries).filter(e=>!e.sent).length;
async function call(body){const r=await fetch(S.cfg.url,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({key:S.cfg.key,...body})});const j=await r.json();if(!j.ok)throw j;return j}
async function sync(){if(busy||!S.cfg.url||!navigator.onLine||!unsent())return;busy=true;
try{const list=Object.entries(S.entries).filter(([,e])=>!e.sent).map(([date,e])=>({date,...e,...month(cyc(date))}));
await call({entries:list});list.forEach(x=>{const e=S.entries[x.date];if(e.ts===x.ts)e.sent=true});await put();status()}catch(e){}busy=false}
function status(){if($('st'))$('st').textContent=unsent()?unsent()+' '+t('pending'):t('allsent')}
async function save(holiday){const date=$('date').value,sale=holiday?0:Number($('sale').value);
if(!date||date>now()||(!holiday&&$('sale').value==='')||!(sale>=0))return modal(t('bad'));
if(S.entries[date]&&date!==now()&&!await auth())return;
if(!await modal(t('confirm')+'\n'+date+' : '+(holiday?t('holiday'):fmt(sale)),{cancel:1}))return;
const m=cyc(date);S.months[m]=month(m);
S.entries[date]={sale,holiday,pct:S.entries[date]?.pct??+S.cfg.pct,sent:false,ts:Date.now()};
await put();render();sync();modal(t('done'))}
function home(){const y=new Date();y.setDate(y.getDate()-1);const yd=iso(y),d=now(),miss=Object.keys(S.entries).some(k=>k<yd)&&!S.entries[yd];
$('view').innerHTML=`<div id="st"></div>${miss?`<button class="alt" id="yd">${t('yday')}</button>`:''}
<label>${t('today')}<input id="sale" type="number" inputmode="decimal" min="0" value="${S.entries[d]?.sale??''}"></label>
<label>${t('other_day')}<input id="date" type="date" max="${d}" value="${d}"></label>
<button id="go">${t('save')}</button><button class="alt" id="hol">${t('holiday')}</button><button class="alt" id="rep">${t('report')}</button>`;
status();$('go').onclick=()=>save(false);$('hol').onclick=()=>save(true);$('rep').onclick=()=>{screen='report';render()};
$('date').onchange=()=>$('sale').value=S.entries[$('date').value]?.sale??'';
if(miss)$('yd').onclick=()=>{$('date').value=yd;$('sale').value='';$('sale').focus()}}
function totals(m){const es=Object.entries(S.entries).filter(([d])=>cyc(d)===m),c=month(m);
const sales=es.reduce((a,[,e])=>a+e.sale,0),gross=es.reduce((a,[,e])=>a+e.sale*e.pct/100,0),net=gross-c.rent-c.other,share=net*c.rshare/100;
const[Y,M]=m.split('-').map(Number),end=iso(new Date(Y,M,14)),miss=[];
for(let d=new Date(Y,M-1,15);iso(d)<=end&&iso(d)<now();d.setDate(d.getDate()+1))if(!S.entries[iso(d)])miss.push(iso(d));
const hol=es.filter(([,e])=>e.holiday).length;
return{net,miss,range:iso(new Date(Y,M-1,15))+' → '+end,rows:[['days',es.length-hol],['hdays',hol],['missing',miss.length],['sales',fmt(sales)],['gross',fmt(gross)],['rent',fmt(c.rent)],['other',fmt(c.other)],['net',fmt(net)],['runner',fmt(share),c.rshare],['inv',fmt(net-share),100-c.rshare]]}}
function report(m=cyc(now())){const r=totals(m);
$('view').innerHTML=`<label>${t('month')}<input id="m" type="month" value="${m}"></label>${r.net<0?`<p class="note">${t('loss')}</p>`:''}
<p dir="ltr">${r.range}</p><table>${r.rows.map(([k,v,p])=>`<tr><td>${t(k)}${p===undefined?'':' ('+p+'%)'}</td><td>${v}</td></tr>`).join('')}</table>${r.miss.length?`<p class="note">${t('missing')}: <bdi dir="ltr">${r.miss.join(', ')}</bdi></p>`:''}<button id="pdf">${t('pdf')}</button><button class="alt" id="bk">${t('back')}</button>`;
$('m').onchange=()=>report($('m').value||m);$('pdf').onclick=()=>pdf(m,r);$('bk').onclick=back}
// One-page PDF: draw on a canvas (so Urdu renders), wrap the JPEG in a minimal PDF
async function pdf(m,r){const c=document.createElement('canvas');c.width=1240;c.height=1754;const x=c.getContext('2d'),rtl=S.cfg.lang===0;
x.fillStyle='#fff';x.fillRect(0,0,1240,1754);x.fillStyle='#14241f';x.direction=rtl?'rtl':'ltr';
const a=rtl?1140:100,b=rtl?100:1140;x.textAlign='start';x.font='bold 56px sans-serif';x.fillText(S.cfg.name,a,130);x.font='36px sans-serif';x.direction='ltr';x.textAlign=rtl?'right':'left';x.fillText(r.range,a,200);x.font='40px sans-serif';
r.rows.forEach(([k,v,p],i)=>{const y=300+i*110;x.direction=rtl?'rtl':'ltr';x.textAlign='start';x.fillText(t(k)+(p===undefined?'':' ('+p+'%)'),a,y);x.direction='ltr';x.textAlign=rtl?'left':'right';x.fillText(String(v),b,y);x.fillRect(100,y+35,1040,1)});
const jpg=atob(c.toDataURL('image/jpeg',.92).split(',')[1]),draw='q 595 0 0 842 0 0 cm /I Do Q';
const objs=['<</Type/Catalog/Pages 2 0 R>>','<</Type/Pages/Kids[3 0 R]/Count 1>>','<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</I 4 0 R>>>>/Contents 5 0 R>>',
`<</Type/XObject/Subtype/Image/Width 1240/Height 1754/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jpg.length}>>stream\n${jpg}\nendstream`,`<</Length ${draw.length}>>stream\n${draw}\nendstream`];
let p='%PDF-1.4\n';const at=objs.map((o,i)=>{const n=p.length;p+=`${i+1} 0 obj\n${o}\nendobj\n`;return n}),xr=p.length;
p+=`xref\n0 6\n0000000000 65535 f \n${at.map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')}trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n${xr}\n%%EOF`;
const file=new File([Uint8Array.from(p,ch=>ch.charCodeAt(0))],`report-${m}.pdf`,{type:'application/pdf'});
if(navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file]});return}catch(e){if(e.name==='AbortError')return}}
const l=document.createElement('a');l.href=URL.createObjectURL(file);l.download=file.name;l.click()}
function settings(){const c=S.cfg,f=(k,type='number')=>`<label>${t(k)}<input id="f_${k}" type="${type}"></label>`;
$('view').innerHTML=`<label>${t('lang')}<select id="f_lang"><option value="0">اردو</option><option value="1">Roman Urdu</option><option value="2">English</option></select></label>
${f('name','text')}${f('pct')}${f('rent')}${f('other')}${f('rshare')}${f('cur','text')}${f('url','url')}${f('key','text')}
<button id="ss">${t('set')}</button><button class="alt" id="rs">${t('restore')}</button><button class="alt" id="cl">${t('clear')}</button><button class="bad" id="rt">${t('reset')}</button><button class="alt" id="bk">${t('back')}</button>`;
const keys=['lang','name','pct','rent','other','rshare','cur','url','key'];keys.forEach(k=>$('f_'+k).value=c[k]);
$('ss').onclick=async()=>{keys.forEach(k=>{const v=$('f_'+k).value.trim();c[k]=['name','cur','url','key'].includes(k)?v||(k==='name'?c.name:''):Math.max(+v||0,0)});c.pct=Math.min(c.pct,100);c.rshare=Math.min(c.rshare,100);
const m=cyc(now());S.months[m]={rent:c.rent,other:c.other,rshare:c.rshare};for(const[d,e]of Object.entries(S.entries))if(cyc(d)===m){e.sent=false;e.ts=Date.now()}
await put();back();sync()};
$('rs').onclick=async()=>{try{const j=await call({action:'restore'});for(const{date,sale,pct,rent,other,rshare,holiday}of j.entries){if(S.entries[date]&&!S.entries[date].sent)continue;
S.entries[date]={sale,pct,holiday,sent:true,ts:Date.now()};S.months[cyc(date)]={rent,other,rshare}}await put();modal(t('done'))}catch(e){modal(t('fail'))}};
$('cl').onclick=async()=>{if(!await modal(t('sure'),{cancel:1}))return;for(const[d,e]of Object.entries(S.entries))if(e.sent&&cyc(d)!==cyc(now()))delete S.entries[d];await put();modal(t('done'))};
$('rt').onclick=async()=>{if(!await modal((unsent()?unsent()+' '+t('lose')+'\n':'')+t('sure'),{cancel:1}))return;await store('readwrite',s=>s.clear());location.reload()};
$('bk').onclick=back}
function back(){screen='home';render()}
function render(){const h=document.documentElement;h.lang=S.cfg.lang===2?'en':'ur';h.dir=S.cfg.lang===0?'rtl':'ltr';$('title').textContent=document.title=S.cfg.name;({home,report,settings})[screen]()}
(async()=>{db=await idb();const old=await store('readonly',s=>s.get('state'));if(old)S=old;
while(!S.cfg.pin){const p=await modal(t('newpin'),{input:1});if(/^\d{4}$/.test(p)){S.cfg.pin=p;await put();screen='settings'}}
render();sync();navigator.storage?.persist?.();
$('gear').onclick=async()=>{if(await auth()){screen='settings';render()}};
addEventListener('online',sync);document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(screen==='home'&&!$('sale').value)render();sync()}});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js')})();
