(function () {
  'use strict';
  /* ĐAH của dầm tĩnh định: dầm đơn giản, dầm hai đầu thừa, dầm công xôn.
     Chọn đại lượng (phản lực, lực cắt, mômen tại mặt cắt C), kéo tải đơn vị P = 1 dọc dầm để đọc tung độ. */
  GeoWidget.register('ch06_dah_dam', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D = { type: cfg.type || 'ss', L: cfg.L || 10, c: cfg.c != null ? cfg.c : 2, xc: cfg.xc != null ? cfg.xc : 4, q: cfg.q || 'MC', xp: cfg.xp != null ? cfg.xp : 6 };
    var st = JSON.parse(JSON.stringify(D));
    var QN = { RA: 'Phản lực gối A', RB: 'Phản lực gối B', MA: 'Mômen ở ngàm A', VC: 'Lực cắt tại C', MC: 'Mômen tại C' };
    var QS = { RA: 'R<sub>A</sub>', RB: 'R<sub>B</sub>', MA: 'M<sub>A</sub>', VC: 'V<sub>C</sub>', MC: 'M<sub>C</sub>' };
    var sT = ui.select({ label: 'Loại dầm', value: st.type, options: [['ss', 'Dầm đơn giản'], ['oh', 'Dầm có hai đầu thừa'], ['cant', 'Dầm công xôn (ngàm bên trái)']], onChange: function (v) { st.type = v; fixQ(); clampAll(); redraw(); } });
    var sQ = ui.select({ label: 'Đại lượng', value: st.q, options: [['RA', QN.RA], ['RB', QN.RB], ['VC', QN.VC], ['MC', QN.MC]], onChange: function (v) { st.q = v; redraw(); } });
    var sL = ui.slider({ label: 'Nhịp L', min: 4, max: 20, step: 0.5, value: st.L, decimals: 1, unit: 'm', onInput: function (v) { st.L = v; clampAll(); redraw(); } });
    var sc = ui.slider({ label: 'Đầu thừa c (dầm đầu thừa)', min: 0.5, max: 5, step: 0.5, value: st.c, decimals: 1, unit: 'm', onInput: function (v) { st.c = v; clampAll(); redraw(); } });
    var sX = ui.slider({ label: 'Vị trí mặt cắt C (tính từ A)', min: -5, max: 25, step: 0.25, value: st.xc, decimals: 2, unit: 'm', onInput: function (v) { st.xc = v; clampAll(); redraw(); } });
    var sP = ui.slider({ label: 'Vị trí tải đơn vị x', min: -5, max: 25, step: 0.05, value: st.xp, decimals: 2, unit: 'm', onInput: function (v) { st.xp = v; clampAll(); light(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = JSON.parse(JSON.stringify(D)); sT.value = st.type; fixQ(); sQ.value = st.q; sL.set(st.L); sc.set(st.c); sX.set(st.xc); sP.set(st.xp); redraw(); }, 'btn secondary');
    var out = ui.readout([['y', 'Tung độ tại vị trí tải'], ['mx', 'Tung độ lớn nhất'], ['mn', 'Tung độ nhỏ nhất'], ['ar', 'Diện tích ĐAH (+ / −)']]);
    function fixQ() {
      var opts = st.type === 'cant' ? [['RA', 'Phản lực đứng ở ngàm A'], ['MA', QN.MA], ['VC', QN.VC], ['MC', QN.MC]] : [['RA', QN.RA], ['RB', QN.RB], ['VC', QN.VC], ['MC', QN.MC]];
      sQ.innerHTML = '';
      opts.forEach(function (o) { var x = document.createElement('option'); x.value = o[0]; x.textContent = o[1]; sQ.appendChild(x); });
      if (!opts.some(function (o) { return o[0] === st.q; })) st.q = opts[0][0];
      sQ.value = st.q;
    }
    function range() { return st.type === 'oh' ? [-st.c, st.L + st.c] : [0, st.L]; }
    function clampAll() {
      var r = range();
      st.xc = Math.max(r[0] + 0.25, Math.min(r[1] - 0.25, st.xc)); sX.set(st.xc);
      st.xp = Math.max(r[0], Math.min(r[1], st.xp)); sP.set(st.xp);
    }
    var beam, q, pts, W, x0, x1, scale, y0;
    function solve() {
      if (st.type === 'ss') beam = GeoWidget.IL.beam({ xs: [0, st.L], sup: [[0, 'pin'], [1, 'roller']] });
      else if (st.type === 'oh') beam = GeoWidget.IL.beam({ xs: [-st.c, 0, st.L, st.L + st.c], sup: [[1, 'pin'], [2, 'roller']] });
      else beam = GeoWidget.IL.beam({ xs: [0, st.L], sup: [[0, 'fixed', [-1, 0]]] });
      var nA = st.type === 'oh' ? 1 : 0, nB = st.type === 'oh' ? 2 : 1;
      q = st.q === 'RA' ? { k: 'R', n: nA } : st.q === 'RB' ? { k: 'R', n: nB } : st.q === 'MA' ? { k: 'Rm', n: 0 } : { k: st.q === 'VC' ? 'V' : 'M', x: st.xc };
      pts = beam.line(q, 2);
      var r = range(); x0 = r[0]; x1 = r[1]; W = x1 - x0;
      var big = 0; pts.forEach(function (p) { big = Math.max(big, Math.abs(p[1])); });
      y0 = -0.36 * W; scale = 0.15 * W / (big || 1);
    }
    function ordAt(x) { return GeoWidget.IL.interp(pts, x); }
    var B = GeoWidget.board2d(ui, { bbox: [-1.5, 3.2, 11.5, -6.6], axis: false, grid: false, ratio: 0.72, maxH: 520,
      hint: 'Kéo chấm đỏ (tải P = 1) dọc dầm · Tung độ dương vẽ phía trên trục, tô xanh; âm tô cam', aria: 'Dầm và đường ảnh hưởng' });
    function light() {
      var y = ordAt(st.xp);
      out('y', 'y(' + GeoWidget.fmt(st.xp, 2) + ') = ' + GeoWidget.IL.fmtY(y) + (st.q === 'MC' || st.q === 'MA' ? ' m' : ''));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var sz = W / 34, Mh = GeoWidget.mech(board, C);
      var labs = st.type === 'oh' ? ['', 'A', 'B', ''] : ['A', 'B'];
      GeoWidget.drawFrame(board, C, beam.model([]), null, { size: sz, diagram: 'none', labels: labs, labelOff: st.type === 'oh' ? [[0, 0], [-1.2, 1.1], [1.2, 1.1], [0, 0]] : [[-1.2, 1.1], [1.2, 1.1]] });
      if (st.q === 'VC' || st.q === 'MC') {
        Mh.line([st.xc, 0.09 * W], [st.xc, y0 - 0.17 * W], { color: C.purple, width: 1.5, dash: 2 });
        Mh.text([st.xc + 0.025 * W, 0.11 * W], 'C', { color: C.purple, size: 14 });
      }
      GeoWidget.IL.draw(board, C, pts, { y0: y0, sc: scale, x0: x0, x1: x1, off: 0.03 * W, dx: W / 10, label: 'ĐAH ' + QS[st.q], labelDx: 0.02 * W, labelAt: [x0, y0 + 0.2 * W] });
      var X = function () { return st.xp; };
      board.create('segment', [[X, 0], [X, function () { return y0 + ordAt(st.xp) * scale; }]], { fixed: true, highlight: false, strokeColor: C.red, strokeWidth: 1, dash: 2 });
      GeoWidget.IL.unitArrow(board, C, X, 0.2 * W, 0.025 * W, 'P = 1');
      board.create('point', [X, function () { return y0 + ordAt(st.xp) * scale; }], { fixed: true, highlight: false, name: '', size: 4, strokeColor: C.red, fillColor: C.red, withLabel: false });
      var p = board.create('point', [st.xp, 0.2 * W], { name: '', size: 6, strokeColor: C.red, fillColor: C.red, withLabel: false, showInfobox: false });
      p.on('drag', function () {
        st.xp = Math.max(x0, Math.min(x1, p.X()));
        p.moveTo([st.xp, 0.2 * W]); sP.set(Math.round(st.xp * 20) / 20); light();
      });
    }
    var lastBB = '';
    function setBox() {
      var bb = [x0 - 0.08 * W, 0.3 * W, x1 + 0.08 * W, y0 - 0.2 * W], s = JSON.stringify(bb);
      if (s === lastBB) return; lastBB = s;
      if (B.board) B.board.setBoundingBox(bb, true); else B.bbox = bb;
    }
    function redraw() {
      solve();
      var ar = GeoWidget.IL.areas(pts), mx = -Infinity, mn = Infinity;
      pts.forEach(function (p) { mx = Math.max(mx, p[1]); mn = Math.min(mn, p[1]); });
      var u = st.q === 'MC' || st.q === 'MA' ? ' m' : '';
      out('mx', GeoWidget.IL.fmtY(mx) + u); out('mn', GeoWidget.IL.fmtY(mn) + u);
      out('ar', '+' + GeoWidget.fmt(ar.pos, 3) + ' / ' + GeoWidget.fmt(ar.neg, 3) + (u ? ' m²' : ' m'));
      if (B) { setBox(); B.build(draw); }
      light();
    }
    fixQ(); clampAll(); redraw();
    el.__debug = function () { return { st: st, y: ordAt(st.xp), pts: pts }; };
  });
})();
