const VER=37;
/* ===== مستودع متين — المنطق المشترك لكل النماذج ===== */
let L='ar';
const T={
 appName:['مسح مستودع متين','Mateen Warehouse Scan'],appName0:['مستودع متين','Mateen Warehouse'], wms:['نظام إدارة مستودع المصنع','Factory warehouse management'],
 enterPin:['أدخل رمز الدخول','Enter access code'], enter:['دخول','Sign in'],
 wrongPin:['رمز غير صحيح','Wrong code'], pin4:['أدخل الرمز المكوّن من 6 أرقام','Enter the 6-digit code'],
 internal:['نظام داخلي — مصنع متين للصناعات الخشبية','Internal — Mateen Wood Industries'],
 navHome:['الرئيسية','Home'], navMoves:['الحركات','Movements'], navStock:['المخزون','Inventory'],
 welcome:['أهلاً بك 👋','Welcome 👋'], todaySum:['ملخص مستودع متين','Mateen warehouse summary'],
 totalItems:['إجمالي الأصناف','Total items'], itemsStored:['أصناف المستودع','Stored items'],
 movesToday:['عدد الحركات','Movements'], uncounted:['غير محسوب','Uncounted'],
 uncountedItems:['أصناف غير محسوبة','Uncounted items'], racks:['الأرفف','ROFF'],
 repShort:['التقرير','Report'], scanShort:['مسح','Scan'],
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
 tabItems:['الأصناف','Items'], tabShelves:['الأرفف','ROFF'], tabCats:['التصنيفات','Categories'], tabCount:['الجرد','Count'], tabPrice:['التسعير','Pricing'], tabLabels:['<span class="wl">ملصقات </span>الباركود','Barcode<span class="wl"> labels</span>'],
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
 navReport:['تقرير الصرف','Issue report'], repT:['تقرير الصرف الشهري','Monthly Issue Report'],
 repSub:['مصنع متين للصناعات الخشبية · نظام مستودع المصنع','Mateen Wood Industries · Factory Warehouse System'],
 monthW:['الشهر','Month'], fromTo:['من','From'], toW:['إلى','to'], issuedAt:['أصدر في','Issued at'],
 outMovesN:['حركة صرف','issue moves'], outPcs:['قطعة مصروفة','pieces issued'], destsN:['جهات مستفيدة','destinations'],
 whKeeper:['أمين المستودع','Warehouse keeper'], facMgr:['مدير المصنع','Factory manager'],
 noOut:['لا توجد حركات صرف في هذا الشهر','No issue moves in this month'],
 printRep:['طباعة التقرير','Print report'],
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
const BY_CODE={}; ITEMS.forEach(i=>BY_CODE[i.c]=i);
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
 stats(){return {total:ITEMS.length,unc:ITEMS.filter(i=>!counted(i)).length,moves:docsOf(MOVES.filter(m=>!m.x)).length,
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
/* ===== تطبيق المسح: استلام وصرف وجرد بس. باقي المستودع في ملف «مستودع متين» ===== */
const tr=(a,e)=>L==='ar'?a:e;
const SIC={in:'<path d="M12 3v11M7.500 9.500 12 14l4.500-4.500M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',out:'<path d="M12 14V3M7.500 7.500 12 3l4.500 4.500M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',count:'<path d="M9 5H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-3M9 3h6v4H9zM8.500 14l2.500 2.500 4.500-5"/>',view:'<circle cx="11" cy="11" r="6.500"/><path d="m20 20-4-4"/>'};
const sic=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SIC[k]}</svg>`;
const BACK=`<button type="button" class="back" data-home aria-label="رجوع"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>`;
V.home=()=>{const n=load(K_CQ,[]).length+load(K_PQ,[]).length,T=todayISO(),L3=docsOf(MOVES.filter(m=>m.date===T)).reverse().slice(0,4),c=[mayDo('in')&&['in',tr('استلام','IN'),tr('بضاعة داخلة','Receive')],mayDo('out')&&['out',tr('صرف','OUT'),tr('بضاعة طالعة','Issue')],mayDo('in')&&['count',tr('جرد','Count'),tr('عدّ الموجود','Count stock')],['view',tr('عرض صنف','Show item'),tr('رصيده ومكانه','Balance and place')]].filter(Boolean);
 return `${n?`<div class="cntw" role="status"><b>${n} ${tr('محفوظ بالجوال ولسه ما راح للشيت.','saved on this phone and not sent yet.')}</b><button type="button" class="btn sec" data-cpush>${tr('أرسل الحين','Send now')}</button></div>`:''}
 <div class="sgo">${c.map(x=>`<button type="button" class="sg-${x[0]}" data-go1="${x[0]}">${sic(x[0])}<b>${x[1]}</b><small>${x[2]}</small></button>`).join('')}</div>
 ${L3.length?`<section class="card slast"><h2>${tr('فواتير اليوم','Today')}</h2>${L3.map(d=>`<button type="button" data-doc1="${esc(d.id)}"><span><b>${esc(d.party)}</b><em><bdi dir="ltr">${esc(docNo(d.id))}</bdi> · ${fmtT(d.tm)}</em></span><i class="${d.x?'x':d.t}">${d.x?tr('ملغاة','Cancelled'):d.t==='in'?tr('استلام','IN'):tr('صرف','OUT')}</i></button>`).join('')}</section>`:''}${window.insBtn?insBtn():''}`};
V.stock=()=>`<div class="ph shd">${BACK}<h1 class="pt">${tr('الجرد','Count')}</h1></div>${stCount()}`;
V.doc=()=>{const d=docsOf(MOVES.filter(m=>m.id===S.doc))[0];if(!d)return V.home();
 return `<div class="ph shd">${BACK}<h1 class="pt">${d.t==='in'?tr('فاتورة استلام','Receive invoice'):tr('فاتورة صرف','Issue invoice')}</h1></div>
 <div class="card sdoc ${d.x?'x':''}"><strong>${d.x?tr('ملغاة','Cancelled'):'✓ '+tr('انحفظت في الشيت','Saved')}</strong><b class="ino" dir="ltr">${esc(docNo(d.id))}</b><p>${esc(d.party)} · <bdi dir="ltr">${fmtD(d.date)} · ${fmtT(d.tm)}</bdi></p>
 ${d.lines.map(m=>{const it=BY_CODE[m.code];return `<div class="sl"><span><b>${it?esc(iName(it)):esc(m.code)}</b><em>${tr('الرصيد الحين','Balance now')}: ${it?esc(balTxt(it)):'—'}</em></span><strong>${num(m.qty)}<small>${it?esc(iUnit(it.u)):''}</small></strong></div>`}).join('')}</div>
 ${mayDo(d.t)?`<button type="button" class="btn block sbig" data-go1="${d.t}">${tr('مسح فاتورة جديدة','Scan a new invoice')}</button>${d.x?'':`<button type="button" class="btn sec block" data-ivcancel="${esc(d.id)}">${tr('إلغاء هذي الفاتورة','Cancel this invoice')}</button>`}`:''}`};
V.item=()=>{const it=BY_CODE[S.item];if(!it)return V.home();const l=plOf(it.c);
 return `<div class="ph shd">${BACK}<h1 class="pt">${esc(iName(it))}</h1></div>
 <div class="card sdoc">${phI(it.c)}<p><bdi dir="ltr">MTN-${esc(it.c)}</bdi></p><div class="sl"><span><b>${tr('الرصيد','Balance')}</b></span><strong>${counted(it)?num(balance(it.c)):'—'}<small>${counted(it)?esc(iUnit(it.u)):t('uncounted')}</small></strong></div>
 ${l.length?l.map(x=>`<div class="sl"><span><b>${tr('المكان','Place')} <bdi class="rkb" dir="ltr">${esc(x.p)}</bdi></b><em>${tr('آخر جرد','Last count')}</em></span><strong>${num(x.q)}</strong></div>`).join(''):`<div class="sl"><span><b>${tr('المكان','Place')}</b></span><strong>${esc(it.sh)}</strong></div>`}</div>
 <button type="button" class="btn block sbig" data-go1="view">${tr('امسح صنف ثاني','Scan another item')}</button>`};
/* يبدأ المسح من أول ضغطة */
function scanGo(k){openScan.home=S.page==='home';if(k==='in'||k==='out'){go('form',{ft:k});openScan(false,k)}else if(k==='count'){scPl='';go('stock',{tab:'count'});openScan(true)}else{if(S.page==='form')go('home');openScan()}}
document.addEventListener('click',e=>{const a=e.target.closest('[data-go1]'),d=e.target.closest('[data-doc1]');
 if(a)scanGo(a.dataset.go1);else if(d)go('doc',{doc:d.dataset.doc1});else if(e.target.closest('[data-home]')){go('home');sync()}else if(e.target.closest('#btnScan'))openScan();
 else{const f=e.target.closest('[data-form]');if(f){if(!mayDo(f.dataset.form))denied(f.dataset.form);else go('form',{ft:f.dataset.form})}}
 const u=e.target.closest('#userBtn'),p=document.getElementById('userPop');if(u){p.hidden=!p.hidden;u.setAttribute('aria-expanded',!p.hidden)}else if(!p.hidden){p.hidden=true;document.getElementById('userBtn').setAttribute('aria-expanded',false)}});

/* ===== الجرد بالمسح ===== كل كيس له باركود تسلسلي. الممسوح ينحفظ بالجوال أول، ثم يروح للشيت، فلو انقطع النت ما يضيع ===== */
const K_CQ='mtnw_countq';let SERIES=[],COUNTS=[],CSET=new Set(),cntBusy=false;
const serOf=c=>{const m=/^([A-Z]{2,5})-(\d{3,4})$/.exec(c),s=m&&SERIES.find(x=>x.c===m[1]);return s?{s,ok:+m[2]>=1&&+m[2]<=s.n}:null};
const cntAll=p=>new Set([...COUNTS.map(x=>x.c),...load(K_CQ,[])].filter(c=>c.startsWith(p+'-')));
/* يرجع: جديد، مكرر، أو غلط */
function cntAdd(c){const z=serOf(c);if(!z||!z.ok)return 'bad';if(!mayDo('in'))return 'no';const q=load(K_CQ,[]);if(CSET.has(c)||q.includes(c))return 'dup';q.push(c);save(K_CQ,q);clearTimeout(cntAdd.t);cntAdd.t=setTimeout(cntPush,1500);return 'new'}
async function cntPush(){const q=load(K_CQ,[]);if(!q.length||cntBusy||!ME||!TOKEN)return;cntBusy=true;
 try{const o=await api({a:'count',codes:q.slice(0,1000)});save(K_CQ,load(K_CQ,[]).filter(c=>!q.includes(c)));applyData(o)}catch(e){S.cerr=e&&e.err==='net'?tr('ما فيه نت الحين. بيروح لحاله أول ما يرجع.','No internet now. It will be sent when it is back.'):apiMsg(e);cntBusy=false;cntShow();return}
 S.cerr='';cntBusy=false;cntShow();if(load(K_CQ,[]).length)cntPush()}
const cntShow=()=>{if(S.page==='stock'&&S.tab==='count')render()};
addEventListener('online',cntPush);
/* ===== جرد الأماكن: مكان ثم صنف ثم عدد. ينحفظ بالجوال أول ثم يروح للشيت ===== */
const K_PQ='mtnw_placeq',K_CPL='mtnw_place',PLRE=/^([A-OQ-Z][1-3]|P[1-9]\d?)$/;let PLACES=[],plBusy=false;
const cPl=()=>{const p=load(K_CPL,'');return PLRE.test(p)?p:''},isPal=p=>p[0]==='P';
/* اللي بالشيت، وفوقه اللي لسه ما انرسل */
const plRows=()=>{const m=new Map(PLACES.map(x=>[x.p+'|'+x.c,x]));load(K_PQ,[]).forEach(x=>{const k=x.p+'|'+x.c;x.q===null?m.delete(k):m.set(k,x)});return [...m.values()].filter(x=>BY_CODE[x.c])};
const plWhere=p=>isPal(p)?tr('طبلية','Pallet'):tr('ستاند '+p[0],'Stand '+p[0])+' · '+[tr('فوق','Top'),tr('وسط','Middle'),tr('تحت','Bottom')][p[1]-1];
const plOf=c=>plRows().filter(x=>x.c===c);
function plSet(p){save(K_CPL,p);if(S.page==='stock'&&S.tab==='count')render()}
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
function plQty(c,again){if(SERIES.some(s=>s.it===c)){toast(tr('عدد هذا الصنف ينحسب من المسح بس. امسح ملصق الكيس.','This item is counted by scanning only. Scan the pack label.'));return}const p=cPl(),it=BY_CODE[c];if(!it)return;if(!p){plPick(()=>plQty(c,again));return}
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
function stCount(){const q=load(K_CQ,[]).length+load(K_PQ,[]).length,R=plRows(),ok=mayDo('in'),own=new Set(SERIES.map(x=>x.it)),
 a=SERIES.map(s=>({s,n:cntAll(s.c).size,o:COUNTS.filter(x=>x.o&&x.c.startsWith(s.c+'-')).length})),go1=a.filter(x=>x.n),rest=a.filter(x=>!x.n),oth=R.filter(x=>!own.has(x.c));
 const row=x=>{const s=x.s,left=[];if(x.n&&x.n<s.n){const h=cntAll(s.c);for(let i=1;i<=s.n;i++){const c=String(i).padStart(3,'0');if(!h.has(s.c+'-'+c))left.push(c)}}
  return `<section class="card ccd ${x.n>=s.n?'full':''}"><span class="ccp">${phI(s.it)}<b class="scsh" dir="ltr">${esc(s.sh)}</b></span><div><b>${esc(L==='ar'?s.ar:s.en)}</b><span>${x.n>=s.n?tr('اكتمل ✓','Complete ✓'):x.n?`${tr('باقي','Left')} ${num(s.n-x.n)} ${esc(iUnit(s.u||''))}`:`${num(s.n)} ${esc(iUnit(s.u||''))}`}${x.o?` · ${tr('انصرف','Issued')} ${x.o}`:''}</span></div><strong dir="ltr">${num(x.n)}<small>/ ${num(s.n)}</small></strong><i class="scp"><u style="width:${s.n?x.n/s.n*100:0}%"></u></i>${left.length&&left.length<=60?`<details><summary>${tr('الأرقام الباقية','Numbers left')}</summary><p dir="ltr">${left.map(c=>`<span>${c}</span>`).join('')}</p></details>`:''}</section>`};
 return `${q?`<div class="cntw" role="status"><b>${q} ${tr('محفوظ بالجوال ولسه ما راح للشيت.','saved on this phone and not sent yet.')}</b>${S.cerr?`<span>${esc(S.cerr)}</span>`:''}<button type="button" class="btn sec" data-cpush>${tr('أرسل الحين','Send now')}</button></div>`:''}
 ${ok?`<button type="button" class="scgo" data-cscan>${SCI}<span>${tr('امسح الباركود','Scan barcode')}</span></button>`:`<p>${tr('الجرد لأمين المستودع.','Counting is for the warehouse keeper.')}</p>`}
 ${go1.length||oth.length?`<h2 class="cch">${tr('انجرد','Counted')}</h2>`+go1.map(row).join('')+oth.map(x=>`<button type="button" class="card ccd" data-psee="${esc(x.p)}" data-cq="${esc(x.c)}"><b class="scsh" dir="ltr">${esc(x.p)}</b><div><b>${esc(iName(BY_CODE[x.c]))}</b><span dir="ltr">MTN-${esc(x.c)}</span></div><strong>${num(x.q)}<small>${esc(iUnit(x.u))}</small></strong></button>`).join(''):''}
 ${rest.length?`<h2 class="cch">${tr('باقي ما انجرد','Not counted yet')}</h2>`+rest.map(row).join(''):''}`}
document.addEventListener('click',e=>{if(e.target.closest('[data-cscan]')){scPl='';openScan(true)}else if(e.target.closest('[data-cpush]')){plPush();cntPush()}else if(e.target.closest('[data-ppick]'))plPick();else if(e.target.closest('[data-cnew]'))newItem(c=>plQty(c));else{const q=e.target.closest('[data-cq]'),s=e.target.closest('[data-psee]');if(q){if(s)save(K_CPL,s.dataset.psee);plQty(q.dataset.cq)}else if(s)plSet(s.dataset.psee)}});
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
 return ({net:tr('انقطع الاتصال. تأكد من النت وجرّب مرة ثانية، وما بتتكرر الفاتورة.','Connection lost. Check the internet and try again, the invoice will not repeat.'),no_api:tr('الربط لسه ما اكتمل.','Not connected yet.'),wrong_pin:t('wrongPin'),locked:tr('محاولات كثيرة غلط. جرّب بعد '+i+' دقيقة.','Too many wrong tries. Try again in '+i+' min.'),busy:tr('فيه أحد يحفظ الحين، جرّب بعد لحظة.','Someone else is saving, try again in a moment.'),login:tr('اكتب رمزك من جديد.','Enter your code again.'),moved:n+tr('الرصيد تحرك من وقت المراجعة، فما انحفظ شيء. ارفع الملف مرة ثانية.','the balance moved since the review, so nothing was saved. Upload the file again.'),not_allowed:tr('ما عندك صلاحية.','You do not have permission.'),over:n+tr('الموجود أقل من الكمية المطلوبة.','not enough in stock.'),pack_in:i+tr(' مسجّل بالمستودع من قبل.',' is already in the warehouse.'),pack_out:i+tr(' انصرف من قبل.',' was already issued.'),pack_new:i+tr(' ما انجرد ولا انستلم للحين.',' is not counted or received yet.'),bad_pack:i+tr(' مو من ملصقات هذا الصنف.',' is not a label of this item.'),need_packs:n+tr('امسح ملصق كل كيس طالع.','scan the label of every pack going out.'),used:n+tr('انصرف منه بعد الاستلام، فما ينفع إلغاء الفاتورة.','some of it was already issued, so this invoice cannot be cancelled.'),exists:tr('فيه صنف بنفس الاسم.','An item with this name exists.'),pin:i})[e&&e.err]||tr('صار خطأ، جرّب مرة ثانية.','Something went wrong, try again.')}
function applyData(o,cached){
 ITEMS.length=0;for(const k in BY_CODE)delete BY_CODE[k];PRICES={};
 o.items.forEach(i=>{ITEMS.push(i);BY_CODE[i.c]=i;if(i.p!==null&&i.p!==undefined)PRICES[i.c]=i.p});
 MOVES=o.moves;SERIES=o.series||[];PLACES=o.places||[];COUNTS=o.counts||[];CSET=new Set(COUNTS.map(x=>x.c));DATAK=JSON.stringify([o.items,o.moves,SERIES,COUNTS,PLACES]);
 if(!cached){SYNCED=Date.now();save(K_DATA,{items:o.items,moves:o.moves,series:SERIES,counts:COUNTS,places:PLACES})}}
/* يجيب آخر شي سجلوه الباقين، وما يقاطعك وأنت تكتب */
async function sync(){if(!ME||!TOKEN||document.hidden)return;if(load(K_PQ,[]).length)return plPush();if(load(K_CQ,[]).length)return cntPush();
 const at=SYNCED;
 try{const o=await api({a:'sync'}),old=DATAK;if(!ME||at!==SYNCED)return;applyData(o);if(old===DATAK)return;
  if(S.page==='form'){if(document.getElementById('ivL')&&!document.querySelector('#ivL :focus'))ivPaint();return}
  if(!document.querySelector('.modal')&&!(document.activeElement&&document.activeElement.matches('input,select,textarea'))&&!S.pbuf)render()}catch(e){}}
setInterval(sync,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-SYNCED>8000)sync()});
function signOut(msg){ME=null;TOKEN='';save(K_OK,0);save(K_TOK,'');save(K_DATA,null);save('mtnw_drafts',{});for(const k in DRF)delete DRF[k];ITEMS.length=0;MOVES=[];PRICES={};SERIES=[];COUNTS=[];PLACES=[];CSET=new Set();document.querySelectorAll('.modal').forEach(m=>m.remove());
 window.gateReset&&gateReset();document.documentElement.classList.remove('in');document.getElementById('app').classList.add('hide');document.getElementById('login').classList.remove('hide');if(msg)document.getElementById('pinErr').textContent=msg}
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
 :`<div class="ive"><b>${tr('الفاتورة فاضية','The invoice is empty')}</b><span>${tr('امسح الباركود، ويطلع الصنف ورفّه هنا لحاله.','Scan a barcode and the item with its shelf shows here.')}</span></div>`}
function ivSum(){const d=dr(S.ft);return `<div class="ferr" id="fErr" role="alert"></div><button type="button" class="btn block sbig" data-ivok ${d.lines.length?'':'disabled'}>${tr('احفظ الفاتورة','Save invoice')}${d.lines.length?' · '+cntItems(d.lines.length):''}</button>${d.lines.length?`<button type="button" class="btn sec block" data-ivclr>${tr('تفريغ','Clear')}</button>`:''}`}
function ivPaint(focus){const a=document.getElementById('ivL'),b=document.getElementById('ivS');if(!a)return;a.innerHTML=ivLines();b.innerHTML=ivSum();if(focus){const i=a.querySelector(`[data-ivc="${focus}"] [data-ivq]`);if(i&&!matchMedia('(max-width:900px)').matches){i.focus();i.select()}}}
function ivTouch(row){const ty=S.ft,l=dr(ty).lines.find(x=>x.c===row.dataset.ivc),[bad,txt]=lineInfo(l,ty);row.classList.toggle('bad',!!bad);row.querySelector('u').textContent=txt;const e=document.getElementById('fErr');if(e)e.textContent=''}
function ivFind(q){const box=document.getElementById('ivR');if(!box)return;const ws=q.trim().toLowerCase().split(/\s+/).filter(Boolean),ty=S.ft,have=new Set(dr(ty).lines.map(l=>l.c));
 const r=ITEMS.filter(i=>{const h=(i.c+' '+i.ar+' '+i.en+' '+i.sh).toLowerCase();return ws.every(w=>h.includes(w))}).slice(0,40);
 box.innerHTML=r.map(i=>`<button type="button" data-ivadd="${esc(i.c)}">${i.sh==='—'?'<b class="rkb nr">—</b>':`<b class="rkb" dir="ltr">${esc(i.sh)}</b>`}<span><b>${esc(iName(i))}</b><em dir="ltr">MTN-${esc(i.c)}</em></span><small>${have.has(i.c)?tr('مضاف ✓','Added ✓'):esc(balTxt(i))}</small></button>`).join('')||`<p class="muted">${t('noRes')}</p>`;
 {const c=q.trim().toUpperCase().replace(/^MTN-/,'');if(serOf(c))box.innerHTML=`<button type="button" data-ivpk="${esc(c)}"><b class="rkb" dir="ltr">${esc(serOf(c).s.sh)}</b><span><b>${tr('كيس ','Pack ')}<bdi>${esc(c)}</bdi></b><em>${esc(L==='ar'?serOf(c).s.ar:serOf(c).s.en)}</em></span></button>`}
 if(ty==='in')box.innerHTML+=`<button type="button" class="nw" data-ivnew><b>+</b><span><b>${tr('صنف جديد مو موجود بالقائمة','New item not in the list')}</b></span></button>`;
 box.hidden=false}
V.form0=()=>{const isIn=S.ft==='in',d=dr(S.ft),ps=[...new Set(MOVES.filter(m=>m.t===S.ft).map(m=>m.party))];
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
V.form=()=>{const isIn=S.ft==='in',d=dr(S.ft),ps=[...new Set(MOVES.filter(m=>m.t===S.ft&&!m.x).map(m=>m.party).reverse())].slice(0,5);
 return `<div class="ph shd">${BACK}<h1 class="pt">${isIn?tr('فاتورة استلام','Receive invoice'):tr('فاتورة صرف','Issue invoice')}</h1></div>
 <button type="button" class="scgo ${S.ft}" data-go1="${S.ft}">${SCI}<span>${tr('امسح الباركود','Scan barcode')}</span></button>
 <div class="card fln" id="ivL">${ivLines()}</div>
 <div class="card fpt"><label for="ivP">${isIn?tr('من مين استلمت؟','Received from'):tr('لمين الصرف؟','Issued to')}</label><input id="ivP" data-iv="party" autocomplete="off" maxlength="80" value="${esc(d.party)}" placeholder="${isIn?tr('اسم المورد','Supplier name'):tr('مثال: قسم الإنتاج','e.g. Production')}">${ps.length?`<div class="fch">${ps.map(p=>`<button type="button" data-fp="${esc(p)}">${esc(p)}</button>`).join('')}</div>`:''}
 <details ${d.ref||d.note?'open':''}><summary>${tr('إضافات (اختياري)','More (optional)')}</summary><label for="ivF">${isIn?tr('رقم فاتورة المورد','Supplier invoice no.'):tr('المستلم','Received by')}</label><input id="ivF" data-iv="ref" autocomplete="off" maxlength="60" value="${esc(d.ref)}"><label for="ivN">${tr('ملاحظات','Notes')}</label><input id="ivN" data-iv="note" autocomplete="off" maxlength="200" value="${esc(d.note)}">
 <label for="ivQ">${tr('إضافة صنف بدون باركود','Add an item without a barcode')}</label><div class="ivf"><input id="ivQ" autocomplete="off" placeholder="${tr('اسم الصنف أو الكود','Item name or code')}"><div class="ivr" id="ivR" hidden></div></div></details></div>
 <div class="fsv" id="ivS">${ivSum()}</div>`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-fp]');if(b){const i=document.getElementById('ivP');i.value=b.dataset.fp;i.dispatchEvent(new Event('input',{bubbles:true}))}});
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
function modalBox(cls,html,onOk){const w=document.createElement('div'),bk=document.activeElement;w.className='modal '+cls;w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');w.innerHTML='<form class="box" novalidate>'+html+'</form>';
 const off=()=>{w.remove();document.removeEventListener('keydown',ky);bk&&bk.isConnected&&bk.focus&&bk.focus()},ky=e=>{if(e.key==='Escape')off()};
 w.addEventListener('click',e=>{if(e.target===w||e.target.closest('[data-x]'))off()});w.querySelector('form').addEventListener('submit',async e=>{e.preventDefault();const b=w.querySelector('[type=submit]');if(b.disabled)return;b.disabled=true;let r;try{r=await onOk(w)}catch(x){r=apiMsg(x)}b.disabled=false;if(r)w.querySelector('.ferr').textContent=r;else off()});
 document.addEventListener('keydown',ky);document.body.appendChild(w);const f=w.querySelector('input');f&&f.focus();return w}
const mBtns=(ok,cls)=>`<div class="ferr" role="alert"></div><div class="lbx"><button type="submit" class="btn ${cls||''}">${ok}</button><button type="button" class="btn sec" data-x>${tr('رجوع','Back')}</button></div>`;
/* الإلغاء يخلي الرقم محفوظ ويرجع الرصيد */
function ivCancel(id){modalBox('ivmd',`<h3>${tr('إلغاء الفاتورة','Cancel invoice')} <bdi>${esc(docNo(id))}</bdi></h3><p>${tr('الرصيد بيرجع زي قبل، والفاتورة تبقى في السجل مكتوب عليها ملغاة.','Balances go back, and the invoice stays in the log marked as cancelled.')}</p><div class="field"><label for="ivW">${tr('سبب الإلغاء','Reason')}</label><input id="ivW" maxlength="120" autocomplete="off"></div>`+mBtns(tr('إلغاء الفاتورة','Cancel invoice'),'red'),async w=>{
 const why=w.querySelector('#ivW').value.trim();if(!why)return tr('اكتب سبب الإلغاء.','Enter the reason.');
 applyData(await api({a:'cancel',id,why}));toast(tr('تم إلغاء الفاتورة','Invoice cancelled'));render()})}
function newItem(cb){const ks=[...new Set(ITEMS.map(i=>i.k))],us=[...new Set(ITEMS.map(i=>i.u))].filter(u=>u!=='—'),sh=[...new Set(ITEMS.map(i=>i.sh))].filter(x=>x!=='—').sort(),op=(a,f)=>a.map(v=>`<option value="${esc(v)}">${esc(f?f(v):v)}</option>`).join('');
 modalBox('ivmd',`<h3>${tr('صنف جديد','New item')}</h3><div class="form"><div class="field full"><label for="nA">${tr('الاسم بالعربي','Arabic name')}</label><input id="nA" maxlength="90" autocomplete="off"></div><div class="field full"><label for="nE">${tr('الاسم بالإنجليزي (للملصق)','English name (for the label)')}</label><input id="nE" dir="ltr" maxlength="90" autocomplete="off"></div><div class="field full"><label for="nK">${t('category')}</label><select id="nK">${op(ks,iCat)}</select></div><div class="field"><label for="nS">${t('rack')}</label><select id="nS"><option value="—">${t('noRack')}</option>${op(sh)}</select></div><div class="field"><label for="nU">${tr('الوحدة','Unit')}</label><select id="nU">${op(us,iUnit)}</select></div></div>`+mBtns(cb?tr('حفظ وكتابة العدد','Save and enter quantity'):tr('حفظ وإضافة للفاتورة','Save and add')),async w=>{
 const g=x=>w.querySelector(x).value.trim(),ar=g('#nA'),en=g('#nE');if(!ar||!en)return tr('اكتب الاسم بالعربي والإنجليزي.','Enter both names.');
 if(ITEMS.some(i=>i.ar===ar))return tr('فيه صنف بنفس الاسم.','An item with this name exists.');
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
/* ===== render ===== */
/* قائمة الحساب: أيقونة واسم لكل خيار */
function menuPaint(){const g=i=>document.getElementById(i),lb=g('langBtn');if(!lb||!ME)return;
 const I=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`,row=(ic,a,b)=>`<i>${ic}</i><span>${a}${b?`<small>${b}</small>`:''}</span>`;
 g('umA').textContent=byName(ME).trim().charAt(0);g('umN').textContent=byName(ME);g('umR').textContent=mayDo('in')?tr('استلام وصرف وجرد','Receive, issue, count'):tr('صرف فقط','Issue only');
 lb.hidden=ME==='radwan';lb.innerHTML=row(`<em>${L==='ar'?'EN':'ع'}</em>`,L==='ar'?'English':'العربية',tr('تغيير اللغة','Change language'));
 document.querySelector('#userPop [data-chpin]').innerHTML=row(I('<circle cx="8" cy="15.500" r="4.500"/><path d="m11.300 12.200 8.200-8.200M16 7.500l3 3M13.300 10.200l2 2"/>'),tr('تغيير الرمز','Change code'),tr('رمز الدخول','Sign-in code'));
 g('outBtn').innerHTML=row(I('<path d="M10 4H6.500A2.500 2.500 0 0 0 4 6.500v11A2.500 2.500 0 0 0 6.500 20H10M15.500 16.500 20 12l-4.500-4.500M20 12H9.500"/>'),tr('تسجيل الخروج','Sign out'))}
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
 menuPaint();
 const dark=document.documentElement.getAttribute('data-theme')==='dark';
 const db=document.getElementById('darkBtn');if(db){if(db.dataset.ico)db.innerHTML=dark?ICO.sun:ICO.moon;else db.textContent=db.dataset.mini?(dark?'☀️':'🌙'):(dark?t('sunny'):t('dark'))}

 const be=document.getElementById('btnEnter');if(be)be.textContent=t('enter');
 document.querySelectorAll('[data-nav]').forEach(b=>b.classList.toggle('on',navOf(S.page)===b.dataset.nav));
 const main=document.getElementById('main');const pl0=main&&main.querySelector('.plist'),plK=[S.pf,S.qp].join('|'),plT=pl0&&pl0.dataset.k===plK?pl0.scrollTop:0;
 if(main)main.innerHTML=ME&&V[S.page]?V[S.page]():'';
 {const pl=main&&main.querySelector('.plist');if(pl){pl.dataset.k=plK;pl.scrollTop=plT}}
 
 const w=document.getElementById('whoAmI');if(w)w.textContent=ME?byName(ME):'';
}
function topMid(){const m=document.querySelector('.mid');if(m)m.scrollTop=0;window.scrollTo(0,0)}
function go(p,o){if(p==='form'){const f=(o&&o.ft)||S.ft;if(!mayDo(f))o={...(o||{}),ft:USERS[ME].can}}S.page=p;if(o){if(o.ft)S.ft=o.ft;if(o.pre&&BY_CODE[o.pre]&&p==='form'&&!dr(S.ft).lines.some(l=>l.c===o.pre))ivAdd(o.pre);if(o.doc!==undefined)S.doc=o.doc;if(o.item!==undefined)S.item=o.item;if(o.tab){S.tab=o.tab;if(o.tab==='shelves')S.sv=o.sv||'home';if(o.tab==='labels')S.lv='home';if(o.tab==='price')S.pv='home'}if(o.lf)S.lf=o.lf}window.scrollTo(0,0);render()}

