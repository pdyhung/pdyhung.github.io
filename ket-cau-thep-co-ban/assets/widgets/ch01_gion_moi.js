/* ch01 bài 4: các yếu tố gây phá hoại giòn và phá hoại mỏi — ba chế độ:
   (1) Ứng suất tập trung quanh lỗ: tấm rộng b, dày t, lỗ d, chịu kéo N. Phân bố đàn hồi dọc tiết diện thực lấy theo dạng lời giải Kirsch
       (tấm vô hạn) σ(r) ∝ 1 + a²/(2r²) + 3a⁴/(2r⁴), chỉnh hệ số để hợp lực đúng bằng N (gần đúng). Khi bật "phân bố lại dẻo": σ ≤ f_y
       (mô hình đàn hồi – dẻo lý tưởng), vẫn giữ hợp lực bằng N.
   (2) Chu kỳ mỏi: σ_max, σ_min, Δσ, ρ; đường cong mỏi dạng Δσ³·N = 2·10⁶·Δσ_C³ (dạng đường cong và cấp chi tiết Δσ_C của EN 1993-1-9,
       MINH HỌA khái niệm; TCVN 5575 kiểm tra mỏi theo cách riêng, xem tiêu chuẩn).
   (3) Nhiệt độ cao: hệ số giảm k_y,θ và k_E,θ của thép cacbon theo bảng EN 1993-1-2 (tham khảo). */
