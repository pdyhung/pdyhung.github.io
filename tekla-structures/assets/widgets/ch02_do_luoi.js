/* ch02_do_luoi.js — Sửa lưới (Modify khác Create) và đo khoảng cách F / H / V giữa hai nút lưới. HTML/SVG thuần. */
(function () {
  'use strict';
  var CSS = '.c2d{padding:12px;color:var(--text);font-size:14px}.c2d svg{width:100%;height:auto;display:block;max-height:420px}.c2d .cap{font-size:12.5px;color:var(--muted);margin-top:4px}' +
    '.c2d .warn{color:#c92a2a;font-weight:700}.c2d .okc{color:#2b8a3e;font-weight:700}';
  function addCss() { if (document.getElementById('c2d-css')) return; var s = document.createElement('style'); s.id = 'c2d-css'; s.textContent = CSS; document.head.appendChild(s); }
  var f = function (x, d) { return String(+(+x).toFixed(d == null ? 0 : d)).replace('-', '−').replace('.', ','); };
  GeoWidget.register('ch02_do_luoi', function (ui, el) {
    addCss();
    var st = { dxa: 3000, dxb: 3000, dya: 3000, dyb: 3000, ext: 1000, sets: 1, p1: 'A1', p2: 'C3', mode: 'F' };
    var names = []; ['A', 'B', 'C'].forEach(function (c) { ['1', '2', '3'].forEach(function (n) { names.push([c + n, c.charCodeAt(0) - 65, +n - 1]); }); });
    var gd = ui.group('Coordinates (mm) — nhập khoảng cách liên tiếp');
    function num(label, key, min, max) { return ui.number({ label: label, value: st[key], min: min, max: max, step: 100, onChange: function (v) { st[key] = v; render(); } }, gd); }
    var ia = num('X: A→B', 'dxa', 500, 20000), ib = num('X: B→C', 'dxb', 500, 20000), ic = num('Y: 1→2', 'dya', 500, 20000), id = num('Y: 2→3', 'dyb', 500, 20000);
    var ge = ui.group('Line extension');
    ui.number({ label: 'Độ vươn (mm)', value: st.ext, min: 0, max: 5000, step: 100, onChange: function (v) { st.ext = v; render(); } }, ge);
    var gb = ui.row('Nút bấm trong hộp thoại Grid');
    ui.button(gb, 'Create (tạo lưới mới)', function () { st.sets++; render(); }, 'btn secondary');
    ui.button(gb, 'Modify (sửa lưới đang chọn)', function () { st.sets = 1; render(); }, 'btn');
    var opts = names.map(function (n) { return [n[0], n[0]]; });
    ui.select({ label: 'Kiểu đo', value: st.mode, options: [['F', 'F — Distance (đo chéo)'], ['H', 'H — Horizontal distance'], ['V', 'V — Vertical distance']], onChange: function (v) { st.mode = v; render(); } });
    ui.select({ label: 'Điểm thứ nhất', value: st.p1, options: opts, onChange: function (v) { st.p1 = v; render(); } });
    ui.select({ label: 'Điểm thứ hai', value: st.p2, options: opts, onChange: function (v) { st.p2 = v; render(); } });
    var out = ui.readout([['xs', 'Vị trí tuyệt đối X'], ['ys', 'Vị trí tuyệt đối Y'], ['sets', 'Số bộ lưới đã tạo'], ['lines', 'Số đường lưới (X + Y)'], ['dx', 'Chênh theo X (H)'], ['dy', 'Chênh theo Y (V)'], ['d', 'Khoảng cách F (chéo)'], ['res', 'Giá trị lệnh đang chọn']]);
    var box = document.createElement('div'); box.className = 'c2d'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0';
    var cur = null;
    function render() {
      var X = [0, st.dxa, st.dxa + st.dxb], Y = [0, st.dya, st.dya + st.dyb];
      var W = X[2], H = Y[2], e = st.ext, mg = Math.max(W, H) * 0.12 + e;
      var vw = 360, vh = 300, sc = Math.min((vw - 70) / (W + 2 * e), (vh - 70) / (H + 2 * e));
      var ox = (vw - W * sc) / 2, oy = vh - (vh - H * sc) / 2;
      function sx(x) { return ox + x * sc; } function sy(y) { return oy - y * sc; }
      var s = '<svg viewBox="0 0 ' + vw + ' ' + vh + '" role="img" aria-label="Lưới 3 x 3 và đường đo">';
      var lx = ['A', 'B', 'C'], ly = ['1', '2', '3'];
      X.forEach(function (x, i) {
        s += '<line x1="' + sx(x) + '" y1="' + sy(-e) + '" x2="' + sx(x) + '" y2="' + sy(H + e) + '" stroke="#1f6feb" stroke-dasharray="6 4" stroke-width="1.4"/>';
        s += '<text x="' + sx(x) + '" y="' + (sy(-e) + 16) + '" font-size="13" text-anchor="middle" fill="currentColor" font-weight="700">' + lx[i] + (st.sets > 1 ? ' ×' + st.sets : '') + '</text>';
      });
      Y.forEach(function (y, j) {
        s += '<line x1="' + sx(-e) + '" y1="' + sy(y) + '" x2="' + sx(W + e) + '" y2="' + sy(y) + '" stroke="#1f6feb" stroke-dasharray="6 4" stroke-width="1.4"/>';
        s += '<text x="' + (sx(-e) - 8) + '" y="' + (sy(y) + 4) + '" font-size="13" text-anchor="end" fill="currentColor" font-weight="700">' + ly[j] + '</text>';
      });
      var a = names.filter(function (n) { return n[0] === st.p1; })[0], b = names.filter(function (n) { return n[0] === st.p2; })[0];
      var ax = X[a[1]], ay = Y[a[2]], bx = X[b[1]], by = Y[b[2]];
      var dx = Math.abs(bx - ax), dy = Math.abs(by - ay), d = Math.hypot(dx, dy);
      var res = st.mode === 'F' ? d : st.mode === 'H' ? dx : dy;
      var qx = st.mode === 'H' ? bx : st.mode === 'V' ? ax : bx, qy = st.mode === 'H' ? ay : st.mode === 'V' ? by : by;
      if (st.mode === 'F') s += '<line x1="' + sx(ax) + '" y1="' + sy(ay) + '" x2="' + sx(bx) + '" y2="' + sy(by) + '" stroke="#e8590c" stroke-width="2.5"/>';
      else if (st.mode === 'H') s += '<line x1="' + sx(ax) + '" y1="' + sy(ay) + '" x2="' + sx(bx) + '" y2="' + sy(ay) + '" stroke="#e8590c" stroke-width="2.5"/>';
      else s += '<line x1="' + sx(ax) + '" y1="' + sy(ay) + '" x2="' + sx(ax) + '" y2="' + sy(by) + '" stroke="#e8590c" stroke-width="2.5"/>';
      [[ax, ay], [bx, by]].forEach(function (p) { s += '<circle cx="' + sx(p[0]) + '" cy="' + sy(p[1]) + '" r="5" fill="#e8590c"/>'; });
      var mx = st.mode === 'V' ? ax : (ax + bx) / 2, my = st.mode === 'H' ? ay : (ay + by) / 2;
      s += '<text x="' + (sx(mx) + 8) + '" y="' + (sy(my) - 8) + '" font-size="13" font-weight="700" fill="#e8590c">' + f(res, 0) + '</text>';
      s += '</svg>';
      box.innerHTML = s + '<div class="cap">' + (st.sets > 1 ? '<span class="warn">Bạn đã bấm Create ' + st.sets + ' lần: ' + st.sets + ' bộ lưới chồng khít nhau. Chọn đường lưới rồi bấm Modify để về 1 bộ.</span>' : '<span class="okc">1 bộ lưới (đúng khi dùng Modify).</span>') + ' Đường cam là kết quả lệnh ' + st.mode + '.</div>';
      out('xs', X.join('; ')); out('ys', Y.join('; '));
      out('sets', String(st.sets)); out('lines', String(st.sets * 6));
      out('dx', f(dx, 0) + ' mm'); out('dy', f(dy, 0) + ' mm'); out('d', f(d, 1) + ' mm'); out('res', st.mode + ' = ' + f(res, 1) + ' mm');
      cur = { X: X, Y: Y, dx: dx, dy: dy, d: d, res: res };
    }
    render();
    el.__debug = function () { return { st: st, cur: cur }; };
  });
})();
