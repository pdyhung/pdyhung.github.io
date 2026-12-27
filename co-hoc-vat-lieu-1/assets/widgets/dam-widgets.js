/* dam-widgets.js — gộp từ cvl1_src/widgets/*.js */
/* w1_mat_nghieng.js — mat_nghieng (thanh kéo/nén một trục: ứng suất pháp và tiếp trên mặt cắt nghiêng góc θ). */
(function () {
  'use strict';
  var f = DAM.f, g = DAM.g, C = DAM.C;
  GeoWidget.register('mat_nghieng', function (ui, el) {
    el.classList.add('stack');
    var st = { P: +(el.getAttribute('data-p') || 60), A: +(el.getAttribute('data-a') || 600), th: +(el.getAttribute('data-th') || 30) };
    ui.slider({ label: 'Lực dọc P (âm: nén)', min: -500, max: 500, step: 0.1, value: st.P, decimals: 1, unit: 'kN', onInput: function (v) { st.P = v; draw(); } });
    ui.slider({ label: 'Diện tích mặt cắt ngang A_t', min: 10, max: 5000, step: 1, value: st.A, decimals: 0, unit: 'mm²', onInput: function (v) { st.A = v; draw(); } });
    ui.slider({ label: 'Góc θ (pháp tuyến mặt cắt so với trục)', min: 0, max: 180, step: 0.1, value: st.th, decimals: 1, unit: '°', onInput: function (v) { st.th = v; draw(); } });
    var out = ui.readout([['a', 'Diện tích mặt nghiêng A = A_t/cos θ'], ['s0', 'σ trên mặt cắt ngang = P/A_t'], ['s', 'σ_θ = (P/A_t) cos²θ'], ['t', 'τ_θ = (P/2A_t) sin 2θ'], ['m', 'σ_max (θ = 0°), |τ|_max (θ = 45°)']]);
    var S = new DAM.Svg(ui.stage, 640, 300, 'Thanh chịu lực dọc trục với mặt cắt nghiêng và đồ thị ứng suất theo góc θ');
    function draw() {
      S.clear();
      var s0 = st.P * 1000 / st.A, t = st.th * Math.PI / 180, sn = s0 * Math.cos(t) * Math.cos(t), tn = s0 / 2 * Math.sin(2 * t);
      // ---- thanh
      var x0 = 80, x1 = 320, y = 90, h = 60, xc = (x0 + x1) / 2 + 10;
      var tn_ = Math.abs(Math.cos(t)) < 0.05 ? null : Math.tan(t);
      // phần bên trái mặt cắt
      var dx = tn_ === null ? 0 : (h / 2) * tn_;
      var top = [xc + dx, y - h / 2], bot = [xc - dx, y + h / 2];
      if (tn_ === null) { top = [xc + 60, y - h / 2]; bot = [xc - 60, y + h / 2]; }
      S.poly([[x0, y - h / 2], top, bot, [x0, y + h / 2]], C.text, 1.6, C.blue, 0.16);
      S.line(top[0], top[1], bot[0], bot[1], C.purple, 2.2);
      var pl = st.P >= 0 ? -1 : 1;
      S.arrow(x0, y, x0 + pl * 46, y, C.red, 2.4, 9);
      S.text(x0 + 8, y - h / 2 - 12, 'P = ' + f(st.P, 1) + ' kN', C.red, 12.5, 'start', 700);
      // pháp tuyến n và tiếp tuyến
      var nx = Math.cos(t), ny = -Math.sin(t), qx = Math.sin(t), qy = Math.cos(t);
      var m = Math.max(Math.abs(s0), 1e-9), Ls = 70 * Math.abs(sn) / m, Lt = 70 * Math.abs(tn) / m;
      if (Ls > 2) { var sg = sn >= 0 ? 1 : -1; if (sg > 0) S.arrow(xc, y, xc + Ls * nx, y + Ls * ny, C.red, 2.6, 9); else S.arrow(xc + Ls * nx, y + Ls * ny, xc + 3 * nx, y + 3 * ny, C.red, 2.6, 9); }
      if (Lt > 2) { var sq = tn >= 0 ? 1 : -1; S.arrow(xc, y, xc + sq * Lt * qx, y + sq * Lt * qy, C.orange, 2.6, 9); }
      S.text(xc + (Ls + 14) * nx, y + (Ls + 14) * ny, 'σ_θ', C.red, 13, 'middle', 700);
      S.text(xc + (tn >= 0 ? 1 : -1) * (Lt + 14) * qx + 8, y + (tn >= 0 ? 1 : -1) * (Lt + 14) * qy, 'τ_θ', C.orange, 13, 'start', 700);
      S.line(xc, y, xc + 50, y, C.muted, 1, '3 3');
      S.text(xc + 34, y + 14, 'θ', C.purple, 13, 'middle', 700);
      S.text((x0 + x1) / 2 - 10, 190, 'phần bên trái mặt cắt (vật thể tự do)', C.muted, 12);
      // ---- đồ thị
      var gx0 = 360, gx1 = 620, gy = 150, gh = 110;
      S.line(gx0, gy, gx1, gy, C.text, 1.2); S.line(gx0, gy - gh - 10, gx0, gy + gh + 10, C.text, 1.2);
      var X = function (d) { return gx0 + (gx1 - gx0) * d / 180; }, Y = function (v) { return gy - gh * v / m; };
      [0, 45, 90, 135, 180].forEach(function (d) { S.line(X(d), gy, X(d), gy + 4, C.text, 1); S.text(X(d), gy + 14, d + '°', C.muted, 11); });
      var Ps = [], Pt = [];
      for (var i = 0; i <= 180; i += 2) { var r = i * Math.PI / 180; Ps.push([X(i), Y(s0 * Math.cos(r) * Math.cos(r))]); Pt.push([X(i), Y(s0 / 2 * Math.sin(2 * r))]); }
      S.poly(Ps, C.red, 2.2, 'none', null, false); S.poly(Pt, C.orange, 2.2, 'none', null, false);
      S.line(X(st.th), gy - gh - 6, X(st.th), gy + gh + 6, C.purple, 1.2, '4 3');
      S.circle(X(st.th), Y(sn), 5, C.red, 2, C.red, 1); S.circle(X(st.th), Y(tn), 5, C.orange, 2, C.orange, 1);
      S.text(gx1, gy - gh - 2, 'σ_θ', C.red, 12.5, 'end', 700); S.text(gx1, gy - gh + 16, 'τ_θ', C.orange, 12.5, 'end', 700);
      S.text(gx0 + 6, gy - gh - 12, 'MPa', C.muted, 11.5, 'start');
      S.text(X(90), 285, 'góc θ', C.text, 12);
      out('a', st.th > 89.9 && st.th < 90.1 ? '∞ (mặt song song trục)' : g(st.A / Math.abs(Math.cos(t)), 4) + ' mm²');
      out('s0', f(s0, 2) + ' MPa'); out('s', f(sn, 2) + ' MPa'); out('t', f(tn, 2) + ' MPa');
      out('m', f(s0, 2) + ' MPa; ' + f(Math.abs(s0) / 2, 2) + ' MPa');
    }
    draw();
  });
})();

