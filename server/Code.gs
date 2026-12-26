/**
 * مستودع متين: الربط بين التطبيق والشيت الخاص.
 * ينلصق داخل Apps Script المرتبط بالشيت. ما فيه رموز ولا أسرار: الرموز تنحفظ مشفّرة في إعدادات السكربت.
 */
var TAB = { items: 'الأصناف', moves: 'الحركات', adj: 'تعديلات الجرد', ser: 'سلاسل الباركود', cnt: 'جرد المسح', plc: 'جرد الأماكن', fil: 'صور وتواقيع', apr: 'اعتماد التقارير' };
var ITEM_COLS = 8;   // الكود، الاسم بالعربي، الاسم بالإنجليزي، التصنيف، الرف، الوحدة، رصيد البداية، السعر
var MOVE_COLS = 17;  // آخر عمود رقم الطلب، يمنع تكرار الفاتورة لو انقطع النت
var USERS = { radwan: { can: ['in', 'out'] }, nawas: { can: ['in', 'out'] }, ammar: { can: ['out'] } };
var NAMES = { radwan: 'رضوان الرشيد', nawas: 'نواس الأميري', ammar: 'عمار أبو الخير' };
var TOKEN_DAYS = 30, MAX_FAILS = 8, LOCK_MIN = 15, TZ = 'Asia/Riyadh';

function doGet() { return out_({ ok: true, app: 'mateen-warehouse' }); }

function doPost(e) {
  var r;
  try { r = JSON.parse(e.postData.contents); } catch (x) { return out_({ ok: false, err: 'bad_request' }); }
  if (r.a === 'wait') { try { return out_(wait_(auth_(r.token), r)); } catch (x) { return out_({ ok: false, err: x && x.code ? x.code : 'server' }); } }
  var lock = LockService.getScriptLock();
  try { lock.waitLock(25000); } catch (x) { return out_({ ok: false, err: 'busy' }); }
  try { return out_(route_(r)); }
  catch (x) { return out_(x && x.code ? { ok: false, err: x.code, info: x.info || '' } : { ok: false, err: 'server' }); }
  finally { SpreadsheetApp.flush(); if (READS.indexOf(r.a) < 0) bump_(); lock.releaseLock(); }
}

/* ===== التحديث الفوري: الطلب ينتظر هنا، وأول ما يتسجل شي يرجع على طول ===== */
var READS = ['sync', 'file', 'login', 'logout', 'pin'], WAIT_MS = 20000;
function rev_() { return CacheService.getScriptCache().get('rev') || '0'; }
function bump_() { CacheService.getScriptCache().put('rev', Utilities.getUuid(), 21600); }
function wait_(u, r) {
  var end = Date.now() + WAIT_MS, rev = rev_(), o = all_(u), h = sha_(JSON.stringify(o));
  if (h !== String(r.h || '')) { o.h = h; return o; }        // يلقط حتى التعديل اللي صار في الشيت مباشرة
  while (Date.now() < end) { Utilities.sleep(600); if (rev_() !== rev) return { ok: true, again: true }; }
  return { ok: true, same: true };
}

function route_(r) {
  if (r.a === 'login') return login_(String(r.pin || ''));
  var u = auth_(r.token);
  switch (r.a) {
    case 'sync': return all_(u);
    case 'invoice': return invoice_(u, r);
    case 'cancel': return cancel_(u, r);
    case 'item': return item_(u, r);
    case 'price': return price_(u, r);
    case 'prices': return prices_(u, r);
    case 'stock': return stock_(u, r);
    case 'count': return count_(u, r);
    case 'places': return places_(u, r);
    case 'sign': return sign_(u, r);
    case 'photo': return photo_(u, r);
    case 'file': return file_(r);
    case 'pin': return changePin_(u, r);
    case 'logout': props_().deleteProperty('t_' + sha_(r.token)); return { ok: true };
  }
  fail_('bad_request');
}

