/* ch03_b1.js — Trục ba mômen: kéo mặt cắt, đọc T, biểu đồ mômen xoắn (dùng XO.truc). */
(function () {
  'use strict';
  GeoWidget.register('ch03_b1', function (ui, el) {
    var dau = { m: [5, -8, 4], x: 4.5, phai: false }, st, B, pt;
    var W = 9, R = 0.55, Y = 3.2, Y0 = -1.0, num = [], sx, cb;
    function copy() { return { m: dau.m.slice(), x: dau.x, phai: dau.phai }; }
    st = copy();
    function nut() { return st.phai ? [0, 3, 6] : [3, 6, 9]; }
    function ten() { return st.phai ? ['M_A', 'M_B', 'M_C'] : ['M_B', 'M_C', 'M_D']; }
    function giai() {
      var M = st.phai ? st.m.concat([0]) : [0].concat(st.m), d = { L: 1, D: 1, G: 1 };
      return XO.truc({ doan: [d, d, d], M: M, ngam: st.phai ? 'phai' : 'trai' });
    }
    var g = ui.group('Mômen ngoài (kN·m, dương: vectơ hướng sang phải)');
    [0, 1, 2].forEach(function (i) {
      num[i] = ui.number({ label: 'Mômen thứ ' + (i + 1), min: -20, max: 20, step: 1, value: st.m[i], onChange: function (v) { st.m[i] = v; ve(); } }, g);
    });
    sx = ui.slider({ label: 'Vị trí mặt cắt x', min: 0.1, max: 8.9, step: 0.1, value: st.x, decimals: 1, unit: 'm', onInput: function (v) { st.x = v; ve(); } });
    cb = ui.checkbox('Ngàm ở đầu phải (D)', st.phai, function (v) { st.phai = v; ve(); });
    var row = ui.row('Bài mẫu');
    function mau(m, phai) { st.m = m.slice(); st.phai = phai; cb.checked = phai; num.forEach(function (e, i) { e.value = m[i]; }); ve(); }
    ui.button(row, 'Ví dụ 2', function () { mau([6, -10, 3], false); }, 'chip');
    ui.button(row, 'Đổi ngàm', function () { mau([-4, 9, -2], true); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st = copy(); mau(st.m, st.phai); sx.set(st.x); ve(); }, 'btn secondary');
    var out = ui.readout([['ten', 'Ba mômen ngoài'], ['R', 'Phản lực ngàm'], ['T', 'T trên mặt cắt đỏ'], ['seg', 'T ba đoạn (trái → phải)'], ['max', '|T| lớn nhất']]);
    B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-1.4, 5.6, 10.4, -3.6], 0.82, 560), ratio: 0.82, maxH: 560, aria: 'Trục chịu xoắn và biểu đồ mômen xoắn', hint: 'Kéo chấm đỏ để dời mặt cắt' });
    var f = function (v) { return CO.s(v, 2); };
    function Tx(r) { return r.T[Math.min(2, Math.floor(st.x / 3))]; }
    function tl() { var r = giai(); return Math.max(1, Math.max.apply(null, r.T.map(Math.abs))); }
    function ve() {
      var r = giai(), t = ten(), k = st.phai ? r.R.phai : r.R.trai;
      out('ten', t.map(function (x, i) { return x.replace('_', '') + ' = ' + f(st.m[i]); }).join(' ; ') + ' kN·m');
      out('R', (st.phai ? 'MD = ' : 'MA = ') + f(k) + ' kN·m');
      out('T', f(Tx(r)) + ' kN·m');
      out('seg', r.T.map(f).join(' ; ') + ' kN·m');
      out('max', f(Math.max.apply(null, r.T.map(Math.abs))) + ' kN·m');
      if (B && B.board) { if (pt) pt.moveTo([st.x, Y - R - 0.5]); B.board.update(); }
    }
    function draw(board, C) {
      var o = { y: Y };
      var tru = function (a, b) { return XO.shape.tru(a, b, R, o); };
      /* phần bỏ đi: nét mảnh đứt; phần giữ lại (bên phải): tô đậm */
      CO.draw(board, function () { var q = tru(0, st.x); return q.vien.concat(q.than); }, { color: C.muted, width: 1.2, dash: 2 });
      CO.draw(board, function () { return tru(st.x, W).than; }, { color: C.text, width: 1, fill: C.muted, opacity: 0.2 });
      CO.draw(board, function () { return tru(st.x, W).vien; }, { color: C.text, width: 2 });
      CO.draw(board, function () { return [[[st.phai ? W + 0.15 : -0.15, Y - 1.3], [st.phai ? W + 0.15 : -0.15, Y + 1.3]]]; }, { color: C.text, width: 3 });
      CO.draw(board, function () { var x = st.phai ? W + 0.15 : -0.15, d = st.phai ? 0.3 : -0.3, L = []; for (var i = 0; i < 9; i++) L.push([[x, Y - 1.25 + i * 0.3], [x + d, Y - 1.5 + i * 0.3]]); return L; }, { color: C.muted, width: 1.2 });
      CO.draw(board, function () { return XO.shape.vong(st.x, R, o); }, { color: C.red, width: 4 });
      [0, 1, 2].forEach(function (i) {
        var x = function () { return nut()[i]; };
        CO.draw(board, function () { return st.m[i] ? XO.shape.mm(x(), R + 0.4, st.m[i], o) : []; }, { color: C.purple, width: 3 });
        CO.text(board, function () { return [x(), Y + R + 0.85]; }, function () { return st.m[i] ? f(Math.abs(st.m[i])) + ' kN·m' : ''; }, C.purple, { fontSize: 14 });
      });
      ['A', 'B', 'C', 'D'].forEach(function (c, i) { CO.text(board, [3 * i + (i === 0 ? 0.2 : i === 3 ? -0.2 : 0), Y - R - 1.05], c, C.text, { fontSize: 15 }); });
      CO.draw(board, [[[-0.3, Y0], [9.6, Y0]]], { color: C.text, width: 1.6 });
      CO.text(board, [-0.8, Y0], 'T', C.purple, { fontSize: 16 });
      var h = function (i) { return Y0 + 1.6 * giai().T[i] / tl(); };
      [0, 1, 2].forEach(function (i) {
        CO.draw(board, function () { var y = h(i); return [[[3 * i, Y0], [3 * i, y], [3 * i + 3, y], [3 * i + 3, Y0], [3 * i, Y0]]]; }, { color: C.purple, width: 2, fill: C.purple, opacity: 0.15 });
        CO.text(board, function () { var v = giai().T[i]; return [3 * i + 0.9, h(i) + (v >= 0 ? 0.35 : -0.35)]; }, function () { return f(giai().T[i]); }, C.purple, { fontSize: 14 });
      });
      CO.draw(board, function () { return [[[st.x, Y - R - 0.5], [st.x, -3.1]]]; }, { color: C.red, width: 1.4, dash: 2 });
      pt = board.create('point', [st.x, Y - R - 0.5], { name: '', size: 5, color: C.red, strokeColor: C.red, fillColor: C.red, withLabel: false });
      pt.on('drag', function () { var x = Math.round(Math.max(0.1, Math.min(8.9, pt.X())) * 10) / 10; st.x = x; sx.set(x); pt.moveTo([x, Y - R - 0.5]); ve(); });
    }
    if (B) B.build(draw);
    ve();
    el.__debug = function () { return st; };
  });
})();
