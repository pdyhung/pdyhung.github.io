(function () {
  'use strict';
  /* Dàn ứng suất trước bằng dây căng: dàn cánh song song nhịp 18 m, 6 khoang 3 m, cao 2,25 m, thanh xiên kiểu Pratt.
     Ba cách đặt dây: thẳng trong biên dưới, neo tại B1 và B5; thẳng suốt biên dưới, neo tại hai gối; gãy khúc dưới dàn qua hai thanh chống.
     Lực căng X đo trong dây (đoạn nằm ngang) khi chưa có tải; giải bằng bộ giải độ cứng, tải nút P ở các nút cánh trên T1…T5. */
  var EC = 2.1e8, AC = 10e-4, AW = 6e-4, ED = 1.95e8, A1 = 1.4e-4, FD = 1100;
  var NB = ['B0', 'B1', 'B2', 'B3', 'B4', 'B5', 'B6'], NT = ['T0', 'T1', 'T2', 'T3', 'T4', 'T5', 'T6'];
  function base() {
    var nodes = [], mem = [], i;
    for (i = 0; i <= 6; i++) nodes.push([3 * i, 0]);
    for (i = 0; i <= 6; i++) nodes.push([3 * i, 2.25]);
    for (i = 0; i < 6; i++) mem.push({ i: i, j: i + 1, type: 'truss', EA: EC * AC, nm: NB[i] + NB[i + 1] });
    for (i = 0; i < 6; i++) mem.push({ i: 7 + i, j: 8 + i, type: 'truss', EA: EC * AC, nm: NT[i] + NT[i + 1] });
    for (i = 0; i <= 6; i++) mem.push({ i: i, j: 7 + i, type: 'truss', EA: EC * AW, nm: NB[i] + NT[i] });
    [[7, 1], [8, 2], [9, 3], [3, 11], [4, 12], [5, 13]].forEach(function (p) { mem.push({ i: p[0], j: p[1], type: 'truss', EA: EC * AW, nm: (p[0] >= 7 ? NT[p[0] - 7] : NB[p[0]]) + (p[1] >= 7 ? NT[p[1] - 7] : NB[p[1]]) }); });
    return { nodes: nodes, members: mem, supports: [{ n: 0, type: 'pin' }, { n: 6, type: 'roller' }] };
  }
  var SCH = {
    in: { name: 'Dây thẳng trong biên dưới, neo tại B1 và B5' },
    full: { name: 'Dây thẳng suốt biên dưới, neo tại hai gối' },
    gk: { name: 'Dây gãy khúc dưới dàn qua thanh chống tại B2, B4' }
  };
  function model(sc, n) {
    var m = base(), EAd = ED * A1 * n;
    if (sc === 'in') { m.members.push({ i: 1, j: 5, type: 'truss', EA: EAd, nm: 'dây' }); m.tendons = [25]; m.ref = 25; m.keep = 25; }
    else if (sc === 'full') { m.members.push({ i: 0, j: 6, type: 'truss', EA: EAd, nm: 'dây' }); m.tendons = [25]; m.ref = 25; m.keep = 25; }
    else {
      m.nodes.push([6, -1.5], [12, -1.5]);
      m.members.push({ i: 2, j: 14, type: 'truss', EA: EC * AW, nm: 'B2D2' }, { i: 4, j: 15, type: 'truss', EA: EC * AW, nm: 'B4D4' },
        { i: 0, j: 14, type: 'truss', EA: EAd, nm: 'dây' }, { i: 14, j: 15, type: 'truss', EA: EAd, nm: 'dây' }, { i: 15, j: 6, type: 'truss', EA: EAd, nm: 'dây' });
      m.tendons = [27, 28, 29]; m.ref = 28; m.keep = 27;
    }
    return m;
  }
  GeoWidget.register('ch06_dan_ust', function (ui, el) {
    var cfg = {}; try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { sc: cfg.sc || 'in', P: cfg.P != null ? cfg.P : 60, X: cfg.X != null ? cfg.X : 100, n: cfg.n || 1, v: 'T' };
    var st = Object.assign({}, D0), ctl = {};
    ctl.sc = ui.select({ label: 'Cách đặt dây', value: st.sc, options: Object.keys(SCH).map(function (k) { return [k, SCH[k].name]; }), onChange: function (v) { st.sc = v; redraw(); } });
    ctl.v = ui.select({ label: 'Hiển thị lực dọc', value: st.v, options: [['T', 'Giai đoạn sử dụng: tải P + lực căng X'], ['X', 'Giai đoạn căng: chỉ lực căng X'], ['P', 'Chỉ tải P (dây có mặt, chưa căng)']], onChange: function (v) { st.v = v; redraw(); } });
    function S(k, label, min, max, step, unit) { ctl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    S('P', 'Tải nút tính toán P (nút T1…T5)', 0, 120, 5, 'kN');
    S('X', 'Lực căng X (khi chưa có tải)', 0, 300, 5, 'kN');
    S('n', 'Số cáp Ø15,2 mm trong dây', 1, 4, 1, '');
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D0); ['P', 'X', 'n'].forEach(function (k) { ctl[k].set(st[k]); }); ctl.sc.value = st.sc; ctl.v.value = st.v; redraw(); }, 'btn secondary');
    var out = ui.readout([['T', 'Lực trong dây khi sử dụng X + ΔX'], ['dX', 'Lực dây tăng thêm do tải ΔX'], ['bt', 'Biên dưới: kéo lớn nhất khi sử dụng'], ['bc', 'Biên dưới: nén lớn nhất khi căng'], ['sd', 'Ứng suất dây (f_d = 1100 MPa)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1.4, 4.4, 19.4, -2.9], axis: false, grid: false, ratio: 0.48, maxH: 420,
      hint: 'Số trên thanh: lực dọc (kN), cam là kéo, xanh là nén. Tải P đặt tại T1…T5. Dây vẽ màu cam đậm, lệch xuống dưới biên dưới cho dễ nhìn. Thanh cánh A = 10 cm², thanh bụng A = 6 cm².', aria: 'Dàn ứng suất trước: lực dọc các thanh do tải và do lực căng dây' });
    var tbl = KCT6.tableBox(el), mod, ps;
    function draw(board, C) {
      var r = st.v === 'T' ? ps.rT : st.v === 'X' ? ps.rX : ps.rP;
      var dm = Object.assign({}, mod); dm.members = mod.members.slice(0, mod.keep); dm.loads = st.v === 'X' ? [] : mod.loads;
      var dr = { ok: r.ok, mem: r.mem.slice(0, mod.keep), R: r.R, d: r.d };
      GeoWidget.drawFrame(board, C, dm, dr, { size: 0.3, diagram: 'N', showReactions: false,
        labels: NB.concat(NT), labelOff: [[-1.4, 0.6], [-0.85, -0.85], [-0.85, -0.85], [-0.85, -0.85], [-0.85, -0.85], [-0.85, -0.85], [1.4, 0.6], [-1.2, 0.9], [0.95, 0.95], [0.95, 0.95], [0.95, 0.95], [0.95, 0.95], [0.95, 0.95], [1.2, 0.9]] });
      var Mh = GeoWidget.mech(board, C), T = KCT6.N(r, mod.ref), f = KCT6.f;
      var col = C.orange;
      if (st.sc === 'gk') {
        [[0, 14], [14, 15], [15, 6]].forEach(function (p) { Mh.line(mod.nodes[p[0]], mod.nodes[p[1]], { color: col, width: 3.5 }); });
        Mh.text([9, -1.9], 'dây: ' + f(T, 1) + ' kN', { color: col, size: 13 });
      } else {
        var a = mod.nodes[mod.members[25].i], b = mod.nodes[mod.members[25].j], y = -0.75;
        Mh.line([a[0], y], [b[0], y], { color: col, width: 3.5 });
        Mh.line([a[0], 0], [a[0], y - 0.15], { color: C.text, width: 3 }); Mh.line([b[0], 0], [b[0], y - 0.15], { color: C.text, width: 3 });
        Mh.text([9, -1.15], 'dây (trong biên dưới): ' + f(T, 1) + ' kN', { color: col, size: 13 });
      }
    }
    function redraw() {
      mod = model(st.sc, st.n);
      var loads = []; for (var i = 1; i <= 5; i++) if (st.P > 0) loads.push({ t: 'P', n: 7 + i, Fy: -st.P, label: '' });
      mod.loads = loads;
      ps = KCT6.prestress(mod, mod.tendons, st.X, mod.ref, loads);
      var f = KCT6.f, T = KCT6.N(ps.rT, mod.ref), dX = KCT6.N(ps.rP, mod.ref), Ad = A1 * st.n * 1e6;
      var bt = -1e9, bc = 1e9;
      for (var k = 0; k < 6; k++) { bt = Math.max(bt, KCT6.N(ps.rT, k)); bc = Math.min(bc, KCT6.N(ps.rX, k)); }
      out('T', f(T, 1) + ' kN');
      out('dX', f(dX, 1) + ' kN');
      out('bt', f(bt, 1) + ' kN (σ = ' + f(bt / (AC * 1e3), 0) + ' MPa)');
      out('bc', f(bc, 1) + ' kN');
      out('sd', f(T / Ad * 1000, 0) + ' MPa ' + (T / Ad * 1000 <= FD ? '✓' : '✗'));
      // bảng
      var sel = st.sc === 'gk' ? [0, 1, 2, 8, 19, 20, 21, 13, 14, 15, 25, 28] : [0, 1, 2, 8, 19, 20, 21, 13, 14, 15, 25];
      var bare = base(); bare.loads = loads; var r0 = GeoWidget.Frame.solve(bare);
      var rows = sel.map(function (m) {
        var nm = m === mod.ref ? 'dây (đoạn giữa)' : m === 25 && st.sc !== 'gk' ? 'dây' : mod.members[m].nm;
        var n0 = m < 25 ? f(KCT6.N(r0, m), 1) : '—';
        return '<tr><td>' + nm + '</td><td>' + n0 + '</td><td>' + f(KCT6.N(ps.rP, m), 1) + '</td><td>' + f(KCT6.N(ps.rX, m), 1) + '</td><td><b>' + f(KCT6.N(ps.rT, m), 1) + '</b></td></tr>';
      });
      tbl.innerHTML = '<table class="so-lieu"><tr><th>Thanh</th><th>Dàn không dây (kN)</th><th>Do tải P, dây chưa căng</th><th>Do lực căng X</th><th>Tổng khi sử dụng</th></tr>' + rows.join('') + '</table>';
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, T: KCT6.N(ps.rT, mod.ref) }; };
  });
})();
