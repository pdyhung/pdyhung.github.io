/* ch02 bài 4: liên kết hàn góc.
   Chế độ 1: hai thép góc đều cạnh hàn vào bản mã bằng đường hàn sống và mép; lực chia theo k (sống) và 1 − k (mép).
   Chế độ 2: nối hai bản thép bằng hai bản ghép (trên, dưới), mỗi bên mối nối có 4 đường hàn góc cạnh.
   Chiều dài cần thiết: l = N_i / (n (β f_w)_min h_f γ_c) + 10 mm, làm tròn lên bội số 10 mm. */
(function () {
  'use strict';
  GeoWidget.register('ch02_thep_goc', function (ui, el) {
    var L = GeoWidget.ch02, S = GeoWidget.Steel, fmt = GeoWidget.fmt;
    var D = { mode: 'goc', grade: 'CCT38', el: 'N42', N: 500, bL: 80, tL: 8, k: 0.7, hs: 8, hm: 6, tg: 12, b: 240, t: 12, bc: 200, tc: 8, hf: 6, gc: 1 };
    var st = Object.assign({}, D), ctl = {};
    var sM = ui.select({ label: 'Loại liên kết', value: st.mode, options: [['goc', 'Hai thép góc hàn vào bản mã'], ['ghep', 'Nối hai bản bằng hai bản ghép']], onChange: function (v) { st.mode = v; redraw(); } });
    var sG = ui.select({ label: 'Mác thép', value: st.grade, options: L.GRADES, onChange: function (v) { st.grade = v; redraw(); } });
    var sE = ui.select({ label: 'Que hàn', value: st.el, options: L.ELS, onChange: function (v) { st.el = v; redraw(); } });
    ctl.N = ui.slider({ label: 'Lực kéo N', min: 50, max: 1500, step: 10, value: st.N, unit: 'kN', onInput: function (v) { st.N = v; redraw(); } });
    ctl.bL = ui.slider({ label: 'Cạnh thép góc b', min: 50, max: 160, step: 5, value: st.bL, unit: 'mm', onInput: function (v) { st.bL = v; redraw(); } });
    ctl.tL = ui.slider({ label: 'Chiều dày thép góc t', min: 4, max: 16, step: 1, value: st.tL, unit: 'mm', onInput: function (v) { st.tL = v; redraw(); } });
    var sk = ui.select({ label: 'Hệ số phân phối k (sống)', value: String(st.k), options: [['0.7', 'k = 0,70: thép góc đều cạnh'], ['0.75', 'k = 0,75: không đều, ghép cạnh ngắn'], ['0.65', 'k = 0,65: không đều, ghép cạnh dài']], onChange: function (v) { st.k = +v; redraw(); } });
    ctl.hs = ui.slider({ label: 'h_f ở sống', min: 4, max: 16, step: 1, value: st.hs, unit: 'mm', onInput: function (v) { st.hs = v; redraw(); } });
    ctl.hm = ui.slider({ label: 'h_f ở mép', min: 4, max: 16, step: 1, value: st.hm, unit: 'mm', onInput: function (v) { st.hm = v; redraw(); } });
    ctl.tg = ui.slider({ label: 'Chiều dày bản mã', min: 6, max: 25, step: 1, value: st.tg, unit: 'mm', onInput: function (v) { st.tg = v; redraw(); } });
    ctl.b = ui.slider({ label: 'Bản nối: bề rộng b', min: 100, max: 500, step: 10, value: st.b, unit: 'mm', onInput: function (v) { st.b = v; redraw(); } });
    ctl.t = ui.slider({ label: 'Bản nối: chiều dày t', min: 6, max: 30, step: 1, value: st.t, unit: 'mm', onInput: function (v) { st.t = v; redraw(); } });
    ctl.bc = ui.slider({ label: 'Bản ghép: bề rộng b_g', min: 80, max: 480, step: 10, value: st.bc, unit: 'mm', onInput: function (v) { st.bc = v; redraw(); } });
    ctl.tc = ui.slider({ label: 'Bản ghép: chiều dày t_g', min: 4, max: 20, step: 1, value: st.tc, unit: 'mm', onInput: function (v) { st.tc = v; redraw(); } });
    ctl.hf = ui.slider({ label: 'h_f đường hàn bản ghép', min: 4, max: 14, step: 1, value: st.hf, unit: 'mm', onInput: function (v) { st.hf = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { var m = st.mode; st = Object.assign({}, D, { mode: m }); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); sG.value = st.grade; sE.value = st.el; sk.value = String(st.k); redraw(); }, 'btn secondary');
    var out = ui.readout([['w', '(β f_w)_min'], ['a', 'Lực truyền'], ['b', 'Chiều dài tính toán cần thiết l_w'], ['c', 'Chiều dài thực chọn l (+10 mm, làm tròn)'], ['d', 'Điều kiện cấu tạo'], ['e', 'Kiểm tra cấu kiện']]);
    var B = GeoWidget.board2d(ui, { bbox: [-100, 200, 500, -200], axis: false, grid: false, ratio: 0.62, maxH: 430,
      hint: 'Mặt bằng liên kết · cam: đường hàn góc, ghi chiều dài thực (mm)', aria: 'Liên kết hàn góc thép góc vào bản mã hoặc bản ghép' });
    var r = {};
    function up10(x) { return Math.ceil(x / 10 - 1e-9) * 10; }
    function calc() {
      var w = L.weldMin(st.grade, st.el), g = S.grade(st.grade), bfw = w.bfw;
      r = { w: w, g: g };
      if (st.mode === 'goc') {
        var Ns = st.k * st.N / 2, Nm = (1 - st.k) * st.N / 2;              // mỗi thép góc: một đường sống, một đường mép
        var lws = Ns * 1e3 / (bfw * st.hs), lwm = Nm * 1e3 / (bfw * st.hm);
        var ls = up10(Math.max(lws, 4 * st.hs, 40) + 10), lm = up10(Math.max(lwm, 4 * st.hm, 40) + 10);
        var ang = S.angle(st.bL, st.tL), sig = st.N * 1e3 / (2 * ang.A);
        var hsmax = 1.2 * Math.min(st.tL, st.tg), hmmax = st.tL >= 6 ? st.tL - 1 : st.tL;
        r.goc = { Ns: Ns, Nm: Nm, lws: lws, lwm: lwm, ls: ls, lm: lm, A: ang.A, sig: sig, hsmax: hsmax, hmmax: hmmax, z0: ang.z0,
          okh: st.hs <= hsmax + 1e-9 && st.hm <= hmmax && st.hs >= L.hfMin(Math.max(st.tL, st.tg)) && st.hm >= L.hfMin(Math.max(st.tL, st.tg)),
          okl: ls - 10 <= 85 * w.bf * st.hs && lm - 10 <= 85 * w.bf * st.hm, us: sig / g.f };
      } else {
        var lw = st.N * 1e3 / (4 * bfw * st.hf), l = up10(Math.max(lw, 4 * st.hf, 40) + 10);
        var Ac = 2 * st.bc * st.tc, A = st.b * st.t;
        r.ghep = { lw: lw, l: l, Ac: Ac, A: A, sig: st.N * 1e3 / A, sigc: st.N * 1e3 / Ac, hmax: 1.2 * Math.min(st.t, st.tc), hmin: L.hfMin(Math.max(st.t, st.tc)),
          okl: l - 10 <= 85 * w.bf * st.hf, okb: st.bc <= st.b - 2 * st.hf };
      }
    }
    function drawGoc(board, C) {
      var M = GeoWidget.mech(board, C), q = r.goc, bL = st.bL, z0 = q.z0, X = Math.max(q.ls, q.lm) + 60;
      // bản mã (hình thang), thép góc nằm trên, sống ở dưới (y = 0), mép ở trên (y = bL)
      M.poly([[-40, -50], [X + 20, -50], [X + 20, bL + 50], [-40, bL + 50]], { fill: C.bg, color: C.text });
      M.text([X, -38], 'bản mã', { color: C.muted, size: 12, ax: 'right' });
      M.poly([[0, 0], [X + 260, 0], [X + 260, bL], [0, bL]], { fill: C.fillBlue, color: C.blue, width: 1.5 });
      M.line([0, z0], [X + 260, z0], { color: C.blue, width: 1, dash: 2 });
      M.text([X + 150, z0 + 9], 'trục thép góc (z₀ = ' + fmt(z0, 1) + ')', { color: C.blue, size: 11 });
      M.line([0, -1], [q.ls, -1], { color: C.orange, width: 6 });
      M.line([0, bL + 1], [q.lm, bL + 1], { color: C.orange, width: 6 });
      M.text([q.ls / 2, -22], 'sống: l = ' + q.ls + ', hf = ' + st.hs, { color: C.orange, size: 13 });
      M.text([q.lm / 2, bL + 22], 'mép: l = ' + q.lm + ', hf = ' + st.hm, { color: C.orange, size: 13 });
      M.force([X + 150, z0], [X + 250, z0], 'N/2 = ' + fmt(st.N / 2, 0) + ' kN', { color: C.red, labelAt: [X + 200, z0 - 18] });
    }
    function drawGhep(board, C) {
      var M = GeoWidget.mech(board, C), q = r.ghep, hb = st.b / 2, hc = st.bc / 2, l = q.l, Lc = 2 * l + 20, X = Lc / 2 + 160;
      M.poly([[-X, -hb], [-5, -hb], [-5, hb], [-X, hb]], { fill: C.bg, color: C.text });
      M.poly([[5, -hb], [X, -hb], [X, hb], [5, hb]], { fill: C.bg, color: C.text });
      M.poly([[-Lc / 2, -hc], [Lc / 2, -hc], [Lc / 2, hc], [-Lc / 2, hc]], { fill: C.fillBlue, color: C.blue, width: 1.5 });
      [-1, 1].forEach(function (s) {
        M.line([s * 10, hc], [s * (10 + l), hc], { color: C.orange, width: 6 });
        M.line([s * 10, -hc], [s * (10 + l), -hc], { color: C.orange, width: 6 });
      });
      M.text([-(10 + l / 2), hc + 16], 'l = ' + l, { color: C.orange, size: 13 });
      M.text([0, 0], 'bản ghép ' + st.bc + '×' + st.tc + ' (trên và dưới)', { color: C.blue, size: 12 });
      M.force([-X + 10, 0], [-X - 90, 0], fmt(st.N, 0) + ' kN', { color: C.red, labelAt: [-X - 45, 20] });
      M.force([X - 10, 0], [X + 90, 0], fmt(st.N, 0) + ' kN', { color: C.red, labelAt: [X + 45, 20] });
    }
    function redraw() {
      calc();
      var g = st.mode === 'goc';
      ['bL', 'tL', 'hs', 'hm', 'tg'].forEach(function (k) { L.show(ctl[k], g); }); L.show(sk, g);
      ['b', 't', 'bc', 'tc', 'hf'].forEach(function (k) { L.show(ctl[k], !g); });
      out('w', fmt(r.w.bfw, 1) + ' MPa (' + r.w.gov + ')');
      if (g) {
        var q = r.goc;
        out('a', 'mỗi thép góc: sống ' + fmt(q.Ns, 1) + ' kN, mép ' + fmt(q.Nm, 1) + ' kN');
        out('b', 'sống ' + fmt(q.lws, 1) + ' mm ; mép ' + fmt(q.lwm, 1) + ' mm');
        out('c', 'sống ' + q.ls + ' mm ; mép ' + q.lm + ' mm');
        out('d', 'h_f sống ≤ ' + fmt(q.hsmax, 1) + ', h_f mép ≤ ' + q.hmmax + ', h_f ≥ ' + L.hfMin(Math.max(st.tL, st.tg)) + (q.okh ? ' ✓' : ' ✗') + ' ; l_w ≤ 85β_f h_f' + (q.okl ? ' ✓' : ' ✗'));
        out('e', 'σ = N/(2A) = ' + fmt(q.sig, 1) + ' MPa, A = ' + fmt(q.A / 100, 2) + ' cm² → ' + L.ok(q.us));
        L.view(ui, B, [-60, st.bL + 70, Math.max(q.ls, q.lm) + 340, -70], 0.62, 430, drawGoc);
      } else {
        var p = r.ghep;
        out('a', 'mỗi bên mối nối: 4 đường hàn cạnh, mỗi đường ' + fmt(st.N / 4, 1) + ' kN');
        out('b', fmt(p.lw, 1) + ' mm mỗi đường');
        out('c', p.l + ' mm mỗi đường');
        var okh = st.hf >= p.hmin && st.hf <= p.hmax + 1e-9;
        out('d', p.hmin + ' ≤ h_f ≤ ' + fmt(p.hmax, 1) + (okh ? ' ✓' : ' ✗') + ' ; l_w ≤ 85β_f h_f' + (p.okl ? ' ✓' : ' ✗') + ' ; b_g ≤ b − 2h_f' + (p.okb ? ' ✓' : ' ✗'));
        out('e', 'ΣA_ghép = ' + fmt(p.Ac / 100, 1) + ' cm² ' + (p.Ac >= p.A ? '≥' : '<') + ' A = ' + fmt(p.A / 100, 1) + ' cm² ; σ_bản = ' + fmt(p.sig, 1) + ' MPa → ' + L.ok(p.sig / r.g.f));
        var X = p.l + 180;
        L.view(ui, B, [-X - 110, st.b / 2 + 50, X + 110, -st.b / 2 - 30], 0.62, 430, drawGhep);
      }
    }
    redraw();
    el.__debug = function () { return r; };
  });
})();