/* ===== الدخول ===== */
function login_(pin) {
  var p = props_(), now = Date.now(), user = null;
  gate_();
  if (/^\d{6}$/.test(pin)) for (var k in USERS) if (p.getProperty('pin_' + k) === pinHash_(pin)) user = k;
  if (!user) miss_();
  p.deleteProperty('fails');
  var all = p.getProperties();
  for (var key in all) if (key.indexOf('t_') === 0 && JSON.parse(all[key]).x < now) p.deleteProperty(key);
  var o = all_(user); o.token = newToken_(user); return o;
}
/* 8 محاولات غلط تقفل الدخول ربع ساعة */
function fails_() {
  var f = JSON.parse(props_().getProperty('fails') || '{"n":0,"t":0}');
  return Date.now() - f.t > LOCK_MIN * 60000 ? { n: 0, t: Date.now() } : f;
}
function gate_() { var f = fails_(); if (f.n >= MAX_FAILS) fail_('locked', Math.ceil((LOCK_MIN * 60000 - (Date.now() - f.t)) / 60000)); }
function miss_() { var f = fails_(); f.n++; props_().setProperty('fails', JSON.stringify(f)); fail_('wrong_pin'); }
function newToken_(u) {
  var token = Utilities.getUuid() + Utilities.getUuid();
  props_().setProperty('t_' + sha_(token), JSON.stringify({ u: u, x: Date.now() + TOKEN_DAYS * 86400000 }));
  return token;
}
function changePin_(u, r) {
  gate_();
  if (!/^\d{6}$/.test(String(r.old || '')) || props_().getProperty('pin_' + u) !== pinHash_(String(r.old))) miss_();
  var m = pinErr_(u, String(r.pin || ''));
  if (m) fail_('pin', m);
  setPin_(u, String(r.pin));            // يطلّع باقي أجهزته
  return { ok: true, token: newToken_(u) };
}
function auth_(token) {
  var v = token && props_().getProperty('t_' + sha_(String(token)));
  if (!v) fail_('login');
  v = JSON.parse(v);
  if (v.x < Date.now() || !USERS[v.u]) fail_('login');
  return v.u;
}
function can_(u, t) { if ((t !== 'in' && t !== 'out') || USERS[u].can.indexOf(t) < 0) fail_('not_allowed'); }

/* ===== القراءة ===== */
function rows_(tab, cols) {
  var s = SpreadsheetApp.getActive().getSheetByName(tab), n = s ? s.getLastRow() - 1 : 0;
  return n > 0 ? s.getRange(2, 1, n, cols).getValues() : [];
}
function items_() {
  return rows_(TAB.items, ITEM_COLS).filter(function (r) { return r[0]; }).map(function (r) {
    return { c: String(r[0]), ar: String(r[1]), en: String(r[2]), k: String(r[3]), sh: String(r[4]) || '—', u: String(r[5]) || '—',
      q: r[6] === '' ? null : Number(r[6]), p: r[7] === '' ? null : Number(r[7]) };
  });
}
function moves_() {
  return rows_(TAB.moves, MOVE_COLS).filter(function (r) { return r[0]; }).map(function (r) {
    var m = { id: String(r[0]), t: r[1] === 'استلام' ? 'in' : 'out', date: iso_(r[2]), tm: String(r[3]), code: String(r[4]), shelf: String(r[6]),
      qty: Number(r[7]), party: String(r[8]), ref: String(r[9]), note: String(r[10]), by: key_(r[11]), rid: String(r[16]) };
    if (r[12]) m.x = { date: iso_(r[12]), tm: String(r[13]), why: String(r[14]), by: key_(r[15]) };
    return m;
  });
}
function all_(u) {
  return { ok: true, user: u, items: items_(), moves: moves_().map(function (m) { delete m.rid; return m; }),
    series: series_(), counts: counts_(), places: placeRows_().map(function (x) { return { p: x[0], c: x[1], q: x[3], u: x[4], n: x[5], date: x[6], tm: x[7], by: key_(x[8]) }; }),
    files: files_(), aprs: aprs_() };
}
function balance_(code, items, moves) {
  var it = items.filter(function (i) { return i.c === code; })[0], b = it.q || 0;
  moves.forEach(function (m) { if (m.code === code && !m.x) b += m.t === 'in' ? m.qty : -m.qty; });
  return b;
}

