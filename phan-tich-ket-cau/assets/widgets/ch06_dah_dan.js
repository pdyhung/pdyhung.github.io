(function () {
  'use strict';
  /* ĐAH của dầm chính có hệ dầm phụ (tải truyền qua các nút khoang) và của dàn Pratt 6 khoang (tải chạy trên biên dưới).
     Tung độ tại các nút tính bằng bộ giải GeoWidget.Frame, giữa hai nút nội suy tuyến tính. */
  var NP = 6, P = 4, H = 4, Lt = NP * P;
  function pratt() {
    var nodes = [], mem = [], names = [];
    for (var i = 0; i <= NP; i++) nodes.push([i * P, 0]);              // 0..6: nút biên dưới
    for (i = 1; i < NP; i++) nodes.push([i * P, H]);                   // 7..11: nút biên trên 1'..5'
    function T(k) { return 6 + k; }                                    // nút biên trên k' (k = 1..5)
    function lb(n) { return n <= NP ? String(n) : (n - 6) + "'"; }
    function add(a, b, kind) { mem.push({ i: a, j: b, type: 'truss' }); names.push(kind + ' ' + lb(a) + '–' + lb(b)); }
    for (i = 0; i < NP; i++) add(i, i + 1, 'Biên dưới');
    for (i = 1; i < NP - 1; i++) add(T(i), T(i + 1), 'Biên trên');
    add(0, T(1), 'Thanh xiên đầu'); add(NP, T(NP - 1), 'Thanh xiên đầu');
    for (i = 1; i < NP; i++) add(i, T(i), 'Thanh đứng');
    add(T(1), 2, 'Thanh xiên'); add(T(2), 3, 'Thanh xiên'); add(T(4), 3, 'Thanh xiên'); add(T(5), 4, 'Thanh xiên');
    return { nodes: nodes, members: mem, names: names, supports: [{ n: 0, type: 'pin' }, { n: NP, type: 'roller' }], labels: nodes.map(function (p, k) { return lb(k); }) };
  }
  var TR = pratt();
  GeoWidget.register('ch06_dah_dan', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D = { s: cfg.s || 'truss', m: cfg.m != null ? cfg.m : 17, q: cfg.q || 'V2', xs: cfg.xs != null ? cfg.xs : 10, xp: cfg.xp != null ? cfg.xp : 8 };
    var st = JSON.parse(JSON.stringify(D));
    var sS = ui.select({ label: 'Kết cấu', value: st.s, options: [['truss', 'Dàn Pratt 6 khoang (tải chạy biên dưới)'], ['girder', 'Dầm chính có hệ dầm phụ, 6 khoang']], onChange: function (v) { st.s = v; fill(); redraw(); } });
    var sM = ui.select({ label: 'Đại lượng', value: '', options: [['0', '']], onChange: function (v) { if (st.s === 'truss') st.m = +v; else st.q = v; redraw(); } });
    var sX = ui.slider({ label: 'Vị trí mặt cắt K (khi chọn mômen tại K)', min: 0.5, max: 23.5, step: 0.5, value: st.xs, decimals: 1, unit: 'm', onInput: function (v) { st.xs = v; redraw(); } });
    var sP = ui.slider({ label: 'Vị trí tải đơn vị x', min: 0, max: Lt, step: 0.1, value: st.xp, decimals: 1, unit: 'm', onInput: function (v) { st.xp = v; light(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = JSON.parse(JSON.stringify(D)); sS.value = st.s; fill(); sX.set(st.xs); sP.set(st.xp); redraw(); }, 'btn secondary');
    var out = ui.readout([['y', 'Tung độ tại vị trí tải'], ['nd', 'Tung độ tại các nút 0 … 6'], ['mx', 'Lớn nhất / nhỏ nhất']]);
    function fill() {
      var opts;
      if (st.s === 'truss') opts = TR.names.map(function (n, k) { return [String(k), n]; });
      else { opts = []; for (var k = 1; k <= NP; k++) opts.push(['V' + k, 'Lực cắt trong khoang ' + k + ' (từ nút ' + (k - 1) + ' tới ' + k + ')']); opts.push(['M', 'Mômen tại mặt cắt K']); }
      sM.innerHTML = '';
      opts.forEach(function (o) { var x = document.createElement('option'); x.value = o[0]; x.textContent = o[1]; sM.appendChild(x); });
      sM.value = st.s === 'truss' ? String(st.m) : st.q;
    }
    var nodeY = [], pts = [];
    function solve() {
      nodeY = [];
      var k;
      if (st.s === 'truss') {
        for (k = 0; k <= NP; k++) {
          var r = GeoWidget.Frame.solve({ nodes: TR.nodes, members: TR.members, supports: TR.supports, loads: [{ t: 'P', n: k, Fy: -1 }], EA: 1e6 });
          nodeY.push(r.ok ? r.mem[st.m].N(r.mem[st.m].L / 2) : NaN);
        }
      } else {
        var xs = []; for (k = 0; k <= NP; k++) xs.push(k * P);
        var bm = GeoWidget.IL.beam({ xs: xs, sup: [[0, 'pin'], [NP, 'roller']] });
        var q = st.q === 'M' ? { k: 'M', x: st.xs } : { k: 'V', x: (+st.q.slice(1) - 0.5) * P };
        for (k = 0; k <= NP; k++) nodeY.push(bm.ord(q, k * P));
      }
      pts = nodeY.map(function (y, k) { return [k * P, Math.abs(y) < 1e-10 ? 0 : y]; });
    }
    function ordAt(x) { return GeoWidget.IL.interp(pts, x); }
    var y0 = -6.2, sc = 2.6;
    function scale() { var big = 0; pts.forEach(function (p) { big = Math.max(big, Math.abs(p[1])); }); sc = 2.4 / (big || 1); }
    var B = GeoWidget.board2d(ui, { bbox: [-2.5, 7.2, 26, -10.4], axis: false, grid: false, ratio: 0.72, maxH: 540,
      hint: 'Kéo chấm đỏ (tải P = 1) dọc đường xe chạy · Dàn: thanh tím là thanh đang xét; lực dọc dương là kéo', aria: 'Dàn hoặc dầm có hệ dầm phụ và ĐAH' });
    function light() {
      var y = ordAt(st.xp);
      out('y', GeoWidget.IL.fmtY(y) + (st.s === 'girder' && st.q === 'M' ? ' m' : ''));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), sz = 0.6, yr, ah;    // yr: cao độ đường xe chạy
      if (st.s === 'truss') {
        yr = 0; ah = 1.7;
        GeoWidget.drawFrame(board, C, { nodes: TR.nodes, members: TR.members, supports: TR.supports, loads: [] }, null,
          { size: sz, diagram: 'none', labels: TR.labels, labelOff: TR.nodes.map(function (p, k) { return p[1] > 0 ? [0, 0.75] : k === 0 ? [-1.5, 0.6] : k === NP ? [1.5, 0.6] : [0.55, -0.55]; }), memberColor: function (mi) { return mi === st.m ? C.purple : C.text; } });
        var mm = TR.members[st.m], a = TR.nodes[mm.i], b = TR.nodes[mm.j];
        Mh.line(a, b, { color: C.purple, width: 6 });
      } else {
        yr = 1.2; ah = 2.6;
        var mdl = { nodes: [[0, 0], [Lt, 0]], members: [{ i: 0, j: 1, type: 'frame' }], supports: [{ n: 0, type: 'pin' }, { n: 1, type: 'roller' }], loads: [] };
        GeoWidget.drawFrame(board, C, mdl, null, { size: sz, diagram: 'none' });
        for (var k = 0; k <= NP; k++) {
          var x = k * P;
          Mh.poly([[x - 0.18, 0.05], [x + 0.18, 0.05], [x + 0.18, yr - 0.12], [x - 0.18, yr - 0.12]], { fill: C.bg, color: C.text, width: 1.2 });
          Mh.text([x, -1.25], String(k), { color: C.muted, size: 12 });
          if (k < NP) Mh.line([x + 0.25, yr], [x + P - 0.25, yr], { color: C.text, width: 3 });
        }
        Mh.text([Lt / 2, -2.1], 'dầm dọc (nét trên) gác lên dầm ngang tại các nút 0 … 6', { color: C.muted, size: 12 });
        if (st.q === 'M') {
          Mh.line([st.xs, yr + 0.4], [st.xs, y0 - 3], { color: C.purple, width: 1.3, dash: 2 });
          Mh.text([st.xs + 0.5, -0.6], 'K', { color: C.purple, size: 14 });
        } else {
          var pk = +st.q.slice(1);
          Mh.poly([[(pk - 1) * P, -0.12], [pk * P, -0.12], [pk * P, 0.12], [(pk - 1) * P, 0.12]], { fill: C.purple, color: C.purple, width: 1, opacity: 0.5 });
        }
      }
      var lab = st.s === 'truss' ? 'ĐAH N' : st.q === 'M' ? 'ĐAH M<sub>K</sub>' : 'ĐAH V (khoang ' + st.q.slice(1) + ')';
      GeoWidget.IL.draw(board, C, pts, { y0: y0, sc: sc, x0: 0, x1: Lt, off: 0.6, dx: 3, label: lab, labelAt: [0, y0 - 2.0] });
      for (var j = 0; j <= NP; j++) Mh.line([j * P, yr - 0.05], [j * P, y0], { color: C.border, width: 1, dash: 1 });
      var X = function () { return st.xp; };
      board.create('segment', [[X, yr], [X, function () { return y0 + ordAt(st.xp) * sc; }]], { fixed: true, highlight: false, strokeColor: C.red, strokeWidth: 1, dash: 2 });
      GeoWidget.IL.unitArrow(board, C, X, yr + ah, yr + 0.15, 'P = 1');
      board.create('point', [X, function () { return y0 + ordAt(st.xp) * sc; }], { fixed: true, highlight: false, name: '', size: 4, strokeColor: C.red, fillColor: C.red, withLabel: false });
      var p = board.create('point', [st.xp, yr + ah], { name: '', size: 6, strokeColor: C.red, fillColor: C.red, withLabel: false, showInfobox: false });
      p.on('drag', function () { st.xp = Math.max(0, Math.min(Lt, p.X())); p.moveTo([st.xp, yr + ah]); sP.set(Math.round(st.xp * 10) / 10); light(); });
    }
    function redraw() {
      solve(); scale();
      out('nd', nodeY.map(function (y) { return GeoWidget.IL.fmtY(Math.abs(y) < 1e-10 ? 0 : y); }).join(' ; '));
      var mx = -Infinity, mn = Infinity; nodeY.forEach(function (y) { mx = Math.max(mx, y); mn = Math.min(mn, y); });
      out('mx', GeoWidget.IL.fmtY(mx) + ' / ' + GeoWidget.IL.fmtY(mn));
      if (B) B.build(draw);
      light();
    }
    fill(); redraw();
    el.__debug = function () { return { st: st, nodeY: nodeY }; };
  });
})();
