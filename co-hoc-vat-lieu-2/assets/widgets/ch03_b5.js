/* ch03_b5.js — Tiết diện rỗng: J, W, khối lượng, τ; so với trục đặc cùng khối lượng. */
(function () {
  'use strict';
  GeoWidget.register('ch03_b5', function (ui, el) {
    var dau = { Do: 60, Di: 40, T: 2 }, st = Object.assign({}, dau), B, sl = {};
    [['Do', 'Đường kính ngoài D_o', 20, 150, 1, 0, 'mm'], ['Di', 'Đường kính trong D_i', 0, 145, 1, 0, 'mm'], ['T', 'Mômen xoắn T', 0.1, 10, 0.1, 1, 'kN·m']].forEach(function (q) {
      sl[q[0]] = ui.slider({ label: q[1], min: q[2], max: q[3], step: q[4], value: st[q[0]], decimals: q[5], unit: q[6], onInput: function (v) {
        st[q[0]] = v;
        if (st.Di > st.Do - 1) { st.Di = st.Do - 1; sl.Di.set(st.Di); }
        ve();
      } });
    });
    var row = ui.row('Bài mẫu');
    function dat(o) { Object.assign(st, o); for (var k in sl) sl[k].set(st[k]); ve(); }
    ui.button(row, 'Ống 60/50', function () { dat({ Do: 60, Di: 50 }); }, 'chip');
    ui.button(row, 'Đặc 50', function () { dat({ Do: 50, Di: 0 }); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { dat(dau); }, 'btn secondary');
    var out = ui.readout([['J', 'J'], ['W', 'W_p'], ['m', 'Khối lượng thép'], ['t', 'τ max'], ['tr', 'τ mặt trong'], ['pc', 'J so đặc cùng D_o'], ['pm', 'Nặng so đặc cùng D_o'], ['sm', 'D đặc cùng khối lượng'], ['sj', 'J ống / J đặc đó']]);
    B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-4, 4.4, 10.4, -4.8], 0.66, 480), ratio: 0.66, maxH: 480, aria: 'So sánh trục rỗng và trục đặc cùng khối lượng', hint: 'Đổi D_o, D_i ở bảng bên' });
    var fm = function (v, d) { return CO.s(v, d); };
    var ds = function () { return Math.sqrt(st.Do * st.Do - st.Di * st.Di); };
    function ve() {
      var J = XO.J(st.Do, st.Di), Wp = XO.W(st.Do, st.Di), A = Math.PI / 4 * (st.Do * st.Do - st.Di * st.Di), T = st.T * 1e6;
      out('J', fm(J / 1e6, 4) + ' ×10⁶ mm⁴');
      out('W', fm(Wp / 1e3, 2) + ' ×10³ mm³');
      out('m', fm(A * 7850 / 1e6, 2) + ' kg/m');
      out('t', fm(T / Wp, 1) + ' MPa');
      out('tr', st.Di > 0 ? fm(T * st.Di / 2 / J, 1) + ' MPa' : '0 (trục đặc)');
      out('pc', fm(J / XO.J(st.Do) * 100, 1) + ' %');
      out('pm', fm(A / (Math.PI / 4 * st.Do * st.Do) * 100, 1) + ' %');
      out('sm', fm(ds(), 1) + ' mm');
      out('sj', fm(J / XO.J(ds()), 2));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var k = function () { return 3.2 / Math.max(st.Do, 1); };
      var ong = function () { var o = CO.shape.circle([0, 0], st.Do * k() / 2)[0]; if (st.Di <= 0) return [o]; return [o.concat(CO.shape.circle([0, 0], st.Di * k() / 2)[0].slice().reverse())]; };
      CO.draw(board, ong, { color: 'none', fill: C.blue, opacity: 0.3 });
      CO.draw(board, function () { var L = [CO.shape.circle([0, 0], st.Do * k() / 2)[0]]; if (st.Di > 0) L.push(CO.shape.circle([0, 0], st.Di * k() / 2)[0]); return L; }, { color: C.text, width: 2 });
      CO.draw(board, function () { return [CO.shape.circle([6.6, 0], ds() * k() / 2)[0]]; }, { color: C.text, width: 2, fill: C.muted, opacity: 0.4 });
      CO.text(board, [0, 3.7], 'trục của bạn', C.blue, { fontSize: 15 });
      CO.text(board, [6.6, 3.7], 'đặc, cùng khối lượng', C.muted, { fontSize: 15 });
      CO.text(board, [0, -3.5], function () { return 'D_o = ' + fm(st.Do, 0) + ', D_i = ' + fm(st.Di, 0) + ' mm'; }, C.text, { fontSize: 13 });
      CO.text(board, [6.6, -3.5], function () { return 'D = ' + fm(ds(), 1) + ' mm'; }, C.text, { fontSize: 13 });
    }
    if (B) B.build(draw);
    ve();
    el.__debug = function () { return st; };
  });
})();
