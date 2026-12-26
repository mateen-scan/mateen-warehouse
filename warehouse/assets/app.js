const VER=37;
/* جهاز عليه نسخة قديمة من تطبيق المسح يفتح له صفحة غلط أول مرة: نحدّث ونعيد الفتح لحالنا */
if(!document.documentElement.dataset.wh){let n=0;try{n=+sessionStorage.getItem('whfix')||0;sessionStorage.setItem('whfix',n+1)}catch(e){n=9}
 if(n<4)(async()=>{try{for(const r of await navigator.serviceWorker.getRegistrations())await r.unregister();for(const k of await caches.keys())if(k.startsWith('mateen-warehouse-'))await caches.delete(k)}catch(e){}location.reload()})();
 throw new Error('reopen')}
try{sessionStorage.removeItem('whfix')}catch(e){}
/* ===== مستودع متين — المنطق المشترك لكل النماذج ===== */
let L='ar';
const T={
 appName:['مستودع متين','Mateen Warehouse'], wms:['نظام إدارة مستودع المصنع','Factory warehouse management'],
 enterPin:['أدخل رمز الدخول','Enter access code'], enter:['دخول','Sign in'],
 wrongPin:['رمز غير صحيح','Wrong code'], pin4:['أدخل الرمز المكوّن من 6 أرقام','Enter the 6-digit code'],
 internal:['نظام داخلي — مصنع متين للصناعات الخشبية','Internal — Mateen Wood Industries'],
 navHome:['الرئيسية','Home'], navMoves:['الحركات','Movements'], navStock:['المخزون','Inventory'],
 welcome:['أهلاً بك 👋','Welcome 👋'], todaySum:['ملخص مستودع متين','Mateen warehouse summary'],
 totalItems:['إجمالي الأصناف','Total items'], itemsStored:['أصناف المستودع','Stored items'],
 movesToday:['عدد الحركات','Movements'], uncounted:['غير محسوب','Uncounted'],
 uncountedItems:['أصناف غير محسوبة','Uncounted items'], racks:['الأرفف','ROFF'],
 repShort:['التقارير','Reports'], scanShort:['مسح','Scan'],
 recvBig:['تسجيل استلام','Receive items'], issueBig:['تسجيل صرف','Issue items'],
 lastMoves:['آخر الحركات','Recent movements'], whMoves:['حركات المستودع','Warehouse movements'],
 viewAll:['عرض الكل','View all'],
 time:['الوقت','Time'], typeL:['النوع','Type'], item:['الصنف','Item'], party:['الجهة','Party'], qty:['الكمية','Qty'],
 docNo:['رقم المستند','Doc no.'], rcv:['استلام','Receive'], iss:['صرف','Issue'],
 movesLog:['سجل الحركات','Movement log'],
 all:['الكل','All'], searchMove:['ابحث بالصنف أو الجهة أو رقم المستند','Search item, party or doc'],
 itemLbl:['الصنف','Item'], qtyLbl:['الكمية','Quantity'], rack:['الرف','ROFF'],
 supplier:['الجهة الموردة','Supplying party'], beneficiary:['الجهة المستفيدة','Receiving party'],
 confirm:['تأكيد الحركة','Confirm'], summary:['ملخص الصنف','Item summary'],
 curBal:['الرصيد الحالي','Current balance'], afterBal:['الرصيد بعد الحركة','Balance after'],
 name:['الاسم','Name'], codeL:['الكود','Code'],
 pickItem:['اختر الصنف.','Choose an item.'], needParty:['اكتب الجهة.','Enter the party.'],
 needQty:['اكتب كمية صحيحة أكبر من صفر.','Enter a quantity above zero.'],
 overBal:['الكمية أكبر من الرصيد المتاح','Quantity exceeds balance'],
 unknownBC:['الباركود المقروء غير مسجل في النظام: ','Barcode not registered: '],
 scanT:['مسح باركود الصنف','Scan item barcode'], scanHint:['وجّه الكاميرا على الملصق المربع','Point the camera at the label'],
 close:['إغلاق','Close'], camFail:['تعذّر فتح الكاميرا: ','Camera failed: '], camManual:[' — تقدر تختار الصنف يدوياً.',' — pick the item manually.'],
 docRcv:['مستند استلام','Receive note'], docIss:['مستند صرف','Issue note'],
 dateL:['التاريخ','Date'], print:['طباعة المستند','Print'], newMove2:['حركة جديدة','New movement'],
 stockGuide:['دليل المخزون','Inventory guide'], printLabels:['طباعة ملصقات الباركود','Print barcode labels'],
 tabItems:['الأصناف','Items'], tabShelves:['الأرفف','ROFF'], tabPallets:['الطبالي','Pallets'], tabCats:['التصنيفات','Categories'], tabCount:['الجرد','Count'], tabPrice:['التسعير','Pricing'], tabLabels:['<span class="wl">ملصقات </span>الباركود','Barcode<span class="wl"> labels</span>'],
 searchStock:['بحث بالاسم أو الكود أو الرف','Search name, code or ROFF'],
 countStat:['حالة الجرد','Count status'], countedL:['محسوب','Counted'],
 itemsN:['صنف','items'], balance:['الرصيد','Balance'], barcode:['الباركود','Barcode'],
 rackContents:['أصناف الرف','ROFF items'], noRack:['بدون رف','No ROFF'],
 searchCat:['بحث عن تصنيف','Search categories'], searchItem:['بحث عن صنف','Search items'],
 unitPrice:['سعر الوحدة (ر.س)','Unit price (SAR)'], savePrice:['حفظ السعر','Save price'],
 notPriced:['غير مسعّر','Not priced'], totVal:['القيمة الإجمالية','Total value'],
 priceSaved:['تم حفظ السعر','Price saved'], badPrice:['أدخل سعراً صحيحاً','Enter a valid price'],
 last2:['آخر حركتين','Last two movements'], itemBC:['باركود الصنف','Item barcode'],
 backItems:['→ الأصناف','→ Items'], category:['التصنيف','Category'],
 noMoves:['لا توجد حركات','No movements'], noRes:['لا توجد نتائج','No results'],
 moveSaved:['تم تسجيل الحركة','Movement recorded'],
 dark:['🌙 الوضع الداكن','🌙 Dark'], sunny:['☀️ الوضع الشمسي','☀️ Light'],
 logout:['⎋ قفل الشاشة','⎋ Lock'], sar:['ر.س','SAR'],
 selItem:['آخر صنف عليه حركة','Last moved item'], recRack:['الرف الموصى به','Recommended ROFF'],
 useRack:['استخدم هذا الرف','Use this ROFF'], freeSpace:['مساحة متاحة','Space available'],
 corridor:['ستاند أرفف','ROFF STAND'], helpT:['مركز متين للمساعدة','Mateen help center'],
 helpP:['تحتاج مساعدة في الجرد أو الباركود؟ تواصل مع الإدارة.','Need help? Contact management.'],
 updated:['محدّث','updated'], needsCount:['تحتاج جرد','needs count'],
 avgT:['متوسط زمن الصرف','Avg issue time'], searchWh:['ابحث في حركات المستودع','Search warehouse movements'],
 curBalShort:['الرصيد','Balance'], curRack:['الرف الحالي','Current ROFF'],
 whCard:['بطاقة المستودع','Warehouse card'], mainWh:['المستودع الرئيسي','Main warehouse'],
 inflow:['الوارد','Inbound'], outflow:['الصادر','Outbound'], flowTitle:['حركة المخزون','Stock flow'],
 welcomeBack:['أهلاً بعودتك،','Welcome back,'], manager:['مدير المستودع','Warehouse manager'],
 dash:['لوحة المستودع','Warehouse board'], todayPlan:['جدول اليوم','Today'],
 openLog:['فتح سجل الحركات','Open the log'], editPlan:['تعديل الجدول','Adjust'],
 daySummary:['ملخص اليوم','Today brief'], weeklyCount:['جدول الجرد الأسبوعي','Weekly count'],
 countRatio:['نسبة الجرد','Count ratio'], readMore:['اقرأ المزيد','Read more'],
 cats:['التصنيفات','Categories'], newest:['الأحدث','Newest'], mostMoved:['الأكثر حركة','Most moved'],
 latestItems:['أحدث الأصناف','Latest items'], myCat:['تصنيفي','My tag'],
 overview:['نظرة عامة','Overview'], monthly:['شهري','Monthly'],
 navReport:['التقارير','Reports'], repT:['تقرير الصرف الشهري','Monthly Issue Report'],
 repSub:['مصنع متين للصناعات الخشبية · نظام مستودع المصنع','Mateen Wood Industries · Factory Warehouse System'],
 monthW:['الشهر','Month'], fromTo:['من','From'], toW:['إلى','to'], issuedAt:['أصدر في','Issued at'],
 outMovesN:['حركة صرف','issue moves'], outPcs:['قطعة مصروفة','pieces issued'], destsN:['جهات مستفيدة','destinations'],
 whKeeper:['أمين المستودع','Warehouse keeper'], facMgr:['مدير المصنع','Factory manager'],
 noOut:['لا توجد حركات صرف في هذا الشهر','No issue moves in this month'],
 printRep:['طباعة التقرير','Print report'], totalAll:['الإجمالي','Total'],
 totMoves:['إجمالي الحركات','Total moves'], totPcs:['إجمالي القطع','Total pieces'],
 dailyIn:['الوارد اليومي','Daily inbound'], toProd:['الصرف للإنتاج','Issue to production'],
 countE3:['جرد الرف E3','Count ROFF E3'], arrange:['ترتيب ستاندات الأرفف','Arrange ROFF STANDS'],
 whMap:['مخطط المستودع','Warehouse map'], activeRack:['الرف النشط','Active ROFF'],
 scanPkg:['مسح الطرد','Scan package'], moveTo:['انقل إلى الرف','Move to ROFF'],
 whOverview:['نظرة عامة على المستودع','Warehouse overview'], lastUpd:['آخر تحديث','Last update'], countedItems:['أصناف محسوبة','Counted items']
};
const CAT_EN={'إكسسوارات وتشطيب':'Accessories & Finishing','غراء ومواد كيماوية':'Adhesives & Chemicals','حوامل وعلاقات وزوايا':'Brackets & Hangers','إضاءة وكهرباء':'Lighting & Electrical','براغي ومسامير ودبابيس':'Screws, Nails & Staples','مفصلات':'Hinges','أرجل وقواعد':'Legs & Bases','مينيفيكس وخوابير':'Minifix & Dowels','عرض ومتفرقات':'Showroom & Misc','سباكة ووصلات':'Plumbing & Fittings','سحّابات ومجاري':'Drawer Slides','تغليف ومستهلكات':'Packaging & Consumables','عدد وأدوات عامة':'Tools & Equipment'};
const UNIT_EN={'قطعة':'pcs','كراتين':'cartons','كراتين صغيرة':'small ctn','كراتين كبيرة':'large ctn','أطقم':'sets','كفر':'covers','حبة':'pcs','دبوس':'pins','علبة':'box','عبوة صالة':'refills','مشابك':'clips','لفة':'rolls','رول':'rolls','باكيت':'packets','عبوات':'packs','متر':'m','لامبا':'lamps','طقم':'sets','سحاب':'slides','لوح شيت':'sheets','—':'—'};
const t=k=>T[k]?T[k][L==='ar'?0:1]:k;
const iName=i=>L==='ar'?i.ar:i.en;
const iCat=c=>L==='ar'?c:(CAT_EN[c]||c);
const iUnit=u=>L==='ar'?u:(UNIT_EN[u]||u);

const USERS={
 radwan:{ar:'رضوان الرشيد',en:'Radwan Al-Rasheed',rar:'مدير المصنع',ren:'Factory manager',ini:'ر'},
 nawas:{ar:'نواس الأميري',en:'Nawaz Al-Amiri',rar:'مدير المصنع / أمين المستودع / مسؤول الوارد',ren:'Factory manager / Warehouse keeper / Receiving officer',ini:'ن'},
 ammar:{ar:'عمار أبو الخير',en:'Ammar Abu Al-Khair',rar:'مسؤول الصرف',ren:'Issuing officer',can:'out',ini:'ع'}
};
let ME=null;
/* عمار للصرف فقط، نواس ورضوان للاثنين */
const ROWGO=`<td class="rgo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></td>`;
const mayDo=ty=>{const c=(USERS[ME]||{}).can;return !c||c===ty};
function denied(ty){const k=ty==='in'?'nawas':'ammar',u=USERS[k];toast(ty==='in'?tr('الاستلام عند '+u.ar,'Receiving is handled by '+u.en):tr('الصرف عند '+u.ar,'Issuing is handled by '+u.en))}
const K_MOV='mtnw_moves', K_OK='mtnw_ok', K_PRC='mtnw_prices';
/* ITEMS = اللي انمسح وتسجل. ALL = تعريف كل الباركودات، عشان المسح يعرف الصنف ورفّه */
const ALL=[];const BY_CODE={}; ITEMS.forEach(i=>BY_CODE[i.c]=i);
const MEM={};
function load(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):(k in MEM?MEM[k]:d)}catch(e){return k in MEM?MEM[k]:d}}
function save(k,v){MEM[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
let MOVES=[],PRICES={};

const counted=i=>i.q!==null&&i.q!==undefined;
function balance(code){const it=BY_CODE[code];if(!it)return 0;let b=counted(it)?it.q:0;MOVES.forEach(m=>{if(m.code===code&&!m.x)b+=m.t==='in'?m.qty:-m.qty});return b}
function nextId(ty){const p=ty==='in'?'IN-':'OUT-';let mx=0;MOVES.forEach(m=>{if(m.t===ty){const n=parseInt(String(m.id).split('-')[1],10);if(n>mx)mx=n}});return p+String(mx+1).padStart(4,'0')}
const num=n=>(Math.round(n*100)/100).toLocaleString('en-US');
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad2=n=>String(n).padStart(2,'0');
const todayISO=()=>{const d=new Date();return d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate())};
const nowHM=()=>{const d=new Date();return pad2(d.getHours())+':'+pad2(d.getMinutes())};
const fmtD=iso=>{const p=String(iso).split('-');return p.length===3?`${p[2]}/${p[1]}/${p[0]}`:iso};
const todayDMY=()=>fmtD(todayISO());
const fmtT=s=>{const p=String(s||'').match(/^(\d{1,2}):(\d{2})/);return p?pad2(p[1]%12||12)+':'+p[2]+(p[1]<12?'\u00a0AM':'\u00a0PM'):String(s||'')};
setInterval(()=>document.querySelectorAll('[data-now]').forEach(e=>{const v=fmtT(nowHM());if(e.textContent!==v)e.textContent=v}),5000);
const balTxt=it=>{const b=balance(it.c);return counted(it)?(num(b)+(it.u&&it.u!=='—'?' '+iUnit(it.u):'')):t('uncounted')};
const toast=m=>{const e=document.getElementById('toast');if(!e)return;e.textContent=m;e.classList.add('show');clearTimeout(e._h);e._h=setTimeout(()=>e.classList.remove('show'),1800)};
const qrCell=c=>`<span class="qrbox" data-qr="MTN-${esc(c)}"></span>`;
const pillFor=ty=>ty==='in'?`<span class="pill in">${t('rcv')}</span>`:`<span class="pill out">${t('iss')}</span>`;

const S={page:'home',ft:'in',pre:'',doc:null,item:null,lf:'all',qm:'',day:'',tab:'items',qs:'',stat:'all',shelf:'A',std:'A',sv:'home',lv:'home',pv:'home',lb:'A',ql:'',cat:'',qc:'',qp:'',pf:'all',pcode:'',pbuf:'',rm:new Date().toISOString().slice(0,7)};
const navOf=p=>p==='home'?'home':(p==='stock'||p==='item'?'stock':(p==='report'?'report':'moves'));

function movesTable(rows){
 return rows.length?`<div class="tw"><table><thead><tr><th>${t('docNo')}</th><th>${t('time')}</th><th>${t('typeL')}</th><th>${t('item')}</th><th>${t('party')}</th><th>${t('qty')}</th></tr></thead><tbody>
 ${rows.map(m=>{const it=BY_CODE[m.code];return `<tr class="clk ${m.x?'mx':''}" data-doc="${esc(m.id)}"><td><span class="code">${esc(docNo(m.id))}</span></td><td><span class="code"><bdi dir="ltr">${fmtD(m.date)} · ${fmtT(m.tm)}</bdi></span></td><td>${m.x?`<span class="pill cxl">${tr('ملغاة','Cancelled')}</span>`:pillFor(m.t)}</td><td>${it?esc(iName(it)):esc(m.code)}${m.n>1?` <span class="mor">+${m.n-1}</span>`:''}</td><td class="muted">${esc(m.party)}${m.by?` <span class="mby">· ${esc(byName(m.by))}</span>`:''}</td><td><b class="num">${m.n>1?cntItems(m.n):num(m.qty)}</b></td></tr>`}).join('')}
 </tbody></table></div>`:`<div class="muted" style="text-align:center;padding:26px;font-weight:600">${t('noMoves')}</div>`;
}

/* مساعدات للنماذج */
const H={t,L:()=>L,esc,num,iName,iCat,iUnit,balance,counted,balTxt,fmtD,todayDMY,pillFor,movesTable,qrCell,cntItems:n=>cntItems(n),
 get ITEMS(){return ITEMS},get MOVES(){return MOVES},BY_CODE,
 stats(){return {sc:COUNTS.length,sn:SERIES.reduce((a,x)=>a+x.n,0),total:ITEMS.length,unc:ITEMS.filter(i=>!counted(i)).length,moves:docsOf(MOVES.filter(m=>!m.x)).length,
  racks:[...new Set(ITEMS.map(i=>i.sh))].filter(s=>s!=='—').length,
  inQty:MOVES.filter(m=>!m.x&&m.t==='in').reduce((s,m)=>s+m.qty,0),
  outQty:MOVES.filter(m=>!m.x&&m.t==='out').reduce((s,m)=>s+m.qty,0)}},
 latest(n){return docsOf(MOVES.filter(m=>!m.x)).reverse().slice(0,n).map(d=>Object.assign({},d.lines[0],{n:d.lines.length}))},
 lastItem(){const m=MOVES.filter(m=>!m.x).pop();return m?BY_CODE[m.code]:ITEMS[0]},
 topShelves(n){const sh=[...new Set(ITEMS.map(i=>i.sh))].filter(s=>s!=='—');return sh.map(s=>({s,n:ITEMS.filter(i=>i.sh===s).length})).sort((a,b)=>b.n-a.n).slice(0,n)},
 catList(n){const cs=[...new Set(ITEMS.map(i=>i.k))];return cs.slice(0,n)}
};

/* ===== الصفحات ===== */
const V={};
const MON_AR=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const MON_EN=['January','February','March','April','May','June','July','August','September','October','November','December'];
function monLabel(ym){const p=ym.split('-');return (L==='ar'?MON_AR:MON_EN)[+p[1]-1]+' '+p[0]}
function monDays(ym){const p=ym.split('-');return new Date(+p[0],+p[1],0).getDate()}
/* ===== اعتماد مدير المصنع: التوقيع والرمز محفوظان على جهازه فقط ===== */
const K_MGR='mtnw_mgr', K_APR='mtnw_approvals';
const tr=(a,e)=>L==='ar'?a:e;
/* 3 تقارير: صرف واستلام وجرد، وكل واحد له توقيعه */
const RT=()=>S.rt||'out',rkey=()=>S.rm+(RT()==='out'?'':'-'+RT());
const dIso=d=>/^\d{4}-/.test(d)?d:String(d).split('/').reverse().join('-');
const cntRows=ym=>PLACES.filter(x=>dIso(x.date).slice(0,7)===ym&&BY_CODE[x.c]).sort((a,b)=>a.p===b.p?(a.c<b.c?-1:1):a.p<b.p?-1:1);
const repStr=k=>{const ym=k.slice(0,7),ty=k.slice(8)||'out';return (ty==='cnt'?cntRows(ym).map(x=>JSON.stringify([x.p,x.c,x.q,x.u,x.n])):MOVES.filter(m=>!m.x&&m.t===ty&&m.date.slice(0,7)===ym).map(m=>JSON.stringify([m.id,m.code,m.qty,m.party,m.date]))).sort().join('\n')};
const sha=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].map(x=>x.toString(16).padStart(2,'0')).join('');
/* الصور والتواقيع في الشيت: ننزلها مرة لكل نسخة */
let FILES={},APRS=[],RKEY={};const FD={},FQ={},IMGOK=/^data:image\/(png|jpeg);base64,[A-Za-z0-9+\/=]+$/;
const quietNow=()=>ME&&!document.querySelector('.modal')&&S.page!=='form'&&!(document.activeElement&&document.activeElement.matches('input,select,textarea'));
function fileOf(k){const v=FILES[k];if(!v||v==='x')return '';const id=k+v;if(FD[id])return FD[id];
 if(!FQ[id])FQ[id]=api({a:'file',k}).then(o=>{if(IMGOK.test(o.d)){FD[k+o.v]=o.d;if(quietNow())render()}}).catch(()=>{setTimeout(()=>{delete FQ[id]},8000)});return ''}
function keyOf(ym){const t=repStr(ym),c=RKEY[ym];if(c&&c.t===t)return c.k;if(!c||c.w!==t){RKEY[ym]={w:t};sha(t).then(k=>{RKEY[ym]={t,k,w:t};if(quietNow())render()})}return null}
const SGN={
 nawas:{ar:'نواس الأميري',en:'Nawaz Al-Amiri',btn:['وقّع باسم نواس','Sign as Nawaz']},
 radwan:{ar:'رضوان الرشيد',en:'Radwan Al-Rasheed',btn:['وقّع باسم رضوان الرشيد','Sign as Radwan Al-Rasheed']}
};
function signSlot(who,ym){
 const w=SGN[who],ap=APRS.find(x=>x.ym===ym&&x.by===who),k=ap&&keyOf(ym);
 if(ap&&(k===null||k===ap.key)){
  const im=fileOf('sig_'+who);
  return (im?`<img class="sigImg" src="${im}" alt="${w.ar}">`:`<span class="sigE"><em class="aprHint">${tr('لحظة…','Loading…')}</em></span>`)+(ME!==who?'':`<button class="unsign docbtns" data-unsign="${who}">${tr('إلغاء التوقيع','Cancel signature')}</button>`);
 }
 if(ME!==who)return `<span class="sigE aprE"><em class="aprHint docbtns">${tr('بانتظار توقيع ','Awaiting signature: ')+tr(w.ar,w.en)}</em></span>`;
 return `<span class="sigE aprE"><button class="aprBtn docbtns" data-apr="${who}">${tr(...w.btn)}</button>${ap?`<em class="aprHint docbtns">${tr('التقرير تغيّر بعد التوقيع','Report changed after signing')}</em>`:''}</span>`;
}
function sigFromFile(f){return new Promise((ok,no)=>{
 const u=URL.createObjectURL(f),im=new Image();
 im.onerror=()=>{URL.revokeObjectURL(u);no()};
 im.onload=()=>{
  const k=Math.min(1,560/Math.max(im.width,im.height)),c=document.createElement('canvas');
  c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);
  const x=c.getContext('2d');x.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);
  const d=x.getImageData(0,0,c.width,c.height),p=d.data;let x0=c.width,y0=c.height,x1=-1,y1=-1;
  for(let i=0;i<p.length;i+=4){
   const v=Math.max(0,Math.min(1,(235-(p[i]+p[i+1])/2)/110));p[i+3]=Math.round(p[i+3]*v);
   if(p[i+3]>40){const q=i/4,X=q%c.width,Y=(q/c.width)|0;x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Y);y1=Math.max(y1,Y)}
  }
  if(x1<0)return no();
  x.putImageData(d,0,0);
  const o=document.createElement('canvas');o.width=x1-x0+1;o.height=y1-y0+1;
  o.getContext('2d').drawImage(c,x0,y0,o.width,o.height,0,0,o.width,o.height);ok(o.toDataURL('image/png'));
 };im.src=u})}