/* ===== قارئ الباركود: zxing يقرأ الملصق الحقيقي ولو مايل أو الصورة مو صافية ===== */
/* الرقم المكتوب باليد: wdl1 أو ٠٠١ تصير WDL-001 */
function codeFix(x){x=String(x).trim().toUpperCase().replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/^MTN[- ]?/,'').replace(/\s+/g,'');const m=/^([A-Z]{3,5})-?(\d{1,4})$/.exec(x);return m?m[1]+'-'+m[2].padStart(3,'0'):x}
let zxOK=false,zxErr=false;
function zxLoad(){if(zxOK||zxLoad.p)return zxLoad.p;return zxLoad.p=(async()=>{try{await ZXingWASM.prepareZXingModule({overrides:{locateFile:(f,d)=>f.endsWith('.wasm')?new URL('assets/reader/zxing_reader.wasm',document.baseURI).href:d+f},fireImmediately:true});zxOK=true;zxErr=false}catch(e){zxErr=true;zxLoad.p=null}})()}
async function zxRead(img){const a=await ZXingWASM.readBarcodes(img,{formats:['QRCode'],tryHarder:true,tryInvert:false,maxNumberOfSymbols:1});return a.length&&a[0].text?{data:a[0].text}:null}
/* ===== شاشة المسح =====
   الباركود يعرّف الصنف ورفّه لحاله. قارئين يشتغلون مع بعض، واللي يسبق ينحسب */
