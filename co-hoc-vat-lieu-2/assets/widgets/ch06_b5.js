/* ch06_b5.js — Trục đàn dẻo lí tưởng: chất tải tới T, tháo tải, ứng suất dư và góc xoắn dư. */
(function () {
  'use strict';
  GeoWidget.register('ch06_b5', function (ui, el) {
    var dau = { T: 7.5, d: 60, di: 0, ty: 150, G: 80, L: 1 }, st = Object.assign({}, dau), B, r, F = CH06.f, num = {};
    var sT = ui.slider({ label: 'Mômen đã chất T (kN·m)', min: 0, max: 8.4, step: 0.05, value: st.T, decimals: 2, onInput: function (v) { st.T = v; ve(); } });
    var g = ui.group('Trục và vật liệu');
    [['d', 'D ngoài (mm)', 10, 200], ['di', 'd trong (mm)', 0, 180], ['ty', 'τ chảy (MPa)', 20, 800], ['G', 'G (GPa)', 1, 200], ['L', 'L (m)', 0.1, 10]].forEach(function (q) {
      num[q[0]] = ui.number({ label: q[1], value: st[q[0]], min: q[2], max: q[3], onChange: function (v) {
        var o = Object.assign({}, st); o[q[0]] = v;
        if (o.di > 0.95 * o.d) { num[q[0]].classList.add('invalid'); num[q[0]].title = 'Cần d trong ≤ 0,95 D ngoài'; return; }
        num[q[0]].classList.remove('invalid'); st = o; thang(); ve(); } }, g);
    });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(num).forEach(function (k) { num[k].value = st[k]; num[k].classList.remove('invalid'); }); thang(); sT.set(st.T); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['s', 'Trạng thái'], ['tt', 'T_ch ; T_gh (kN·m)'], ['ry', 'Bán kính lõi đàn hồi (mm)'], ['phi', 'Góc xoắn khi chịu T'], ['du', 'Góc xoắn dư sau khi tháo'], ['tau', 'τ dư ở mép ngoài (MPa)']]);
    /* thang trượt T chạy tới 99 % mômen dẻo hoàn toàn của trục đang xét */
    function thang() {
      var max = Math.floor(99 * XO.dd(st.d / 2, st.ty, st.di / 2).Tp / 1e6) / 100;
      sT.input.max = max; sT.input.step = 0.01; var o = sT.input.parentNode.querySelector('input.num'); if (o) o.max = max;
      if (st.T > max) st.T = +max.toFixed(2);
      sT.set(st.T);
    }
    function tinh() {
      var R = st.d / 2, Ri = st.di / 2, d = XO.dd(R, st.ty, Ri), lop = [{ ri: Ri, ro: R, G: st.G * 1000, ty: st.ty }], J = XO.J(st.d, st.di), T = Math.min(st.T * 1e6, 0.995 * d.Tp), L = st.L * 1000;
      var k = T <= d.Ty ? T / (st.G * 1000 * J) : XO.kTuT(T, lop), ry = k > 0 ? Math.min(R, st.ty / (st.G * 1000 * k)) : R, ku = T / (st.G * 1000 * J);
      return { R: R, Ri: Ri, d: d, J: J, T: T, k: k, ry: ry, phi: k * L, du: (k - ku) * L,
        load: function (x) { return Math.min(st.ty, st.G * 1000 * k * x); }, un: function (x) { return T * x / J; } };
    }
    function ve() {
      r = tinh();
      out('s', r.T <= r.d.Ty * 1.000001 ? 'đàn hồi: tháo tải không còn gì' : (r.ry <= r.Ri ? 'chảy toàn bộ thành' : 'đàn dẻo: lớp ngoài đã chảy'));
      out('tt', F(r.d.Ty / 1e6) + ' ; ' + F(r.d.Tp / 1e6));
      out('ry', r.T <= r.d.Ty * 1.000001 ? '— (chưa chảy)' : F(r.ry, 1));
      out('phi', F(XO.deg(r.phi), 2) + '°'); out('du', F(Math.abs(r.du) < 1e-9 ? 0 : XO.deg(r.du), 2) + '°');
      out('tau', F(r.load(r.R) - r.un(r.R), 1));
      if (B && B.board) B.board.update();
    }
    var H = [6.2, 0.4, -5.4], W = 7;
    function draw(board, C) {
      r = tinh();
      var k = function () { return 2.1 / Math.max(st.ty, r.un(r.R), 1); }, X = function (x) { return W * x / r.R; };
      var ds = [['khi đang chịu T', function (x) { return r.load(x); }, C.orange], ['phần tháo (đàn hồi)', function (x) { return r.un(x); }, C.purple], ['ứng suất dư', function (x) { return r.load(x) - r.un(x); }, C.red]];
      ds.forEach(function (q, i) {
        var y0 = H[i];
        var pts = function () { var p = [], j, x, a = r.Ri, xs = []; for (j = 0; j <= 60; j++) xs.push(a + (r.R - a) * j / 60); if (r.ry > a && r.ry < r.R) { xs.push(r.ry); xs.sort(function (m, n) { return m - n; }); } for (j = 0; j < xs.length; j++) { x = xs[j]; p.push([X(x), y0 + k() * q[1](x)]); } return p; };
        CO.draw(board, function () { var p = pts(); return [[[p[0][0], y0]].concat(p, [[W, y0], [p[0][0], y0]])]; }, { color: q[2], width: 2.6, fill: q[2], opacity: 0.18 });
        CO.draw(board, [[[0, y0], [W + 0.2, y0]]], { color: C.text, width: 1.2 });
        CO.draw(board, [[[0, y0 - (i === 2 ? 1.6 : 0)], [0, y0 + 2.5]]], { color: C.muted, width: 1 });
        CO.text(board, [0.15, y0 + 2.75], q[0], q[2], { fontSize: 14, anchorX: 'left', cssStyle: 'font-weight:600' });
        CO.text(board, function () { return [W + 0.25, y0 + k() * q[1](r.R)]; }, function () { return F(q[1](r.R), 0); }, q[2], { fontSize: 13, anchorX: 'left' });
        CO.draw(board, function () { return r.ry < r.R - 1e-9 && r.ry > r.Ri ? [[[X(r.ry), y0 + (i === 2 ? -1.4 : 0)], [X(r.ry), y0 + 2.3]]] : []; }, { color: C.muted, width: 1.2, dash: 2 });
      });
      CO.text(board, function () { return [X(r.ry), H[2] - 1.75]; }, function () { return r.ry < r.R - 1e-9 && r.ry > r.Ri ? 'ρ_e = ' + F(r.ry, 1) + ' mm' : ''; }, C.muted, { fontSize: 13 });
      CO.text(board, [0, H[2] - 1.75], 'ρ = 0', C.muted, { fontSize: 12 }); CO.text(board, [W, H[2] - 2.25], 'ρ = R', C.muted, { fontSize: 12 });
    }
    B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-0.8, 9.4, 8.4, -9.8], 1.25, 700), ratio: 1.25, maxH: 700, aria: 'Ứng suất khi chất tải, tháo tải và ứng suất dư', hint: 'Kéo thanh trượt T qua giá trị T_ch' });
    thang();
    if (B) B.build(draw);
    ve();
    el.__debug = function () { return st; };
  });
})();
