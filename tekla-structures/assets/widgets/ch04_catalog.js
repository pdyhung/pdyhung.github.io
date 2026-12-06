/* ch04_catalog.js — Mô phỏng Component catalog (Ctrl+F): tìm theo từ khóa, chọn liên kết, thứ tự click (main → secondary), tên Save as,
   nhập đường kính bu lông + tolerance → đường kính lỗ, khoảng cách tối thiểu 1,5d / 2,5d. HTML thuần, dùng màu CSS var để chạy giao diện tối. */
(function () {
  'use strict';
  var CSS = '.c4c{padding:12px;color:var(--text);font-size:14px}.c4c .card{border:1px solid var(--border);border-radius:10px;background:var(--surface);overflow:hidden}' +
    '.c4c .hd{padding:6px 10px;background:var(--surface-2);border-bottom:1px solid var(--border);font-weight:700}' +
    '.c4c .srch{display:flex;gap:6px;align-items:center;padding:8px 10px;border-bottom:1px solid var(--border)}' +
    '.c4c .srch .box{flex:1;border:1px solid var(--border);border-radius:6px;padding:3px 8px;font-family:Consolas,monospace;background:var(--surface-2)}' +
    '.c4c .res{display:block;width:100%;text-align:left;border:0;border-bottom:1px solid var(--border);background:transparent;color:var(--text);padding:6px 10px;cursor:pointer;font:inherit}' +
    '.c4c .res:hover{background:var(--surface-2)}.c4c .res.on{background:var(--accent-soft);font-weight:700}' +
    '.c4c .res b{font-family:Consolas,monospace;margin-right:6px}.c4c .more{padding:5px 10px;color:var(--muted);font-size:12.5px}' +
    '.c4c ol{margin:6px 0 0 18px;padding:0}.c4c .pick{padding:8px 10px}.c4c .save{font-family:Consolas,monospace;font-weight:700;border:1px dashed var(--border);border-radius:6px;padding:1px 8px;background:var(--surface-2)}' +
    '.c4c .cap{color:var(--muted);font-size:12.5px}';
  function addCss() { if (document.getElementById('c4c-css')) return; var s = document.createElement('style'); s.id = 'c4c-css'; s.textContent = CSS; document.head.appendChild(s); }
  var CAT = [
    { n: '1042', kw: ['base plate', 'column'], name: 'Base plate (bản đế chân cột, có bu lông neo)', picks: ['Chọn CỘT (phần tử chính). Cần thì bấm thêm điểm đặt chân cột.'], tabs: 'Picture · Plate · Parts · Bolts · Anchor rod', def: 'H300' },
    { n: '144', kw: ['beam to column'], name: 'Dầm vào CÁNH cột bằng bản mã đầu (end plate)', picks: ['Chọn CỘT (phần tử chính)', 'Chọn DẦM (phần tử phụ)'], tabs: 'Picture · Plate · Bolts', def: 'H250' },
    { n: '187', kw: ['beam to column'], name: 'Dầm vào BỤNG cột bằng bản mã (shear plate) + sườn tăng cứng', picks: ['Chọn CỘT (phần tử chính)', 'Chọn DẦM (phần tử phụ)'], tabs: 'Picture · Plate · Parameters · Stiffener · Bolts', def: 'H250' },
    { n: '185', kw: ['beam to beam'], name: 'Dầm phụ vào dầm chính bằng bản mã', picks: ['Chọn DẦM CHÍNH (phần tử đỡ, đi liền qua)', 'Chọn DẦM PHỤ (phần tử được đỡ)'], tabs: 'Picture · Plate · Parameters · Stiffener · Bolts', def: 'H250' }
  ];
  function model(p) {
    var hole = p.d + p.tol;
    return { hole: hole, minEdge: 1.5 * p.d, minSp: 2.5 * p.d, name: p.comp + '-' + p.prof };
  }
  window.CH04_CATALOG = model;
  GeoWidget.register('ch04_catalog', function (ui, el) {
    addCss(); var TK = window.TK, f = function (x, d) { return String(+(+x).toFixed(d == null ? 1 : d)).replace('.', ','); };
    var st = { kw: el.getAttribute('data-kw') || 'base plate', comp: el.getAttribute('data-comp') || '1042', prof: 'H300', d: 24, tol: 2 };
    var selKw = ui.select({ label: 'Gõ vào ô Search', value: st.kw, options: [['base plate', 'base plate'], ['beam to column', 'beam to column'], ['beam to beam', 'beam to beam']], onChange: function (v) {
      st.kw = v; var hits = CAT.filter(function (c) { return c.kw.indexOf(v) >= 0; }); if (!hits.some(function (c) { return c.n === st.comp; })) st.comp = hits[0].n; setDefProf(); render(); } });
    var selProf = ui.select({ label: 'Tiết diện đang nối (để đặt tên Save as)', value: st.prof, options: [['H300', 'H300'], ['H350', 'H350'], ['H250', 'H250']], onChange: function (v) { st.prof = v; render(); } });
    var g = ui.group('Bu lông của liên kết (mm)');
    var nd = ui.number({ label: 'Đường kính bu lông d', value: st.d, min: 8, max: 48, step: 2, onChange: function (v) { st.d = v; render(); } }, g);
    var nt = ui.number({ label: 'Tolerance (độ rơ)', value: st.tol, min: 0, max: 6, step: 1, onChange: function (v) { st.tol = v; render(); } }, g);
    var row = ui.row(); ui.button(row, '↺ Đặt lại', function () { st.kw = 'base plate'; st.comp = '1042'; st.prof = 'H300'; st.d = 24; st.tol = 2; selKw.value = st.kw; selProf.value = st.prof; nd.value = 24; nt.value = 2; render(); }, 'btn secondary');
    var out = ui.readout([['comp', 'Liên kết đang chọn'], ['picks', 'Số lần click chọn phần tử'], ['save', 'Tên Save as'], ['hole', 'Đường kính lỗ = d + tolerance'], ['edge', 'Tim bu lông → mép, tối thiểu 1,5d'], ['sp', 'Giữa hai bu lông, tối thiểu 2,5d'], ['keys', 'Phím tắt thường dùng']]);
    var box = document.createElement('div'); box.className = 'c4c'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0';
    function setDefProf() { var c = CAT.filter(function (x) { return x.n === st.comp; })[0]; st.prof = c.def; selProf.value = st.prof; }
    function render() {
      var hits = CAT.filter(function (c) { return c.kw.indexOf(st.kw) >= 0; }), cur = CAT.filter(function (c) { return c.n === st.comp; })[0], M = model({ comp: st.comp, prof: st.prof, d: st.d, tol: st.tol });
      box.innerHTML = '<div class="card"><div class="hd">Applications &amp; components (Ctrl+F) ▸ Steel</div>' +
        '<div class="srch"><span class="cap">Search</span><span class="box">' + st.kw + '</span></div>' +
        hits.map(function (c) { return '<button type="button" class="res' + (c.n === st.comp ? ' on' : '') + '" data-n="' + c.n + '"><b>' + c.n + '</b>' + c.name + '</button>'; }).join('') +
        '<div class="more">… (catalog thật còn nhiều liên kết khác; cứ chọn liên kết GIỐNG bản vẽ nhất rồi sửa thông số)</div>' +
        '<div class="pick"><b>Thứ tự thao tác với ' + cur.n + ':</b><ol><li>Bấm vào ' + cur.n + ' trong catalog.</li>' + cur.picks.map(function (p) { return '<li>' + p + '</li>'; }).join('') +
        '</ol><div class="cap" style="margin-top:6px">Xong xuất hiện biểu tượng nón xanh (component symbol). Nhấp đúp vào liên kết để mở các tab: ' + cur.tabs + '.</div>' +
        '<div style="margin-top:6px">Save as: <span class="save">' + M.name + '</span> → Save</div></div></div>';
      [].forEach.call(box.querySelectorAll('.res'), function (b) { b.addEventListener('click', function () { st.comp = b.getAttribute('data-n'); setDefProf(); render(); }); });
      out('comp', cur.n + ' — ' + cur.name);
      out('picks', cur.picks.length + ' (' + (cur.picks.length === 1 ? 'cột' : 'chính → phụ') + ')');
      out('save', M.name);
      out('hole', 'Ø' + f(M.hole, 0) + ' (bu lông M' + f(st.d, 0) + ')');
      out('edge', f(M.minEdge, 1) + ' mm');
      out('sp', f(M.minSp, 1) + ' mm');
      out('keys', 'Alt+M / Alt+A / Alt+O (Modify / Apply / OK), D (đo bu lông)');
    }
    render();
    el.__debug = function () { return { st: st, M: model({ comp: st.comp, prof: st.prof, d: st.d, tol: st.tol }) }; };
  });
})();
