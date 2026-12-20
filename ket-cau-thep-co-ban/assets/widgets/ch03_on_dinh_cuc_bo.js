/* ch03 bài 8: ổn định cục bộ bản cánh và bản bụng dầm chính mẫu (bụng h_w = 1100, cánh 340×20, đoạn đầu dầm cánh 200×20, L = 12 m, q = 120 kN/m).
   Cánh nén: b₀/t_f ≤ 0,5√(E/f). Bụng: λ̄_w = (h_w/t_w)√(f/E); > 3,2 cần sườn ngang, khoảng cách a ≤ 2h_w; > 3,5 phải kiểm tra ô bụng.
   Ô bụng không có ứng suất cục bộ: √((σ/σ_cr)² + (τ/τ_cr)²) ≤ γ_c với σ_cr = c_cr f/λ̄_w² (lấy cận dưới c_cr = 30, an toàn),
   τ_cr = 10,3(1 + 0,76/μ²) f_v/λ̄₀², μ = cạnh dài/cạnh ngắn, λ̄₀ = (d/t_w)√(f/E), d = cạnh ngắn.
   σ, τ lấy theo M, V trung bình trên ô (ô dài hơn h_w: trên đoạn dài h_w ở đầu bất lợi hơn). */
(function () {
  'use strict';
  GeoWidget.register('ch03_on_dinh_cuc_bo', function (ui, el) {
    var S = GeoWidget.Steel, L3 = GeoWidget.ch03, fmt = GeoWidget.fmt, E = S.E;
    var hw = 1100, L = 12, q = 120, tf = 20, f = 230, fv = 133, k = Math.sqrt(f / E);
    var D = { tw: 10, a: 1000, bf: 340, red: true };
    var st = Object.assign({}, D), ctl = {}, r = null;
    ctl.tw = ui.slider({ label: 'Chiều dày bụng t_w', min: 6, max: 14, step: 1, value: st.tw, unit: 'mm', onInput: function (v) { st.tw = v; redraw(); } });
    ctl.a = ui.slider({ label: 'Khoảng cách sườn ngang a', min: 500, max: 3000, step: 50, value: st.a, unit: 'mm', onInput: function (v) { st.a = v; redraw(); } });
    ctl.bf = ui.slider({ label: 'Bề rộng cánh nén b_f (giữa nhịp)', min: 200, max: 700, step: 10, value: st.bf, unit: 'mm', onInput: function (v) { st.bf = v; redraw(); } });
    var cR = ui.checkbox('Cánh thu hẹp 200 mm trên đoạn 2 m ở đầu dầm', st.red, function (v) { st.red = v; redraw(); });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(ctl).forEach(function (kk) { ctl[kk].set(st[kk]); }); cR.checked = true; redraw(); }, 'btn secondary');
    var out = ui.readout([['fl', 'Cánh nén b₀/t_f (≤ 0,5√(E/f))'], ['lw', 'λ̄_w bản bụng'], ['need', 'Yêu cầu sườn ngang'], ['sz', 'Sườn ngang tối thiểu b_s × t_s'], ['p', 'Ô bụng bất lợi nhất'], ['cr', 'σ_cr ; τ_cr'], ['u', '√((σ/σ_cr)² + (τ/τ_cr)²)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.5, 2.5, 12.5, -1.5], axis: false, grid: false, ratio: 0.42, maxH: 340,
      hint: 'Mặt đứng dầm chính, chiều cao vẽ đúng tỉ lệ · vạch đứng: sườn ngang · màu ô: mức sử dụng ổn định ô bụng (đậm là gần 1)', aria: 'Mặt đứng dầm với các ô bụng giữa sườn ngang' });
    function I(bf) { return st.tw * Math.pow(hw, 3) / 12 + 2 * (bf * Math.pow(tf, 3) / 12 + bf * tf * Math.pow((hw + tf) / 2, 2)); }
    function avg(s1, s2) {
      var n = 100, Ms = 0, Vs = 0, i;
      for (i = 0; i < n; i++) { var x = s1 + (s2 - s1) * (i + 0.5) / n, xx = x > L / 2 ? L - x : x; Ms += q * xx * (L - xx) / 2; Vs += Math.abs(q * (L / 2 - xx)); }
      return [Ms / n, Vs / n];
    }
    function calc() {
      var lw = hw / st.tw * k, A = st.a / 1000, pans = [], x = 0, worst = null;
      var scr = 30 * f / (lw * lw), d = Math.min(st.a, hw), mu = Math.max(st.a, hw) / d, l0 = d / st.tw * k;
      var tcr = 10.3 * (1 + 0.76 / (mu * mu)) * fv / (l0 * l0);
      while (x < L - 1e-9) {
        var x2 = Math.min(x + A, L), segs = (x2 - x) * 1000 > hw ? [[x, x + hw / 1000], [x2 - hw / 1000, x2]] : [[x, x2]], best = null;
        segs.forEach(function (sg) {
          var mv = avg(sg[0], sg[1]), xm = (sg[0] + sg[1]) / 2, xs = xm > L / 2 ? L - xm : xm;
          var bf = st.red && xs < 2 ? 200 : st.bf, sig = mv[0] * 1e6 * (hw / 2) / I(bf), tau = mv[1] * 1e3 / (st.tw * hw);
          var u = Math.sqrt(Math.pow(sig / scr, 2) + Math.pow(tau / tcr, 2));
          if (!best || u > best.u) best = { u: u, M: mv[0], V: mv[1], sig: sig, tau: tau };
        });
        best.x1 = x; best.x2 = x2; pans.push(best);
        if (!worst || best.u > worst.u) worst = best;
        x = x2;
      }
      var bs = Math.ceil((hw / 30 + 40) / 10) * 10, ts = Math.max(6, Math.ceil(2 * bs * k));
      return { lw: lw, scr: scr, tcr: tcr, mu: mu, pans: pans, worst: worst, bs: bs, ts: ts, amax: (lw > 3.2 ? 2 : 2.5) * hw,
        b0: (st.bf - st.tw) / 2 / tf, b0lim: 0.5 * Math.sqrt(E / f) };
    }
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), h = (hw + 2 * tf) / 1000, y0 = 0;
      r.pans.forEach(function (p) {
        var v = Math.min(1, p.u);
        Mh.poly([[p.x1, y0 + tf / 1000], [p.x2, y0 + tf / 1000], [p.x2, y0 + h - tf / 1000], [p.x1, y0 + h - tf / 1000]], { fill: Mh.heat(v), color: C.border, width: 0.5 });
      });
      Mh.poly([[0, y0 + h - tf / 1000], [L, y0 + h - tf / 1000], [L, y0 + h], [0, y0 + h]], { fill: C.text, color: C.text, width: 1 });
      Mh.poly([[0, y0], [L, y0], [L, y0 + tf / 1000], [0, y0 + tf / 1000]], { fill: C.text, color: C.text, width: 1 });
      r.pans.forEach(function (p, i) { if (i > 0) Mh.line([p.x1, y0], [p.x1, y0 + h], { color: C.blue, width: 2 }); });
      [0, L].forEach(function (x) { Mh.line([x, y0], [x, y0 + h], { color: C.blue, width: 4 }); Mh.pin([x, y0], 0.22); });
      var w = r.worst;
      Mh.poly([[w.x1, y0], [w.x2, y0], [w.x2, y0 + h], [w.x1, y0 + h]], { fill: 'rgba(0,0,0,0)', color: C.red, width: 3 });
      Mh.text([(w.x1 + w.x2) / 2, y0 + h + 0.3], 'ô bất lợi: ' + fmt(w.u, 2), { color: C.red, size: 13 });
      Mh.dim([0, y0 - 0.45], [st.a / 1000, y0 - 0.45], 'a = ' + st.a, [0, -0.25], { ty: -0.22 });
    }
    function redraw() {
      r = calc();
      out('fl', fmt(r.b0, 2) + ' / ' + fmt(r.b0lim, 2) + (r.b0 <= r.b0lim ? ' ✓' : ' ✗'));
      out('lw', fmt(r.lw, 2) + (r.lw > 5.5 ? ' (> 5,5: cần thêm sườn dọc)' : ''));
      out('need', r.lw <= 3.2 ? 'không bắt buộc (λ̄_w ≤ 3,2)' : 'có; a ≤ ' + fmt(r.amax, 0) + ' mm ' + (st.a <= r.amax ? '✓' : '✗'));
      out('sz', r.bs + ' × ' + r.ts + ' mm (mỗi bên)');
      out('p', 'x = ' + fmt(r.worst.x1, 2) + '–' + fmt(r.worst.x2, 2) + ' m: σ = ' + fmt(r.worst.sig, 1) + ', τ = ' + fmt(r.worst.tau, 1) + ' MPa');
      out('cr', fmt(r.scr, 0) + ' ; ' + fmt(r.tcr, 0) + ' MPa (μ = ' + fmt(r.mu, 2) + ')');
      out('u', r.lw <= 3.5 ? fmt(r.worst.u, 3) + ' (λ̄_w ≤ 3,5: không cần kiểm tra)' : L3.cell(r.worst.u));
      L3.view(ui, B, [-0.6, 2.0, L + 0.6, -1.1], 0.42, 340, draw);
    }
    redraw();
    el.__debug = function () { return { lw: r.lw, worst: r.worst, scr: r.scr, tcr: r.tcr }; };
  });
})();