/* ===== الجرد بالمسح: كل كيس له باركود تسلسلي، وينحسب مرة وحدة. ما يغيّر الأرصدة ===== */
function series_() {   // بداية الكود، الاسم بالعربي، الاسم بالإنجليزي، الرف، آخر رقم، كود الصنف في المخزون، الوحدة
  return rows_(TAB.ser, 7).filter(function (x) { return x[0]; }).map(function (x) { return { c: String(x[0]), ar: String(x[1]), en: String(x[2]), sh: String(x[3]) || '—', n: Number(x[4]) || 0, it: String(x[5] || ''), u: String(x[6] || '') || 'كيس' }; });
}
function counts_() {
  return rows_(TAB.cnt, 8).filter(function (x) { return x[0]; }).map(function (x) {
    var o = { c: String(x[0]), date: iso_(x[3]), tm: String(x[4]), by: key_(x[5]) };
    if (x[6]) o.i = String(x[6]);          // دخل بفاتورة استلام
    if (x[7]) o.o = String(x[7]);          // طلع بفاتورة صرف
    return o;
  });
}
function count_(u, r) {
  can_(u, 'in');
  var ls = r.codes || [], ser = series_(), have = {}, gone = {}, rows = [], bad = [];
  if (!ls.length || ls.length > 1000) fail_('empty');
  counts_().forEach(function (x) { have[x.c] = 1; if (x.o) gone[x.c] = 1; });
  var d = Utilities.formatDate(new Date(), TZ, 'dd/MM/yyyy'), tm = Utilities.formatDate(new Date(), TZ, 'HH:mm');
  ls.forEach(function (c) {
    c = String(c);
    var m = /^([A-Z]{2,5})-(\d{3,4})$/.exec(c), s = m && ser.filter(function (x) { return x.c === m[1]; })[0];
    if (!s || +m[2] < 1 || +m[2] > s.n) { bad.push(c.slice(0, 20)); return; }
    if (have[c]) return;
    have[c] = 1; rows.push([c, safe_(s.ar), s.sh, d, tm, NAMES[u], '', '']);
  });
  if (rows.length) {
    addPacks_(rows);
    /* عدد الأكياس الممسوحة اللي ما انصرفت يصير هو كمية الصنف على رفّه */
    var known = {}; items_().forEach(function (i) { known[i.c] = 1; });
    var put = ser.filter(function (s) { return known[s.it] && PLACE.test(s.sh) && rows.some(function (x) { return x[0].indexOf(s.c + '-') === 0; }); }).map(function (s) {
      return { p: s.sh, c: s.it, u: s.u, n: 0, q: Object.keys(have).filter(function (c) { return c.indexOf(s.c + '-') === 0 && !gone[c]; }).length };
    });
    if (put.length) setPlaces_(u, put);
  }
  var o = all_(u); o.added = rows.length; o.bad = bad; return o;
}

function addPacks_(rows) {
  var ss = SpreadsheetApp.getActive();
  if (!ss.getSheetByName(TAB.cnt)) { ss.insertSheet(TAB.cnt); append_(TAB.cnt, [['الكود', 'الصنف', 'الرف', 'التاريخ', 'الوقت', 'جردها', 'فاتورة الاستلام', 'فاتورة الصرف']]); }
  append_(TAB.cnt, rows);
}
/* أكياس الفاتورة: ما يدخل كيس مرتين، وما ينصرف كيس مرتين، ولا ينصرف كيس ما انجرد */
function packs_(t, l, q, items, moves, ser, all) {
  var seen = {}, s = l.s || [];
  if (!Array.isArray(s) || s.length > 1000) fail_('bad_request');
  s = s.map(function (c) {
    c = String(c);
    var m = /^([A-Z]{2,5})-(\d{3,4})$/.exec(c), z = m && ser.filter(function (x) { return x.c === m[1] && x.it === l.c; })[0], a = all[c];
    if (!z || seen[c] || +m[2] < 1 || +m[2] > z.n) fail_('bad_pack', c.slice(0, 20));
    seen[c] = 1;
    if (t === 'in' && a) fail_('pack_in', c);
    if (t === 'out' && !a) fail_('pack_new', c);
    if (t === 'out' && a.o) fail_('pack_out', c);
    return { c: c, ar: z.ar, sh: z.sh };
  });
  if (q < s.length) fail_('bad_qty', l.c);
  if (t === 'out') {   // اللي عليه ملصق كيس لازم ينمسح
    var here = 0; ser.forEach(function (z) { if (z.it === l.c) for (var c in all) if (!all[c].o && c.indexOf(z.c + '-') === 0) here++; });
    if (here && q - s.length > Math.max(0, balance_(l.c, items, moves) - here) + 1e-9) fail_('need_packs', l.c);
  }
  return s;
}