/* w2_sigma_eps.js — sigma_eps (biểu đồ ứng suất – biến dạng của ba vật liệu; dỡ tải, biến dạng dư, giới hạn chảy 0,2%). */
(function () {
  'use strict';
  var f = DAM.f, g = DAM.g, C = DAM.C;
  /* Đường cong lí tưởng hóa theo hình của bài giảng (MPa, mm/mm) */
  var MAT = {
    thep: { name: 'Thép kết cấu A36', E: 200000, efr: 0.22, s: function (e) {
      if (e <= 0.00125) return 200000 * e;
      if (e <= 0.02) return 250;
      if (e <= 0.17) { var u = (0.17 - e) / 0.15; return 400 - 150 * u * u; }
      var v = (e - 0.17) / 0.05; return 400 - 50 * v * v;
    } },
    nhom: { name: 'Nhôm 6061-T6', E: 70000, efr: 0.12, s: function (e) {
      var b = 312 * Math.tanh(70000 * e / 312);
      if (e <= 0.1) return b;
      var v = (e - 0.1) / 0.02; return b - 22 * v * v;
    } },
    magie: { name: 'Hợp kim magie', E: 45000, efr: 0.25, s: function (e) {
      var b = 165 * Math.tanh(45000 * e / 165);
      if (e <= 0.22) return b;
      var v = (e - 0.22) / 0.03; return b - 40 * v * v;
    } }
  };
  GeoWidget.register('sigma_eps', function (ui, el) {
    el.classList.add('stack');
    var st = { m: el.getAttribute('data-m') || 'thep', e: +(el.getAttribute('data-e') || 0.05), off: el.getAttribute('data-off') === '1', un: el.getAttribute('data-un') !== '0' };
    ui.select({ label: 'Vật liệu', value: st.m, options: [['thep', 'Thép kết cấu A36'], ['nhom', 'Nhôm 6061-T6'], ['magie', 'Hợp kim magie']], onChange: function (v) { st.m = v; sl.set(Math.min(st.e, MAT[v].efr)); st.e = Math.min(st.e, MAT[v].efr); draw(); } });
    var sl = ui.slider({ label: 'Kéo tới biến dạng ε', min: 0, max: 0.25, step: 0.0001, value: st.e, decimals: 4, onInput: function (v) { st.e = v; draw(); } });
    ui.checkbox('Dỡ tải tại điểm đã kéo tới', st.un, function (v) { st.un = v; draw(); });
    ui.checkbox('Vẽ đường lệch 0,2% (giới hạn chảy quy ước)', st.off, function (v) { st.off = v; draw(); });
    var out = ui.readout([['s', 'Ứng suất σ'], ['el', 'Phần đàn hồi hồi phục σ/E'], ['p', 'Biến dạng dư (sau khi dỡ tải)'], ['y', 'Giới hạn chảy (độ lệch 0,2%)'], ['u', 'Giới hạn bền σ_u'], ['r', 'Mô đun đàn hồi đơn vị ≈ σ_Y²/2E'], ['k', 'Độ dai (diện tích dưới đường cong)']]);
    var S = new DAM.Svg(ui.stage, 640, 320, 'Biểu đồ ứng suất – biến dạng; trục biến dạng bị ngắt: đoạn đầu phóng to');
    var l = 56, b = 280, xb = 300, r = 620, top = 24, eb = 0.012, smax = 450;
    function X(e) { return e <= eb ? l + (xb - l) * e / eb : xb + 10 + (r - xb - 10) * (e - eb) / (0.26 - eb); }
    function Y(s) { return b - (b - top) * s / smax; }
    function offsetYield(M) {
      var lo = 0.002, hi = 0.05;
      for (var i = 0; i < 80; i++) { var m = (lo + hi) / 2; if (M.s(m) > M.E * (m - 0.002)) lo = m; else hi = m; }
      return [lo, M.s(lo)];
    }
    function draw() {
      S.clear();
      var M = MAT[st.m], e = Math.min(st.e, M.efr);
      // trục
      S.line(l, b, r, b, C.text, 1.3); S.line(l, b, l, top - 6, C.text, 1.3);
      S.line(xb + 1, b - 8, xb + 7, b + 8, C.red, 1.5); S.line(xb + 5, b - 8, xb + 11, b + 8, C.red, 1.5);
      [0, 0.004, 0.008, 0.012].forEach(function (v) { S.line(X(v), b, X(v), b + 4, C.text, 1); S.text(X(v), b + 14, f(v, 3), C.muted, 10.5); });
      [0.05, 0.1, 0.15, 0.2, 0.25].forEach(function (v) { S.line(X(v), b, X(v), b + 4, C.text, 1); S.text(X(v), b + 14, f(v, 2), C.muted, 10.5); });
      [100, 200, 300, 400].forEach(function (v) { S.line(l - 4, Y(v), l, Y(v), C.text, 1); S.text(l - 8, Y(v), String(v), C.muted, 10.5, 'end'); S.line(l, Y(v), r, Y(v), C.muted, 0.5, '2 5'); });
      S.text(l + 4, top - 10, 'σ (MPa)', C.text, 12, 'start', 600); S.text(r, b + 30, 'ε (mm/mm) — trục ngắt tại 0,012', C.text, 12, 'end');
      // ba đường mờ + đường chọn
      Object.keys(MAT).forEach(function (k) {
        var Mk = MAT[k], P = [];
        for (var i = 0; i <= 600; i++) { var ee = Mk.efr * Math.pow(i / 600, 2.2); P.push([X(ee), Y(Mk.s(ee))]); }
        S.poly(P, k === st.m ? C.blue : C.muted, k === st.m ? 2.8 : 1.2, 'none', null, false, k === st.m ? null : '4 3');
        S.text(X(Mk.efr) + 4, Y(Mk.s(Mk.efr)) - 10, '×', C.red, 14, 'middle', 700);
      });
      var s = M.s(e);
      // phần đã đi qua
      var Q = []; for (var j = 0; j <= 300; j++) { var e2 = e * Math.pow(j / 300, 2.2); Q.push([X(e2), Y(M.s(e2))]); }
      S.poly(Q, C.orange, 3.2, 'none', null, false);
      S.circle(X(e), Y(s), 6, C.orange, 2, C.orange, 1);
      var ep = Math.max(0, e - s / M.E);
      if (st.un && ep > 1e-6) {
        S.line(X(e), Y(s), X(ep), b, C.red, 2, '6 4');
        S.circle(X(ep), b, 4.5, C.red, 2, C.red, 1);
        S.text(X(ep) + 8, b - 10, 'ε dư', C.red, 11.5, 'start', 700);
      }
      var oy = offsetYield(M);
      if (st.off) {
        var e1 = 0.002 + 330 / M.E;
        S.line(X(0.002), b, X(Math.min(e1, eb)), Y(Math.min(e1, eb) * M.E - 0.002 * M.E), C.purple, 1.6, '5 4');
        S.circle(X(oy[0]), Y(oy[1]), 5, C.purple, 2, C.purple, 1);
        S.text(X(oy[0]) + 8, Y(oy[1]) + 14, 'σ_Y ≈ ' + f(oy[1], 0), C.purple, 12, 'start', 700);
      }
      S.text(r - 4, top + 6, M.name + (st.e > M.efr ? ' (đã đứt)' : ''), C.blue, 12.5, 'end', 700);
      var su = 0, area = 0, prev = 0, ps = 0;
      for (var n = 1; n <= 4000; n++) { var ex = M.efr * n / 4000, sx = M.s(ex); su = Math.max(su, sx); area += (sx + ps) / 2 * (ex - prev); prev = ex; ps = sx; }
      out('s', f(s, 1) + ' MPa' + (st.e > M.efr ? ' (vượt ε đứt ' + f(M.efr, 2) + ')' : ''));
      out('el', g(Math.min(e, s / M.E), 3));
      out('p', ep > 1e-6 ? g(ep, 3) + ' (' + f(ep * 100, 2) + ' %)' : '0 (chưa chảy dẻo)');
      out('y', f(oy[1], 0) + ' MPa'); out('u', f(su, 0) + ' MPa');
      out('r', f(oy[1] * oy[1] / (2 * M.E), 3) + ' MJ/m³'); out('k', f(area, 1) + ' MJ/m³');
    }
    draw();
  });
})();

