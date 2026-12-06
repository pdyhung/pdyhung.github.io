/* ch05_loc.js — Bộ lọc chọn (Select filter / Object group) trên mô hình BT-01 rút gọn.
   Chọn loại đối tượng + tối đa 2 điều kiện (Property – Condition – Value, AND/OR) -> số đối tượng khớp, khối lượng, danh sách mark.
   HTML thuần; dữ liệu tự dựng từ tiết diện (kg/m = A·7850·10^-6). */
(function () {
  'use strict';
  var CSS = '.c5l{padding:8px;color:var(--text);font-size:13px}.c5l table{width:100%;border-collapse:collapse}.c5l th,.c5l td{padding:3px 6px;border-bottom:1px solid var(--border);text-align:left;white-space:nowrap}' +
    '.c5l th{background:var(--surface-2);position:sticky;top:0}.c5l tr.on td{background:var(--accent-soft, #dbe7ff);font-weight:600}.c5l tr.off td{color:var(--muted);opacity:.55}' +
    '.c5l .sc{max-height:380px;overflow:auto;border:1px solid var(--border);border-radius:8px}.c5l .cap{color:var(--muted);font-size:12.5px;margin:4px 0}';
  function addCss() { if (document.getElementById('c5l-css')) return; var s = document.createElement('style'); s.id = 'c5l-css'; s.textContent = CSS; document.head.appendChild(s); }
  function f(x, d) { return String(+(+x).toFixed(d == null ? 2 : d)).replace('-', '−').replace('.', ','); }
  function AH(h, b, tw, tf) { return 2 * b * tf + (h - 2 * tf) * tw; }
  var KG = { H300: AH(300, 150, 6.5, 9) * 7850e-6, H350: AH(350, 175, 7, 11) * 7850e-6, H250: AH(250, 125, 6, 9) * 7850e-6 };
  var DATA = [];
  (function build() {
    var n = 0;
    ['A', 'B', 'C'].forEach(function (cx, i) { [1, 2, 3].forEach(function (cy) {
      var big = cy === 2, L = i <= 1 ? 6000 : 3000; n++;
      DATA.push({ type: 'Assembly', pos: 'SC-' + n, name: big ? 'H350*175*7*11' : 'H300*150*6.5*9', profile: big ? 'H-350X175X7X11' : 'H-300X150X6.5X9', mat: 'SS400', cls: big ? 7 : 2, len: L, qty: 1, kg: L / 1000 * (big ? KG.H350 : KG.H300), note: 'cột ' + cx + cy });
    }); });
    var sb = [[2790, 4], [2790, 2], [2790, 2], [2760, 2], [2760, 2], [1390, 4], [1390, 4], [1390, 2], [1360, 2], [1360, 2], [2840, 2], [2840, 2], [1420, 2]];
    sb.forEach(function (q, i) { DATA.push({ type: 'Assembly', pos: 'SB-' + (i + 1), name: 'H250*125*6*9', profile: 'H-250X125X6X9', mat: 'SS400', cls: 3, len: q[0], qty: q[1], kg: q[0] / 1000 * KG.H250, note: 'dầm' }); });
    function pl(pos, t, w, h, qty, cls) { DATA.push({ type: 'Part', pos: pos, name: 'PL' + t + '*' + w + '*' + h, profile: 'PL' + t + '*' + w, mat: 'SS400', cls: cls, len: h, qty: qty, kg: t * w * h * 7850e-9, note: 'bản thép' }); }
    pl('P16-1', 16, 180, 360, 6, 6); pl('P16-2', 16, 255, 410, 3, 6); pl('P10-1', 10, 140, 260, 18, 6); pl('S8-1', 8, 70, 232, 12, 6);
    function bt(pos, nm, a, b, h, qty) { DATA.push({ type: 'Part', pos: pos, name: nm, profile: 'CONCRETE_RECT' + a + '*' + b, mat: 'C40', cls: 8, len: h, qty: qty, kg: a * b * h / 1e9 * 2500, note: 'bê tông' }); }
    bt('F-1', 'F-1', 1000, 1000, 400, 9); bt('C-1', 'C-1', 250, 400, 500, 6); bt('C-2', 'C-2', 300, 450, 500, 3);
  })();
  var PROPS = [['pos', 'Assembly/Position number'], ['name', 'Name'], ['profile', 'Profile'], ['mat', 'Material'], ['cls', 'Class'], ['len', 'Length (mm)'], ['kg', 'Weight (kg/cái)']];
  var CONDS = [['eq', 'Equals'], ['ne', 'Not equal'], ['sw', 'Starts with'], ['ct', 'Contains'], ['gt', 'Greater than'], ['lt', 'Less than']];
  function test(o, c, numv) {
    if (!c || !c.on) return null;
    var v = o[c.prop], isNum = typeof v === 'number', t = String(c.val || '').trim();
    var star = /\*$/.test(t) ? t.replace(/\*+$/, '') : t;
    if (c.cond === 'gt') return isNum ? v > numv : false;
    if (c.cond === 'lt') return isNum ? v < numv : false;
    var s = String(v).toLowerCase(); star = star.toLowerCase();
    if (c.cond === 'eq') return /\*$/.test(t) ? s.indexOf(star) === 0 : s === t.toLowerCase();
    if (c.cond === 'ne') return /\*$/.test(t) ? s.indexOf(star) !== 0 : s !== t.toLowerCase();
    if (c.cond === 'sw') return s.indexOf(star) === 0;
    if (c.cond === 'ct') return s.indexOf(star) >= 0;
    return false;
  }

  GeoWidget.register('ch05_loc', function (ui, el) {
    addCss();
    var st = { type: 'Assembly', c1: { on: true, prop: 'pos', cond: 'sw', val: 'SC*' }, c2: { on: false, prop: 'len', cond: 'gt', val: '' }, join: 'and', num: 3000, scope: 'assembly' };
    function selIn(o, grp) { var s = ui.select(o); grp.appendChild(s.parentNode); return s; }
    var gT = ui.group('Object group / Select filter');
    var selType = selIn({ label: 'Object type', value: st.type, options: [['All', 'Tất cả (Part + Assembly)'], ['Assembly', 'Assembly'], ['Part', 'Part']], onChange: function (v) { st.type = v; draw(); } }, gT);
    var g1 = ui.group('Điều kiện 1');
    var s1p = selIn({ label: 'Property', value: st.c1.prop, options: PROPS, onChange: function (v) { st.c1.prop = v; draw(); } }, g1);
    var s1c = selIn({ label: 'Condition', value: st.c1.cond, options: CONDS, onChange: function (v) { st.c1.cond = v; draw(); } }, g1);
    function textIn(label, c, grp) {
      var box = document.createElement('div'); box.className = 'ctl ctl-inline';
      var id = 'w' + Math.random().toString(36).slice(2);
      box.innerHTML = '<label for="' + id + '">' + label + '</label>';
      var i = document.createElement('input'); i.type = 'text'; i.id = id; i.className = 'num'; i.style.maxWidth = '100%'; i.style.minWidth = '0'; i.value = c.val; i.setAttribute('autocomplete', 'off');
      i.addEventListener('input', function () { c.val = i.value; draw(); });
      box.appendChild(i); grp.appendChild(box); return i;
    }
    var t1 = textIn('Value (chuỗi, dấu * ở cuối = bắt đầu bằng)', st.c1, g1);
    var g2 = ui.group('Điều kiện 2 (tùy chọn)');
    var ck2 = ui.checkbox('Dùng điều kiện 2', st.c2.on, function (v) { st.c2.on = v; draw(); }, g2);
    var s2p = selIn({ label: 'Property', value: st.c2.prop, options: PROPS, onChange: function (v) { st.c2.prop = v; draw(); } }, g2);
    var s2c = selIn({ label: 'Condition', value: st.c2.cond, options: CONDS, onChange: function (v) { st.c2.cond = v; draw(); } }, g2);
    var t2 = textIn('Value (chuỗi)', st.c2, g2);
    var sj = selIn({ label: 'Nối hai điều kiện', value: st.join, options: [['and', 'AND (cả hai)'], ['or', 'OR (một trong hai)']], onChange: function (v) { st.join = v; draw(); } }, g2);
    var gn = ui.group('Giá trị số (cho Greater / Less than)');
    var nn = ui.number({ label: 'Ngưỡng (mm hoặc kg)', value: st.num, min: 0, max: 10000, step: 10, onChange: function (v) { st.num = v; draw(); } }, gn);
    var row = ui.row('Bộ lọc mẫu');
    function setF(o) {
      st.type = o.type || 'All'; Object.assign(st.c1, o.c1); st.c2.on = !!o.c2; if (o.c2) Object.assign(st.c2, o.c2); st.join = o.join || 'and'; if (o.num != null) { st.num = o.num; nn.value = o.num; }
      selType.value = st.type; s1p.value = st.c1.prop; s1c.value = st.c1.cond; t1.value = st.c1.val; ck2.checked = st.c2.on; s2p.value = st.c2.prop; s2c.value = st.c2.cond; t2.value = st.c2.val; sj.value = st.join; draw();
    }
    ui.button(row, 'Cột H300 (Name)', function () { setF({ type: 'Assembly', c1: { prop: 'name', cond: 'sw', val: 'H300*' } }); }, 'chip');
    ui.button(row, 'Tất cả cột (SC*)', function () { setF({ type: 'Assembly', c1: { prop: 'pos', cond: 'sw', val: 'SC*' } }); }, 'chip');
    ui.button(row, 'Dầm (SB*)', function () { setF({ type: 'Assembly', c1: { prop: 'pos', cond: 'sw', val: 'SB*' } }); }, 'chip');
    ui.button(row, 'Thép SS400', function () { setF({ type: 'All', c1: { prop: 'mat', cond: 'eq', val: 'SS400' } }); }, 'chip');
    ui.button(row, 'Bê tông C40', function () { setF({ type: 'All', c1: { prop: 'mat', cond: 'eq', val: 'C40' } }); }, 'chip');
    ui.button(row, 'Dầm dài > 2000', function () { setF({ type: 'Assembly', c1: { prop: 'pos', cond: 'sw', val: 'SB*' }, c2: { prop: 'len', cond: 'gt', val: '' }, join: 'and', num: 2000 }); }, 'chip');
    ui.button(row, 'Standard (hiện tất cả)', function () { setF({ type: 'All', c1: { prop: 'pos', cond: 'ne', val: '' } }); }, 'chip');
    var out = ui.readout([['rule', 'Quy tắc lọc'], ['tot', 'Tổng đối tượng (loại đang chọn)'], ['hit', 'Số đối tượng khớp (số mark)'], ['qty', 'Số cái (cộng số lượng)'], ['kg', 'Khối lượng khớp'], ['pct', 'Tỷ lệ khối lượng'], ['list', 'Mark khớp']]);
    var box = document.createElement('div'); box.className = 'c5l'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0'; box.style.minWidth = '0'; box.style.maxWidth = '100%';

    function draw() {
      var rows = DATA.filter(function (o) { return st.type === 'All' || o.type === st.type; });
      var hits = [];
      rows.forEach(function (o) {
        var a = test(o, st.c1, st.num), b = test(o, st.c2, st.num), ok = b === null ? a : (st.join === 'and' ? (a && b) : (a || b));
        o.__on = !!ok; if (ok) hits.push(o);
      });
      DATA.forEach(function (o) { if (rows.indexOf(o) < 0) o.__on = false; });
      var q = 0, kg = 0, kt = 0;
      hits.forEach(function (o) { q += o.qty; kg += o.qty * o.kg; });
      rows.forEach(function (o) { kt += o.qty * o.kg; });
      function pr(c) { var p = PROPS.filter(function (x) { return x[0] === c.prop; })[0][1], cd = CONDS.filter(function (x) { return x[0] === c.cond; })[0][1]; return p + ' ' + cd + ' ' + ((c.cond === 'gt' || c.cond === 'lt') ? f(st.num, 0) : '"' + c.val + '"'); }
      out('rule', st.type + ': ' + pr(st.c1) + (st.c2.on ? ' ' + st.join.toUpperCase() + ' ' + pr(st.c2) : ''));
      out('tot', rows.length + ' mark / ' + rows.reduce(function (s, o) { return s + o.qty; }, 0) + ' cái');
      out('hit', hits.length + ' mark'); out('qty', q + ' cái'); out('kg', f(kg, 1) + ' kg' + (hits.some(function (o) { return o.mat === 'C40'; }) ? ' (bê tông tính 2500 kg/m³)' : ''));
      out('pct', kt ? f(100 * kg / kt, 1) + ' %' : '–');
      out('list', hits.length ? hits.slice(0, 14).map(function (o) { return o.pos; }).join(', ') + (hits.length > 14 ? '… (+' + (hits.length - 14) + ')' : '') : 'không có (đối tượng nào cũng bị ẩn/không chọn được)');
      var h = '<div class="sc"><table><thead><tr><th>Mark</th><th>Loại</th><th>Name</th><th>Material</th><th>Class</th><th>L (mm)</th><th>SL</th><th>kg/cái</th></tr></thead><tbody>';
      DATA.forEach(function (o) {
        var on = rows.indexOf(o) >= 0 && o.__on, dim = !on;
        h += '<tr class="' + (on ? 'on' : 'off') + '"><td>' + o.pos + '</td><td>' + o.type + '</td><td>' + o.name + '</td><td>' + o.mat + '</td><td>' + o.cls + '</td><td>' + f(o.len, 0) + '</td><td>' + o.qty + '</td><td>' + f(o.kg, 2) + '</td></tr>';
      });
      box.innerHTML = h + '</tbody></table></div><div class="cap">Dòng sáng = đối tượng khớp bộ lọc (còn nhìn thấy/chọn được); dòng mờ = bị lọc bỏ. Mô hình rút gọn từ BT-01: 9 cột SC, 13 mark dầm SB, bản thép và móng.</div>';
      el.__dbg = { hits: hits.length, qty: q, kg: kg };
    }
    el.__debug = function () { return st; };
    draw();
  });
})();
