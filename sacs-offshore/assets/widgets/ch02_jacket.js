/* ch02 bài 1: mặt đứng một mặt jacket 4 chân — độ sâu nước, độ dốc chân 1:n, số khoang giằng, cách chia khoang, kiểu giằng.
   In bề rộng đáy, chiều dài chân, góc giằng và toạ độ nút của chân trái. Gốc toạ độ: x = 0 ở trục đối xứng, z = 0 ở MSL. */
(function () {
  'use strict';
  GeoWidget.register('ch02_jacket', function (ui, el) {
    var J = GeoWidget.ch02, fmt = GeoWidget.fmt;
    var D = { d: 60, top: 8, w0: 12, n: 8, N: 4, mode: 'prop', brace: 'X' };
    var st = Object.assign({}, D), ctl = {};
    function sl(k, label, min, max, step, dec, unit) { ctl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    sl('d', 'Độ sâu nước d (MSL tới đáy biển)', 20, 150, 1, 0, 'm');
    sl('top', 'Cao độ đỉnh jacket (trên MSL)', 4, 20, 0.5, 1, 'm');
    sl('w0', 'Khoảng cách chân ở đỉnh w₀', 8, 30, 0.5, 1, 'm');
    sl('n', 'Độ dốc chân 1 : n (ngang : đứng)', 6, 20, 0.5, 1, '');
    sl('N', 'Số khoang giằng', 2, 7, 1, 0, '');
    var sM = ui.select({ label: 'Chia khoang', value: st.mode, options: [['prop', 'Tăng theo bề rộng (góc giằng không đổi)'], ['equal', 'Cao đều']], onChange: function (v) { st.mode = v; redraw(); } });
    var sB = ui.select({ label: 'Kiểu giằng mặt đứng', value: st.brace, options: [['X', 'Giằng X'], ['K', 'Giằng K (chữ V ngược)'], ['D', 'Giằng chéo đơn, đổi chiều']], onChange: function (v) { st.brace = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Jacket mẫu (Ví dụ 1)', function () { st = Object.assign({}, D); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); sM.value = st.mode; sB.value = st.brace; redraw(); }, 'btn secondary');
    var out = ui.readout([['H', 'Chiều cao jacket H ; bề rộng đáy w_b'], ['leg', 'Chân: góc với phương đứng ; chiều dài theo mặt dốc'], ['ang', 'Góc giằng với phương ngang (từ trên xuống)'],
      ['lev', 'Cao độ các tầng giằng ngang (m)'], ['xy', 'Nút chân trái (x ; z) (m)'], ['cnt', 'Mặt đứng này: số nút ; số phần tử']]);
    var B = GeoWidget.board2d(ui, { bbox: [-30, 20, 30, -70], axis: false, grid: false, ratio: 0.95, maxH: 560,
      hint: 'Mặt đứng một mặt jacket · Xanh nhạt: nước · Đen đậm: chân · Xám: giằng ngang · Xanh lá: giằng chéo · Số bên phải: cao độ (m)', aria: 'Mặt đứng jacket 4 chân' });
    var g = null;
    function calc() { return J.jacket(st); }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), mud = -st.d, half = g.wb / 2 + 6;
      M.poly([[-half - 4, 0], [half + 4, 0], [half + 4, mud], [-half - 4, mud]], { fill: C.fillBlue, color: C.fillBlue, width: 0 });
      M.line([-half - 4, 0], [half + 4, 0], { color: C.blue, width: 2 });
      M.text([-half - 3.5, 1.5], 'MSL ±0,0', { color: C.blue, size: 12, ax: 'left', ay: 'bottom' });
      M.hatch([-half - 4, mud], [half + 4, mud], [0, -1], Math.max(1.2, g.H * 0.025), 16);
      M.text([-half - 3.5, mud + 0.6], 'đáy biển −' + fmt(st.d, 1), { color: C.muted, size: 12, ax: 'left', ay: 'bottom' });
      g.members.forEach(function (m) {
        var a = g.nodes[m.i], b = g.nodes[m.j];
        M.line(a, b, { color: m.kind === 'leg' ? C.text : m.kind === 'hor' ? C.muted : C.green, width: m.kind === 'leg' ? 5 : m.kind === 'hor' ? 2.5 : 2.5 });
      });
      g.nodes.forEach(function (p) { M.dot(p, { size: 2.5, fill: C.bg }); });
      g.levels.forEach(function (l, i) { M.text([l.w / 2 + 1.5, l.z + (i === g.N ? 0.6 : 0)], (l.z >= 0 ? '+' : '') + fmt(l.z, 2), { size: 12, ax: 'left', ay: i === g.N ? 'bottom' : 'middle', color: C.purple }); });
      var t = g.levels[0];
      M.dim([-t.w / 2, t.z], [t.w / 2, t.z], 'w₀ = ' + fmt(st.w0, 1), [0, Math.max(2.5, g.H * 0.05)], { ty: 1.2 });
      M.dim([-g.wb / 2, mud], [g.wb / 2, mud], 'w_b = ' + fmt(g.wb, 2), [0, -Math.max(4, g.H * 0.09)], { ty: -1.4 });
      // tam giác độ dốc 1 : n trên chân phải, ở khoang trên cùng
      var p0 = g.nodes[g.legNodes[1][0]], hh = Math.min(6, (g.levels[0].z - g.levels[1].z) * 0.6);
      M.line([p0[0], p0[1]], [p0[0], p0[1] - hh], { color: C.orange, width: 1.5, dash: 2 });
      M.line([p0[0], p0[1] - hh], [p0[0] + hh / st.n, p0[1] - hh], { color: C.orange, width: 1.5 });
      M.text([p0[0] + hh / st.n + 0.6, p0[1] - hh - 0.4], '1 : ' + fmt(st.n, 1), { color: C.orange, size: 12, ax: 'left', ay: 'top' });
    }
    function redraw() {
      g = calc();
      var aV = Math.atan(1 / st.n) * 180 / Math.PI, Ls = g.H * Math.sqrt(1 + 1 / (st.n * st.n));
      out('H', fmt(g.H, 1) + ' m ; ' + fmt(g.wb, 2) + ' m');
      out('leg', fmt(aV, 2) + '° ; ' + fmt(Ls, 2) + ' m');
      var bad = g.angles.some(function (a) { return a < 30 || a > 60; });
      out('ang', g.angles.map(function (a) { return fmt(a, 1) + '°'; }).join(' ; ') + (bad ? '  (có khoang ngoài 30°–60°)' : '  ✓ trong 30°–60°'));
      out('lev', g.levels.map(function (l) { return (l.z >= 0 ? '+' : '') + fmt(l.z, 2); }).join(' ; '));
      out('xy', g.legNodes[0].map(function (k) { return '(' + fmt(g.nodes[k][0], 2) + ' ; ' + fmt(g.nodes[k][1], 2) + ')'; }).join('  '));
      out('cnt', g.nodes.length + ' ; ' + g.members.length);
      var half = g.wb / 2 + 10;
      J.view(ui, B, [-half, st.top + Math.max(6, g.H * 0.12), half + 4, -st.d - Math.max(8, g.H * 0.16)], 0.95, 560, draw);
    }
    redraw();
    el.__debug = function () { return { H: g.H, wb: g.wb, angles: g.angles, levels: g.levels.map(function (l) { return l.z; }), n: g.nodes.length, m: g.members.length }; };
  });
})();