/* poisson — thanh chữ nhật chịu kéo/nén: biến dạng dọc, biến dạng ngang và kích thước mới. */
(function () {
  'use strict';
  var f = DAM.f, g = DAM.g, C = DAM.C;
  GeoWidget.register('poisson', function (ui, el) {
    el.classList.add('stack');
    var a = function (k, d) { var v = el.getAttribute('data-' + k); return v == null ? d : +v; };
    var st = { L: a('l', 2000), w: a('w', 50), h: a('h', 25), P: a('p', 40), E: a('e', 200), nu: a('nu', 0.28) };
    ui.slider({ label: 'Lực dọc P (âm: nén)', min: -500, max: 500, step: 0.5, value: st.P, decimals: 1, unit: 'kN', onInput: function (v) { st.P = v; draw(); } });
    ui.slider({ label: 'Chiều dài L₀', min: 10, max: 5000, step: 1, value: st.L, decimals: 0, unit: 'mm', onInput: function (v) { st.L = v; draw(); } });
    ui.slider({ label: 'Bề rộng w₀', min: 2, max: 200, step: 0.5, value: st.w, decimals: 1, unit: 'mm', onInput: function (v) { st.w = v; draw(); } });
    ui.slider({ label: 'Chiều cao h₀', min: 2, max: 200, step: 0.5, value: st.h, decimals: 1, unit: 'mm', onInput: function (v) { st.h = v; draw(); } });
    ui.slider({ label: 'Mô đun đàn hồi E', min: 1, max: 400, step: 0.5, value: st.E, decimals: 1, unit: 'GPa', onInput: function (v) { st.E = v; draw(); } });
    ui.slider({ label: 'Hệ số Poisson ν', min: 0, max: 0.5, step: 0.005, value: st.nu, decimals: 3, onInput: function (v) { st.nu = v; draw(); } });
    var out = ui.readout([['s', 'σ = P/(w₀h₀)'], ['e', 'ε_dọc = σ/E'], ['d', 'δ_dọc = ε L₀'], ['l', 'ε_ngang = −ν ε_dọc'], ['w', 'Bề rộng mới w₀(1 + ε_ngang)'], ['h', 'Chiều cao mới h₀(1 + ε_ngang)'], ['v', 'Thể tích thay đổi ΔV/V ≈ ε(1 − 2ν)']]);
    var S = new DAM.Svg(ui.stage, 640, 220, 'Thanh chữ nhật trước (nét đứt) và sau khi chịu lực (biến dạng phóng đại)');
    function draw() {
      S.clear();
      var A = st.w * st.h, s = st.P * 1000 / A, e = s / (st.E * 1000), el2 = -st.nu * e;
      var amp = Math.abs(e) > 1e-12 ? Math.min(0.25 / Math.abs(e), 4000) : 0;
      var L0 = 380, W0 = 110 * Math.min(1, st.w / Math.max(st.w, st.h) + 0.2), x = 320 - L0 / 2, y = 110;
      var L1 = L0 * (1 + e * amp), W1 = W0 * (1 + el2 * amp);
      S.rect(x, y - W0 / 2, L0, W0, C.muted, 1.4, 'none', 0);
      S.rect(320 - L1 / 2, y - W1 / 2, L1, W1, C.text, 1.8, s >= 0 ? C.red : C.blue, 0.18);
      var d = st.P >= 0 ? 1 : -1;
      if (Math.abs(st.P) > 1e-9) { S.arrow(320 + L1 / 2, y, 320 + L1 / 2 + d * 44, y, C.red, 2.6, 9); S.arrow(320 - L1 / 2, y, 320 - L1 / 2 - d * 44, y, C.red, 2.6, 9); }
      S.text(320, 22, 'nét đứt: kích thước ban đầu; biến dạng phóng đại ' + g(amp, 2) + ' lần', C.muted, 11.5);
      S.text(320, y, 'ν = −ε_ngang / ε_dọc = ' + f(st.nu, 3), C.purple, 13, 'middle', 700);
      out('s', f(s, 2) + ' MPa'); out('e', g(e, 3)); out('d', f(e * st.L, 4) + ' mm'); out('l', g(el2, 3));
      out('w', f(st.w * (1 + el2), 5) + ' mm'); out('h', f(st.h * (1 + el2), 5) + ' mm'); out('v', g(e * (1 - 2 * st.nu), 3));
    }
    draw();
  });
})();

/* w3_mohr.js — mohr (biến đổi ứng suất phẳng / biến dạng phẳng: phân tố xoay góc θ và vòng Mohr).
   data-mode="stress" (σx, σy, τxy; MPa) hoặc "strain" (εx, εy, γxy; µ). Quy ước vẽ: điểm của mặt x đặt tại (σx, τxy) với trục τ dương hướng XUỐNG
   (tương đương quy ước của bài giảng: ứng suất tiếp làm phân tố quay thuận chiều kim đồng hồ vẽ lên trên). */