/* الصورة لازم تكفي خانة وحدة في الشيت */
function sigFit(d){if(d.length<44000)return Promise.resolve(d);return new Promise((ok,no)=>{const im=new Image();im.onerror=no;im.onload=()=>{let k=.85,o=d;while(o.length>=44000&&k>.1){const c=document.createElement('canvas');c.width=Math.max(1,im.width*k|0);c.height=Math.max(1,im.height*k|0);c.getContext('2d').drawImage(im,0,0,c.width,c.height);o=c.toDataURL('image/png');k*=.8}ok(o)};im.src=d})}
function openApproval(who,cancel){
 if(ME!==who)return;
 const W=SGN[who],ym=rkey(),rn={out:['تقرير الصرف ','Issue report '],in:['تقرير الاستلام ','Receiving report '],cnt:['تقرير الجرد ','Count report ']}[RT()],has=!!FILES['sig_'+who],up=!cancel;
 const w=modalBox('ivmd',`<h3>${(cancel?tr('إلغاء توقيع ','Cancel signature: '):tr('توقيع ','Signature: '))+tr(W.ar,W.en)}</h3>
  <p>${tr(rn[0],rn[1])+monLabel(S.rm)+(cancel?tr('. يختفي توقيعك من كل الأجهزة.','. Your signature is removed on every device.'):tr('. يطلع توقيعك عند الكل وعلى كل الأجهزة.','. Your signature shows for everyone, on every device.'))}</p>
  <div class="form"><div class="field full"><label for="aP">${tr('رمز دخولك','Your sign-in code')}</label><input id="aP" type="password" inputmode="numeric" maxlength="6" autocomplete="off"></div>
  ${up&&!has?`<div class="field full"><label for="aF">${tr('صورة توقيعك، مرة وحدة بس وتنحفظ في يوزرك','Your signature image, once only, kept with your user')}</label><input id="aF" type="file" accept="image/*"></div><label class="aprCk"><input id="aC" type="checkbox"> ${tr('أنا '+W.ar+' وأوافق على استخدام توقيعي هنا','I am '+W.en+' and I agree to use my signature here')}</label>`:''}</div>`+mBtns(cancel?tr('إلغاء التوقيع','Cancel signature'):tr('وقّع التقرير','Sign report'),cancel?'red':''),async w=>{
  const g=x=>w.querySelector(x),pin=g('#aP').value;if(!/^\d{6}$/.test(pin))return t('pin4');
  if(cancel){applyData(await api({a:'sign',off:1,ym,pin}));render();toast(tr('تم إلغاء التوقيع','Signature cancelled'));return ''}
  const f=!has&&g('#aF').files[0];if(!f&&!has)return tr('ارفع صورة التوقيع','Add the signature image');
  if(!has&&!g('#aC').checked)return tr('لازم توافق أول','You must agree first');
  let img='';if(f)try{img=await sigFit(await sigFromFile(f))}catch(e){return tr('ما قدرت أقرأ الصورة، جرّب صورة ثانية','Could not read the image, try another')}
  applyData(await api({a:'sign',ym,pin,img,key:await sha(repStr(ym))}));render();toast(tr('تم توقيع التقرير','Report signed'));return ''});
}
/* ===== تقرير الصرف كملف Excel ===== */
let XLIB=null,DLP=null;
function xlLib(){
 if(window.ExcelJS)return Promise.resolve();
 const get=u=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=u;e.onload=()=>window.ExcelJS?ok():no();e.onerror=no;document.head.appendChild(e)});
 return XLIB=XLIB||get('https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js').catch(()=>get('https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js')).catch(e=>{XLIB=null;throw e});
}
const repRows=ym=>RT()==='cnt'?cntRows(ym):MOVES.filter(m=>!m.x&&m.t===RT()&&m.date.slice(0,7)===ym).sort((a,b)=>a.date<b.date?-1:1);
const repTx=ty=>({
 out:{nm:tr('تقرير الصرف','Issue report'),ti:t('repT'),mv:t('outMovesN'),pc:t('outPcs'),dn:t('destsN'),no:t('noOut'),pa:t('party'),its:tr('الأصناف المصروفة','Issued items'),top:tr('أكثر الأصناف صرفاً','Top issued items'),ds:tr('الجهات المستفيدة','Destinations')},
 in:{nm:tr('تقرير الاستلام','Receiving report'),ti:tr('تقرير الاستلام الشهري','Monthly Receiving Report'),mv:tr('حركة استلام','receiving moves'),pc:tr('قطعة مستلمة','pieces received'),dn:tr('جهات مورّدة','suppliers'),no:tr('لا توجد حركات استلام في هذا الشهر','No receiving moves in this month'),pa:tr('المورّد','Supplier'),its:tr('الأصناف المستلمة','Received items'),top:tr('أكثر الأصناف استلاماً','Top received items'),ds:tr('الجهات المورّدة','Suppliers')},
 cnt:{nm:tr('تقرير الجرد','Count report'),ti:tr('تقرير الجرد الشهري','Monthly Stock Count Report'),no:tr('لا يوجد جرد في هذا الشهر','No stock count in this month')}})[ty];