/* ===== جرد الأماكن: كل صنف وعدده على كل رف أو طبلية. مجموع الأماكن هو رصيد الصنف ===== */
var PLACE = /^([A-OQ-Z][1-3]|P[1-9]\d?)$/;
function placeRows_() {   // المكان، كود الصنف، الصنف، العدد، الوحدة، كم في الواحد، التاريخ، الوقت، جردها
  return rows_(TAB.plc, 9).filter(function (x) { return x[0]; }).map(function (x) {
    var d = iso_(x[6]).split('-');
    return [String(x[0]), String(x[1]), String(x[2]), Number(x[3]), String(x[4]), Number(x[5]) || 0, d.length === 3 ? d[2] + '/' + d[1] + '/' + d[0] : String(x[6]), x[7] instanceof Date ? Utilities.formatDate(x[7], TZ, 'HH:mm') : String(x[7]), String(x[8])];
  });
}
function places_(u, r) {
  can_(u, 'in');
  var ls = r.lines || [], known = {};
  if (!ls.length || ls.length > 500) fail_('empty');
  items_().forEach(function (i) { known[i.c] = 1; });
  setPlaces_(u, ls.map(function (l) {
    var c = String(l.c), p = String(l.p);
    if (!known[c]) fail_('bad_item', c);
    if (!PLACE.test(p)) fail_('bad_request');
    if (l.q === null) return { p: p, c: c, q: null };
    var q = num_(l.q, c), un = txt_(l.u, 20);
    if (!(q > 0) || !un) fail_('bad_qty', c);
    return { p: p, c: c, q: q, u: un, n: l.n ? num_(l.n, c) : 0 };
  }));
  return all_(u);
}
function setPlaces_(u, ls) {
  var ss = SpreadsheetApp.getActive(), d = Utilities.formatDate(new Date(), TZ, 'dd/MM/yyyy'), tm = Utilities.formatDate(new Date(), TZ, 'HH:mm');
  if (!ss.getSheetByName(TAB.plc)) { ss.insertSheet(TAB.plc); append_(TAB.plc, [['المكان', 'كود الصنف', 'الصنف', 'العدد', 'الوحدة', 'كم في الواحد', 'التاريخ', 'الوقت', 'جردها']]); }
  var raw = rows_(TAB.items, ITEM_COLS), at = {}, old = placeRows_(), rows = old.slice(), hit = {}, moves = moves_(), items = items_(), log = [];
  raw.forEach(function (x, i) { if (x[0]) at[String(x[0])] = i; });
  ls.forEach(function (l) {
    hit[l.c] = 1;
    var i = -1; rows.forEach(function (x, k) { if (x[0] === l.p && x[1] === l.c) i = k; });
    if (l.q === null) { if (i >= 0) rows.splice(i, 1); return; }
    var row = [l.p, l.c, String(raw[at[l.c]][1]), l.q, l.u, l.n || (i >= 0 ? rows[i][5] : 0), d, tm, NAMES[u]];   // كم في الواحد ما يضيع لو ما انكتب
    if (i >= 0) rows[i] = row; else rows.push(row);
    rows.forEach(function (x) { if (x[1] === l.c) x[4] = l.u; });          // وحدة الصنف وحدة في كل أماكنه
  });
  for (var c in hit) {
    var mine = rows.filter(function (x) { return x[1] === c; }), x = raw[at[c]], has = x[6] !== '', now = Math.round(balance_(c, items, moves) * 100) / 100;
    var sum = 0; mine.forEach(function (m) { sum += m[3]; }); sum = Math.round(sum * 100) / 100;
    var shelf = mine.filter(function (m) { return m[0].charAt(0) !== 'P'; }).sort(function (a, b) { return b[3] - a[3]; })[0];
    x[6] = Math.round((sum - (now - (has ? Number(x[6]) : 0))) * 100) / 100;
    if (mine.length) { x[4] = shelf ? shelf[0] : '—'; x[5] = mine[0][4]; }
    log.push([d, tm, c, safe_(String(x[1])), has ? now : 'غير محسوب', sum, NAMES[u]]);
  }
  var s = ss.getSheetByName(TAB.plc), need = rows.length + 1 - s.getMaxRows();
  if (need > 0) s.insertRowsAfter(s.getMaxRows(), need + 50);
  var blank = ['', '', '', '', '', '', '', '', ''], out = rows.map(function (x) { return x.map(function (v) { return typeof v === 'string' ? safe_(v) : v; }); });
  while (out.length < old.length) out.push(blank);
  if (out.length) s.getRange(2, 1, out.length, 9).setValues(out);
  if (!ss.getSheetByName(TAB.adj)) { ss.insertSheet(TAB.adj); append_(TAB.adj, [['التاريخ', 'الوقت', 'كود الصنف', 'الصنف', 'من', 'إلى', 'عدّلها']]); }
  append_(TAB.adj, log); column_(5, raw); column_(6, raw); column_(7, raw);
}