(function () {
  'use strict';
  var f = DAM.f, C = DAM.C;
  GeoWidget.register('mohr', function (ui, el) {
    el.classList.add('stack');
    var strain = el.getAttribute('data-mode') === 'strain';
    var a = function (k, d) { var v = el.getAttribute('data-' + k); return v == null ? d : +v; };
    var st = { x: a('sx', strain ? -400 : -140), y: a('sy', strain ? 1000 : 100), t: a('txy', strain ? -600 : -50), th: a('th', 0) };
    var rng = a('range', strain ? 1500 : 200), u = strain ? 'µ' : 'MPa', dec = strain ? 0 : 1;
    var N = strain ? ['εₓ', 'ε_y', 'γ_xy', 'ε', 'γ/2'] : ['σₓ', 'σ_y', 'τ_xy', 'σ', 'τ'];
    ui.slider({ label: N[0], min: -rng, max: rng, step: strain ? 1 : 0.5, value: st.x, decimals: dec, unit: u, onInput: function (v) { st.x = v; draw(); } });
    ui.slider({ label: N[1], min: -rng, max: rng, step: strain ? 1 : 0.5, value: st.y, decimals: dec, unit: u, onInput: function (v) { st.y = v; draw(); } });
    ui.slider({ label: N[2] + (strain ? '' : ' (dương: trên mặt +x hướng theo +y)'), min: -rng, max: rng, step: strain ? 1 : 0.5, value: st.t, decimals: dec, unit: u, onInput: function (v) { st.t = v; draw(); } });
    var thS = ui.slider({ label: 'Góc xoay θ (ngược chiều kim đồng hồ)', min: -90, max: 180, step: 0.1, value: st.th, decimals: 1, unit: '°', onInput: function (v) { st.th = v; draw(); } });
    var row = ui.row('Xoay tới');
    ui.button(row, 'mặt chính 1', function () { st.th = pr().p1; thS.set(st.th); draw(); });
    ui.button(row, 'τ lớn nhất', function () { st.th = pr().p1 - 45; if (st.th < -90) st.th += 180; thS.set(st.th); draw(); });
    ui.button(row, 'θ = 0', function () { st.th = 0; thS.set(0); draw(); });
    var out = ui.readout(strain ?
      [['n', 'εₙ (phương θ)'], ['tn', 'γₙₜ'], ['c', 'Tâm ε_tb, bán kính R'], ['p', 'ε₁, ε₂'], ['pa', 'θ_p (tới phương ε₁)'], ['tm', 'γ_max trong mặt phẳng = 2R'], ['iv', 'Bất biến εₓ + ε_y']] :
      [['n', 'σₙ trên mặt có pháp tuyến θ'], ['tn', 'τₙₜ'], ['c', 'Tâm σ_tb, bán kính R'], ['p', 'σ₁, σ₂'], ['pa', 'θ_p (tới mặt có σ₁)'], ['tm', 'τ_max trong mặt phẳng = R'], ['iv', 'Bất biến σₙ + σₙ₊₉₀ = σₓ + σ_y']]);
    var S = new DAM.Svg(ui.stage, 660, 340, strain ? 'Phân tố biến dạng xoay góc θ và vòng Mohr biến dạng' : 'Phân tố ứng suất xoay góc θ và vòng Mohr ứng suất');
    function h() { return strain ? st.t / 2 : st.t; }        // tung độ: τxy hoặc γxy/2
    function rot(th) { var r = 2 * th * Math.PI / 180, c = (st.x + st.y) / 2, d = (st.x - st.y) / 2; return [c + d * Math.cos(r) + h() * Math.sin(r), -d * Math.sin(r) + h() * Math.cos(r)]; }
    function pr() {
      var c = (st.x + st.y) / 2, R = Math.hypot((st.x - st.y) / 2, h()), p1 = 0.5 * Math.atan2(2 * h(), st.x - st.y) * 180 / Math.PI;
      return { c: c, R: R, s1: c + R, s2: c - R, p1: p1 };
    }
    function elem(cx, cy, A, ang, s1, s2, t, m) {
      var c = Math.cos(ang * Math.PI / 180), s = Math.sin(ang * Math.PI / 180);
      var ex = [c, -s], ey = [-s, -c], hh = A / 2;            // màn hình: y hướng xuống
      var P = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(function (q) { return [cx + hh * (ex[0] * q[0] + ey[0] * q[1]), cy + hh * (ex[1] * q[0] + ey[1] * q[1])]; });
      S.poly(P, C.text, 1.6, C.muted, 0.18);
      function nrm(n, v, lab) {
        if (Math.abs(v) < 1e-9 * m) return;
        var L = 10 + 24 * Math.abs(v) / m, col = v > 0 ? C.red : C.blue;
        [1, -1].forEach(function (sg) {
          var bx = cx + sg * (hh + 3) * n[0], by = cy + sg * (hh + 3) * n[1], tx = bx + sg * L * n[0], ty = by + sg * L * n[1];
          if (v > 0) S.arrow(bx, by, tx, ty, col, 2.2, 8); else S.arrow(tx, ty, bx, by, col, 2.2, 8);
        });
        S.text(cx + (hh + L + 16) * n[0], cy + (hh + L + 16) * n[1], lab, col, 12, 'middle', 700);
      }
      nrm(ex, s1, f(s1, dec)); nrm(ey, s2, f(s2, dec));
      if (Math.abs(t) > 1e-9 * m) {
        var q = t > 0 ? 1 : -1, T = 18;
        [1, -1].forEach(function (sg) {
          var bx = cx + sg * (hh + 8) * ex[0], by = cy + sg * (hh + 8) * ex[1];
          S.arrow(bx - sg * q * T * ey[0], by - sg * q * T * ey[1], bx + sg * q * T * ey[0], by + sg * q * T * ey[1], C.orange, 2, 7);
          bx = cx + sg * (hh + 8) * ey[0]; by = cy + sg * (hh + 8) * ey[1];
          S.arrow(bx - sg * q * T * ex[0], by - sg * q * T * ex[1], bx + sg * q * T * ex[0], by + sg * q * T * ex[1], C.orange, 2, 7);
        });
      }
    }
    function draw() {
      S.clear();
      var p = pr(), n = rot(st.th), n2 = rot(st.th + 90), m = Math.max(Math.abs(st.x), Math.abs(st.y), Math.abs(h()), Math.abs(n[0]), Math.abs(n2[0]), 1e-9);
      // ---- phân tố
      elem(90, 120, 56, 0, st.x, st.y, h(), m);
      S.text(90, 228, 'phân tố gốc', C.muted, 11.5);
      var cx2 = 272, cy2 = 120;
      elem(cx2, cy2, 56, st.th, n[0], n2[0], n[1], m);
      S.text(cx2, 228, 'xoay θ = ' + f(st.th, 1) + '°', C.purple, 11.5, 'middle', 700);
      S.text(cx2, 246, (strain ? 'γₙₜ/2 = ' : 'τₙₜ = ') + f(n[1], dec) + ' ' + u, C.orange, 12, 'middle', 700);
      S.line(16, 320, 46, 320, C.text, 1.2); S.line(16, 320, 16, 290, C.text, 1.2);
      S.text(52, 320, 'x', C.text, 12, 'start'); S.text(16, 282, 'y', C.text, 12);
      // ---- vòng Mohr
      var lo = Math.min(0, p.s2) - 0.12 * p.R - 1e-9, hi = Math.max(0, p.s1) + 0.12 * p.R + 1e-9, mx0 = 385, mx1 = 622, my = 170;
      var k = Math.min((mx1 - mx0) / (hi - lo), 130 / Math.max(p.R, 1e-9));
      var X = function (v) { return mx0 + ((mx1 - mx0) - (hi - lo) * k) / 2 + (v - lo) * k; }, Y = function (v) { return my + v * k; };
      S.line(X(lo), my, X(hi), my, C.text, 1.2); S.line(X(0), my - p.R * k - 18, X(0), my + p.R * k + 18, C.text, 1.2);
      S.text(X(hi), my - 10, N[3], C.text, 13, 'end'); S.text(X(0) + 6, my + p.R * k + 16, N[4] + ' (+ xuống)', C.text, 11.5, 'start');
      S.circle(X(p.c), my, p.R * k, C.purple, 2, C.purple, 0.07);
      S.line(X(st.x), Y(h()), X(st.y), Y(-h()), C.blue, 1.5, '4 3');
      S.circle(X(st.x), Y(h()), 4.5, C.blue, 1.5, C.blue, 1); S.text(X(st.x) + 7, Y(h()) + (h() >= 0 ? 12 : -10), 'x', C.blue, 12.5, 'start', 700);
      S.circle(X(st.y), Y(-h()), 4.5, C.blue, 1.5, C.blue, 1); S.text(X(st.y) + 7, Y(-h()) + (h() >= 0 ? -10 : 12), 'y', C.blue, 12.5, 'start', 700);
      S.line(X(n[0]), Y(n[1]), X(n2[0]), Y(n2[1]), C.orange, 2.2);
      S.circle(X(n[0]), Y(n[1]), 6, C.orange, 2, C.orange, 1); S.text(X(n[0]) - 9, Y(n[1]) - 9, 'θ', C.orange, 13, 'end', 700);
      S.circle(X(p.s1), my, 4, C.red, 1.5, C.red, 1); S.circle(X(p.s2), my, 4, C.red, 1.5, C.red, 1);
      S.text(X(p.s1) + 4, my + 14, f(p.s1, dec), C.red, 11.5, 'start', 700); S.text(X(p.s2) - 4, my + 14, f(p.s2, dec), C.red, 11.5, 'end', 700);
      S.circle(X(p.c), my, 2.5, C.text, 1, C.text, 1);
      S.text(mx1, 18, 'góc trên vòng Mohr = 2θ', C.muted, 11.5, 'end');
      out('n', f(n[0], dec) + ' ' + u); out('tn', f(strain ? 2 * n[1] : n[1], dec) + ' ' + u);
      out('c', f(p.c, dec) + '; ' + f(p.R, dec) + ' ' + u); out('p', f(p.s1, dec) + '; ' + f(p.s2, dec) + ' ' + u);
      out('pa', f(p.p1, 2) + '° (mặt kia: ' + f(p.p1 + (p.p1 < 0 ? 90 : -90), 2) + '°)');
      out('tm', f(strain ? 2 * p.R : p.R, dec) + ' ' + u + ' tại θ_p ± 45°');
      out('iv', f(n[0] + n2[0], dec) + ' = ' + f(st.x + st.y, dec) + ' ' + u);
    }
    draw();
  });
})();