async function buildXls(ym){
 await xlLib();
 const ty=RT(),TX=repTx(ty),CN=ty==='cnt',rows=repRows(ym),wb=new ExcelJS.Workbook(),ar=L==='ar',F='Arial',G='FF67793F',INK='FF2B2F1C';
 const ws=wb.addWorksheet(TX.nm,{views:[{rightToLeft:ar,showGridLines:false}],pageSetup:{paperSize:9,orientation:'landscape',fitToPage:true,fitToWidth:1,fitToHeight:0,horizontalCentered:true,margins:{left:.4,right:.4,top:.5,bottom:.5,header:.2,footer:.2}}});
 ws.columns=[{width:14},{width:15},{width:17},{width:46},{width:28},{width:12},{width:12}];
 const st=(a,o)=>{const c=ws.getCell(a);c.font=Object.assign({name:F,size:11,color:{argb:INK}},o.font);if(o.al)c.alignment=o.al;if(o.fill)c.fill={type:'pattern',pattern:'solid',fgColor:{argb:o.fill}};return c};
 const start={vertical:'middle',horizontal:ar?'right':'left',readingOrder:ar?2:1},mid={vertical:'middle',horizontal:'center'};
 ws.mergeCells('A1:E1');st('A1',{font:{size:18,bold:true},al:start}).value=TX.ti;ws.getRow(1).height=32;
 ws.mergeCells('A2:E2');st('A2',{font:{color:{argb:'FF6B7357'}},al:start}).value=t('repSub');
 const y=+ym.slice(0,4),mo=+ym.slice(5);
 ws.mergeCells('A3:E3');st('A3',{font:{bold:true},al:start}).value=t('monthW')+': '+monLabel(ym)+'   ('+t('fromTo')+' '+fmtD(ym+'-01')+' '+t('toW')+' '+fmtD(ym+'-'+String(monDays(ym)).padStart(2,'0'))+')';
 ws.mergeCells('A4:E4');st('A4',{font:{size:10,color:{argb:'FF6B7357'}},al:start}).value=t('issuedAt')+': '+todayDMY();
 try{const b=await (await fetch('assets/logo-mark.png')).arrayBuffer();ws.addImage(wb.addImage({buffer:b,extension:'png'}),{tl:{col:6.1,row:.2},ext:{width:76,height:76}})}catch(e){}
 const H0=6,heads=CN?[t('rack'),t('codeL'),tr('العدد','Count'),t('item'),tr('الوحدة','Unit'),tr('كم في الواحد','Per unit'),t('totalAll')]:[tr('التاريخ','Date'),t('docNo'),t('codeL'),t('item'),TX.pa,t('rack'),t('qty')];
 heads.forEach((h,i)=>{const c=ws.getCell(H0,i+1);c.value=h;c.font={name:F,size:11,bold:true,color:{argb:'FFFFFFFF'}};c.fill={type:'pattern',pattern:'solid',fgColor:{argb:G}};c.alignment=mid});ws.getRow(H0).height=26;
 const line={style:'thin',color:{argb:'FFDDE2CB'}};
 rows.forEach((m,k)=>{const it=BY_CODE[CN?m.c:m.code],p=dIso(m.date).split('-'),R=H0+1+k,iu=CN&&(INU[m.c]||['حبة','pcs']);
  (CN?[m.p,'MTN-'+m.c,m.q,iName(it),iUnit(m.u),m.n?num(m.n)+' '+tr(iu[0],iu[1]):'—',m.n?num(m.q*m.n)+' '+tr(iu[0],iu[1]):num(m.q)+' '+iUnit(m.u)]:[new Date(Date.UTC(+p[0],+p[1]-1,+p[2])),m.id,'MTN-'+m.code,it?iName(it):m.code,m.party,m.shelf||'',m.qty]).forEach((v,i)=>{const c=ws.getCell(R,i+1);c.value=v;c.font={name:F,size:11,bold:i===6,color:{argb:INK}};c.alignment=i===3||i===4?start:mid;c.border={bottom:line};if(k%2)c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFF4F6EC'}}});
  if(!CN)ws.getCell(R,1).numFmt='dd/mm/yyyy';ws.getCell(R,CN?3:7).numFmt='#,##0.##';ws.getRow(R).height=21});
 let n=H0+rows.length+1;const sum=rows.reduce((a,m)=>a+(m.qty||0),0);
 if(!rows.length){ws.mergeCells('A'+n+':G'+n);st('A'+n,{font:{color:{argb:'FF6B7357'}},al:mid}).value=TX.no;ws.getRow(n).height=34;n++}
 else if(CN){ws.mergeCells('A'+n+':G'+n);st('A'+n,{font:{bold:true},al:start,fill:'FFDFF0DB'}).value=tr('عدد الأصناف المجرودة: ','Items counted: ')+rows.length;ws.getRow(n).height=25;ws.autoFilter={from:{row:H0,column:1},to:{row:n-1,column:7}};n++}
 else{ws.mergeCells('A'+n+':F'+n);st('A'+n,{font:{bold:true},al:start,fill:'FFDFF0DB'}).value=tr('الإجمالي','Total')+' ('+rows.length+' '+TX.mv+')';
  const c=st('G'+n,{font:{bold:true},al:mid,fill:'FFDFF0DB'});c.value={formula:'SUM(G'+(H0+1)+':G'+(n-1)+')',result:sum};c.numFmt='#,##0.##';ws.getRow(n).height=25;
  ws.autoFilter={from:{row:H0,column:1},to:{row:n-1,column:7}};n++}
 ws.views=[{rightToLeft:ar,showGridLines:false,state:'frozen',ySplit:H0}];
 n+=2;[['A','B',t('whKeeper'),tr('نواس الأميري','Nawaz Al-Amiri')],['E','F',t('facMgr'),tr('رضوان الرشيد','Radwan Al-Rasheed')]].forEach(([a,b,h,nm])=>{
  ws.mergeCells(a+n+':'+b+n);st(a+n,{font:{size:10,color:{argb:'FF6B7357'}},al:mid}).value=h;
  ws.mergeCells(a+(n+3)+':'+b+(n+3));const c=st(a+(n+3),{font:{bold:true},al:mid});c.value=nm;[a,b].forEach(q=>ws.getCell(q+(n+3)).border={top:{style:'thin',color:{argb:'FF9AA37E'}}})});
 ws.pageSetup.printTitlesRow=H0+':'+H0;
 if(rows.length&&!CN){
  const w2=wb.addWorksheet(tr('ملخص','Summary'),{views:[{rightToLeft:ar,showGridLines:false}]});w2.columns=[{width:36},{width:14},{width:5},{width:32},{width:14}];
  const grp=f=>Object.entries(rows.reduce((o,m)=>{const k=f(m);o[k]=(o[k]||0)+m.qty;return o},{})).sort((a,b)=>b[1]-a[1]);
  [[1,TX.its,grp(m=>BY_CODE[m.code]?iName(BY_CODE[m.code]):m.code)],[4,TX.ds,grp(m=>m.party)]].forEach(([c0,h,d])=>{
   [h,t('qty')].forEach((v,i)=>{const c=w2.getCell(1,c0+i);c.value=v;c.font={name:F,size:11,bold:true,color:{argb:'FFFFFFFF'}};c.fill={type:'pattern',pattern:'solid',fgColor:{argb:G}};c.alignment=i?mid:start});
   d.forEach(([k,q],j)=>[k,q].forEach((v,i)=>{const c=w2.getCell(j+2,c0+i);c.value=v;c.font={name:F,size:11,color:{argb:INK}};c.alignment=i?mid:start;c.border={bottom:line};if(i)c.numFmt='#,##0.##'}))});w2.getRow(1).height=24}
 return new Blob([await wb.xlsx.writeBuffer()],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
}
/* ===== كل الأصناف كملف Excel ===== */
async function buildStockXls(mode){const PM=mode==='price';
 await xlLib();
 const wb=new ExcelJS.Workbook(),ar=L==='ar',F='Arial',G='FF67793F',INK='FF2B2F1C',MUT='FF6B7357';
 const start={vertical:'middle',horizontal:ar?'right':'left',readingOrder:ar?2:1,wrapText:true},mid={vertical:'middle',horizontal:'center'},line={style:'thin',color:{argb:'FFDDE2CB'}};
 const ws=wb.addWorksheet(tr('الأصناف','Items'),{pageSetup:{paperSize:9,orientation:'landscape',fitToPage:true,fitToWidth:1,fitToHeight:0,horizontalCentered:true,margins:{left:.3,right:.3,top:.4,bottom:.4,header:.2,footer:.2}}});
 const cols=[['#',5],[t('codeL'),15],[tr('الصنف','Item (Arabic)'),40],[tr('الاسم بالإنجليزي','Item (English)'),36],[tr('التصنيف','Category'),24],[t('rack'),9],[tr('الوحدة','Unit'),14],[tr('رصيد البداية','Opening'),13],[tr('الوارد','Received'),11],[tr('المنصرف','Issued'),11],[tr('الرصيد الحالي','Balance'),14],[t('unitPrice'),16],[tr('القيمة (ر.س)','Value (SAR)'),15],[tr('رصيد وقت التنزيل','Balance at download'),12]];
 ws.columns=cols.map((c,i)=>({width:c[1],hidden:i===13||(PM&&i>=7&&i<=9)}));
 const put=(a,v,f,al)=>{const c=ws.getCell(a);c.value=v;c.font=Object.assign({name:F,size:11,color:{argb:INK}},f);c.alignment=al||start;return c};
 const n0=new Date(),H0=4,N=ITEMS.length,A=H0+1,Z=H0+N,un=tr('غير محسوب','Not counted');
 ws.mergeCells('A1:G1');put('A1',PM?tr('مستودع متين · تسعير الأصناف','Mateen Warehouse · Item pricing'):tr('مستودع متين · دليل المخزون','Mateen Warehouse · Stock list'),{size:18,bold:true},Object.assign({},start,{wrapText:false}));ws.getRow(1).height=32;
 ws.mergeCells('A2:G2');put('A2',t('issuedAt')+': '+todayDMY(),{color:{argb:MUT}},Object.assign({},start,{wrapText:false}));
 ws.mergeCells('A3:G3');put('A3',tr('عدّل العمود الأصفر بس، واحفظ الملف، وبعدها ارفعه من التطبيق.','Edit the yellow column only, save the file, then upload it in the app.'),{bold:true,color:{argb:'FF9A6A00'}},Object.assign({},start,{wrapText:false}));ws.getRow(3).height=22;
 try{const b=await (await fetch('assets/logo-mark.png')).arrayBuffer();ws.addImage(wb.addImage({buffer:b,extension:'png'}),{tl:{col:12.3,row:.1},ext:{width:58,height:58}})}catch(e){}
 cols.forEach((h,i)=>{const c=ws.getCell(H0,i+1);c.value=h[0];c.font={name:F,size:11,bold:true,color:{argb:'FFFFFFFF'}};c.fill={type:'pattern',pattern:'solid',fgColor:{argb:G}};c.alignment={vertical:'middle',horizontal:'center',wrapText:true}});ws.getRow(H0).height=30;
 const io={};MOVES.forEach(m=>{if(m.x)return;const o=io[m.code]=io[m.code]||{in:0,out:0};o[m.t]+=m.qty});
 let tv=0;const cat={};
 ITEMS.forEach((i,k)=>{const R=A+k,o=io[i.c]||{in:0,out:0},cn=counted(i),b=cn?i.q+o.in-o.out:un,p=PRICES[i.c],val=cn&&p!==undefined?b*p:'';if(val!=='')tv+=val;
  const g=cat[i.k]=cat[i.k]||{n:0,c:0,v:0};g.n++;if(cn)g.c++;if(val!=='')g.v+=val;
  [k+1,'MTN-'+i.c,i.ar,i.en,iCat(i.k),i.sh||'—',i.u&&i.u!=='—'?iUnit(i.u):'—',cn?i.q:null,o.in,o.out,cn?Math.round(b*100)/100:b,p===undefined?null:p,{formula:`IF(AND(ISNUMBER(K${R}),ISNUMBER(L${R})),K${R}*L${R},"")`,result:val},cn?Math.round(b*100)/100:null].forEach((v,j)=>{const c=ws.getCell(R,j+1);c.value=v;
   c.font={name:F,size:11,bold:j===10||j===2,color:{argb:j===10&&!cn?'FFB4532A':j===0?MUT:INK}};c.alignment=j===2?start:j===4?Object.assign({},start,{indent:1}):j===3?{vertical:'middle',horizontal:'left',readingOrder:1,wrapText:true,indent:1}:mid;c.border={bottom:line};if(j===(PM?11:10)){c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFFFF4C2'}};c.border={bottom:line,left:line,right:line}}else if(k%2)c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFF4F6EC'}};
   if(j>=7&&j<=10)c.numFmt='#,##0.##';if(j>=11)c.numFmt='#,##0.00'});ws.getRow(R).height=Math.max(i.ar.length/34,i.en.length/34)>1?32:21});
 for(let j=8;j<=11;j++)for(let R=A;R<=Z;R++){const c=ws.getCell(R,j),v=c.value&&c.value.result!==undefined?c.value.result:c.value;if(typeof v==='number'&&Number.isInteger(v))c.numFmt='#,##0'}
 const T=Z+1;ws.mergeCells(`A${T}:L${T}`);put('A'+T,tr('إجمالي قيمة الأصناف المسعّرة','Total value of priced items'),{bold:true});const tc=put('M'+T,{formula:`SUM(M${A}:M${Z})`,result:tv},{bold:true},mid);tc.numFmt='#,##0.00';['A','M'].forEach(q=>ws.getCell(q+T).fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFDFF0DB'}});ws.getRow(T).height=26;
 ws.autoFilter={from:{row:H0,column:1},to:{row:Z,column:13}};ws.views=[{rightToLeft:ar,showGridLines:false,state:'frozen',xSplit:3,ySplit:H0}];ws.pageSetup.printTitlesRow=H0+':'+H0;
 const w2=wb.addWorksheet(tr('ملخص التصنيفات','Categories'),{views:[{rightToLeft:ar,showGridLines:false,state:'frozen',ySplit:1}]}),sn="'"+ws.name+"'!",rg=q=>`${sn}$${q}$${A}:$${q}$${Z}`;w2.columns=[{width:32},{width:14},{width:14},{width:16},{width:18}];
 [tr('التصنيف','Category'),tr('عدد الأصناف','Items'),tr('محسوب','Counted'),un,tr('القيمة (ر.س)','Value (SAR)')].forEach((v,i)=>{const c=w2.getCell(1,i+1);c.value=v;c.font={name:F,size:11,bold:true,color:{argb:'FFFFFFFF'}};c.fill={type:'pattern',pattern:'solid',fgColor:{argb:G}};c.alignment=mid});w2.getRow(1).height=26;
 const ks=Object.keys(cat),e=ks.length+1,rw=(R,vs,bold)=>vs.forEach((v,i)=>{const c=w2.getCell(R,i+1);c.value=v;c.font={name:F,size:11,bold,color:{argb:INK}};c.alignment=i?mid:start;c.border={bottom:line};if(i)c.numFmt=i===4?'#,##0.00':'#,##0';if(bold)c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFDFF0DB'}}});
 ks.forEach((k,j)=>{const R=j+2,g=cat[k];rw(R,[iCat(k),{formula:`COUNTIF(${rg('E')},A${R})`,result:g.n},{formula:`B${R}-D${R}`,result:g.c},{formula:`COUNTIFS(${rg('E')},A${R},${rg('K')},D$1)`,result:g.n-g.c},{formula:`SUMIF(${rg('E')},A${R},${rg('M')})`,result:g.v}]);w2.getRow(R).height=21});
 const sm=f=>ks.reduce((a,k)=>a+f(cat[k]),0);rw(e+1,[tr('الإجمالي','Total'),...[['B',sm(g=>g.n)],['C',sm(g=>g.c)],['D',sm(g=>g.n-g.c)],['E',tv]].map(([q,r])=>({formula:`SUM(${q}2:${q}${e})`,result:r}))],true);w2.getRow(e+1).height=25;
 return new Blob([await wb.xlsx.writeBuffer()],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
}
const saveStockXls=btn=>{const m=btn.dataset.xm;downloadXls(btn,(m==='price'?tr('أسعار مستودع متين ','Mateen warehouse prices '):tr('أصناف مستودع متين ','Mateen warehouse items '))+todayDMY().replace(/\//g,'-')+'.xlsx',()=>buildStockXls(m))};
/* ===== رفع Excel: يقرأ العمود الأصفر، ويعرض التغييرات للمراجعة قبل الحفظ ===== */
const XHEAD={code:['الكود','Code'],stock:['الرصيد الحالي','Balance'],price:['سعر الوحدة','Unit price'],snap:['رصيد وقت التنزيل','Balance at download']};
const xVal=c=>{let v=c.value;if(v&&typeof v==='object'){if('result' in v||'formula' in v||'sharedFormula' in v)v=v.result;else if(v.richText)v=v.richText.map(r=>r.text).join('');else if('text' in v)v=v.text}return v===undefined?null:v};
/* يقبل الأرقام العربية والفواصل. يرجع null للفاضي و NaN للي مو رقم */
const xNum=v=>{if(v===null||v==='')return null;if(typeof v==='number')return v>=0&&v<1e7?Math.round(v*100)/100:NaN;
 const s=String(v).trim().replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g,'.').replace(/[٬,\s]/g,'');if(s==='')return null;return /^\d+(\.\d+)?$/.test(s)&&+s<1e7?Math.round(+s*100)/100:NaN};
function readXls(ws,mode){
 let H=0,col={};
 for(let r=1;r<=Math.min(15,ws.rowCount)&&!H;r++){const f={};ws.getRow(r).eachCell((c,i)=>{const v=String(xVal(c)||'').trim();for(const k in XHEAD)if(!f[k]&&XHEAD[k].some(h=>v===h||v.startsWith(h+' (')))f[k]=i});if(f.code){H=r;col=f}}
 if(!H||!col[mode])return null;
 const out={ch:[],bad:[],moved:[],unk:[],price:0},seen={};
 for(let r=H+1;r<=ws.rowCount;r++){const row=ws.getRow(r),code=String(xVal(row.getCell(col.code))||'').trim().toUpperCase().replace(/^MTN-/,'');
  if(!/^[A-Z]{2,5}-\d+$/.test(code))continue;
  const it=BY_CODE[code],raw=xVal(row.getCell(col[mode]));if(!it){out.unk.push('MTN-'+code);continue}
  if(seen[code]){out.bad.push([it,tr('مكرر في الملف','Repeated in the file')]);continue}seen[code]=1;
  if(mode==='stock'&&col.price){const p=xNum(xVal(row.getCell(col.price)));if(p!==null&&p===p&&p!==PRICES[code])out.price++}
  if(mode==='stock'&&!counted(it)&&/^(غير محسوب|Not counted)$/.test(String(raw).trim()))continue;
  const v=xNum(raw);if(v===null)continue;if(v!==v){out.bad.push([it,String(raw).slice(0,30)]);continue}
  if(mode==='price'){const o=PRICES[code];if(o!==v)out.ch.push({it,from:o===undefined?null:o,to:v});continue}
  const cur=counted(it)?Math.round(balance(code)*100)/100:null,sn=col.snap?xNum(xVal(row.getCell(col.snap))):cur,s0=sn!==sn?null:sn;
  if(v===s0||v===cur)continue;
  if(s0!==cur){out.moved.push([it,(s0===null?'—':num(s0))+' ← '+(cur===null?'—':num(cur))]);continue}
  out.ch.push({it,from:cur,to:v})}
 return out}
function pickXls(mode){if(!mayDo('in')){denied('in');return}xlLib().catch(()=>{});
 const f=document.createElement('input');f.type='file';f.accept='.xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';f.id='xlFile';f.hidden=true;document.querySelectorAll('#xlFile').forEach(e=>e.remove());document.body.appendChild(f);
 f.addEventListener('change',()=>{const x=f.files[0];f.remove();if(x)loadXls(x,mode)});f.click()}
async function loadXls(file,mode){let r=null;toast(tr('يقرأ الملف…','Reading the file…'));
 try{await xlLib()}catch(e){toast(tr('تأكد من الإنترنت وجرّب مرة ثانية','Check your connection and try again'));return}
 try{const wb=new ExcelJS.Workbook();await wb.xlsx.load(await file.arrayBuffer());for(const ws of wb.worksheets){r=readXls(ws,mode);if(r)break}}catch(e){r=0}
 const pr=mode==='price',ttl=pr?tr('تحديث الأسعار من Excel','Update prices from Excel'):tr('تعديل الأرصدة من Excel','Update stock from Excel');
 if(!r){modalBox('ivmd xlm',`<h3>${ttl}</h3><p>${r===0?tr('ما قدرنا نفتح الملف. لازم يكون بصيغة xlsx.','Could not open the file. It must be an .xlsx file.'):tr('الملف ما فيه الأعمدة المطلوبة. نزّل الملف من التطبيق وعدّل عليه.','The file does not have the needed columns. Download it from the app and edit that copy.')}</p><div class="lbx"><button type="button" class="btn sec" data-x>${tr('رجوع','Back')}</button></div>`,()=>'');return}
 const n=r.ch.length,sh=v=>v===null?`<i>${pr?tr('بدون سعر','No price'):tr('غير محسوب','Not counted')}</i>`:`<bdi>${num(v)}</bdi>`,box=(h,a)=>a.length?`<div class="xlw"><b>${h} (${a.length})</b>${a.map(x=>`<div>${x}</div>`).join('')}</div>`:'';
 modalBox('ivmd xlm',`<h3>${ttl}</h3><p>${n?tr('راجع التغييرات قبل الحفظ. ','Check the changes before saving. ')+`<b>${n}</b> `+tr('صنف بيتغيّر.','items will change.'):tr('ما فيه شيء جديد في الملف، كل الأرقام مثل اللي في التطبيق.','Nothing new in this file, all numbers match the app.')}</p>
 ${n?`<div class="xll">${r.ch.map(c=>`<div><span><b>${esc(iName(c.it))}</b><em dir="ltr">MTN-${esc(c.it.c)}</em></span><span class="xld">${sh(c.from)}<s aria-hidden="true">←</s><strong><bdi>${num(c.to)}</bdi></strong></span></div>`).join('')}</div>`:''}
 ${box(tr('تحركت بعد ما نزّلت الملف وما بتتغيّر، نزّل ملف جديد لها','Moved after you downloaded the file and will not change, download a new file for them'),r.moved.map(([i,x])=>esc(iName(i))+' · <bdi>'+esc(x)+'</bdi>'))}
 ${box(tr('أرقام غير مفهومة وما بتتغيّر','Unreadable numbers, will not change'),r.bad.map(([i,x])=>esc(iName(i))+' · '+esc(x)))}
 ${box(tr('أكواد مو موجودة في التطبيق','Codes not in the app'),r.unk.map(esc))}
 ${r.price?`<div class="xlw">${tr('فيه أسعار متغيّرة في الملف. الأسعار ترفعها من تبويب التسعير.','This file also has changed prices. Upload prices from the Pricing tab.')}</div>`:''}
 ${n?mBtns(tr('حفظ التعديلات','Save changes')+` (${n})`):`<div class="lbx"><button type="button" class="btn sec" data-x>${tr('رجوع','Back')}</button></div>`}`,async()=>{if(!n)return '';const o=await api(pr?{a:'prices',lines:r.ch.map(c=>({c:c.it.c,p:c.to}))}:{a:'stock',lines:r.ch.map(c=>({c:c.it.c,f:c.from,t:c.to}))});S.pbuf='';applyData(o);toast(n+' '+(pr?tr('سعر تحدّث','prices updated'):tr('رصيد تعدّل','balances updated')));render()})}
const upBtn=m=>mayDo('in')?`<button type="button" class="btn sec xl" data-xup="${m}" aria-label="${tr('رفع Excel','Upload Excel')}" title="${tr('رفع Excel','Upload Excel')}"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V4M7 9l5-5 5 5M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg> <span>${tr('رفع Excel','Upload Excel')}</span></button>`:'';
function xlPrep(){xlLib().catch(()=>{});if(!DLP&&window.claude&&claude.use)DLP=claude.use('downloads').catch(()=>null)}
async function downloadXls(btn,fname,make){
 if(btn.disabled)return;btn.disabled=true;const sp=btn.querySelector('span'),o=sp.textContent;sp.textContent=tr('يجهّز…','Preparing…');
 const done=m=>{btn.disabled=false;sp.textContent=o;m&&toast(m)};
 try{
  const ym=S.rm,name=fname||repTx(RT()).nm+' '+ym.slice(5)+'-'+ym.slice(0,4)+'.xlsx',blob=await(make?make():buildXls(ym));
  if(window.claude&&claude.use){
   xlPrep();const d=await Promise.race([DLP,new Promise(k=>setTimeout(()=>k(null),8000))]);
   if(!d){done(tr('التنزيل غير متاح لهذا الحساب هنا','Download is not available for this account here'));return}
   try{await d.save({filename:name,data:blob});done(tr('تم تنزيل ملف Excel','Excel file downloaded'))}
   catch(e){const c=e&&e.code;done(c==='declined'?'':c==='rate_limited'?tr('انتظر لحظة وجرّب مرة ثانية','Wait a moment and try again'):c==='host_unavailable'?tr('افتح الرابط من المتصفح عشان ينزل الملف','Open the link in a browser to download'):tr('ما قدر ينزل الملف هنا','Could not download the file here'))}
   return}
  const a=document.createElement('a'),u=URL.createObjectURL(blob);a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);done(tr('تم تنزيل ملف Excel','Excel file downloaded'));
 }catch(e){done(tr('تعذّر تجهيز ملف Excel، تأكد من الإنترنت','Could not prepare the Excel file, check your connection'))}
}
V.report=function(){
 setTimeout(xlPrep);
 const ym=S.rm,ty=RT(),TX=repTx(ty),CN=ty==='cnt',cr=CN?cntRows(ym):[],rows=CN?[]:repRows(ym),rk=rkey();
 const pcs=rows.reduce((a,m)=>a+m.qty,0);
 const dests=[...new Set(rows.map(m=>m.party))].length;
 const d=new Date(), hh=String(d.getHours()%12||12).padStart(2,'0'), mi=String(d.getMinutes()).padStart(2,'0'), ap=d.getHours()<12?'AM':'PM';
 const last=String(monDays(ym)).padStart(2,'0'), mm2=ym.slice(5), yy=ym.slice(0,4);
 const byI={},byP={};
 rows.forEach(m=>{byI[m.code]=(byI[m.code]||0)+m.qty;byP[m.party]=(byP[m.party]||0)+m.qty});
 const topI=Object.entries(byI).sort((a,b)=>b[1]-a[1]).slice(0,4);
 const maxI=topI.length?topI[0][1]:1;
 const tops=Object.entries(byP).sort((a,b)=>b[1]-a[1]);
 return `
 <div class="seg tshell rty">${[['out',tr('صرف','OUT')],['in',tr('استلام','IN')],['cnt',tr('جرد','Count')]].map(([v,n])=>`<button type="button" data-rt="${v}" class="${ty===v?'on':''}" aria-pressed="${ty===v}">${n}</button>`).join('')}</div>
 <div class="rbar tshell">
  <div class="mon"><button data-rmn="-1">‹</button><b>${monLabel(ym)}</b><button data-rmn="1">›</button></div>
  <button class="btn" id="btnPrint"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 8V3h10v5M7 17H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M7 14h10v7H7zM17.500 11.200h.01"/></svg> ${t('printRep')}</button>
  <button class="btn sec xl" id="btnXls"><img src="assets/excel-icon.png" alt="" width="25" height="24"> <span>${tr('تنزيل ملف Excel','Download Excel file')}</span></button>
 </div>
 <div class="rep card">
  <div class="rhd"><div><b>${TX.ti}</b><small>${t('repSub')}</small></div><img src="assets/logo-mark.png" alt=""></div>
  <div class="rmeta">
   <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" style="vertical-align:-2px"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg> ${t('monthW')}: ${monLabel(ym)}</span>
   <span class="num">${t('fromTo')} 01/${mm2}/${yy} ${t('toW')} ${last}/${mm2}/${yy}</span>
   <span>${t('issuedAt')}: <b class="num" dir="ltr">${todayDMY()} ${hh}:${mi} ${ap}</b></span>
  </div>
  <div class="rsum">
   ${(CN?[[new Set(cr.map(x=>x.c)).size,tr('صنف مجرود','items counted')],[COUNTS.filter(x=>dIso(x.date).slice(0,7)===ym).length,tr('باركود ممسوح','barcodes scanned')],[new Set(cr.map(x=>x.p)).size,tr('مكان مجرود','places counted')]]:[[rows.length,TX.mv],[num(pcs),TX.pc],[dests,TX.dn]]).map(([n,l])=>`<div><b class="num">${n}</b><span>${l}</span></div>`).join('')}
  </div>
  ${CN&&cr.length?`<div class="tw cntT"><table><thead><tr><th>${t('rack')}</th><th>${t('item')}</th><th>${tr('العدد','Count')}</th><th>${tr('كم في الواحد','Per unit')}</th><th>${tr('الإجمالي','Total')}</th><th>${tr('جردها','Counted by')}</th></tr></thead><tbody>
  ${cr.map(x=>{const it=BY_CODE[x.c],u=INU[x.c]||['حبة','pcs'],iu=tr(u[0],u[1]);return `<tr class="clk" data-item="${esc(x.c)}"><td><b class="rkb" dir="ltr">${esc(x.p)}</b></td><td>${esc(iName(it))}</td><td><b>${num(x.q)} ${esc(iUnit(x.u))}</b></td><td>${x.n?num(x.n)+' '+esc(iu):'—'}</td><td><b>${x.n?num(x.q*x.n)+' '+esc(iu):'—'}</b></td><td>${USERS[x.by]?esc(tr(USERS[x.by].ar,USERS[x.by].en))+'<br>':''}<span class="num">${fmtD(dIso(x.date))}</span></td></tr>`}).join('')}
  </tbody></table></div>`:rows.length?`<div class="tw"><table><thead><tr><th>${tr('التاريخ','Date')}</th><th>${t('docNo')}</th><th>${t('item')}</th><th>${TX.pa}</th><th>${t('qty')}</th></tr></thead><tbody>
  ${rows.map(m=>{const it=BY_CODE[m.code];return `<tr class="clk" data-doc="${esc(m.id)}"><td class="num">${fmtD(m.date)}</td><td class="num">${esc(m.id)}</td><td>${it?esc(iName(it)):esc(m.code)}</td><td>${esc(m.party)}</td><td class="num"><b>${num(m.qty)}</b></td></tr>`}).join('')}
  </tbody></table></div>`:`<div class="muted" style="text-align:center;padding:26px">${TX.no}</div>`}
  ${rows.length?`<div class="rx">
   <div class="rxc"><h4><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" style="vertical-align:-2px"><path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"/></svg> ${TX.top}</h4>
    ${topI.map(([c,q])=>{const it=BY_CODE[c];return `<div class="rxb"><div style="display:flex;justify-content:space-between;margin-bottom:4px"><span>${it?esc(iName(it)):esc(c)}</span><b class="num">${num(q)}</b></div><div class="m"><i style="width:${Math.round(q/maxI*100)}%"></i></div></div>`}).join('')}
   </div>
   <div class="rxc"><h4><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px"><path d="M3 21V9l6 4V9l6 4V5l6-2v18z"/><path d="M8 17h2M13 17h2"/></svg> ${TX.ds}</h4>
    ${tops.map(([p,q])=>`<div class="rxp"><span>${esc(p)}</span><b class="num">${num(q)}</b></div>`).join('')}
   </div>
  </div>`:''}
  <div class="rsign">
   <span class="sigbox"><span>${t('whKeeper')}</span>${signSlot('nawas',rk)}<small>نواس الأميري</small></span>
   <span class="sigbox"><span>${t('facMgr')}</span>${signSlot('radwan',rk)}<small>رضوان الرشيد</small></span>
  </div>
  <span class="rstamp"><svg width="150" height="150" viewBox="0 0 230 230">
   <g fill="none" stroke="#2B4C9B"><circle cx="115" cy="115" r="108" stroke-width="4.5" opacity=".92"/><circle cx="115" cy="115" r="99" stroke-width="1.6" opacity=".92"/><circle cx="115" cy="115" r="62" stroke-width="2" stroke-dasharray="3 4" opacity=".92"/></g>
   <defs><path id="rstpA" d="M115,115 m-81,0 a81,81 0 1,1 162,0"/><path id="rstpB" d="M115,115 m-81,0 a81,81 0 1,0 162,0"/></defs>
   <text font-size="16" font-weight="700" fill="#2B4C9B" opacity=".95" style="font-family:'Alexandria',sans-serif"><textPath href="#rstpA" startOffset="50%" text-anchor="middle">مصنع متين للصناعات الخشبية</textPath></text>
   <text font-size="11.5" font-weight="600" fill="#2B4C9B" letter-spacing="2" opacity=".95" style="font-family:'Alexandria',sans-serif"><textPath href="#rstpB" startOffset="50%" text-anchor="middle">MATEEN WOOD INDUSTRIES</textPath></text>
   <image href="assets/logo-stamp-blue.png" x="83" y="83" width="64" height="64" opacity=".95"/>
  </svg></span>
 </div>`;
};
V.home=()=>window.THEME&&window.THEME.home?window.THEME.home(H):'';

V.moves=()=>{
 let rows=MOVES.slice().reverse();
 if(S.lf!=='all') rows=rows.filter(m=>m.t===S.lf);
 if(S.day) rows=rows.filter(m=>m.date===S.day);
 const q=S.qm.trim().toLowerCase();
 if(q) rows=rows.filter(m=>{const it=BY_CODE[m.code];return (m.id+' '+docNo(m.id)+' '+(m.ref||'')+' '+m.party+' '+m.code+' '+(it?it.ar+' '+it.en:'')).toLowerCase().indexOf(q)>-1});
 return `
 <div class="ph"><div><h1 class="pt">${t('movesLog')}</h1><p class="sub">${docsOf(MOVES).length} ${tr('فاتورة','invoices')}</p></div>
</div>
 <div class="atiles2">
   <button class="atile2 main" data-form="in">${(window.THEME&&window.THEME.tileIcons&&window.THEME.tileIcons.in)?'<img src="'+window.THEME.tileIcons.in+'" alt="">':''}${tr('<b>+ '+t('rcv')+'</b>','<b>IN</b><small>Receive</small>')}</button>
   <button class="atile2 main2" data-form="out">${(window.THEME&&window.THEME.tileIcons&&window.THEME.tileIcons.out)?'<img src="'+window.THEME.tileIcons.out+'" alt="">':''}${tr('<b>− '+t('iss')+'</b>','<b>OUT</b><small>Issue</small>')}</button>
 </div>
 <div class="bar">
  <label class="srch"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input data-keep="qm" placeholder="${t('searchMove')}" value="${esc(S.qm)}"></label>
  <button type="button" class="filt calb ${S.day?'has':''}" id="fDay" aria-haspopup="dialog"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg><span class="num" dir="${S.day?'ltr':'auto'}">${S.day?fmtD(S.day):tr('كل التواريخ','All dates')}</span></button>
  <div class="seg">${[['all','all'],['in','rcv'],['out','iss']].map(([v,k])=>`<button data-lf="${v}" class="${S.lf===v?'on':''}">${t(k)}</button>`).join('')}</div>
 </div>
 <div class="card">${movesTable(docsOf(rows).map(d=>{const a=MOVES.filter(m=>m.id===d.id);return Object.assign({},q?d.lines[0]:a[0],{n:a.length})}))}</div>`;
};

/* ===== الجرد بالمسح ===== كل كيس له باركود تسلسلي. الممسوح ينحفظ بالجوال أول، ثم يروح للشيت، فلو انقطع النت ما يضيع ===== */
const K_CQ='mtnw_countq';let SERIES=[],COUNTS=[],CSET=new Set(),cntBusy=false;
const serOf=c=>{const m=/^([A-Z]{2,5})-(\d{3,4})$/.exec(c),s=m&&SERIES.find(x=>x.c===m[1]);return s?{s,ok:+m[2]>=1&&+m[2]<=s.n}:null};
const cntAll=p=>new Set([...COUNTS.map(x=>x.c),...load(K_CQ,[])].filter(c=>c.startsWith(p+'-')));
/* يرجع: جديد، مكرر، أو غلط */
function cntAdd(c){const z=serOf(c);if(!z||!z.ok)return 'bad';if(!mayDo('in'))return 'no';const q=load(K_CQ,[]);if(CSET.has(c)||q.includes(c))return 'dup';q.push(c);save(K_CQ,q);clearTimeout(cntAdd.t);cntAdd.t=setTimeout(cntPush,1500);return 'new'}
async function cntPush(){const q=load(K_CQ,[]);if(!q.length||cntBusy||!ME||!TOKEN)return;cntBusy=true;
 try{const o=await api({a:'count',codes:q.slice(0,1000)});save(K_CQ,load(K_CQ,[]).filter(c=>!q.includes(c)));applyData(o)}catch(e){S.cerr=e&&e.err==='net'?tr('ما فيه نت الحين. بيروح لحاله أول ما يرجع.','No internet now. It will be sent when it is back.'):apiMsg(e);cntBusy=false;cntShow();return}
 S.cerr='';cntBusy=false;cntShow();if(load(K_CQ,[]).length)cntPush()}
const cntShow=()=>{};
addEventListener('online',cntPush);
/* ===== جرد الأماكن: مكان ثم صنف ثم عدد. ينحفظ بالجوال أول ثم يروح للشيت ===== */
const K_PQ='mtnw_placeq',K_CPL='mtnw_place',PLRE=/^([A-OQ-Z][1-3]|P[1-9]\d?)$/;let PLACES=[],plBusy=false;
const cPl=()=>{const p=load(K_CPL,'');return PLRE.test(p)?p:''},isPal=p=>p[0]==='P';
/* اللي بالشيت، وفوقه اللي لسه ما انرسل */
const plRows=()=>{const m=new Map(PLACES.map(x=>[x.p+'|'+x.c,x]));load(K_PQ,[]).forEach(x=>{const k=x.p+'|'+x.c;x.q===null?m.delete(k):m.set(k,x)});return [...m.values()].filter(x=>BY_CODE[x.c])};
const plWhere=p=>isPal(p)?tr('طبلية','Pallet'):tr('ستاند '+p[0],'Stand '+p[0])+' · '+[tr('فوق','Top'),tr('وسط','Middle'),tr('تحت','Bottom')][p[1]-1];
const plOf=c=>plRows().filter(x=>x.c===c);
function plSet(p){save(K_CPL,p)}
function plSave(x){const q=load(K_PQ,[]);q.push({...x,id:Date.now()+Math.random()});save(K_PQ,q);clearTimeout(plSave.t);plSave.t=setTimeout(plPush,600);cntShow()}
async function plPush(){const q=load(K_PQ,[]);if(!q.length||plBusy||!ME||!TOKEN)return;plBusy=true;S.cerr='';
 try{const o=await api({a:'places',lines:q.slice(0,200).map(x=>({p:x.p,c:x.c,q:x.q,u:x.u,n:x.n||0}))}),sent=new Set(q.slice(0,200).map(x=>x.id));save(K_PQ,load(K_PQ,[]).filter(x=>!sent.has(x.id)));applyData(o)}
 catch(e){S.cerr=e&&e.err==='net'?tr('ما فيه نت الحين. بيروح لحاله أول ما يرجع.','No internet now. It will be sent when it is back.'):apiMsg(e);plBusy=false;cntShow();return}
 plBusy=false;cntShow();if(load(K_PQ,[]).length)plPush()}
addEventListener('online',plPush);
/* اختيار المكان */
function plPick(then){const n={};plRows().forEach(x=>n[x.p]=(n[x.p]||0)+1);const cur=cPl(),bt=p=>`<button type="button" data-pp="${p}" class="${p===cur?'on':''}" aria-pressed="${p===cur}"><b dir="ltr">${p}</b>${n[p]?`<small>${n[p]}</small>`:''}</button>`;
 const w=modalBox('ivmd ppk',`<h3>${tr('وين أنت الحين؟','Where are you now?')}</h3><p>${tr('اختر الرف أو الطبلية، أو امسح ملصقها.','Pick the shelf or pallet, or scan its label.')}</p><h4>${tr('الأرفف','ROFF')}</h4><div class="ppg s3">${'ABCDEFGH'.split('').map(l=>[1,2,3].map(k=>bt(l+k)).join('')).join('')}</div><h4>${tr('الطبالي','Pallets')}</h4><div class="ppg">${Array.from({length:Math.max(12,...plRows().filter(x=>isPal(x.p)).map(x=>+x.p.slice(1)))},(_,i)=>bt('P'+(i+1))).join('')}</div><div class="lbx"><button type="button" class="btn sec" data-x>${tr('رجوع','Back')}</button></div>`,()=>'');
 w.addEventListener('click',e=>{const b=e.target.closest('[data-pp]');if(b){plSet(b.dataset.pp);w.querySelector('[data-x]').click();then&&then()}})}
/* العدد */
const CU=['كرتون','كيس','حبة','قطعة','علبة','رول','طقم','جوز'],toNum=v=>{const s=String(v).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[٫,]/g,'.').trim();return /^\d+(\.\d+)?$/.test(s)?Math.round(+s*100)/100:NaN};
function plQty(c,again){if(SERIES.some(s=>s.it===c)){toast(tr('عدد هذا الصنف ينحسب من المسح بس','This item is counted by scanning only'));return}const p=cPl(),it=BY_CODE[c];if(!it)return;if(!p){plPick(()=>plQty(c,again));return}
 const all=plOf(c),me=all.find(x=>x.p===p),oth=all.filter(x=>x.p!==p),u0=me?me.u:oth.length?oth[0].u:it.u&&it.u!=='—'?it.u:'كرتون',us=[...new Set([u0,...CU])];
 const w=modalBox('ivmd pqty',`<div class="pqh"><b class="rkb" dir="ltr">${esc(p)}</b><div><h3>${esc(iName(it))}</h3><em dir="ltr">MTN-${esc(c)}</em></div></div>
 ${me?`<p class="pqn">${tr('مسجّل هنا','Counted here')}: <b>${num(me.q)} ${esc(iUnit(me.u))}</b>. ${tr('العدد الجديد يحل محله.','The new number replaces it.')}</p>`:''}${oth.length?`<p class="pqn o">${tr('وموجود بعد في','Also in')} ${oth.map(x=>`<bdi>${esc(x.p)}</bdi>: ${num(x.q)}`).join('، ')}</p>`:''}
 <div class="form"><div class="field"><label for="pQ">${tr('العدد','Quantity')}</label><input id="pQ" class="big" inputmode="decimal" autocomplete="off" maxlength="9" value="${me?me.q:''}"></div><div class="field"><label for="pU">${tr('الوحدة','Unit')}</label><select id="pU" ${oth.length?'disabled':''}>${us.map(u=>`<option value="${esc(u)}">${esc(iUnit(u))}</option>`).join('')}</select></div><div class="field full"><label for="pN">${tr('كم حبة في الواحد؟ (اختياري)','Pieces in each? (optional)')}</label><input id="pN" inputmode="numeric" autocomplete="off" maxlength="8" value="${me&&me.n?me.n:''}"></div></div>
 <div class="ferr" role="alert"></div><div class="lbx"><button type="submit" class="btn" data-go="${again?1:''}">${again?tr('حفظ وامسح اللي بعده','Save and scan next'):tr('حفظ','Save')}</button>${again?`<button type="submit" class="btn sec" data-go="">${tr('حفظ بس','Save only')}</button>`:`<button type="button" class="btn sec" data-x>${tr('رجوع','Back')}</button>`}</div>${me?`<button type="button" class="pqd" data-pdel>${tr('شيله من هذا المكان','Remove from this place')}</button>`:''}`,()=>{
  const q=toNum(w.querySelector('#pQ').value),nv=w.querySelector('#pN').value.trim(),n=nv?toNum(nv):0;if(!(q>0))return tr('اكتب العدد.','Enter the quantity.');if(!(n>=0))return tr('عدد الحبات مو صحيح.','Pieces number is not valid.');
  plSave({p,c,q,u:w.querySelector('#pU').value,n});cntBeep(1);toast(p+' · '+iName(it)+' · '+num(q));if(w._go)setTimeout(()=>openScan(true),60);return ''});
 w._go=!!again;w.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)w._go=!!b.dataset.go;if(e.target.closest('[data-pdel]')){plSave({p,c,q:null});toast(tr('انشال من ','Removed from ')+p);w.querySelector('form').dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))}});w.querySelector('#pQ').select()}
function plFind(q){const box=document.getElementById('cR');if(!box)return;const ws=q.trim().toLowerCase().split(/\s+/).filter(Boolean);box.hidden=!ws.length;if(!ws.length)return;
 const l=ITEMS.filter(i=>{const h=(i.c+' '+i.ar+' '+i.en).toLowerCase();return ws.every(x=>h.includes(x))}).slice(0,25);
 box.innerHTML=l.map(i=>`<button type="button" data-cq="${esc(i.c)}"><span><b>${esc(iName(i))}</b><em dir="ltr">MTN-${esc(i.c)}</em></span></button>`).join('')+`<button type="button" data-cnew><span><b>+ ${tr('صنف جديد مو موجود بالقائمة','New item not in the list')}</b></span></button>`}
document.addEventListener('input',e=>{if(e.target.id==='cQ')plFind(e.target.value)});

document.addEventListener('click',e=>{if(e.target.closest('[data-cscan]'))openScan(true);else if(e.target.closest('[data-cpush]')){plPush();cntPush()}else if(e.target.closest('[data-ppick]'))plPick();else if(e.target.closest('[data-cnew]'))newItem(c=>plQty(c));else{const q=e.target.closest('[data-cq]'),s=e.target.closest('[data-psee]');if(q)plQty(q.dataset.cq);else if(s)plSet(s.dataset.psee)}});
let cntAC;function cntBeep(ok){try{navigator.vibrate&&navigator.vibrate(ok?60:[80,60,80]);cntAC=cntAC||new (window.AudioContext||window.webkitAudioContext)();const o=cntAC.createOscillator(),g=cntAC.createGain();o.frequency.value=ok?1250:300;g.gain.value=.12;o.connect(g);g.connect(cntAC.destination);o.start();o.stop(cntAC.currentTime+(ok?.09:.25))}catch(e){}}

/* ===== الربط مع الشيت الخاص ===== */
const K_TOK='mtnw_token',K_DATA='mtnw_data';let TOKEN=load(K_TOK,''),SYNCED=0,DATAK='';
async function api(o){
 if(!API_URL)throw{err:'no_api'};
 const c=new AbortController(),h=setTimeout(()=>c.abort(),45000);let r;
 try{r=await(await fetch(API_URL,{method:'POST',body:JSON.stringify(Object.assign({token:TOKEN},o)),signal:c.signal})).json()}catch(e){throw{err:'net'}}finally{clearTimeout(h)}
 if(!r.ok){if(r.err==='login'&&ME)signOut(tr('انتهى الدخول، اكتب رمزك من جديد.','Session ended, enter your code again.'));throw r}
 return r}
function apiMsg(e){const i=e&&e.info,n=i&&BY_CODE[i]?iName(BY_CODE[i])+': ':'';
 return ({net:tr('انقطع الاتصال. تأكد من النت وجرّب مرة ثانية، وما بتتكرر الفاتورة.','Connection lost. Check the internet and try again, the invoice will not repeat.'),no_api:tr('الربط لسه ما اكتمل.','Not connected yet.'),wrong_pin:t('wrongPin'),changed:tr('التقرير تغيّر الحين. راجعه ووقّع مرة ثانية.','The report just changed. Review it and sign again.'),need_sig:tr('ارفع صورة التوقيع.','Add the signature image.'),bad_image:tr('الصورة كبيرة أو ما تنقرأ، جرّب غيرها.','The image is too large or unreadable, try another.'),locked:tr('محاولات كثيرة غلط. جرّب بعد '+i+' دقيقة.','Too many wrong tries. Try again in '+i+' min.'),busy:tr('فيه أحد يحفظ الحين، جرّب بعد لحظة.','Someone else is saving, try again in a moment.'),login:tr('اكتب رمزك من جديد.','Enter your code again.'),moved:n+tr('الرصيد تحرك من وقت المراجعة، فما انحفظ شيء. ارفع الملف مرة ثانية.','the balance moved since the review, so nothing was saved. Upload the file again.'),not_allowed:tr('ما عندك صلاحية.','You do not have permission.'),over:n+tr('الموجود أقل من الكمية المطلوبة.','not enough in stock.'),pack_in:i+tr(' مسجّل بالمستودع من قبل.',' is already in the warehouse.'),pack_out:i+tr(' انصرف من قبل.',' was already issued.'),pack_new:i+tr(' ما انجرد ولا انستلم للحين.',' is not counted or received yet.'),bad_pack:i+tr(' مو من ملصقات هذا الصنف.',' is not a label of this item.'),need_packs:n+tr('امسح ملصق كل كيس طالع.','scan the label of every pack going out.'),used:n+tr('انصرف منه بعد الاستلام، فما ينفع إلغاء الفاتورة.','some of it was already issued, so this invoice cannot be cancelled.'),exists:tr('فيه صنف بنفس الاسم.','An item with this name exists.'),pin:i})[e&&e.err]||tr('صار خطأ، جرّب مرة ثانية.','Something went wrong, try again.')}
function applyData(o,cached){
 ITEMS.length=0;ALL.length=0;for(const k in BY_CODE)delete BY_CODE[k];PRICES={};const seen=new Set([...o.moves.map(m=>m.code),...(o.places||[]).map(x=>x.c)]);
 o.items.forEach(i=>{ALL.push(i);if((i.q!==null&&i.q!==undefined)||seen.has(i.c))ITEMS.push(i);BY_CODE[i.c]=i;if(i.p!==null&&i.p!==undefined)PRICES[i.c]=i.p});
 FILES=o.files||{};APRS=o.aprs||[];MOVES=o.moves;SERIES=o.series||[];PLACES=o.places||[];COUNTS=o.counts||[];CSET=new Set(COUNTS.map(x=>x.c));DATAK=JSON.stringify([o.items,o.moves,SERIES,COUNTS,PLACES,FILES,APRS]);
 if(!cached){SYNCED=Date.now();save(K_DATA,{items:o.items,moves:o.moves,series:SERIES,counts:COUNTS,places:PLACES,files:FILES,aprs:APRS})}}
/* تحديث فوري: طلب مفتوح عند السيرفر، يرجع أول ما يتسجل شي من أي جهاز */
let WH='',liveOn=false,FAILS=0,OLDSRV=false;
function fresh(o){const old=DATAK;applyData(o);if(old===DATAK)return;
 if(S.page==='form'){if(document.getElementById('ivL')&&!document.querySelector('#ivL :focus'))ivPaint();return}
 if(!document.querySelector('.modal')&&!(document.activeElement&&document.activeElement.matches('input,select,textarea'))&&!S.pbuf)render()}
async function live(){if(liveOn)return;liveOn=true;
 while(ME&&TOKEN&&!document.hidden){const at=SYNCED;let nap=0;
  try{if(load(K_PQ,[]).length)await plPush();if(load(K_CQ,[]).length)await cntPush();
   const o=await api({a:OLDSRV?'sync':'wait',h:WH});FAILS=0;
   if(o.items&&ME&&at===SYNCED){WH=o.h||'';fresh(o)}
   if(OLDSRV)nap=8000}
  catch(e){if(e&&e.err==='bad_request')OLDSRV=true;else{FAILS++;nap=Math.min(15000,2000*FAILS)}}
  if(nap)await new Promise(k=>setTimeout(k,nap))}
 liveOn=false}
const sync=live;
setInterval(()=>{if(ME&&!document.hidden)live()},3000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)live()});
function signOut(msg){WH='';FILES={};APRS=[];for(const k in FD)delete FD[k];ME=null;TOKEN='';save(K_OK,0);save(K_TOK,'');save(K_DATA,null);save('mtnw_drafts',{});for(const k in DRF)delete DRF[k];ITEMS.length=0;MOVES=[];PRICES={};SERIES=[];COUNTS=[];PLACES=[];CSET=new Set();document.querySelectorAll('.modal').forEach(m=>m.remove());
 window.gateReset&&gateReset();document.getElementById('app').classList.add('hide');document.getElementById('login').classList.remove('hide');if(msg)document.getElementById('pinErr').textContent=msg}
