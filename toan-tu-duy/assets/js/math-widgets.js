/* flow-core.js — Bộ máy không phụ thuộc giao diện: mã giả tiếng Việt, lưu đồ, biểu thức logic/tập hợp.
   Dùng chung cho trang sách và cho phép thử lúc dựng sách. */
var Loi = (function () {
  'use strict';
  /* ---------- mã giả → JavaScript ---------- */
  var MAP = { 'VÀ': '&&', 'HOẶC': '||', 'KHÔNG': '!', 'MOD': '%', '×': '*', '÷': '/', '≤': '<=', '≥': '>=', '≠': '!==', '<>': '!==', '!=': '!==', '=': '===', 'ĐỘ_DÀI': '__len', 'ĐÚNG': 'true', 'SAI': 'false', '−': '-', '·': '*' };
  function toks(s) { return s.match(/"[^"]*"|[\p{L}_][\p{L}\p{N}_]*|\d+(?:\.\d+)?|<=|>=|<>|!=|<-|\s+|[^\s]/gu) || []; }
  function expr(s) {
    var t = toks(s).map(function (x) { return MAP[x] || x; }).join('');
    t = t.replace(/([\p{L}_][\p{L}\p{N}_]*(?:\[[^\]]*\])?|\d+|\([^()]*\))\s*DIV\s*([\p{L}_][\p{L}\p{N}_]*(?:\[[^\]]*\])?|\d+|\([^()]*\))/gu, 'Math.floor($1/$2)');
    if (!t.trim()) throw new Error('thiếu biểu thức');
    return t;
  }
  function gan(s) { var m = /^\s*([\p{L}_][\p{L}\p{N}_]*(?:\[.*?\])?)\s*(?:←|<-)\s*(.+)$/su.exec(s); return m ? [m[1], expr(m[2])] : null; }
  function doc(s) {                      // chữ người dùng nhập → giá trị
    s = String(s).trim(); if (s.indexOf(',') >= 0) return s.split(',').map(doc);
    return s !== '' && !isNaN(s) ? Number(s) : s;
  }
  function hien(v) { return v === undefined ? '' : v === true ? 'ĐÚNG' : v === false ? 'SAI' : Array.isArray(v) ? '[' + v.map(hien).join(', ') + ']' : typeof v === 'number' ? String(+v.toPrecision(12)).replace('.', ',') : String(v); }
  function dich(src) {
    var js = [], st = [], names = {};
    function dong(n, w, t) { var o = st.pop(); if (o !== t) throw new Error('Dòng ' + n + ': “' + w + '” không khớp với khối đang mở'); }
    src.split('\n').forEach(function (raw, i) {
      var n = i + 1, s = raw.replace(/\/\/.*$/, '').trim(), m, L = '__l=' + n + ';__d();'; if (!s) return;
      try {
        if ((m = /^NHẬP\s+(.+)$/u.exec(s))) m[1].split(',').forEach(function (v) { v = v.trim(); if (!/^[\p{L}_][\p{L}\p{N}_]*$/u.test(v)) throw new Error('tên biến “' + v + '” không hợp lệ'); names[v] = 1; js.push(L + v + '=__in("' + v + '");'); });
        else if ((m = /^XUẤT\s+(.+)$/u.exec(s))) js.push(L + '__out([' + toks(m[1]).reduce(function (a, x) { if (x === ',' && a.d === 0) a.p.push(''); else { if (/[([]/.test(x) && x.length === 1) a.d++; if (/[)\]]/.test(x) && x.length === 1) a.d--; a.p[a.p.length - 1] += x; } return a; }, { d: 0, p: [''] }).p.map(expr).join(',') + ']);');
        else if ((m = /^NẾU\s+(.+?)\s+THÌ$/u.exec(s))) { js.push(L + 'if(' + expr(m[1]) + '){'); st.push('nếu'); }
        else if ((m = /^KHÁC NẾU\s+(.+?)\s+THÌ$/u.exec(s))) { if (st[st.length - 1] !== 'nếu') throw new Error('KHÁC NẾU không nằm trong NẾU'); js.push('}else if(' + expr(m[1]) + '){'); }
        else if (/^KHÁC$/u.test(s)) { if (st[st.length - 1] !== 'nếu') throw new Error('KHÁC không nằm trong NẾU'); js.push('}else{'); }
        else if (/^HẾT NẾU$/u.test(s)) { dong(n, s, 'nếu'); js.push('}'); }
        else if ((m = /^TRONG KHI\s+(.+?)\s+LÀM$/u.exec(s))) { js.push(L + 'while(' + expr(m[1]) + '){'); st.push('trong khi'); }
        else if (/^HẾT TRONG KHI$/u.test(s)) { dong(n, s, 'trong khi'); js.push(L + '}'); }
        else if ((m = /^VỚI\s+([\p{L}_][\p{L}\p{N}_]*)\s+TỪ\s+(.+?)\s+ĐẾN\s+(.+?)\s+LÀM$/u.exec(s))) { names[m[1]] = 1; js.push(L + 'for(' + m[1] + '=' + expr(m[2]) + ';' + m[1] + '<=' + expr(m[3]) + ';' + m[1] + '++){'); st.push('với'); }
        else if (/^HẾT VỚI$/u.test(s)) { dong(n, s, 'với'); js.push(L + '}'); }
        else if (/^LẶP$/u.test(s)) { js.push(L + 'do{'); st.push('lặp'); }
        else if ((m = /^ĐẾN KHI\s+(.+)$/u.exec(s))) { dong(n, 'ĐẾN KHI', 'lặp'); js.push(L + '}while(!(' + expr(m[1]) + '));'); }
        else if ((m = gan(s))) { names[m[0].replace(/\[.*/, '')] = 1; js.push(L + m[0].replace(/\[(.*)\]/, function (a, b) { return '[' + expr(b) + ']'; }) + '=' + m[1] + ';'); }
        else throw new Error('không hiểu lệnh “' + s.slice(0, 40) + '”' + (/^[^←]*=/.test(s) ? '. Gán giá trị thì viết ← hoặc <-' : ''));
      } catch (e) { throw new Error(/^Dòng/.test(e.message) ? e.message : 'Dòng ' + n + ': ' + e.message); }
    });
    if (st.length) throw new Error('Chưa đóng khối “' + st.pop().toUpperCase() + '” ở cuối bài');
    return (Object.keys(names).length ? 'var ' + Object.keys(names).join(',') + ';' : '') + js.join('\n');
  }
  function chay(src, nhap) {
    var out = [], ds = String(nhap == null ? '' : nhap).split(/[\n;]/).filter(function (x) { return x.trim() !== ''; }), dem = 0, ctx = { l: 0 };
    try {
      var js = dich(src);
      new Function('__in', '__out', '__len', '__d', '__c', js.replace(/__l=(\d+);/g, '__c.l=$1;'))(function (v) { if (!ds.length) throw new Error('thiếu dữ liệu cho ' + v); return doc(ds.shift()); }, function (a) { a.forEach(function (x) { if (x === undefined || (typeof x === 'number' && isNaN(x))) throw new Error('xuất một giá trị chưa có hoặc không phải số'); }); out.push(a.map(hien).join(' ')); if (out.length > 500) throw new Error('in quá nhiều dòng'); }, function (a) { return a.length; }, function () { if (++dem > 100000) throw new Error('lặp quá lâu, có thể là vòng lặp vô hạn'); }, ctx);
      return { out: out.join('\n'), err: '' };
    } catch (e) {
      var m = e.message, k = /^(.*) is not defined$/.exec(m); if (k) m = 'chưa có biến “' + k[1] + '”'; else if (e instanceof SyntaxError) m = 'biểu thức viết sai, xem lại dấu và ngoặc';
      return { out: out.join('\n'), err: /^(Dòng|Chưa đóng)/.test(m) ? m : (ctx.l ? 'Dòng ' + ctx.l + ': ' : '') + m };
    }
  }

  /* ---------- lưu đồ ---------- */
  function luuDo(sp, nhap) {
    var V = {}, st = { cur: null, V: V, out: [], n: 0, done: false, err: '' }, first; sp.vars.forEach(function (v) { V[v] = undefined; });
    Object.keys(sp.nodes).forEach(function (k) { if (sp.nodes[k][0] === 'bd') first = k; });
    function ev(e) { return new Function('S', 'E', 'with(S){return (' + e + ')}')(Object.assign(Object.create(null), { __len: function (a) { return a.length; }, Math: Math }, V), 0); }
    function next(k, nh) { var r = sp.edges.filter(function (e) { return e.a === k && (nh == null || e.nhan === nh); })[0]; if (!r) throw new Error('đứt mũi tên tại ' + k); return r; }
    st.step = function () {
      if (st.done) return null; var k = st.cur, r = { edge: null, set: {}, note: '' };
      try {
        if (k === null) { st.cur = first; return r; }
        var nd = sp.nodes[k], t = nd[3].split('|').join(' '), nh = null;
        if (nd[0] === 'vao') t.replace(/^Nhập\s+/, '').split(',').forEach(function (v) { v = v.trim(); V[v] = r.set[v] = doc(nhap[v]); });
        else if (nd[0] === 'ra') { var o = nd[4] || t.replace(/^Xuất\s+/, ''); var x = ev(expr(o)); st.out.push(hien(x)); r.note = 'xuất ' + hien(x); }
        else if (nd[0] === 'xl') nd[3].split('|').forEach(function (c) { var g = gan(c); if (!g) throw new Error('không hiểu ' + c); var y = ev(g[1]); V[g[0]] = r.set[g[0]] = y; });
        else if (nd[0] === 're') { var q = ev(expr(t.replace(/\?\s*$/, ''))); nh = q ? 'Đúng' : 'Sai'; r.note = nh; }
        else if (nd[0] === 'kt') { st.done = true; return r; }
        r.edge = next(k, nh); st.cur = r.edge.b; if (sp.nodes[st.cur][0] === 'kt') st.done = true;
        if (++st.n > 3000) throw new Error('lặp quá lâu');
      } catch (e) { st.err = e.message; st.done = true; }
      return r;
    };
    st.all = function () { while (!st.done) st.step(); return st; };
    return st;
  }

  /* ---------- biểu thức logic / tập hợp ---------- */
  var OP = { '∧': 'A', '&': 'A', '∩': 'A', '∨': 'O', '|': 'O', '∪': 'O', '⊕': 'X', '^': 'X', '△': 'X', '\\': 'D', '→': 'I', '↔': 'E' }, BAC = { E: 1, I: 2, O: 3, X: 3, D: 3, A: 4 };
  function parse(s) {
    var t = s.replace(/<->|<=>/g, '↔').replace(/->|=>/g, '→').replace(/&&/g, '&').replace(/\|\|/g, '|').replace(/[‘’ʼ]/g, '′').replace(/'/g, '′').replace(/\s+/g, ''), i = 0;
    function nguyen() {
      var c = t[i], r; if (c === undefined) throw new Error('biểu thức còn thiếu');
      if (c === '¬' || c === '!') { i++; r = { op: 'N', a: nguyen(), k: '¬' }; return r; }
      if (c === '(') { i++; r = bieu(1); if (t[i] !== ')') throw new Error('thiếu dấu )'); i++; }
      else if (/[A-Za-z01∅]/.test(c)) { i++; r = { v: c }; } else throw new Error('không hiểu “' + c + '”');
      while (t[i] === '′') { i++; r = { op: 'N', a: r, k: '′' }; } return r;
    }
    function bieu(b) { var a = nguyen(), o; while (i < t.length && (o = OP[t[i]]) && BAC[o] >= b) { var k = t[i++]; a = { op: o, a: a, b: bieu(o === 'I' ? 2 : BAC[o] + 1), k: k === '&' ? '∧' : k === '|' ? '∨' : k === '^' ? '⊕' : k }; } return a; }
    var r = bieu(1); if (i < t.length) throw new Error('thừa “' + t.slice(i) + '”'); return r;
  }
  var HANG = { T: true, U: true, '1': true, F: false, '0': false, '∅': false };
  function tinh(n, e) {
    if (n.v) return n.v in HANG ? HANG[n.v] : !!e[n.v]; var a = tinh(n.a, e); if (n.op === 'N') return !a; var b = tinh(n.b, e);
    return n.op === 'A' ? a && b : n.op === 'O' ? a || b : n.op === 'X' ? a !== b : n.op === 'D' ? a && !b : n.op === 'I' ? !a || b : a === b;
  }
  function bien(n, o) { o = o || {}; if (n.v) { if (!(n.v in HANG)) o[n.v] = 1; } else { bien(n.a, o); if (n.b) bien(n.b, o); } return Object.keys(o).sort(); }
  function chu(n) { if (n.v) return n.v; function g(x) { return x.v || x.op === 'N' ? chu(x) : '(' + chu(x) + ')'; } return n.op === 'N' ? (n.k === '′' ? (n.a.v || (n.a.op === 'N' && n.a.k === '′') ? chu(n.a) : '(' + chu(n.a) + ')') + '′' : '¬' + g(n.a)) : g(n.a) + ' ' + n.k + ' ' + g(n.b); }
  function con(n, r) { r = r || []; if (n.v) return r; con(n.a, r); if (n.b) con(n.b, r); var s = chu(n); if (!r.some(function (x) { return chu(x) === s; })) r.push(n); return r; }
  function dongs(vs) { var r = []; for (var i = (1 << vs.length) - 1; i >= 0; i--) { var e = {}; vs.forEach(function (v, j) { e[v] = !!(i >> (vs.length - 1 - j) & 1); }); r.push(e); } return r; }
  function bang(ds) { var P = ds.map(parse), o = {}; P.forEach(function (p) { bien(p, o); }); var vs = Object.keys(o).sort(); return { vs: vs, rows: dongs(vs).map(function (e) { return vs.map(function (v) { return e[v]; }).concat(P.map(function (p) { return tinh(p, e); })); }) }; }
  function bang2(a, b) { return bang([a, b]).rows.every(function (r) { return r[r.length - 1] === r[r.length - 2]; }); }
  return { chay: chay, luuDo: luuDo, hien: hien, doc: doc, parse: parse, tinh: tinh, bien: bien, chu: chu, con: con, dongs: dongs, bang: bang, bangNhau: bang2 };
})();

/* math-widgets.js — Minh họa động của sách Toán tư duy (nối sau flow-core.js). */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  function h(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function sv(p, tag, at, text) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); if (text != null) e.textContent = text; p.appendChild(e); return e; }
  function lab(ui) { return ui.stage.appendChild(h('div', 'lab')); }
  function opts(el) { return JSON.parse(el.dataset.opts || '{}'); }
  function vn(x, d) { return (+x.toFixed(d == null ? 2 : d)).toString().replace('.', ','); }
  function field(box, label, tag, value, on) { var l = h('label', 'lab-lab'), e = h(tag); l.style.display = 'block'; l.textContent = label; if (tag === 'input') e.type = 'text'; e.value = value; e.spellcheck = false; e.setAttribute('aria-label', label); box.appendChild(l); box.appendChild(e); e.addEventListener('input', on); return e; }
  function table(box, head, rows, cls) { var w = box.appendChild(h('div', 'bk')), t = w.appendChild(h('table', cls || '')), r = t.appendChild(h('tr')); head.forEach(function (x) { r.appendChild(h('th', null, x)); }); rows.forEach(function (x) { r = t.appendChild(h('tr', x.cls || '')); x.forEach(function (c) { var d = r.appendChild(h('td', c && c.c || '')); d.textContent = c && c.t != null ? c.t : c; }); }); return w; }

  /* ================= Lưu đồ ================= */
  GeoWidget.register('luu_do', function (ui, el) {
    var o = opts(el), sp = o.sp, CX = 250, CY = 92, N = {}, L = lab(ui), inp = {}, st, timer = 0, rows;
    var G = { bd: [150, 42], kt: [150, 42], vao: [184, 46], ra: [184, 46], xl: [184, 46], re: [200, 74] }, x0 = 1e9, x1 = -1e9, y1 = 0;
    Object.keys(sp.nodes).forEach(function (k) { var n = sp.nodes[k], g = G[n[0]], li = n[3].split('|'); N[k] = { x: n[1] * CX, y: n[2] * CY, w: g[0], h: g[1] + (li.length > 1 && n[0] !== 're' ? (li.length - 1) * 18 : 0), li: li, k: n[0] }; x0 = Math.min(x0, N[k].x - g[0] / 2); x1 = Math.max(x1, N[k].x + g[0] / 2); y1 = Math.max(y1, N[k].y + N[k].h / 2); });
    sp.edges.forEach(function (e) { var m = /^([LR])>\1/.exec(e.di); if (m) { if (m[1] === 'L') x0 = Math.min(x0, Math.min(N[e.a].x - N[e.a].w / 2, N[e.b].x - N[e.b].w / 2) - 30); else x1 = Math.max(x1, Math.max(N[e.a].x + N[e.a].w / 2, N[e.b].x + N[e.b].w / 2) + 30); } });
    x0 -= 12; x1 += 12; var W = x1 - x0, H = y1 + 42, s = sv(L.appendChild(h('div', 'ld-w')), 'svg', { viewBox: [x0, -30, W, H].join(' '), 'class': 'ld', style: 'max-width:' + W + 'px;min-width:' + Math.min(W, 440) + 'px' }), id = 'mt' + Math.random().toString(36).slice(2, 8), df = sv(s, 'defs', {});
    ['', 'x'].forEach(function (z) { sv(sv(df, 'marker', { id: id + z, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }), 'path', { d: 'M0 0L10 5L0 10z', 'class': z ? 'ld-dx' : 'ld-d' }); });
    function side(n, c) { return c === 'T' ? [n.x, n.y - n.h / 2] : c === 'B' ? [n.x, n.y + n.h / 2] : c === 'L' ? [n.x - n.w / 2 + (n.k === 'vao' || n.k === 'ra' ? 7 : 0), n.y] : [n.x + n.w / 2 - (n.k === 'vao' || n.k === 'ra' ? 7 : 0), n.y]; }
    var EE = sp.edges.map(function (e) {
      var a = N[e.a], b = N[e.b], di = e.di || (a.x === b.x ? 'B>T' : a.y === b.y ? (a.x < b.x ? 'R>L' : 'L>R') : a.k === 're' ? (a.x < b.x ? 'R>T' : 'L>T') : 'B>T'), f = di[0], t = di[2], p = side(a, f), q = side(b, t), d;
      if (f === t && (f === 'L' || f === 'R')) { var xx = f === 'L' ? Math.min(p[0], q[0]) - 30 : Math.max(p[0], q[0]) + 30; d = [p, [xx, p[1]], [xx, q[1]], q]; }
      else if ((f === 'B' || f === 'T') && (t === 'T' || t === 'B')) { var ym = (p[1] + q[1]) / 2; if (t === 'T' && q[1] < p[1]) ym = p[1] + 18; d = p[0] === q[0] ? [p, q] : [p, [p[0], ym], [q[0], ym], q]; }
      else if (f === 'B') d = [p, [p[0], q[1]], q]; else if (t === 'T' || t === 'B') d = [p, [q[0], p[1]], q];
      else { var xm = (p[0] + q[0]) / 2; d = p[1] === q[1] ? [p, q] : [p, [xm, p[1]], [xm, q[1]], q]; }
      var g = sv(s, 'path', { d: 'M' + d.map(function (z) { return z.join(' '); }).join('L'), 'class': 'ld-e', 'marker-end': 'url(#' + id + ')' });
      if (e.nhan) { var v = f === 'B' || f === 'T'; sv(s, 'text', { x: v ? p[0] + 8 : p[0] + (f === 'L' ? -6 : 6), y: v ? p[1] + 17 : p[1] - 7, 'text-anchor': !v && f === 'L' ? 'end' : 'start', 'class': 'ld-nh ' + (e.nhan === 'Đúng' ? 'd' : 's') }, e.nhan); }
      return { e: e, g: g };
    });
    Object.keys(N).forEach(function (k) {
      var n = N[k], g = n.g = sv(s, 'g', { 'class': 'ld-n ' + n.k }), w = n.w / 2, u = n.h / 2;
      if (n.k === 'bd' || n.k === 'kt') sv(g, 'rect', { x: n.x - w, y: n.y - u, width: n.w, height: n.h, rx: u }); else if (n.k === 'xl') sv(g, 'rect', { x: n.x - w, y: n.y - u, width: n.w, height: n.h, rx: 4 });
      else sv(g, 'polygon', { points: (n.k === 're' ? [[0, -u], [w, 0], [0, u], [-w, 0]] : [[-w + 14, -u], [w, -u], [w - 14, u], [-w, u]]).map(function (z) { return (n.x + z[0]) + ',' + (n.y + z[1]); }).join(' ') });
      n.li.forEach(function (t, i) { var tx = sv(g, 'text', { x: n.x, y: n.y + 5 + (i - (n.li.length - 1) / 2) * 19, 'text-anchor': 'middle' }, t); if (t.length > 20) { tx.setAttribute('textLength', n.w - 26); tx.setAttribute('lengthAdjust', 'spacingAndGlyphs'); } });
    });
    var names = Object.keys(o.nhap); names.forEach(function (v) { inp[v] = field(ui.side, 'Nhập ' + v, 'input', o.nhap[v], function () { reset(); }); inp[v].className = 'ld-in'; });
    L.appendChild(h('div', 'lab-lab', 'Bảng dò: giá trị của biến sau mỗi bước')); var tb = L.appendChild(h('div', 'ld-tb'));
    var r = ui.row(), nb = ui.button(r, 'Bước tiếp ▸', function () { stop(); step(); }), ab = ui.button(r, 'Tự chạy', function () { if (timer) { stop(); return; } if (st.done) reset(); ab.textContent = 'Dừng'; timer = setInterval(function () { if (st.done) stop(); else step(); }, 700); }); ui.button(r, 'Chạy hết', function () { stop(); if (st.done) reset(); while (!st.done) step(true); ve(); }); ui.button(r, 'Làm lại', reset);
    var rd = ui.readout([['o', 'Đã xuất'], ['t', 'Trạng thái']]);
    function stop() { clearInterval(timer); timer = 0; ab.textContent = 'Tự chạy'; }
    function reset() { stop(); var v = {}; names.forEach(function (k) { v[k] = inp[k].value; }); st = Loi.luuDo(sp, v); rows = []; last = null; st.step(); ve(); }
    var last = null;
    function step(im) { var k = st.cur, a = st.step(); if (!a) return; last = a.edge; if (sp.nodes[k][0] !== 'bd') rows.push([N[k].li.join('; '), a.set, a.note, Object.assign({}, st.V)]); if (!im) ve(); }
    function ve() {
      Object.keys(N).forEach(function (k) { N[k].g.classList.toggle('nay', k === st.cur); }); var wr = s.parentNode; if (st.cur && wr.scrollWidth > wr.clientWidth + 2) wr.scrollLeft = (N[st.cur].x - x0) / W * wr.scrollWidth - wr.clientWidth / 2; EE.forEach(function (x) { var on = x.e === last; x.g.classList.toggle('nay', on); x.g.setAttribute('marker-end', 'url(#' + id + (on ? 'x' : '') + ')'); });
      tb.textContent = ''; var w = table(tb, ['Bước'].concat(sp.vars, ['Ghi chú']), rows.slice(-200).map(function (x) { return [x[0]].concat(sp.vars.map(function (v) { return { t: Loi.hien(x[3][v]), c: v in x[1] ? 'moi' : '' }; }), [x[2]]); }));
      w.scrollTop = 1e6; rd('o', st.out.join(' ') || '–'); rd('t', st.err ? 'lỗi: ' + st.err : st.done ? 'kết thúc sau ' + st.n + ' bước' : 'đang chờ ở khối sáng màu'); nb.disabled = st.done;
    }
    reset();
  });

  /* ================= Mã giả ================= */
  GeoWidget.register('ma_gia', function (ui, el) {
    var o = opts(el); el.querySelector('.widget-body').classList.add('mg'); var L = lab(ui), t = field(L, 'Mã giả', 'textarea', o.ma, function () { v.textContent = ''; size(); }), S = ui.side, v;
    t.className = 'mg-t'; function size() { t.rows = Math.max(5, t.value.split('\n').length + 1); } size();
    t.addEventListener('keydown', function (e) { if (e.key === 'Tab') { e.preventDefault(); document.execCommand('insertText', false, '  '); } if (e.key === 'Enter' && e.ctrlKey) { e.preventDefault(); chay(); } });
    var pk = L.appendChild(h('div', 'mg-p')); ['←', '≤', '≥', '≠', '×'].forEach(function (c) { var b = h('button', null, c); b.type = 'button'; b.title = 'Chèn ' + c; b.addEventListener('click', function () { t.setRangeText(c, t.selectionStart, t.selectionEnd, 'end'); t.focus(); size(); }); pk.appendChild(b); });
    var co = /NHẬP/.test(o.ma) || o.nhap, n = co ? field(S, 'Dữ liệu nhập (cách nhau bằng ;)', 'input', o.nhap, function () { }) : { value: '' }; if (co) n.className = 'ld-in';
    var r = ui.row(); ui.button(r, '▶ Chạy', chay); if (o.cham) ui.button(r, '✔ Chấm bài', cham); ui.button(r, 'Đặt lại', function () { t.value = o.ma; if (co) n.value = o.nhap; size(); out.textContent = ''; v.textContent = ''; });
    S.appendChild(h('div', 'lab-lab', 'Kết quả')); var out = S.appendChild(h('pre', 'mg-o')); v = S.appendChild(h('p', 'tk-v')); v.setAttribute('aria-live', 'polite');
    function chay() { var k = Loi.chay(t.value, n.value); out.textContent = k.out || (k.err ? '' : '(không xuất gì)'); if (k.err) { if (k.out) out.appendChild(document.createTextNode('\n')); out.appendChild(h('span', 'err', k.err)); } }
    function cham() {
      for (var i = 0; i < o.cham.length; i++) { var k = Loi.chay(t.value, o.cham[i][0]); if (k.err || k.out !== o.cham[i][1]) { v.className = 'tk-v bad'; v.textContent = '✘ Chưa đạt: ' + (k.err || 'với dữ liệu “' + o.cham[i][0] + '” cần xuất “' + o.cham[i][1].replace(/\n/g, ' / ') + '”, bài của bạn xuất “' + k.out.replace(/\n/g, ' / ') + '”.'); return; } }
      v.className = 'tk-v ok'; v.textContent = '✔ Đạt! Qua cả ' + o.cham.length + ' bộ dữ liệu.';
    }
    if (!o.cham) chay();
  });

  /* ================= Bit ================= */
  GeoWidget.register('bit', function (ui, el) {
    var o = opts(el), n = o.n || 8, b = [], L = lab(ui), box = L.appendChild(h('div', 'bit')), tg = L.appendChild(h('p', 'bit-t')), am = !!o.am; for (var i = 0; i < n; i++) b.push(0);
    function gt(i) { return Math.pow(2, n - 1 - i) * (am && i === 0 ? -1 : 1); }
    var bs = b.map(function (_, i) { var c = box.appendChild(h('div')); c.appendChild(h('small')); var k = c.appendChild(h('button', null, '0')); k.type = 'button'; k.addEventListener('click', function () { b[i] ^= 1; ve(); }); return c; });
    function dat(v) { var m = Math.pow(2, n); v = ((v % m) + m) % m; for (var i = 0; i < n; i++) b[i] = Math.floor(v / Math.pow(2, n - 1 - i)) % 2; ve(); }
    function so() { return b.reduce(function (s, x, i) { return s + x * gt(i); }, 0); }
    function ve() { var v = so(), on = []; b.forEach(function (x, i) { bs[i].children[0].textContent = String(gt(i)).replace('-', '−'); bs[i].children[1].textContent = x; bs[i].className = x ? 'co' : ''; if (x) on.push(gt(i) < 0 ? '(−' + -gt(i) + ')' : gt(i)); }); tg.textContent = (on.join(' + ') || '0') + ' = ' + String(v).replace('-', '−'); rd('b', b.join('').replace(/(.{4})(?=.)/g, '$1 ')); rd('d', String(v).replace('-', '−')); var u = parseInt(b.join(''), 2); rd('h', u.toString(16).toUpperCase().padStart(Math.ceil(n / 4), '0')); }
    var r = ui.row('Đặt nhanh'); ui.button(r, '+1', function () { dat(so() + 1); }); ui.button(r, '−1', function () { dat(so() - 1); }); ui.button(r, 'Đảo mọi bit', function () { b = b.map(function (x) { return 1 - x; }); ve(); }); ui.button(r, 'Ngẫu nhiên', function () { dat(Math.floor(Math.random() * Math.pow(2, n))); });
    if (o.doi !== false) ui.checkbox('Hiểu là số có dấu (bù hai)', am, function (x) { am = x; ve(); });
    var rd = ui.readout([['b', 'Nhị phân'], ['d', 'Thập phân'], ['h', 'Thập lục phân']]); dat(o.v || 0);
  });

  /* ================= Đổi cơ số ================= */
  GeoWidget.register('doi_co_so', function (ui, el) {
    var o = opts(el), v = o.v || 45, c = o.c || 2, L = lab(ui), D = '0123456789ABCDEF', a = L.appendChild(h('div')), b = L.appendChild(h('div', 'dcs'));
    function ve() {
      a.textContent = ''; var x = v, rows = [], s = ''; do { var q = Math.floor(x / c), r = x % c; rows.push([x + ' : ' + c, q, { t: D[r] + (r > 9 ? ' (' + r + ')' : ''), c: 'moi' }]); s = D[r] + s; x = q; } while (x > 0);
      table(a, ['Phép chia', 'Thương', 'Số dư'], rows); b.textContent = ''; b.appendChild(h('p', null, 'Đọc số dư từ dưới lên: ' + v + ' = ' + s + (c === 2 ? ' (cơ số 2)' : ' (cơ số ' + c + ')')));
      b.appendChild(h('p', null, 'Thử lại: ' + s.split('').map(function (z, i) { return D.indexOf(z) + '×' + Math.pow(c, s.length - 1 - i); }).join(' + ') + ' = ' + v)); rd('k', s); rd('n', s.length);
    }
    var sl = ui.slider({ label: 'Số thập phân', min: 0, max: 1023, step: 1, value: v, onInput: function (x) { v = Math.round(x); ve(); } });
    ui.select({ label: 'Đổi sang', options: [['2', 'Nhị phân (2)'], ['8', 'Bát phân (8)'], ['16', 'Thập lục phân (16)']], value: String(c), onChange: function (x) { c = +x; ve(); } });
    var rd = ui.readout([['k', 'Kết quả'], ['n', 'Số chữ số']]); ve();
  });

  /* ================= Cộng nhị phân ================= */
  GeoWidget.register('cong_np', function (ui) {
    var L = lab(ui), A = field(ui.side, 'Số thứ nhất (nhị phân)', 'input', '1011', reset), B = field(ui.side, 'Số thứ hai (nhị phân)', 'input', '0110', reset), k = 0, g = L.appendChild(h('div', 'cnp')), t = L.appendChild(h('p', 'bit-t')); A.className = B.className = 'ld-in';
    var r = ui.row(), nb = ui.button(r, 'Cộng cột tiếp ▸', function () { k++; ve(); }); ui.button(r, 'Làm hết', function () { k = 99; ve(); }); ui.button(r, 'Làm lại', reset); var rd = ui.readout([['a', 'Kiểm tra bằng số thập phân']]);
    function reset() { k = 0; ve(); }
    function ve() {
      var a = A.value.trim(), b = B.value.trim(), ok = /^[01]{1,10}$/; g.textContent = ''; if (!ok.test(a) || !ok.test(b)) { t.textContent = 'Chỉ nhập 0 và 1, tối đa 10 chữ số.'; rd('a', '–'); nb.disabled = true; return; }
      var n = Math.max(a.length, b.length) + 1; a = a.padStart(n, ' '); b = b.padStart(n, ' '); k = Math.min(k, n); var nho = Array(n).fill(''), kq = Array(n).fill(''), c = 0, msg = 'Bắt đầu từ cột phải cùng.';
      for (var i = 0; i < k; i++) { var j = n - 1 - i, x = +(a[j].trim() || 0), y = +(b[j].trim() || 0), s = x + y + c; msg = (i === n - 1 ? 'Cột cuối: chỉ còn số nhớ ' + c + '.' : 'Cột thứ ' + (i + 1) + ' từ phải: ' + x + ' + ' + y + (c ? ' + nhớ ' + c : '') + ' = ' + s + (s > 1 ? ', viết ' + s % 2 + ' nhớ 1.' : ', viết ' + s + '.')); kq[j] = i === n - 1 && !s ? '' : String(s % 2); c = s >> 1; if (j > 0) nho[j - 1] = c ? '1' : ''; }
      [['nhớ', nho, 'nho'], ['', a.split(''), ''], ['+', b.split(''), ''], ['=', kq, 'kq']].forEach(function (z) { var w = g.appendChild(h('div', z[2])); w.appendChild(h('span', 'n', z[0])); z[1].forEach(function (d, q) { w.appendChild(h('span', q === n - k ? 'cot' : '', d.trim())); }); });
      t.textContent = msg; nb.disabled = k >= n; var p = parseInt(a, 2), q = parseInt(b, 2); rd('a', p + ' + ' + q + ' = ' + (p + q));
    }
    reset();
  });

  /* ================= Venn ================= */
  GeoWidget.register('venn', function (ui, el) {
    var o = opts(el), L = lab(ui), cv = L.appendChild(h('canvas', 'ven')), W = 420, H = 300, ds = o.mau || ['A ∩ B', 'A ∪ B', 'A \\ B', 'A △ B', 'A′'], ba = !!o.ba; cv.width = W * 2; cv.height = H * 2;
    var e1 = field(L, 'Biểu thức (gõ ∪ ∩ \\ △ ′ hoặc bấm nút)', 'input', ds[0], ve), pk = L.appendChild(h('div', 'mg-p')); ['∪', '∩', '\\', '△', '′', '(', ')'].forEach(function (c) { var b = h('button', null, c); b.type = 'button'; b.addEventListener('click', function () { e1.setRangeText(c, e1.selectionStart, e1.selectionEnd, 'end'); e1.focus(); ve(); }); pk.appendChild(b); });
    var ms = L.appendChild(h('p', 'lab-bad'));
    ui.select({ label: 'Mẫu có sẵn', options: ds.map(function (x) { return [x, x]; }), value: ds[0], onChange: function (x) { e1.value = x; if (/C/.test(x) && !ba) { ba = true; cb.checked = true; } ve(); } });
    var e2 = field(ui.side, 'So sánh với (để trống nếu không cần)', 'input', o.so || '', ve); e2.className = 'ld-in'; var cb = ui.checkbox('Ba tập A, B, C', ba, function (x) { ba = x; ve(); }), rd = ui.readout([['v', 'Số vùng được tô'], ['s', 'Hai biểu thức']]);
    function ve() {
      var c = cv.getContext('2d'), P, Q = null, C = ba ? [[160, 118], [260, 118], [210, 196]] : [[155, 150], [265, 150]], R = ba ? 84 : 98; ms.textContent = '';
      try { P = Loi.parse(e1.value); if (e2.value.trim()) Q = Loi.parse(e2.value); if (!ba && Loi.bien(P).concat(Q ? Loi.bien(Q) : []).indexOf('C') >= 0) { ba = true; cb.checked = true; return ve(); } var la = Loi.bien(P).concat(Q ? Loi.bien(Q) : []).filter(function (x) { return 'ABC'.indexOf(x) < 0; }); if (la.length) throw new Error('chỉ dùng A, B, C, U, ∅'); } catch (x) { ms.textContent = 'Biểu thức: ' + x.message; rd('v', '–'); rd('s', '–'); return; }
      var im = c.createImageData(W * 2, H * 2); for (var y = 0; y < H * 2; y++) for (var x = 0; x < W * 2; x++) { var en = {}; C.forEach(function (z, i) { var dx = x / 2 - z[0], dy = y / 2 - z[1]; en['ABC'[i]] = dx * dx + dy * dy < R * R; }); var i4 = (y * W * 2 + x) * 4, on = Loi.tinh(P, en); im.data[i4] = on ? 88 : 0; im.data[i4 + 1] = on ? 166 : 0; im.data[i4 + 2] = on ? 255 : 0; im.data[i4 + 3] = on ? 170 : 0; } c.putImageData(im, 0, 0); c.save(); c.scale(2, 2);
      c.lineWidth = 2.5; ['#d29922', '#db61a2', '#2ea043'].slice(0, C.length).forEach(function (m, i) { c.strokeStyle = m; c.beginPath(); c.arc(C[i][0], C[i][1], R, 0, 7); c.stroke(); c.fillStyle = m; c.font = 'bold 19px system-ui'; var p = ba ? [[70, 48], [340, 48], [298, 274]][i] : [[60, 58], [350, 58]][i]; c.fillText('ABC'[i], p[0], p[1]); }); c.strokeStyle = '#8b949e'; c.strokeRect(2, 2, W - 4, H - 4); c.fillStyle = '#8b949e'; c.fillText('U', 14, 26); c.restore();
      var vs = ba ? ['A', 'B', 'C'] : ['A', 'B']; rd('v', Loi.dongs(vs).filter(function (e) { return Loi.tinh(P, e); }).length + ' / ' + (1 << vs.length)); rd('s', Q ? (Loi.dongs(vs).every(function (e) { return Loi.tinh(P, e) === Loi.tinh(Q, e); }) ? '✔ bằng nhau' : '✘ khác nhau') : '–');
    }
    ve();
  });

  /* ================= Bảng chân trị ================= */
  GeoWidget.register('bang_ct', function (ui, el) {
    var o = opts(el), L = lab(ui), ds = o.mau || ['p → q'], a = field(L, 'Biểu thức', 'input', ds[0], ve), pk = L.appendChild(h('div', 'mg-p')); ['¬', '∧', '∨', '⊕', '→', '↔', '(', ')'].forEach(function (c) { var b = h('button', null, c); b.type = 'button'; b.addEventListener('click', function () { a.setRangeText(c, a.selectionStart, a.selectionEnd, 'end'); a.focus(); ve(); }); pk.appendChild(b); });
    var T = L.appendChild(h('div', 'ct-b')); ui.select({ label: 'Mẫu có sẵn', options: ds.map(function (x) { return [x, x]; }), value: ds[0], onChange: function (x) { a.value = x; ve(); } });
    var b = field(ui.side, 'So sánh với (để trống nếu không cần)', 'input', o.so || '', ve); b.className = 'ld-in'; var tg = ui.checkbox('Hiện các bước trung gian', true, ve), rd = ui.readout([['l', 'Loại'], ['s', 'Hai biểu thức']]);
    function ve() {
      T.textContent = ''; try {
        var P = Loi.parse(a.value), Q = b.value.trim() ? Loi.parse(b.value) : null, o1 = {}; Loi.bien(P, o1); if (Q) Loi.bien(Q, o1); var vs = Object.keys(o1).sort(); if (vs.length > 4) throw new Error('tối đa 4 biến');
        var cot = P.v ? [P] : tg.checked ? Loi.con(P) : [P]; if (Q) cot = cot.concat([Q]); var R = Loi.dongs(vs), kq = R.map(function (e) { return Loi.tinh(P, e); });
        table(T, vs.concat(cot.map(Loi.chu)), R.map(function (e) { return vs.map(function (v) { return e[v]; }).concat(cot.map(function (n) { return Loi.tinh(n, e); })).map(function (x, i) { return { t: x ? 'T' : 'F', c: (x ? 'ct' : 'cf') + (i === vs.length + cot.length - 1 - (Q ? 1 : 0) ? ' moi' : '') }; }); }), 'tt');
        rd('l', kq.every(Boolean) ? 'hằng đúng' : kq.some(Boolean) ? 'có lúc đúng, có lúc sai' : 'mâu thuẫn (hằng sai)'); rd('s', Q ? (R.every(function (e) { return Loi.tinh(P, e) === Loi.tinh(Q, e); }) ? '✔ tương đương' : '✘ không tương đương') : '–');
      } catch (x) { T.appendChild(h('p', 'lab-bad', 'Biểu thức: ' + x.message)); rd('l', '–'); rd('s', '–'); }
    }
    ve();
  });

  /* ================= Mạch logic ================= */
  GeoWidget.register('mach', function (ui, el) {
    var o = opts(el), L = lab(ui), ds = o.mau, on = {}, a = field(L, 'Biểu thức của mạch', 'input', ds[0][0], ve), B = L.appendChild(h('div', 'mch'));
    ui.select({ label: 'Mạch có sẵn', options: ds.map(function (x) { return [x[0], x[1]]; }), value: ds[0][0], onChange: function (x) { a.value = x; ve(); } }); var hang = ui.row('Công tắc'), rd = ui.readout([['q', 'Đầu ra'], ['g', 'Số cổng']]);
    var TEN = { A: 'AND', O: 'OR', N: 'NOT', X: 'XOR', I: 'NOT+OR', E: 'XNOR', D: 'A·B′' }, HINH = { A: 'M0-20H18A20 20 0 0 1 18 20H0Z', O: 'M-4-20Q26-20 40 0Q26 20-4 20Q8 0-4-20Z', N: 'M0-15L28 0L0 15Z' };
    function ve() {
      B.textContent = ''; hang.textContent = ''; var P; try { P = Loi.parse(a.value); var vs = Loi.bien(P); if (vs.length > 4) throw new Error('tối đa 4 biến'); } catch (x) { B.appendChild(h('p', 'lab-bad', 'Biểu thức: ' + x.message)); rd('q', '–'); return; }
      var hangs = 0, n = 0; function dat(x) { if (x.v) { x.d = 0; x.y = hangs++ * 58 + 34; } else { dat(x.a); if (x.b) dat(x.b); x.d = Math.max(x.a.d, x.b ? x.b.d : 0) + 1; x.y = x.b ? (x.a.y + x.b.y) / 2 : x.a.y; n++; } } dat(P);
      var W = P.d * 112 + 190, H = hangs * 58 + 10, s = sv(B, 'svg', { viewBox: '0 0 ' + W + ' ' + H, style: 'max-width:' + W * 1.2 + 'px' }); function X(x) { return x.v ? 44 : 40 + x.d * 112; }
      function day(p, q, v) { var m = q[0] - 22; sv(s, 'path', { d: 'M' + p + 'H' + m + 'V' + q[1] + 'H' + q[0], 'class': 'day' + (v ? ' co' : '') }); }
      function ra(x) { return x.v ? [58, x.y] : [X(x) + (x.op === 'N' ? 36 : x.op === 'E' ? 48 : 40), x.y]; }
      (function g(x) {
        var v = Loi.tinh(x, on); if (x.v) { var c = sv(s, 'g', { 'class': 'vao' + (v ? ' co' : '') }); sv(c, 'circle', { cx: 40, cy: x.y, r: 17 }); sv(c, 'text', { x: 40, y: x.y + 5, 'text-anchor': 'middle' }, x.v); c.addEventListener('click', function () { on[x.v] = !on[x.v]; ve(); }); return; }
        g(x.a); if (x.b) g(x.b); if (x.b) { day(ra(x.a), [X(x) + 4, x.y - 9], Loi.tinh(x.a, on)); day(ra(x.b), [X(x) + 4, x.y + 9], Loi.tinh(x.b, on)); } else day(ra(x.a), [X(x), x.y], Loi.tinh(x.a, on));
        var k = sv(s, 'g', { transform: 'translate(' + X(x) + ' ' + x.y + ')', 'class': 'cong' + (v ? ' co' : '') }); sv(k, 'path', { d: HINH[x.op] || (x.op === 'D' ? HINH.A : HINH.O) }); if (x.op === 'X' || x.op === 'E') sv(k, 'path', { d: 'M-11-20Q1 0-11 20', 'class': 'nho' }); if (x.op === 'N') sv(k, 'circle', { cx: 32, cy: 0, r: 4 }); if (x.op === 'E') sv(k, 'circle', { cx: 44, cy: 0, r: 4 }); sv(k, 'text', { x: x.op === 'N' ? 12 : 18, y: x.op === 'N' ? 27 : 33, 'text-anchor': 'middle' }, TEN[x.op]);
      })(P);
      var q = Loi.tinh(P, on), p = ra(P); sv(s, 'path', { d: 'M' + p + 'H' + (W - 44), 'class': 'day' + (q ? ' co' : '') }); sv(s, 'circle', { cx: W - 26, cy: P.y, r: 17, 'class': 'den' + (q ? ' co' : '') }); rd('q', q ? '1 (sáng)' : '0 (tắt)'); rd('g', n);
      vs.forEach(function (v) { ui.button(hang, v + ' = ' + (on[v] ? 1 : 0), function () { on[v] = !on[v]; ve(); }); });
    }
    ve();
  });

  /* ================= Liệt kê cách chọn ================= */
  GeoWidget.register('liet_ke', function (ui, el) {
    var o = opts(el), n = o.n || 4, k = o.k || 2, tt = o.tt !== false, lai = !!o.lai, L = lab(ui), ct = L.appendChild(h('p', 'bit-t')), g = L.appendChild(h('div', 'lk')), C = 'ABCDEFG';
    function gt(x) { return x < 2 ? 1 : x * gt(x - 1); }
    function ve() {
      var r = []; (function d(p, from) { if (r.length > 3000) return; if (p.length === k) { r.push(p); return; } for (var i = tt ? 0 : from; i < n; i++) if (lai || p.indexOf(C[i]) < 0) d(p + C[i], lai ? i : i + 1); })('', 0);
      var s = tt && lai ? n + ' mũ ' + k : tt ? n + '! / ' + Math.max(0, n - k) + '!' : lai ? 'C(' + (n + k - 1) + ', ' + k + ')' : 'C(' + n + ', ' + k + ')', v = tt && lai ? Math.pow(n, k) : tt ? (k > n ? 0 : gt(n) / gt(n - k)) : lai ? gt(n + k - 1) / gt(k) / gt(n - 1) : (k > n ? 0 : gt(n) / gt(k) / gt(n - k));
      ct.textContent = 'Số cách = ' + s + ' = ' + v; g.textContent = ''; r.slice(0, 210).forEach(function (x) { g.appendChild(h('span', null, x)); }); if (v > 210) g.appendChild(h('em', null, '… và ' + (v - 210) + ' cách nữa')); rd('t', tt ? (lai ? 'bộ có thứ tự, được lặp' : k === n ? 'hoán vị' : 'chỉnh hợp') : lai ? 'tổ hợp lặp' : 'tổ hợp'); rd('n', v);
    }
    ui.slider({ label: 'Số vật n', min: 1, max: 6, step: 1, value: n, onInput: function (x) { n = Math.round(x); ve(); } }); ui.slider({ label: 'Số vật chọn k', min: 1, max: 6, step: 1, value: k, onInput: function (x) { k = Math.round(x); ve(); } });
    ui.checkbox('Thứ tự có quan trọng', tt, function (x) { tt = x; ve(); }); ui.checkbox('Được chọn lặp lại', lai, function (x) { lai = x; ve(); }); var rd = ui.readout([['t', 'Tên gọi'], ['n', 'Số cách']]); ve();
  });

  /* ================= Mô phỏng ================= */
  function R(n) { return Math.floor(Math.random() * n); }
  function boc(ds, k) { ds = ds.slice(); var r = []; while (k--) r.push(ds.splice(R(ds.length), 1)[0]); return r; }
  function hv(n) { return boc(Array.apply(null, Array(n)).map(function (_, i) { return i; }), n); }
  var TN = {
    xx6: ['Gieo 1 súc sắc: được mặt 6', 1 / 6, function () { var a = 1 + R(6); return [a === 6, a]; }], chan: ['Gieo 1 súc sắc: được số chẵn', 1 / 2, function () { var a = 1 + R(6); return [a % 2 === 0, a]; }],
    tong7: ['Gieo 2 súc sắc: tổng bằng 7', 1 / 6, function () { var a = 1 + R(6), b = 1 + R(6); return [a + b === 7, a + '+' + b]; }], it6: ['Gieo 4 lần: ít nhất một mặt 6', 1 - Math.pow(5 / 6, 4), function () { var a = [0, 0, 0, 0].map(function () { return 1 + R(6); }); return [a.indexOf(6) >= 0, a.join('')]; }],
    at: ['Rút 1 lá: được Át', 1 / 13, function () { var a = R(13); return [a === 0, 'A23456789XJQK'[a]]; }], doi: ['Rút 2 lá: thành một đôi', 1 / 17, function () { var a = boc(Array.apply(null, Array(52)).map(function (_, i) { return i % 13; }), 2); return [a[0] === a[1], a.map(function (x) { return 'A23456789XJQK'[x]; }).join(' ')]; }],
    xu2: ['Tung 3 đồng xu: đúng 2 ngửa', 3 / 8, function () { var a = [R(2), R(2), R(2)]; return [a[0] + a[1] + a[2] === 2, a.map(function (x) { return 'SN'[x]; }).join('')]; }],
    thu0: ['Bỏ 4 thư ngẫu nhiên: không thư nào đúng', 9 / 24, function () { var a = hv(4); return [a.every(function (x, i) { return x !== i; }), a.map(function (x) { return x + 1; }).join('')]; }], thu1: ['Bỏ 4 thư ngẫu nhiên: ít nhất một thư đúng', 15 / 24, function () { var a = hv(4); return [a.some(function (x, i) { return x === i; }), a.map(function (x) { return x + 1; }).join('')]; }],
    hang: ['Chọn 3 trong 20 món (4 lỗi): có món lỗi', 1 - 560 / 1140, function () { var a = boc(Array.apply(null, Array(20)).map(function (_, i) { return i < 4 ? 'x' : 'o'; }), 3); return [a.indexOf('x') >= 0, a.join('')]; }],
    tn5: ['10 câu, đoán bừa (1/4): đúng từ 5 câu', 0.0781269, function () { var a = 0; for (var i = 0; i < 10; i++) if (!R(4)) a++; return [a >= 5, a]; }]
  };
  GeoWidget.register('mo_phong', function (ui, el) {
    var o = opts(el), ds = o.tn, k = ds[0], L = lab(ui), n, d, H, s = L.appendChild(document.createElementNS(NS, 'svg')), lg = L.appendChild(h('p', 'bit-t')); s.setAttribute('viewBox', '0 0 520 270'); s.setAttribute('class', 'mp');
    function reset() { n = d = 0; H = []; lg.textContent = 'Chưa thử lần nào.'; ve(); }
    function them(m) { var c = []; for (var i = 0; i < m; i++) { var r = TN[k][2](); n++; if (r[0]) d++; if (i >= m - 12) c.push(r[1] + (r[0] ? '✔' : '')); if (n < 200 || n % Math.ceil(n / 200) === 0) H.push([n, d / n]); } H.push([n, d / n]); lg.textContent = 'Vài lần cuối: ' + c.join('  '); ve(); }
    function ve() {
      s.textContent = ''; var p = TN[k][1], top = Math.min(1, Math.max(p * 2, 0.25)), X = function (v) { return 48 + 455 * Math.log10(Math.max(1, v)) / Math.log10(Math.max(1000, n)); }, Y = function (v) { return 235 - 215 * Math.min(1, v / top); };
      for (var i = 0; i <= 4; i++) { sv(s, 'line', { x1: 48, x2: 503, y1: Y(top * i / 4), y2: Y(top * i / 4), 'class': 'lu' }); sv(s, 'text', { x: 42, y: Y(top * i / 4) + 4, 'text-anchor': 'end' }, vn(top * i / 4, 2)); } for (var e = 1; e <= Math.max(1000, n); e *= 10) sv(s, 'text', { x: X(e), y: 254, 'text-anchor': 'middle' }, e);
      sv(s, 'line', { x1: 48, x2: 503, y1: Y(p), y2: Y(p), 'class': 'lt' }); if (H.length) sv(s, 'path', { d: 'M' + H.map(function (z) { return X(z[0]).toFixed(1) + ' ' + Y(z[1]).toFixed(1); }).join('L'), 'class': 'tn' }); rd('n', n); rd('d', d); rd('f', n ? vn(d / n, 4) : '–'); rd('p', vn(p, 4));
    }
    if (ds.length > 1) ui.select({ label: 'Thí nghiệm', options: ds.map(function (x) { return [x, TN[x][0]]; }), value: k, onChange: function (x) { k = x; reset(); } }); else ui.side.appendChild(h('p', 'lab-lab', TN[k][0]));
    var r = ui.row(); [[1, 'Thử 1 lần'], [100, '100 lần'], [10000, '10 000 lần']].forEach(function (x) { ui.button(r, x[1], function () { if (n < 2e6) them(x[0]); }); }); ui.button(r, 'Làm lại', reset); var rd = ui.readout([['n', 'Số lần thử'], ['d', 'Số lần xảy ra'], ['f', 'Tần suất (đường xanh)'], ['p', 'Xác suất lý thuyết (đường cam)']]); reset();
  });

  /* ================= Phân bố nhị thức ================= */
  GeoWidget.register('nhi_thuc', function (ui, el) {
    var o = opts(el), n = o.n || 10, p = o.p || 0.5, k = o.k || 5, L = lab(ui), s = L.appendChild(document.createElementNS(NS, 'svg')), sk; s.setAttribute('viewBox', '0 0 520 260'); s.setAttribute('class', 'mp');
    function ve() { var a = [], c = 1, i; for (i = 0; i <= n; i++) { a.push(c * Math.pow(p, i) * Math.pow(1 - p, n - i)); c = c * (n - i) / (i + 1); } var m = Math.max.apply(null, a), w = 490 / (n + 1), t = 0; s.textContent = ''; a.forEach(function (v, i) { var y = 205 * v / m; sv(s, 'rect', { x: 15 + i * w + 1.5, y: 228 - y, width: w - 3, height: y, 'class': i >= k ? 'co' : 'kh' }); if (n <= 20 || i % 2 === 0) sv(s, 'text', { x: 15 + (i + 0.5) * w, y: 246, 'text-anchor': 'middle' }, i); if (n <= 12) sv(s, 'text', { x: 15 + (i + 0.5) * w, y: 222 - y, 'text-anchor': 'middle' }, vn(v * 100, 1) + '%'); if (i >= k) t += v; }); rd('b', vn((a[k] || 0) * 100, 3) + ' %'); rd('t', vn(t * 100, 3) + ' %'); rd('e', vn(n * p, 2)); }
    ui.slider({ label: 'Số lần thử n', min: 1, max: 30, step: 1, value: n, onInput: function (x) { n = Math.round(x); if (k > n) { k = n; sk.set(k); } ve(); } }); ui.slider({ label: 'Xác suất thành công mỗi lần', min: 0.05, max: 0.95, step: 0.05, decimals: 2, value: p, onInput: function (x) { p = x; ve(); } }); sk = ui.slider({ label: 'Mốc k', min: 0, max: 30, step: 1, value: k, onInput: function (x) { k = Math.min(n, Math.round(x)); if (k !== Math.round(x)) sk.set(k); ve(); } });
    var rd = ui.readout([['b', 'Đúng k lần'], ['t', 'Từ k lần trở lên (cột xanh)'], ['e', 'Trung bình n·p']]); ve();
  });
})();