/* w4_tap_trung.js — tap_trung (tấm có lỗ tròn chịu kéo: hệ số tập trung ứng suất K_t, K_G và ứng suất lớn nhất). */
(function () {
  'use strict';
  var f = DAM.f, g = DAM.g, C = DAM.C;
  function kt(r) { return 3.0 - 3.13 * r + 3.66 * r * r - 1.53 * r * r * r; }
  GeoWidget.register('tap_trung', function (ui, el) {
    el.classList.add('stack');
    var st = { w: +(el.getAttribute('data-w') || 10), d: +(el.getAttribute('data-d') || 2), t: +(el.getAttribute('data-t') || 2), P: +(el.getAttribute('data-p') || 4) };
    var sw = ui.slider({ label: 'Bề rộng tấm w', min: 5, max: 300, step: 0.5, value: st.w, decimals: 1, unit: 'mm', onInput: function (v) { st.w = v; if (st.d > 0.6 * v) { st.d = 0.6 * v; sd.set(st.d); } draw(); } });
    var sd = ui.slider({ label: 'Đường kính lỗ d', min: 0, max: 180, step: 0.1, value: st.d, decimals: 1, unit: 'mm', onInput: function (v) { st.d = Math.min(v, 0.6 * st.w); if (st.d !== v) sd.set(st.d); draw(); } });
    ui.slider({ label: 'Chiều dày t', min: 0.5, max: 50, step: 0.1, value: st.t, decimals: 1, unit: 'mm', onInput: function (v) { st.t = v; draw(); } });
    ui.slider({ label: 'Lực kéo P', min: 0.1, max: 1000, step: 0.1, value: st.P, decimals: 1, unit: 'kN', onInput: function (v) { st.P = v; draw(); } });
    var out = ui.readout([['r', 'Tỉ số d/w'], ['k', 'K_t (diện tích thực) · K_G (diện tích nguyên)'], ['ag', 'A_G = w·t; A_t = (w − d)·t'], ['sg', 'σ danh nghĩa: P/A_G; P/A_t'], ['sm', 'σ_max = K_t·P/A_t = K_G·P/A_G']]);
    var S = new DAM.Svg(ui.stage, 640, 280, 'Tấm có lỗ chịu kéo: phân bố ứng suất qua lỗ và đồ thị hệ số tập trung ứng suất');
    function draw() {
      S.clear();
      var r = st.d / st.w, K = kt(r), KG = K * st.w / (st.w - st.d), AG = st.w * st.t, At = (st.w - st.d) * st.t;
      var sG = st.P * 1000 / AG, sN = st.P * 1000 / At, smax = K * sN;
      // ---- tấm (tỉ lệ thật theo w)
      var cx = 150, cy = 140, H = 180, k = H / st.w, L = 230, rr = st.d / 2 * k;
      S.rect(cx - L / 2, cy - H / 2, L, H, C.text, 1.6, C.blue, 0.14);
      if (rr > 0.5) S.circle(cx, cy, rr, C.text, 1.6, C.bg, 1);
      S.arrow(cx - L / 2, cy, cx - L / 2 - 26, cy, C.red, 2.4, 9); S.arrow(cx + L / 2, cy, cx + L / 2 + 26, cy, C.red, 2.4, 9);
      S.text(cx - L / 2 - 20, cy - 16, 'P', C.red, 14, 'middle', 700);
      // phân bố ứng suất trên mặt cắt qua lỗ (gần đúng, chuẩn hóa để đỉnh = σ_max)
      var bx = cx, sc = 90 / Math.max(smax, 1e-9), P1 = [[bx, cy - H / 2]], P2 = [[bx, cy + rr]];
      var a = Math.max(rr, 1e-6), base = sN;
      function prof(y) { var q = a / Math.max(y, a); return base * (1 + (K - 1) * Math.pow(q, 4)); }
      for (var i = 0; i <= 40; i++) { var yy = a + (H / 2 - a) * i / 40; P2.push([bx + prof(yy) * sc * 0.9, cy + yy]); P1.push([bx + prof(H / 2 - (H / 2 - a) * i / 40) * sc * 0.9, cy - (H / 2 - (H / 2 - a) * i / 40)]); }
      P1.push([bx, cy - a]); P2.push([bx, cy + H / 2]);
      if (rr > 0.5) { S.poly(P1, C.red, 1.8, C.red, 0.2); S.poly(P2, C.red, 1.8, C.red, 0.2); S.text(bx + prof(a) * sc * 0.9 + 4, cy - a - 8, 'σ_max', C.red, 12, 'start', 700); }
      S.text(cx, cy + H / 2 + 18, 'w = ' + f(st.w, 1) + ' mm, d = ' + f(st.d, 1) + ' mm', C.text, 12);
      // ---- đồ thị K_t
      var gx0 = 360, gx1 = 625, gy0 = 240, gy1 = 40;
      var X = function (v) { return gx0 + (gx1 - gx0) * v / 0.6; }, Y = function (v) { return gy0 - (gy0 - gy1) * (v - 2) / 1.1; };
      S.line(gx0, gy0, gx1, gy0, C.text, 1.2); S.line(gx0, gy0, gx0, gy1 - 6, C.text, 1.2);
      [0, 0.2, 0.4, 0.6].forEach(function (v) { S.line(X(v), gy0, X(v), gy0 + 4, C.text, 1); S.text(X(v), gy0 + 14, f(v, 1), C.muted, 11); });
      [2, 2.5, 3].forEach(function (v) { S.line(gx0 - 4, Y(v), gx0, Y(v), C.text, 1); S.text(gx0 - 8, Y(v), f(v, 1), C.muted, 11, 'end'); });
      var Q = []; for (var j = 0; j <= 60; j++) Q.push([X(j / 100), Y(kt(j / 100))]);
      S.poly(Q, C.blue, 2.4, 'none', null, false);
      S.line(X(r), gy0, X(r), Y(K), C.red, 1.2, '4 3'); S.circle(X(r), Y(K), 5.5, C.red, 2, C.red, 1);
      S.text(X(r) + 8, Y(K) - 12, 'K_t = ' + f(K, 2), C.red, 12.5, 'start', 700);
      S.text((gx0 + gx1) / 2, gy0 + 30, 'd / w', C.text, 12.5); S.text(gx0 + 6, gy1 - 12, 'K_t (theo diện tích thực)', C.text, 12, 'start', 600);
      out('r', f(r, 3)); out('k', f(K, 3) + ' · ' + f(KG, 3));
      out('ag', g(AG, 4) + ' mm²; ' + g(At, 4) + ' mm²'); out('sg', f(sG, 1) + '; ' + f(sN, 1) + ' MPa'); out('sm', f(smax, 1) + ' MPa');
    }
    draw();
  });
})();

/* w5_hoa_tenzo.js — hoa_tenzo (hoa tenzo 45° / 60°: từ ba số đọc εa, εb, εc → εx, εy, γxy → biến dạng chính → ứng suất theo định luật Hooke). */
(function () {
  'use strict';
  var f = DAM.f, C = DAM.C;
  function solve3(M, b) {
    function det(m) { return m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]); }
    var D = det(M), o = [];
    for (var j = 0; j < 3; j++) { var Mj = M.map(function (r) { return r.slice(); }); for (var i = 0; i < 3; i++) Mj[i][j] = b[i]; o.push(det(Mj) / D); }
    return o;
  }
  GeoWidget.register('hoa_tenzo', function (ui, el) {
    el.classList.add('stack');
    var a = function (k, d) { var v = el.getAttribute('data-' + k); return v == null ? d : +v; };
    var st = { k: a('kind', 45), a: a('ea', 350), b: a('eb', 400), c: a('ec', 600), E: a('e', 200), nu: a('nu', 0.3) };
    ui.select({ label: 'Loại hoa tenzo', value: String(st.k), options: [['45', '45° (0°, 45°, 90°)'], ['60', '60° (0°, 60°, 120°)']], onChange: function (v) { st.k = +v; draw(); } });
    ui.slider({ label: 'εa (lá a, θ = 0°)', min: -2000, max: 2000, step: 1, value: st.a, decimals: 0, unit: 'µ', onInput: function (v) { st.a = v; draw(); } });
    ui.slider({ label: 'εb (lá b)', min: -2000, max: 2000, step: 1, value: st.b, decimals: 0, unit: 'µ', onInput: function (v) { st.b = v; draw(); } });
    ui.slider({ label: 'εc (lá c)', min: -2000, max: 2000, step: 1, value: st.c, decimals: 0, unit: 'µ', onInput: function (v) { st.c = v; draw(); } });
    ui.slider({ label: 'Mô đun đàn hồi E', min: 1, max: 400, step: 1, value: st.E, decimals: 0, unit: 'GPa', onInput: function (v) { st.E = v; draw(); } });
    ui.slider({ label: 'Hệ số Poisson ν', min: 0, max: 0.49, step: 0.01, value: st.nu, decimals: 2, onInput: function (v) { st.nu = v; draw(); } });
    var out = ui.readout([['xy', 'εₓ, ε_y, γ_xy'], ['p', 'ε₁, ε₂ (µ)'], ['th', 'θ_p tới phương ε₁'], ['g', 'γ_max trong mặt phẳng'], ['s', 'σₓ, σ_y, τ_xy (MPa)'], ['sp', 'σ₁, σ₂ (MPa)']]);
    var S = new DAM.Svg(ui.stage, 640, 270, 'Hoa tenzo và vòng Mohr biến dạng tương ứng');
    function draw() {
      S.clear();
      var ang = st.k === 45 ? [0, 45, 90] : [0, 60, 120];
      var M = ang.map(function (t) { var r = t * Math.PI / 180; return [Math.cos(r) * Math.cos(r), Math.sin(r) * Math.sin(r), Math.sin(r) * Math.cos(r)]; });
      var x = solve3(M, [st.a, st.b, st.c]), ex = x[0], ey = x[1], gxy = x[2];
      var cc = (ex + ey) / 2, R = Math.hypot((ex - ey) / 2, gxy / 2), e1 = cc + R, e2 = cc - R, tp = 0.5 * Math.atan2(gxy, ex - ey) * 180 / Math.PI;
      // ---- hoa tenzo
      var ox = 120, oy = 220, L = 150, cols = [C.blue, C.orange, C.green], rd = [st.a, st.b, st.c];
      S.line(ox - 20, oy, ox + L + 40, oy, C.text, 1); S.text(ox + L + 46, oy, 'x', C.text, 12, 'start');
      ang.forEach(function (t, i) {
        var r = t * Math.PI / 180, ux = Math.cos(r), uy = -Math.sin(r), nx = -uy, ny = ux, P = [];
        for (var j = 0; j < 11; j++) { var s = 0.25 + 0.6 * j / 10, w = j % 2 ? -7 : 7; P.push([ox + L * s * ux + w * nx, oy + L * s * uy + w * ny]); }
        S.poly(P, cols[i], 2.2, 'none', null, false);
        var lx = i === 0 ? ox + L * 0.55 : ox + (L + 18) * ux, ly = i === 0 ? oy + 22 : oy + (L + 18) * uy;
        S.text(lx, ly, 'abc'[i] + ' ' + f(rd[i], 0) + 'µ', cols[i], 12.5, 'middle', 700);
      });
      // phương chính
      var tq = tp < 0 ? tp + 180 : tp, r1 = tq * Math.PI / 180;
      S.line(ox, oy, ox + 110 * Math.cos(r1), oy - 110 * Math.sin(r1), C.red, 2, '6 4');
      S.text(ox + 120 * Math.cos(r1) + 4, oy - 120 * Math.sin(r1), 'ε₁', C.red, 13, 'start', 700);
      // ---- vòng Mohr biến dạng
      var lo = Math.min(0, e2) - 0.12 * R - 1, hi = Math.max(0, e1) + 0.12 * R + 1, mx0 = 380, mx1 = 600, my = 135;
      var k = Math.min((mx1 - mx0) / (hi - lo), 110 / Math.max(R, 1));
      var X = function (v) { return mx0 + ((mx1 - mx0) - (hi - lo) * k) / 2 + (v - lo) * k; }, Y = function (v) { return my + v * k; };
      S.line(X(lo), my, X(hi), my, C.text, 1.2); S.line(X(0), my - R * k - 14, X(0), my + R * k + 14, C.text, 1.2);
      S.text(X(hi), my - 10, 'ε', C.text, 13, 'end'); S.text(X(0) + 6, my + R * k + 14, 'γ/2 (+ xuống)', C.text, 11, 'start');
      S.circle(X(cc), my, R * k, C.purple, 2, C.purple, 0.07);
      S.line(X(ex), Y(gxy / 2), X(ey), Y(-gxy / 2), C.blue, 1.5, '4 3');
      S.circle(X(ex), Y(gxy / 2), 4.5, C.blue, 1.5, C.blue, 1); S.text(X(ex) + (X(ex) >= X(cc) ? 8 : -8), Y(gxy / 2) + (gxy >= 0 ? 14 : -8), 'x', C.blue, 12, X(ex) >= X(cc) ? 'start' : 'end', 700);
      S.circle(X(ey), Y(-gxy / 2), 4.5, C.blue, 1.5, C.blue, 1); S.text(X(ey) + (X(ey) >= X(cc) ? 8 : -8), Y(-gxy / 2) + (gxy >= 0 ? -8 : 14), 'y', C.blue, 12, X(ey) >= X(cc) ? 'start' : 'end', 700);
      S.circle(X(e1), my, 4, C.red, 1.5, C.red, 1); S.circle(X(e2), my, 4, C.red, 1.5, C.red, 1);
      S.text(X(e1) + 4, my + 14, f(e1, 0), C.red, 11.5, 'start', 700); S.text(X(e2) - 4, my + 14, f(e2, 0), C.red, 11.5, 'end', 700);
      S.text(mx1, 18, 'vòng Mohr biến dạng (µ)', C.muted, 11.5, 'end');
      var E = st.E * 1000, nu = st.nu, q = E / (1 - nu * nu) * 1e-6, G = E / (2 * (1 + nu));
      var sx = q * (ex + nu * ey), sy = q * (ey + nu * ex), txy = G * gxy * 1e-6;
      var s1 = q * (e1 + nu * e2), s2 = q * (e2 + nu * e1);
      out('xy', f(ex, 1) + '; ' + f(ey, 1) + '; ' + f(gxy, 1) + ' µ');
      out('p', f(e1, 1) + '; ' + f(e2, 1)); out('th', f(tq, 2) + '° (ngược chiều kim đồng hồ từ x)');
      out('g', f(2 * R, 1) + ' µrad'); out('s', f(sx, 2) + '; ' + f(sy, 2) + '; ' + f(txy, 2)); out('sp', f(s1, 2) + '; ' + f(s2, 2));
    }
    draw();
  });
})();