function changePin(){const f=(id,l)=>`<div class="field full"><label for="${id}">${l}</label><input id="${id}" type="password" inputmode="numeric" maxlength="6" autocomplete="off"></div>`;
 modalBox('ivmd',`<h3>${tr('تغيير الرمز','Change code')}</h3><p>${tr('6 أرقام. بعد التغيير تطلع باقي أجهزتك وتدخل بالرمز الجديد.','6 digits. Your other devices are signed out and need the new code.')}</p><div class="form">${f('cO',tr('الرمز الحالي','Current code'))+f('cN',tr('الرمز الجديد','New code'))+f('cR',tr('أعد كتابة الجديد','Repeat the new code'))}</div>`+mBtns(tr('تغيير الرمز','Change code')),async w=>{
 const g=x=>w.querySelector(x).value;if(!/^\d{6}$/.test(g('#cN')))return t('pin4');if(g('#cN')!==g('#cR'))return tr('الرمزين الجديدين مو متطابقين.','The new codes do not match.');
 const o=await api({a:'pin',old:g('#cO'),pin:g('#cN')});TOKEN=o.token;save(K_TOK,TOKEN);toast(tr('تم تغيير الرمز','Code changed'))})}
document.addEventListener('click',e=>{if(e.target.closest('[data-chpin]'))changePin()});

/* ===== الفواتير: عدة أصناف في فاتورة واحدة برقم متسلسل =====
   كل سطر في MOVES = صنف في فاتورة، والأسطر اللي لها نفس id هي فاتورة واحدة */
const K_DRF='mtnw_drafts';
const docNo=id=>{const p=String(id).split('-');return p[0]+'-'+String(p[1]||'').padStart(4,'0')};
const byName=u=>USERS[u]?tr(USERS[u].ar,USERS[u].en):'';
const cntItems=n=>L==='ar'?(n===1?'صنف واحد':n===2?'صنفين':n<11?n+' أصناف':n+' صنف'):n+(n===1?' item':' items');
function docsOf(rows){const o=[],by={};rows.forEach(m=>{let d=by[m.id];if(!d){d=by[m.id]={id:m.id,t:m.t,party:m.party,ref:m.ref||'',note:m.note||'',by:m.by||'',date:m.date,tm:m.tm,x:m.x||null,lines:[]};o.push(d)}d.lines.push(m)});return o}
const IVB={party:'',ref:'',note:'',lines:[]};
const DRF=load(K_DRF,{});
const dr=ty=>{const d=DRF[ty]=Object.assign({},IVB,{lines:[]},DRF[ty]);d.lines=d.lines.filter(l=>BY_CODE[l.c]);return d};
const drSave=()=>save(K_DRF,DRF);
const newRid=()=>crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2);
const TRASH='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></svg>';
const lineBad=(l,ty)=>!!lineInfo(l,ty)[0];
/* ملصق الكيس في الفاتورة: كل كيس ينضاف مرة وحدة */
const pkOf=c=>COUNTS.find(x=>x.c===c),pkHere=c=>{const a=SERIES.filter(s=>s.it===c).map(s=>s.c+'-');return COUNTS.filter(x=>!x.o&&a.some(p=>x.c.startsWith(p))).length};
const pkLoose=c=>Math.max(0,balance(c)-pkHere(c));
function ivPack(c,ty){const z=serOf(c),it=z&&z.ok&&BY_CODE[z.s.it],p=pkOf(c);
 if(!it)return ['bad',tr('هذا الرقم مو من الملصقات: ','Not a printed number: ')+c];
 if(load(K_CQ,[]).includes(c))return ['dup',c+' '+tr('انجرد ولسه ما راح للشيت. انتظر النت شوي.','was counted but not sent yet. Wait for the internet.')];
 if(ty==='in'&&p)return ['dup',c+' '+(p.o?tr('انصرف من قبل في ','was issued in ')+docNo(p.o):tr('مسجّل بالمستودع من قبل','is already in the warehouse'))];
 if(ty==='out'&&!p)return ['bad',c+' '+tr('ما انجرد ولا انستلم للحين','is not counted or received yet')];
 if(ty==='out'&&p.o)return ['dup',c+' '+tr('انصرف من قبل في ','was already issued in ')+docNo(p.o)];
 const d=dr(ty);let l=d.lines.find(x=>x.c===it.c);if(!l)d.lines.push(l={c:it.c,q:0});l.s=l.s||[];
 if(l.s.includes(c))return ['dup',c+' '+tr('مضاف بالفاتورة','is already in the invoice')];
 l.s.push(c);l.q=ty==='out'&&!pkLoose(it.c)?Math.max(l.q||0,l.s.length):(l.q||0)+1;drSave();
 return ['new','✓ '+c+' · '+iName(it)+' · '+num(l.s.length)]}
function ivAdd(c,ty){const d=dr(ty||S.ft),l=d.lines.find(x=>x.c===c);if(l)l.q=(l.q||0)+1;else d.lines.push({c,q:1});drSave()}
function lineInfo(l,ty){const it=BY_CODE[l.c],b=balance(l.c),q=l.q||0,un=counted(it)?'':tr(' (غير محسوب)',' (uncounted)');
 if(!(l.q>0))return [1,tr('اكتب الكمية','Enter the quantity')];
 if(ty==='out'&&q>b+1e-9)return [1,tr('الموجود ','Only ')+num(b)+tr(' بس',' in stock')+un];
 const s=(l.s||[]).length;if(q<s)return [1,tr('ممسوح '+s+' كيس، والكمية أقل منها','Scanned '+s+' packs, quantity is lower')];
 if(ty==='out'&&pkHere(l.c)&&q-s>pkLoose(l.c)+1e-9)return [1,tr('امسح ملصق كل كيس طالع. ممسوح ','Scan the label of every pack going out. Scanned ')+s+tr(' من ',' of ')+num(q)];
 return [0,tr('الرصيد ','Balance ')+num(b)+' ← '.replace('←',L==='ar'?'←':'→')+num(ty==='in'?b+q:b-q)+un]}
function ivLines(){const ty=S.ft,d=dr(ty);
 return d.lines.length?d.lines.map((l,n)=>{const it=BY_CODE[l.c],[bad,txt]=lineInfo(l,ty);return `<div class="ivl ${bad?'bad':''}" data-ivc="${esc(l.c)}"><i class="ivn">${n+1}</i><div class="ivi"><b>${esc(iName(it))}</b><span><em dir="ltr">MTN-${esc(l.c)}</em><small>${it.sh==='—'?t('noRack'):`<bdi>${esc(it.sh)}</bdi>`}</small></span><u>${txt}</u>${(l.s||[]).length?`<p class="ivpk" dir="ltr">${l.s.map(c=>`<button type="button" data-ivpx="${esc(c)}" aria-label="${tr('شيل ','Remove ')}${esc(c)}">${esc(c)} ×</button>`).join('')}</p>`:''}</div><div class="ivq"><button type="button" data-ivs="-1" aria-label="${tr('نقص','Decrease')}">−</button><input type="number" inputmode="decimal" min="0" step="any" data-ivq value="${l.q||''}" aria-label="${t('qtyLbl')} ${esc(iName(it))}"><button type="button" data-ivs="1" aria-label="${tr('زيادة','Increase')}">+</button>${it.u&&it.u!=='—'?`<small>${esc(iUnit(it.u))}</small>`:'<small></small>'}</div><button type="button" class="ivx" data-ivx aria-label="${tr('حذف من الفاتورة','Remove')}">${TRASH}</button></div>`}).join('')
 :`<div class="ive"><b>${tr('الفاتورة فاضية','The invoice is empty')}</b><span>${tr('ابحث عن الصنف فوق أو امسح باركوده، وضيف قد ما تبي أصناف.','Search above or scan a barcode, and add as many items as you need.')}</span></div>`}
function ivSum(){const ty=S.ft,d=dr(ty),R=(a,b)=>`<div class="row"><span class="muted">${a}</span><b>${b}</b></div>`;
 return `<div class="ivno ${ty}"><span>${ty==='in'?tr('فاتورة استلام','Receive invoice'):tr('فاتورة صرف','Issue invoice')}</span><b dir="ltr">${docNo(nextId(ty))}</b></div>
 ${R(tr('المسؤول','By'),esc(byName(ME)))}${R(t('dateL'),`<span class="num">${todayDMY()}</span>`)}${R(tr('الوقت','Time'),`<bdi class="num" dir="ltr" data-now>${fmtT(nowHM())}</bdi>`)}${R(ty==='in'?t('supplier'):t('beneficiary'),esc(d.party.trim())||'—')}${R(tr('عدد الأصناف','Items'),d.lines.length)}
 <div class="ferr" id="fErr" role="alert"></div>
 <button type="button" class="btn block" data-ivok>${tr('تأكيد الفاتورة','Confirm invoice')}</button>
 ${d.lines.length||d.party||d.ref||d.note?`<button type="button" class="btn sec block" data-ivclr>${tr('تفريغ الفاتورة','Clear')}</button>`:''}`}
function ivPaint(focus){const a=document.getElementById('ivL'),b=document.getElementById('ivS');if(!a)return;a.innerHTML=ivLines();b.innerHTML=ivSum();if(focus){const i=a.querySelector(`[data-ivc="${focus}"] [data-ivq]`);if(i&&!matchMedia('(max-width:900px)').matches){i.focus();i.select()}}}
function ivTouch(row){const ty=S.ft,l=dr(ty).lines.find(x=>x.c===row.dataset.ivc),[bad,txt]=lineInfo(l,ty);row.classList.toggle('bad',!!bad);row.querySelector('u').textContent=txt;const e=document.getElementById('fErr');if(e)e.textContent=''}
function ivFind(q){const box=document.getElementById('ivR');if(!box)return;const ws=q.trim().toLowerCase().split(/\s+/).filter(Boolean),ty=S.ft,have=new Set(dr(ty).lines.map(l=>l.c));
 const r=ALL.filter(i=>{const h=(i.c+' '+i.ar+' '+i.en+' '+i.sh).toLowerCase();return ws.every(w=>h.includes(w))}).slice(0,40);
 box.innerHTML=r.map(i=>`<button type="button" data-ivadd="${esc(i.c)}">${i.sh==='—'?'<b class="rkb nr">—</b>':`<b class="rkb" dir="ltr">${esc(i.sh)}</b>`}<span><b>${esc(iName(i))}</b><em dir="ltr">MTN-${esc(i.c)}</em></span><small>${have.has(i.c)?tr('مضاف ✓','Added ✓'):esc(balTxt(i))}</small></button>`).join('')||`<p class="muted">${t('noRes')}</p>`;
 {const c=q.trim().toUpperCase().replace(/^MTN-/,'');if(serOf(c))box.innerHTML=`<button type="button" data-ivpk="${esc(c)}"><b class="rkb" dir="ltr">${esc(serOf(c).s.sh)}</b><span><b>${tr('كيس ','Pack ')}<bdi>${esc(c)}</bdi></b><em>${esc(L==='ar'?serOf(c).s.ar:serOf(c).s.en)}</em></span></button>`}
 if(ty==='in')box.innerHTML+=`<button type="button" class="nw" data-ivnew><b>+</b><span><b>${tr('صنف جديد مو موجود بالقائمة','New item not in the list')}</b></span></button>`;
 box.hidden=false}
V.form=()=>{const isIn=S.ft==='in',d=dr(S.ft),ps=[...new Set(MOVES.filter(m=>m.t===S.ft).map(m=>m.party))];
 return `<div class="ph"><div><h1 class="pt">${isIn?t('recvBig'):t('issueBig')}</h1></div>
 <div class="seg"><button data-form="in" class="${isIn?'on':''}">${t('rcv')}</button><button data-form="out" class="${!isIn?'on':''}">${t('iss')}</button></div></div>
 <div class="ivw"><div class="ivm">
  <div class="card"><div class="form">
   <div class="field"><label for="ivP">${isIn?t('supplier'):t('beneficiary')}</label><input id="ivP" data-iv="party" list="ivPs" autocomplete="off" maxlength="80" value="${esc(d.party)}" placeholder="${isIn?tr('مثال: مورد الخامات','e.g. Raw material supplier'):tr('مثال: قسم الإنتاج','e.g. Production')}"><datalist id="ivPs">${ps.map(p=>`<option value="${esc(p)}">`).join('')}</datalist></div>
   <div class="field"><label for="ivF">${isIn?tr('رقم فاتورة المورد (اختياري)','Supplier invoice no. (optional)'):tr('المستلم (اختياري)','Received by (optional)')}</label><input id="ivF" data-iv="ref" autocomplete="off" maxlength="60" value="${esc(d.ref)}"></div>
   <div class="field full"><label for="ivN">${tr('ملاحظات (اختياري)','Notes (optional)')}</label><input id="ivN" data-iv="note" autocomplete="off" maxlength="200" value="${esc(d.note)}"></div></div></div>
  <div class="card ivc"><div class="ch"><h3>${tr('أصناف الفاتورة','Invoice items')}</h3></div>
   <div class="ivf"><label class="srch"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="ivQ" autocomplete="off" placeholder="${tr('ابحث وضيف صنف: الاسم أو الكود أو الرف','Search to add: name, code or ROFF')}" aria-label="${tr('ابحث وضيف صنف','Search to add an item')}"></label><button type="button" class="btn sec" id="btnScan" aria-label="${tr('مسح الباركود','Scan barcode')}" title="${tr('مسح الباركود','Scan barcode')}"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M8 9v6M12 9v6M16 9v6"/></svg></button><div class="ivr" id="ivR" hidden></div></div>
   <div id="ivL">${ivLines()}</div></div></div>
  <div class="card prev ivs" id="ivS">${ivSum()}</div></div>`};
async function ivConfirm(){const ty=S.ft;if(!mayDo(ty)){denied(ty);return}
 const d=dr(ty),party=d.party.trim(),er=(m,f)=>{ivPaint();document.getElementById('fErr').textContent=m;const e=f&&document.querySelector(f);if(e)e.focus()};
 if(!party){er(ty==='in'?tr('اكتب الجهة الموردة.','Enter the supplier.'):tr('اكتب الجهة المستفيدة.','Enter the receiving party.'),'#ivP');return}
 if(!d.lines.length){er(tr('ضيف صنف واحد على الأقل.','Add at least one item.'),'#ivQ');return}
 const bad=d.lines.find(l=>lineBad(l,ty));if(bad){er(iName(BY_CODE[bad.c])+': '+lineInfo(bad,ty)[1],`[data-ivc="${bad.c}"] [data-ivq]`);return}
 /* نفس رقم الطلب لو انقطع النت وأعاد المحاولة، فما تتكرر الفاتورة */
 if(!d.rid){d.rid=newRid();drSave()}
 const bt=document.querySelector('[data-ivok]');bt.disabled=true;bt.textContent=tr('يحفظ…','Saving…');
 try{const o=await api({a:'invoice',t:ty,party,ref:d.ref.trim(),note:d.note.trim(),rid:d.rid,lines:d.lines.map(l=>({c:l.c,q:l.q,s:l.s||[]}))});
  delete DRF[ty];drSave();applyData(o);toast(o.dup?tr('الفاتورة محفوظة من المحاولة الأولى، راجع أصنافها','Already saved on the first try, check its items'):tr('تم تسجيل الفاتورة ','Invoice saved ')+docNo(o.id));go('doc',{doc:o.id})}
 catch(e){if(document.getElementById('ivS')){ivPaint();document.getElementById('fErr').textContent=apiMsg(e)}else toast(apiMsg(e))}}
V.doc=()=>{const d=docsOf(MOVES.filter(m=>m.id===S.doc))[0];if(!d)return '—';const isIn=d.t==='in',R=(a,b)=>b?`<div><span>${a}</span><b>${b}</b></div>`:'';
 return `<div class="docbtns ivtop"><button type="button" class="back" data-nav="moves" aria-label="${tr('رجوع للحركات','Back to movements')}" title="${tr('رجوع للحركات','Back to movements')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button><span></span>${!d.x&&mayDo(d.t)?`<button type="button" class="btn sec ivcx" data-ivcancel="${esc(d.id)}">${tr('إلغاء الفاتورة','Cancel invoice')}</button>`:''}${mayDo(d.t)?`<button type="button" class="btn sec" data-form="${d.t}">${tr('فاتورة جديدة','New invoice')}</button>`:''}<button type="button" class="btn" id="btnPrintInv">${PRI} ${t('print')}</button></div>
 <div class="card inv ${d.x?'cx':''}"><header><div><h1>${isIn?tr('فاتورة استلام','Receive invoice'):tr('فاتورة صرف','Issue invoice')}</h1><b class="ino" dir="ltr">${esc(docNo(d.id))}</b></div><img src="assets/logo-full.png" alt="Mateen"></header>
 ${d.x?`<div class="icx"><b>${tr('ملغاة','CANCELLED')}</b><span>${esc(byName(d.x.by))} · <bdi dir="ltr">${fmtD(d.x.date)} · ${esc(fmtT(d.x.tm))}</bdi>${d.x.why?' · '+esc(d.x.why):''}</span></div>`:''}
 <div class="imeta">${R(t('dateL'),`<bdi dir="ltr">${fmtD(d.date)} · ${esc(fmtT(d.tm))}</bdi>`)}${R(isIn?tr('استلمها','Received by'):tr('صرفها','Issued by'),esc(byName(d.by)))}${R(isIn?t('supplier'):t('beneficiary'),esc(d.party))}${R(isIn?tr('رقم فاتورة المورد','Supplier invoice no.'):tr('المستلم','Received by'),esc(d.ref))}</div>
 <table class="itb"><thead><tr><th>#</th><th>${t('item')}</th><th>${t('rack')}</th><th>${t('qty')}</th></tr></thead><tbody>${d.lines.map((m,n)=>{const it=BY_CODE[m.code];return `<tr><td>${n+1}</td><td><b>${it?esc(iName(it)):esc(m.code)}</b><em dir="ltr">MTN-${esc(m.code)}</em></td><td><bdi>${esc(m.shelf)}</bdi></td><td><b>${num(m.qty)}</b> ${it&&it.u&&it.u!=='—'?esc(iUnit(it.u)):''}</td></tr>`}).join('')}</tbody></table>
 <div class="itot"><span>${tr('عدد الأصناف','Items')}</span><b>${d.lines.length}</b></div>${d.note?`<p class="inote"><b>${tr('ملاحظات:','Notes:')}</b> ${esc(d.note)}</p>`:''}
 <div class="isg"><div><span>${isIn?tr('مسؤول الوارد','Receiving officer'):tr('مسؤول الصرف','Issuing officer')}</span><i></i></div><div><span>${isIn?tr('مندوب المورد','Supplier representative'):tr('المستلم','Receiver')}</span><i></i></div></div></div>`};
