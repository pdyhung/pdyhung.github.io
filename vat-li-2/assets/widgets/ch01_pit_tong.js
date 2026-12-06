/* ch01_pit_tong.js — Khí lí tưởng trong xi lanh có pít-tông: đẳng nhiệt / đẳng áp / đẳng tích, đồ thị P–V.
   PV = nRT với P (kPa), V (L): kPa·L = J. U = 3/2 nRT (khí đơn nguyên tử). */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  function nice(span) { var raw = span / 5, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p; }
  function hex(c) { c = String(c).replace('#', ''); return [parseInt(c.substr(0, 2), 16), parseInt(c.substr(2, 2), 16), parseInt(c.substr(4, 2), 16)]; }
  function mix(a, b, t) { t = Math.max(0, Math.min(1, t)); var A = hex(a), B = hex(b); return 'rgb(' + A.map(function (x, i) { return Math.round(x + (B[i] - x) * t); }).join(',') + ')'; }
  var O = { fixed: true, highlight: false };
  function o(x) { var r = { fixed: true, highlight: false }; for (var k in x) r[k] = x[k]; return r; }

  var R = 8.31, MAIR = 0.029;
  var LAW = { T: 'Đẳng nhiệt (Boyle): P₁V₁ = P₂V₂', P: 'Đẳng áp (Charles): V₁/T₁ = V₂/T₂', V: 'Đẳng tích (Gay-Lussac): P₁/T₁ = P₂/T₂' };
  GeoWidget.register('ch01_pit_tong', function (ui, el) {
    var D0 = { proc: 'T', n: 1, T1: 300, V1: 10, V2: 20, T2: 450, s: 1 };
    var st = { proc: D0.proc, n: D0.n, T1: D0.T1, V1: D0.V1, V2: D0.V2, T2: D0.T2, s: D0.s, playing: false, last: 0 };
    var view = { Vm: 25, Pm: 300 }, ref = {};
    function P1() { return st.n * R * st.T1 / st.V1; }
    function at(s) {
      if (st.proc === 'V') { var T = st.T1 + (st.T2 - st.T1) * s; return { V: st.V1, T: T, P: st.n * R * T / st.V1 }; }
      var V = st.V1 + (st.V2 - st.V1) * s;
      if (st.proc === 'T') return { V: V, T: st.T1, P: st.n * R * st.T1 / V };
      return { V: V, P: P1(), T: P1() * V / (st.n * R) };
    }
    function fit() {
      var e = at(1); view.Vm = Math.max(st.V1, e.V) * 1.25; view.Pm = Math.max(P1(), e.P) * 1.25;
      if (B && B.board) B.board.setBoundingBox([-0.2 * view.Vm, 1.13 * view.Pm, 1.5 * view.Vm, -0.26 * view.Pm], false);
    }
    function ch() { fit(); refresh(); }
    var sel = ui.select({ label: 'Quá trình', value: st.proc, options: [['T', 'Đẳng nhiệt (T không đổi)'], ['P', 'Đẳng áp (P không đổi)'], ['V', 'Đẳng tích (V không đổi)']], onChange: function (v) { st.proc = v; ch(); } });
    var sn = ui.slider({ label: 'Lượng khí n', min: 0.1, max: 3, step: 0.1, value: st.n, decimals: 1, unit: 'mol', onInput: function (v) { st.n = v; ch(); } });
    var sT1 = ui.slider({ label: 'Nhiệt độ đầu T₁', min: 100, max: 800, step: 1, value: st.T1, decimals: 0, unit: 'K', onInput: function (v) { st.T1 = v; ch(); } });
    var sV1 = ui.slider({ label: 'Thể tích đầu V₁', min: 2, max: 40, step: 0.5, value: st.V1, decimals: 1, unit: 'L', onInput: function (v) { st.V1 = v; ch(); } });
    var sV2 = ui.slider({ label: 'Thể tích cuối V₂ (đẳng nhiệt, đẳng áp)', min: 2, max: 40, step: 0.5, value: st.V2, decimals: 1, unit: 'L', onInput: function (v) { st.V2 = v; ch(); } });
    var sT2 = ui.slider({ label: 'Nhiệt độ cuối T₂ (đẳng tích)', min: 100, max: 800, step: 1, value: st.T2, decimals: 0, unit: 'K', onInput: function (v) { st.T2 = v; ch(); } });
    var ss = ui.slider({ label: 'Tiến trình 1 → 2', min: 0, max: 1, step: 0.01, value: st.s, scale: 100, decimals: 0, unit: '%', onInput: function (v) { st.s = v; st.playing = false; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Thực hiện quá trình', function () { st.s = 0; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; for (var k in D0) st[k] = D0[k]; sel.value = D0.proc; sn.set(D0.n); sT1.set(D0.T1); sV1.set(D0.V1); sV2.set(D0.V2); sT2.set(D0.T2); ss.set(D0.s); ch(); }, 'btn secondary');
    var out = ui.readout([['law', 'Định luật'], ['s1', 'Trạng thái 1 (P₁; V₁; T₁)'], ['s2', 'Trạng thái 2 (P₂; V₂; T₂)'], ['cur', 'Trạng thái hiện tại'], ['nr', 'PV/T ở mọi trạng thái (= nR)'], ['U', 'Nội năng U = 3/2·nRT (đơn nguyên tử)'], ['rho', 'Khối lượng riêng nếu là không khí ρ = PM/(RT)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-5, 340, 38, -45], keepAspect: false, ratio: 0.62, maxH: 440, aria: 'Đồ thị P–V và xi lanh có pít-tông', hint: 'Chọn quá trình, đổi thông số rồi bấm ▶ · Đường nét đứt: đường đẳng nhiệt' });
    function sf(s) { return '(' + f(s.P, 1) + ' kPa; ' + f(s.V, 1) + ' L; ' + f(s.T, 0) + ' K)'; }
    function refresh() {
      var a = at(0), b = at(1), c = at(st.s);
      out('law', LAW[st.proc]); out('s1', sf(a)); out('s2', sf(b)); out('cur', sf(c));
      out('nr', f(c.P * c.V / c.T, 2) + ' J/K (n·R = ' + f(st.n * R, 2) + ')');
      out('U', f(1.5 * st.n * R * c.T, 0) + ' J (ΔU₁₂ = ' + f(1.5 * st.n * R * (b.T - a.T), 0) + ' J)');
      out('rho', f(c.P * 1000 * MAIR / (R * c.T), 2) + ' kg/m³');
      if (ref.gas) ref.gas.setAttribute({ fillColor: mix(ref.C.blue, ref.C.red, (c.T - 150) / 600) });
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      ref.C = C;
      var Vm = function () { return view.Vm; }, Pm = function () { return view.Pm; };
      var ax = o({ strokeColor: C.muted, strokeWidth: 1.5, lastArrow: true });
      board.create('segment', [[0, 0], [function () { return view.Vm * 1.02; }, 0]], ax);
      board.create('segment', [[0, 0], [0, function () { return view.Pm * 1.06; }]], ax);
      for (var k = 1; k <= 12; k++) (function (k) {
        board.create('text', [function () { return k * nice(view.Vm); }, function () { return -0.03 * view.Pm; }, function () { return f(k * nice(view.Vm), 1); }], o({ fontSize: 11, color: C.muted, anchorX: 'middle', anchorY: 'top', visible: function () { return k * nice(view.Vm) < view.Vm * 0.97; } }));
        board.create('text', [function () { return -0.02 * view.Vm; }, function () { return k * nice(view.Pm); }, function () { return f(k * nice(view.Pm), 1); }], o({ fontSize: 11, color: C.muted, anchorX: 'right', anchorY: 'middle', visible: function () { return k * nice(view.Pm) < view.Pm; } }));
      })(k);
      board.create('text', [function () { return view.Vm * 1.02; }, function () { return 0.05 * view.Pm; }, 'V (L)'], o({ fontSize: 12, color: C.muted, anchorX: 'right' }));
      board.create('text', [function () { return 0.02 * view.Vm; }, function () { return 1.08 * view.Pm; }, 'P (kPa)'], o({ fontSize: 12, color: C.muted }));
      board.create('functiongraph', [function (v) { return st.n * R * st.T1 / v; }, function () { return 0.04 * view.Vm; }, Vm], o({ strokeColor: C.muted, strokeWidth: 1.5, dash: 2 }));
      board.create('functiongraph', [function (v) { return st.n * R * at(1).T / v; }, function () { return 0.04 * view.Vm; }, Vm], o({ strokeColor: C.purple, strokeWidth: 1.5, dash: 2, visible: function () { return Math.abs(at(1).T - st.T1) > 0.5; } }));
      board.create('text', [Vm, function () { return st.n * R * st.T1 / view.Vm; }, function () { return 'T₁ = ' + f(st.T1, 0) + ' K'; }], o({ fontSize: 12, color: C.muted, anchorX: 'right', anchorY: 'bottom' }));
      board.create('text', [Vm, function () { return st.n * R * at(1).T / view.Vm; }, function () { return 'T₂ = ' + f(at(1).T, 0) + ' K'; }], o({ fontSize: 12, color: C.purple, anchorX: 'right', anchorY: 'top', visible: function () { return Math.abs(at(1).T - st.T1) > 0.5; } }));
      board.create('curve', [function (s) { return at(s).V; }, function (s) { return at(s).P; }, 0, 1], o({ strokeColor: C.orange, strokeWidth: 3, lastArrow: true }));
      board.create('point', [function () { return at(0).V; }, function () { return at(0).P; }], o({ name: '1', size: 3, color: C.blue, label: { offset: [-14, 10], fontSize: 14 } }));
      board.create('point', [function () { return at(1).V; }, function () { return at(1).P; }], o({ name: '2', size: 3, color: C.blue, label: { offset: [6, 10], fontSize: 14 } }));
      board.create('point', [function () { return at(st.s).V; }, function () { return at(st.s).P; }], o({ name: '', size: 5, color: C.red }));
      var x0 = function () { return 1.13 * view.Vm; }, x1 = function () { return 1.43 * view.Vm; };
      var h = function () { return 0.85 * view.Pm * at(st.s).V / view.Vm; };
      var wl = o({ strokeColor: C.text, strokeWidth: 3 });
      board.create('segment', [[x0, 0], [x1, 0]], wl);
      board.create('segment', [[x0, 0], [x0, function () { return 0.95 * view.Pm; }]], wl);
      board.create('segment', [[x1, 0], [x1, function () { return 0.95 * view.Pm; }]], wl);
      ref.gas = board.create('polygon', [[x0, 0], [x1, 0], [x1, h], [x0, h]], o({ fillColor: C.blue, fillOpacity: 0.45, borders: { visible: false }, vertices: { visible: false } }));
      var tp = function () { return h() + 0.05 * view.Pm; };
      board.create('polygon', [[x0, h], [x1, h], [x1, tp], [x0, tp]], o({ fillColor: C.muted, fillOpacity: 0.9, borders: { strokeColor: C.text }, vertices: { visible: false } }));
      board.create('segment', [[function () { return (x0() + x1()) / 2; }, tp], [function () { return (x0() + x1()) / 2; }, function () { return 1.05 * view.Pm; }]], o({ strokeColor: C.muted, strokeWidth: 5 }));
      board.create('text', [function () { return (x0() + x1()) / 2; }, function () { return -0.03 * view.Pm; }, 'xi lanh'], o({ fontSize: 11, color: C.muted, anchorX: 'middle', anchorY: 'top' }));
      fit(); refresh();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.s = Math.min(1, st.s + (now - st.last) / 3000); st.last = now;
        ss.set(st.s); if (st.s >= 1) st.playing = false;
        refresh();
      });
    }
    refresh();
    el.__debug = function () { var a = at(0), b = at(1); return { proc: st.proc, n: st.n, P1: a.P, V1: a.V, T1: a.T, P2: b.P, V2: b.V, T2: b.T, s: st.s }; };
  });
})();
