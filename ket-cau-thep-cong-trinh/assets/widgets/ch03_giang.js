(function () {
  'use strict';
  /* Các kiểu thanh giằng đứng trong một khoang một tầng (cột chân khớp, dầm nối khớp với cột):
     chéo đơn, chữ X, chữ V ngược, chữ K, giằng lệch tâm (EBF). Giải bằng GeoWidget.Frame.solve.
     cfg: {"type":"D","L":6,"h":3.6,"V":200,"e":1,"Ad":30,"i":3} (Ad cm², i: bán kính quán tính thanh giằng, cm) */
  GeoWidget.register('ch03_giang', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { type: cfg.type || 'D', L: cfg.L || 6, h: cfg.h || 3.6, V: cfg.V || 200, e: cfg.e || 1, Ad: cfg.Ad || 30, i: cfg.i || 3, diag: 'N' };
    var st = JSON.parse(JSON.stringify(D0)), L3 = GeoWidget.ch03, sl = {};
    var TN = { D: 'Chéo đơn', X: 'Chữ X', V: 'Chữ V ngược (chevron)', K: 'Chữ K (nút giữa cột)', E: 'Lệch tâm EBF (đoạn nối giữa dầm)' };
    var selT = ui.select({ label: 'Kiểu giằng', value: st.type, options: Object.keys(TN).map(function (k) { return [k, TN[k]]; }), onChange: function (v) { st.type = v; redraw(); } });
    function S(k, label, min, max, step, unit, dec) { sl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec || 0, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    S('L', 'Nhịp khoang L', 3, 9, 0.5, 'm', 1);
    S('h', 'Chiều cao tầng h', 3, 5, 0.1, 'm', 1);
    S('V', 'Lực cắt tầng V (âm: gió đổi chiều)', -600, 600, 10, 'kN');
    S('e', 'Chiều dài đoạn nối e (EBF)', 0.4, 2.4, 0.1, 'm', 1);
    S('Ad', 'Diện tích thanh giằng A_d', 6, 80, 1, 'cm²');
    S('i', 'Bán kính quán tính thanh giằng i', 1, 8, 0.1, 'cm', 1);
    var selD = ui.select({ label: 'Hiển thị', value: st.diag, options: [['N', 'Lực dọc N'], ['M', 'Mômen uốn M'], ['def', 'Hình biến dạng']], onChange: function (v) { st.diag = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(sl).forEach(function (k) { st[k] = D0[k]; sl[k].set(D0[k]); }); st.type = D0.type; selT.value = D0.type; st.diag = D0.diag; selD.value = D0.diag; redraw(); }, 'btn secondary');
    var out = ui.readout([['k', 'Độ cứng ngang K = V/Δ'], ['nt', 'Lực kéo lớn nhất trong giằng'], ['nc', 'Lực nén lớn nhất trong giằng'], ['cr', 'Thanh nén: λ = L_d/i, N_cr Euler'], ['mb', 'Mômen lớn nhất trong dầm'], ['mc', 'Mômen lớn nhất trong cột'], ['st', 'Trạng thái']]);
    var md, r;
    function compute() {
      md = L3.bay({ type: st.type, L: st.L, h: st.h, V: st.V, e: Math.min(st.e, st.L - 1), Ad: st.Ad * 1e-4, Ic: 2.5e-4, Ac: 0.0149, Ib: 2.3e-4, Ab: 0.01 });
      r = GeoWidget.Frame.solve(md);
    }
    var f1 = function (x) { return GeoWidget.fmt(x, 1); };
    function mmax(list) { var m = 0; list.forEach(function (k) { var o = r.mem[k]; for (var s = 0; s <= 40; s++) m = Math.max(m, Math.abs(o.M(o.L * s / 40))); }); return m; }
    function readouts() {
      if (!r.ok) { out('st', 'Hệ biến hình'); return; }
      var d = r.d[2][0] * 1000, nt = 0, nc = 0, lc = 0;
      md.braces.forEach(function (k) { var N = r.mem[k].N(0.1); if (N > nt) nt = N; if (-N > nc) { nc = -N; lc = r.mem[k].L; } });
      out('k', Math.abs(d) > 1e-9 ? f1(st.V / d) + ' kN/mm (Δ = ' + GeoWidget.fmt(d, 2) + ' mm)' : '—');
      out('nt', f1(nt) + ' kN (σ = ' + f1(nt * 10 / st.Ad) + ' MPa)');
      out('nc', nc > 0.05 ? f1(nc) + ' kN (σ = ' + f1(nc * 10 / st.Ad) + ' MPa)' : 'không có');
      if (nc > 0.05) {
        var lam = lc * 100 / st.i, Ncr = Math.PI * Math.PI * L3.E * st.Ad * 1e-4 * Math.pow(st.i / 100, 2) / (lc * lc);
        out('cr', 'λ = ' + GeoWidget.fmt(lam, 0) + ', N_cr = ' + f1(Ncr) + ' kN (N/N_cr = ' + GeoWidget.fmt(nc / Ncr, 2) + (nc > Ncr ? ', mất ổn định!' : '') + ')');
      } else out('cr', '—');
      out('mb', f1(mmax(md.beam)) + ' kN·m' + (md.link != null ? ' (đoạn nối: V = ' + f1(Math.abs(r.mem[md.link].V(0.01))) + ' kN)' : ''));
      out('mc', f1(mmax(md.cols)) + ' kN·m');
      out('st', 'Cân bằng ✓');
    }
    function bbox() { var w = Math.max(st.L, st.h) * 1.55; return [-0.3 * w, st.h + 0.22 * w, st.L + 0.25 * w, -0.25 * w]; }
    var B = GeoWidget.board2d(ui, { bbox: L3.fit(ui, bbox(), 0.72, 480), axis: false, grid: false, ratio: 0.72, maxH: 480,
      hint: 'Lực dọc: cam là kéo, xanh là nén (độ dày theo độ lớn). Dầm nối khớp với cột (chấm tròn), chân cột khớp.', aria: 'Khoang giằng một tầng với các kiểu thanh giằng' });
    function draw(board, C) {
      if (!r.ok) return;
      var size = Math.max(st.L, st.h) / 26;
      GeoWidget.drawFrame(board, C, md, r, { size: size, diagram: st.diag, scale: 0.16 * st.L, defScale: 0.5, showReactions: false, values: true });
      var M = GeoWidget.mech(board, C);
      M.dim([0, 0], [st.L, 0], 'L = ' + GeoWidget.fmt(st.L, 1) + ' m', [0, -size * 4.5], { size: 12 });
      if (md.link != null) { var a = md.members[md.link]; var p = md.nodes[a.i], q = md.nodes[a.j]; M.line([p[0], p[1] + size * 0.9], [q[0], q[1] + size * 0.9], { color: C.red, width: 4 }); M.text([(p[0] + q[0]) / 2, p[1] + size * 2.2], 'đoạn nối e', { color: C.red, size: 12 }); }
    }
    function redraw() { compute(); readouts(); if (B) { B.build(draw); if (B.board) B.board.setBoundingBox(L3.fit(ui, bbox(), 0.72, 480), true); } }
    redraw();
    el.__debug = function () { return { st: st, r: r, md: md }; };
  });
})();