function modalBox(cls,html,onOk){const w=document.createElement('div'),bk=document.activeElement;w.className='modal '+cls;w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');w.innerHTML='<form class="box" novalidate>'+html+'</form>';
 const off=()=>{w.remove();document.removeEventListener('keydown',ky);bk&&bk.isConnected&&bk.focus&&bk.focus()},ky=e=>{if(e.key==='Escape')off()};
 w.addEventListener('click',e=>{if(e.target===w||e.target.closest('[data-x]'))off()});w.querySelector('form').addEventListener('submit',async e=>{e.preventDefault();const b=w.querySelector('[type=submit]');if(b.disabled)return;b.disabled=true;let r;try{r=await onOk(w)}catch(x){r=apiMsg(x)}b.disabled=false;if(r)w.querySelector('.ferr').textContent=r;else off()});
 document.addEventListener('keydown',ky);document.body.appendChild(w);const f=w.querySelector('input');f&&f.focus();return w}
const mBtns=(ok,cls)=>`<div class="ferr" role="alert"></div><div class="lbx"><button type="submit" class="btn ${cls||''}">${ok}</button><button type="button" class="btn sec" data-x>${tr('رجوع','Back')}</button></div>`;
/* الإلغاء يخلي الرقم محفوظ ويرجع الرصيد */
function ivCancel(id){modalBox('ivmd',`<h3>${tr('إلغاء الفاتورة','Cancel invoice')} <bdi>${esc(docNo(id))}</bdi></h3><p>${tr('الرصيد بيرجع زي قبل، والفاتورة تبقى في السجل مكتوب عليها ملغاة.','Balances go back, and the invoice stays in the log marked as cancelled.')}</p><div class="field"><label for="ivW">${tr('سبب الإلغاء','Reason')}</label><input id="ivW" maxlength="120" autocomplete="off"></div>`+mBtns(tr('إلغاء الفاتورة','Cancel invoice'),'red'),async w=>{
 const why=w.querySelector('#ivW').value.trim();if(!why)return tr('اكتب سبب الإلغاء.','Enter the reason.');
 applyData(await api({a:'cancel',id,why}));toast(tr('تم إلغاء الفاتورة','Invoice cancelled'));render()})}
function newItem(cb){const ks=[...new Set(ALL.map(i=>i.k))],us=[...new Set(ALL.map(i=>i.u))].filter(u=>u!=='—'),sh=[...new Set(ALL.map(i=>i.sh))].filter(x=>x!=='—').sort(),op=(a,f)=>a.map(v=>`<option value="${esc(v)}">${esc(f?f(v):v)}</option>`).join('');
 modalBox('ivmd',`<h3>${tr('صنف جديد','New item')}</h3><div class="form"><div class="field full"><label for="nA">${tr('الاسم بالعربي','Arabic name')}</label><input id="nA" maxlength="90" autocomplete="off"></div><div class="field full"><label for="nE">${tr('الاسم بالإنجليزي (للملصق)','English name (for the label)')}</label><input id="nE" dir="ltr" maxlength="90" autocomplete="off"></div><div class="field full"><label for="nK">${t('category')}</label><select id="nK">${op(ks,iCat)}</select></div><div class="field"><label for="nS">${t('rack')}</label><select id="nS"><option value="—">${t('noRack')}</option>${op(sh)}</select></div><div class="field"><label for="nU">${tr('الوحدة','Unit')}</label><select id="nU">${op(us,iUnit)}</select></div></div>`+mBtns(cb?tr('حفظ وكتابة العدد','Save and enter quantity'):tr('حفظ وإضافة للفاتورة','Save and add')),async w=>{
 const g=x=>w.querySelector(x).value.trim(),ar=g('#nA'),en=g('#nE');if(!ar||!en)return tr('اكتب الاسم بالعربي والإنجليزي.','Enter both names.');
 if(ALL.some(i=>i.ar===ar))return tr('فيه صنف بنفس الاسم.','An item with this name exists.');
 const o=await api({a:'item',ar,en,k:g('#nK'),sh:g('#nS'),u:g('#nU')});applyData(o);if(cb)setTimeout(()=>cb(o.code),50);else{ivAdd(o.code,'in');ivPaint(o.code)}toast(tr('انضاف الصنف ','Item added ')+'MTN-'+o.code)})}
document.addEventListener('focusin',e=>{if(e.target.id==='ivQ')ivFind(e.target.value);else{const r=document.getElementById('ivR');if(r&&!r.hidden&&!e.target.closest('.ivf'))r.hidden=true}});
document.addEventListener('keydown',e=>{if(e.target.id!=='ivQ')return;if(e.key==='Enter'){e.preventDefault();const b=e.target.value.trim()&&document.querySelector('#ivR [data-ivpk],#ivR [data-ivadd]');if(b)b.click()}else if(e.key==='Escape')document.getElementById('ivR').hidden=true});
document.addEventListener('input',e=>{const el=e.target;
 if(el.id==='ivQ')ivFind(el.value);
 else if(el.dataset.iv){dr(S.ft)[el.dataset.iv]=el.value;drSave();if(el.dataset.iv==='party')document.getElementById('ivS').innerHTML=ivSum()}
 else if('ivq' in el.dataset){const row=el.closest('.ivl');dr(S.ft).lines.find(x=>x.c===row.dataset.ivc).q=Math.round((parseFloat(el.value)||0)*100)/100;drSave();ivTouch(row)}});
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
 const box=document.getElementById('ivR');if(box&&!box.hidden&&!q('.ivf'))box.hidden=true;
 if(b=q('[data-ivadd]')){ivAdd(b.dataset.ivadd);const i=document.getElementById('ivQ');i.value='';box.hidden=true;ivPaint(b.dataset.ivadd);return}
 if(b=q('[data-ivpk]')){const x=ivPack(b.dataset.ivpk,S.ft);document.getElementById('ivQ').value='';box.hidden=true;ivPaint();toast(x[1]);return}
 if(b=q('[data-ivpx]')){const d=dr(S.ft),l=d.lines.find(x=>x.c===b.closest('.ivl').dataset.ivc);l.s=l.s.filter(x=>x!==b.dataset.ivpx);l.q=Math.max(0,(l.q||0)-1);if(!l.q&&!l.s.length)d.lines=d.lines.filter(x=>x!==l);drSave();ivPaint();return}
 if(q('[data-ivnew]')){box.hidden=true;newItem();return}
 if(b=q('[data-ivs]')){const row=b.closest('.ivl'),l=dr(S.ft).lines.find(x=>x.c===row.dataset.ivc);l.q=Math.max(0,Math.round(((l.q||0)+ +b.dataset.ivs)*100)/100);row.querySelector('[data-ivq]').value=l.q||'';drSave();ivTouch(row);return}
 if(b=q('[data-ivx]')){const d=dr(S.ft),c=b.closest('.ivl').dataset.ivc;d.lines=d.lines.filter(x=>x.c!==c);drSave();ivPaint();return}
 if(q('[data-ivclr]')){delete DRF[S.ft];drSave();render();return}
 if(q('[data-ivok]')){ivConfirm();return}
 if(b=q('[data-ivcancel]'))ivCancel(b.dataset.ivcancel)});
V.stock=()=>{
 if(S.tab==='items'||S.tab==='price')setTimeout(xlPrep);
 const tabs=[['items','tabItems'],['cats','tabCats'],['shelves','tabShelves'],['pallets','tabPallets'],['labels','tabLabels'],['price','tabPrice']];
 return `
 <div class="ph"><div><h1 class="pt">${t('stockGuide')}</h1><p class="sub">${S.tab==='pallets'?PALLETS.length+' '+tr('طبلية','pallets'):ITEMS.length+' '+t('itemsN')}</p></div>
 <div class="phb">${S.tab==='items'||S.tab==='price'?`<button type="button" class="btn sec xl" id="btnXlsAll" data-xm="${S.tab==='price'?'price':'stock'}" aria-label="${tr('تنزيل Excel','Download Excel')}" title="${tr('تنزيل Excel','Download Excel')}"><img src="assets/excel-icon.png" alt="" width="25" height="24"> <span>${tr('تنزيل Excel','Download Excel')}</span></button>${upBtn(S.tab==='price'?'price':'stock')}`:''}${S.tab==='pallets'?S.plv==='home'?'':`<button type="button" class="btn sec" data-plp="*">${PRI} <span>${tr('طباعة <span class="wl">ملصقات </span>الطبالي','Print pallet<span class="wl"> label</span>s')}</span></button>`:S.tab==='labels'&&S.lv==='home'?'':`<button class="btn sec" id="btnLabels"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 8V3h10v5M7 17H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M7 14h10v7H7zM17.500 11.200h.01"/></svg> ${t('printLabels')}</button>`}</div></div>
 <div class="seg">${tabs.map(([v,k])=>`<button data-tab="${v}" class="${S.tab===v?'on':''}">${t(k)}</button>`).join('')}</div>
 ${!ITEMS.length&&S.tab!=='pallets'?stEmpty():S.tab==='items'?stItems():S.tab==='shelves'?stShelves():S.tab==='pallets'?stPallets():S.tab==='cats'?stCats():S.tab==='labels'?stLabels():stPrice()}`;
};
/* كم في الكيس أو الكرتون الواحد: الرقم من الشيت «كم في الواحد»، واسم الوحدة اللي داخل من هنا */
const INU={'FST-004':['كرتون صغير','small cartons'],'FST-025':['علبة صغيرة','small boxes'],'PKG-011':['شطرطون','tapes'],'ADH-003':['جوز','pairs'],'PKG-012':['رول','rolls'],'ELC-015':['رول','rolls']};
function inOf(i){const n=(PLACES.find(x=>x.c===i.c&&x.n)||{}).n||0;if(!n||!counted(i))return null;const u=INU[i.c]||['حبة','pcs'];return {n,u:tr(u[0],u[1]),s:Math.round(balance(i.c)*n*100)/100}}
const pkL=i=>{const p=inOf(i);return p?`<small class="pkn">${tr('كل ','Each ')+esc(iUnit(i.u))} = ${num(p.n)} ${esc(p.u)}</small><small class="pkn t">${tr('الإجمالي','Total')} ${num(p.s)} ${esc(p.u)}</small>`:''};
const stEmpty=()=>`<div class="card stE"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8V6a3 3 0 0 1 3-3h2M16 3h2a3 3 0 0 1 3 3v2M21 16v2a3 3 0 0 1-3 3h-2M8 21H6a3 3 0 0 1-3-3v-2M7 9v6M10.500 9v6M14 9v6M17 9v6"/></svg><b>${tr('ما فيه أصناف مسجلة للحين','No items recorded yet')}</b><p>${tr('امسح بالجرد أو الاستلام من تطبيق المسح، وكل صنف يطلع هنا مع رفّه وتصنيفه وعدده.','Count or receive with the scan app, and each item shows here with its shelf, category and quantity.')}</p></div>`;
/* ===== صور الأصناف =====
   صور ثابتة مع ملفات الصفحة، واللي تتغير من الصفحة تنحفظ في قاعدة بياناتها، فما تروح مع التحديث ولا تغيير الجهاز */
const PHS=new Set(['ADH-003','BRK-016','ELC-015','FST-004','FST-025','HNG-002','HNG-009','MNF-013','MNF-014','PKG-010','PKG-011','PKG-012','PKG-013']);
const phSrc=c=>{const v=FILES['ph_'+c];return v==='x'?'':v?fileOf('ph_'+c)||(PHS.has(c)?'../assets/items/'+c+'.jpg':''):PHS.has(c)?'../assets/items/'+c+'.jpg':''};
const CAMI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l1.500-2.500h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.500"/></svg>';
function phT(c){const u=phSrc(c);return u?`<img class="phT" src="${u}" alt="" loading="lazy">`:mayDo('in')?`<button type="button" class="phT no" data-ph="${esc(c)}" aria-label="${tr('أضف صورة','Add photo')}">${CAMI}</button>`:`<i class="phT no">${CAMI}</i>`}
function phBig(c){const u=phSrc(c),ok=mayDo('in');return u||ok?`<div class="card phB">${u?`<img src="${u}" alt="${esc(iName(BY_CODE[c]))}">`:`<div class="phE">${CAMI}<span>${tr('ما فيه صورة','No photo yet')}</span></div>`}${ok?`<div class="phb"><button type="button" class="btn sec" data-ph="${esc(c)}">${u?tr('غيّر الصورة','Change photo'):tr('أضف صورة','Add photo')}</button>${u?`<button type="button" class="btn sec" data-phx="${esc(c)}">${tr('احذف','Remove')}</button>`:''}</div>`:''}</div>`:''}
async function phSet(c,d){try{const o=await api({a:'photo',c,d});applyData(o);render();toast(d?tr('انحفظت الصورة عند الكل','Photo saved for everyone'):tr('انحذفت الصورة','Photo removed'))}catch(e){toast(apiMsg(e))}}
function phPick(c){const f=document.createElement('input');f.type='file';f.accept='image/*';f.onchange=()=>{const x=f.files[0];if(!x)return;const im=new Image(),u=URL.createObjectURL(x);toast(tr('يحفظ الصورة…','Saving the photo…'));
  im.onerror=()=>toast(tr('ما قدرت أقرأ الصورة، جرّب صورة ثانية','Could not read the image, try another'));
  im.onload=()=>{const z=Math.min(1,700/Math.max(im.width,im.height)),k=document.createElement('canvas');k.width=Math.max(1,im.width*z|0);k.height=Math.max(1,im.height*z|0);const g=k.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,k.width,k.height);g.drawImage(im,0,0,k.width,k.height);URL.revokeObjectURL(u);
   let q=.82,d=k.toDataURL('image/jpeg',q);while(d.length>=44000&&q>.2){q-=.1;d=k.toDataURL('image/jpeg',q)}
   if(d.length>=44000){const h=document.createElement('canvas');h.width=k.width*.6|0;h.height=k.height*.6|0;h.getContext('2d').drawImage(k,0,0,h.width,h.height);d=h.toDataURL('image/jpeg',.5)}
   phSet(c,d)};im.src=u};f.click()}
document.addEventListener('click',e=>{const a=e.target.closest('[data-ph]'),b=e.target.closest('[data-phx]');if(a||b){e.preventDefault();e.stopPropagation();if(a)phPick(a.dataset.ph);else modalBox('ivmd',`<h3>${tr('تحذف صورة الصنف؟','Remove this photo?')}</h3>`+mBtns(tr('احذف الصورة','Remove photo'),'red'),async()=>{await phSet(b.dataset.phx,'');return ''})}},true);

function stItems(){
 const q=S.qs.trim().toLowerCase();
 let list=ITEMS.filter(i=>!q||(i.c+' '+i.ar+' '+i.en+' '+i.sh).toLowerCase().indexOf(q)>-1);
 const nAll=list.length,nC=list.filter(i=>counted(i)).length;
 if(S.stat==='c')list=list.filter(i=>counted(i));
 if(S.stat==='u')list=list.filter(i=>!counted(i));
 return `
 <div class="bar">
  <label class="srch"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input data-keep="qs" placeholder="${t('searchStock')}" value="${esc(S.qs)}"></label>
  <div class="seg pseg">${[['all',tr('الكل','All'),nAll],['c',t('countedL'),nC],['u',t('uncounted'),nAll-nC]].map(([v,l,n])=>`<button type="button" data-stat="${v}" class="${S.stat===v?'on':''}" aria-pressed="${S.stat===v}"><u>${l}</u> <i>${n}</i></button>`).join('')}</div>
 </div>
 <div class="cnt">${list.length} ${t('itemsN')}</div>
 <div class="card" style="padding:6px 16px"><div class="tw"><table><thead><tr><th>${t('item')}</th><th>${t('rack')}</th><th>${t('balance')}</th><th>${t('barcode')}</th><th></th></tr></thead><tbody>
 ${list.map(i=>`<tr class="clk" data-item="${i.c}"><td class="iname">${phT(i.c)}<b>${esc(iName(i))}</b><span class="code">MTN-${i.c}</span></td><td>${i.sh==='—'?(l=>l.length?`<b class="rkb" dir="ltr">${esc(l[0].p)}</b>`:'<b>—</b>')(plOf(i.c)):`<b class="rkb" dir="ltr">${esc(i.sh)}</b>`}</td><td>${counted(i)?'<b>'+esc(balTxt(i))+'</b>'+pkL(i):`<span class="pill ghost">${t('uncounted')}</span>`}</td><td>${qrCell(i.c)}</td>${ROWGO}</tr>`).join('')||`<tr><td colspan="5" class="muted" style="text-align:center;padding:26px">${t('noRes')}</td></tr>`}
 </tbody></table></div></div>`;
}
const GOCHV='<svg class="gochv" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
const STN='<svg viewBox="-3 -3 931 1171" aria-hidden="true"><use href="#stn"/></svg>';
const svHead=(to,h,at='sv')=>`<div class="ph bkh svh"><button type="button" class="back" data-${at}="${to}" aria-label="${tr('رجوع','Back')}" title="${tr('رجوع','Back')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button><div><h2>${h}</h2></div></div>`;
/* أول ما تفتح الأرفف: كردين */
function shHome(){
 return `${standDefs()}<div class="shome">
 <div class="shc lt"><b>${tr('ستاند الأرفف','ROFF STAND')}</b><span class="shp" dir="ltr">${STN}</span></div>
 <button type="button" class="shc dk" data-sv="one"><b>${tr('عرض ستاندات الأرفف','Show ROFF STANDS')}</b><span class="shp" dir="ltr">${STN+STN+STN}</span><em>${tr('عرض الكل','View all')} ${GOCHV}</em></button></div>`}
function standDefs(){
 const up=x=>{let h='';for(let y=12;y<1125;y+=30.2)for(const d of[15,34])h+=`<circle cx="${x+d}" cy="${y+2}" r="4"/><rect x="${x+d-2.4}" y="${y+2}" width="4.8" height="11" rx="2.4"/>`;return `<rect x="${x}" y="1" width="50" height="1146" fill="#FBF9F3"/><g fill="#2B2F1C" stroke="none">${h}</g><rect x="${x-11}" y="1147" width="72" height="15" rx="3" fill="#FBF9F3"/>`};
 const bm=y=>`<rect x="56" y="${y}" width="813" height="39" fill="#D8E2C4"/><path d="M56 ${y+6}H869" stroke-width="2.4"/>${[42,860].map(x=>`<rect x="${x}" y="${y-13}" width="23" height="73" fill="#FBF9F3"/><circle cx="${x+11.5}" cy="${y+1}" r="6" fill="#E7EBD2"/><circle cx="${x+11.5}" cy="${y+46}" r="6" fill="#E7EBD2"/>`).join('')}`;
 return `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="stn" viewBox="-3 -3 931 1171"><g stroke="#2B2F1C" stroke-width="3.6">${up(12)}${up(863)}${bm(303)}${bm(672)}</g></symbol></svg>`;
}
function stShelves(){
 if(S.sv==='home')return shHome();
 const N=(f)=>ITEMS.filter(f).length,shelves=[...new Set(ITEMS.map(i=>i.sh))].sort();
 /* الحرف = الستاند (A-G)، والرقم = الرف: 1 فوق، 2 بالوسط، 3 تحت */
 const ok=x=>/^[A-Z][1-3]$/.test(x),stands=[...new Set(shelves.filter(ok).map(x=>x[0]))],rest=shelves.filter(x=>!ok(x));
 const cur=shelves.includes(S.shelf)||stands.includes(S.shelf)?S.shelf:stands[0];
 if(stands.includes(cur[0]))S.std=cur[0];
 const A=stands.includes(S.std)?S.std:stands[0],whole=cur.length===1&&stands.includes(cur);
 const list=ITEMS.filter(i=>whole?i.sh[0]===cur:i.sh===cur).sort((a,b)=>whole?a.sh.localeCompare(b.sh):0);
 const cnt=x=>N(i=>i.sh[0]===x),max=Math.max(...stands.map(cnt)),mx=Math.max(...shelves.map(x=>N(i=>i.sh===x)));
 return ` ${standDefs()}${svHead('home',tr('كل ستاندات الأرفف','All ROFF STANDS'))}
 <div class="rwrap ${rest.includes(cur)?'solo':''}">
 <div class="bays picks">${stands.map(x=>`<button type="button" class="bay pick ${x===cur[0]&&cur!=='—'?'on':''}" data-bay="${x}" aria-pressed="${x===cur[0]}" aria-label="${t('corridor')} ${x}"><b>${x}</b><span>${cnt(x)} ${t('itemsN')}</span><div class="meter"><i style="width:${Math.round(cnt(x)/max*100)}%"></i></div></button>`).join('')}${rest.map(x=>`<button type="button" class="bay pick nork ${x===cur?'on':''}" data-bay="${esc(x)}" aria-pressed="${x===cur}"><b>${x==='—'?t('noRack'):esc(x)}</b><span>${N(i=>i.sh===x)} ${t('itemsN')}</span><div class="meter"><i style="width:${Math.round(N(i=>i.sh===x)/max*100)}%"></i></div></button>`).join('')}</div>
 ${rest.includes(cur)?'':`<div class="saside"><div class="stand"><div class="sdr" dir="ltr"><svg viewBox="-3 -3 931 1171" aria-hidden="true"><use href="#stn"/></svg>${[1,2,3].map(k=>{const c=A+k,n=N(i=>i.sh===c);return `<button type="button" class="rz z${k} ${c===cur?'on':''}" data-bay="${c}" aria-pressed="${c===cur}" aria-label="${t('rack')} ${c}، ${n} ${t('itemsN')}"><b>${c}</b><span dir="auto">${n} ${t('itemsN')}</span></button>`}).join('')}</div><div class="snm"><b>${t('corridor')} <i dir="ltr">${A}</i></b><span>${cnt(A)} ${t('itemsN')}</span></div></div>
</div>`}
 <div class="card"><div class="ch"><h3>${cur==='—'?tr('أصناف بدون رف','Items with no ROFF'):whole?tr('أصناف ستاند الأرفف '+cur,'ROFF STAND '+cur+' items'):tr('أصناف الرف '+esc(cur),'ROFF '+esc(cur)+' items')}</h3>${rest.includes(cur)?`<span class="cnt">${list.length} ${t('itemsN')}</span>`:`<div class="seg pseg sseg">${[[A,tr('الكل','All'),cnt(A)],...[1,2,3].map(k=>[A+k,A+k,N(i=>i.sh===A+k)])].map(([v,l,n])=>`<button type="button" data-bay="${v}" class="${v===cur?'on':''}" aria-pressed="${v===cur}"><u>${l}</u> <i>${n}</i></button>`).join('')}</div>`}</div>
 <div class="tw"><table><thead><tr><th>${t('item')}</th>${whole?`<th>${t('rack')}</th>`:''}<th>${t('balance')}</th><th>${t('barcode')}</th><th class="rgo"></th></tr></thead><tbody>
 ${list.map((i,ix)=>`${whole&&(!ix||list[ix-1].sh!==i.sh)?`<tr class="grp"><td colspan="5"><div><b dir="ltr">${esc(i.sh)}</b><span>${[tr('الرف اللي فوق','Top'),tr('الرف اللي بالوسط','Middle'),tr('الرف اللي تحت','Bottom')][i.sh[1]-1]}</span><em>${N(y=>y.sh===i.sh)} ${t('itemsN')}</em></div></td></tr>`:''}<tr class="clk" data-item="${i.c}"><td class="iname">${phT(i.c)}<b>${esc(iName(i))}</b><span class="code">MTN-${i.c}</span></td>${whole?`<td>${i.sh==='—'?(l=>l.length?`<b class="rkb" dir="ltr">${esc(l[0].p)}</b>`:'<b>—</b>')(plOf(i.c)):`<b class="rkb" dir="ltr">${esc(i.sh)}</b>`}</td>`:''}<td>${counted(i)?'<b>'+esc(balTxt(i))+'</b>'+pkL(i):`<span class="pill ghost">${t('uncounted')}</span>`}</td><td>${qrCell(i.c)}</td>${ROWGO}</tr>`).join('')}
 </tbody></table></div></div></div>`;
}
function stCats(){
 const q=S.qc.trim().toLowerCase();
 const cats=[...new Set(ITEMS.map(i=>i.k))].filter(c=>!q||c.toLowerCase().indexOf(q)>-1||(CAT_EN[c]||'').toLowerCase().indexOf(q)>-1);
 if((!S.cat||cats.indexOf(S.cat)<0)&&cats.length)S.cat=cats[0];
 const max=Math.max(...cats.map(c=>ITEMS.filter(i=>i.k===c).length),1);
 const cur=S.cat, list=ITEMS.filter(i=>i.k===cur);
 return `
 <div class="bar"><label class="srch"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input data-keep="qc" placeholder="${t('searchCat')}" value="${esc(S.qc)}"></label></div>
 <div class="bays cats">${cats.map(c=>{const n=ITEMS.filter(i=>i.k===c).length;const p=Math.round(n/max*100);return `<button class="bay ${c===cur?'on':''} ${p>=80?'hot':''}" data-cat="${esc(c)}"><b>${esc(iCat(c))}</b><span>${n} ${t('itemsN')}</span><div class="meter"><i style="width:${p}%"></i></div></button>`}).join('')||`<div class="muted" style="text-align:center;padding:20px">${t('noRes')}</div>`}</div>
 ${cur?`<div class="card"><div class="ch"><h3>${esc(iCat(cur))}</h3><span class="cnt">${list.length} ${t('itemsN')}</span></div>
 <div class="tw"><table><thead><tr><th>${t('item')}</th><th>${t('rack')}</th><th>${t('balance')}</th><th>${t('barcode')}</th><th class="rgo"></th></tr></thead><tbody>
 ${list.map(i=>`<tr class="clk" data-item="${i.c}"><td class="iname">${phT(i.c)}<b>${esc(iName(i))}</b><span class="code">MTN-${i.c}</span></td><td>${i.sh==='—'?(l=>l.length?`<b class="rkb" dir="ltr">${esc(l[0].p)}</b>`:'<b>—</b>')(plOf(i.c)):`<b class="rkb" dir="ltr">${esc(i.sh)}</b>`}</td><td>${counted(i)?'<b>'+esc(balTxt(i))+'</b>'+pkL(i):`<span class="pill ghost">${t('uncounted')}</span>`}</td><td>${qrCell(i.c)}</td>${ROWGO}</tr>`).join('')}
 </tbody></table></div></div>`:''}`;
}
/* تبويب ملصقات الباركود: معاينة الملصق نفسه، وفلتر بالستاند والرف، وطباعة المعروض */
const LSEL=new Set(),PRI='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 8V3h10v5M7 17H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M7 14h10v7H7zM17.500 11.200h.01"/></svg>';
const lbFound=()=>{const q=S.ql.trim().toLowerCase();return ITEMS.filter(i=>!q||(i.c+' '+i.ar+' '+i.en+' '+i.sh).toLowerCase().indexOf(q)>-1)};
const lbIn=(i,f)=>f==='all'||(f.length===1&&f!=='—'?i.sh[0]===f:i.sh===f);
/* البحث يدوّر في كل الأصناف، وبدون بحث يعرض الستاند المختار */
const lbList=()=>(S.ql.trim()?lbFound():ITEMS.filter(i=>lbIn(i,S.lb))).sort((a,b)=>a.sh.localeCompare(b.sh));
/* الملصق الحقيقي يطلع لصنف واحد لما تضغط كرته */
function lbView(c){const it=BY_CODE[c],w=document.createElement('div'),bk=document.activeElement;w.className='modal lbv';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');w.setAttribute('aria-label',iName(it));
 w.innerHTML=`<div class="box"><div class="lb"><span class="stk">${stkHTML(it,'cqw')}</span></div><div class="lbx"><button type="button" class="btn" data-stk="${c}">${PRI} ${tr('طباعة','Print')}</button><button type="button" class="btn sec" data-x>${tr('إغلاق','Close')}</button></div></div>`;
 const off=()=>{w.remove();document.removeEventListener('keydown',ky);bk&&bk.focus&&bk.focus()},ky=e=>{if(e.key==='Escape')off()};
 w.addEventListener('click',e=>{if(e.target===w||e.target.closest('[data-x]'))off()});document.addEventListener('keydown',ky);document.body.appendChild(w);drawQRs();w.querySelector('[data-stk]').focus()}
