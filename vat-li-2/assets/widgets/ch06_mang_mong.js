/* ch06_mang_mong.js — Giao thoa màng mỏng (tia tới gần vuông góc). Phản xạ ở mặt trên đổi pha π nếu n_màng > n_trên (=1, không khí);
   phản xạ ở mặt dưới đổi pha π nếu n_dưới > n_màng. Hiệu pha δ = 4πnt/λ + π·[số lần đổi pha lệch nhau]; cường độ phản xạ ∝ cos²(δ/2). */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var TP = 2 * Math.PI;
  function rgb(w) {
    var r = 0, g = 0, b = 0;
    if (w < 440) { r = -(w - 440) / 60; b = 1; } else if (w < 490) { g = (w - 440) / 50; b = 1; } else if (w < 510) { g = 1; b = -(w - 510) / 20; } else if (w < 580) { r = (w - 510) / 70; g = 1; } else if (w < 645) { r = 1; g = -(w - 645) / 65; } else { r = 1; }
    var k = w < 420 ? 0.35 + 0.65 * (w - 380) / 40 : w > 700 ? 0.35 + 0.65 * (780 - w) / 80 : 1;
    return 'rgb(' + Math.round(255 * r * k) + ',' + Math.round(255 * g * k) + ',' + Math.round(255 * b * k) + ')';
  }
  var PRE = [['xp', 'Màng xà phòng trong không khí (n = 1,33)'], ['cpx', 'Lớp chống phản xạ MgF₂ (1,38) trên kính (1,52)'], ['dau', 'Váng dầu (1,45) trên nước (1,33)']];
  var PV = { xp: [1.33, 1.00, 300], cpx: [1.38, 1.52, 100], dau: [1.45, 1.33, 300] };
  GeoWidget.register('ch06_mang_mong', function (ui, el) {
    var D0 = { nf: 1.33, ns: 1.0, t: 300, lam: 532 };
    var st = { nf: D0.nf, ns: D0.ns, t: D0.t, lam: D0.lam };
    function flipTop() { return st.nf > 1; }
    function flipBot() { return st.ns > st.nf; }
    function diff() { return flipTop() !== flipBot(); }                         // đổi pha lệch nhau
    function R(lam) { var d = 4 * Math.PI * st.nf * st.t / lam + (diff() ? Math.PI : 0); var c = Math.cos(d / 2); return c * c; }
    function lamList() {
      var a = [], opt = 2 * st.nf * st.t, m;
      for (m = diff() ? 0 : 1; m < 40; m++) { var l = opt / (m + (diff() ? 0.5 : 0)); if (l >= 380 && l <= 780) a.push(Math.round(l)); }
      return a;
    }
    var pre = ui.select({ label: 'Mẫu có sẵn', value: 'xp', options: PRE, onChange: function (x) { var p = PV[x]; st.nf = p[0]; st.ns = p[1]; st.t = p[2]; s1.set(st.nf); s2.set(st.ns); s3.set(st.t); B.build(draw); refresh(); } });
    var s1 = ui.slider({ label: 'Chiết suất màng n', min: 1.05, max: 2.5, step: 0.01, value: st.nf, decimals: 2, onInput: function (x) { st.nf = x; B.build(draw); refresh(); } });
    var s2 = ui.slider({ label: 'Chiết suất môi trường dưới màng', min: 1, max: 2, step: 0.01, value: st.ns, decimals: 2, onInput: function (x) { st.ns = x; B.build(draw); refresh(); } });
    var s3 = ui.slider({ label: 'Độ dày màng t', min: 50, max: 1200, step: 5, value: st.t, decimals: 0, unit: 'nm', onInput: function (x) { st.t = x; B.build(draw); refresh(); } });
    var s4 = ui.slider({ label: 'Bước sóng ánh sáng tới λ', min: 380, max: 780, step: 1, value: st.lam, decimals: 0, unit: 'nm', onInput: function (x) { st.lam = x; B.build(draw); refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.nf = D0.nf; st.ns = D0.ns; st.t = D0.t; st.lam = D0.lam; pre.value = 'xp'; s1.set(D0.nf); s2.set(D0.ns); s3.set(D0.t); s4.set(D0.lam); B.build(draw); refresh(); }, 'btn secondary');
    var out = ui.readout([['flip', 'Đổi pha π ở mặt trên ; mặt dưới'], ['lamf', 'Bước sóng trong màng λ/n'], ['opd', 'Hiệu đường đi quang 2nt'], ['q', '2nt / λ'], ['res', 'Kết quả tại λ đã chọn'], ['R', 'Cường độ phản xạ (cực đại = 1)'], ['list', 'λ phản xạ mạnh trong vùng nhìn thấy'], ['tmin', 'Độ dày nhỏ nhất (khác 0) làm tối λ']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 11.5, 21, -13.5], axis: false, grid: false, keepAspect: false, ratio: 0.62, aria: 'Hai tia phản xạ trên màng mỏng và đồ thị cường độ phản xạ theo bước sóng', hint: 'Trái: hai tia phản xạ giao thoa. Phải: cường độ phản xạ theo λ (nền là màu quang phổ); vạch đỏ là λ đang chọn' });
    function refresh() {
      out('flip', (flipTop() ? 'có' : 'không') + ' ; ' + (flipBot() ? 'có' : 'không'));
      out('lamf', f(st.lam / st.nf, 1) + ' nm');
      out('opd', f(2 * st.nf * st.t, 1) + ' nm');
      var q = 2 * st.nf * st.t / st.lam; out('q', f(q, 3));
      var r = R(st.lam);
      out('res', r > 0.97 ? 'giao thoa tăng cường: sáng nhất' : r < 0.03 ? 'giao thoa triệt tiêu: tối nhất' : 'trung gian');
      out('R', f(r, 3));
      var L = lamList(); out('list', L.length ? L.join('; ') + ' nm' : 'không có (ngoài vùng 380–780 nm)');
      out('tmin', f(diff() ? st.lam / (2 * st.nf) : st.lam / (4 * st.nf), 1) + ' nm');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var at = function (c, w, d) { return { strokeColor: c, strokeWidth: w, dash: d || 0, fixed: true, highlight: false }; };
      board.create('polygon', [[0, 3.2], [9, 3.2], [9, 0.8], [0, 0.8]], { fillColor: C.fillBlue, borders: { strokeColor: C.blue, strokeWidth: 2 }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('polygon', [[0, 0.8], [9, 0.8], [9, -4], [0, -4]], { fillColor: C.fillOrange, borders: { strokeWidth: 0 }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('text', [0.2, 9.8, 'không khí (n = 1)'], { color: C.text, fontSize: 12, fixed: true });
      board.create('text', [0.2, 1.6, function () { return 'màng: n = ' + f(st.nf, 2) + ', t = ' + f(st.t, 0) + ' nm'; }], { color: C.text, fontSize: 12, fixed: true });
      board.create('text', [0.2, -1.5, function () { return 'môi trường dưới: n = ' + f(st.ns, 2); }], { color: C.text, fontSize: 12, fixed: true });
      board.create('segment', [[0.5, 9.2], [3, 3.2]], at(C.orange, 3));
      board.create('segment', [[3, 3.2], [5.6, 9.2]], at(C.red, 3));
      board.create('segment', [[3, 3.2], [3.7, 0.8]], at(C.orange, 2, 2));
      board.create('segment', [[3.7, 0.8], [4.4, 3.2]], at(C.orange, 2, 2));
      board.create('segment', [[4.4, 3.2], [7, 9.2]], at(C.green, 3));
      board.create('text', [5.7, 9.2, 'tia 1 (phản xạ mặt trên)'], { color: C.red, fontSize: 11, fixed: true });
      board.create('text', [7.1, 7.2, 'tia 2'], { color: C.green, fontSize: 11, fixed: true });
      board.create('text', [3.4, 4.4, flipTop() ? 'đổi pha π' : 'không đổi pha'], { color: C.red, fontSize: 11, fixed: true });
      board.create('text', [4.0, -0.4, flipBot() ? 'đổi pha π' : 'không đổi pha'], { color: C.green, fontSize: 11, fixed: true });
      var gx0 = 11, gx1 = 20.5, gy = -9, gh = 8, X = function (l) { return gx0 + (l - 380) / 400 * (gx1 - gx0); };
      for (var w = 380; w < 780; w += 10) board.create('polygon', [[X(w), gy], [X(w + 10), gy], [X(w + 10), gy + gh], [X(w), gy + gh]], { fillColor: rgb(w + 5), fillOpacity: 0.35, borders: { strokeWidth: 0 }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('segment', [[gx0, gy], [gx1, gy]], at(C.muted, 1.5));
      board.create('curve', [function (x) { return x; }, function (x) { return gy + gh * R(380 + (x - gx0) / (gx1 - gx0) * 400); }, gx0, gx1], { strokeColor: C.text, strokeWidth: 3, fixed: true, highlight: false, numberPoints: 400 });
      board.create('segment', [[X(st.lam), gy], [X(st.lam), gy + gh + 0.5]], at(C.red, 2.5));
      board.create('point', [X(st.lam), gy + gh * R(st.lam)], { size: 5, color: C.red, name: '', fixed: true, highlight: false });
      board.create('text', [gx0, gy - 1.3, '380 nm'], { color: C.muted, fontSize: 11, fixed: true });
      board.create('text', [gx1 - 2, gy - 1.3, '780 nm'], { color: C.muted, fontSize: 11, fixed: true });
      board.create('text', [gx0, gy + gh + 1.3, 'cường độ phản xạ theo λ'], { color: C.text, fontSize: 12, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { nf: st.nf, ns: st.ns, t: st.t, lam: st.lam, diff: diff(), R: R(st.lam), list: lamList() }; };
  });
})();
