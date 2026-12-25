/* ch04_b1.js — Xoay mặt cắt qua phân tố, đọc θ, góc của mặt, σn, τnt. */
(function () {
  'use strict';
  var D = Math.PI / 180;
  GeoWidget.register('ch04_b1', function (ui, el) {
    var dau = { x: 80, y: 20, xy: 30, th: 30 }, st = Object.assign({}, dau), B, tay;
    var sth = ui.slider({ label: 'Góc θ của pháp tuyến', min: -90, max: 90, step: 0.5, value: st.th, decimals: 1, unit: '°', onInput: function (v) { st.th = v; sbe.value = goc(); ve(); } });
    var goc = function () { return +(st.th > 0 ? st.th - 90 : st.th + 90).toFixed(1); };
    var g = ui.group('Hoặc nhập góc β của chính mặt cắt (so với trục x)');
    var sbe = ui.number({ label: 'β (°)', value: goc(), min: -180, max: 180, onChange: function (v) { st.th = CH04.chuan(v - 90); sth.set(st.th); ve(); } }, g);
    var dong = CH04.truotUS(ui, st, function () { ve(); });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); sth.set(st.th); dong(); sbe.value = goc(); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['th', 'Pháp tuyến n: θ'], ['be', 'Mặt cắt: β'], ['sn', 'Ứng suất pháp σn'], ['tn', 'Ứng suất tiếp τnt'], ['h', 'Chiều của τnt']]);
    B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-4.6, 4.4, 4.6, -3.8], 0.9), ratio: 0.9, aria: 'Mặt cắt nghiêng qua khối phân tố', hint: 'Kéo chấm xanh lá để xoay mặt cắt' });
    var r = function () { return VL.rot(st, st.th); };
    var U = function () { return [Math.cos(st.th * D), Math.sin(st.th * D)]; };
    var T = function () { return [-Math.sin(st.th * D), Math.cos(st.th * D)]; };
    var Pt = function (u, v) { var n = U(), t = T(); return [u * n[0] + v * t[0], u * n[1] + v * t[1]]; };
    var dai = function (x) { return Math.abs(x) < 0.05 ? 0 : (x > 0 ? 1 : -1) * CH04.kep(Math.abs(x) * 2.2 / 120, 0.9, 2.6); };
    function ve() {
      var v = r();
      out('th', CH04.s(st.th) + '°'); out('be', CH04.s(goc()) + '°');
      out('sn', CH04.s(v.x) + ' MPa' + (v.x > 0.05 ? ' (kéo)' : v.x < -0.05 ? ' (nén)' : ''));
      out('tn', CH04.s(v.xy) + ' MPa');
      out('h', v.xy > 0.05 ? 'cùng chiều +t' : v.xy < -0.05 ? 'ngược chiều +t' : 'bằng 0');
      if (B && B.board) { tay.dong(); B.board.update(); }
    }
    function draw(board, C) {
      /* phân tố mờ và nửa giữ lại (phía ngược pháp tuyến) */
      var v0 = [[-2.2, -2.2], [2.2, -2.2], [2.2, 2.2], [-2.2, 2.2]];
      var nua = function () {
        var n = U(), out2 = [], i;
        for (i = 0; i < 4; i++) {
          var p = v0[i], q = v0[(i + 1) % 4], a = p[0] * n[0] + p[1] * n[1], b = q[0] * n[0] + q[1] * n[1];
          if (a <= 0) out2.push(p);
          if (a * b < 0) out2.push([p[0] + (q[0] - p[0]) * a / (a - b), p[1] + (q[1] - p[1]) * a / (a - b)]);
        }
        out2.push(out2[0]); return [out2];
      };
      CO.draw(board, [v0.concat([v0[0]])], { color: C.muted, width: 1.4, dash: 2 });
      CO.draw(board, nua, { color: C.text, fill: C.muted, opacity: 0.2 });
      CO.draw(board, function () { return [[Pt(0, -2.9), Pt(0, 2.9)]]; }, { color: C.red, width: 2.6 });
      CO.draw(board, [[[0, 0], [3.9, 0]]], { color: C.muted, width: 1.4, dash: 2 });
      CO.text(board, [4.15, 0], 'x', C.muted);
      CO.draw(board, function () { return CO.shape.arc([0, 0], 0.9, 0, st.th); }, { color: C.green, width: 2 });
      CO.text(board, function () { var a = st.th * D / 2; return [1.25 * Math.cos(a), 1.25 * Math.sin(a)]; }, function () { return Math.abs(st.th) > 12 ? 'θ' : ''; }, C.green);
      CO.draw(board, function () { return [[Pt(0, 0), Pt(3.4, 0)]].concat(CO.shape.head(Pt(3.4, 0), U(), 0.28)); }, { color: C.green, width: 1.8 });
      CO.text(board, function () { return Pt(3.75, 0); }, 'n', C.green, { fontSize: 16 });
      CO.draw(board, function () { return [[Pt(0, 2.9), Pt(0, 3.5)]].concat(CO.shape.head(Pt(0, 3.5), T(), 0.26)); }, { color: C.muted, width: 1.8 });
      CO.text(board, function () { return Pt(0, 3.85); }, 't', C.muted, { fontSize: 16 });
      CO.force(board, function () { return Pt(0.06, -0.55); }, function () { return CO.mul(dai(r().x), U()); }, C.blue, { width: 4 });
      CO.text(board, function () { var x = r().x; return Pt(dai(x) + (x >= 0 ? 0.55 : -0.55), -0.75); }, function () { return Math.abs(r().x) < 0.05 ? '' : 'σ<sub>n</sub>'; }, C.blue, { fontSize: 16 });
      CO.force(board, function () { return Pt(0.18, 0.3); }, function () { return CO.mul(dai(r().xy), T()); }, C.orange, { width: 4 });
      CO.text(board, function () { return Pt(-0.6, 0.3 + dai(r().xy) / 2); }, function () { return Math.abs(r().xy) < 0.05 ? '' : 'τ<sub>nt</sub>'; }, C.orange, { fontSize: 16 });
      tay = CH04.tayNam(board, C, [0, 0], 3, function () { return st.th; }, function (a) { st.th = a; sth.set(a); sbe.value = goc(); ve(); });
    }
    if (B) B.build(draw);
    ve();
    el.__debug = function () { return st; };
  });
})();
