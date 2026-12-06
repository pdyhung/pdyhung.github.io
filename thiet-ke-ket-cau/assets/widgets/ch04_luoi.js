/* ch04_luoi.js - Chia luoi san (Floor Auto Mesh, Cookie Cut) va diaphragm cung: so phan tu, nut, ty le canh */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  GeoWidget.register('ch04_luoi', function (ui, el) {
    var st = { a: 4, b: 5.5, m: 1, q: 11.5, rig: true };
    var g = ui.group('Ô sàn và lưới');
    ui.number({ label: 'Cạnh a (m)', value: st.a, min: 1, max: 12, step: 0.1, onChange: function (v) { st.a = v; draw(); } }, g);
    ui.number({ label: 'Cạnh b (m)', value: st.b, min: 1, max: 12, step: 0.1, onChange: function (v) { st.b = v; draw(); } }, g);
    ui.slider({ label: 'Cạnh lưới tối đa (m)', min: 0.25, max: 3, step: 0.05, value: st.m, decimals: 2, onInput: function (v) { st.m = v; draw(); } });
    ui.number({ label: 'Tải q (kN/m²)', value: st.q, min: 1, max: 30, step: 0.5, onChange: function (v) { st.q = v; draw(); } }, g);
    ui.checkbox('Sàn tuyệt đối cứng (Rigid Diaphragm)', st.rig, function (v) { st.rig = v; draw(); });
    var out = ui.readout([['nx', 'Chia theo a × b'], ['n', 'Số phần tử shell'], ['j', 'Số nút'], ['e', 'Cạnh phần tử thực'], ['ar', 'Tỉ lệ cạnh'], ['R', 'Tải mỗi nút trong (kN)'], ['d', 'Bậc tự do ngang']]);
    function calc() {
      var nx = Math.max(1, Math.ceil(st.a / st.m - 1e-9)), ny = Math.max(1, Math.ceil(st.b / st.m - 1e-9));
      var ex = st.a / nx, ey = st.b / ny;
      return { nx: nx, ny: ny, n: nx * ny, j: (nx + 1) * (ny + 1), ex: ex, ey: ey, ar: Math.max(ex, ey) / Math.min(ex, ey), R: st.q * ex * ey };
    }
    function draw() {
      var c = calc(), sc = Math.min(340 / st.b, 240 / st.a), ox = 40, oy = 20, s = '<svg viewBox="0 0 420 300" style="width:100%;height:auto;max-height:340px;font:12px sans-serif" role="img">';
      s += '<rect x="' + ox + '" y="' + oy + '" width="' + (st.b * sc) + '" height="' + (st.a * sc) + '" fill="var(--accent,#2f6fdb)" fill-opacity="0.12" stroke="var(--text)"/>';
      for (var i = 1; i < c.nx; i++) s += '<line x1="' + ox + '" x2="' + (ox + st.b * sc) + '" y1="' + (oy + i * c.ex * sc) + '" y2="' + (oy + i * c.ex * sc) + '" stroke="var(--muted)"/>';
      for (var k = 1; k < c.ny; k++) s += '<line y1="' + oy + '" y2="' + (oy + st.a * sc) + '" x1="' + (ox + k * c.ey * sc) + '" x2="' + (ox + k * c.ey * sc) + '" stroke="var(--muted)"/>';
      if (c.j <= 400) for (var p = 0; p <= c.nx; p++) for (var q = 0; q <= c.ny; q++) s += '<circle cx="' + (ox + q * c.ey * sc) + '" cy="' + (oy + p * c.ex * sc) + '" r="2" fill="var(--text)"/>';
      s += '<text x="' + ox + '" y="' + (oy + st.a * sc + 18) + '" fill="var(--text)">' + (st.rig ? 'Rigid: mọi nút cùng dịch ngang và xoay quanh tâm khối lượng' : 'Semi-rigid: sàn biến dạng trong mặt phẳng') + '</text></svg>';
      ui.stage.innerHTML = s;
      out('nx', c.nx + ' × ' + c.ny); out('n', c.n); out('j', c.j); out('e', f(c.ex) + ' × ' + f(c.ey) + ' m'); out('ar', f(c.ar));
      out('R', f(c.R, 1)); out('d', st.rig ? '3 (Ux, Uy, Rz) cho cả sàn' : '2 mỗi nút (Ux, Uy)');
    }
    draw();
    el.__debug = function () { return { st: st, c: calc() }; };
  });
})();
