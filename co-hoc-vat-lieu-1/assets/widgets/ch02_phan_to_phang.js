/* Chương 2 bài 2: phân tố ứng suất phẳng. Kéo ba núm trên ba thanh trượt trong hình hoặc gõ số. */
(function () {
  'use strict';
  GeoWidget.register('ch02_phan_to_phang', function (ui, el) {
    var dau = { x: 60, y: -30, xy: 40 }, st = Object.assign({}, dau), sl = {}, H = {}, B, P;
    var RAY = { x: function (v) { return [v / 50, -4]; }, y: function (v) { return [-4.4, v / 50]; }, xy: function (v) { return [4.4, v / 50]; } };
    var NH = { x: 'σx', y: 'σy', xy: 'τxy' };
    function kep(v) { return Math.max(-100, Math.min(100, Math.round(v / 5) * 5)); }
    function datNum() { Object.keys(H).forEach(function (k) { H[k].moveTo(RAY[k](st[k])); }); }
    ['x', 'y', 'xy'].forEach(function (k) { sl[k] = ui.slider({ label: NH[k], min: -100, max: 100, step: 5, value: st[k], decimals: 0, unit: 'MPa', onInput: function (v) { st[k] = v; datNum(); ve(); } }); });
    function dat(o) { Object.assign(st, o); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); datNum(); ve(); }
    var row = ui.row();
    ui.button(row, 'Kéo đơn trục', function () { dat({ x: 80, y: 0, xy: 0 }); }, 'chip');
    ui.button(row, 'Kéo hai trục', function () { dat({ x: 80, y: 40, xy: 0 }); }, 'chip');
    ui.button(row, 'Thủy tĩnh phẳng', function () { dat({ x: -50, y: -50, xy: 0 }); }, 'chip');
    ui.button(row, 'Trượt thuần túy', function () { dat({ x: 0, y: 0, xy: 60 }); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { dat(dau); }, 'btn secondary');
    var out = ui.readout([['k', 'Loại trạng thái'], ['fx', 'Mặt +x: lực pháp / lực tiếp'], ['fy', 'Mặt +y: lực pháp / lực tiếp']]);
    B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-5.6, 4.2, 5.6, -6.4], 0.82), ratio: 0.82, aria: 'Phân tố ứng suất phẳng' }); P = CO.panel(ui);
    function loai() {
      if (!st.x && !st.y && !st.xy) return 'Không có ứng suất';
      if (st.xy) return !st.x && !st.y ? 'Trượt thuần túy' : 'Phẳng tổng quát';
      if (!st.x || !st.y) return 'Đơn trục';
      return st.x === st.y ? 'Thủy tĩnh phẳng' : 'Hai trục';
    }
    function ve() {
      out('k', loai());
      out('fx', CO.s(st.x * 100 / 1000, 1) + ' kN / ' + CO.s(st.xy * 100 / 1000, 1) + ' kN');
      out('fy', CO.s(st.y * 100 / 1000, 1) + ' kN / ' + CO.s(st.xy * 100 / 1000, 1) + ' kN');
      P('$$[\\sigma] = \\begin{bmatrix} ' + CO.n(st.x, 0) + ' & ' + CO.n(st.xy, 0) + ' \\\\ ' + CO.n(st.xy, 0) + ' & ' + CO.n(st.y, 0) + ' \\end{bmatrix} \\text{ MPa}$$<p style="text-align:center;font-size:13px;color:var(--muted)">Lực tính cho mặt 10 mm × 10 mm.</p>');
      if (B && B.board) B.board.update();
    }
    function G() { return VL.shape.phanTo([0, 0], 1.15, 0, st, { k: 1 / 52 }); }
    function draw(board, C) {
      H = {};
      CO.draw(board, function () { return G().box; }, { color: C.text, fill: C.muted, opacity: 0.14 });
      CO.draw(board, function () { return G().sig; }, { color: C.blue, width: 3 });
      CO.draw(board, function () { return G().tau; }, { color: C.orange, width: 3 });
      var chu = function (p, k, color) { CO.text(board, p, function () { return st[k] ? NH[k] + ' = ' + CO.s(st[k], 0) : ''; }, color, { fontSize: 15 }); };
      chu([2.2, 0.55], 'x', C.blue); chu([1.25, 3.55], 'y', C.blue); chu([2.2, 1.75], 'xy', C.orange);
      var ray = function (p, q, mid, ten, at, color) {
        CO.draw(board, [[p, q]].concat([p, mid, q].map(function (m) { return p[0] === q[0] ? [[m[0] - 0.14, m[1]], [m[0] + 0.14, m[1]]] : [[m[0], m[1] - 0.14], [m[0], m[1] + 0.14]]; })), { color: C.muted, width: 2 });
        CO.text(board, at, ten, color, { fontSize: 14 });
      };
      ray([-2, -4], [2, -4], [0, -4], 'σx', [0, -4.55], C.blue);
      ray([-4.4, -2], [-4.4, 2], [-4.4, 0], 'σy', [-4.4, 2.5], C.blue);
      ray([4.4, -2], [4.4, 2], [4.4, 0], 'τxy', [4.4, 2.5], C.orange);
      ['x', 'y', 'xy'].forEach(function (k) {
        var p = RAY[k](st[k]), h = board.create('point', [p[0], p[1]], { name: '', size: 7, color: k === 'xy' ? C.orange : C.blue });
        H[k] = h;
        h.on('drag', function () { st[k] = kep((k === 'x' ? h.X() : h.Y()) * 50); h.moveTo(RAY[k](st[k])); sl[k].set(st[k]); ve(); });
      });
    }
    if (B) B.build(draw);
    ve();
    el.__debug = function () { return st; };
  });
})();
