/* ch02_diem_momen.js — Kéo tâm lấy mômen; tay đòn của ba lực dọc bị cắt. kN, m. */
(function () {
  'use strict';
  var XY = { A: [0, 0], B: [3, 0], C: [6, 0], F: [3, 2], G: [6, 3] };
  var CUT = [['FG', 'F', 'G'], ['FC', 'F', 'C'], ['BC', 'B', 'C']];
  var N = { FG: -8 * Math.sqrt(10), FC: -Math.sqrt(13), BC: 27 };
  GeoWidget.register('ch02_diem_momen', function (ui, el) {
    var dau = { x: 1.5, y: 3.5 }, st = Object.assign({}, dau), nx, ny, B, P;
    function dat(x, y) { st.x = +Math.max(-4, Math.min(9, x)).toFixed(2); st.y = +Math.max(-1.5, Math.min(4.5, y)).toFixed(2); nx.set(st.x); ny.set(st.y); ve(); }
    nx = ui.slider({ label: 'Hoành độ M', min: -4, max: 9, step: 0.1, value: st.x, decimals: 2, unit: 'm', onInput: function (v) { st.x = v; ve(); } });
    ny = ui.slider({ label: 'Tung độ M', min: -1.5, max: 4.5, step: 0.1, value: st.y, decimals: 2, unit: 'm', onInput: function (v) { st.y = v; ve(); } });
    var row = ui.row('Đặt M tại giao điểm');
    ui.button(row, 'FG ∩ FC (F)', function () { dat(3, 2); }, 'chip');
    ui.button(row, 'FC ∩ BC (C)', function () { dat(6, 0); }, 'chip');
    ui.button(row, 'FG ∩ BC (O)', function () { dat(-3, 0); }, 'chip');
    var diem = null, out = ui.readout([['FG', 'Tay đòn của FG'], ['FC', 'Tay đòn của FC'], ['BC', 'Tay đòn của BC'], ['n', 'Số ẩn còn lại']]);
    B = CH02.board(ui, { bbox: [-4.6, 5.6, 9.8, -2.8], aria: 'Phần giàn sau khi cắt và điểm lấy mômen M kéo được' }); P = CO.panel(ui);
    function u(c) { return CO.unit(CO.sub(XY[c[2]], XY[c[1]])); }
    function he(c) { return CO.M2(CO.sub(XY[c[1]], [st.x, st.y]), u(c)); }     // mômen của lực đơn vị quanh M
    function ngoai() { var M = [st.x, st.y]; return CO.M2(CO.sub([0, 0], M), [0, 18]) + CO.M2(CO.sub([3, 0], M), [0, -12]); }
    function ve() {
      var so = 0, s = '', m0 = ngoai();
      CUT.forEach(function (c) {
        var h = he(c); out(c[0], CO.s(Math.abs(h), 2) + ' m');
        if (Math.abs(h) > 0.02) { so++; s += (s ? (h < 0 ? ' - ' : ' + ') : (h < 0 ? '-' : '')) + CO.n(Math.abs(h), 2) + '\\,N_{' + c[0] + '}'; }
      });
      out('n', so + (so === 1 ? ' — giải được ngay' : ''));
      if (Math.abs(m0) > 0.005) s += (s ? (m0 < 0 ? ' - ' : ' + ') : (m0 < 0 ? '-' : '')) + CO.n(Math.abs(m0), 2);
      var t = '';
      if (so === 1) { var c = CUT.filter(function (q) { return Math.abs(he(q)) > 0.02; })[0]; t = '$$N_{' + c[0] + '} = ' + CO.n(-m0 / he(c), 2) + '\\text{ kN}$$'; }
      P('$$\\sum M_M = 0:$$$$' + (s || '0') + ' = 0$$' + t);
      if (diem) diem.setPositionDirectly(JXG.COORDS_BY_USER, [st.x, st.y]);
      B && B.board.update();
    }
    function draw(board, C) {
      var mau = [C.purple, C.green, C.red];
      [['A', 'B'], ['A', 'F'], ['B', 'F']].forEach(function (m) { CO.draw(board, [[XY[m[0]], XY[m[1]]]], { color: C.text, width: 3.5 }); });
      CO.draw(board, CO.shape.pin([0, 0], 0.5), { color: C.muted });
      CUT.forEach(function (c, i) {
        var d = u(c), p = XY[c[1]];
        CO.draw(board, [[CO.add(p, CO.mul(-14, d)), CO.add(p, CO.mul(14, d))]], { color: mau[i], width: 1.2, dash: 2 });
        var at = c[0] === 'BC' ? [3.9, 0] : CO.add(p, CO.mul(1.1, d));
        CO.force(board, at, CO.mul(1.2, d), mau[i], { scale: 1, width: 4 });
        CO.text(board, c[0] === 'FG' ? [4.6, 3.15] : c[0] === 'FC' ? [5.35, 1.25] : [4.7, -0.4], 'N<sub>' + c[0] + '</sub>', mau[i], { fontSize: 15, cssStyle: 'font-weight:700' });
        var chan = function () { var M = [st.x, st.y], t = CO.dot(CO.sub(M, p), d); return CO.add(p, CO.mul(t, d)); };
        CO.draw(board, function () { return Math.abs(he(c)) > 0.02 ? [[[st.x, st.y], chan()]] : []; }, { color: mau[i], width: 2.5 });
      });
      CO.force(board, [0, -0.7], [0, 1.1], C.orange, { scale: 1, into: true, width: 3 }); CO.text(board, [-0.75, -2.1], 'A_y = 18', C.orange);
      CO.force(board, [3, 0], [0, -1.1], C.blue, { scale: 1, width: 3 }); CO.text(board, [3, -1.45], '12 kN', C.blue);
      [['A', -0.35, 0.3], ['B', 0.3, -0.35], ['F', -0.3, 0.3], ['C', 0, -0.4], ['G', 0, 0.35]].forEach(function (d) { CO.text(board, [XY[d[0]][0] + d[1], XY[d[0]][1] + d[2]], d[0], C.text, { fontSize: 15, cssStyle: 'font-weight:700' }); CO.draw(board, CO.shape.circle(XY[d[0]], 0.08), { color: C.text, fill: C.text, opacity: 1 }); });
      var p = diem = board.create('point', [st.x, st.y], { name: '', size: 7, color: '#e0b020', withLabel: false });
      CO.text(board, function () { return [st.x + 0.45, st.y + 0.5]; }, 'M', C.text, { fontSize: 16, cssStyle: 'font-weight:700' });
      p.on('drag', function () {
        var x = p.X(), y = p.Y(); [[3, 2], [6, 0], [-3, 0]].forEach(function (q) { if (Math.hypot(x - q[0], y - q[1]) < 0.3) { x = q[0]; y = q[1]; } });
        dat(x, y); p.coords.setCoordinates(JXG.COORDS_BY_USER, [st.x, st.y]);
      });
      board.on('update', function () { if (Math.abs(p.X() - st.x) > 1e-9 || Math.abs(p.Y() - st.y) > 1e-9) p.coords.setCoordinates(JXG.COORDS_BY_USER, [st.x, st.y]); });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
