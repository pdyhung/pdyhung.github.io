/* ch02 bài 7: khả năng chịu lực của một bulông.
   Bulông thường (độ chính xác B): [N]_vb = f_vb γ_b A n_v ; [N]_cb = f_cb γ_b d Σt ; [N]_tb = f_tb A_bn.
   Bulông cường độ cao chịu trượt: [N]_b = f_hb A_bn μ γ_b1/γ_b2 cho một mặt ma sát, nhân n_f mặt. f_hb = 0,7 f_ub.
   μ, γ_b2 trong minh họa là GIÁ TRỊ MINH HỌA (thanh trượt), khi thiết kế tra bảng của tiêu chuẩn. */
(function () {
  'use strict';
  GeoWidget.register('ch02_bulong', function (ui, el) {
    var L = GeoWidget.ch02, S = GeoWidget.Steel, fmt = GeoWidget.fmt;
    var D = { kind: 'thuong', cls: '5.6', hcls: '10.9', d: 20, grade: 'CCT38', nv: 1, t1: 10, t2: 12, tc: 8, gb: 0.9, mu: 0.42, gb2: 1.17, nb: 10 };
    var st = Object.assign({}, D), ctl = {};
    var sK = ui.select({ label: 'Loại bulông', value: st.kind, options: [['thuong', 'Bulông thường (chịu cắt, ép mặt, kéo)'], ['cdc', 'Bulông cường độ cao (chịu trượt)']], onChange: function (v) { st.kind = v; redraw(); } });
    var sC = ui.select({ label: 'Cấp độ bền bulông thường', value: st.cls, options: ['4.6', '5.6', '6.6', '8.8', '10.9'].map(function (c) { return [c, 'Lớp ' + c + ' (f_vb = ' + S.BOLTS[c].fvb + ', f_tb = ' + S.BOLTS[c].ftb + ' MPa)']; }), onChange: function (v) { st.cls = v; redraw(); } });
    var sH = ui.select({ label: 'Cấp bulông cường độ cao', value: st.hcls, options: [['8.8', '8.8 (f_ub = 800 MPa)'], ['10.9', '10.9 (f_ub = 1000 MPa)']], onChange: function (v) { st.hcls = v; redraw(); } });
    var sD = ui.select({ label: 'Đường kính d', value: String(st.d), options: [16, 20, 22, 24].map(function (d) { return [String(d), 'M' + d + ' (A = ' + fmt(L.Abolt(d), 0) + ', A_bn = ' + S.ABN[d] + ' mm²)']; }), onChange: function (v) { st.d = +v; redraw(); } });
    var sG = ui.select({ label: 'Mác thép bản nối', value: st.grade, options: L.GRADES, onChange: function (v) { st.grade = v; redraw(); } });
    var sN = ui.select({ label: 'Sơ đồ liên kết', value: String(st.nv), options: [['1', 'Ghép chồng hai bản: 1 mặt cắt'], ['2', 'Bản giữa kẹp hai bản ghép: 2 mặt cắt']], onChange: function (v) { st.nv = +v; redraw(); } });
    ctl.t1 = ui.slider({ label: 'Chiều dày bản 1 (bản trên / bản giữa)', min: 4, max: 30, step: 1, value: st.t1, unit: 'mm', onInput: function (v) { st.t1 = v; redraw(); } });
    ctl.t2 = ui.slider({ label: 'Chiều dày bản 2 (ghép chồng)', min: 4, max: 30, step: 1, value: st.t2, unit: 'mm', onInput: function (v) { st.t2 = v; redraw(); } });
    ctl.tc = ui.slider({ label: 'Chiều dày mỗi bản ghép', min: 4, max: 20, step: 1, value: st.tc, unit: 'mm', onInput: function (v) { st.tc = v; redraw(); } });
    ctl.mu = ui.slider({ label: 'Hệ số ma sát μ (minh họa)', min: 0.25, max: 0.6, step: 0.01, value: st.mu, decimals: 2, onInput: function (v) { st.mu = v; redraw(); } });
    ctl.gb2 = ui.slider({ label: 'Hệ số độ tin cậy γ_b2 (minh họa)', min: 1, max: 1.7, step: 0.01, value: st.gb2, decimals: 2, onInput: function (v) { st.gb2 = v; redraw(); } });
    ctl.nb = ui.slider({ label: 'Số bulông trong liên kết n', min: 1, max: 20, step: 1, value: st.nb, onInput: function (v) { st.nb = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { var k = st.kind; st = Object.assign({}, D, { kind: k }); Object.keys(ctl).forEach(function (q) { ctl[q].set(st[q]); }); sC.value = st.cls; sH.value = st.hcls; sD.value = String(st.d); sG.value = st.grade; sN.value = String(st.nv); redraw(); }, 'btn secondary');
    var out = ui.readout([['a', 'Σt nhỏ nhất (ép mặt về một phía)'], ['b', '[N]_vb (cắt)'], ['c', '[N]_cb (ép mặt), f_cb'], ['d', '[N]_tb (kéo)'], ['e', '[N]_min chịu cắt và quyết định bởi']]);
    var B = GeoWidget.board2d(ui, { bbox: [-80, 80, 80, -80], axis: false, grid: false, ratio: 0.62, maxH: 420,
      hint: 'Mặt cắt dọc qua bulông · đỏ đứt: mặt cắt bulông (mặt trượt) · mũi tên: lực truyền giữa các bản', aria: 'Bulông chịu cắt và ép mặt trong liên kết ghép chồng hoặc có bản ghép' });
    var r = {};
    function calc() {
      var g = S.grade(st.grade), A = L.Abolt(st.d), Abn = S.ABN[st.d];
      var plates = st.nv === 1 ? [st.t1, st.t2] : [st.tc, st.t1, st.tc];
      var stmin = st.nv === 1 ? Math.min(st.t1, st.t2) : Math.min(st.t1, 2 * st.tc);
      r = { g: g, A: A, Abn: Abn, plates: plates, stmin: stmin };
      if (st.kind === 'thuong') {
        r.c = L.boltCap({ cls: st.cls, d: st.d, grade: st.grade, nv: st.nv, st: stmin, gb: st.gb });
      } else {
        var fub = S.BOLTS[st.hcls].fub, fhb = 0.7 * fub, gb1 = st.nb < 5 ? 0.8 : st.nb < 10 ? 0.9 : 1.0;
        var one = fhb * Abn * st.mu * gb1 / st.gb2 / 1000;
        r.h = { fub: fub, fhb: fhb, gb1: gb1, one: one, tot: one * st.nv };
      }
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), d = st.d, P = r.plates, T = P.reduce(function (s, x) { return s + x; }, 0), y = T / 2, W = 70;
      var cols = [C.fillBlue, C.fillOrange, C.fillBlue];
      P.forEach(function (t, i) {
        var y0 = y - t, left = st.nv === 1 ? (i === 0 ? -W : -W * 0.4) : (i === 1 ? -W : -W * 0.4), right = st.nv === 1 ? (i === 0 ? W * 0.4 : W) : (i === 1 ? W * 0.4 : W);
        if (st.nv === 2 && i !== 1) { left = -W * 0.2; right = W; }
        M.poly([[left, y0], [right, y0], [right, y], [left, y]], { fill: cols[i % 3], color: C.text, width: 1.2 });
        var dir = (st.nv === 1 ? (i === 0 ? -1 : 1) : (i === 1 ? -1 : 1));
        var xa = dir < 0 ? left : right;
        M.force([xa, y - t / 2], [xa + dir * 18, y - t / 2], '', { color: C.red, width: 2 });
        y = y0;
      });
      // thân bulông, đầu và đai ốc
      M.poly([[-d / 2, -T / 2 - 1], [d / 2, -T / 2 - 1], [d / 2, T / 2 + 1], [-d / 2, T / 2 + 1]], { fill: C.bg, color: C.text, width: 1.5 });
      M.poly([[-d * 0.85, T / 2], [d * 0.85, T / 2], [d * 0.85, T / 2 + 0.65 * d], [-d * 0.85, T / 2 + 0.65 * d]], { fill: C.bg, color: C.text, width: 1.5 });
      M.poly([[-d * 0.85, -T / 2], [d * 0.85, -T / 2], [d * 0.85, -T / 2 - 0.8 * d], [-d * 0.85, -T / 2 - 0.8 * d]], { fill: C.bg, color: C.text, width: 1.5 });
      var yy = T / 2;
      for (var i = 0; i < P.length - 1; i++) { yy -= P[i]; M.line([-d * 1.6, yy], [d * 1.6, yy], { color: C.red, width: 2.5, dash: 2 }); }
      M.text([d * 1.8, T / 2 - P[0] - 2], st.kind === 'thuong' ? 'n_v = ' + st.nv : 'n_f = ' + st.nv, { color: C.red, size: 13, ax: 'left' });
      M.text([0, T / 2 + 0.65 * d + 8], 'M' + d, { color: C.text, size: 13 });
    }
    function redraw() {
      calc();
      var th = st.kind === 'thuong';
      L.show(sC, th); L.show(sH, !th); L.show(ctl.mu, !th); L.show(ctl.gb2, !th); L.show(ctl.nb, !th);
      L.show(ctl.t2, st.nv === 1); L.show(ctl.tc, st.nv === 2);
      out('a', fmt(r.stmin, 0) + ' mm' + (st.nv === 2 ? ' = min(t_giữa ; 2t_ghép)' : ''));
      if (th) {
        var c = r.c;
        out('b', c.fvb + ' · 0,9 · ' + fmt(c.A, 0) + ' · ' + st.nv + ' = ' + fmt(c.vb, 1) + ' kN');
        out('c', fmt(c.cb, 1) + ' kN, f_cb = ' + fmt(c.fcb, 1) + ' MPa');
        out('d', c.ftb + ' · ' + c.Abn + ' = ' + fmt(c.tb, 1) + ' kN');
        out('e', fmt(c.min, 1) + ' kN · ' + c.gov);
      } else {
        var h = r.h;
        out('b', 'f_hb = 0,7 · ' + h.fub + ' = ' + fmt(h.fhb, 0) + ' MPa ; γ_b1 = ' + fmt(h.gb1, 1));
        out('c', '[N]_b một mặt ma sát = ' + fmt(h.one, 1) + ' kN');
        out('d', 'không xét (bulông làm việc chịu trượt)');
        out('e', 'n_f [N]_b = ' + st.nv + ' · ' + fmt(h.one, 1) + ' = ' + fmt(h.tot, 1) + ' kN');
      }
      var T = r.plates.reduce(function (s, x) { return s + x; }, 0);
      L.view(ui, B, [-100, T / 2 + 0.65 * st.d + 18, 100, -T / 2 - 0.8 * st.d - 10], 0.62, 420, draw);
    }
    redraw();
    el.__debug = function () { return r; };
  });
})();