/* ===== الفواتير ===== */
function invoice_(u, r) {
  can_(u, r.t);
  var rid = String(r.rid || ''), party = txt_(r.party, 80), ref = txt_(r.ref, 60), note = txt_(r.note, 200), items = items_(), moves = moves_();
  if (!/^[\w-]{8,60}$/.test(rid)) fail_('bad_request');
  var dup = moves.filter(function (m) { return m.rid === rid; })[0];
  if (dup) { var d = all_(u); d.id = dup.id; d.dup = true; return d; }
  if (!party) fail_('need_party');
  var ser = series_(), all = {}; counts_().forEach(function (x) { all[x.c] = x; });
  var seen = {}, lines = (r.lines || []).map(function (l) {
    var it = items.filter(function (i) { return i.c === l.c; })[0], q = Math.round(Number(l.q) * 100) / 100;
    if (!it || seen[l.c]) fail_('bad_item', l.c);
    seen[l.c] = 1;
    if (!(q > 0 && q < 1e7)) fail_('bad_qty', l.c);
    if (r.t === 'out' && q > balance_(l.c, items, moves) + 1e-9) fail_('over', l.c);
    return { it: it, q: q, s: packs_(r.t, l, q, items, moves, ser, all) };
  });
  if (!lines.length || lines.length > 200) fail_('empty');
  var max = 0; moves.forEach(function (m) { if (m.t === r.t) max = Math.max(max, parseInt(m.id.split('-')[1], 10) || 0); });
  var last = Number(props_().getProperty('last_' + r.t) || 0);          // لو انمسح سطر من الشيت ما يرجع نفس الرقم
  max = Math.max(max, last) + 1; props_().setProperty('last_' + r.t, String(max));
  var id = (r.t === 'in' ? 'IN-' : 'OUT-') + ('000' + max).slice(-Math.max(4, String(max).length));
  var date = Utilities.formatDate(new Date(), TZ, 'dd/MM/yyyy'), tm = Utilities.formatDate(new Date(), TZ, 'HH:mm');
  var rows = lines.map(function (l) {
    return [id, r.t === 'in' ? 'استلام' : 'صرف', date, tm, l.it.c, safe_(l.it.ar), l.it.sh, l.q, safe_(party), safe_(ref), safe_(note), NAMES[u], '', '', '', '', rid];
  });
  append_(TAB.moves, rows);
  var pk = []; lines.forEach(function (l) { pk = pk.concat(l.s); });
  if (pk.length && r.t === 'in') addPacks_(pk.map(function (x) { return [x.c, safe_(x.ar), x.sh, date, tm, NAMES[u], id, '']; }));
  if (pk.length && r.t === 'out') { var out = {}; pk.forEach(function (x) { out[x.c] = 1; }); packCol_(function (x) { if (out[String(x[0])]) x[7] = id; }); }
  var o = all_(u); o.id = id; return o;
}
function packCol_(f) {
  var raw = rows_(TAB.cnt, 8); if (!raw.length) return; raw.forEach(f);
  SpreadsheetApp.getActive().getSheetByName(TAB.cnt).getRange(2, 7, raw.length, 2).setValues(raw.map(function (x) { return [x[6], x[7]]; }));
}
function cancel_(u, r) {
  var why = txt_(r.why, 120), moves = moves_(), ls = moves.filter(function (m) { return m.id === r.id; });
  if (!ls.length) fail_('not_found');
  can_(u, ls[0].t);
  if (!why) fail_('need_reason');
  if (ls[0].x) return all_(u);
  if (ls[0].t === 'in') { var items = items_(); ls.forEach(function (m) { if (balance_(m.code, items, moves) - m.qty < -1e-9) fail_('used', m.code); }); }
  if (ls[0].t === 'in') counts_().forEach(function (x) { if (x.i === r.id && x.o) fail_('pack_out', x.c); });
  var s = SpreadsheetApp.getActive().getSheetByName(TAB.moves), raw = rows_(TAB.moves, 1);
  var v = [Utilities.formatDate(new Date(), TZ, 'dd/MM/yyyy'), Utilities.formatDate(new Date(), TZ, 'HH:mm'), safe_(why), NAMES[u]];
  raw.forEach(function (x, i) { if (String(x[0]) === r.id) s.getRange(i + 2, 13, 1, 4).setValues([v]); });
  if (ls[0].t === 'out') packCol_(function (x) { if (String(x[7]) === r.id) x[7] = ''; });   // الأكياس ترجع للمستودع
  else {
    var pr = rows_(TAB.cnt, 8), keep = pr.filter(function (x) { return String(x[6]) !== r.id; });
    if (keep.length < pr.length) {
      while (keep.length < pr.length) keep.push(['', '', '', '', '', '', '', '']);
      SpreadsheetApp.getActive().getSheetByName(TAB.cnt).getRange(2, 1, keep.length, 8).setValues(keep);
    }
  }
  return all_(u);
}