(function () {
  'use strict';
  GeoWidget.register('ch01_gion_moi', function (ui, el) {
    var S = GeoWidget.Steel, L1 = GeoWidget.ch01k, fmt = GeoWidget.fmt;
    var D = { mode: 'lo', b: 200, d: 40, t: 10, N: 300, pl: true, smax: 150, smin: 60, cat: '90', ne: 6, T: 550, mu: 0.5 };
    var st = Object.assign({}, D), ctl = {};
    var sm = ui.select({ label: 'Hiện tượng', value: st.mode, options: [['lo', 'Ứng suất tập trung quanh lỗ'], ['moi', 'Tải lặp: chu kỳ mỏi'], ['nhiet', 'Nhiệt độ cao (cháy)']], onChange: function (v) { st.mode = v; show(); redraw(); } });
    ctl.b = ui.slider({ label: 'Bề rộng tấm b', min: 80, max: 400, step: 10, value: st.b, unit: 'mm', onInput: function (v) { st.b = v; redraw(); } });
    ctl.d = ui.slider({ label: 'Đường kính lỗ d', min: 10, max: 120, step: 1, value: st.d, unit: 'mm', onInput: function (v) { st.d = v; redraw(); } });
    ctl.t = ui.slider({ label: 'Chiều dày t', min: 6, max: 30, step: 1, value: st.t, unit: 'mm', onInput: function (v) { st.t = v; redraw(); } });
    ctl.N = ui.slider({ label: 'Lực kéo N', min: 0, max: 1500, step: 5, value: st.N, unit: 'kN', onInput: function (v) { st.N = v; redraw(); } });
    var cPl = ui.checkbox('Phân bố lại dẻo (σ không vượt f_y)', st.pl, function (v) { st.pl = v; redraw(); });
    ctl.smax = ui.slider({ label: 'σ_max', min: -100, max: 300, step: 5, value: st.smax, unit: 'MPa', onInput: function (v) { st.smax = v; redraw(); } });
    ctl.smin = ui.slider({ label: 'σ_min', min: -200, max: 300, step: 5, value: st.smin, unit: 'MPa', onInput: function (v) { st.smin = v; redraw(); } });
    var sc = ui.select({ label: 'Cấp chi tiết Δσ_C (minh họa)', value: st.cat, options: [['160', '160 MPa: thép cán, mép nhẵn'], ['112', '112 MPa'], ['90', '90 MPa'], ['71', '71 MPa: chi tiết hàn thông thường'], ['50', '50 MPa'], ['36', '36 MPa: mối hàn chất lượng kém']], onChange: function (v) { st.cat = v; redraw(); } });
    ctl.ne = ui.slider({ label: 'Số chu kỳ n = 10^x, x', min: 3, max: 8, step: 0.1, value: st.ne, decimals: 1, onInput: function (v) { st.ne = v; redraw(); } });
    ctl.T = ui.slider({ label: 'Nhiệt độ thép θ', min: 20, max: 1000, step: 10, value: st.T, unit: '°C', onInput: function (v) { st.T = v; redraw(); } });
    ctl.mu = ui.slider({ label: 'Mức sử dụng khi cháy μ₀ = σ/f_y', min: 0.1, max: 0.9, step: 0.05, value: st.mu, decimals: 2, onInput: function (v) { st.mu = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      var m = st.mode; st = Object.assign({}, D); st.mode = m;
      ['b', 'd', 't', 'N', 'smax', 'smin', 'ne', 'T', 'mu'].forEach(function (k) { ctl[k].set(st[k]); }); cPl.checked = st.pl; sc.value = st.cat; redraw();
    }, 'btn secondary');
    var out = ui.readout([['a', '—'], ['b', '—'], ['c', '—'], ['d', '—']]);
    var dts = ui.side.querySelectorAll('.readout dt');
    var B = GeoWidget.board2d(ui, { bbox: [0, 10, 10, 0], axis: false, grid: false, keepAspect: false, ratio: 0.62, maxH: 440, hint: '', aria: 'Ứng suất tập trung, chu kỳ mỏi và ảnh hưởng nhiệt độ' });
    var hintEl = ui.stage.querySelector('.hint');
    var GROUP = { lo: ['b', 'd', 't', 'N', cPl], moi: ['smax', 'smin', sc, 'ne'], nhiet: ['T', 'mu'] };
    function box(x) { return typeof x === 'string' ? ctl[x].input.parentNode : x.tagName === 'SELECT' ? x.parentNode : x.parentNode.tagName === 'LABEL' ? x.parentNode : x; }
    function show() {
      Object.keys(GROUP).forEach(function (m) { GROUP[m].forEach(function (x) { box(x).style.display = m === st.mode ? '' : 'none'; }); });
      var L = { lo: ['σ_n = N/[(b − d)t] (tiết diện thực)', 'σ đỉnh đàn hồi ; K_t = σ_đỉnh/σ_n', 'Vùng chảy dẻo cạnh lỗ', 'Khả năng chịu kéo f_y·(b − d)t'],
        moi: ['Biên độ Δσ = σ_max − σ_min', 'Hệ số bất đối xứng ρ = σ_min/σ_max', 'Số chu kỳ tới hạn N_R', 'Tỉ số hư hại n/N_R'],
        nhiet: ['k_y,θ ; f_y,θ (CCT38)', 'k_E,θ ; E_θ', 'Nhiệt độ tới hạn (k_y,θ = μ₀)', 'Nhận xét'] }[st.mode];
      L.forEach(function (s, i) { dts[i].textContent = s; });
      hintEl.textContent = { lo: 'Nửa tấm bên trái mặt cắt qua tâm lỗ · Biểu đồ cam: σ dọc tiết diện thực qua tâm lỗ · Nét đứt: f_y',
        moi: 'Trên: ứng suất theo thời gian · Dưới: đường cong mỏi (trục log), chấm đỏ: Δσ hiện tại', nhiet: 'Hệ số giảm cường độ k_y,θ (xanh) và mô đun k_E,θ (cam) theo nhiệt độ' }[st.mode];
    }
    // ---- (1) lỗ ----
    function kir(r, a) { return 1 + a * a / (2 * r * r) + 3 * Math.pow(a, 4) / (2 * Math.pow(r, 4)); }
    function lo() {
      var fy = S.grade('CCT38', st.t).fy, a = st.d / 2, Bh = st.b / 2, An = (st.b - st.d) * st.t, N = st.N * 1e3, sn = N / An;
      if (st.d >= st.b - 10) return { bad: true };
      var n = 200, rs = [], I = 0;
      for (var i = 0; i <= n; i++) rs.push(a + (Bh - a) * i / n);
      function force(c, cap) { var F = 0; for (var k = 0; k < n; k++) { var r = (rs[k] + rs[k + 1]) / 2, s = c * kir(r, a); if (cap) s = Math.min(s, fy); F += s * (rs[k + 1] - rs[k]); } return 2 * F * st.t; }
      I = force(1, false); var c = N / I, peak = 3 * c, yz = 0, full = N >= fy * An - 1e-6, cp = c;
      if (st.pl && peak > fy && !full) {
        var lo_ = c, hi = c * 50;
        for (var k = 0; k < 60; k++) { var m = (lo_ + hi) / 2; if (force(m, true) > N) hi = m; else lo_ = m; }
        cp = (lo_ + hi) / 2;
        for (k = 0; k <= n; k++) if (cp * kir(rs[k], a) >= fy) yz = rs[k] - a;
      }
      return { fy: fy, a: a, Bh: Bh, An: An, sn: sn, c: c, cp: cp, peak: peak, Kt: peak / sn, yz: yz, full: full, Nu: fy * An / 1e3,
        sig: function (r) { var s = (st.pl && peak > fy ? cp : c) * kir(r, a); return full ? fy : (st.pl ? Math.min(s, fy) : s); } };
    }
    // ---- (2) mỏi ----
    function moi() {
      var ds = st.smax - st.smin, C = +st.cat, n = Math.pow(10, st.ne);
      var NR = ds > 0 ? 2e6 * Math.pow(C / ds, 3) : Infinity;
      return { ds: ds, rho: st.smax !== 0 ? st.smin / st.smax : NaN, NR: NR, n: n, Dm: n / NR, C: C };
    }
    // ---- (3) nhiệt ----
    var TT = [20, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000];
    var KY = [1, 1, 1, 1, 1, 0.78, 0.47, 0.23, 0.11, 0.06, 0.04];
    var KE = [1, 1, 0.9, 0.8, 0.7, 0.6, 0.31, 0.13, 0.09, 0.0675, 0.045];
    function interp(T, tab) { for (var i = 1; i < TT.length; i++) if (T <= TT[i]) return tab[i - 1] + (tab[i] - tab[i - 1]) * (T - TT[i - 1]) / (TT[i] - TT[i - 1]); return tab[tab.length - 1]; }
    function nhiet() {
      var ky = interp(st.T, KY), kE = interp(st.T, KE), tc = NaN;
      for (var i = 1; i < TT.length; i++) if (KY[i] <= st.mu && KY[i - 1] > st.mu) { tc = TT[i - 1] + (KY[i - 1] - st.mu) / (KY[i - 1] - KY[i]) * (TT[i] - TT[i - 1]); break; }
      return { ky: ky, kE: kE, tc: tc, fy: 240 * ky, E: 2.1e5 * kE };
    }
    var cur = null;
    function drawLo(board, C) {
      var r = cur, M = GeoWidget.mech(board, C), b = st.b, Bh = r.Bh, a = r.a, Lp = 1.1 * b;
      var smax = Math.max(r.fy * 1.15, r.peak * 1.05), sx = 0.9 * b / smax;   // mm trên 1 MPa
      var pl = [[-Lp, -Bh], [0, -Bh], [0, -a]];
      for (var j = 1; j < 40; j++) { var th = -Math.PI / 2 - Math.PI * j / 40; pl.push([a * Math.cos(th), a * Math.sin(th)]); }
      pl.push([0, a], [0, Bh], [-Lp, Bh]);
      M.poly(pl, { fill: C.fillBlue, color: C.blue, width: 1.5 });
      M.force([-Lp - 0.08 * b, 0], [-Lp - 0.55 * b, 0], 'N = ' + fmt(st.N, 0) + ' kN', { color: C.red, labelAt: [-Lp - 0.38 * b, 0.1 * b] });
      M.line([0, -Bh], [0, Bh], { color: C.text, width: 1.5 });
      [-1, 1].forEach(function (sg) {
        var pts = [[0, sg * a]];
        for (var i = 0; i <= 80; i++) { var y = a + (Bh - a) * i / 80; pts.push([r.sig(y) * sx, sg * y]); }
        pts.push([0, sg * Bh]);
        M.poly(pts, { fill: C.fillOrange, color: C.orange, width: 2 });
      });
      M.line([r.fy * sx, -Bh], [r.fy * sx, Bh], { color: C.purple, width: 1.2, dash: 2 });
      M.text([r.fy * sx, Bh + 0.06 * b], 'f_y = ' + r.fy, { color: C.purple, size: 12 });
      M.line([r.sn * sx, -Bh], [r.sn * sx, Bh], { color: C.green, width: 1.2, dash: 3 });
      M.text([r.sn * sx, -Bh - 0.07 * b], 'σ_n = ' + fmt(r.sn, 0), { color: C.green, size: 12 });
      M.dim([-Lp, Bh], [-Lp, -Bh], 'b = ' + b, [-0.06 * b, 0], { tx: -0.1 * b, ty: 0.3 * b });
      M.text([-0.5 * Lp, -Bh - 0.08 * b], 'd = ' + st.d + ' mm, t = ' + st.t + ' mm', { color: C.muted, size: 12 });
    }
    function drawMoi(board, C) {
      var r = cur, M = GeoWidget.mech(board, C);
      // trên: σ(t), y ∈ [5.6, 9.6] ứng với σ ∈ [−220, 320]
      function Ys(s) { return 5.6 + (s + 220) / 540 * 4.0; }
      M.line([0.8, Ys(0)], [9.7, Ys(0)], { color: C.muted, width: 1.2 });
      M.line([0.8, 5.6], [0.8, 9.6], { color: C.muted, width: 1.2 });
      [-200, -100, 100, 200, 300].forEach(function (s) { M.text([0.7, Ys(s)], String(s), { color: C.muted, size: 11, ax: 'right' }); M.line([0.8, Ys(s)], [9.7, Ys(s)], { color: C.border, width: 0.6, dash: 2 }); });
      M.text([9.7, Ys(0) - 0.25], 't', { color: C.muted, size: 12, ax: 'right' }); M.text([0.9, 9.75], 'σ (MPa)', { color: C.muted, size: 12, ax: 'left' });
      var pts = [], sm = (st.smax + st.smin) / 2, sa = (st.smax - st.smin) / 2;
      for (var i = 0; i <= 200; i++) { var tt = i / 200; pts.push([0.8 + 8.8 * tt, Ys(sm + sa * Math.sin(2 * Math.PI * 4 * tt))]); }
      L1.curve(board, pts, { color: C.blue, width: 2.2 });
      M.line([0.8, Ys(st.smax)], [9.7, Ys(st.smax)], { color: C.red, width: 1, dash: 3 }); M.line([0.8, Ys(st.smin)], [9.7, Ys(st.smin)], { color: C.green, width: 1, dash: 3 });
      if (r.ds > 0) M.dim([9.3, Ys(st.smin)], [9.3, Ys(st.smax)], 'Δσ', [0.25, 0], { tx: 0.3, ty: 0 });
      // dưới: log N ∈ [4, 9] → x ∈ [1, 9.6]; log Δσ ∈ [1, 3] → y ∈ [0.9, 4.6]
      function Xn(lg) { return 1 + (lg - 4) / 5 * 8.6; }
      function Yd(lg) { return 0.9 + (lg - 1) / 2 * 3.7; }
      M.line([1, 0.9], [9.6, 0.9], { color: C.muted, width: 1.2 }); M.line([1, 0.9], [1, 4.6], { color: C.muted, width: 1.2 });
      [4, 5, 6, 7, 8, 9].forEach(function (k) { M.text([Xn(k), 0.6], '10^' + k, { color: C.muted, size: 11 }); M.line([Xn(k), 0.9], [Xn(k), 4.6], { color: C.border, width: 0.6, dash: 2 }); });
      [10, 20, 50, 100, 200, 500, 1000].forEach(function (s) { M.text([0.9, Yd(Math.log10(s))], String(s), { color: C.muted, size: 11, ax: 'right' }); });
      M.text([9.6, 0.25], 'số chu kỳ N', { color: C.muted, size: 12, ax: 'right' }); M.text([1.1, 4.75], 'Δσ (MPa)', { color: C.muted, size: 12, ax: 'left' });
      var c = [], lgC = Math.log10(r.C);
      for (var lg = 4; lg <= 9.001; lg += 0.05) { var lgd = lgC + (Math.log10(2e6) - lg) / 3; if (lgd <= 3 && lgd >= 1) c.push([Xn(lg), Yd(lgd)]); }
      L1.curve(board, c, { color: C.orange, width: 2.5 });
      M.dot([Xn(Math.log10(2e6)), Yd(lgC)], { color: C.orange, size: 3 });
      M.text([Xn(Math.log10(2e6)) + 0.1, Yd(lgC) + 0.25], 'Δσ_C = ' + r.C, { color: C.orange, size: 11, ax: 'left' });
      if (r.ds > 0 && Math.log10(r.ds) >= 1 && Math.log10(r.ds) <= 3) {
        var yd = Yd(Math.log10(r.ds)), xn = Xn(Math.max(4, Math.min(9, st.ne)));
        M.line([1, yd], [xn, yd], { color: C.red, width: 1, dash: 2 });
        M.dot([xn, yd], { color: r.Dm <= 1 ? C.green : C.red, size: 5 });
        if (isFinite(r.NR) && Math.log10(r.NR) <= 9 && Math.log10(r.NR) >= 4) M.dot([Xn(Math.log10(r.NR)), yd], { color: C.orange, size: 4 });
      }
    }
    function drawNhiet(board, C) {
      var r = cur, M = L1.axes(board, C, { x0: 0, x1: 1080, y0: 0, y1: 1.15, xt: [[200, '200'], [400, '400'], [600, '600'], [800, '800'], [1000, '1000']],
        yt: [[0.2, '0,2'], [0.4, '0,4'], [0.6, '0,6'], [0.8, '0,8'], [1, '1,0']], xl: 'θ (°C)', yl: 'hệ số giảm', gridy: true, tick: 0.015, tickx: 8 });
      L1.curve(board, TT.map(function (T, i) { return [T, KY[i]]; }), { color: C.blue, width: 3 });
      L1.curve(board, TT.map(function (T, i) { return [T, KE[i]]; }), { color: C.orange, width: 2.5, dash: 2 });
      M.text([600, 1.06], 'k_y,θ (cường độ)', { color: C.blue, size: 12, ax: 'left' }); M.text([600, 0.98], 'k_E,θ (mô đun đàn hồi)', { color: C.orange, size: 12, ax: 'left' });
      M.line([st.T, 0], [st.T, 1.1], { color: C.red, width: 1.2, dash: 2 });
      M.dot([st.T, r.ky], { color: C.blue, size: 5 }); M.dot([st.T, r.kE], { color: C.orange, size: 4 });
      M.line([20, st.mu], [1000, st.mu], { color: C.purple, width: 1, dash: 3 }); M.text([1000, st.mu + 0.04], 'μ₀', { color: C.purple, size: 12, ax: 'right' });
      if (isFinite(r.tc)) { M.dot([r.tc, st.mu], { color: C.purple, size: 4 }); M.text([r.tc + 15, st.mu - 0.06], 'θ_cr ≈ ' + fmt(r.tc, 0) + '°C', { color: C.purple, size: 12, ax: 'left' }); }
    }
    function redraw() {
      if (st.mode === 'lo') {
        cur = lo();
        if (cur.bad) { out('a', 'lỗ quá lớn so với bề rộng'); out('b', '—'); out('c', '—'); out('d', '—'); return; }
        out('a', fmt(cur.sn, 1) + ' MPa (σ_n/f_y = ' + fmt(cur.sn / cur.fy, 2) + ')');
        out('b', fmt(cur.peak, 0) + ' MPa ; K_t ≈ ' + fmt(cur.Kt, 2));
        out('c', cur.full ? 'chảy toàn bộ tiết diện thực' : cur.peak <= cur.fy ? 'chưa chảy (đàn hồi hoàn toàn)' : st.pl ? 'rộng ≈ ' + fmt(cur.yz, 1) + ' mm mỗi bên lỗ' : 'σ đỉnh vượt f_y (bật phân bố lại dẻo để xem)');
        out('d', fmt(cur.Nu, 0) + ' kN (N/N_u = ' + fmt(st.N / cur.Nu, 2) + ')');
        var b = st.b; L1.view(ui, B, [-1.75 * b, 0.68 * b, 1.05 * b, -0.68 * b], 0.62, 440, drawLo, true);
      } else if (st.mode === 'moi') {
        cur = moi();
        out('a', fmt(cur.ds, 0) + ' MPa');
        out('b', isFinite(cur.rho) ? fmt(cur.rho, 2) + (cur.rho < 0 ? ' (đổi dấu)' : '') : '—');
        out('c', cur.ds > 0 ? Math.round(cur.NR).toLocaleString('vi-VN') + ' chu kỳ' : 'không có biên độ: không mỏi');
        out('d', cur.ds > 0 ? fmt(cur.Dm, 2) + (cur.Dm <= 1 ? ' ✓ chưa hỏng' : ' ✗ đã đủ để nứt mỏi') : '0');
        L1.view(ui, B, [0, 10, 10, 0], 0.62, 440, drawMoi, false);
      } else {
        cur = nhiet();
        out('a', fmt(cur.ky, 3) + ' ; ' + fmt(cur.fy, 0) + ' MPa');
        out('b', fmt(cur.kE, 3) + ' ; ' + fmt(cur.E / 1e5, 3).replace(',', ',') + '·10⁵ MPa');
        out('c', isFinite(cur.tc) ? fmt(cur.tc, 0) + ' °C' : '—');
        out('d', st.T <= 400 ? 'cường độ chưa giảm, mô đun đã giảm' : cur.ky > st.mu ? 'còn chịu được tải (k_y,θ > μ₀)' : '✗ không còn đủ cường độ: k_y,θ < μ₀');
        L1.view(ui, B, [-130, 1.25, 1120, -0.12], 0.62, 440, drawNhiet, false);
      }
    }
    show(); redraw();
    el.__debug = function () { return { mode: st.mode, r: cur }; };
  });
})();