function lbBtns(n){const k=LSEL.size;return `${k?`<button type="button" class="btn sec" data-lbclr>${tr('إلغاء التحديد','Clear')}</button>`:''}<button type="button" class="btn" data-lbprint ${k||n?'':'disabled'}>${PRI} ${k?tr('طباعة المحدد','Print selected'):tr('طباعة المعروض','Print shown')} <i>${k||n}</i></button>`}
/* رسمة ملصق عامة بدون اسم ولا رقم */
function lbArt(){
 const P=['1111111010101111111','1000001011001000001','1011101001101011101','1011101010001011101','1011101011101011101','1000001000101000001','1111111010101111111','0000000011000000000','1101011110110101101','0110100101001110010','1011011011110010111','0101100100101101001','0000000010110100101','1111111001011110110','1000001011010001101','1011101010111011011','1011101001100110100','1000001010011101011','1111111011010010110'];
 const q=P.map((l,y)=>[...l].map((c,x)=>c==='1'?`M${x} ${y}h1v1h-1z`:'').join('')).join('');
 return `<svg class="lba" viewBox="0 0 400 200" aria-hidden="true"><rect x="1.5" y="1.5" width="397" height="197" rx="15" fill="#fff" stroke="#2B2F1C" stroke-width="3"/><path d="M1.5 160h397v23.5a15 15 0 0 1-15 15h-367a15 15 0 0 1-15-15z" fill="#14180B"/><rect x="17" y="15" width="132" height="132" rx="12" fill="none" stroke="#14180B" stroke-width="3"/><path transform="translate(30.500 28.500) scale(5.530)" d="${q}" fill="#14180B" shape-rendering="crispEdges"/><rect x="170" y="22" width="196" height="17" rx="8.500" fill="#14180B"/><rect x="170" y="48" width="122" height="11" rx="5.500" fill="#A9B58B"/><g fill="none" stroke="#14180B" stroke-width="3"><path d="M173 84v62M228 84v62M173 106h55M173 126h55"/></g><rect x="174" y="86" width="53" height="19" fill="#14180B"/><rect x="248" y="92" width="62" height="10" rx="5" fill="#A9B58B"/><rect x="248" y="112" width="48" height="32" rx="8" fill="#14180B"/><rect x="24" y="173" width="138" height="13" rx="6.500" fill="#fff"/><rect x="286" y="175" width="92" height="9" rx="4.500" fill="#fff" opacity=".6"/></svg>`}
function lbHome(){const a=lbArt();return `<div class="shome lhome">
 <div class="shc lt"><b>${tr('ملصق الباركود','Barcode label')}</b><span class="shp" dir="ltr">${a}</span></div>
 <button type="button" class="shc dk" data-lv="one"><b>${tr('عرض ملصقات الباركود','Show barcode labels')}</b><span class="shp" dir="ltr">${a+a+a+a}</span><em>${tr('عرض الكل','View all')} ${GOCHV}</em></button></div>`}
function stLabels(){
 if(S.lv==='home')return lbHome();
 const list=lbList(),n=f=>ITEMS.filter(i=>lbIn(i,f)).length,sr=!!S.ql.trim(),A=!sr&&/^[A-Z]/.test(S.lb)?S.lb[0]:'';
 const st=[...new Set(ITEMS.map(i=>i.sh).filter(x=>/^[A-Z][1-3]$/.test(x)).map(x=>x[0]))].sort();
 const b=(v,l,on)=>`<button type="button" data-lb="${v}" class="${on?'on':''}" aria-pressed="${on}"><u>${l}</u> <i>${n(v)}</i></button>`;
 const c=(v,on)=>`<button type="button" class="lsc ${on?'on':''} ${v==='—'?'no':''}" data-lb="${v}" aria-pressed="${on}"><b>${v==='—'?t('noRack'):v}</b><span>${n(v)} ${t('itemsN')}</span></button>`;
 return `${svHead('home',tr('كل ملصقات الباركود','All barcode labels'),'lv')}<div class="lbw"><div class="lside">${st.map(x=>c(x,A===x)).join('')}${c('—',!sr&&S.lb==='—')}</div><div class="lmain">
 <div class="bar lbbar"><label class="srch"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input data-keep="ql" placeholder="${t('searchStock')}" value="${esc(S.ql)}"></label><div class="lbact">${lbBtns(list.length)}</div></div>
 ${A?`<div class="lbf"><div class="seg pseg">${b(A,tr('الكل','All'),S.lb===A)}${[1,2,3].map(k=>b(A+k,A+k,S.lb===A+k)).join('')}</div></div>`:''}
 <div class="lbg">${list.map(i=>`<div class="lbi ${LSEL.has(i.c)?'on':''}" data-lbc="${i.c}"><button type="button" class="lbk" data-lbsel aria-pressed="${LSEL.has(i.c)}" aria-label="${tr('تحديد','Select')} ${esc(iName(i))}"><s></s></button><button type="button" class="lbm" data-lbv="${i.c}" title="${tr('عرض الملصق','Show label')}">${i.sh==='—'?'':`<b class="rkb" dir="ltr">${esc(i.sh)}</b>`}<span><b>${esc(iName(i))}</b><em dir="ltr">MTN-${i.c}</em></span></button></div>`).join('')||`<p class="muted" style="padding:26px;text-align:center">${t('noRes')}</p>`}</div></div></div>`}
/* كردين التسعير */
function prHome(){
 const cu=t('sar'),nP=ITEMS.filter(i=>PRICES[i.c]!==undefined).length,N=ITEMS.length,p=Math.round(nP/N*100);
 const keys=[0,1,2,3].map(y=>[0,1,2].map(x=>`<rect x="${26+x*40}" y="${112+y*40}" width="32" height="32" rx="9" fill="#fff"/>`).join('')).join('');
 const calc=`<g><rect x="2" y="2" width="184" height="290" rx="30" fill="#fff" stroke="#3F4C24" stroke-width="3"/><rect x="18" y="20" width="152" height="66" rx="16" fill="#3F4C24"/><text x="152" y="64" text-anchor="end" font-size="34" font-weight="800" fill="#fff" direction="ltr">0.00</text><rect x="16" y="100" width="156" height="174" rx="18" fill="#C4D8AE"/>${keys}<rect x="146" y="112" width="18" height="72" rx="8" fill="#5B6B3B"/><rect x="146" y="192" width="18" height="72" rx="8" fill="#5B6B3B"/></g>`;
 const tag=(f,c)=>`<path d="M0 34 30 4a13 13 0 0 1 9-4h77a13 13 0 0 1 13 13v44a13 13 0 0 1-13 13H39a13 13 0 0 1-9-4Z" transform="translate(0 -1)" fill="${f}" stroke="${c}" stroke-width="3" stroke-linejoin="round"/><circle cx="30" cy="34" r="6.500" fill="none" stroke="${c}" stroke-width="3"/><text x="83" y="43" text-anchor="middle" font-size="25" font-weight="800" fill="${c}">${cu}</text>`;
 const a1=`<svg class="pra" viewBox="0 0 320 300" aria-hidden="true"><circle cx="160" cy="152" r="146" fill="#fff" opacity=".5"/><g transform="translate(66 3)">${calc}</g><g class="tg1" transform="translate(196 176) rotate(-10)">${tag('#5B6B3B','#fff')}</g><g class="tg2" transform="translate(4 66) rotate(9) scale(.74)">${tag('#fff','#3F4C24')}</g></svg>`;
 const row=(y,o,w,x)=>`<g transform="translate(${x} ${y})" opacity="${o}"><rect width="300" height="62" rx="18" fill="#fff"/><rect x="14" y="14" width="34" height="34" rx="10" fill="#C4D8AE"/><path d="M24 24v14M28 24v14M31.500 24v14M36 24v14" stroke="#3F4C24" stroke-width="2.600"/><rect x="62" y="18" width="${w}" height="10" rx="5" fill="#3F4C24"/><rect x="62" y="35" width="${w*.55}" height="8" rx="4" fill="#A9B58B"/><rect x="224" y="16" width="62" height="30" rx="15" fill="#5B6B3B"/><text x="255" y="37" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">${cu}</text></g>`;
 const a2=`<svg class="pra" viewBox="0 0 340 236" aria-hidden="true">${row(4,1,120,34)}${row(84,1,92,6)}${row(164,1,132,34)}</svg>`;
 return `<div class="shome phome">
 <div class="shc lt"><b>${tr('تسعير الأصناف','Item pricing')}</b><span class="shp">${a1}</span><div class="prg"><span>${tr('المسعّر','Priced')} <b dir="ltr">${nP} / ${N}</b></span><i><u style="width:${p}%"></u></i></div></div>
 <button type="button" class="shc dk" data-pv="one"><b>${tr('عرض الأصناف والأسعار','Show items and prices')}</b><span class="shp">${a2}</span><em>${tr('عرض الكل','View all')} ${GOCHV}</em></button></div>`}
function stPrice(){
 if(S.pv==='home')return prHome();
 const q=S.qp.trim().toLowerCase();
 const isP=i=>PRICES[i.c]!==undefined,found=ITEMS.filter(i=>!q||(i.c+' '+i.ar+' '+i.en).toLowerCase().indexOf(q)>-1),nP=found.filter(isP).length;
 const list=found.filter(i=>S.pf==='all'||(S.pf==='yes')===isP(i));
 if((!S.pcode||!BY_CODE[S.pcode])&&list.length)S.pcode=list[0].c;
 const it=BY_CODE[S.pcode];
 const pr=it?PRICES[it.c]:undefined;
 return `
 ${svHead('home',tr('تسعير الأصناف','Item pricing'),'pv')}
 <div class="grid2">
  <div class="card"><label class="srch" style="margin-bottom:10px"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input data-keep="qp" placeholder="${t('searchItem')}" value="${esc(S.qp)}"></label>
   <div class="seg pseg">${[['all',tr('الكل','All'),found.length],['yes',tr('مسعّر','Priced'),nP],['no',tr('غير مسعّر','Not priced'),found.length-nP]].map(([v,l,n])=>`<button type="button" data-pf="${v}" class="${S.pf===v?'on':''}" aria-pressed="${S.pf===v}"><u>${l}</u> <i>${n}</i></button>`).join('')}</div>
   <div class="plist">${list.map(i=>`<button class="prow ${it&&i.c===it.c?'on':''}" data-pcode="${i.c}"><span><b>${esc(iName(i))}</b><span class="code">MTN-${i.c}</span></span><span class="cnt num">${PRICES[i.c]!==undefined?num(PRICES[i.c])+' '+t('sar'):''}</span></button>`).join('')||`<div class="muted" style="padding:16px;text-align:center">${t('noRes')}</div>`}</div>
  </div>
  ${it?`<div class="card pcard"><div class="calc">
   <span class="code">MTN-${it.c}</span>
   <h3 class="pnm">${esc(iName(it))}</h3>
   <div class="pbig num">${S.pbuf!==''?esc(S.pbuf):(pr!==undefined?num(pr):'0.00')} <small>${t('sar')}</small></div>
   <p class="pst">${S.pbuf!==''?tr('غير محفوظ','Not saved'):pr===undefined?t('notPriced'):`<span class="ok">${counted(it)?t('totVal')+': '+num(pr*balance(it.c))+' '+t('sar'):tr('تم الحفظ','Saved')}</span>`}</p>
   <div class="ppad">${['1','2','3','⌫','4','5','6','7','8','9','C','0','.'].map(k=>`<button data-pk="${k}" class="${k==='C'||k==='⌫'?'f':k==='0'?'z':''}"${k==='⌫'?` aria-label="${tr('مسح رقم','Delete digit')}"`:k==='C'?` aria-label="${tr('مسح الكل','Clear')}"`:''}>${k==='⌫'?'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 5H9l-6 7 6 7h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1z"/><path d="m12 9 6 6M18 9l-6 6"/></svg>':k}</button>`).join('')}</div>
   <button class="btn block" id="pSave">${t('savePrice')}</button>
  </div></div>`:''}
 </div>`;
}

V.item=()=>{
 const it=BY_CODE[S.item];
 if(!it)return '—';
 const mv=MOVES.filter(m=>m.code===it.c&&!m.x).slice().reverse().slice(0,2);
 return `
 <div class="ph bkh"><button type="button" class="back" data-tabgo="items" aria-label="${tr('رجوع للأصناف','Back to items')}" title="${tr('رجوع للأصناف','Back to items')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button><div><h1 class="pt">${esc(iName(it))}</h1><span class="code" style="font-size:13px">MTN-${it.c}</span></div></div>
 <div class="iband">
  <div class="bc"><span>${t('rack')}</span><b>${(l=>l.length?l.map(x=>`<bdi>${esc(x.p)}</bdi>${l.length>1?` <small>(${num(x.q)})</small>`:''}`).join('، '):esc(it.sh))(plOf(it.c))}</b></div>
  <div class="bc"><span>${t('balance')}</span><b>${esc(balTxt(it))}</b>${pkL(it)}</div>
  <div class="bc"><span>${t('category')}</span><b style="font-size:13px">${esc(iCat(it.k))}</b></div>
 </div>
 <div class="grid2">
  <div class="card"><div class="ch"><h3>${t('last2')}</h3></div>${movesTable(mv)}</div>
  <div class="phC">${phBig(it.c)}<div class="card" style="text-align:center">
   <div class="qrbig" data-qr="MTN-${it.c}"></div>
   <p class="sub" style="margin-top:8px">${t('itemBC')} · MTN-${it.c}</p>
   <div style="display:flex;gap:10px;margin-top:14px">
    <button class="btn block" data-form="in" data-pre="${it.c}">${t('rcv')}</button>
    <button class="btn org block" data-form="out" data-pre="${it.c}">${t('iss')}</button>
   </div>
   <button class="btn sec block" style="margin-top:10px" data-stk="${it.c}">${tr('طباعة ستيكر الصنف','Print item sticker')} <span class="num" dir="ltr">40×20 mm</span></button>
  </div></div>
 </div>`;
};

/* ===== render ===== */
function render(){
 {const c=(USERS[ME]||{}).can;c?document.documentElement.setAttribute('data-can',c):document.documentElement.removeAttribute('data-can')}
 if(ME==='radwan')L='ar'; /* يوزر رضوان عربي فقط */
 document.documentElement.lang=L;document.documentElement.dir=L==='ar'?'rtl':'ltr';
 document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
 const ICO={
  globe:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/></svg>',
  moon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  sun:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  out:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-4M10 17l5-5-5-5M15 12H3"/></svg>'
 };
 const lb=document.getElementById('langBtn');if(lb){lb.hidden=ME==='radwan';if(lb.dataset.txt)lb.textContent=L==='ar'?'EN':'ع';else if(lb.dataset.ico)lb.innerHTML=ICO.globe;else lb.textContent=lb.dataset.mini?'🌐':(L==='ar'?'🌐 English':'🌐 عربي')}
 const dark=document.documentElement.getAttribute('data-theme')==='dark';
 const db=document.getElementById('darkBtn');if(db){if(db.dataset.ico)db.innerHTML=dark?ICO.sun:ICO.moon;else db.textContent=db.dataset.mini?(dark?'☀️':'🌙'):(dark?t('sunny'):t('dark'))}
 const ob=document.getElementById('outBtn');if(ob){if(ob.dataset.ico)ob.innerHTML=ICO.out;else ob.textContent=ob.dataset.mini?'⎋':t('logout')}
 const be=document.getElementById('btnEnter');if(be)be.textContent=t('enter');
 document.querySelectorAll('[data-nav]').forEach(b=>b.classList.toggle('on',navOf(S.page)===b.dataset.nav));
 const main=document.getElementById('main');const pl0=main&&main.querySelector('.plist'),plK=[S.pf,S.qp].join('|'),plT=pl0&&pl0.dataset.k===plK?pl0.scrollTop:0;
 if(main)main.innerHTML=ME&&V[S.page]?V[S.page]():'';
 {const pl=main&&main.querySelector('.plist');if(pl){pl.dataset.k=plK;pl.scrollTop=plT}}
 if(window.THEME&&window.THEME.after)window.THEME.after(S.page,H);
 drawQRs();
 motion();
}
function topMid(){const m=document.querySelector('.mid');if(m)m.scrollTop=0;window.scrollTo(0,0)}
function go(p,o){if(p==='form'){const f=(o&&o.ft)||S.ft;if(!mayDo(f))o={...(o||{}),ft:USERS[ME].can}}S.page=p;if(o){if(o.ft)S.ft=o.ft;if(o.pre&&BY_CODE[o.pre]&&p==='form'&&!dr(S.ft).lines.some(l=>l.c===o.pre))ivAdd(o.pre);if(o.doc!==undefined)S.doc=o.doc;if(o.item!==undefined)S.item=o.item;if(o.tab){S.tab=o.tab;if(o.tab==='shelves')S.sv=o.sv||'home';if(o.tab==='labels')S.lv='home';if(o.tab==='price')S.pv='home'}if(o.lf)S.lf=o.lf}window.scrollTo(0,0);render()}
/* ===== الحركة: تشتغل عند فتح الصفحة أو تغيير التبويب، مو مع كل حرف بحث ===== */
let MSTD='',MKEY='',MROW='',MT=0;
function motion(){
 const main=document.getElementById('main'),app=document.getElementById('app');
 if(!main||!main.animate||!app||app.classList.contains('hide')){MKEY='';return}
 const key=[S.page,S.tab,S.tab==='shelves'?S.sv:S.tab==='labels'?S.lv:S.tab==='price'?S.pv:'',S.item,S.doc,S.ft,L,ME].join('|'),row=[S.lf,S.day,S.cat,S.shelf].join('|');
 const full=key!==MKEY,part=!full&&row!==MROW;MKEY=key;MROW=row;
 if(!full&&!part)return;
 const k0=document.documentElement.dir==='ltr'?-1:1,calm=matchMedia('(prefers-reduced-motion: reduce)').matches,E='cubic-bezier(.22,1,.36,1)';
 const $=q=>[...main.querySelectorAll(q)];
 const run=(e,from,dur,delay)=>e.animate([calm?{opacity:0}:from,{opacity:1,transform:'none'}],{duration:calm?250:dur,delay:calm?0:delay,easing:E,fill:'backwards'});
 const vh=innerHeight,seen=e=>{const b=e.getBoundingClientRect();return b.width&&b.top<vh};
 $('tbody tr,.orow,.prow').filter(seen).slice(0,16).forEach((e,i)=>run(e,{opacity:0,transform:'translateX(-26px)'},480,(full?320:0)+i*45));
 /* أشرطة التصنيفات والأرفف: تمتلي مثل التحميل والعدد يعد معها */
 if(!calm)$(full?'.bay':'.bay.on').filter(seen).forEach((b,i)=>{
  const m=b.querySelector('.meter i'),sp=b.querySelector('span'),d=full?260+Math.min(i,24)*55:0,D=1000;
  if(m){m.animate([{width:'0%'},{width:m.style.width}],{duration:D,delay:d,easing:'cubic-bezier(.3,.7,.2,1)',fill:'backwards'});
   b.querySelector('.meter').classList.add('load');setTimeout(()=>{const x=b.querySelector('.meter');x&&x.classList.remove('load')},d+D)}
  const h=sp&&sp.textContent.match(/^(\d+)(.*)$/s);if(!full||!h)return;
  const n=+h[1],t0=performance.now()+d;sp.textContent='0'+h[2];
  (function step(now){if(!main.contains(sp))return;const k=Math.min(1,Math.max(0,(now-t0)/D));sp.textContent=Math.round(n*(1-Math.pow(1-k,3)))+h[2];if(k<1)requestAnimationFrame(step)})(performance.now());
 });
 const sk=$('.stand').length?S.std:'',nst=sk!==MSTD;MSTD=sk;
 if(!full&&!calm&&nst)$('.rz').forEach((z,k)=>z.animate([{opacity:0,transform:'translateX(-40px)'},{opacity:1,transform:'none'}],{duration:420,delay:k*90,easing:E,fill:'backwards'}));
 else if(!full&&!calm)$('.rz.on').forEach(e=>e.animate([{transform:'scale(.93)'},{transform:'scale(1.03)',offset:.6},{transform:'none'}],{duration:380,easing:'ease-out'}));
 if(!full)return;
 {const md=main.parentElement,cs=getComputedStyle(md);main.style.minHeight='';const free=md.getBoundingClientRect().bottom-main.getBoundingClientRect().top-md.scrollTop-parseFloat(cs.paddingBottom);if(free>main.offsetHeight)main.style.minHeight=Math.floor(free)+'px'}
 main.classList.add('moving');clearTimeout(MT);MT=setTimeout(()=>{main.classList.remove('moving');main.style.minHeight=''},1500);
 /* كروت الاستلام والصرف في الحركات: بالعربي من اليمين إلى اليسار، وبالإنجليزي من اليسار إلى اليمين */
 const mb=main.getBoundingClientRect(),rt=L==='ar';
 /* الجوال: كل كرت يدخل من جهته، اليمين من اليمين واليسار من اليسار */
 const mobile=matchMedia('(max-width:900px)').matches;
 if(mobile)$('.atile,.atile2').forEach(e=>{const b=e.getBoundingClientRect();if(!b.width)return;
  const right=b.left+b.width/2>mb.left+mb.width/2;
  run(e,{opacity:0,transform:'translateX('+(right?mb.right-b.left+40:-(b.right-mb.left+40))+'px)'},850,140);
  const g=e.querySelector('img,svg'),k=right?1:-1;
  if(g&&!calm)g.animate([{transform:'translateX('+30*k+'px) rotate('+5*k+'deg)'},{transform:'translateX('+-8*k+'px) rotate('+-2*k+'deg)',offset:.65},{transform:'none'}],{duration:950,delay:260,easing:'ease-out',fill:'backwards'})});
 else $('.atile2').map(e=>({e,b:e.getBoundingClientRect()})).sort((a,b)=>(rt?a.b.left-b.b.left:b.b.left-a.b.left)||a.b.top-b.b.top).forEach(({e,b},i)=>{
  const dx=rt?mb.right-b.left+60:-(b.right-mb.left+60),k=rt?-1:1;
  run(e,{opacity:0,transform:'translateX('+dx+'px)'},850,80+i*130);
  const g=e.querySelector('img,svg');
  if(g&&!calm)g.animate([{transform:'translateX('+(-34*k)+'px) rotate('+(-5*k)+'deg)'},{transform:'translateX('+9*k+'px) rotate('+2*k+'deg)',offset:.65},{transform:'none'}],{duration:1000,delay:180+i*130,easing:'ease-out',fill:'backwards'});
 });
 /* كروت الرئيسية الثلاثة: تطلع من تحت إلى فوق */
 if(!mobile)$('.atile').forEach((e,i)=>{
  run(e,{opacity:0,transform:'translateY(330px)'},900,140+i*150);
  const g=e.querySelector('img,svg');
  if(g&&!calm)g.animate([{transform:'translateY(46px)'},{transform:'translateY(-7px)',offset:.7},{transform:'none'}],{duration:950,delay:280+i*150,easing:'ease-out',fill:'backwards'});
 });
 if(full)$('.lsc').forEach((e,i)=>run(e,{opacity:0,transform:'translateX('+k0*70+'px)'},460,120+i*60));
 $('.shc').forEach((e,i)=>run(e,{opacity:0,transform:mobile?'translateX('+(i?-1:1)*k0*120+'px)':'translateY(90px)'},800,120+i*150));
 $('.pt,.bigT,.sub').forEach(e=>run(e,{opacity:0,transform:'translateX(-24px)'},500,0));
 $('.bar,.card,.ovcard,.stats,.rbar,.ohead').filter(seen).forEach((e,i)=>run(e,{opacity:0,transform:'translateY(22px)'},600,120+i*80));
 $('.bay').filter(seen).slice(0,30).forEach((e,i)=>run(e,{opacity:0,transform:'translateY(16px) scale(.94)'},460,120+i*55));
 $('.stand').forEach((e,i)=>{run(e,{opacity:0,transform:'translateY(60px)'},700,120+i*90);
  e.querySelectorAll('.rz').forEach((z,k)=>run(z,{opacity:0,transform:'scaleX(0)'},480,420+i*90+k*110))});
 if(calm)return;
 /* العمود الجانبي: كل جزء يدخل لحاله */
 const rail=main.querySelector('.rail1');
 if(rail){
  const R=q=>[...rail.querySelectorAll(q)],B='cubic-bezier(.25,1.4,.4,1)';
  R('h3').forEach((e,i)=>run(e,{opacity:0,transform:'translateX(-28px)'},520,200+i*650));
  /* الكرتين بنفس حركة pop وبنفس اللحظة */
  R('.thumb').forEach(e=>{const P=(el,d)=>el.animate([{opacity:0,transform:'scale(.3)'},{opacity:1,transform:'scale(1.12)',offset:.6},{transform:'scale(.96)',offset:.8},{opacity:1,transform:'none'}],{duration:620,delay:d,easing:'ease-out',fill:'backwards'});
   P(e,300);const g=e.querySelector('img');g&&P(g,480)});
  R('.kv1').forEach((e,i)=>run(e,{opacity:0,transform:'translateX(-30px)'},480,620+i*100));
  R('.recbox').forEach(e=>{run(e,{opacity:0,transform:'translateY(30px) scale(.94)'},600,950);
   const g=e.querySelector('img');if(!g)return;
   g.animate([{opacity:0,transform:'translateY(-46px)'},{opacity:1,transform:'none'}],{duration:850,delay:1100,easing:B,fill:'backwards'});
   /* لمبة الرف تومض */
   const l=document.createElement('i');l.className='lamp';l.style.left=(g.offsetLeft+g.offsetWidth*0.830)+'px';l.style.top=(g.offsetTop+g.offsetHeight*0.216)+'px';e.appendChild(l);
   l.animate([{opacity:0,transform:'scale(.4)'},{opacity:1,transform:'scale(1.15)',offset:.4},{opacity:0,transform:'scale(1.5)'}],{duration:700,delay:1900,iterations:4,easing:'ease-in-out'}).onfinish=()=>l.remove()});
  R('.btn').forEach(e=>{run(e,{opacity:0,transform:'translateY(24px)'},560,1200);e.classList.add('shine')});
 }
 /* الأرقام تعد والدائرة تمتلي */
 const ns=$('.st b.num,.ovr b.num').filter(e=>/^\d+$/.test(e.textContent)).map(e=>({e,n:+e.textContent}));
 const ring=main.querySelector('.ovring'),rb=ring&&ring.querySelector('b'),rp=rb?parseInt(rb.textContent.replace(/\D/g,'')):0,bg=ring?ring.style.background:'';
 if(ns.length||ring){
  const t0=performance.now(),D=950;
  (function step(now){
   if(!main.contains(ns.length?ns[0].e:ring))return;
   const k=Math.min(1,Math.max(0,(now-t0)/D)),q=1-Math.pow(1-k,3);
   ns.forEach(o=>o.e.textContent=Math.round(o.n*q));
   if(ring){const p=rp*q;rb.textContent='%'+Math.round(p);ring.style.background=k<1?'conic-gradient(var(--accent) 0 '+p+'%,var(--line2) '+p+'% 100%)':bg}
   if(k<1)requestAnimationFrame(step);
  })(t0);
 }
}
function drawQRs(){
 if(typeof QRCode==='undefined')return;
 const boxes=[...document.querySelectorAll('.qrbox[data-qr]:not([data-done]),.qrbig[data-qr]:not([data-done]),.q[data-qr]:not([data-done])')];
 let i=0;(function chunk(){const e=Math.min(i+30,boxes.length);for(;i<e;i++){const b=boxes[i];b.setAttribute('data-done','1');const big=!b.classList.contains('qrbox');try{new QRCode(b,{text:b.dataset.qr,width:big?112:40,height:big?112:40,correctLevel:QRCode.CorrectLevel.M})}catch(x){}}if(i<boxes.length)requestAnimationFrame(chunk)})();
}

