/* ch02_coulomb.js — Lực Coulomb giữa tối đa ba điện tích điểm trong mặt phẳng, chồng chất lực.
   F = k·q1·q2/r², k = 8,99·10⁹ N·m²/C². Đơn vị trong minh họa: μC, m, mN (k = 8,99 mN·m²/μC²). */
(function () {
  'use strict';

  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  function fitTo(B, x0, y0, x1, y1) {
    if (!B || !B.board) return;
    var b = B.board, A = b.canvasWidth / b.canvasHeight, w = x1 - x0, h = y0 - y1, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    if (w / h > A) h = w / A; else w = h * A;
    b.setBoundingBox([cx - w / 2, cy + h / 2, cx + w / 2, cy - h / 2], true);
  }

  var KC = 8.99;
  GeoWidget.register('ch02_coulomb', function (ui, el) {
    var D0 = [{ q: 4, x: -3, y: 0 }, { q: 2, x: 0, y: 0 }, { q: -3, x: 0, y: 4 }];
    var st = { ch: D0.map(function (c) { return { q: c.q, x: c.x, y: c.y }; }), on3: true, sub: 1 };
    var pts = [], nx = [], ny = [], sl = [], first = true, cur = null;
    function active(i) { return i < 2 || st.on3; }
    function calc() {
      var s = st.sub, cs = st.ch[s], parts = [], fx = 0, fy = 0;
      for (var j = 0; j < 3; j++) {
        if (j === s || !active(j)) continue;
        var c = st.ch[j], dx = cs.x - c.x, dy = cs.y - c.y, r = Math.max(Math.hypot(dx, dy), 0.05);
        var k = KC * cs.q * c.q / (r * r * r), vx = k * dx, vy = k * dy;
        fx += vx; fy += vy;
        parts.push({ j: j, r: r, F: Math.hypot(vx, vy), vx: vx, vy: vy, rep: cs.q * c.q > 0, zero: cs.q * c.q === 0 });
      }
      return { parts: parts, fx: fx, fy: fy, F: Math.hypot(fx, fy) };
    }
    var names = ['q₁', 'q₂', 'q₃'];
    ui.select({ label: 'Tính lực tác dụng lên', value: '1', options: [['0', 'điện tích q₁'], ['1', 'điện tích q₂'], ['2', 'điện tích q₃']], onChange: function (v) { st.sub = +v; if (!active(st.sub)) st.sub = 0; refresh(); } });
    for (var i = 0; i < 3; i++) (function (i) {
      sl[i] = ui.slider({ label: 'Điện tích ' + names[i], min: -10, max: 10, step: 0.5, value: st.ch[i].q, decimals: 1, unit: 'μC', onInput: function (v) { st.ch[i].q = v; refresh(); } });
    })(i);
    ui.checkbox('Có điện tích thứ ba q₃', true, function (v) { st.on3 = v; if (!active(st.sub)) { st.sub = 0; sel.value = '0'; } refresh(); });
    var sel = ui.side.querySelector('select');
    var g = ui.group('Tọa độ các điện tích (m)');
    for (var i2 = 0; i2 < 3; i2++) (function (i) {
      nx[i] = ui.number({ label: 'x' + (i + 1), value: st.ch[i].x, min: -6.5, max: 6.5, step: 0.1, onChange: function (v) { st.ch[i].x = v; if (pts[i]) pts[i].moveTo([v, st.ch[i].y]); refresh(); } }, g);
      ny[i] = ui.number({ label: 'y' + (i + 1), value: st.ch[i].y, min: -4.5, max: 5.5, step: 0.1, onChange: function (v) { st.ch[i].y = v; if (pts[i]) pts[i].moveTo([st.ch[i].x, v]); refresh(); } }, g);
    })(i2);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      for (var i = 0; i < 3; i++) { st.ch[i].q = D0[i].q; st.ch[i].x = D0[i].x; st.ch[i].y = D0[i].y; sl[i].set(D0[i].q); if (pts[i]) pts[i].moveTo([D0[i].x, D0[i].y]); }
      refresh();
    }, 'btn secondary');
    var out = ui.readout([['f1', 'Lực do q₁'], ['f2', 'Lực do q₂'], ['f3', 'Lực do q₃'], ['net', 'Hợp lực (Fx; Fy)'], ['mag', 'Độ lớn hợp lực'], ['ang', 'Góc so với trục Ox']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 6, 7, -5], axis: true, grid: true, aria: 'Ba điện tích điểm và các lực Coulomb tác dụng lên điện tích được chọn', hint: 'Kéo các điện tích · Đổi dấu và độ lớn bằng thanh trượt · Cuộn để phóng to' });
    function sync() {
      for (var i = 0; i < 3; i++) {
        if (document.activeElement !== nx[i]) nx[i].value = +st.ch[i].x.toFixed(2);
        if (document.activeElement !== ny[i]) ny[i].value = +st.ch[i].y.toFixed(2);
      }
    }
    function refresh() {
      cur = calc();
      var s = st.sub;
      for (var j = 0; j < 3; j++) {
        var key = 'f' + (j + 1);
        if (j === s) { out(key, '(điện tích được chọn)'); continue; }
        if (!active(j)) { out(key, '(không có)'); continue; }
        var p = cur.parts.filter(function (a) { return a.j === j; })[0];
        out(key, 'r = ' + f(p.r) + ' m · F = ' + f(p.F) + ' mN · ' + (p.zero ? 'không có lực' : p.rep ? 'đẩy' : 'hút'));
      }
      out('net', '(' + f(cur.fx) + '; ' + f(cur.fy) + ') mN');
      out('mag', f(cur.F) + ' mN');
      out('ang', cur.F < 1e-9 ? '–' : f(Math.atan2(cur.fy, cur.fx) * 180 / Math.PI, 1) + '°');
      sync();
      if (B && B.board) {
        for (var i = 0; i < 3; i++) if (pts[i]) {
          var c = st.ch[i].q > 0 ? B.C.red : st.ch[i].q < 0 ? B.C.blue : B.C.muted;
          pts[i].setAttribute({ fillColor: c, strokeColor: c, visible: active(i) });
        }
        B.board.update();
      }
    }
    function draw(board, C) {
      if (first) { fitTo(B, -7, 6, 7, -5); first = false; }
      var S = function () { return st.ch[st.sub]; };
      var sc = function () { var m = 1e-9; cur.parts.forEach(function (p) { m = Math.max(m, p.F); }); m = Math.max(m, cur.F); return 2.2 / m; };
      for (var i = 0; i < 3; i++) (function (i) {
        board.create('segment', [[function () { return S().x; }, function () { return S().y; }], [function () { return st.ch[i].x; }, function () { return st.ch[i].y; }]], { strokeColor: C.muted, dash: 2, strokeWidth: 1, fixed: true, highlight: false, visible: function () { return i !== st.sub && active(i); } });
      })(i);
      var cols = [C.purple, C.orange, C.yellow];
      for (var j = 0; j < 3; j++) (function (j) {
        board.create('arrow', [[function () { return S().x; }, function () { return S().y; }], [function () { var p = cur.parts.filter(function (a) { return a.j === j; })[0]; return S().x + (p ? p.vx * sc() : 0); }, function () { var p = cur.parts.filter(function (a) { return a.j === j; })[0]; return S().y + (p ? p.vy * sc() : 0); }]], { strokeColor: cols[j], strokeWidth: 2, fixed: true, highlight: false, visible: function () { return j !== st.sub && active(j) && cur.parts.some(function (a) { return a.j === j && a.F > 1e-9; }); } });
      })(j);
      board.create('arrow', [[function () { return S().x; }, function () { return S().y; }], [function () { return S().x + cur.fx * sc(); }, function () { return S().y + cur.fy * sc(); }]], { strokeColor: C.green, strokeWidth: 4, fixed: true, highlight: false, visible: function () { return cur.F > 1e-9; } });
      for (var k = 0; k < 3; k++) (function (k) {
        var p = board.create('point', [st.ch[k].x, st.ch[k].y], { name: names[k], size: 7, snapToGrid: true, snapSizeX: 0.1, snapSizeY: 0.1, label: { offset: [8, 8], fontSize: 14 } });
        p.on('drag', function () { st.ch[k].x = Math.round(p.X() * 10) / 10; st.ch[k].y = Math.round(p.Y() * 10) / 10; refresh(); });
        pts[k] = p;
      })(k);
      var lx = function () { var b = board.getBoundingBox(); return b[0] + (b[2] - b[0]) * 0.02; };
      var ly = function (n) { return function () { var b = board.getBoundingBox(); return b[1] - (b[1] - b[3]) * (0.05 + 0.06 * n); }; };
      board.create('text', [lx, ly(0), '→ lực từng điện tích (tím, cam, vàng)'], { color: C.muted, fontSize: 12, fixed: true });
      board.create('text', [lx, ly(1), '→ hợp lực (xanh lá)'], { color: C.green, fontSize: 12, fixed: true });
      refresh();
    }
    cur = calc();
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { ch: st.ch, sub: st.sub, on3: st.on3, fx: cur.fx, fy: cur.fy, F: cur.F, parts: cur.parts }; };
  });
})();
