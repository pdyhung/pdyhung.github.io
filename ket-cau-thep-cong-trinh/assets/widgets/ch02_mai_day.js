(function () {
  'use strict';
  /* Mái treo: dây đơn một lớp, hoặc dàn dây hai lớp dạng thấu kính (dây chịu lực võng xuống f1, dây ổn định vồng lên f2,
     nối bằng thanh chống cứng). Trạng thái ban đầu: tĩnh tải g + căng trước H2 (dây ổn định), H1 = (g + p0)L²/(8f1), p0 = 8H2f2/L².
     Thêm hoạt tải p (toàn nhịp / nửa nhịp) hoặc gió hút: giải phi tuyến hình học, dây đàn hồi (GeoWidget.ch02.cable). */
  GeoWidget.register('ch02_mai_day', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var L2 = GeoWidget.ch02, Ec = 1.6e5;   // MPa, giá trị minh họa cho cáp
    var D = { mode: cfg.mode || 'one', load: cfg.load || 'half', L: cfg.L || 60, f1: cfg.f1 || 6, f2: cfg.f2 || 4, g: cfg.g != null ? cfg.g : 6, p: cfg.p != null ? cfg.p : 4,
      H2: cfg.H2 != null ? cfg.H2 : 400, A: cfg.A || 12, mag: cfg.mag || 5 };
    var st = JSON.parse(JSON.stringify(D));
    var sM = ui.select({ label: 'Hệ mái', value: st.mode, options: [['one', 'Dây đơn một lớp (chỉ có dây chịu lực)'], ['two', 'Dàn dây hai lớp: dây chịu lực + dây ổn định căng trước']], onChange: function (v) { st.mode = v; redraw(); } });
    var sLd = ui.select({ label: 'Tải thêm', value: st.load, options: [['full', 'Hoạt tải p trên toàn nhịp'], ['half', 'Hoạt tải p trên nửa nhịp trái'], ['wind', 'Gió hút w = p (hướng lên, toàn nhịp)']], onChange: function (v) { st.load = v; redraw(); } });
    var sL = ui.slider({ label: 'Nhịp L', min: 30, max: 120, step: 2, value: st.L, unit: 'm', onInput: function (v) { st.L = v; redraw(); } });
    var s1 = ui.slider({ label: 'Độ võng dây chịu lực f₁', min: 2, max: 15, step: 0.5, value: st.f1, decimals: 1, unit: 'm', onInput: function (v) { st.f1 = v; redraw(); } });
    var s2 = ui.slider({ label: 'Độ vồng dây ổn định f₂ (hai lớp)', min: 1, max: 10, step: 0.5, value: st.f2, decimals: 1, unit: 'm', onInput: function (v) { st.f2 = v; redraw(); } });
    var sg = ui.slider({ label: 'Tĩnh tải g trên một dây', min: 1, max: 12, step: 0.5, value: st.g, decimals: 1, unit: 'kN/m', onInput: function (v) { st.g = v; redraw(); } });
    var sp = ui.slider({ label: 'Hoạt tải p / gió hút w', min: 0, max: 15, step: 0.2, value: st.p, decimals: 1, unit: 'kN/m', onInput: function (v) { st.p = v; redraw(); } });
    var sH = ui.slider({ label: 'Lực căng trước dây ổn định H₂ (hai lớp)', min: 50, max: 2000, step: 50, value: st.H2, unit: 'kN', onInput: function (v) { st.H2 = v; redraw(); } });
    var sA = ui.slider({ label: 'Diện tích mỗi dây cáp A (E = 1,6·10⁵ MPa)', min: 4, max: 40, step: 1, value: st.A, unit: 'cm²', onInput: function (v) { st.A = v; redraw(); } });
    var sm = ui.slider({ label: 'Phóng đại chuyển vị khi vẽ', min: 1, max: 20, step: 1, value: st.mag, unit: '×', onInput: function (v) { st.mag = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = JSON.parse(JSON.stringify(D)); sM.value = st.mode; sLd.value = st.load; sL.set(st.L); s1.set(st.f1); s2.set(st.f2); sg.set(st.g); sp.set(st.p); sH.set(st.H2); sA.set(st.A); sm.set(st.mag); redraw(); }, 'btn secondary');
    var out = ui.readout([['H1', 'Dây chịu lực: H ban đầu → sau khi thêm tải'], ['T1', 'Lực căng lớn nhất dây chịu lực ; ứng suất'], ['H2', 'Dây ổn định: H ban đầu → sau'], ['d', 'Chuyển vị đứng lớn nhất (tại x)'], ['dm', 'Chuyển vị giữa nhịp'], ['st', 'Trạng thái']]);
    var r = null, n = 16;
    function solve() {
      var EA = Ec * st.A * 100 / 1000;   // kN
      r = L2.cable({ L: st.L, n: n, mode: st.mode, f1: st.f1, f2: st.f2, g: st.g, H2: st.H2, EA1: EA, EA2: EA, load: { type: st.load, p: st.p } });
      r.a = st.L / n; r.dmax = 0; r.xd = 0;
      if (r.ok) r.y1.forEach(function (v, i) { var d = v - r.y1i[i]; if (Math.abs(d) > Math.abs(r.dmax)) { r.dmax = d; r.xd = r.x[i]; } });
    }
    var B = GeoWidget.board2d(ui, { bbox: [-8, 14, 68, -12], axis: false, grid: false, ratio: 0.5, maxH: 420,
      hint: 'Nét đứt: hình dạng ban đầu (tĩnh tải + căng trước) · Nét liền: sau khi thêm tải, chuyển vị đã phóng đại · Xanh: dây chịu lực · Tím: dây ổn định', aria: 'Mái treo dây một lớp và hai lớp dưới tải' });
    function draw(board, C) {
      var L = st.L, Mh = GeoWidget.mech(board, C), u = L / 60, two = r.two, i;
      var top = two ? st.f2 : 0;
      // trụ neo hai đầu
      [0, L].forEach(function (x, k) {
        var s = k ? 1 : -1;
        Mh.poly([[x, top + u * 1.2], [x + s * u * 1.4, top + u * 1.2], [x + s * u * 1.4, -st.f1 - u * 3], [x, -st.f1 - u * 3]], { fill: C.bg, color: C.text, width: 1.5 });
        Mh.hatch([x - u * 2.4, -st.f1 - u * 3], [x + u * 2.4, -st.f1 - u * 3], [0, -1], u, 6);
      });
      function curve(y, col, w, dash) { board.create('curve', [r.x.slice(), y], { strokeColor: col, strokeWidth: w, dash: dash || 0, fixed: true, highlight: false }); }
      var m = st.mag;
      var y1d = r.y1.map(function (v, k) { return r.y1i[k] + (v - r.y1i[k]) * m; });
      curve(r.y1i, C.muted, 1.5, 2);
      if (two) {
        curve(r.y2i, C.muted, 1.5, 2);
        var y2d = r.y2 ? r.y2.map(function (v, k) { return r.y2i[k] + (v - r.y2i[k]) * m; }) : null;
        for (i = 1; i < n; i++) Mh.line([r.x[i], y1d[i]], [r.x[i], y2d ? y2d[i] : r.y2i[i]], { color: y2d ? C.text : C.muted, width: 1.2, dash: y2d ? 0 : 2 });
        if (y2d) curve(y2d, C.purple, 3); else Mh.text([L / 2, st.f2 + u * 1.6], 'dây ổn định chùng', { color: C.red, size: 13 });
      }
      curve(y1d, r.ok ? C.blue : C.red, 3.2);
      for (i = 1; i < n; i++) Mh.dot([r.x[i], y1d[i]], { size: 1.5, color: r.ok ? C.blue : C.red });
      // tải thêm
      var yl = function (x) { var k = Math.round(x / r.a); return (two && r.y2 ? r.y2i[k] + (r.y2[k] - r.y2i[k]) * m : y1d[k]) + u * 0.5; };
      if (st.p > 0) {
        if (st.load === 'wind') L2.loadRow(board, C, r.a, L - r.a, function (x) { return yl(x) + u * 3.2; }, u * 3, 'gió hút w = ' + GeoWidget.fmt(st.p, 1) + ' kN/m', { dir: 1, color: C.orange, gap: r.a });
        else L2.loadRow(board, C, r.a, st.load === 'half' ? L / 2 : L - r.a, yl, u * 3, 'p = ' + GeoWidget.fmt(st.p, 1) + ' kN/m', { gap: r.a });
      }
      Mh.text([-u * 3.2, u * 1.6 + top], 'A', { size: 14 }); Mh.text([L + u * 3.2, u * 1.6 + top], 'B', { size: 14 });
      Mh.line([L / 2, 0], [L / 2, -st.f1], { color: C.muted, width: 1, dash: 1 });
      Mh.text([L / 2 + u * 1.6, -st.f1 * 0.78], 'f₁', { color: C.muted, size: 13 });
      if (r.ok && Math.abs(r.dmax) > 1e-4) {
        var k = Math.round(r.xd / r.a);
        Mh.text([r.xd, y1d[k] - u * 2.2], (r.dmax > 0 ? '↑ ' : '↓ ') + GeoWidget.fmt(Math.abs(r.dmax) * 1000, 0) + ' mm', { color: C.blue, size: 12 });
      }
    }
    var lastBB = '';
    function redraw() {
      solve();
      var f = function (x) { return GeoWidget.fmt(x, 1); };
      if (!r.ok) {
        out('H1', f(r.H1i) + ' kN → 0'); out('T1', '—'); out('H2', '—'); out('d', '—'); out('dm', '—');
        out('st', st.mode === 'two' ? 'Dây chịu lực chùng: lực căng trước quá nhỏ so với tải hướng lên, cần tăng H₂' : 'Dây chịu lực mất lực căng: tải hướng lên lớn hơn tĩnh tải, mái bị lật và rung');
      } else {
        var T = L2.Tmax(r);
        out('H1', f(r.H1i) + ' → ' + f(r.H1) + ' kN');
        out('T1', f(T) + ' kN ; ' + GeoWidget.fmt(T * 10 / st.A, 0) + ' MPa');
        out('H2', r.two ? (f(r.H2i) + ' → ' + (r.slack2 ? '0 (chùng)' : f(r.H2) + ' kN')) : '— (không có)');
        out('d', GeoWidget.fmt(r.dmax * 1000, 0) + ' mm (x = ' + GeoWidget.fmt(r.xd, 2) + ' m)');
        out('dm', GeoWidget.fmt((r.y1[n / 2] - r.y1i[n / 2]) * 1000, 0) + ' mm');
        out('st', r.slack2 ? 'Dây ổn định chùng: chỉ còn dây chịu lực làm việc' : 'Mọi dây đều căng ✓');
      }
      if (B) {
        var L = st.L, u = L / 60, top = (st.mode === 'two' ? st.f2 : 0) + u * 9, bot = -st.f1 - u * 6;
        var bb = [-0.1 * L, top, 1.1 * L, bot];
        bb = GeoWidget.ch02.fit(ui, bb, 0.5, 420); var s = JSON.stringify(bb);
        if (s !== lastBB) { lastBB = s; if (B.board) B.board.setBoundingBox(bb, true); else B.bbox = bb; }
        B.build(draw);
      }
    }
    redraw();
    el.__debug = function () { return { st: st, r: r }; };
  });
})();