/* ===== تقويم بنفس نمط التطبيق ===== */
function openCal(btn){
 const old=document.querySelector('.cal');if(old){old._x();return}
 const pad=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
 const s0=S.day?new Date(S.day+'T00:00'):new Date();let y=s0.getFullYear(),m=s0.getMonth(),mode='d';
 const w=document.createElement('div');w.className='cal';w.setAttribute('role','dialog');w.setAttribute('aria-label',tr('اختر التاريخ','Pick a date'));
 const has=new Set(MOVES.map(v=>v.date)),DW=tr(['سبت','أحد','اثنين','ثلاثاء','أربعاء','خميس','جمعة'],['Sat','Sun','Mon','Tue','Wed','Thu','Fri']);
 const ar=p=>'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="'+p+'"/></svg>',PL='M15 5l-7 7 7 7',PR='M9 5l7 7-7 7';
 function draw(dir){
  const M=L==='ar'?MON_AR:MON_EN,today=iso(new Date());let g='';
  if(mode==='d'){
   const f=new Date(y,m,1),st=new Date(y,m,1-((f.getDay()+1)%7));
   g='<div class="cdw">'+DW.map(d=>'<span>'+d+'</span>').join('')+'</div><div class="cgr">';
   const N=((f.getDay()+1)%7)+new Date(y,m+1,0).getDate();for(let i=0;i<Math.ceil(N/7)*7;i++){const d=new Date(st.getFullYear(),st.getMonth(),st.getDate()+i),k=iso(d);
    g+='<button type="button" data-d="'+k+'" class="'+(d.getMonth()!==m?'out ':'')+(k===today?'tod ':'')+(k===S.day?'sel ':'')+(has.has(k)?'mv':'')+'" aria-label="'+fmtD(k)+'">'+d.getDate()+'</button>'}
   g+='</div>';
  }else g='<div class="cmo">'+M.map((n,i)=>'<button type="button" data-m="'+i+'" class="'+(i===m?'sel':'')+'">'+n+'</button>').join('')+'</div>';
  w.innerHTML='<div class="chd"><button type="button" data-s="-1" aria-label="'+tr('السابق','Previous')+'">'+ar(L==='ar'?PR:PL)+'</button><button type="button" class="ctt" data-mode="1">'+(mode==='d'?M[m]+' ':'')+'<span class="num">'+y+'</span></button><button type="button" data-s="1" aria-label="'+tr('التالي','Next')+'">'+ar(L==='ar'?PL:PR)+'</button></div>'+g+'<div class="cft"><button type="button" data-clr="1">'+tr('كل التواريخ','All dates')+'</button><button type="button" class="p" data-now="1">'+tr('اليوم','Today')+'</button></div>';
  if(dir&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const e=w.querySelector('.cgr,.cmo');e.animate([{opacity:0,transform:'translateX('+(dir*(L==='ar'?-26:26))+'px)'},{opacity:1,transform:'none'}],{duration:260,easing:'ease-out'})}
 }
 const pick=v=>{close();S.day=v;render()};
 function out(e){if(!w.contains(e.target)&&!(e.target.closest&&e.target.closest('#fDay')))close()}
 function key(e){if(e.key==='Escape'){close();const b=document.getElementById('fDay');b&&b.focus()}}
 function close(){w.classList.add('bye');setTimeout(()=>w.remove(),160);w.classList.remove('cal');document.removeEventListener('pointerdown',out,true);document.removeEventListener('keydown',key);removeEventListener('resize',close);const sc=document.querySelector('.mid');sc&&sc.removeEventListener('scroll',close)}
 w._x=close;
 w.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b)return;
  if(b.dataset.d)pick(b.dataset.d);else if(b.dataset.clr)pick('');else if(b.dataset.now)pick(iso(new Date()));
  else if(b.dataset.mode){mode=mode==='d'?'m':'d';draw(.4)}
  else if(b.dataset.m){m=+b.dataset.m;mode='d';draw(.4)}
  else if(b.dataset.s){const s=+b.dataset.s;if(mode==='m')y+=s;else{m+=s;if(m<0){m=11;y--}if(m>11){m=0;y++}}draw(s)}});
 draw();w.classList.add('calbox');document.body.appendChild(w);
 const r=btn.getBoundingClientRect(),W=w.offsetWidth,Hh=w.offsetHeight;
 let x=L==='ar'?r.right-W:r.left;x=Math.max(10,Math.min(x,innerWidth-W-10));
 let tp=r.bottom+10;if(tp+Hh>innerHeight-10)tp=Math.max(10,r.top-Hh-10);if(tp<r.bottom&&tp+Hh>r.top){tp=Math.max(10,innerHeight-Hh-14);if(r.left-W-12>10&&L!=='ar')x=r.left-W-12;else if(r.right+12+W<innerWidth-10)x=r.right+12;else if(r.left-W-12>10)x=r.left-W-12}
 w.style.left=x+'px';w.style.top=tp+'px';
 setTimeout(()=>{document.addEventListener('pointerdown',out,true);document.addEventListener('keydown',key);addEventListener('resize',close);const sc=document.querySelector('.mid');sc&&sc.addEventListener('scroll',close)});
}

