/* ch03 bài 1: so sánh các dạng dàn (Pratt, Howe, Warren, dàn mái) cùng nhịp, cùng tải; tô màu lực dọc, đếm b + r và 2j */
(function () {
  'use strict';
  GeoWidget.register('ch03_loai_dan', function (ui, el) {
    var L3 = GeoWidget.ch03;
    var D = { type: 'pratt', n: 6, h: 4, P: 20, pos: 'duoi' };
    var st = Object.assign({}, D);
    var TY = [['pratt', 'Dàn Pratt (thanh xiên kéo)'], ['howe', 'Dàn Howe (thanh xiên nén)'], ['warren', 'Dàn Warren (không có thanh đứng)'], ['mai', 'Dàn mái tam giác']];
    var sType = ui.select({ label: 'Dạng dàn', value: st.type, options: TY, onChange: function (v) { st.type = v; redraw(); } });
    var sN = ui.select({ label: 'Số khoang (nhịp 18 m)', value: String(st.n), options: [['4', '4 khoang'], ['6', '6 khoang'], ['8', '8 khoang']], onChange: function (v) { st.n = +v; redraw(); } });
    var sh = ui.slider({ label: 'Chiều cao dàn h', min: 1.5, max: 6, step: 0.5, value: st.h, decimals: 1, unit: 'm', onInput: function (v) { st.h = v; redraw(); } });
    var sP = ui.slider({ label: 'Lực P ở mỗi nút', min: 0, max: 50, step: 1, value: st.P, unit: 'kN', onInput: function (v) { st.P = v; redraw(); } });
    var sPos = ui.select({ label: 'Tải đặt ở', value: st.pos, options: [['duoi', 'các nút biên dưới'], ['tren', 'các nút biên trên']], onChange: function (v) { st.pos = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); sType.value = st.type; sN.value = String(st.n); sh.set(st.h); sP.set(st.P); sPos.value = st.pos; redraw(); }, 'btn secondary');
    var out = ui.readout([['cnt', 'Số thanh b, số nút j, phản lực r'], ['chk', 'b + r so với 2j'], ['kmax', 'Kéo lớn nhất'], ['nmax', 'Nén lớn nhất'], ['xien', 'Thanh xiên gần gối']]);
    var B = GeoWidget.board2d(ui, { bbox: [-2, 8.5, 20, -3.2], axis: false, grid: false, ratio: 0.55, maxH: 440,
      hint: 'Cam: kéo · Xanh: nén · Nét càng đậm lực càng lớn · Số ghi lực dọc (kN)', aria: 'Dàn phẳng nhịp 18 m với lực dọc tô màu' });
    var cur = null;
    function build() {
      var a = 18 / st.n, t = L3.truss(st.type, st.n, a, st.h), loads = [];
      var list = st.pos === 'duoi' ? t.bottom.slice(1, -1) : t.top.slice();
      if (st.type === 'warren' && st.pos === 'tren') list = t.top.slice();
      list.forEach(function (k) { loads.push({ n: k, Fy: -st.P }); });
      var m = L3.model(t, loads);
      return { t: t, m: m, r: GeoWidget.Frame.solve(m) };
    }
    function draw(board, C) {
      var c = cur; if (!c.r.ok) return;
      L3.draw(board, C, c.m, c.r, { size: 0.45, diagram: 'N', showReactions: true, values: true });
    }
    function redraw() {
      cur = build();
      var t = cur.t, r = cur.r, b = t.members.length, j = t.nodes.length;
      out('cnt', 'b = ' + b + ', j = ' + j + ', r = 3');
      out('chk', (b + 3) + (b + 3 === 2 * j ? ' = ' : ' ≠ ') + (2 * j) + (b + 3 === 2 * j ? ' → tĩnh định' : ''));
      if (!r.ok) { out('kmax', '—'); out('nmax', '—'); out('xien', '—'); return; }
      var mx = { v: -1e9 }, mn = { v: 1e9 }, xi = null, xbest = 1e9;
      r.mem.forEach(function (o, k) {
        var N = o.N(0);
        if (N > mx.v) mx = { v: N, k: k }; if (N < mn.v) mn = { v: N, k: k };
        if (t.kind[k] === 'xien') { var xm = (t.nodes[t.members[k][0]][0] + t.nodes[t.members[k][1]][0]) / 2; if (xm < xbest - 1e-9 && (st.type === 'warren' || xm > 0.01 || true)) { xbest = xm; xi = { k: k, v: N }; } }
      });
      var f = function (o) { return Math.abs(o.v) < 1e-6 ? '0' : L3.mname(t, o.k) + ' = ' + GeoWidget.fmt(Math.abs(o.v), 1) + ' kN'; };
      out('kmax', mx.v > 1e-6 ? f(mx) : 'không có');
      out('nmax', mn.v < -1e-6 ? f(mn) : 'không có');
      out('xien', xi ? L3.mname(t, xi.k) + ': ' + (Math.abs(xi.v) < 1e-6 ? '0 kN' : GeoWidget.fmt(Math.abs(xi.v), 1) + ' kN ' + (xi.v > 0 ? '(kéo)' : '(nén)')) : '—');
      L3.view(ui, B, [-2, Math.max(st.h, 3) + 2.2, 20, -3.4], 0.55, 440, draw);
    }
    redraw();
    el.__debug = function () { return { st: st, ok: cur.r.ok }; };
  });
})();