/* ===== الأصناف والأسعار ===== */
function item_(u, r) {
  can_(u, 'in');
  var ar = txt_(r.ar, 90), en = txt_(r.en, 90), items = items_(), k = String(r.k || ''), sh = String(r.sh || '—'), un = txt_(r.u, 20);
  if (!ar || !en || !un) fail_('need_name');
  var same = items.filter(function (i) { return i.k === k; })[0];
  if (!same || !/^([A-Z][1-3]|—)$/.test(sh)) fail_('bad_request');
  if (items.some(function (i) { return i.ar === ar; })) fail_('exists');
  var pf = same.c.split('-')[0], max = 0;
  items.forEach(function (i) { var a = i.c.split('-'); if (a[0] === pf) max = Math.max(max, parseInt(a[1], 10) || 0); });
  var c = pf + '-' + ('00' + (max + 1)).slice(-3);
  append_(TAB.items, [[c, safe_(ar), safe_(en), k, sh, safe_(un), 0, '']]);
  var o = all_(u); o.code = c; return o;
}
function price_(u, r) {
  can_(u, 'in');
  var v = Math.round(Number(r.p) * 100) / 100, raw = rows_(TAB.items, 1), at = -1;
  if (!(v >= 0 && v < 1e7)) fail_('bad_qty');
  raw.forEach(function (x, i) { if (String(x[0]) === r.c) at = i; });
  if (at < 0) fail_('bad_item');
  SpreadsheetApp.getActive().getSheetByName(TAB.items).getRange(at + 2, 8).setValue(v);
  return all_(u);
}

/* رفع Excel: كل الأسطر تنحفظ مع بعض أو ما ينحفظ شيء */
function bulk_(u, r, fn) {
  can_(u, 'in');
  var raw = rows_(TAB.items, ITEM_COLS), at = {}, seen = {}, ls = r.lines || [];
  raw.forEach(function (x, i) { if (x[0]) at[String(x[0])] = i; });
  if (!ls.length || ls.length > 2000) fail_('empty');
  ls.forEach(function (l) { if (at[l.c] === undefined || seen[l.c]) fail_('bad_item', l.c); seen[l.c] = 1; fn(raw[at[l.c]], l); });
  return raw;
}
function num_(v, c) { var n = typeof v === 'number' ? Math.round(v * 100) / 100 : NaN; if (!(n >= 0 && n < 1e7)) fail_('bad_qty', c); return n; }
function column_(n, raw) { SpreadsheetApp.getActive().getSheetByName(TAB.items).getRange(2, n, raw.length, 1).setValues(raw.map(function (x) { return [x[n - 1]]; })); }
function prices_(u, r) {
  var raw = bulk_(u, r, function (x, l) { x[7] = num_(l.p, l.c); });
  column_(8, raw); return all_(u);
}
/* الرصيد الجديد من الجرد. لو الصنف تحرك من وقت المراجعة نوقف وما نحفظ شيء */
function stock_(u, r) {
  var moves = moves_(), items = items_(), d = Utilities.formatDate(new Date(), TZ, 'dd/MM/yyyy'), tm = Utilities.formatDate(new Date(), TZ, 'HH:mm'), log = [];
  var raw = bulk_(u, r, function (x, l) {
    var to = num_(l.t, l.c), has = x[6] !== '', now = Math.round(balance_(l.c, items, moves) * 100) / 100;
    if ((has ? now : null) !== (l.f === undefined ? null : l.f)) fail_('moved', l.c);
    x[6] = Math.round((to - (now - (has ? Number(x[6]) : 0))) * 100) / 100;
    log.push([d, tm, l.c, safe_(String(x[1])), has ? now : 'غير محسوب', to, NAMES[u]]);
  });
  var ss = SpreadsheetApp.getActive();
  if (!ss.getSheetByName(TAB.adj)) { ss.insertSheet(TAB.adj); append_(TAB.adj, [['التاريخ', 'الوقت', 'كود الصنف', 'الصنف', 'من', 'إلى', 'عدّلها']]); }
  append_(TAB.adj, log); column_(7, raw); return all_(u);
}