/* ===== الأحداث ===== */
document.addEventListener('click',e=>{
 const cb=e.target.closest('#fDay');if(cb){openCal(cb);return}
 const nv=e.target.closest('[data-nav]');if(nv){go(nv.dataset.nav,{lf:'all'});return}
 const fm=e.target.closest('[data-form]');if(fm){if(!mayDo(fm.dataset.form)){denied(fm.dataset.form);return}go('form',{ft:fm.dataset.form,pre:fm.dataset.pre||''});return}
 const lf=e.target.closest('[data-lf]');if(lf){S.lf=lf.dataset.lf;if(S.page!=='moves'){go('moves')}else{render()}return}
 const tb=e.target.closest('[data-tab]');if(tb){if(S.page!=='stock'){go('stock',{tab:tb.dataset.tab})}else{S.tab=tb.dataset.tab;if(S.tab==='shelves')S.sv='home';if(S.tab==='price')S.pv='home';if(S.tab==='labels'){S.lv='home';S.lb='A';S.ql=''}render()}return}
 const tg=e.target.closest('[data-tabgo]');if(tg){go('stock',{tab:tg.dataset.tabgo});return}
 const pv=e.target.closest('[data-pv]');if(pv){S.pv=pv.dataset.pv;S.pbuf='';topMid();render();return}
 const lv=e.target.closest('[data-lv]');if(lv){S.lv=lv.dataset.lv;topMid();render();return}
 const sv=e.target.closest('[data-sv]');if(sv){S.sv=sv.dataset.sv;if(S.sv==='one')S.shelf='A';topMid();render();return}
 const by=e.target.closest('[data-bay]');if(by){S.shelf=by.dataset.bay;if(S.page!=='stock')go('stock',{tab:'shelves',sv:'one'});else{if(S.sv!=='one'){S.sv='one';topMid()}render()}return}
 const ct=e.target.closest('[data-cat]');if(ct){if(S.page!=='stock'){S.cat=ct.dataset.cat;go('stock',{tab:'cats'})}else{S.cat=ct.dataset.cat;render()}return}
 const sf=e.target.closest('[data-stat]');if(sf){S.stat=sf.dataset.stat;render();return}
 const lf2=e.target.closest('[data-lb]');if(lf2){S.lb=lf2.dataset.lb;S.ql='';if(lf2.classList.contains('lsc'))topMid();render();return}
 const ls=e.target.closest('[data-lbsel]');if(ls){const w=ls.closest('.lbi'),c=w.dataset.lbc,on=!LSEL.has(c);on?LSEL.add(c):LSEL.delete(c);w.classList.toggle('on',on);ls.setAttribute('aria-pressed',on);document.querySelector('.lbact').innerHTML=lbBtns(lbList().length);return}
 if(e.target.closest('[data-lbclr]')){LSEL.clear();render();return}
 const lw=e.target.closest('[data-lbv]');if(lw){lbView(lw.dataset.lbv);return}
 if(e.target.closest('[data-lbprint]')){printLabels(LSEL.size?[...LSEL]:lbList().map(i=>i.c));return}
 const pf=e.target.closest('[data-pf]');if(pf){S.pf=pf.dataset.pf;S.pbuf='';const w=ITEMS.filter(i=>S.pf==='all'||(S.pf==='yes')===(PRICES[i.c]!==undefined));if(w.length&&!w.some(i=>i.c===S.pcode))S.pcode='';render();return}
 const pc=e.target.closest('[data-pcode]');if(pc){S.pcode=pc.dataset.pcode;S.pbuf='';render();return}
 const dc=e.target.closest('[data-doc]');if(dc){go('doc',{doc:dc.dataset.doc});return}
 const itr=e.target.closest('[data-item]');if(itr){go('item',{item:itr.dataset.item});return}
 const xb=e.target.closest('#btnXls');if(xb){downloadXls(xb);return}
 const xs=e.target.closest('#btnXlsAll');if(xs){saveStockXls(xs);return}
 const xu=e.target.closest('[data-xup]');if(xu){pickXls(xu.dataset.xup);return}
 if(e.target.closest('#btnPrintInv')){printInvoice();return}
 if(e.target.closest('#btnPrint')){const dc=document.querySelector('#main');popPrint('<div id="app"><div style="max-width:720px;margin:0 auto">'+(dc?snapHTML(dc):'')+'</div></div>','.tshell,.bnav,.docbtns,#labels{display:none!important}body{background:#fff;padding:20px}','print-doc');return}
 const sk=e.target.closest('[data-stk]');if(sk){printLabels(sk.dataset.stk);return}
 if(e.target.closest('#btnLabels,[data-labels]')){printLabels();return}
 const uns=e.target.closest('[data-unsign]');if(uns){openApproval(uns.dataset.unsign,true);return}
 const apb=e.target.closest('[data-apr]');if(apb){openApproval(apb.dataset.apr);return}
 if(e.target.closest('[data-sigsw]')){save('mtnw_sig',load('mtnw_sig',4)===3?4:3);render();return}
 const rtb=e.target.closest('[data-rt]');if(rtb){S.rt=rtb.dataset.rt;render();return}
 const rmn=e.target.closest('[data-rmn]');if(rmn){const p=S.rm.split('-');let y=+p[0],m=+p[1]+(+rmn.dataset.rmn);if(m<1){m=12;y--}if(m>12){m=1;y++}S.rm=y+'-'+String(m).padStart(2,'0');render();return}
 const pk=e.target.closest('[data-pk]');if(pk){const k=pk.dataset.pk;
  if(k==='⌫')S.pbuf=S.pbuf.slice(0,-1);
  else if(k==='C')S.pbuf='';
  else if(k==='.'){if(S.pbuf.indexOf('.')<0)S.pbuf=(S.pbuf||'0')+'.'}
  else if(S.pbuf.replace('.','').length<7)S.pbuf+=k;
  render();return}
 if(e.target.closest('#pSave')){const src=S.pbuf!==''?S.pbuf:(PRICES[S.pcode]!==undefined?String(PRICES[S.pcode]):'');const v=parseFloat(src);if(!(v>=0)){toast(t('badPrice'));return}const c=S.pcode,bs=e.target.closest('#pSave');bs.disabled=true;bs.textContent=tr('يحفظ…','Saving…');api({a:'price',c,p:v}).then(o=>{applyData(o);S.pbuf='';toast(t('priceSaved'));render()},x=>{toast(apiMsg(x));render()});return}
 if(e.target.closest('#btnScan,[data-scan]')){if(S.page==='form')openScan();else scanAsk();return}
});
document.addEventListener('input',e=>{
 const el=e.target;
 if(el.dataset.keep){const k=el.dataset.keep,p=el.selectionStart;S[k]=el.value;render();const n=document.querySelector(`[data-keep="${k}"]`);if(n){n.focus();try{n.setSelectionRange(p,p)}catch(x){}}}
});
/* ===== المسح ===== */
let scanStream=null;
/* أول شي نسأله: المسح لأي شي؟ */
function scanAsk(){
 const ic=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`,w=document.createElement('div');w.className='modal ask';
 const o=[mayDo('in')&&['in',tr('استلام','Receive'),tr('بضاعة داخلة للمستودع','Goods coming in'),'<path d="M12 3v11M7.500 9.500 12 14l4.500-4.500M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>'],mayDo('out')&&['out',tr('صرف','Issue'),tr('بضاعة طالعة من المستودع','Goods going out'),'<path d="M12 14V3M7.500 7.500 12 3l4.500 4.500M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>'],['view',tr('عرض الصنف','Show item'),tr('تشوف رصيده ومكانه بس','See its balance and place only'),'<circle cx="11" cy="11" r="6.500"/><path d="m20 20-4-4"/>']].filter(Boolean);
 w.innerHTML=`<div class="box askb" role="dialog" aria-modal="true" aria-labelledby="askT"><h3 id="askT">${tr('المسح لأي شي؟','What is this scan for?')}</h3><div class="askg">${o.map(x=>`<button type="button" class="ask-${x[0]}" data-ask="${x[0]}">${ic(x[3])}<span><b>${x[1]}</b><small>${x[2]}</small></span></button>`).join('')}</div><button type="button" class="btn sec block" data-x>${tr('إلغاء','Cancel')}</button></div>`;
 document.body.appendChild(w);requestAnimationFrame(()=>w.classList.add('on'));w.querySelector('[data-ask]').focus({preventScroll:true});
 const off=()=>{w.remove();removeEventListener('keydown',k)},k=e=>{if(e.key==='Escape')off()};addEventListener('keydown',k);
 w.addEventListener('click',e=>{const b=e.target.closest('[data-ask]');if(b){const a=b.dataset.ask;off();if(a==='in'||a==='out'){go('form',{ft:a});openScan(false,a)}else openScan()}else if(e.target===w||e.target.closest('[data-x]'))off()})}
function openScan(multi,ty){
 if(!ty&&S.page==='form')ty=S.ft;
 let last='',lastT=0;
 const wrap=document.createElement('div');wrap.className='modal scanov';
 wrap.innerHTML=`<div class="phone">
   <div class="pscr">
     <div class="pnotch"></div>
     <div class="psbar"><span class="num" dir="ltr">${(()=>{const d=new Date();return String(d.getHours()%12||12).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}) ()}</span><span>●●● ⌁</span></div>
     <div class="phead"><span class="plg"><img src="assets/logo-white.png" alt=""></span><span><b>${t('appName')}</b><small>${multi?tr('الجرد بالمسح','Count by scanning'):ty==='in'?tr('مسح للاستلام','Scan to receive'):ty==='out'?tr('مسح للصرف','Scan to issue'):t('scanT')}</small></span></div>
     <div class="pview"><video id="scanV" playsinline muted></video>
       <div class="pframe"><span class="a"></span><span class="b"></span><span class="c"></span><span class="d"></span><div class="plaser"></div></div>
     </div>
     <p id="scanMsg" role="status">${multi?(cPl()?tr('المكان: '+cPl()+'. امسح الصنف، أو ملصق رف ثاني.','Place: '+cPl()+'. Scan an item, or another shelf label.'):tr('امسح ملصق الرف أو الطبلية أول.','Scan the shelf or pallet label first.')):t('scanHint')}</p>
     <button class="pfab" id="scanX">${t('close')}</button>
   </div>
 </div>`;
 document.body.appendChild(wrap);
 /* مقاس الجوال ثابت 330×680 ويتناسب مع النافذة، فما يتغير شكله مع الزوم */
 const fit=()=>wrap.style.setProperty('--k',Math.min(innerHeight*.86/680,innerWidth*.92/330).toFixed(4));
 fit();addEventListener('resize',fit);
 requestAnimationFrame(()=>requestAnimationFrame(()=>wrap.classList.add('on')));
 const close=()=>{if(scanStream){scanStream.getTracks().forEach(tr=>tr.stop());scanStream=null}removeEventListener('resize',fit);wrap.classList.remove('on');setTimeout(()=>wrap.remove(),450);if(multi){cntPush();render()}};
 if(multi||ty)try{cntBeep.w=1;cntAC=cntAC||new (window.AudioContext||window.webkitAudioContext)();cntAC.resume()}catch(e){}
 wrap.querySelector('#scanX').addEventListener('click',close);
 wrap.addEventListener('click',e=>{if(e.target===wrap)close()});
 const v=wrap.querySelector('#scanV'),cv=document.createElement('canvas'),cx=cv.getContext('2d',{willReadFrequently:true});
 navigator.mediaDevices.getUserMedia({video:multi||ty?{facingMode:'environment',width:{ideal:1280},height:{ideal:720}}:{facingMode:'environment'}}).then(st=>{scanStream=st;v.srcObject=st;v.play();requestAnimationFrame(tick)}).catch(err=>{const n=err&&err.name;wrap.querySelector('#scanMsg').textContent=n==='NotFoundError'?tr('ما فيه كاميرا في هذا الجهاز. افتح الصفحة من الجوال، أو اختر الصنف يدوياً.','No camera on this device. Open the page on a phone, or pick the item manually.'):n==='NotAllowedError'?tr('الكاميرا غير مسموحة هنا. اسمح لها من المتصفح، أو اختر الصنف يدوياً.','Camera is not allowed here. Allow it in the browser, or pick the item manually.'):t('camFail')+(err&&err.message||'')+t('camManual')});
 function tick(){
  if(!scanStream)return;
  if(v.readyState===v.HAVE_ENOUGH_DATA&&typeof jsQR!=='undefined'){
   cv.width=v.videoWidth;cv.height=v.videoHeight;
   cx.drawImage(v,0,0,cv.width,cv.height);
   const img=cx.getImageData(0,0,cv.width,cv.height);
   const r=jsQR(img.data,img.width,img.height,{inversionAttempts:'dontInvert'});
   if(r&&r.data&&multi){const c=r.data.trim().toUpperCase().replace(/^MTN-/,''),now=Date.now();
    if(c!==last||now-lastT>2500){const m=wrap.querySelector('#scanMsg'),say=(k,x)=>{m.className='cs '+k;m.textContent=x};
     if(PLRE.test(c)){plSet(c);cntBeep(1);say('new',tr('المكان الحين: ','Place now: ')+c)}
     else if(serOf(c)){const k=cntAdd(c),z=serOf(c),n=cntAll(z.s.c).size;if(k!=='dup'||c!==last)cntBeep(k==='new');
      say(k,k==='new'?`✓ ${c} · \u2066${n} / ${z.s.n}\u2069`:k==='dup'?`${c} ${tr('محسوب من قبل','already counted')} · \u2066${n} / ${z.s.n}\u2069`:k==='no'?tr('ما عندك صلاحية الجرد.','You cannot count.'):tr('هذا الرقم مو من الملصقات: ','Not a printed number: ')+c)}
     else if(BY_CODE[c]){if(cPl()){cntBeep(1);close();plQty(c,true);return}cntBeep(0);say('bad',tr('امسح ملصق الرف أول، أو سكّر واختر المكان.','Scan the shelf label first, or close and pick the place.'))}
     else{cntBeep(0);say('bad',t('unknownBC')+c)}
     last=c}
    if(c===last)lastT=now}
   else if(r&&r.data){const c=r.data.trim().toUpperCase().replace(/^MTN-/,''),now=Date.now();
    if(S.page==='form'&&serOf(c)){   /* الأكياس تنمسح ورا بعض والكاميرا مفتوحة */
     if(c!==last||now-lastT>2500){const x=ivPack(c,S.ft),m=wrap.querySelector('#scanMsg');if(x[0]==='new'||c!==last){cntBeep(x[0]==='new');m.className='cs '+x[0];m.textContent=x[1];ivPaint()}last=c}
     lastT=now}
    else if(S.page==='form'&&(PLRE.test(c)||!BY_CODE[c])){if(c!==last||now-lastT>2500){cntBeep(0);const m=wrap.querySelector('#scanMsg');m.className='cs bad';m.textContent=PLRE.test(c)?tr('هذا ملصق مكان، امسح ملصق الصنف أو الكيس.','This is a place label, scan the item or pack.'):t('unknownBC')+c;last=c}lastT=now}
    else{close();onScan(r.data);return}}
  }
  requestAnimationFrame(tick);
 }
}
function onScan(txt){
 let code=txt.indexOf('MTN-')===0?txt.slice(4):txt;
 code=code.trim().toUpperCase();
 if(PLRE.test(code)){if(S.page==='form'){toast(tr('هذا ملصق مكان، امسح باركود الصنف.','This is a place label, scan the item code.'));return}S.sv='one';S.shelf=code;go('stock',{tab:'shelves',sv:'one'});return}
 if(S.page==='form'&&serOf(code)){const x=ivPack(code,S.ft);ivPaint();toast(x[1]);return}
 if(serOf(code)){const z=serOf(code),p=pkOf(code);if(z.ok&&BY_CODE[z.s.it])go('item',{item:z.s.it});toast(code+' · '+(!z.ok?tr('مو من الملصقات','not a printed number'):!p?tr('ما انجرد للحين','not counted yet'):p.o?tr('انصرف في ','issued in ')+docNo(p.o):tr('موجود بالمستودع','in the warehouse')));return}
 if(S.page!=='form'&&BY_CODE[code]){go('item',{item:code});return}
 if(BY_CODE[code]){ivAdd(code);ivPaint(code);toast(iName(BY_CODE[code]))}
 else{const err=document.getElementById('fErr');if(err)err.textContent=t('unknownBC')+txt;else toast(t('unknownBC')+txt)}
}

/* ===== الملصقات ===== */
function snapHTML(root){
 const cl=root.cloneNode(true);
 const a=root.querySelectorAll('canvas'), b=cl.querySelectorAll('canvas');
 for(let i=0;i<a.length;i++){
  const im=document.createElement('img');
  try{im.src=a[i].toDataURL('image/png')}catch(e){}
  im.width=a[i].width;im.height=a[i].height;im.style.cssText=a[i].style.cssText;
  b[i].parentNode.replaceChild(im,b[i]);
 }
 /* الصور كذلك تنحط داخل الصفحة نفسها */
 const oi=[...root.querySelectorAll('img')],ci=[...cl.querySelectorAll('img')].filter(im=>!(im.getAttribute('src')||'').startsWith('data:')||oi.some(o=>o.getAttribute('src')===im.getAttribute('src')));
 ci.forEach(im=>{const o=oi.find(x=>x.getAttribute('src')===im.getAttribute('src'));if(!o||!o.naturalWidth||o.src.startsWith('data:'))return;try{const c=document.createElement('canvas');c.width=o.naturalWidth;c.height=o.naturalHeight;c.getContext('2d').drawImage(o,0,0);im.src=c.toDataURL('image/png')}catch(e){}});
 cl.querySelectorAll('img').forEach(im=>{if(!im.getAttribute('src'))im.remove()});
 return cl.innerHTML;
}
/* نطبع من إطار مخفي داخل الصفحة بدون تبويب جديد. الجوال، أو لو المتصفح منعها، نرجع للتبويب */
let PFR=null;
function popPrint(body,extraCss,bodyCls,tab){
 let w=null;const mob=/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||(/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1);
 if(!tab&&!mob){try{if(PFR)PFR.remove();PFR=document.createElement('iframe');PFR.setAttribute('aria-hidden','true');PFR.tabIndex=-1;PFR.style.cssText='position:fixed;left:-9999px;top:0;width:210mm;height:297mm;border:0;visibility:hidden';document.body.appendChild(PFR);w=PFR.contentWindow;if(!w.document)w=null}catch(e){w=null}}
 const fr=!!w;if(!w)try{w=window.open('','_blank')}catch(e){w=null}
 if(!w){try{window.print()}catch(e){}return}
 /* نص التنسيق ينكتب داخل صفحة الطباعة عشان ما ننتظر تحميله */
 const heads=[...document.querySelectorAll('style,link[rel="stylesheet"]')].map(n=>{if(n.tagName==='LINK'){try{const c=[...n.sheet.cssRules].map(r=>r.cssText).join('\n').replace(/<\//g,'<\\/');if(c)return '<style'+(n.media?' media="'+n.media+'"':'')+'>'+c+'</style>'}catch(e){}}return n.outerHTML}).join('');
 w.document.write('<!DOCTYPE html><html lang="'+L+'" dir="'+(L==='ar'?'rtl':'ltr')+'"><head><meta charset="utf-8"><base href="'+location.href+'">'+heads+'<style>'+(extraCss||'')+'</style></head><body class="'+(bodyCls||'')+'">'+body+'</body></html>');
 w.document.close();if(!fr)w.focus();
 /* ننتظر الخط والصور قبل الطباعة */
 const t0=Date.now();(function go(){const d=w.document;
  if(d.readyState!=='complete'&&Date.now()-t0<5000){setTimeout(go,120);return}
  const p=()=>setTimeout(()=>{let ok=!fr;try{if(fr)w.addEventListener('beforeprint',()=>{ok=true});w.focus();w.print()}catch(e){}if(!ok)popPrint(body,extraCss,bodyCls,true)},fr?120:350);
  Promise.race([d.fonts?d.fonts.ready:0,new Promise(k=>setTimeout(k,2500))]).then(p,p)})();
}
/* فاتورة 100×150 ملم بالطول لطابعة الملصقات (Zebra GK420t): أسود فقط، وتنقسم على أكثر من ملصق لو كثرت الأصناف */
const INV_CSS=`.zi,.zi *{box-sizing:border-box;margin:0;padding:0}
.zi{width:100mm;height:150mm;position:relative;overflow:hidden;background:#fff;color:#000;font-family:'Alexandria',Arial,sans-serif;font-size:3.3mm;line-height:1.35;padding:4mm 5mm 3mm;display:flex;flex-direction:column}
.zi b{font-weight:700}
.zi .zh{display:flex;align-items:center;justify-content:space-between;gap:4mm;padding-bottom:2.6mm;border-bottom:.7mm solid #000}
.zi .zh img{height:14mm;width:auto;display:block}
.zi .zh div{min-width:0}.zi .zh span{display:block;font-size:4.2mm;font-weight:700}.zi .zh b{display:block;font-size:7mm;line-height:1.15;font-weight:800;white-space:nowrap}
.zi .zx{margin-top:2.4mm;border:.7mm solid #000;padding:1.4mm 2.4mm;font-weight:600}.zi .zx b{font-size:4.6mm;font-weight:800;margin-inline-end:2mm}
.zi .zm{display:grid;grid-template-columns:1fr 1fr;gap:1.2mm 4mm;padding:2mm 0 1.6mm}.zi .zm span{display:block;font-size:2.8mm;font-weight:500}.zi .zm b{display:block;font-size:3.5mm;overflow-wrap:anywhere}
.zi .zt{flex:1;min-height:0;overflow:hidden;padding-top:1mm}
.zi .zr{display:grid;grid-template-columns:5mm 1fr 10mm 25mm;gap:2mm;align-items:center;padding:1mm 0;border-bottom:.25mm solid #000}
.zi .zr.hd{border-block:.5mm solid #000;font-weight:700;font-size:3mm;padding:1.2mm 0}
.zi .zr>:nth-child(3){text-align:center;font-weight:700}.zi .zr>:nth-child(4){text-align:end}.zi .zr>:nth-child(4) b{font-size:4.6mm;font-weight:800}
.zi .zr .n b{display:block;font-size:3.5mm;line-height:1.25;overflow-wrap:anywhere}.zi .zr .n bdi{display:block;font-size:2.8mm;font-weight:600}
.zi .zf{padding-top:2mm}.zi .zf .tt{display:flex;justify-content:space-between;font-weight:700;font-size:3.8mm}
.zi .zf p{margin-top:1.2mm;font-size:3.1mm;overflow-wrap:anywhere}
.zi .zs{display:grid;grid-template-columns:1fr 1fr;gap:6mm;margin-top:2.6mm;font-weight:600;font-size:3.1mm}.zi .zs i{display:block;height:10mm;border-bottom:.4mm solid #000}
.zi .zp{padding-top:1.6mm;text-align:center;font-size:2.7mm;font-weight:600}`;
const INV_PAGE=`@page{size:100mm 150mm;margin:0}
html,body{margin:0!important;padding:0!important;background:#fff!important;min-height:0!important}
.zi,.zi *{visibility:visible!important}
.zi{break-after:page;break-inside:avoid;-webkit-print-color-adjust:exact;print-color-adjust:exact}.zi:last-child{break-after:auto}
`;
function invoicePages(d){const isIn=d.t==='in',R=(a,b)=>b?`<div><span>${a}</span><b>${b}</b></div>`:'';
 const head=`<div class="zh"><div><span>${isIn?tr('فاتورة استلام','Receive invoice'):tr('فاتورة صرف','Issue invoice')}</span><b dir="ltr">${esc(docNo(d.id))}</b></div><img src="${INV_LOGO}" alt=""></div>${d.x?`<div class="zx"><b>${tr('ملغاة','CANCELLED')}</b>${esc(byName(d.x.by))} · <bdi dir="ltr">${fmtD(d.x.date)} · ${esc(fmtT(d.x.tm))}</bdi>${d.x.why?'<br>'+esc(d.x.why):''}</div>`:''}`;
 const meta=`<div class="zm">${R(t('dateL'),`<bdi dir="ltr">${fmtD(d.date)}</bdi>`)}${R(tr('الوقت','Time'),`<bdi dir="ltr">${esc(fmtT(d.tm))}</bdi>`)}${R(isIn?t('supplier'):t('beneficiary'),esc(d.party))}${R(isIn?tr('استلمها','Received by'):tr('صرفها','Issued by'),esc(byName(d.by)))}${R(isIn?tr('رقم فاتورة المورد','Supplier invoice no.'):tr('المستلم','Received by'),esc(d.ref))}</div>`;
 const hd=`<div class="zr hd"><span>#</span><span>${t('item')}</span><span>${t('rack')}</span><span>${t('qty')}</span></div>`;
 const rows=d.lines.map((m,n)=>{const it=BY_CODE[m.code];return `<div class="zr"><span>${n+1}</span><div class="n"><b>${it?esc(iName(it)):esc(m.code)}</b><bdi dir="ltr" style="text-align:${L==='ar'?'right':'left'}">MTN-${esc(m.code)}</bdi></div><bdi>${esc(m.shelf)}</bdi><span><b>${num(m.qty)}</b> ${it&&it.u&&it.u!=='—'?esc(iUnit(it.u)):''}</span></div>`});
 const foot=`<div class="tt"><span>${tr('عدد الأصناف','Items')}</span><span>${d.lines.length}</span></div>${d.note?`<p><b>${tr('ملاحظات:','Notes:')}</b> ${esc(d.note)}</p>`:''}<div class="zs"><div>${isIn?tr('مسؤول الوارد','Receiving officer'):tr('مسؤول الصرف','Issuing officer')}<i></i></div><div>${isIn?tr('مندوب المورد','Supplier representative'):tr('المستلم','Receiver')}<i></i></div></div>`;
 /* نقيس الأسطر داخل مقاس الملصق الحقيقي */
 const box=document.createElement('div');box.style.cssText='position:fixed;left:-9999px;top:0;visibility:hidden';box.innerHTML='<style>'+INV_CSS+'</style>';document.body.appendChild(box);
 const mk=first=>{const p=document.createElement('div');p.className='zi';p.innerHTML=head+(first?meta:'')+`<div class="zt">${hd}</div><div class="zf"></div><div class="zp">&nbsp;</div>`;box.appendChild(p);return p};
 const over=p=>{const z=p.querySelector('.zt'),l=z.lastElementChild;return l.getBoundingClientRect().bottom>z.getBoundingClientRect().bottom+.5};
 let p=mk(true);
 rows.forEach(r=>{p.querySelector('.zt').insertAdjacentHTML('beforeend',r);if(over(p)&&p.querySelectorAll('.zr').length>2){const l=p.querySelector('.zt').lastElementChild;p=mk(false);p.querySelector('.zt').appendChild(l)}});
 p.querySelector('.zf').innerHTML=foot;
 if(over(p)&&p.querySelectorAll('.zr').length>2){const q=p;p=mk(false);do{p.querySelector('.hd').after(q.querySelector('.zt').lastElementChild)}while(p.querySelectorAll('.zr').length<2);q.querySelector('.zf').innerHTML='';p.querySelector('.zf').innerHTML=foot}
 const ps=[...box.querySelectorAll('.zi')];ps.forEach((e,i)=>{const z=e.querySelector('.zp');if(ps.length>1)z.innerHTML=`${tr('صفحة','Page')} <bdi dir="ltr">${i+1} / ${ps.length}</bdi>`;else z.remove()});
 return box}
let INV_LOGO='assets/logo-full-black.png';
(()=>{const i=new Image();i.onload=()=>{try{const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;c.getContext('2d').drawImage(i,0,0);INV_LOGO=c.toDataURL('image/png')}catch(e){}};i.src=INV_LOGO})();
function printInvoice(){const d=docsOf(MOVES.filter(m=>m.id===S.doc))[0];if(!d)return;
 const box=invoicePages(d),h=snapHTML(box);box.remove();popPrint(h,INV_PAGE,'print-inv')}
/* ستيكر الصنف 40×20 ملم: ستيكر واحد في كل صفحة. مقاسات الباركود على نقاط الطابعة 203dpi بالضبط */
const ITM_CSS=`@page{size:40mm 20mm;margin:0}
html,body{margin:0!important;padding:0!important;background:#fff!important;min-height:0!important}
#labels.on{display:block!important;position:static!important;padding:0!important;margin:0!important;visibility:visible}
.stk,.stk *{box-sizing:border-box;margin:0;visibility:visible;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.stk{display:block;width:40mm;height:20mm;position:relative;overflow:hidden;background:#fff;color:#000;font-family:'Alexandria',Arial,sans-serif;font-kerning:none;break-after:page;break-inside:avoid;direction:ltr;text-align:left}
.stk:last-child{break-after:auto}
.stk .qr{position:absolute;left:1.25mm;top:1.125mm;width:13.75mm;height:13.75mm;border:.25mm solid #000;border-radius:1.4mm;padding:1.375mm}
.stk .qr img,.stk .qr canvas{width:10.5mm!important;height:10.5mm!important;display:block!important;image-rendering:pixelated}
.stk .qr .q>:nth-child(n+2){display:none!important}
.stk .md{position:absolute;left:16.4mm;top:1.1mm;width:22.8mm;height:13.8mm;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between}
.stk .nm{font-weight:800;line-height:1.16;overflow-wrap:break-word}
.stk .ar{font-weight:700;line-height:1.4;direction:rtl;text-align:left}
.stk .rk{display:flex;align-items:flex-end;gap:1.4mm;flex:none}
.stk .rk svg{height:6.25mm;width:5mm;display:block;flex:none}
.stk .rk small{display:block;font-size:1.75mm;font-weight:800;line-height:1.2;white-space:nowrap}
.stk .rk b{display:block;font-size:5.4mm;font-weight:800;line-height:.86;white-space:nowrap}
.stk .rk b.no{font-size:3mm;line-height:1.3}
.stk .rk.sm svg{height:4.25mm;width:3.4mm}
.stk .rk.sm small{font-size:1.5mm}
.stk .rk.sm b{font-size:3.4mm}
.stk .ft{position:absolute;left:0;right:0;bottom:0;height:4mm;background:#000;color:#fff;display:flex;align-items:center;gap:.7mm;padding:0 1.1mm}
.stk .ft img{width:2.7mm;height:2.7mm;object-fit:contain;display:block}
.stk .ft span{flex:1;font-size:2.3mm;font-weight:800;white-space:nowrap}
.stk .ft em{font-style:normal;font-size:1.45mm;font-weight:700;white-space:nowrap}
@media screen{body{background:#E9ECDD!important}#labels.on{padding:8mm 0!important}.stk{margin:0 auto 6mm;border-radius:1.4mm;box-shadow:0 2mm 6mm rgba(40,50,20,.18)}}`;
/* الشعار داخل الستيكر نفسه عشان يطلع مضمون بالطباعة */
let STK_LOGO='';
{const im=new Image();im.onload=()=>{try{const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;c.getContext('2d').drawImage(im,0,0);STK_LOGO=c.toDataURL('image/png')}catch(e){}};im.src='assets/logo-white.png'}
/* أكبر خط يكفي الاسمين فوق رسمة الرف */
let stkCx=null;
function stkLines(s,w,z,W){stkCx.font=w+' 100px Alexandria, Arial';const m=t=>stkCx.measureText(t).width*z/100*1.03;let n=1,x='';
 for(const p of s.split(/\s+/)){if(m(p)>W)return 99;const y=x?x+' '+p:p;if(m(y)>W){n++;x=p}else x=y}return n}
function stkFit(en,ar){stkCx=stkCx||document.createElement('canvas').getContext('2d');
 const go=(h,min)=>{for(let z=2.75;z>=min-.001;z-=.05){const a=Math.max(z*.87,Math.min(z,1.45)),e=stkLines(en,800,z,22.8),r=stkLines(ar,700,a,22.8);if(e*z*1.16+r*a*1.4<=h)return {z,a}}};
 const b=go(7.2,1.75);if(b)return Object.assign(b,{sm:0});const c=go(9.3,1.2)||{z:1.2,a:1.2};return Object.assign(c,{sm:1})}
/* رسمة الستاند والرف المظلل */
function stkStand(sh){
 const [y,h]={1:[4,26],2:[39,29],3:[77,39]}[sh[1]];
 return `<svg viewBox="0 0 100 125" aria-hidden="true"><path fill="#000" d="M12 ${y}h76v${h}H12zM2 0h9v125H2zM89 0h9v125h-9zM11 31h78v6H11zM11 69h78v6H11zM0 119h16v6H0zM84 119h16v6H84z"/></svg>`}
function stkHTML(it,u){
  const no=!it.sh||it.sh==='—',f=stkFit(it.en,it.ar),px=v=>u==='mm'?v.toFixed(2)+'mm':(v*2.5).toFixed(3)+'cqw';
  return `<div class="qr"><div class="q"${u==='mm'?'':` data-qr="MTN-${esc(it.c)}"`}></div></div>
   <div class="md"><div><div class="nm" style="font-size:${px(f.z)}">${esc(it.en)}</div><div class="ar" style="font-size:${px(f.a)}">${esc(it.ar)}</div></div>
   <div class="rk${f.sm?' sm':''}">${no?'<b class="no">NO ROFF</b>':`${stkStand(it.sh)}<div><small>ROFF ${esc(it.sh[0])} · ${{1:'TOP',2:'MIDDLE',3:'BOTTOM'}[it.sh[1]]}</small><b>${esc(it.sh)}</b></div>`}</div></div>
   <div class="ft"><img src="${STK_LOGO||'assets/logo-white.png'}" alt=""><span>MTN-${esc(it.c)}</span><em>Mateen Warehouse</em></div>`;
}
/* نفس مقاسات الملصق بس نسبية، للمعاينة داخل الصفحة */
{const m=ITM_CSS.slice(ITM_CSS.indexOf('.stk,.stk *'),ITM_CSS.indexOf('@media screen')).replace(/([\d.]+)mm/g,(x,n)=>+(n*2.5).toFixed(4)+'cqw').split('}').filter(x=>x.trim()).map(x=>{const [a,b]=x.split('{');return a.split(',').map(y=>'.lb '+y.trim()).join(',')+'{'+b+'}'}).join('');const e=document.createElement('style');e.textContent=m;document.head.appendChild(e)}
function printLabels(code){
 if(typeof QRCode==='undefined'){toast('QR');return}
 const box=document.getElementById('labels');box.innerHTML='';
 (Array.isArray(code)?ALL.filter(i=>code.includes(i.c)):code?ALL.filter(i=>i.c===code):ITEMS).forEach(it=>{
  const d=document.createElement('div');d.className='stk';
  d.innerHTML=stkHTML(it,'mm');
  const q=new QRCode(d.querySelector('.q'),{text:'MTN-'+it.c,width:420,height:420,correctLevel:QRCode.CorrectLevel.M});
  /* نرسم المربعات من جديد بدون فواصل، عشان الطباعة الحرارية تطلع نظيفة */
  const cv=d.querySelector('.q canvas'),m=q._oQRCode&&q._oQRCode.modules;
  if(cv&&m){const n=m.length,k=Math.floor(420/n);cv.width=cv.height=n*k;const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,n*k,n*k);g.fillStyle='#000';m.forEach((r,y)=>r.forEach((v,x)=>{if(v)g.fillRect(x*k,y*k,k,k)}))}
  box.appendChild(d);
 });
 popPrint('<div id="labels" class="on">'+snapHTML(box)+'</div>',ITM_CSS);box.innerHTML='';
}

/* ===== الدخول ===== */
(function gate(){
 let buf='',busy=false;
 const padEl=document.getElementById('pad');if(!padEl)return;
 padEl.innerHTML=[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map(k=>`<button data-k="${k}" ${k===''?'style="visibility:hidden"':''}>${k==='⌫'?'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 5H9l-6 7 6 7h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1z"/><path d="m12 9 6 6M18 9l-6 6"/></svg>':k}</button>`).join('');
 const cells=[...document.querySelectorAll('.pins i')];
 const err=document.getElementById('pinErr');
 function paint(){cells.forEach((c,i)=>{c.textContent=buf[i]?'•':'';c.classList.toggle('fill',!!buf[i]);c.classList.toggle('on',i===buf.length)})}
 window.gateReset=()=>{buf='';err.textContent='';paint()};
 async function enter(){
  if(busy)return;
  if(buf.length<6){err.textContent=t('pin4');return}
  busy=true;
  const p=buf;err.textContent=tr('لحظة…','One moment…');
  try{const o=await api({a:'login',pin:p});TOKEN=o.token;save(K_TOK,TOKEN);ME=o.user;save(K_OK,ME);applyData(o);S.page='home';err.textContent='';start()}
  catch(e){err.textContent=apiMsg(e)}
  finally{buf='';busy=false}
  paint();
 }
 function push(k){
  if(k==='⌫'){buf=buf.slice(0,-1);paint();return}
  if(busy)return;if(buf.length<6){buf+=String(k);err.textContent='';paint();if(buf.length===6)setTimeout(enter,140)}
 }
 padEl.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b&&b.dataset.k!=='')push(b.dataset.k)});
 document.addEventListener('keydown',e=>{
  const lg=document.getElementById('login');if(!lg||lg.classList.contains('hide'))return;
  if(/^[0-9]$/.test(e.key))push(e.key);
  else if(e.key==='Backspace')push('⌫');
  else if(e.key==='Enter')enter();
 });
 const be=document.getElementById('btnEnter');if(be)be.addEventListener('click',()=>enter());
 cells.forEach((c,i)=>c.addEventListener('click',()=>{buf=buf.slice(0,i);paint()}));
 paint();
})();
function start(){document.getElementById('login').classList.add('hide');document.getElementById('app').classList.remove('hide');render()}

const lb=document.getElementById('langBtn');if(lb)lb.addEventListener('click',()=>{L=L==='ar'?'en':'ar';render();window.gateReset&&gateReset()});
const db=document.getElementById('darkBtn');if(db)db.addEventListener('click',()=>{const d=document.documentElement;d.setAttribute('data-theme',d.getAttribute('data-theme')==='dark'?'light':'dark');render()});
const ob=document.getElementById('outBtn');if(ob)ob.addEventListener('click',()=>{const k=TOKEN;signOut();if(k)fetch(API_URL,{method:'POST',body:JSON.stringify({a:'logout',token:k})}).catch(()=>{})});

window.APP={go:(p,o)=>go(p,o),search:q=>{S.qs=q||'';go('stock',{tab:'items'})}};

render();
{const u=load(K_OK,0),c=load(K_DATA,null);if(USERS[u]&&TOKEN&&c){ME=u;applyData(c,true);start();sync()}else fetch(API_URL,{mode:'no-cors'}).catch(()=>{});document.documentElement.classList.remove('in')}
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('../sw.js').catch(()=>{});