/* w6_doc_truc.js — thanh_bac (thanh hai đoạn ngàm một đầu: lực dọc, ứng suất, độ giãn dài δ = Σ NL/AE),
   he_cung (thanh tuyệt đối cứng treo khớp, giữ bởi hai thanh đàn dẻo lí tưởng: siêu tĩnh, chảy dẻo từng thanh),
   nhiet (thanh chịu thay đổi nhiệt độ: tự do, có khe hở, hoặc ngàm hai đầu). */
(function () {
  'use strict';
  var f = DAM.f, g = DAM.g, C = DAM.C;
  var MATS = [['200', 'Thép (E = 200 GPa)'], ['70', 'Nhôm (E = 70 GPa)'], ['100', 'Đồng thau (E = 100 GPa)'], ['120', 'Đồng (E = 120 GPa)'], ['12', 'Gỗ (E = 12 GPa)']];

  /* ---------------------------------------------------------------- thanh_bac */
  GeoWidget.register('thanh_bac', function (ui, el) {
    el.classList.add('stack');
    var a = function (k, d) { var v = el.getAttribute('data-' + k); return v == null ? d : +v; };
    var st = { L1: a('l1', 400), A1: a('a1', 800), E1: a('e1', 200), L2: a('l2', 300), A2: a('a2', 400), E2: a('e2', 70), PB: a('pb', -60), PC: a('pc', 40) };
    ui.slider({ label: 'Lực tại B, P_B (dương: sang phải)', min: -300, max: 300, step: 0.5, value: st.PB, decimals: 1, unit: 'kN', onInput: function (v) { st.PB = v; draw(); } });
    ui.slider({ label: 'Lực tại C, P_C (dương: sang phải)', min: -300, max: 300, step: 0.5, value: st.PC, decimals: 1, unit: 'kN', onInput: function (v) { st.PC = v; draw(); } });
    ui.slider({ label: 'Đoạn AB: chiều dài L₁', min: 50, max: 3000, step: 5, value: st.L1, decimals: 0, unit: 'mm', onInput: function (v) { st.L1 = v; draw(); } });
    ui.slider({ label: 'Đoạn AB: diện tích A₁', min: 20, max: 5000, step: 5, value: st.A1, decimals: 0, unit: 'mm²', onInput: function (v) { st.A1 = v; draw(); } });
    ui.select({ label: 'Đoạn AB: vật liệu', value: String(st.E1), options: MATS, onChange: function (v) { st.E1 = +v; draw(); } });
    ui.slider({ label: 'Đoạn BC: chiều dài L₂', min: 50, max: 3000, step: 5, value: st.L2, decimals: 0, unit: 'mm', onInput: function (v) { st.L2 = v; draw(); } });
    ui.slider({ label: 'Đoạn BC: diện tích A₂', min: 20, max: 5000, step: 5, value: st.A2, decimals: 0, unit: 'mm²', onInput: function (v) { st.A2 = v; draw(); } });
    ui.select({ label: 'Đoạn BC: vật liệu', value: String(st.E2), options: MATS, onChange: function (v) { st.E2 = +v; draw(); } });
    var out = ui.readout([['n', 'N_AB = P_B + P_C; N_BC = P_C'], ['s', 'σ_AB; σ_BC'], ['d1', 'δ_AB = N L₁/(A₁E₁)'], ['d2', 'δ_BC = N L₂/(A₂E₂)'], ['dc', 'Chuyển vị đầu C = δ_AB + δ_BC']]);
    var S = new DAM.Svg(ui.stage, 640, 270, 'Thanh hai đoạn ngàm tại A và biểu đồ lực dọc');
    function draw() {
      S.clear();
      var N1 = st.PB + st.PC, N2 = st.PC, s1 = N1 * 1000 / st.A1, s2 = N2 * 1000 / st.A2;
      var d1 = N1 * 1000 * st.L1 / (st.A1 * st.E1 * 1000), d2 = N2 * 1000 * st.L2 / (st.A2 * st.E2 * 1000);
      var x0 = 70, x1 = 560, Lt = st.L1 + st.L2, xB = x0 + (x1 - x0) * st.L1 / Lt, y = 80;
      var Am = Math.max(st.A1, st.A2), h1 = 18 + 40 * Math.sqrt(st.A1 / Am), h2 = 18 + 40 * Math.sqrt(st.A2 / Am);
      S.vhatch(x0, y - 40, y + 40, true);
      S.rect(x0, y - h1 / 2, xB - x0, h1, C.text, 1.6, C.blue, 0.18); S.rect(xB, y - h2 / 2, x1 - xB, h2, C.text, 1.6, C.blue, 0.3);
      [['A', x0], ['B', xB], ['C', x1]].forEach(function (p) { S.text(p[1], y - 42, p[0], C.text, 13, 'middle', 700); });
      function load(x, P) { if (Math.abs(P) < 1e-9) return; var d = P > 0 ? 1 : -1; S.arrow(x, y, x + d * 50, y, C.red, 2.6, 9); S.text(x + d * 26, y - 22, f(Math.abs(P), 1) + ' kN', C.red, 12, 'middle', 700); }
      load(xB, st.PB); load(x1, st.PC);
      // biểu đồ N
      var yb = 200, m = Math.max(Math.abs(N1), Math.abs(N2), 1e-9), k = 48 / m;
      S.line(x0, yb, x1, yb, C.text, 1.2);
      [[x0, xB, N1], [xB, x1, N2]].forEach(function (q) {
        var hh = q[2] * k, col = q[2] >= 0 ? C.red : C.blue;
        S.rect(q[0], hh >= 0 ? yb - hh : yb, q[1] - q[0], Math.abs(hh), col, 1.4, col, 0.2);
        S.text((q[0] + q[1]) / 2, yb - hh + (hh >= 0 ? -10 : 14), f(q[2], 1) + (q[2] > 0 ? ' (kéo)' : q[2] < 0 ? ' (nén)' : ''), col, 12, 'middle', 700);
      });
      S.text(x0 - 8, yb, 'N', C.text, 13, 'end', 700);
      out('n', f(N1, 1) + '; ' + f(N2, 1) + ' kN'); out('s', f(s1, 1) + '; ' + f(s2, 1) + ' MPa');
      out('d1', f(d1, 4) + ' mm'); out('d2', f(d2, 4) + ' mm'); out('dc', f(d1 + d2, 4) + ' mm' + (d1 + d2 > 0 ? ' (sang phải)' : d1 + d2 < 0 ? ' (sang trái)' : ''));
    }
    draw();
  });

  /* ---------------------------------------------------------------- he_cung */
  GeoWidget.register('he_cung', function (ui, el) {
    el.classList.add('stack');
    var a = function (k, d) { var v = el.getAttribute('data-' + k); return v == null ? d : +v; };
    // mặc định: ví dụ bài giảng M43 — thanh cứng AF khớp ở F; D cách F 300 mm, B 600 mm, A 750 mm
    var G0 = { a: 300, b: 600, c: 750, LD: 250, AD: 5000, ED: 70, sD: 280, LB: 250, AB: 1300, EB: 200, sB: 250 };
    var st = { P: a('p', 530), ep: el.getAttribute('data-ep') !== '0' };
    ui.slider({ label: 'Lực ngang tại A, P', min: 0, max: 900, step: 0.5, value: st.P, decimals: 1, unit: 'kN', onInput: function (v) { st.P = v; draw(); } });
    ui.checkbox('Vật liệu đàn dẻo lí tưởng (bỏ chọn: coi đàn hồi mãi mãi)', st.ep, function (v) { st.ep = v; draw(); });
    var out = ui.readout([['eq', 'Cân bằng ΣM_F: 2B + D = 2,5 P'], ['f', 'Lực thanh thép B; thanh nhôm D (kN)'], ['s', 'σ_thép; σ_nhôm (MPa)'], ['st', 'Trạng thái'], ['dA', 'Chuyển vị ngang của A']]);
    var S = new DAM.Svg(ui.stage, 640, 300, 'Hệ thanh tuyệt đối cứng: lực trong hai thanh và đường quan hệ P – δ_A');
    var kD = G0.LD / (G0.AD * G0.ED), kB = G0.LB / (G0.AB * G0.EB);   // mm/kN
    var FyD = G0.sD * G0.AD / 1000, FyB = G0.sB * G0.AB / 1000;
    var Kel = G0.b * G0.b / kB + G0.a * G0.a / kD;                    // kN·mm / rad
    function solve(P, ep) {
      var Mt = P * G0.c, phi = Mt / Kel, B = G0.b * phi / kB, D = G0.a * phi / kD, state = 'cả hai thanh đàn hồi';
      if (ep && B > FyB) {
        B = FyB; D = (Mt - B * G0.b) / G0.a; phi = D * kD / G0.a; state = 'thanh thép đã chảy (B = A·σ_Y), nhôm còn đàn hồi';
        if (D > FyD) { D = FyD; state = 'cả hai thanh chảy: cơ cấu dẻo, hệ sụp đổ'; phi = Infinity; }
      } else if (ep && D > FyD) {
        D = FyD; B = (Mt - D * G0.a) / G0.b; phi = B * kB / G0.b; state = 'thanh nhôm đã chảy, thép còn đàn hồi';
        if (B > FyB) { B = FyB; state = 'cả hai thanh chảy: cơ cấu dẻo, hệ sụp đổ'; phi = Infinity; }
      }
      return { B: B, D: D, phi: phi, st: state };
    }
    function draw() {
      S.clear();
      var r = solve(st.P, st.ep), dA = r.phi * G0.c, Pc = (FyB * G0.b + FyD * G0.a) / G0.c;
      // ---- sơ đồ
      var x = 150, y0 = 24, k = 0.34, amp = isFinite(r.phi) ? Math.min(r.phi * 1200, 0.16) : 0.16;
      S.hatch(x - 26, x + 26, y0 - 4);
      var ex = Math.sin(amp), ey = Math.cos(amp);
      function pt(d) { return [x + d * k * ex, y0 + d * k * ey]; }
      var A = pt(G0.c); S.line(x, y0, x, y0 + G0.c * k, C.muted, 1, '4 3');
      S.line(x, y0, A[0], A[1], C.text, 9); S.line(x, y0, A[0], A[1], C.bg2, 5);
      var bars = [['D', G0.a, 1, r.D, FyD, 'nhôm'], ['B', G0.b, -1, r.B, FyB, 'thép']];
      bars.forEach(function (q) {
        var p = pt(q[1]), xe = x + q[2] * G0.LD * k, yy = y0 + q[1] * k, yl = Math.abs(q[3]) >= q[4] - 1e-6;
        var col = yl ? C.red : C.blue;
        S.line(p[0], p[1], xe, yy, col, 5);
        S.line(xe, yy - 16, xe, yy + 16, C.text, 2);
        S.circle(p[0], p[1], 3.5, C.text, 1.2, C.text, 1);
        S.text(p[0] - q[2] * 12, p[1] - 2, q[0], C.text, 13, 'middle', 700);
        S.text(xe + (xe > x ? 8 : -8), yy - 14, q[5] + ':', col, 11.5, xe > x ? 'start' : 'end', 700); S.text(xe + (xe > x ? 8 : -8), yy + 2, f(q[3], 1) + ' kN', col, 11.5, xe > x ? 'start' : 'end', 700); if (yl) S.text(xe + (xe > x ? 8 : -8), yy + 18, '(chảy)', col, 11.5, xe > x ? 'start' : 'end', 700);
      });
      S.arrow(A[0], A[1], A[0] + 70, A[1], C.red, 2.6, 9); S.text(A[0] + 74, A[1], 'P', C.red, 13, 'start', 700);
      S.text(A[0] - 12, A[1] + 4, 'A', C.text, 13, 'middle', 700); S.text(x + 12, y0 + 6, 'F', C.text, 13, 'start', 700);
      S.text(x, 290, 'góc xoay phóng đại', C.muted, 11);
      // ---- đồ thị P – δA
      var gx0 = 360, gx1 = 625, gy0 = 250, gy1 = 30, dm = 3.0, pm = 900;
      var X = function (d) { return gx0 + (gx1 - gx0) * Math.min(d, dm) / dm; }, Y = function (p) { return gy0 - (gy0 - gy1) * p / pm; };
      S.line(gx0, gy0, gx1, gy0, C.text, 1.2); S.line(gx0, gy0, gx0, gy1 - 6, C.text, 1.2);
      [0, 1, 2, 3].forEach(function (v) { S.line(X(v), gy0, X(v), gy0 + 4, C.text, 1); S.text(X(v), gy0 + 14, String(v), C.muted, 11); });
      [200, 400, 600, 800].forEach(function (v) { S.line(gx0 - 4, Y(v), gx0, Y(v), C.text, 1); S.text(gx0 - 8, Y(v), String(v), C.muted, 11, 'end'); });
      var Q = []; for (var i = 0; i <= 200; i++) { var P = pm * i / 200, s = solve(P, st.ep); if (!isFinite(s.phi)) break; Q.push([X(s.phi * G0.c), Y(P)]); }
      if (st.ep) Q.push([X(dm), Y(Pc)]);
      S.poly(Q, C.purple, 2.4, 'none', null, false);
      if (st.ep) { S.line(gx0, Y(Pc), gx1, Y(Pc), C.red, 1, '4 4'); S.text(gx1, Y(Pc) - 9, 'P_giới hạn = ' + f(Pc, 0) + ' kN', C.red, 11.5, 'end', 700); }
      if (isFinite(dA)) S.circle(X(dA), Y(st.P), 6, C.orange, 2, C.orange, 1);
      S.text((gx0 + gx1) / 2, gy0 + 30, 'δ_A (mm)', C.text, 12); S.text(gx0 + 6, gy1 - 12, 'P (kN)', C.text, 12, 'start', 600);
      out('eq', f(2 * r.B + r.D, 1) + ' = ' + f(2.5 * st.P, 1) + ' kN');
      out('f', f(r.B, 1) + '; ' + f(r.D, 1)); out('s', f(r.B * 1000 / G0.AB, 1) + '; ' + f(r.D * 1000 / G0.AD, 1));
      out('st', r.st); out('dA', isFinite(dA) ? f(dA, 3) + ' mm' : 'không xác định (sụp đổ)');
    }
    draw();
  });

  /* ---------------------------------------------------------------- nhiet */
  GeoWidget.register('nhiet', function (ui, el) {
    el.classList.add('stack');
    var a = function (k, d) { var v = el.getAttribute('data-' + k); return v == null ? d : +v; };
    var MT = { dongthanh: ['Đồng thanh', 16.9, 100], thep: ['Thép', 12, 200], nhom: ['Nhôm', 22.5, 70], dongthau: ['Đồng thau', 17.6, 100] };
    var st = { m: el.getAttribute('data-m') || 'dongthanh', dT: a('dt', 40), L: a('l', 250), gap: a('gap', 0.05), mode: el.getAttribute('data-mode') || 'khe' };
    ui.select({ label: 'Vật liệu', value: st.m, options: Object.keys(MT).map(function (k) { return [k, MT[k][0] + ' (α = ' + f(MT[k][1], 1) + '·10⁻⁶/°C, E = ' + MT[k][2] + ' GPa)']; }), onChange: function (v) { st.m = v; draw(); } });
    ui.select({ label: 'Liên kết', value: st.mode, options: [['tudo', 'Tự do một đầu'], ['khe', 'Có khe hở Δ trước tường'], ['ngam', 'Gắn chặt hai đầu']], onChange: function (v) { st.mode = v; draw(); } });
    ui.slider({ label: 'Thay đổi nhiệt độ ΔT', min: -80, max: 150, step: 0.5, value: st.dT, decimals: 1, unit: '°C', onInput: function (v) { st.dT = v; draw(); } });
    ui.slider({ label: 'Chiều dài L', min: 50, max: 5000, step: 5, value: st.L, decimals: 0, unit: 'mm', onInput: function (v) { st.L = v; draw(); } });
    ui.slider({ label: 'Khe hở Δ', min: 0, max: 3, step: 0.005, value: st.gap, decimals: 3, unit: 'mm', onInput: function (v) { st.gap = v; draw(); } });
    var out = ui.readout([['dt', 'Giãn nở tự do δ_T = αΔT L'], ['dn', 'Phần bị cản δ_N = NL/AE'], ['s', 'Ứng suất σ = N/A'], ['d', 'Độ dài thay đổi thực']]);
    var S = new DAM.Svg(ui.stage, 640, 200, 'Thanh chịu nhiệt độ thay đổi và liên kết cản giãn nở');
    function draw() {
      S.clear();
      var M = MT[st.m], al = M[1] * 1e-6, E = M[2] * 1000, dT = al * st.dT * st.L, gap = st.mode === 'ngam' ? 0 : st.gap, s = 0, d = dT;
      if (st.mode === 'ngam') { s = -E * dT / st.L; d = 0; }
      else if (st.mode === 'khe' && dT > gap) { s = -E * (dT - gap) / st.L; d = gap; }
      var x0 = 80, x1 = 470, y = 90, h = 36, sc = 120 / Math.max(Math.abs(dT), st.gap, 1e-6) * 0.6;
      S.vhatch(x0, y - 36, y + 36, true);
      S.rect(x0, y - h / 2, x1 - x0, h, C.text, 1.4, C.muted, 0.1);
      var xe = x1 + d * sc, col = s < 0 ? C.blue : s > 0 ? C.red : C.orange;
      S.rect(x0, y - h / 2 + 4, xe - x0, h - 8, col, 1.6, col, 0.25);
      if (st.mode !== 'tudo') { var xw = x1 + gap * sc; S.vhatch(xw + 2, y - 36, y + 36, false); if (st.mode === 'khe') S.text((x1 + xw) / 2, y - 44, 'Δ', C.muted, 12); }
      S.line(x1, y + h / 2 + 6, x1, y + h / 2 + 22, C.muted, 1); S.text(x1, y + h / 2 + 32, 'đầu thanh ban đầu', C.muted, 11);
      S.text((x0 + x1) / 2, y, s < 0 ? 'nén' : s > 0 ? 'kéo' : 'không có ứng suất', col, 13, 'middle', 700);
      S.text(320, 180, 'khe hở và độ giãn được phóng đại để dễ nhìn', C.muted, 11);
      out('dt', f(dT, 4) + ' mm'); out('dn', f(dT - d, 4) + ' mm');
      out('s', f(s, 2) + ' MPa' + (s < 0 ? ' (nén)' : s > 0 ? ' (kéo)' : ''));
      out('d', f(d, 4) + ' mm');
    }
    draw();
  });
})();

