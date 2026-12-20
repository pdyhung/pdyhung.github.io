(function () {
  'use strict';
  /* Xà gồ chữ C cán nguội trên mái dốc: uốn xiên theo hai phương. q phân ra q_x = q cos α (vuông góc mái) và q_y = q sin α (dọc mái);
     M_x = q_x B²/8; M_y = q_y B²/8 (không thanh căng), q_y B²/32 (1 thanh căng giữa nhịp), q_y B²/90 (2 thanh căng ở 1/3 nhịp).
     σ = M_x/W_x + M_y/W_y ≤ f γ_c; độ võng do q_x tiêu chuẩn ≤ B/200 (minh họa). cfg: {"al":10,"B":6,"a":1.5,"g":0.15,"p":0.3,"r":1,"sec":0,"n":8} */
  GeoWidget.register('ch01_xa_go', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var L1 = GeoWidget.ch01, f = 210, E = 2.1e8;
    var D0 = { al: cfg.al != null ? cfg.al : 10, B: cfg.B || 6, a: cfg.a || 1.5, g: cfg.g || 0.15, p: cfg.p || 0.3, r: String(cfg.r != null ? cfg.r : 1), sec: String(cfg.sec || 0), n: cfg.n || 8 };
    var st = JSON.parse(JSON.stringify(D0)), sl = {}, se = {};
    function S(k, label, min, max, step, unit, dec) { sl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec || 0, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    function Sel(k, label, opts) { se[k] = ui.select({ label: label, value: st[k], options: opts, onChange: function (v) { st[k] = v; redraw(); } }); }
    S('al', 'Góc dốc mái α', 0, 30, 0.5, '°', 1);
    S('B', 'Nhịp xà gồ B (bước khung)', 4, 9, 0.5, 'm', 1);
    S('a', 'Khoảng cách xà gồ a (theo mặt mái)', 0.8, 2, 0.1, 'm', 1);
    S('g', 'Tôn + cách nhiệt (tiêu chuẩn, mặt mái)', 0.08, 0.5, 0.01, 'kN/m²', 2);
    S('p', 'Hoạt tải mái (tiêu chuẩn, mặt bằng)', 0.2, 0.75, 0.05, 'kN/m²', 2);
    Sel('r', 'Thanh căng xà gồ', [['0', 'Không có'], ['1', '1 thanh ở giữa nhịp'], ['2', '2 thanh ở 1/3 nhịp']]);
    Sel('sec', 'Tiết diện chữ C (h × b × c × t, mm)', L1.PURLINS.map(function (p, i) { return [String(i), 'C' + p[0] + ' × ' + p[1] + ' × ' + p[2] + ' × ' + String(p[3]).replace('.', ',')]; }));
    S('n', 'Số xà gồ trên một mái dốc (cho thanh căng)', 4, 16, 1, '');
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(sl).forEach(function (k) { st[k] = D0[k]; sl[k].set(D0[k]); }); Object.keys(se).forEach(function (k) { st[k] = D0[k]; se[k].value = D0[k]; }); redraw(); }, 'btn secondary');
    var out = ui.readout([['q', 'q tiêu chuẩn / tính toán (kN/m)'], ['qq', 'q_x = q cos α / q_y = q sin α'], ['M', 'M_x / M_y (kN·m)'], ['s', 'σ = M_x/W_x + M_y/W_y'], ['d', 'Độ võng do q_x tiêu chuẩn'], ['N', 'Lực thanh căng ở đỉnh mái']]);
    var r = {};
    function compute() {
      var p = L1.PURLINS[+st.sec], s = L1.cSection(p[0], p[1], p[2], p[3]), al = st.al * Math.PI / 180, c = Math.cos(al), sn = Math.sin(al);
      r.p = p; r.s = s; r.gx = s.A * 1e-4 * 78.5;
      r.qtc = st.g * st.a + st.p * st.a * c + r.gx; r.q = 1.1 * (st.g * st.a + r.gx) + 1.3 * st.p * st.a * c;
      r.qx = r.q * c; r.qy = r.q * sn; r.Mx = r.qx * st.B * st.B / 8; r.My = r.qy * st.B * st.B / [8, 32, 90][+st.r];
      r.sx = r.Mx * 1e3 / s.Wx; r.sy = r.My * 1e3 / s.Wy; r.sig = r.sx + r.sy;
      r.d = 5 * r.qtc * c * Math.pow(st.B, 4) / (384 * E * s.Ix * 1e-8) * 1000; r.lim = st.B / 200 * 1000;
      r.R = +st.r === 0 ? 0 : +st.r === 1 ? 1.25 * r.qy * st.B / 2 : 1.1 * r.qy * st.B / 3; r.N = r.R * st.n;
      r.al = al; r.c = c; r.sn = sn;
    }
    var B = GeoWidget.board2d(ui, { bbox: [-3.6, 3.4, 9.2, -3.4], axis: false, grid: false, ratio: 0.62, maxH: 460,
      hint: 'Trái: tiết diện xà gồ trên mặt mái, tải q phân thành q_x (vuông góc mái) và q_y (dọc mái) · Phải: ứng suất và độ võng so với giới hạn', aria: 'Tiết diện xà gồ chữ C trên mái dốc, phân tích tải và cột kiểm tra' });
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), es = [r.c, r.sn], en = [-r.sn, r.c], k = 1 / 100;   // 100 mm = 1 đơn vị
      var h = r.p[0] * k, b = r.p[1] * k, cc = r.p[2] * k, xc = r.s.xc * k, O = [0.6, -0.9];
      function P(v, u) { return [O[0] + (v - xc) * es[0] + u * en[0], O[1] + (v - xc) * es[1] + u * en[1]]; }
      // mặt mái (tôn) trên cánh trên
      M.line(P(-3.0, h / 2 + 0.06), P(3.0, h / 2 + 0.06), { color: C.muted, width: 3 });
      M.text(P(2.4, h / 2 + 0.45), 'tôn mái', { color: C.muted, size: 12 });
      var pts = [P(b, h / 2 - cc), P(b, h / 2), P(0, h / 2), P(0, -h / 2), P(b, -h / 2), P(b, -h / 2 + cc)];
      board.create('curve', [pts.map(function (q) { return q[0]; }), pts.map(function (q) { return q[1]; })], { strokeColor: C.text, strokeWidth: 4, fixed: true, highlight: false });
      // trục x (theo pháp tuyến mái là phương lực q_x, uốn quanh trục x song song mặt mái)
      M.line(P(-1.0, 0), P(1.8, 0), { color: C.purple, width: 1, dash: 2 }); M.text(P(2.0, 0), 'x', { color: C.purple, size: 13 });
      M.line(P(xc, -h / 2 - 0.5), P(xc, h / 2 + 0.5), { color: C.purple, width: 1, dash: 2 }); M.text(P(xc, h / 2 + 0.75), 'y', { color: C.purple, size: 13 });
      // tải: phân tích lực tại một điểm trên mặt mái (bên trái tiết diện)
      var Lq = 1.9, o = P(-2.0, h / 2 + 0.06);
      M.force([o[0], o[1] + Lq], o, 'q', { color: C.red, width: 3, labelAt: [o[0] + 0.25, o[1] + Lq * 0.8] });
      var ax = [o[0] + en[0] * Lq * r.c, o[1] + en[1] * Lq * r.c], ay = [o[0] + es[0] * Lq * r.sn, o[1] + es[1] * Lq * r.sn];
      if (r.c > 0.02) M.force(ax, o, 'q_x', { color: C.blue, width: 2.5, labelAt: [ax[0] - 0.38, ax[1] - 0.1] });
      if (r.sn > 0.02) { M.force(ay, o, 'q_y', { color: C.orange, width: 2.5, labelAt: [ay[0] + 0.25, ay[1] + 0.28] }); M.line([o[0], o[1] + Lq], ax, { color: C.muted, width: 1, dash: 2 }); M.line([o[0], o[1] + Lq], ay, { color: C.muted, width: 1, dash: 2 }); }
      M.text([-3.4, 3.1], 'α = ' + GeoWidget.fmt(st.al, 1) + '°', { color: C.text, size: 13, ax: 'left' });
      // cột ứng suất
      var x0 = 4.6, H = 4.6, yb = -2.6, s1 = r.sx / f * H, s2 = r.sy / f * H, top = yb + Math.min(1.25 * H, s1 + s2);
      M.poly([[x0, yb], [x0 + 0.9, yb], [x0 + 0.9, yb + Math.min(s1, 1.25 * H)], [x0, yb + Math.min(s1, 1.25 * H)]], { fill: C.fillBlue, color: C.blue });
      if (s1 < 1.25 * H) M.poly([[x0, yb + s1], [x0 + 0.9, yb + s1], [x0 + 0.9, top], [x0, top]], { fill: C.fillOrange, color: C.orange });
      M.line([x0 - 0.2, yb + H], [x0 + 1.1, yb + H], { color: C.red, width: 2, dash: 2 });
      M.text([x0 + 0.45, yb + H + 0.3], 'f = 210', { color: C.red, size: 12 });
      M.text([x0 + 0.45, yb - 0.35], 'σ (MPa)', { color: C.muted, size: 12 });
      M.text([x0 + 1.05, (yb + top) / 2], GeoWidget.fmt(r.sig, 0), { color: r.sig <= f ? C.green : C.red, size: 13, ax: 'left' });
      var x1 = 7.2, dd = r.d / r.lim * H, dt = yb + Math.min(1.25 * H, dd);
      M.poly([[x1, yb], [x1 + 0.9, yb], [x1 + 0.9, dt], [x1, dt]], { fill: C.fillGreen, color: C.green });
      M.line([x1 - 0.2, yb + H], [x1 + 1.1, yb + H], { color: C.red, width: 2, dash: 2 });
      M.text([x1 + 0.45, yb + H + 0.3], 'B/200', { color: C.red, size: 12 });
      M.text([x1 + 0.45, yb - 0.35], 'độ võng', { color: C.muted, size: 12 });
      M.text([x1 + 1.05, (yb + dt) / 2], GeoWidget.fmt(r.d, 1), { color: r.d <= r.lim ? C.green : C.red, size: 13, ax: 'left' });
      M.line([x0 - 0.3, yb], [x1 + 1.3, yb], { color: C.muted, width: 1.5 });
    }
    var F = GeoWidget.fmt;
    function redraw() {
      compute();
      out('q', F(r.qtc, 3) + ' / ' + F(r.q, 3)); out('qq', F(r.qx, 3) + ' / ' + F(r.qy, 3) + ' kN/m');
      out('M', F(r.Mx, 3) + ' / ' + F(r.My, 3));
      out('s', F(r.sx, 1) + ' + ' + F(r.sy, 1) + ' = ' + F(r.sig, 1) + ' MPa ' + (r.sig <= f ? '≤ 210 ✓' : '> 210 ✗'));
      out('d', F(r.d, 1) + ' mm ' + (r.d <= r.lim ? '≤ ' : '> ') + F(r.lim, 0) + ' mm');
      out('N', +st.r ? F(r.N, 2) + ' kN (' + st.n + ' × ' + F(r.R, 3) + ')' : 'không có thanh căng');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: r }; };
  });
})();
