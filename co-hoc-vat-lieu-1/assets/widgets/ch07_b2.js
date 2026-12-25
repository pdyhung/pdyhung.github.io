/* ch07_b2.js — Hoa điện trở: kéo/gõ góc ba cảm biến và số đọc → εx, εy, γxy. */
(function () {
  'use strict';
  var D = Math.PI / 180, TEN = ['a', 'b', 'c'];
  GeoWidget.register('ch07_b2', function (ui, el) {
    var dau = { ta: 0, tb: 45, tc: 90, ea: 420, eb: -60, ec: -180 }, st = Object.assign({}, dau), sl = {}, B, tay = [];
    var sel = ui.select({ label: 'Loại hoa', value: '45', options: [['45', 'Hoa 45° (0°, 45°, 90°)'], ['60', 'Hoa 60° (0°, 60°, 120°)'], ['tu', 'Góc tùy chọn']], onChange: function (v) {
      if (v === '45') { st.ta = 0; st.tb = 45; st.tc = 90; } else if (v === '60') { st.ta = 0; st.tb = 60; st.tc = 120; } dongSl(); dong(); ve(); } });
    function so(k, label, a, b, buoc, dv) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: 0, unit: dv, onInput: function (v) { st[k] = v; if (k.charAt(0) === 't') { datSel('tu'); dong(); } ve(); } }); }
    so('ea', 'Số đọc εa', -1000, 1000, 10, 'µε'); so('eb', 'Số đọc εb', -1000, 1000, 10, 'µε'); so('ec', 'Số đọc εc', -1000, 1000, 10, 'µε');
    so('ta', 'Góc θa', -180, 180, 1, '°'); so('tb', 'Góc θb', -180, 180, 1, '°'); so('tc', 'Góc θc', -180, 180, 1, '°');
    function datSel(v) { if (sel && sel.set) sel.set(v); else if (sel && sel.value !== undefined) sel.value = v; else if (sel && sel.input) sel.input.value = v; }
    function dongSl() { ['ta', 'tb', 'tc'].forEach(function (k) { sl[k].set(st[k]); }); }
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); datSel('45'); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); dong(); ve(); }, 'btn secondary');
    var out = ui.readout([['x', 'εx'], ['y', 'εy'], ['g', 'γxy (góc trượt đầy đủ)'], ['kt', 'Kiểm tra: εx + εy']]);
    B = GeoWidget.board2d(ui, { bbox: CH07.fit(ui, [-6.6, 4.5, 6.6, -3.5], 8 / 13.2), ratio: 8 / 13.2, aria: 'Hoa điện trở và phân tố biến dạng', hint: 'Kéo chấm đỏ để đổi phương của từng cảm biến' });
    var P = CO.panel(ui);
    function tinh() { return VL.hoa([st.ta, st.tb, st.tc], [st.ea, st.eb, st.ec]); }
    var R = 2.9, O = [-3.2, 0];
    function goc(i) { return st['t' + TEN[i]]; }
    function mut(i) { return [O[0] + R * Math.cos(goc(i) * D), O[1] + R * Math.sin(goc(i) * D)]; }
    function dong() { tay.forEach(function (p, i) { p.moveTo(mut(i)); }); }
    function ve() {
      var e = tinh();
      if (!e) { ['x', 'y', 'g', 'kt'].forEach(function (k) { out(k, '—'); }); P('<p>Hai cảm biến cùng phương: hệ phương trình suy biến, không giải được. Hãy đổi một góc.</p>'); }
      else {
        out('x', CO.s(e.x, 1) + ' µε'); out('y', CO.s(e.y, 1) + ' µε'); out('g', CO.s(e.g, 1) + ' µε'); out('kt', CO.s(e.x + e.y, 1) + ' µε');
        var h = TEN.map(function (k, i) { var c = Math.cos(goc(i) * D), s = Math.sin(goc(i) * D); return '$$\\varepsilon_' + k + ' = ' + CO.n(c * c, 3) + '\\,\\varepsilon_x + ' + CO.n(s * s, 3) + '\\,\\varepsilon_y ' + (s * c < -1e-9 ? '- ' : '+ ') + CO.n(Math.abs(s * c), 3) + '\\,\\gamma_{xy}$$'; }).join('');
        P(h);
      }
      B && B.board && B.board.update();
    }
    function draw(board, C) {
      var mau = [C.orange, C.green, C.purple];
      tay = [];
      CO.draw(board, [[[O[0] - 0.6, 0], [O[0] + 3.5, 0]], [[O[0], -0.6], [O[0], 3.5]]], { color: C.muted, width: 1.2 });
      CO.text(board, [O[0] + 4.05, -0.4], 'x', C.muted); CO.text(board, [O[0], 3.85], 'y', C.muted);
      TEN.forEach(function (k, i) {
        var cam = function () { var a = goc(i) * D; return CH07.cam([O[0] + 1.6 * Math.cos(a), O[1] + 1.6 * Math.sin(a)], goc(i), 1.1, 0.5); };
        CO.draw(board, function () { return [[O, mut(i)]]; }, { color: mau[i], width: 1.2, dash: 2 });
        CO.draw(board, function () { return cam().de; }, { color: mau[i], width: 1, fill: mau[i], opacity: 0.18 });
        CO.draw(board, function () { return cam().luoi; }, { color: mau[i], width: 1.8 });
        CO.text(board, function () { var a = goc(i) * D; return [O[0] + (R + 0.55) * Math.cos(a), O[1] + (R + 0.55) * Math.sin(a)]; }, k, mau[i], { fontSize: 17, cssStyle: 'font-weight:700' });
        var p = board.create('point', mut(i), { name: '', size: 5, color: C.red });
        p.on('drag', function () {
          var a = Math.atan2(p.Y() - O[1], p.X() - O[0]) / D; st['t' + k] = Math.round(a); sl['t' + k].set(st['t' + k]); datSel('tu'); p.moveTo(mut(i)); ve();
        });
        tay.push(p);
      });
      var c = [3.2, 0], a = 1.5;
      CO.draw(board, VL.shape.meo(c, a, { x: 0, y: 0, g: 0 }), { color: C.muted, width: 1.2, dash: 2 });
      CO.draw(board, function () { var e = tinh(); if (!e) return []; var m = Math.max(Math.abs(e.x), Math.abs(e.y), Math.abs(e.g), 1); return VL.shape.meo(c, a, e, 0.28 / m); }, { color: C.blue, width: 2.4, fill: C.fillBlue, opacity: 0.5 });
      CO.text(board, [c[0], 3], 'phân tố (phóng đại)', C.muted, { fontSize: 13 });
      CO.text(board, [c[0] + 2.55, 0], 'x', C.muted); CO.text(board, [c[0], -2.6], function () { var e = tinh(); if (!e) return 'không xác định'; return e.g > 1e-9 ? 'γ > 0: góc khép lại' : e.g < -1e-9 ? 'γ < 0: góc mở ra' : 'γ = 0'; }, C.orange, { fontSize: 13 });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