/* he_so_an_toan — kiểm tra / thiết kế thanh chịu kéo, nén theo hệ số an toàn yêu cầu. */
(function () {
  'use strict';
  var f = DAM.f, g = DAM.g, C = DAM.C;
  GeoWidget.register('he_so_an_toan', function (ui, el) {
    el.classList.add('stack');
    var a = function (k, d) { var v = el.getAttribute('data-' + k); return v == null ? d : +v; };
    var st = { P: a('p', 580), A: a('a', 5670), sY: a('sy', 250), n: a('n', 2.5) };
    ui.slider({ label: 'Lực dọc |P|', min: 1, max: 3000, step: 1, value: st.P, decimals: 0, unit: 'kN', onInput: function (v) { st.P = v; draw(); } });
    ui.slider({ label: 'Diện tích tiết diện A', min: 10, max: 50000, step: 10, value: st.A, decimals: 0, unit: 'mm²', onInput: function (v) { st.A = v; draw(); } });
    ui.slider({ label: 'Giới hạn chảy σ_Y', min: 5, max: 1000, step: 1, value: st.sY, decimals: 0, unit: 'MPa', onInput: function (v) { st.sY = v; draw(); } });
    ui.slider({ label: 'Hệ số an toàn yêu cầu n', min: 1, max: 6, step: 0.05, value: st.n, decimals: 2, onInput: function (v) { st.n = v; draw(); } });
    var out = ui.readout([['s', 'Ứng suất làm việc σ = P/A'], ['a', 'Ứng suất cho phép [σ] = σ_Y/n'], ['n', 'Hệ số an toàn thực FoS = σ_Y/σ'], ['A', 'Diện tích cần thiết A ≥ nP/σ_Y'], ['k', 'Kết luận']]);
    var S = new DAM.Svg(ui.stage, 640, 130, 'Thanh so sánh ứng suất làm việc với ứng suất cho phép và giới hạn chảy');
    function draw() {
      S.clear();
      var s = st.P * 1000 / st.A, all = st.sY / st.n, FoS = st.sY / s, Areq = st.n * st.P * 1000 / st.sY, ok = FoS >= st.n - 1e-9;
      var x0 = 40, x1 = 600, top = Math.max(st.sY, s) * 1.15, X = function (v) { return x0 + (x1 - x0) * v / top; };
      S.rect(x0, 50, X(st.sY) - x0, 26, C.muted, 1, C.muted, 0.15);
      S.rect(x0, 50, X(all) - x0, 26, C.green, 1.2, C.green, 0.25);
      S.line(X(s), 36, X(s), 90, ok ? C.green : C.red, 3);
      S.text(X(s), 28, 'σ = ' + f(s, 1), ok ? C.green : C.red, 12.5, 'middle', 700);
      S.text(X(all), 104, '[σ] = ' + f(all, 1), C.green, 12, 'middle', 700);
      S.text(X(st.sY), 104, 'σ_Y = ' + f(st.sY, 0), C.text, 12, 'middle', 700);
      out('s', f(s, 2) + ' MPa'); out('a', f(all, 2) + ' MPa'); out('n', f(FoS, 3)); out('A', g(Areq, 4) + ' mm²');
      out('k', ok ? 'Đạt: FoS ≥ n' : 'Không đạt: cần tăng diện tích lên ' + g(Areq, 4) + ' mm²');
    }
    draw();
  });
})();
