(function () {
  'use strict';
  /* Chuyển vị nút dàn do nhiệt độ, chế tạo sai, lún gối — công khả dĩ Δ = Σ n·δL hoặc Δ = −Σ R̄·c,
     đối chiếu bộ giải độ cứng (tải "dL" và lún gối "dy"). Dàn Pratt như bài 9.2: không có tải trọng. */
  var NODES = [[0, 0], [4, 0], [8, 0], [12, 0], [16, 0], [4, 3], [8, 3], [12, 3]];
  var NAMES = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  var MEMS = [[0, 1], [1, 2], [2, 3], [3, 4], [5, 6], [6, 7], [0, 5], [7, 4], [1, 5], [2, 6], [3, 7], [5, 2], [7, 2]];
  var ALPHA = 1.2e-5, EA = 4e5;
  GeoWidget.register('ch09_nhiet_lun', function (ui, el) {
    var D0 = { eff: 'T', dT: 30, mem: 4, dl: 8, c: 12, node: 2, dir: 'y' }, st = Object.assign({}, D0), ctl = {};
    ctl.eff = ui.select({ label: 'Tác động', value: st.eff, options: [['T', 'Bốn thanh biên dưới nóng lên ΔT'], ['F', 'Một thanh chế tạo dài hơn δ'], ['S', 'Gối E lún xuống c']], onChange: function (v) { st.eff = v; redraw(); } });
    ctl.dT = ui.slider({ label: 'ΔT của biên dưới (α = 1,2·10⁻⁵ /°C)', min: -40, max: 40, step: 1, value: st.dT, unit: '°C', onInput: function (v) { st.dT = v; redraw(); } });
    ctl.mem = ui.select({ label: 'Thanh chế tạo sai', value: String(st.mem), options: MEMS.map(function (m, k) { return [String(k), 'Thanh ' + NAMES[m[0]] + NAMES[m[1]]]; }), onChange: function (v) { st.mem = +v; redraw(); } });
    ctl.dl = ui.slider({ label: 'Sai số chiều dài δ (dương: dài hơn)', min: -15, max: 15, step: 0.5, value: st.dl, decimals: 1, unit: 'mm', onInput: function (v) { st.dl = v; redraw(); } });
    ctl.c = ui.slider({ label: 'Độ lún gối E', min: 0, max: 30, step: 1, value: st.c, unit: 'mm', onInput: function (v) { st.c = v; redraw(); } });
    ctl.node = ui.select({ label: 'Nút cần tìm chuyển vị', value: String(st.node), options: [1, 2, 3, 5, 6, 7, 4].map(function (i) { return [String(i), 'Nút ' + NAMES[i]]; }), onChange: function (v) { st.node = +v; redraw(); } });
    ctl.dir = ui.select({ label: 'Phương (lực đơn vị)', value: st.dir, options: [['y', 'Đứng, hướng xuống'], ['x', 'Ngang, sang phải']], onChange: function (v) { st.dir = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D0); ['dT', 'dl', 'c'].forEach(function (k) { ctl[k].set(st[k]); }); ['eff', 'mem', 'node', 'dir'].forEach(function (k) { ctl[k].value = String(st[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['vw', 'Công khả dĩ'], ['ex', 'Bộ giải độ cứng (chính xác)'], ['N', 'Lực dọc lớn nhất sinh ra trong dàn']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1.6, 4.6, 17.6, -2.6], axis: false, grid: false, ratio: 0.42, maxH: 360,
      hint: 'Nét gạch: dàn ban đầu · Xanh: dàn sau khi dời (phóng đại) · Dàn tĩnh định nên không sinh lực dọc', aria: 'Dàn biến dạng do nhiệt độ, chế tạo sai hoặc lún gối' });
    var tbl = PTKC9.tableBox(el), mod, res;
    function model(loads, sup4) {
      return { nodes: NODES, members: MEMS.map(function (m) { return { i: m[0], j: m[1], type: 'truss' }; }), EA: EA,
        supports: [{ n: 0, type: 'pin' }, sup4 || { n: 4, type: 'roller' }], loads: loads };
    }
    function draw(board, C) {
      GeoWidget.drawFrame(board, C, mod, res, { size: 0.42, diagram: 'def', defScale: 0.9, showReactions: false, labels: NAMES,
        labelOff: [[-1.1, 0.4], [0, -1.2], [0, -1.2], [0, -1.2], [1.1, 0.4], [-0.6, 1], [0, 1.1], [0.6, 1]] });
      var Mh = GeoWidget.mech(board, C);
      if (st.eff === 'S') Mh.force([17, 0.9], [17, -0.9], 'c', { color: C.orange, width: 2, lx: 0.4, ly: -0.6, fontSize: 13 });
    }
    function redraw() {
      ctl.dT.input.closest('.ctl').style.display = st.eff === 'T' ? '' : 'none';
      ctl.mem.closest('.ctl').style.display = ctl.dl.input.closest('.ctl').style.display = st.eff === 'F' ? '' : 'none';
      ctl.c.input.closest('.ctl').style.display = st.eff === 'S' ? '' : 'none';
      var dL = MEMS.map(function () { return 0; });
      if (st.eff === 'T') [0, 1, 2, 3].forEach(function (k) { dL[k] = ALPHA * st.dT * 4; });
      if (st.eff === 'F') dL[st.mem] = st.dl / 1000;
      var loads = []; dL.forEach(function (d, k) { if (d) loads.push({ t: 'dL', m: k, d: d }); });
      mod = model(loads, st.eff === 'S' ? { n: 4, type: 'roller', dy: -st.c / 1000 } : null);
      res = GeoWidget.Frame.solve(mod);
      var rU = GeoWidget.Frame.solve(model([{ t: 'P', n: st.node, Fx: st.dir === 'x' ? 1 : 0, Fy: st.dir === 'y' ? -1 : 0 }]));
      var sum = 0, rows = [];
      if (st.eff !== 'S') {
        MEMS.forEach(function (m, k) {
          var n = rU.mem[k].N(1), c = n * dL[k] * 1000; sum += c;
          if (dL[k]) rows.push('<tr><td>' + NAMES[m[0]] + NAMES[m[1]] + '</td><td>' + PTKC9.f(n, 3) + '</td><td>' + PTKC9.f(dL[k] * 1000, 2) + '</td><td>' + PTKC9.f(c, 3) + '</td></tr>');
        });
        tbl.innerHTML = '<table class="so-lieu"><tr><th>Thanh có δL ≠ 0</th><th>n</th><th>δL (mm)</th><th>n·δL (mm)</th></tr>' + rows.join('') +
          '<tr><td colspan="3"><b>1·Δ = Σ n·δL</b></td><td><b>' + PTKC9.f(sum, 3) + ' mm</b></td></tr></table>';
      } else {
        var Ry = rU.R[4][1], cc = -st.c;
        sum = -Ry * cc;
        tbl.innerHTML = '<table class="so-lieu"><tr><th>Gối</th><th>Phản lực r̄ do lực đơn vị (dương hướng lên)</th><th>Chuyển vị gối c theo chiều r̄ (mm)</th><th>r̄·c</th></tr>' +
          '<tr><td>A</td><td>' + PTKC9.f(rU.R[0][1], 3) + '</td><td>0</td><td>0</td></tr><tr><td>E</td><td>' + PTKC9.f(Ry, 3) + '</td><td>' + PTKC9.f(cc, 1) + '</td><td>' + PTKC9.f(Ry * cc, 3) + '</td></tr>' +
          '<tr><td colspan="3"><b>1·Δ + Σ r̄·c = 0 ⇒ Δ = −Σ r̄·c</b></td><td><b>' + PTKC9.f(sum, 3) + ' mm</b></td></tr></table>';
      }
      var ex = res.d[st.node][st.dir === 'x' ? 0 : 1] * 1000 * (st.dir === 'y' ? -1 : 1);
      var w = st.dir === 'y' ? (sum >= 0 ? 'xuống' : 'lên') : (sum >= 0 ? 'sang phải' : 'sang trái');
      out('vw', PTKC9.f(sum, 3) + ' mm (' + w + ')');
      out('ex', PTKC9.f(ex, 3) + ' mm');
      var nm = 0; res.mem.forEach(function (o) { nm = Math.max(nm, Math.abs(o.N(1))); });
      out('N', PTKC9.f(nm, 3) + ' kN');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st }; };
  });
})();
