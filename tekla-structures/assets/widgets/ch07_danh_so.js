/* ch07_danh_so.js — Mô phỏng Numbering: 10 dầm cùng loại (chiều dài danh nghĩa 3000) được đánh số theo thứ tự X → Y → Z.
   Dầm cùng nhóm khi chiều dài lệch so với dầm đầu nhóm không quá dung sai (và cùng bộ lỗ nếu bật "so sánh lỗ").
   Lần 1 = mô hình ban đầu; lần 2 = sau khi sửa một dầm, đánh số lại theo chế độ "Use old numbers" hoặc "Renumber all". HTML thuần. */
(function () {
  'use strict';
  var CSS = '.c7n{padding:12px;color:var(--text);font-size:14px}.c7n .card{border:1px solid var(--border);border-radius:10px;background:var(--surface);overflow:hidden}' +
    '.c7n .hd{padding:6px 10px;background:var(--surface-2);border-bottom:1px solid var(--border);font-weight:700}' +
    '.c7n .sc{overflow-x:auto}.c7n table{width:100%;border-collapse:collapse;font-size:13px}.c7n th,.c7n td{padding:3px 4px;border-bottom:1px solid var(--border);text-align:center;white-space:nowrap}' +
    '.c7n th{color:var(--muted);font-weight:600}.c7n td.l{font-family:Consolas,monospace}' +
    '.c7n .mk{display:inline-block;font:700 12.5px Consolas,monospace;border-radius:999px;padding:1px 9px;color:#111;border:1px solid rgba(0,0,0,.25)}' +
    '.c7n tr.chg td{background:var(--accent-soft)}.c7n .cap{padding:6px 10px;font-size:12.5px;color:var(--muted)}';
  function addCss() { if (document.getElementById('c7n-css')) return; var s = document.createElement('style'); s.id = 'c7n-css'; s.textContent = CSS; document.head.appendChild(s); }
  var BASE = 3000, DEV = [0, 1, 2, 3, -1, 5, 0, 2, -2, 4];
  function fmt(x, d) { return String(+(+x).toFixed(d == null ? 0 : d)).replace('-', '−').replace('.', ','); }
  /* nhóm hóa theo thứ tự: mỗi phần tử so với phần tử đầu của nhóm. refs: [{len, holes, n}] sẽ được cập nhật */
  function same(r, len, holes, tol, cmpHoles) { return Math.abs(len - r.len) <= tol + 1e-9 && (!cmpHoles || r.holes === holes); }
  function numberAll(items, tol, cmpHoles) {
    var refs = [], marks = [];
    items.forEach(function (m) {
      var k = -1; for (var i = 0; i < refs.length; i++) if (same(refs[i], m.len, m.holes, tol, cmpHoles)) { k = i; break; }
      if (k < 0) { refs.push({ len: m.len, holes: m.holes, n: refs.length + 1 }); k = refs.length - 1; }
      marks.push(refs[k].n);
    });
    return { refs: refs, marks: marks };
  }
  function numberReuse(items, old, tol, cmpHoles) {
    var refs = old.refs.map(function (r) { return { len: r.len, holes: r.holes, n: r.n }; }), next = refs.length + 1, marks = [];
    items.forEach(function (m, idx) {
      var o = old.refs[old.marks[idx] - 1], k = -1;
      if (o && same(o, m.len, m.holes, tol, cmpHoles)) k = old.marks[idx] - 1;
      else for (var i = 0; i < refs.length; i++) if (same(refs[i], m.len, m.holes, tol, cmpHoles)) { k = i; break; }
      if (k < 0) { refs.push({ len: m.len, holes: m.holes, n: next++ }); k = refs.length - 1; }
      marks.push(refs[k].n);
    });
    return { refs: refs, marks: marks };
  }
  window.CH07_NUMBERING = { numberAll: numberAll, numberReuse: numberReuse };
  GeoWidget.register('ch07_danh_so', function (ui, el) {
    addCss();
    var st = { tol: 2, cmp: true, k: 0, as: 1, pre: 'SB-', mode: 'reuse', j: 1, newLen: 3010 };
    var g1 = ui.group('Thiết lập Numbering');
    ui.number({ label: 'Dung sai chiều dài (mm)', value: st.tol, min: 0, max: 20, step: 0.5, onChange: function (v) { st.tol = v; render(); } }, g1);
    ui.number({ label: 'Số bắt đầu (start number)', value: st.as, min: 0, max: 50, step: 1, onChange: function (v) { st.as = Math.round(v); render(); } }, g1);
    ui.number({ label: 'Số dầm cuối có lỗ khác (0–10)', value: st.k, min: 0, max: 10, step: 1, onChange: function (v) { st.k = Math.round(v); render(); } }, g1);
    ui.checkbox('Compare: so sánh lỗ (Holes)', st.cmp, function (v) { st.cmp = v; render(); }, g1);
    ui.select({ label: 'Assembly prefix', value: st.pre, options: [['SB-', 'SB- (dầm)'], ['SC-', 'SC- (cột)'], ['RF-', 'RF- (kèo)']], onChange: function (v) { st.pre = v; render(); } });
    ui.select({ label: 'Chế độ đánh số lần 2', value: st.mode, options: [['reuse', 'Use old numbers (dùng lại số cũ)'], ['all', 'Renumber all (đánh lại toàn bộ)']], onChange: function (v) { st.mode = v; render(); } });
    var g2 = ui.group('Sửa một dầm rồi đánh số lại');
    ui.number({ label: 'Dầm cần sửa (1–10)', value: st.j, min: 1, max: 10, step: 1, onChange: function (v) { st.j = Math.max(1, Math.min(10, Math.round(v))); render(); } }, g2);
    ui.number({ label: 'Chiều dài mới (mm)', value: st.newLen, min: 2800, max: 3200, step: 1, onChange: function (v) { st.newLen = v; render(); } }, g2);
    var out = ui.readout([['n1', 'Số mark lần 1'], ['q1', 'Số lượng mỗi mark (lần 1)'], ['n2', 'Số mark lần 2'], ['q2', 'Số lượng mỗi mark (lần 2)'], ['chg', 'Dầm đổi mark so với lần 1'], ['rule', 'Quy tắc nhóm']]);
    var box = document.createElement('div'); box.className = 'c7n'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0';
    var PAL = ['hsl(210 80% 80%)', 'hsl(30 90% 78%)', 'hsl(130 55% 74%)', 'hsl(290 60% 82%)', 'hsl(55 85% 74%)', 'hsl(0 75% 82%)', 'hsl(175 55% 72%)', 'hsl(330 70% 84%)'];
    function chip(n) { return '<span class="mk" style="background:' + PAL[(n - 1) % PAL.length] + '">' + st.pre + (st.as + n - 1) + '</span>'; }
    function counts(res) { var c = {}; res.marks.forEach(function (n) { c[n] = (c[n] || 0) + 1; }); return Object.keys(c).map(function (n) { return st.pre + (st.as + (+n) - 1) + ' × ' + c[n]; }).join(', '); }
    function render() {
      var items1 = DEV.map(function (d, i) { return { len: BASE + d, holes: i >= 10 - st.k ? 1 : 0 }; });
      var items2 = items1.map(function (m, i) { return i === st.j - 1 ? { len: st.newLen, holes: m.holes } : m; });
      var r1 = numberAll(items1, st.tol, st.cmp);
      var r2 = st.mode === 'reuse' ? numberReuse(items2, r1, st.tol, st.cmp) : numberAll(items2, st.tol, st.cmp);
      var nchg = 0, rows = '';
      items1.forEach(function (m, i) {
        var ch = r1.marks[i] !== r2.marks[i]; if (ch) nchg++;
        rows += '<tr' + (ch ? ' class="chg"' : '') + '><td>' + (i + 1) + '</td><td class="l">' + fmt(m.len) + '</td><td>' + (m.holes ? 'có lỗ thêm' : 'chuẩn') + '</td><td>' + chip(r1.marks[i]) + '</td><td class="l">' + fmt(items2[i].len) + (i === st.j - 1 ? ' ✎' : '') + '</td><td>' + chip(r2.marks[i]) + '</td></tr>';
      });
      box.innerHTML = '<div class="card"><div class="hd">Numbering 10 dầm H250 — thứ tự ưu tiên X nhỏ → Y nhỏ → Z nhỏ</div><div class="sc"><table><tr><th>Dầm</th><th>L1 (mm)</th><th>Lỗ</th><th>Mark 1</th><th>L2 (mm)</th><th>Mark 2</th></tr>' + rows + '</table></div>' +
        '<div class="cap">L1, Mark 1 = lần đánh số đầu; L2, Mark 2 = sau khi sửa. Dòng tô nền: dầm đổi mark ở lần 2. ✎ = dầm vừa sửa chiều dài. Mỗi dầm được so với dầm đầu tiên của nhóm.</div></div>';
      out('n1', r1.refs.length + ' mark');
      out('q1', counts(r1));
      out('n2', (new Set(r2.marks)).size + ' mark' + (st.mode === 'reuse' ? ' (số cũ được giữ nếu còn hợp lệ)' : ' (đánh lại từ đầu)'));
      out('q2', counts(r2));
      out('chg', nchg + ' / 10 dầm');
      out('rule', '|L − L đầu nhóm| ≤ ' + fmt(st.tol, 1) + ' mm' + (st.cmp ? ' và cùng bộ lỗ' : ', bỏ qua lỗ'));
      st.r1 = r1; st.r2 = r2; st.nchg = nchg;
    }
    render();
    el.__debug = function () { return st; };
  });
})();
