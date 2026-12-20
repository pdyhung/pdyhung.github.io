(function () {
  'use strict';
  /* Khung nhiều tầng, nhiều nhịp chịu tải ngang: so sánh phương pháp cổng / công xôn với lời giải chính xác (GeoWidget.Frame.solve).
     cfg: {"method":"portal"|"cantilever", "ns":2, "nb":2, "h":4, "b":6, "F":40, "Fm":20, "ratio":1, "kin":1, "EA":2 (×10⁶ kN)} */
  GeoWidget.register('ch07_gan_dung_khung', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { method: cfg.method || 'portal', ns: cfg.ns || 2, nb: cfg.nb || 2, h: cfg.h || 4, b: cfg.b || 6, F: cfg.F != null ? cfg.F : 40, Fm: cfg.Fm != null ? cfg.Fm : 20, ratio: cfg.ratio || 1, kin: cfg.kin || 1, EA: cfg.EA || 2, show: 'both', s: 1 };
    var st = JSON.parse(JSON.stringify(D0)), EIb = 4e4;
    var NAME = { portal: 'Phương pháp cổng', cantilever: 'Phương pháp công xôn' };
    ui.select({ label: 'Phương pháp gần đúng', value: st.method, options: [['portal', NAME.portal], ['cantilever', NAME.cantilever]], onChange: function (v) { st.method = v; redraw(); } });
    var sl = {};
    function S(k, label, min, max, step, unit, dec) { sl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec || 0, unit: unit, onInput: function (v) { st[k] = v; if (k === 'ns' && st.s > v) { st.s = v; sl.s.set(v); } redraw(); } }); }
    S('ns', 'Số tầng', 1, 10, 1, '');
    S('nb', 'Số nhịp', 1, 3, 1, '');
    S('b', 'Nhịp b', 3, 9, 0.5, 'm', 1);
    S('h', 'Chiều cao tầng h', 3, 5, 0.5, 'm', 1);
    S('F', 'Lực ngang mỗi sàn F', 0, 80, 5, 'kN');
    S('Fm', 'Lực ngang ở mái F_m', 0, 80, 5, 'kN');
    S('ratio', 'Độ cứng cột biên / dầm I_c/I_d', 0.25, 4, 0.25, '', 2);
    S('kin', 'Cột giữa cứng gấp (lần cột biên)', 1, 3, 0.25, '', 2);
    S('EA', 'EA cột (×10⁶ kN)', 0.2, 10, 0.2, '', 1);
    S('s', 'Xem bảng của tầng', 1, 10, 1, '');
    ui.select({ label: 'Biểu đồ mômen', value: st.show, options: [['both', 'Chính xác (tô) + gần đúng (nét đứt)'], ['exact', 'Chỉ lời giải chính xác'], ['appr', 'Chỉ lời giải gần đúng']], onChange: function (v) { st.show = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(sl).forEach(function (k) { st[k] = D0[k]; sl[k].set(D0[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['V', 'Lực cắt tầng đang xem'], ['err', 'Sai số lớn nhất của M cột (tầng này)']]);
    var tbl = document.createElement('div'); tbl.style.fontSize = '13px'; tbl.style.overflowX = 'auto'; ui.side.appendChild(tbl);
    var md, res, appr;
    function F() { var a = []; for (var k = 1; k <= st.ns; k++) a.push(k === st.ns ? st.Fm : st.F); return a; }
    function compute() {
      md = GeoWidget.ch07.frame({ ns: st.ns, nb: st.nb, h: st.h, b: st.b, F: F(), EIc: st.ratio * EIb, EIb: EIb, EA: st.EA * 1e6, kin: st.kin });
      res = GeoWidget.Frame.solve(md);
      appr = GeoWidget.ch07[st.method](md, F());
    }
    var W = function (x) { return GeoWidget.fmt(x, 1); };
    function table() {
      var s = Math.min(st.s, st.ns), rows = [], h = '';
      md.cols.forEach(function (c) { if (c.s !== s) return; var e = res.mem[c.m], a = appr[c.m]; rows.push(['V cột trục ' + (c.c + 1), a.V, e.V(e.L / 2)], ['M đỉnh cột ' + (c.c + 1), a.Mj, e.M(e.L)], ['M chân cột ' + (c.c + 1), a.Mi, e.M(0)]); });
      md.girs.forEach(function (g) { if (g.k !== s) return; var e = res.mem[g.m], a = appr[g.m]; rows.push(['M đầu trái dầm ' + (g.j + 1), a.Mi, e.M(0)], ['M đầu phải dầm ' + (g.j + 1), a.Mj, e.M(e.L)]); });
      md.cols.forEach(function (c) { if (c.s !== s || (c.c !== 0 && c.c !== st.nb)) return; var e = res.mem[c.m], a = appr[c.m]; rows.push(['N cột biên ' + (c.c === 0 ? 'trái' : 'phải'), a.N, e.N(e.L / 2)]); });
      h += '<table style="width:100%;border-collapse:collapse"><tr><th style="text-align:left">Tầng ' + s + ' (kN, kN·m)</th><th>Gần đúng</th><th>Chính xác</th></tr>';
      rows.forEach(function (r) { h += '<tr><td>' + r[0] + '</td><td style="text-align:right">' + W(r[1]) + '</td><td style="text-align:right">' + W(r[2]) + '</td></tr>'; });
      tbl.innerHTML = h + '</table><div class="ctl-note">M theo quy ước sách: dầm dương khi căng thớ dưới, cột dương khi căng thớ phải (cột đi từ chân lên đỉnh). Dầm đánh số từ trái sang.</div>';
      var Vs = GeoWidget.ch07.storyShear(md, F())[s], em = 0, Mref = 0;
      md.cols.forEach(function (c) { if (c.s !== s) return; var e = res.mem[c.m]; Mref = Math.max(Mref, Math.abs(e.M(0)), Math.abs(e.M(e.L))); });
      md.cols.forEach(function (c) { if (c.s !== s) return; var e = res.mem[c.m], a = appr[c.m]; em = Math.max(em, Math.abs(a.Mi - e.M(0)), Math.abs(a.Mj - e.M(e.L))); });
      out('V', W(Vs) + ' kN');
      out('err', Mref > 1e-9 ? W(em) + ' kN·m (' + Math.round(100 * em / Mref) + '% của M cột lớn nhất)' : '—');
    }
    var bw = function () { return st.nb * st.b; }, bh = function () { return st.ns * st.h; };
    function bbox() { var w = Math.max(bw(), bh() * 0.9), pad = 0.18 * w; return [-pad - 0.25 * w, bh() + pad, bw() + pad, -pad]; }
    var B = GeoWidget.board2d(ui, { bbox: bbox(), axis: false, grid: false, ratio: 0.8, maxH: 520,
      hint: 'Tô xanh: M chính xác (bộ giải độ cứng). Nét đứt cam: M gần đúng. Chấm tròn: điểm uốn giả thiết. M vẽ về phía thớ căng.', aria: 'Khung nhiều tầng chịu tải ngang, so sánh mômen gần đúng và chính xác' });
    function draw(board, C) {
      var big = 1, ext = GeoWidget.Frame.extremes(res, 'M'); big = Math.max(Math.abs(ext.max), Math.abs(ext.min)) || 1;
      var size = Math.max(bw(), bh()) / 34, scale = 0.3 * Math.min(st.h, st.b);
      GeoWidget.drawFrame(board, C, md, res, { size: size, diagram: st.show === 'appr' ? 'none' : 'M', scale: scale, values: false, showReactions: false });
      var M = GeoWidget.mech(board, C);
      GeoWidget.ch07.loadLabels(board, C, md, size);
      if (st.show !== 'exact') {
        GeoWidget.ch07.drawLinearM(board, C, md, appr, scale / big, { color: C.orange });
        md.members.forEach(function (m) { var p = md.nodes[m.i], q = md.nodes[m.j]; M.dot([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], { size: 3, color: C.orange, fill: C.bg }); });
      }
      var s = Math.min(st.s, st.ns);
      M.text([-0.12 * Math.max(bw(), bh()), (s - 0.5) * st.h], 'tầng ' + s + ' →', { color: C.muted, size: 12, ax: 'right' });
    }
    function redraw() {
      sl.s && (st.s = Math.min(st.s, st.ns));
      compute(); table();
      if (B) { B.build(draw); if (B.board) B.board.setBoundingBox(bbox(), true); }
    }
    redraw();
    el.__debug = function () { return { st: st, res: res, appr: appr, md: md }; };
  });
})();
