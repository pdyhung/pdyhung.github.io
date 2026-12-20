(function () {
  'use strict';
  /* Công khả dĩ cho dàn: bảng N, n, L, N·n·L/EA cộng dồn, đối chiếu chuyển vị nút từ bộ giải độ cứng.
     Dàn Pratt 4 khoang × 4 m, cao 3 m; gối cố định A, gối di động E; tải P tại các nút biên dưới B, C, D. */
  var NODES = [[0, 0], [4, 0], [8, 0], [12, 0], [16, 0], [4, 3], [8, 3], [12, 3]];
  var NAMES = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  var MEMS = [[0, 1], [1, 2], [2, 3], [3, 4], [5, 6], [6, 7], [0, 5], [7, 4], [1, 5], [2, 6], [3, 7], [5, 2], [7, 2]];
  GeoWidget.register('ch09_kha_di_dan', function (ui, el) {
    var cfg = {}; try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var EA = cfg.EA || 4e5;
    var D0 = { P: cfg.P != null ? cfg.P : 20, node: cfg.node != null ? cfg.node : 2, dir: cfg.dir || 'y', show: 'n' };
    var st = Object.assign({}, D0);
    var sP = ui.slider({ label: 'Tải P tại B, C, D', min: 0, max: 50, step: 1, value: st.P, unit: 'kN', onInput: function (v) { st.P = v; redraw(); } });
    var sN = ui.select({ label: 'Nút cần tìm chuyển vị', value: String(st.node), options: [1, 2, 3, 5, 6, 7, 4].map(function (i) { return [String(i), 'Nút ' + NAMES[i]]; }), onChange: function (v) { st.node = +v; redraw(); } });
    var sD = ui.select({ label: 'Phương', value: st.dir, options: [['y', 'Thẳng đứng (lực đơn vị hướng xuống)'], ['x', 'Nằm ngang (lực đơn vị hướng sang phải)']], onChange: function (v) { st.dir = v; redraw(); } });
    var sS = ui.select({ label: 'Hiển thị trên dàn', value: st.show, options: [['N', 'Trạng thái thật: lực N'], ['n', 'Trạng thái khả dĩ: lực n']], onChange: function (v) { st.show = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D0); sP.set(st.P); sN.value = String(st.node); sD.value = st.dir; sS.value = st.show; redraw(); }, 'btn secondary');
    var out = ui.readout([['vw', 'Công khả dĩ: Δ = Σ N·n·L/EA'], ['ex', 'Bộ giải độ cứng (chính xác)'], ['big', 'Thanh đóng góp nhiều nhất']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1.6, 5.2, 17.6, -2.6], axis: false, grid: false, ratio: 0.42, maxH: 360,
      hint: 'Cam: kéo · Xanh: nén · Số trên thanh là lực dọc (kN); ở trạng thái khả dĩ là n (không thứ nguyên)', aria: 'Dàn Pratt và lực dọc các thanh' });
    var tbl = PTKC9.tableBox(el);
    var real, unit, rR, rU;
    function model(loads) {
      return { nodes: NODES, members: MEMS.map(function (m) { return { i: m[0], j: m[1], type: 'truss' }; }), EA: EA,
        supports: [{ n: 0, type: 'pin' }, { n: 4, type: 'roller' }], loads: loads };
    }
    function draw(board, C) {
      var mod = st.show === 'N' ? real : unit, res = st.show === 'N' ? rR : rU;
      GeoWidget.drawFrame(board, C, mod, res, { size: 0.42, diagram: 'N', showReactions: false, labels: NAMES,
        labelOff: [[-1.1, 0.4], [0, -1.2], [0, -1.2], [0, -1.2], [1.1, 0.4], [-0.6, 1], [0, 1.1], [0.6, 1]] });
      if (st.show === 'n') { var M = GeoWidget.mech(board, C); M.text([8, 4.7], 'Bỏ hết tải thật, chỉ đặt lực 1 tại nút ' + NAMES[st.node], { color: C.muted, size: 13 }); }
    }
    function redraw() {
      var Ld = [1, 2, 3].map(function (n) { return { t: 'P', n: n, Fy: -st.P, label: 'P' }; });
      real = model(Ld.filter(function () { return st.P > 0; }));
      unit = model([{ t: 'P', n: st.node, Fx: st.dir === 'x' ? 1 : 0, Fy: st.dir === 'y' ? -1 : 0, label: '1' }]);
      rR = GeoWidget.Frame.solve(real); rU = GeoWidget.Frame.solve(unit);
      var sum = 0, rows = [], best = { v: 0, k: -1 };
      MEMS.forEach(function (m, k) {
        var o = rR.mem[k], N = o.N(o.L / 2), n = rU.mem[k].N(o.L / 2), c = N * n * o.L / EA * 1000;
        sum += c; if (Math.abs(c) > Math.abs(best.v)) best = { v: c, k: k };
        rows.push('<tr><td>' + NAMES[m[0]] + NAMES[m[1]] + '</td><td>' + PTKC9.f(o.L, 2) + '</td><td>' + PTKC9.f(N, 2) + '</td><td>' + PTKC9.f(n, 3) +
          '</td><td>' + PTKC9.f(c, 3) + '</td><td>' + PTKC9.f(sum, 3) + '</td></tr>');
      });
      var ex = rR.d[st.node][st.dir === 'x' ? 0 : 1] * 1000 * (st.dir === 'y' ? -1 : 1);
      tbl.innerHTML = '<table class="so-lieu"><tr><th>Thanh</th><th>L (m)</th><th>N (kN)</th><th>n</th><th>N·n·L/EA (mm)</th><th>Cộng dồn (mm)</th></tr>' + rows.join('') +
        '<tr><td colspan="4"><b>Tổng = 1·Δ</b> (EA = ' + GeoWidget.fmt(EA, 0) + ' kN cho mọi thanh)</td><td colspan="2"><b>' + PTKC9.f(sum, 3) + ' mm</b></td></tr></table>';
      var w = st.dir === 'y' ? (sum >= 0 ? 'hướng xuống' : 'hướng lên') : (sum >= 0 ? 'sang phải' : 'sang trái');
      out('vw', PTKC9.f(sum, 3) + ' mm (' + w + ')');
      out('ex', PTKC9.f(ex, 3) + ' mm');
      out('big', best.k >= 0 ? NAMES[MEMS[best.k][0]] + NAMES[MEMS[best.k][1]] + ': ' + PTKC9.f(best.v, 3) + ' mm' : '—');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, rows: tbl.textContent.length }; };
  });
})();
