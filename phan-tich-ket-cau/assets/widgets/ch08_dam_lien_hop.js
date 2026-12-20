(function () {
  'use strict';
  /* Dầm liên hợp: dầm thật (trên, đường đàn hồi phóng đại), dầm liên hợp với gối đã chuyển đổi và tải M/EI (giữa),
     biểu đồ M̄ của dầm liên hợp (dưới) = độ võng. Dầm liên hợp được giải bằng chính bộ giải độ cứng. */
  var TYPES = {
    ss: { name: 'Dầm đơn giản (khớp – di động)', L: 8, sup: function (L) { return [[0, 'pin'], [L, 'roller']]; }, hinge: [], conj: function (L) { return { sup: [[0, 'pin'], [L, 'roller']], hinge: [] }; }, P: 4, x: 4 },
    cant: { name: 'Công xôn ngàm trái', L: 4, sup: function () { return [[0, 'fixed']]; }, hinge: [], conj: function (L) { return { sup: [[L, 'fixed']], hinge: [] }; }, P: 4, x: 4 },
    oh: { name: 'Dầm có đầu thừa (gối tại 0 và a)', L: 8, sup: function (L, a) { return [[0, 'pin'], [a, 'roller']]; }, hinge: [], conj: function (L, a) { return { sup: [[0, 'pin'], [L, 'fixed']], hinge: [a] }; }, P: 8, x: 8, a: 6 },
    gerber: { name: 'Dầm ngàm – khớp nối – gối di động', L: 8, sup: function (L) { return [[0, 'fixed'], [L, 'roller']]; }, hinge: 'a', conj: function (L, a) { return { sup: [[a, 'roller'], [L, 'pin']], hinge: [] }; }, P: 5, x: 3, a: 3 }
  };
  GeoWidget.register('ch08_dam_lien_hop', function (ui, el) {
    var cfg = {}; try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var st = { k: cfg.k || 'ss', P: cfg.Pv != null ? cfg.Pv : 24, w: cfg.w != null ? cfg.w : 0, EI: cfg.EI || 20000 };
    function reset() { var T = TYPES[st.k]; st.L = T.L; st.a = T.a || 0; st.xP = cfg.xP != null && st.k === (cfg.k || 'ss') ? cfg.xP : T.P; st.x = cfg.x != null && st.k === (cfg.k || 'ss') ? cfg.x : T.x; }
    reset();
    var sl = {};
    ui.select({ label: 'Dầm thật', value: st.k, options: Object.keys(TYPES).map(function (k) { return [k, TYPES[k].name]; }), onChange: function (v) { st.k = v; reset(); ['xP', 'x'].forEach(function (k) { sl[k].set(st[k]); }); redraw(); } });
    function S(k, label, min, max, step, unit, dec) { sl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec || 0, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    S('P', 'Lực tập trung P', 0, 60, 1, 'kN');
    S('xP', 'Vị trí lực P', 0, 8, 0.25, 'm', 2);
    S('w', 'Tải đều w (toàn dầm)', 0, 20, 1, 'kN/m');
    S('EI', 'Độ cứng EI', 5000, 60000, 1000, 'kN·m²');
    S('x', 'Điểm đọc x', 0, 8, 0.05, 'm', 2);
    var out = ui.readout([['sup', 'Gối dầm liên hợp'], ['th', 'θ(x) = V̄(x) dầm liên hợp'], ['thr', 'θ(x) dầm thật (bộ giải)'], ['v', 'Δ(x) = M̄(x) dầm liên hợp'], ['vr', 'Δ(x) dầm thật (bộ giải)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 7.6, 11, -5.6], axis: false, grid: false, keepAspect: false, ratio: 0.85, maxH: 540,
      hint: 'Trên: dầm thật và đường đàn hồi phóng đại. Giữa: dầm liên hợp chịu tải M/EI (tô xanh; phía trên trục là tải hướng lên). Dưới: biểu đồ M̄ (dương vẽ lên trên) trùng với hình dạng đường đàn hồi.', aria: 'Phương pháp dầm liên hợp' });
    var real, conj, cdef, rdef;
    function solve() {
      var T = TYPES[st.k], L = st.L, a = st.a, xP = Math.min(st.xP, L), loads = [];
      if (st.P) loads.push({ t: 'P', x: xP, P: st.P });
      if (st.w) loads.push({ t: 'w', a: 0, b: L, w: st.w });
      rdef = { L: L, EI: st.EI, sup: T.sup(L, a), hinge: T.hinge === 'a' ? [a] : [], loads: loads, extra: [Math.min(st.x, L)] };
      real = GeoWidget.ch08.beam(rdef);
      var cj = T.conj(L, a), n = 64, cl = [], pts = [];
      for (var i = 0; i <= n; i++) pts.push(L * i / n);
      real.pts.forEach(function (p) { pts.push(p); }); pts.push(Math.min(st.x, L));
      pts.sort(function (p, q) { return p - q; });
      var P2 = []; pts.forEach(function (p) { if (!P2.length || p - P2[P2.length - 1] > 1e-9) P2.push(p); });
      for (i = 0; i < P2.length - 1; i++) {
        var x1 = P2[i], x2 = P2[i + 1];
        // tải liên hợp = M/EI, hướng lên khi M > 0 (ch08.beam dùng w > 0 hướng xuống, nên đổi dấu)
        cl.push({ t: 'w', a: x1, b: x2, w: -real.M(x1 + 1e-9) / st.EI, w2: -real.M(x2 - 1e-9) / st.EI });
      }
      cdef = { L: L, EI: 1e4, sup: cj.sup, hinge: cj.hinge, loads: cl, extra: P2 };
      conj = GeoWidget.ch08.beam(cdef);
    }
    var NM = { pin: 'gối khớp', roller: 'gối di động', fixed: 'ngàm' };
    function supText() {
      var s = cdef.sup.map(function (p) { return NM[p[1]] + ' tại ' + GeoWidget.fmt(p[0], 2) + ' m'; });
      cdef.hinge.forEach(function (x) { s.push('khớp nối tại ' + GeoWidget.fmt(x, 2) + ' m'); });
      var free = [0, st.L].filter(function (x) { return !cdef.sup.some(function (p) { return Math.abs(p[0] - x) < 1e-9; }); });
      free.forEach(function (x) { s.push('tự do tại ' + GeoWidget.fmt(x, 2) + ' m'); });
      return s.join('; ');
    }
    function draw(board, C) {
      var L = st.L, sx = 10 / L, X = function (x) { return x * sx; }, M = GeoWidget.mech(board, C), N = 240, i, sz = 0.24;
      // dầm thật
      var y1 = 5.0; GeoWidget.ch08.drawBeam(board, C, rdef, y1, sx, sz);
      var vm = 1e-12; for (i = 0; i <= N; i++) vm = Math.max(vm, Math.abs(real.v(L * i / N)));
      var kd = 1.0 / vm, cp = [];
      for (i = 0; i <= N; i++) { var x = L * i / N; cp.push([X(x), y1 + real.v(x) * kd]); }
      board.create('curve', [cp.map(function (p) { return p[0]; }), cp.map(function (p) { return p[1]; })], { strokeColor: C.blue, strokeWidth: 2.4, dash: 2, fixed: true, highlight: false });
      M.text([X(0) - 0.3, y1 + 1.7], 'dầm thật', { color: C.muted, size: 12, ax: 'left' });
      // dầm liên hợp và tải M/EI
      var y2 = 0.6, mm = 1e-12; for (i = 0; i <= N; i++) mm = Math.max(mm, Math.abs(real.M(L * i / N)));
      var km = 1.3 / mm, poly = [[X(0), y2]];
      for (i = 0; i <= N; i++) { var x2 = L * i / N; poly.push([X(x2), y2 + real.M(x2) * km]); }
      real.pts.forEach(function (p) { poly.push([X(p), y2 + real.M(p) * km]); });
      poly = [poly[0]].concat(poly.slice(1).sort(function (p, q) { return p[0] - q[0]; })); poly.push([X(L), y2]);
      M.poly(poly, { fill: C.fillBlue, opacity: 1, color: C.blue, width: 1.5 });
      M.text([X(L) + 0.15, y2 + 0.9], '↑', { color: C.blue, size: 14 }); M.text([X(L) + 0.15, y2 - 0.9], '↓', { color: C.blue, size: 14 });
      GeoWidget.ch08.drawBeam(board, C, { L: L, sup: cdef.sup, hinge: cdef.hinge, loads: [] }, y2, sx, sz, { loads: false, color: C.purple });
      M.text([X(0) - 0.3, y2 + 1.75], 'dầm liên hợp, tải M/EI', { color: C.purple, size: 12, ax: 'left' });
      // M̄ của dầm liên hợp
      var y3 = -3.4, mb = 1e-15; for (i = 0; i <= N; i++) mb = Math.max(mb, Math.abs(conj.M(L * i / N)));
      var kb = 1.2 / mb, cb = [[X(0), y3]];
      for (i = 0; i <= N; i++) { var x3 = L * i / N; cb.push([X(x3), y3 + conj.M(x3) * kb]); }
      cb.push([X(L), y3]);
      M.poly(cb, { fill: C.fillGreen, opacity: 1, color: C.green, width: 1.8 });
      M.line([X(0), y3], [X(L), y3], { color: C.muted, width: 1 });
      M.text([X(0) - 0.3, y3 + 1.55], 'M̄ (dương vẽ lên) = Δ', { color: C.green, size: 12, ax: 'left' });
      var xx = Math.min(st.x, L);
      M.line([X(xx), 7.0], [X(xx), -5.0], { color: C.muted, width: 1, dash: 2 });
      M.dot([X(xx), y3 + conj.M(xx) * kb], { size: 4, color: C.green }); M.dot([X(xx), y1 + real.v(xx) * kd], { size: 4, color: C.blue });
    }
    function redraw() {
      st.a = Math.min(st.a, st.L); solve();
      var xx = Math.min(st.x, st.L);
      out('sup', supText());
      if (!real.ok || !conj.ok) { out('th', '—'); out('v', '—'); out('thr', '—'); out('vr', '—'); }
      else {
        var atH = rdef.hinge.length && Math.abs(xx - rdef.hinge[0]) < 1e-6, f3 = function (v) { return GeoWidget.fmt(v * 1000, 3); };
        if (atH) {
          out('th', 'trái ' + f3(conj.V(xx - 1e-7)) + ' | phải ' + f3(conj.V(xx + 1e-7)) + ' ·10⁻³ rad');
          out('thr', 'trái ' + f3(real.thL(xx)) + ' | phải ' + f3(real.thR(xx)) + ' ·10⁻³ rad');
        } else {
          out('th', f3(conj.V(xx)) + '·10⁻³ rad');
          out('thr', f3(real.th(xx)) + '·10⁻³ rad');
        }
        out('v', GeoWidget.fmt(conj.M(xx) * 1000, 3) + ' mm');
        out('vr', GeoWidget.fmt(real.v(xx) * 1000, 3) + ' mm');
      }
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { var xx = Math.min(st.x, st.L); return { st: st, conjV: conj.ok ? conj.V(xx) : null, conjM: conj.ok ? conj.M(xx) : null, th: real.ok ? real.th(xx) : null, v: real.ok ? real.v(xx) : null }; };
  });
})();
