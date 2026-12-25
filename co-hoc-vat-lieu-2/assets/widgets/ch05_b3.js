/* ch05_b3.js — Máy tính trục đàn dẻo: cho γmax, T hoặc φ. */
(function () {
  'use strict';
  var TEN = { g: ['γ lớn nhất (×10⁻³)', 0, 60], T: ['Mômen T (kN·m)', 0, 500], f: ['Góc xoắn φ (độ)', 0, 720] };
  GeoWidget.register('ch05_b3', function (ui, el) {
    var dau = { r: 25, ri: 0, L: 1500, G: 80, ty: 150, cho: 'T', val: 4.6 }, st = Object.assign({}, dau), B, kq;
    var sel = ui.select({ label: 'Đại lượng đã biết', value: st.cho, options: [['T', 'Mômen xoắn T'], ['f', 'Góc xoắn φ'], ['g', 'Biến dạng γ lớn nhất']], onChange: function (v) {
      var q = tinh(); st.cho = v; st.val = +(v === 'T' ? q.T / 1e6 : v === 'f' ? XO.deg(q.k * st.L) : q.k * st.r * 1000).toFixed(3); iv.value = st.val; nhan(); ve(); } });
    var iv = ui.number({ label: 'Giá trị', min: 0, max: 720, value: st.val, onChange: function (v) { st.val = v; ve(); } });
    var nhan = function () { iv.parentNode.querySelector('label').textContent = TEN[st.cho][0]; };
    var g = ui.group('Trục và vật liệu'), o = {};
    [['r', 'Bán kính ngoài r (mm)', 5, 100], ['ri', 'Bán kính trong (mm)', 0, 99], ['L', 'Chiều dài L (mm)', 100, 10000], ['G', 'G (GPa)', 10, 210], ['ty', 'τ_ch (MPa)', 20, 600]].forEach(function (q) {
      o[q[0]] = ui.number({ label: q[1], min: q[2], max: q[3], value: st[q[0]], onChange: function (v) { st[q[0]] = v; ve(); } }, g);
    });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); sel.value = st.cho; iv.value = st.val; Object.keys(o).forEach(function (k) { o[k].value = st[k]; }); nhan(); ve(); }, 'btn secondary');
    var out = ui.readout([['s', 'Trạng thái'], ['m', 'T_ch ; T_gh (kN·m)'], ['T', 'Mômen T'], ['f', 'Góc xoắn φ'], ['g', 'γ lớn nhất'], ['ry', 'Lõi đàn hồi ρ_e']]);
    nhan();
    function tinh() {
      var ri = Math.min(st.ri, st.r - 1), G = st.G * 1000, lop = [{ ri: ri, ro: st.r, G: G, ty: st.ty }], d = XO.dd(st.r, st.ty, ri), k, qua = false;
      if (st.cho === 'g') k = st.val / 1000 / st.r;
      else if (st.cho === 'f') k = XO.rad(st.val) / st.L;
      else { var T = st.val * 1e6; if (T <= d.Ty) k = T / (G * XO.J(2 * st.r, 2 * ri)); else if (T < d.Tp * (1 - 1e-9)) k = XO.kTuT(T, lop); else { qua = true; k = st.ty / G / (ri || st.r / 20); } }
      var gch = st.ty / G, ry = k > 0 ? gch / k : Infinity;
      return { ri: ri, k: k, ry: ry, T: XO.lop(k, lop).T, d: d, qua: qua, gch: gch };
    }
    B = GeoWidget.board2d(ui, { bbox: [-6, 5.8, 7.4, -4.4], ratio: 0.78, maxH: 560, aria: 'Mặt cắt và phân bố ứng suất, biến dạng', hint: 'Gõ giá trị vào ô bên cạnh' });
    function ve() {
      kq = tinh();
      var tt = kq.qua ? 'T ≥ T_gh: trục không chịu nổi' : kq.ry >= st.r * (1 - 1e-9) ? 'Đàn hồi' : kq.ry > kq.ri ? 'Đàn dẻo' : 'Cả thành ống đã chảy';
      out('s', tt);
      out('m', CO.s(kq.d.Ty / 1e6, 3) + ' ; ' + CO.s(kq.d.Tp / 1e6, 3));
      out('T', kq.qua ? '—' : CO.s(kq.T / 1e6, 3) + ' kN·m');
      out('f', kq.qua ? '—' : CO.s(XO.deg(kq.k * st.L), 2) + '°');
      out('g', kq.qua ? '—' : CO.s(kq.k * st.r * 1000, 3) + ' ×10⁻³');
      out('ry', kq.qua ? '—' : kq.ry >= st.r ? 'toàn mặt cắt đàn hồi' : kq.ry > kq.ri ? CO.s(kq.ry, 2) + ' mm' : 'không còn lõi đàn hồi');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      kq = tinh();
      var ty = function () { return kq.qua ? 0.0001 : Math.min(1, kq.ry / st.r); };
      CH05.matCat(board, C, [-3.4, 1.2], 2.2, ty, function () { return kq.ri / st.r; });
      CO.text(board, [-3.4, 4.1], 'Mặt cắt (đỏ: đã chảy)', C.muted, { fontSize: 13 });
      var P = CH05.khung(board, C, { l: 0.6, r: 6.8, b: -1.3, t: 3.4, xmax: function () { return st.r; }, ymax: function () { return st.ty * 1.25; }, tx: 'ρ (mm)', ty: 'τ (MPa)' });
      P.duong(function () {
        var ri = kq.ri, G = st.G * 1000, p = [], i; for (i = 0; i <= 120; i++) { var x = ri + (st.r - ri) * i / 120; p.push([x, kq.qua ? st.ty : Math.min(st.ty, G * kq.k * x)]); } return p;
      }, C.orange, { width: 3 });
    }
    B.build(draw); ve(); CH05.giuKhung(ui, B, [-6, 5.8, 7.4, -4.4]);
    el.__debug = function () { return st; };
  });
})();
