/* ch03_array.js — Bài 2: Array tuyến tính (Number gồm bản gốc; Move To: 2nd / Last) và Copy Multiple. HTML/SVG thuần. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  function f(x, d) { return (+(+x).toFixed(d == null ? 0 : d)).toString().replace('-', '−').replace('.', ','); }
  GeoWidget.register('ch03_array', function (ui, el) {
    var st = { cmd: el.getAttribute('data-cmd') || 'array', n: +(el.getAttribute('data-n') || 5), d: +(el.getAttribute('data-d') || 3600), to: el.getAttribute('data-to') || '2nd', grp: false };
    var g1 = ui.group('Thông số lệnh (nhập số)');
    RVT.selectIn(ui, { label: 'Lệnh', value: st.cmd, options: [['array', 'Array (AR), Linear'], ['copy', 'Copy (CO), Multiple']], onChange: function (v) { st.cmd = v; refresh(); } }, g1);
    var nN = ui.number({ label: 'Number (Array gồm bản gốc)', value: st.n, min: 1, max: 12, step: 1, onChange: function (v) { st.n = Math.max(1, Math.min(12, Math.round(v))); nN.value = st.n; refresh(); } }, g1);
    ui.number({ label: 'Khoảng cách d (mm)', value: st.d, min: 100, max: 20000, step: 100, onChange: function (v) { st.d = v; refresh(); } }, g1);
    RVT.selectIn(ui, { label: 'Move To (Array)', value: st.to, options: [['2nd', '2nd: d là khoảng cách giữa hai bản liền kề'], ['last', 'Last: d là khoảng cách từ bản đầu đến bản cuối']], onChange: function (v) { st.to = v; refresh(); } }, g1);
    ui.checkbox('Group and Associate', false, function (v) { st.grp = v; refresh(); }, g1);
    var out = ui.readout([['step', 'Bước giữa hai bản liền kề'], ['span', 'Từ bản đầu đến bản cuối'], ['cnt', 'Số đối tượng sau lệnh'], ['pos', 'Vị trí các bản (mm từ bản gốc)'], ['grp', 'Nhóm']]);
    var box = document.createElement('div'); box.style.cssText = 'padding:8px;color:var(--text)'; ui.stage.appendChild(box);
    function pos() {
      var p = [], i;
      if (st.cmd === 'copy') { for (i = 0; i <= st.n; i++) p.push(i * st.d); return p; }
      var step = st.to === 'last' ? (st.n > 1 ? st.d / (st.n - 1) : 0) : st.d;
      for (i = 0; i < st.n; i++) p.push(i * step); return p;
    }
    function mk(t, a, parent) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); if (parent) parent.appendChild(e); return e; }
    function refresh() {
      var p = pos(), n = p.length, span = p[n - 1], step = n > 1 ? p[1] - p[0] : 0;
      out('step', f(step, 1) + ' mm'); out('span', f(span, 1) + ' mm');
      out('cnt', n + ' (gồm bản gốc; thêm ' + (n - 1) + ' bản mới)');
      out('pos', p.map(function (x) { return f(x, 0); }).join('; '));
      out('grp', st.cmd === 'array' ? (st.grp ? 'Tạo 1 Group (sửa lại số lượng bằng Edit Group)' : 'Không nhóm: các bản độc lập') : 'Không áp dụng cho Copy');
      box.innerHTML = '';
      var W = 640, H = 230, m = 50, sc = (W - 2 * m) / Math.max(span, 1);
      var svg = mk('svg', { viewBox: '0 0 ' + W + ' ' + H, width: '100%', role: 'img', 'aria-label': 'Các bản sao dọc theo trục' }, box);
      svg.style.cssText = 'display:block;max-width:100%;height:auto;font:16px system-ui,sans-serif';
      p.forEach(function (x, i) {
        var X = m + x * sc;
        mk('line', { x1: X, y1: 40, x2: X, y2: 170, stroke: '#1f6feb', 'stroke-dasharray': '6 4', 'stroke-width': 1.2 }, svg);
        var r = mk('rect', { x: X - 9, y: 95, width: 18, height: 18, fill: i === 0 ? '#f08c00' : '#7aa2d6', stroke: 'var(--text)', 'stroke-width': 1.2 }, svg);
        var t = mk('text', { x: X, y: 32, 'text-anchor': 'middle', fill: 'var(--text)' }, svg); t.textContent = i === 0 ? 'gốc' : String(i + 1);
        if (i > 0 && st.n <= 8) { var tt = mk('text', { x: (m + p[i - 1] * sc + X) / 2, y: 142, 'text-anchor': 'middle', fill: 'var(--muted)', 'font-size': 14 }, svg); tt.textContent = f(p[i] - p[i - 1], 0); }
      });
      mk('line', { x1: m, y1: 195, x2: m + span * sc, y2: 195, stroke: 'var(--text)', 'stroke-width': 1.5 }, svg);
      mk('line', { x1: m, y1: 188, x2: m, y2: 202, stroke: 'var(--text)', 'stroke-width': 1.5 }, svg);
      mk('line', { x1: m + span * sc, y1: 188, x2: m + span * sc, y2: 202, stroke: 'var(--text)', 'stroke-width': 1.5 }, svg);
      var tl = mk('text', { x: W / 2, y: 218, 'text-anchor': 'middle', fill: 'var(--text)' }, svg); tl.textContent = 'Tổng: ' + f(span, 0) + ' mm';
    }
    refresh();
    el.__debug = function () { return { st: st, pos: pos() }; };
  });
})();