/* ===== الصور والتواقيع: محفوظة في الشيت، وتطلع عند كل المستخدمين وكل الأجهزة ===== */
var CELL = 45000, PARTS = 6;
function fileRows_() { return rows_(TAB.fil, 2); }              // الاسم، رقم النسخة، وبعدها الصورة مقسّمة على خلايا
function files_() { var o = {}; fileRows_().forEach(function (x) { if (x[0] && x[1]) o[String(x[0])] = String(x[1]); }); return o; }
function file_(r) {
  var at = -1; fileRows_().forEach(function (x, i) { if (String(x[0]) === String(r.k) && x[1]) at = i; });
  if (at < 0) fail_('not_found');
  var v = SpreadsheetApp.getActive().getSheetByName(TAB.fil).getRange(at + 2, 1, 1, 2 + PARTS).getValues()[0];
  return { ok: true, k: String(v[0]), v: String(v[1]), d: v.slice(2).join('') };
}
function putFile_(k, d) {
  if (d && (!/^data:image\/(png|jpeg);base64,[A-Za-z0-9+\/=]+$/.test(d) || d.length > CELL * PARTS)) fail_('bad_image');
  var ss = SpreadsheetApp.getActive(), at = -1, row = [k, d ? 'v' + Date.now() : 'x'];
  for (var i = 0; i < PARTS; i++) row.push(d.slice(i * CELL, (i + 1) * CELL));
  if (!ss.getSheetByName(TAB.fil)) { ss.insertSheet(TAB.fil); append_(TAB.fil, [['الاسم', 'النسخة', '1', '2', '3', '4', '5', '6']]); ss.getSheetByName(TAB.fil).hideSheet(); }
  fileRows_().forEach(function (x, j) { if (String(x[0]) === k) at = j; });
  if (at < 0) append_(TAB.fil, [row]); else ss.getSheetByName(TAB.fil).getRange(at + 2, 1, 1, row.length).setValues([row]);
}
function photo_(u, r) {
  can_(u, 'in');
  if (!items_().some(function (i) { return i.c === r.c; })) fail_('bad_item');
  putFile_('ph_' + r.c, String(r.d || '')); return all_(u);
}
function aprs_() {   // الشهر، الموقّع، بصمة التقرير، التاريخ، الوقت
  return rows_(TAB.apr, 5).filter(function (x) { return x[0]; }).map(function (x) {
    var y = x[0] instanceof Date ? Utilities.formatDate(x[0], TZ, 'yyyy-MM') : String(x[0]).replace(/^شهر /, '');
    return { ym: y, by: key_(x[1]), key: String(x[2]), date: iso_(x[3]), tm: x[4] instanceof Date ? Utilities.formatDate(x[4], TZ, 'HH:mm') : String(x[4]) };
  });
}
function repKey_(ym) {
  var mon = ym.slice(0, 7), ty = ym.slice(8) || 'out', s = (ty === 'cnt'
    ? placeRows_().filter(function (x) { return iso_(x[6]).slice(0, 7) === mon; }).map(function (x) { return JSON.stringify([x[0], x[1], x[3], x[4], x[5]]); })
    : moves_().filter(function (m) { return !m.x && m.t === ty && m.date.slice(0, 7) === mon; }).map(function (m) { return JSON.stringify([m.id, m.code, m.qty, m.party, m.date]); }))
    .sort().join('\n');
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s, Utilities.Charset.UTF_8).map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join('');
}
/* كل واحد يوقّع باسمه هو وبرمزه هو. التوقيع يخص محتوى التقرير وقت التوقيع */
function sign_(u, r) {
  gate_();
  if (['nawas', 'radwan'].indexOf(u) < 0) fail_('not_allowed');
  if (props_().getProperty('pin_' + u) !== pinHash_(String(r.pin || ''))) miss_();
  props_().deleteProperty('fails');
  var ym = String(r.ym); if (!/^\d{4}-\d{2}(-in|-cnt)?$/.test(ym)) fail_('bad_request');
  if (!r.off) {
    if (r.key !== repKey_(ym)) fail_('changed');
    if (r.img) putFile_('sig_' + u, String(r.img));
    else if (!files_()['sig_' + u]) fail_('need_sig');
  }
  var ss = SpreadsheetApp.getActive(), at = -1, now = new Date();
  if (!ss.getSheetByName(TAB.apr)) { ss.insertSheet(TAB.apr); append_(TAB.apr, [['الشهر', 'الموقّع', 'بصمة التقرير', 'التاريخ', 'الوقت']]); }
  aprs_().forEach(function (x, i) { if (x.ym === ym && x.by === u) at = i; });
  if (r.off) { if (at >= 0) ss.getSheetByName(TAB.apr).deleteRow(at + 2); return all_(u); }
  var row = ['شهر ' + ym, NAMES[u], r.key, Utilities.formatDate(now, TZ, 'dd/MM/yyyy'), Utilities.formatDate(now, TZ, 'HH:mm')];
  if (at < 0) append_(TAB.apr, [row]); else ss.getSheetByName(TAB.apr).getRange(at + 2, 1, 1, 5).setValues([row]);
  return all_(u);
}