let scanStream=null,zxW=null,zxId=0;const zxQ={};
function zxStart(){if(zxW)return;try{zxW=new Worker('assets/reader/worker.js');zxW.onmessage=e=>{const m=e.data;if(m.up===0){zxW=false;zxLoad();for(const k in zxQ){zxQ[k](null);delete zxQ[k]}}else if(m.id&&zxQ[m.id]){zxQ[m.id](m.t);delete zxQ[m.id]}};zxW.onerror=()=>{zxW=false;zxLoad()}}catch(e){zxW=false;zxLoad()}}
setTimeout(zxStart,200);
function zxAsk(img,hard){if(zxW)return new Promise(k=>{const id=++zxId;zxQ[id]=k;zxW.postMessage({id,w:img.width,h:img.height,b:img.data.buffer,hard},[img.data.buffer]);setTimeout(()=>{if(zxQ[id]){delete zxQ[id];k(null)}},6000)});
 return zxOK?zxRead(img).then(r=>r&&r.data,()=>null):Promise.resolve(null)}
const SCI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8V6a3 3 0 0 1 3-3h2M16 3h2a3 3 0 0 1 3 3v2M21 16v2a3 3 0 0 1-3 3h-2M8 21H6a3 3 0 0 1-3-3v-2M7 9v6M10.500 9v6M14 9v6M17 9v6"/></svg>';
const PHS=new Set(['ADH-003','BRK-016','ELC-015','FST-004','FST-025','HNG-002','HNG-009','MNF-013','MNF-014','PKG-010','PKG-011','PKG-012','PKG-013']),phI=c=>PHS.has(c)?`<img class="phI" src="assets/items/${c}.jpg" alt="">`:'';
const K_CAM='mtnw_cam';let scPl='';
const KBD='<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.500" y="6" width="19" height="12" rx="2.500"/><path d="M6.500 10h.01M10 10h.01M14 10h.01M17.500 10h.01M8 14h8"/></svg>',
 BULB='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>';
