/* ch03 bài 5: chọn và kiểm tra dầm tổ hợp hàn chữ I đối xứng, dầm đơn giản tải đều (dầm chính mẫu: L = 12 m, q = 120 kN/m).
   Tiết diện vẽ đúng tỉ lệ; cạnh tiết diện: biểu đồ σ (giữa nhịp) và τ (ở gối). Thép CCT38, f theo chiều dày cánh.
   Kiểm tra: σ = M/W_x, τ = V S_x/(I_x t_w), σ_td = √(σ₁² + 3τ₁²) ≤ 1,15 f ở mép bụng tại tiết diện x, Δ ≤ L/400,
   λ̄_w = (h_w/t_w)√(f/E), b₀/t_f ≤ 0,5√(E/f). */
(function () {
  'use strict';
  GeoWidget.register('ch03_dam_to_hop', function (ui, el) {
    var S = GeoWidget.Steel, L3 = GeoWidget.ch03, fmt = GeoWidget.fmt, E = S.E;
    var D = { hw: 1100, tw: 10, bf: 340, tf: 20, L: 12, q: 120, x: 2 };
    var st = Object.assign({}, D), ctl = {}, r = null;
    ctl.hw = ui.slider({ label: 'Chiều cao bụng h_w', min: 500, max: 1800, step: 10, value: st.hw, unit: 'mm', onInput: function (v) { st.hw = v; redraw(); } });
    ctl.tw = ui.slider({ label: 'Chiều dày bụng t_w', min: 6, max: 20, step: 1, value: st.tw, unit: 'mm', onInput: function (v) { st.tw = v; redraw(); } });
    ctl.bf = ui.slider({ label: 'Bề rộng cánh b_f', min: 150, max: 600, step: 10, value: st.bf, unit: 'mm', onInput: function (v) { st.bf = v; redraw(); } });
    ctl.tf = ui.slider({ label: 'Chiều dày cánh t_f', min: 8, max: 40, step: 1, value: st.tf, unit: 'mm', onInput: function (v) { st.tf = v; redraw(); } });
    ctl.L = ui.slider({ label: 'Nhịp L', min: 6, max: 20, step: 0.5, value: st.L, decimals: 1, unit: 'm', onInput: function (v) { st.L = v; if (st.x > v / 2) { st.x = v / 2; ctl.x.set(st.x); } redraw(); } });
    ctl.q = ui.slider({ label: 'Tải tính toán q (q_c = q/1,2)', min: 20, max: 250, step: 5, value: st.q, unit: 'kN/m', onInput: function (v) { st.q = v; redraw(); } });
    ctl.x = ui.slider({ label: 'Tiết diện kiểm tra σ_td cách gối x', min: 0, max: 10, step: 0.25, value: st.x, decimals: 2, unit: 'm', onInput: function (v) { st.x = Math.min(v, st.L / 2); redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['A', 'A ; khối lượng'], ['I', 'I_x ; W_x'], ['s', 'σ giữa nhịp'], ['t', 'τ ở gối'], ['td', 'σ_td tại x (≤ 1,15f)'], ['d', 'Độ võng (≤ L/400)'], ['lw', 'λ̄_w ; t_w,min theo cắt'], ['b0', 'b₀/t_f (≤ 0,5√(E/f))']]);
    var B = GeoWidget.board2d(ui, { bbox: [-400, 800, 1000, -800], axis: false, grid: false, ratio: 0.72, maxH: 460,
      hint: 'Tiết diện vẽ đúng tỉ lệ (mm) · cam: σ ở giữa nhịp · tím: τ ở gối · vạch đứt: f và f_v', aria: 'Tiết diện dầm tổ hợp hàn và biểu đồ ứng suất' });
    function calc() {
      var s = S.builtI(st.hw, st.tw, st.bf, st.tf), g = S.grade('CCT38', st.tf), f = g.f, fv = g.fv;
      var q = st.q, qc = q / 1.2, L = st.L, M = q * L * L / 8, V = q * L / 2;
      var sig = M * 1e6 / s.Wx, tau = V * 1e3 * s.Sx / (s.Ix * st.tw);
      var x = Math.min(st.x, L / 2), Mx = q * x * (L - x) / 2, Vx = q * (L / 2 - x);
      var s1 = Mx * 1e6 * (st.hw / 2) / s.Ix, t1 = Vx * 1e3 * s.Sf / (s.Ix * st.tw), td = Math.sqrt(s1 * s1 + 3 * t1 * t1);
      var Dl = 5 * qc * Math.pow(L * 1000, 3) / (384 * E * s.Ix), lw = st.hw / st.tw * Math.sqrt(f / E);
      return { s: s, f: f, fv: fv, M: M, V: V, sig: sig, tau: tau, x: x, s1: s1, t1: t1, td: td, Dl: Dl, lw: lw,
        twmin: 1.5 * V * 1e3 / (st.hw * fv), b0: (st.bf - st.tw) / 2 / st.tf, b0lim: 0.5 * Math.sqrt(E / f) };
    }
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), h = r.s.h, hw = st.hw, bf = st.bf;
      L3.drawI(Mh, C, 0, 0, 1, { h: h, bf: bf, tw: st.tw, tf: st.tf });
      Mh.dim([-bf / 2, h / 2], [bf / 2, h / 2], 'b_f = ' + bf, [0, 60], { ty: 35 });
      Mh.dim([-bf / 2, -hw / 2], [-bf / 2, hw / 2], 'h_w = ' + hw, [-70, 0], { tx: -45, ty: 0 });
      Mh.text([bf / 2 + 20, h / 2 - st.tf / 2], 't_f = ' + st.tf, { color: C.muted, size: 12, ax: 'left' });
      Mh.text([st.tw / 2 + 12, -h / 4], 't_w = ' + st.tw, { color: C.muted, size: 12, ax: 'left' });
      // biểu đồ σ (tỉ lệ: f ↔ 220 mm)
      var x0 = bf / 2 + 290, k = 220 / r.f;
      Mh.line([x0, -h / 2], [x0, h / 2], { color: C.muted, width: 1 });
      Mh.poly([[x0, 0], [x0 + r.sig * k, h / 2], [x0, h / 2]], { fill: C.fillOrange, color: C.orange });
      Mh.poly([[x0, 0], [x0 - r.sig * k, -h / 2], [x0, -h / 2]], { fill: C.fillOrange, color: C.orange });
      Mh.line([x0 + 220, h / 2 - 60], [x0 + 220, h / 2 + 30], { color: C.red, width: 1.5, dash: 2 });
      Mh.line([x0 - 220, -h / 2 + 60], [x0 - 220, -h / 2 - 30], { color: C.red, width: 1.5, dash: 2 });
      Mh.text([x0 + r.sig * k / 2, h / 2 + 45], 'σ = ' + fmt(r.sig, 0), { color: C.orange, size: 13 });
      // biểu đồ τ ở gối (tỉ lệ: f_v ↔ 160 mm)
      var x1 = x0 + 330, kt = 160 / r.fv, n = 30, pts = [[x1, -hw / 2]], i, s = r.s;
      for (i = 0; i <= n; i++) {
        var y = -hw / 2 + hw * i / n, Sy = s.Sf + st.tw * (hw * hw / 4 - y * y) / 2;
        pts.push([x1 + r.V * 1e3 * Sy / (s.Ix * st.tw) * kt, y]);
      }
      pts.push([x1, hw / 2]);
      Mh.line([x1, -h / 2], [x1, h / 2], { color: C.muted, width: 1 });
      Mh.poly(pts, { fill: C.fillPurple, color: C.purple });
      Mh.line([x1 + 160, -60], [x1 + 160, 60], { color: C.red, width: 1.5, dash: 2 });
      Mh.text([x1 + 60, h / 2 + 45], 'τ = ' + fmt(r.tau, 0), { color: C.purple, size: 13 });
    }
    function redraw() {
      r = calc();
      var s = r.s;
      out('A', fmt(s.A, 0) + ' mm² ; ' + fmt(s.A * 7.85e-3, 1) + ' kg/m');
      out('I', fmt(s.Ix / 1e9, 4) + '·10⁹ mm⁴ ; ' + fmt(s.Wx / 1e6, 4) + '·10⁶ mm³');
      out('s', fmt(r.sig, 1) + ' MPa (f = ' + r.f + ') → ' + L3.cell(r.sig / r.f));
      out('t', fmt(r.tau, 1) + ' MPa → ' + L3.cell(r.tau / r.fv));
      out('td', 'σ₁ = ' + fmt(r.s1, 1) + ', τ₁ = ' + fmt(r.t1, 1) + ' → ' + fmt(r.td, 1) + ' MPa → ' + L3.cell(r.td / (1.15 * r.f)));
      out('d', 'L/' + fmt(1 / r.Dl, 0) + ' → ' + L3.cell(r.Dl * 400));
      out('lw', fmt(r.lw, 2) + (r.lw <= 3.2 ? ' (không cần sườn ngang)' : r.lw <= 5.5 ? ' (cần sườn ngang)' : ' (cần thêm sườn dọc)') + ' ; ' + fmt(r.twmin, 1) + ' mm');
      out('b0', fmt(r.b0, 2) + ' / ' + fmt(r.b0lim, 2) + (r.b0 <= r.b0lim ? ' ✓' : ' ✗'));
      var h = s.h, bf = st.bf;
      L3.view(ui, B, [-bf / 2 - 170, h / 2 + 110, bf / 2 + 810, -h / 2 - 60], 0.72, 460, draw);
    }
    redraw();
    el.__debug = function () { return r; };
  });
})();