/* ===== قائمة الشيت: تعيين الرموز ===== */
function onOpen() {
  SpreadsheetApp.getUi().createMenu('مستودع متين')
    .addItem('تعيين رمز نواس', 'pinNawas').addItem('تعيين رمز عمار', 'pinAmmar').addItem('تعيين رمز رضوان', 'pinRadwan')
    .addSeparator().addItem('إخراج كل الأجهزة', 'logoutAll').addToUi();
}
function pinNawas() { askPin_('nawas'); }
function pinAmmar() { askPin_('ammar'); }
function pinRadwan() { askPin_('radwan'); }
function askPin_(u) {
  var ui = SpreadsheetApp.getUi(), a = ui.prompt('رمز ' + NAMES[u], 'اكتب رمز جديد من 6 أرقام:', ui.ButtonSet.OK_CANCEL);
  if (a.getSelectedButton() !== ui.Button.OK) return;
  ui.alert(setPin_(u, a.getResponseText().trim()));
}
function pinErr_(u, pin) {
  if (!/^\d{6}$/.test(pin)) return 'لازم 6 أرقام بالضبط.';
  if (/^(\d)\1{5}$/.test(pin) || '01234567890'.indexOf(pin) >= 0 || '09876543210'.indexOf(pin) >= 0) return 'الرمز سهل، اختر غيره.';
  for (var k in USERS) if (k !== u && props_().getProperty('pin_' + k) === pinHash_(pin)) return 'الرمز ما ينفع، اختر غيره.';
  return '';
}
function setPin_(u, pin) {
  var m = pinErr_(u, pin); if (m) return m;
  props_().setProperty('pin_' + u, pinHash_(pin)); dropTokens_(u);
  return 'تم حفظ رمز ' + NAMES[u] + '.';
}
function logoutAll() { dropTokens_(null); SpreadsheetApp.getUi().alert('تم إخراج كل الأجهزة.'); }
function dropTokens_(u) {
  var p = props_(), all = p.getProperties();
  for (var k in all) if (k.indexOf('t_') === 0 && (!u || JSON.parse(all[k]).u === u)) p.deleteProperty(k);
}

/* ===== أدوات ===== */
function props_() { return PropertiesService.getScriptProperties(); }
function pinHash_(pin) {
  var p = props_(), s = p.getProperty('pepper');
  if (!s) { s = Utilities.getUuid() + Utilities.getUuid(); p.setProperty('pepper', s); }
  return Utilities.base64Encode(Utilities.computeHmacSha256Signature(pin, s));
}
function sha_(s) { return Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s)); }
function txt_(v, n) { return String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n); }
function safe_(s) { return /^[=+\-@']/.test(s) ? "'" + s : s; }           // نص يبدأ بـ = ما يتحول معادلة
function key_(n) { for (var k in NAMES) if (NAMES[k] === n) return k; return ''; }
function iso_(v) {
  if (v instanceof Date) return Utilities.formatDate(v, TZ, 'yyyy-MM-dd');
  var a = String(v).split('/'); return a.length === 3 ? a[2] + '-' + a[1] + '-' + a[0] : String(v);
}
function append_(tab, rows) {
  var s = SpreadsheetApp.getActive().getSheetByName(tab), at = s.getLastRow() + 1, need = at + rows.length - 1 - s.getMaxRows();
  if (need > 0) s.insertRowsAfter(s.getMaxRows(), need + 50);
  s.getRange(at, 1, rows.length, rows[0].length).setValues(rows);
}
function fail_(code, info) { throw { code: code, info: info }; }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