function openScan(multi,ty){
 if(!ty&&S.page==='form')ty=S.ft;
 const mode=multi?'count':ty||'view',title={count:tr('جرد','Count'),in:tr('استلام','IN'),out:tr('صرف','OUT'),view:tr('عرض صنف','Show item')}[mode];
 const wrap=document.createElement('div');wrap.className='modal scx m-'+mode;wrap.setAttribute('role','dialog');wrap.setAttribute('aria-modal','true');wrap.setAttribute('aria-label',title);
 wrap.innerHTML=`<div class="scv"><video id="scanV" playsinline muted></video><div class="scf" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
  <div class="sct"><button type="button" class="scbk" id="scanX"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg><span>${tr('رجوع','Back')}</span></button><b>${title}</b><span class="scb" id="scanT"></span></div>
  <div class="camx"><button type="button" id="scanAgain">${tr('شغّل الكاميرا','Start camera')}</button><label>${tr('صوّر الملصق','Take a photo')}<input type="file" id="scanPic" accept="image/*" capture="environment"></label></div></div>
 <div class="scs"><div id="scanMsg" role="status"></div><div class="scl" id="scanL"></div>
  <form class="sman" id="scanF" hidden><input id="scanN" dir="ltr" autocomplete="off" autocapitalize="characters" placeholder="WDL-001" aria-label="${tr('رقم الملصق','Label number')}"><button type="submit">${tr('أضف','Add')}</button></form>
  <div class="sca"><button type="button" class="scd" id="scanD"></button><button type="button" class="sck" id="scanK" aria-label="${tr('اكتب الرقم','Type the number')}" aria-expanded="false">${KBD}</button></div></div>`;
 document.body.appendChild(wrap);const $=q=>wrap.querySelector(q),v=$('#scanV'),msg=$('#scanMsg'),wait=ms=>new Promise(k=>setTimeout(k,ms));
 let closed=false,opening=false,last='',lastT=0,seen=Date.now();const sess=new Map(),alive=()=>wrap.isConnected&&!closed;
 try{cntAC=cntAC||new (window.AudioContext||window.webkitAudioContext)();cntAC.resume()}catch(e){}
 zxStart();
 /* البطاقة اللي تحت: الرف والصنف والعدد */
 const plain=x=>{msg.className='';msg.innerHTML=`<p class="sch">${esc(x)}</p>`},hint=()=>plain(tr('وجّه الكاميرا على الباركود','Point the camera at the barcode'));
 function card(k,o){msg.className='cs '+k;msg.innerHTML=`${o.c?phI(o.c):''}${o.sh?`<b class="scsh" dir="ltr">${esc(o.sh)}</b>`:''}<div><b>${esc(o.a)}</b>${o.b?`<span>${esc(o.b)}</span>`:''}</div>${o.n!==undefined?`<strong dir="ltr">${esc(String(o.n))}${o.of?`<small>/ ${esc(String(o.of))}</small>`:''}</strong>`:''}${o.of?`<i class="scp"><u style="width:${Math.min(100,o.n/o.of*100)}%"></u></i>`:''}`;
  wrap.classList.remove('hit','miss');void wrap.offsetWidth;wrap.classList.add(k==='new'?'hit':'miss');clearTimeout(card.t);card.t=setTimeout(()=>wrap.classList.remove('hit','miss'),700)}
 function list(){const n=mode==='count'?[...sess.values()].reduce((a,x)=>a+x.n,0):ty?dr(ty).lines.length:0;
  const rows=mode==='count'?[...sess.values()]:ty?dr(ty).lines.map(l=>({sh:BY_CODE[l.c].sh,a:iName(BY_CODE[l.c]),n:l.q||0})):[];
  $('#scanL').innerHTML=rows.slice().reverse().map(x=>`<div><b dir="ltr">${esc(x.sh)}</b><span>${esc(x.a)}</span><strong>${num(x.n)}</strong></div>`).join('');$('#scanL').hidden=!rows.length;
  const d=$('#scanD');d.textContent=ty?(n?tr('كمّل الفاتورة','Finish invoice'):tr('رجوع','Back')):mode==='count'?(n?tr('خلصت','Done')+' · '+n:tr('رجوع','Back')):tr('رجوع','Back');d.classList.toggle('on',!!n)}
 const camOff=()=>{if(scanStream){scanStream.getTracks().forEach(x=>{x.onended=null;x.stop()});scanStream=null}v.srcObject=null;$('#scanT').innerHTML=''};
 const close=()=>{if(closed)return;closed=true;camOff();document.removeEventListener('visibilitychange',vis);removeEventListener('pagehide',camOff);document.removeEventListener('keydown',ky);wrap.remove();if(mode==='count')cntPush();if(openScan.home&&(mode==='count'?!sess.size:ty&&!dr(ty).lines.length)){openScan.home=false;go('home');return}openScan.home=false;if(mode==='count')render();else if(ty)ivPaint()};
 const ky=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',ky);
 $('#scanX').onclick=close;$('#scanD').onclick=close;
 $('#scanK').onclick=()=>{const f=$('#scanF');f.hidden=!f.hidden;$('#scanK').setAttribute('aria-expanded',!f.hidden);if(!f.hidden)$('#scanN').focus()};
 $('#scanF').addEventListener('submit',e=>{e.preventDefault();const n=$('#scanN'),c=codeFix(n.value);if(!c)return;n.value='';last='';got(c)});
 function got(txt){
  if(closed||!txt)return;const c=txt.trim().toUpperCase().replace(/^MTN-/,''),now=Date.now();seen=now;
  if(c===last&&now-lastT<2500){lastT=now;return}
  const same=c===last;last=c;lastT=now;
  const z=serOf(c),it=BY_CODE[c],num3=z?tr('رقم ','No. ')+c.split('-')[1]:'';
  if(mode==='view'){cntBeep(1);close();onScan(c);return}
  if(PLRE.test(c)){if(mode==='count'){scPl=c;cntBeep(1);const n=plRows().filter(x=>x.p===c).length;card('new',{sh:c,a:plWhere(c),b:n?tr('عليه ','Has ')+cntItems(n):tr('امسح اللي عليه','Scan what is on it')})}else{cntBeep(0);card('bad',{sh:c,a:tr('هذا ملصق رف','This is a shelf label'),b:tr('امسح باركود الكيس أو الكرتون','Scan the bag or carton')})}return}
  if(z){const nm=L==='ar'?z.s.ar:z.s.en;
   if(mode==='count'){const k=cntAdd(c),n=cntAll(z.s.c).size;if(k==='dup'&&same)return;cntBeep(k==='new');
    if(k==='new'){const o=sess.get(z.s.c)||{sh:z.s.sh,a:nm,n:0};o.n++;sess.delete(z.s.c);sess.set(z.s.c,o)}
    card(k==='no'?'bad':k,k==='bad'?{a:tr('هذا الرقم مو من الملصقات','Not a printed number'),b:c}:{c:z.s.it,sh:z.s.sh,a:nm,b:k==='dup'?num3+' · '+tr('محسوب من قبل','already counted'):k==='no'?tr('ما عندك صلاحية الجرد','You cannot count'):num3,n,of:z.s.n});list();return}
   const x=ivPack(c,ty);if(x[0]!=='new'&&same)return;cntBeep(x[0]==='new');const l=dr(ty).lines.find(y=>y.c===z.s.it);
   card(x[0],x[0]==='new'?{c:z.s.it,sh:z.s.sh,a:nm,b:num3,n:l?l.q:1}:{c:z.s.it,sh:z.s.sh,a:nm,b:x[1]});list();return}
  if(it){
   if(mode==='count'){const p=scPl||(PLRE.test(it.sh)?it.sh:'');cntBeep(1);openScan.home=false;close();if(p)save(K_CPL,p);p?plQty(c,true):plPick(()=>plQty(c,true));return}
   const h=dr(ty).lines.find(y=>y.c===c);if(!h)ivAdd(c,ty);cntBeep(1);card('new',{c,sh:it.sh,a:iName(it),b:h?tr('مضاف، عدّل الكمية في الفاتورة','Added, set the quantity in the invoice'):tr('الكمية تكتبها في الفاتورة','Set the quantity in the invoice'),n:h?h.q:1});list();return}
  if(same)return;cntBeep(0);card('bad',{a:tr('باركود مو معروف','Unknown barcode'),b:c.slice(0,40)})}
 /* القارئ الأول: وسط الصورة أغلب الوقت، ثم كاملة */
 const cv=document.createElement('canvas'),cx=cv.getContext('2d',{willReadFrequently:true});
 async function loopZ(st){let n=0;while(alive()&&scanStream===st){if(v.readyState>=2&&v.videoWidth){const W=v.videoWidth,H=v.videoHeight,m=Math.min(W,H),k=n++%4,sw=k===3?W:k===1?m:m*.62,sh=k===3?H:sw,z=Math.min(1,(k===3?1280:720)/Math.max(sw,sh));
   cv.width=Math.round(sw*z);cv.height=Math.round(sh*z);cx.drawImage(v,(W-sw)/2,(H-sh)/2,sw,sh,0,0,cv.width,cv.height);
   const r=await zxAsk(cx.getImageData(0,0,cv.width,cv.height),k===3);if(!alive()||scanStream!==st)return;if(r)got(r)}
  if(!last&&Date.now()-seen>6000){seen=Date.now();plain(tr('قرّب أو ابعد الجوال شوي لين يوضح الباركود','Move the phone closer or further until the barcode is sharp'))}
  await wait(12)}}
 /* القارئ الثاني: اللي في الجوال نفسه إذا كان موجود. لو علّق ما يوقف الأول */
 async function loopD(st){let d;try{if(!('BarcodeDetector'in window))return;d=new BarcodeDetector({formats:['qr_code']})}catch(e){return}
  let bad=0;while(alive()&&scanStream===st&&bad<5){if(v.readyState>=2&&v.videoWidth)try{const a=await d.detect(v);if(!alive()||scanStream!==st)return;if(a.length&&a[0].rawValue)got(a[0].rawValue)}catch(e){bad++}await wait(40)}}
 function camTune(k){try{const c=k.getCapabilities?k.getCapabilities():{};if((c.focusMode||[]).includes('continuous'))k.applyConstraints({advanced:[{focusMode:'continuous'}]}).catch(()=>{});
  if(c.torch){const b=document.createElement('button');b.type='button';b.className='torch';b.setAttribute('aria-pressed','false');b.setAttribute('aria-label',tr('إضاءة','Light'));b.innerHTML=BULB;b.onclick=()=>{const on=b.getAttribute('aria-pressed')!=='true';k.applyConstraints({advanced:[{torch:on}]}).then(()=>b.setAttribute('aria-pressed',on)).catch(()=>{})};$('#scanT').replaceChildren(b)}}catch(e){}}
 async function camOpen(){
  if(opening||!alive())return;opening=true;camOff();wrap.classList.remove('nocam');
  const md=navigator.mediaDevices,big={width:{ideal:1920},height:{ideal:1080}},env={facingMode:{ideal:'environment'}},sv=load(K_CAM,''),ask=x=>md.getUserMedia({video:x,audio:false});
  const tries=[...(sv?[{deviceId:{exact:sv},...big}]:[]),{...env,...big},{...env,width:{ideal:1280},height:{ideal:720}},env];let st=null,err=null;
  const cams=async()=>{try{return (await md.enumerateDevices()).filter(d=>d.kind==='videoinput'&&d.deviceId)}catch(e){return []}};
  try{
   if(!md||!md.getUserMedia)throw{name:'NoApi'};
   for(let n=0;n<2&&!st;n++){
    for(const x of tries){if(!alive()||document.hidden)return;try{st=await ask(x);break}catch(e){err=e;if(e.name==='NotAllowedError')throw e;if(x.deviceId)save(K_CAM,'');await wait(x.deviceId?50:350)}}
    if(!st)for(const d of (await cams()).sort((a,b)=>/front/i.test(a.label)-/front/i.test(b.label))){if(!alive()||document.hidden)return;try{st=await ask({deviceId:{exact:d.deviceId}});break}catch(e){err=e;await wait(250)}}
    if(!st&&!n){plain(tr('الكاميرا مشغولة، أحاول مرة ثانية…','The camera is busy, trying again…'));await wait(1000)}}
   if(!st)throw err||{name:'NotReadableError'};
   /* بعض الجوالات تفتح العدسة العريضة، وهي ما تركّز من قريب. نختار الأساسية ونحفظها */
   if(!sv){const cur=(st.getVideoTracks()[0].getSettings()||{}).deviceId,b=(await cams()).filter(d=>/back|rear|خلف/i.test(d.label)),m=b.find(d=>/camera2? 0\b/i.test(d.label))||b.find(d=>/^(back camera|الكاميرا الخلفية)$/i.test(d.label));
    if(m&&cur&&m.deviceId!==cur){st.getTracks().forEach(x=>x.stop());st=null;try{st=await ask({deviceId:{exact:m.deviceId},...big});save(K_CAM,m.deviceId)}catch(e){await wait(300);st=await ask({...env,...big})}}}
   if(!alive()||document.hidden){st.getTracks().forEach(x=>x.stop());return}
   scanStream=st;const k=st.getVideoTracks()[0];k.onended=()=>{if(scanStream===st&&!document.hidden)setTimeout(camOpen,600)};
   v.srcObject=st;try{await v.play()}catch(e){}
   if(!alive())return;camTune(k);seen=Date.now();if(!msg.className)hint();loopZ(st);loopD(st);
  }catch(e){if(!alive())return;const n=e&&e.name;wrap.classList.add('nocam');
   card('bad',n==='NotFoundError'?{a:tr('ما فيه كاميرا في هذا الجهاز','No camera on this device')}:n==='NotAllowedError'?{a:tr('الكاميرا غير مسموحة','Camera not allowed'),b:tr('اسمح لها من إعدادات الموقع، أو صوّر الملصق','Allow it in site settings, or take a photo')}:{a:tr('الكاميرا ماسكها تطبيق ثاني','Another app is using the camera'),b:tr('سكّره واضغط «شغّل الكاميرا»، أو صوّر الملصق','Close it and tap “Start camera”, or take a photo')})}
  finally{opening=false}}
 const vis=()=>{if(document.hidden)camOff();else setTimeout(()=>{if(alive()&&!scanStream)camOpen()},300)};
 document.addEventListener('visibilitychange',vis);addEventListener('pagehide',camOff);
 $('#scanAgain').addEventListener('click',()=>{hint();camOpen()});
 $('#scanPic').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;let r=null;plain(tr('أقرأ الصورة…','Reading the photo…'));
  try{const b=await createImageBitmap(f);for(const m of[1600,1000,2400]){const k=Math.min(1,m/Math.max(b.width,b.height));cv.width=Math.round(b.width*k);cv.height=Math.round(b.height*k);cx.drawImage(b,0,0,cv.width,cv.height);r=await zxAsk(cx.getImageData(0,0,cv.width,cv.height),true);if(r)break}}catch(x){}
  if(!alive())return;if(r){last='';got(r)}else{cntBeep(0);card('bad',{a:tr('ما لقيت باركود في الصورة','No barcode in the photo'),b:tr('صوّره من قريب وواضح','Take a closer, sharper one')})}});
 hint();list();camOpen();
}
function onScan(txt){
 let code=txt.indexOf('MTN-')===0?txt.slice(4):txt;
 code=code.trim().toUpperCase();
 if(PLRE.test(code)){if(S.page==='form'){toast(tr('هذا ملصق مكان، امسح باركود الصنف.','This is a place label, scan the item code.'));return}save(K_CPL,code);go('stock',{tab:'count'});return}
 if(S.page==='form'&&serOf(code)){const x=ivPack(code,S.ft);ivPaint();toast(x[1]);return}
 if(serOf(code)){const z=serOf(code),p=pkOf(code);if(z.ok&&BY_CODE[z.s.it])go('item',{item:z.s.it});toast(code+' · '+(!z.ok?tr('مو من الملصقات','not a printed number'):!p?tr('ما انجرد للحين','not counted yet'):p.o?tr('انصرف في ','issued in ')+docNo(p.o):tr('موجود بالمستودع','in the warehouse')));return}
 if(S.page!=='form'&&BY_CODE[code]){go('item',{item:code});return}
 if(BY_CODE[code]){ivAdd(code);ivPaint(code);toast(iName(BY_CODE[code]))}
 else{const err=document.getElementById('fErr');if(err)err.textContent=t('unknownBC')+txt;else toast(t('unknownBC')+txt)}
}

