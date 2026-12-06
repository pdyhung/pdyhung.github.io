/* ch04_tai_san.js - Tinh tai hoan thien SDL = tong(gamma*t) va tai tuong q = g_tuong*h (kG/m2 -> kN/m2) */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 1 : d).replace('.', ','); };
  var G = 9.81 / 1000;
  var PRE = {
    lau: ['Sàn lầu 1-2-3 (granite + trần giả)', [[10, 2000], [35, 1800], [0, 0], [0, 0]], 50],
    vs: ['Sàn vệ sinh / hồ bơi lầu', [[10, 2000], [35, 1800], [50, 1600], [0, 0]], 50],
    ham: ['Sàn tầng hầm', [[10, 2000], [35, 1800], [50, 1600], [50, 1400]], 0],
    thuong: ['Sân thượng (gạch nem chống nóng)', [[100, 1500], [55, 1800], [0, 0], [0, 0]], 50],
    thang: ['Cầu thang (đá mài + bậc gạch)', [[15, 2000], [150, 1800], [40, 1800], [0, 0]], 0]
  };
  var WALL = { 100: [180, 'tường 100 (gạch ống)'], 200: [330, 'tường 200 (gạch ống)'], 300: [480, 'tường 300 (gạch ống)'] };
  GeoWidget.register('ch04_tai_san', function (ui, el) {
    var st = { p: 'lau', L: [[10, 2000], [35, 1800], [0, 0], [0, 0]], extra: 50, wt: 200, hw: 3.3, hb: 0.4, hn: 1.1 };
    var gp = ui.select({ label: 'Cấu tạo mẫu', value: st.p, options: Object.keys(PRE).map(function (k) { return [k, PRE[k][0]]; }), onChange: function (v) { load(v); } });
    var g1 = ui.group('Các lớp: bề dày t (mm), trọng lượng riêng γ (kG/m³)');
    var inp = [];
    for (var i = 0; i < 4; i++) (function (i) {
      inp.push([
        ui.number({ label: 'Lớp ' + (i + 1) + ' t', value: st.L[i][0], min: 0, max: 400, step: 1, onChange: function (v) { st.L[i][0] = v; calc(); } }, g1),
        ui.number({ label: 'Lớp ' + (i + 1) + ' γ', value: st.L[i][1], min: 0, max: 3000, step: 10, onChange: function (v) { st.L[i][1] = v; calc(); } }, g1)
      ]);
    })(i);
    var g2 = ui.group('Trần giả, thiết bị và tường');
    var ie = ui.number({ label: 'Trần/thiết bị (kG/m²)', value: st.extra, min: 0, max: 300, step: 5, onChange: function (v) { st.extra = v; calc(); } }, g2);
    ui.select({ label: 'Loại tường', value: '200', options: [['100', 'Tường 100'], ['200', 'Tường 200'], ['300', 'Tường 300']], onChange: function (v) { st.wt = +v; calc(); } });
    ui.number({ label: 'Cao tầng (m)', value: st.hw, min: 2, max: 6, step: 0.1, onChange: function (v) { st.hw = v; calc(); } }, g2);
    ui.number({ label: 'Cao dầm trên (m)', value: st.hb, min: 0, max: 1, step: 0.05, onChange: function (v) { st.hb = v; calc(); } }, g2);
    var g3 = ui.group('Hồ bơi: hoạt tải = max(người, nước)');
    ui.number({ label: 'Cao mực nước h (m)', value: st.hn, min: 0, max: 3, step: 0.1, onChange: function (v) { st.hn = v; calc(); } }, g3);
    var out = ui.readout([['pw', 'Áp lực nước 10·h'], ['ll', 'Hoạt tải hồ bơi lấy'], ['sdl', 'SDL tiêu chuẩn'], ['sdlk', 'SDL (kN/m²)'], ['hw', 'Chiều cao tường nhập'], ['qw', 'Tải tường (kG/m)'], ['qwk', 'Tải tường (kN/m)'], ['qr', 'Làm tròn dùng trong ETABS']]);
    function load(k) {
      st.p = k; var P = PRE[k];
      for (var i = 0; i < 4; i++) { st.L[i] = P[1][i].slice(); inp[i][0].value = st.L[i][0]; inp[i][1].value = st.L[i][1]; }
      st.extra = P[2]; ie.value = st.extra; calc();
    }
    function calc() {
      var sum = 0, rows = [];
      st.L.forEach(function (l, i) { var q = l[0] * l[1] * 0.001; sum += q; rows.push(q); });
      var tot = sum + st.extra, h = st.hw - st.hb, q = WALL[st.wt][0] * h;
      var maxq = Math.max.apply(null, rows.concat([st.extra, 1]));
      var s = '<svg viewBox="0 0 420 260" style="width:100%;height:auto;max-height:340px;font:12px sans-serif" role="img">';
      rows.concat([st.extra]).forEach(function (v, i) {
        var w = 220 * v / Math.max(maxq, 1), y = 20 + i * 36;
        s += '<text x="8" y="' + (y + 16) + '" fill="var(--text)">' + (i < 4 ? 'Lớp ' + (i + 1) : 'Trần/TB') + '</text>';
        s += '<rect x="70" y="' + y + '" width="' + w + '" height="22" fill="var(--accent,#2f6fdb)" fill-opacity="0.45" stroke="var(--accent,#2f6fdb)"/>';
        s += '<text x="' + (76 + w) + '" y="' + (y + 16) + '" fill="var(--text)">' + f(v, 1) + ' kG/m²</text>';
      });
      s += '<text x="8" y="240" fill="var(--text)" font-weight="bold">Tổng SDL = ' + f(tot, 1) + ' kG/m² = ' + f(tot * G, 2) + ' kN/m²</text></svg>';
      ui.stage.innerHTML = s;
      out('sdl', f(tot, 1) + ' kG/m²'); out('sdlk', f(tot * G, 2) + ' kN/m² (≈ ' + f(tot / 100, 2) + ' khi chia 100)');
      var pw = 10 * st.hn; out('pw', f(pw, 2) + ' kN/m² (người: 2,00)'); out('ll', f(Math.max(pw, 2), 2) + ' kN/m² - ' + (pw > 2 ? 'nước' : 'người'));
      out('hw', f(h, 2) + ' m'); out('qw', f(q, 0) + ' kG/m'); out('qwk', f(q * G, 2) + ' kN/m'); out('qr', 'tường ' + st.wt + ': ' + f(Math.round(q / 100), 0) + ' kN/m (chia 100, làm tròn)');
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