/* ===== الدخول ===== */
(function gate(){
 let buf='',busy=false;
 const padEl=document.getElementById('pad');if(!padEl)return;
 padEl.innerHTML=[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map(k=>`<button data-k="${k}" ${k===''?'style="visibility:hidden"':''}>${k==='⌫'?'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 5H9l-6 7 6 7h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1z"/><path d="m12 9 6 6M18 9l-6 6"/></svg>':k}</button>`).join('');
 const cells=[...document.querySelectorAll('.pins i')];
 const err=document.getElementById('pinErr');
 function paint(){cells.forEach((c,i)=>{c.textContent=buf[i]?'•':'';c.classList.toggle('fill',!!buf[i]);c.classList.toggle('on',i===buf.length)})}
 /* خدمة قوقل تنام إذا ما استخدمها أحد، فنصحّيها أول ما تفتح صفحة الدخول قبل ما يخلص كتابة الرمز */
 let warmAt=0;const warm=()=>{if(ME||!API_URL||Date.now()-warmAt<60000)return;warmAt=Date.now();fetch(API_URL,{mode:'no-cors',cache:'no-store'}).catch(()=>{warmAt=0})};
 setTimeout(warm,0);document.addEventListener('visibilitychange',()=>{if(!document.hidden)warm()});
 window.gateReset=()=>{buf='';err.textContent='';paint()};
 async function enter(){
  if(busy)return;
  if(buf.length<6){err.textContent=t('pin4');return}
  busy=true;
  const p=buf;err.textContent=tr('جاري الدخول…','Signing in…');err.classList.add('wait');
  try{const o=await api({a:'login',pin:p});TOKEN=o.token;save(K_TOK,TOKEN);ME=o.user;save(K_OK,ME);applyData(o);S.page='home';err.textContent='';start()}
  catch(e){err.textContent=apiMsg(e)}
  finally{buf='';busy=false;err.classList.remove('wait')}
  paint();
 }
 function push(k){
  if(k==='⌫'){buf=buf.slice(0,-1);paint();return}
  if(busy)return;warm();if(buf.length<6){buf+=String(k);err.textContent='';paint();if(buf.length===6)setTimeout(enter,140)}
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
function start(){document.documentElement.classList.add('in');document.getElementById('login').classList.add('hide');document.getElementById('app').classList.remove('hide');render()}

const lb=document.getElementById('langBtn');if(lb)lb.addEventListener('click',()=>{L=L==='ar'?'en':'ar';render();window.gateReset&&gateReset()});
const db=document.getElementById('darkBtn');if(db)db.addEventListener('click',()=>{const d=document.documentElement;d.setAttribute('data-theme',d.getAttribute('data-theme')==='dark'?'light':'dark');render()});
const ob=document.getElementById('outBtn');if(ob)ob.addEventListener('click',()=>{const k=TOKEN;signOut();if(k)fetch(API_URL,{method:'POST',body:JSON.stringify({a:'logout',token:k})}).catch(()=>{})});



render();
{const u=load(K_OK,0),c=load(K_DATA,null);if(USERS[u]&&TOKEN&&c){ME=u;applyData(c,true);start();sync()}}
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
/* يحدّث نفسه إذا نزلت نسخة جديدة، بدون ما يقاطعك وأنت تمسح أو تكتب فاتورة */
let newVer=false;
async function verCheck(){if(newVer)return;try{const n=+(/v(\d+)/.exec(await(await fetch('sw.js?t='+Date.now(),{cache:'no-store'})).text())||[])[1];newVer=n>VER}catch(e){}}
/* التحديث ينزل وأنت طالع من التطبيق، فما تشوف الصفحة تعيد نفسها */
async function verApply(){if(!newVer||S.page==='form'||document.querySelector('.modal,.insd')||load(K_CQ,[]).length||load(K_PQ,[]).length)return;newVer=false;try{for(const k of await caches.keys())if(k.startsWith('mateen-warehouse-'))await caches.delete(k)}catch(e){}location.replace('./')}
setTimeout(verCheck,4000);setInterval(verCheck,300000);document.addEventListener('visibilitychange',()=>{document.hidden?verApply():verCheck()});
/* ما نعرف المستخدم رغم إن الرأس توقّع إنه مسجّل: نرجّع شاشة الدخول */
if(!ME)document.documentElement.classList.remove('in');
/* زر الرجوع في الجوال: يسكّر اللي مفتوح أو يرجع للرئيسية، صفحة صفحة. الممسوح يبقى محفوظ */
(()=>{let at=(history.state&&history.state.d)||0,skip=0,tm;
 const pop=()=>document.getElementById('userPop'),over=()=>document.querySelector('.modal,.insd')?1:pop()&&!pop().hidden?2:0,deep=()=>ME?(S.page!=='home'?1:0)+(over()?1:0):0;
 function fix(){const d=deep();while(at<d)history.pushState({d:++at},'');if(at>d){skip++;const n=at-d;at=d;history.go(-n)}}
 const soon=()=>{clearTimeout(tm);tm=setTimeout(fix,60)};
 addEventListener('popstate',e=>{if(skip){skip--;return}at=(e.state&&e.state.d)||0;const o=over();
  if(o===1)document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));else if(o===2){pop().hidden=true;document.getElementById('userBtn').setAttribute('aria-expanded',false)}else if(ME&&S.page!=='home'){go('home');sync()}
  clearTimeout(tm);fix()});
 new MutationObserver(soon).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});soon()})();
