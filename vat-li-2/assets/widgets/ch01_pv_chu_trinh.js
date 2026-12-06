/* ch01_pv_chu_trinh.js — Định luật I trên đồ thị P–V (khí lí tưởng đơn nguyên tử, U = 3/2 PV).
   W là công môi trường thực hiện lên khí: W = −(diện tích dưới đường đi) khi V tăng. ΔU = Q + W. P (kPa)·V (L) = J. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  function nice(span) { var raw = span / 5, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p; }
  function hex(c) { c = String(c).replace('#', ''); return [parseInt(c.substr(0, 2), 16), parseInt(c.substr(2, 2), 16), parseInt(c.substr(4, 2), 16)]; }
  function mix(a, b, t) { t = Math.max(0, Math.min(1, t)); var A = hex(a), B = hex(b); return 'rgb(' + A.map(function (x, i) { return Math.round(x + (B[i] - x) * t); }).join(',') + ')'; }
  var O = { fixed: true, highlight: false };
  function o(x) { var r = { fixed: true, highlight: false }; for (var k in x) r[k] = x[k]; return r; }

  var G = 5 / 3, NS = 40;
  var NAME = { cycle: 'Chu trình chữ nhật A→B→C→D→A', P: 'Đẳng áp A→B', V: 'Đẳng tích A→B', T: 'Đẳng nhiệt A→B', Q: 'Đoạn nhiệt A→B (Q = 0)' };
  function seg(V1, P1, V2, P2, kind) {
    var s = { a: [V1, P1], b: [V2, P2], kind: kind };
    if (kind === 'P') { s.W = -P1 * (V2 - V1); s.dU = 1.5 * (P2 * V2 - P1 * V1); }
    else if (kind === 'V') { s.W = 0; s.dU = 1.5 * (P2 * V2 - P1 * V1); }
    else if (kind === 'T') { s.W = -P1 * V1 * Math.log(V2 / V1); s.dU = 0; }
    else { s.dU = 1.5 * (P2 * V2 - P1 * V1); s.W = s.dU; }
    s.Q = s.dU - s.W;
    s.pt = function (u) {
      if (kind === 'T' || kind === 'Q') { var V = V1 + (V2 - V1) * u; return [V, kind === 'T' ? P1 * V1 / V : P1 * Math.pow(V1 / V, G)]; }
      return [V1 + (V2 - V1) * u, P1 + (P2 - P1) * u];
    };
    return s;
  }
  GeoWidget.register('ch01_pv_chu_trinh', function (ui, el) {
    var D0 = { mode: 'cycle', VA: 10, PA: 200, VB: 30, PB: 100 };
    var st = { mode: D0.mode, VA: D0.VA, PA: D0.PA, VB: D0.VB, PB: D0.PB, s: 0, playing: false, last: 0 };
    var ref = {};
    function cl(x, a, b) { return Math.max(a, Math.min(b, x)); }
    function procs() {
      var A = st.VA, P = st.PA;
      if (st.mode === 'cycle') return [seg(A, P, st.VB, P, 'P'), seg(st.VB, P, st.VB, st.PB, 'V'), seg(st.VB, st.PB, A, st.PB, 'P'), seg(A, st.PB, A, P, 'V')];
      if (st.mode === 'P') return [seg(A, P, st.VB, P, 'P')];
      if (st.mode === 'V') return [seg(A, P, A, st.PB, 'V')];
      if (st.mode === 'T') return [seg(A, P, st.VB, P * A / st.VB, 'T')];
      return [seg(A, P, st.VB, P * Math.pow(A / st.VB, G), 'Q')];
    }
    function endX() { return st.mode === 'cycle' ? [st.VB, st.PB] : procs()[0].b; }
    var sel = ui.select({ label: 'Quá trình', value: st.mode, options: [['cycle', 'Chu trình A→B→C→D'], ['P', 'Đẳng áp'], ['V', 'Đẳng tích'], ['T', 'Đẳng nhiệt'], ['Q', 'Đoạn nhiệt']], onChange: function (v) { st.mode = v; st.s = 0; B.build(draw); } });
    var g = ui.group('Trạng thái A');
    var nVA = ui.number({ label: 'V_A (L)', value: st.VA, min: 2, max: 48, step: 0.5, onChange: function (v) { st.VA = v; sync(); } }, g);
    var nPA = ui.number({ label: 'P_A (kPa)', value: st.PA, min: 20, max: 400, step: 5, onChange: function (v) { st.PA = v; sync(); } }, g);
    var g2 = ui.group('Trạng thái B (chu trình: góc C)');
    var nVB = ui.number({ label: 'V (L)', value: st.VB, min: 2, max: 48, step: 0.5, onChange: function (v) { st.VB = v; sync(); } }, g2);
    var nPB = ui.number({ label: 'P (kPa) — chu trình, đẳng tích', value: st.PB, min: 20, max: 400, step: 5, onChange: function (v) { st.PB = v; sync(); } }, g2);
    var row = ui.row();
    ui.button(row, '▶ Chạy theo đường đi', function () { st.s = 0; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; for (var k in D0) st[k] = D0[k]; st.s = 0; sel.value = D0.mode; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['mode', 'Quá trình'], ['r0', 'A→B'], ['r1', 'B→C'], ['r2', 'C→D'], ['r3', 'D→A'], ['net', 'Cả đường đi: W; Q; ΔU'], ['eff', 'Hiệu suất e = W_khí sinh ra / Q_nhận'], ['TT', 'T_cuối / T_A']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 450, 54, -95], keepAspect: false, ratio: 0.66, maxH: 460, axis: true, aria: 'Đồ thị P–V, diện tích bằng công', hint: 'Kéo điểm A và B (hoặc C) · Vùng tô: độ lớn công' });
    function r0(x) { return f(x, 0); }
    function sync() {
      st.VA = cl(st.VA, 2, 48); st.PA = cl(st.PA, 20, 400); st.VB = cl(st.VB, 2, 48); st.PB = cl(st.PB, 20, 400);
      if (ref.pA) { ref.pA.setPosition(JXG.COORDS_BY_USER, [st.VA, st.PA]); ref.pX.setPosition(JXG.COORDS_BY_USER, endX()); }
      refresh();
    }
    function refresh() {
      var p = procs(), lab = ['A→B', 'B→C', 'C→D', 'D→A'], W = 0, Q = 0, U = 0, qin = 0;
      out('mode', NAME[st.mode]);
      for (var i = 0; i < 4; i++) {
        if (p[i]) { out('r' + i, 'W = ' + r0(p[i].W) + ' J; ΔU = ' + r0(p[i].dU) + ' J; Q = ' + r0(p[i].Q) + ' J'); W += p[i].W; Q += p[i].Q; U += p[i].dU; if (p[i].Q > 0) qin += p[i].Q; }
        else out('r' + i, '—');
      }
      out('net', 'W = ' + r0(W) + ' J; Q = ' + r0(Q) + ' J; ΔU = ' + r0(U) + ' J');
      out('eff', st.mode === 'cycle' ? (qin > 0 ? f(-W / qin * 100, 1) + ' %' : '—') + (W < 0 ? ' (động cơ: chiều kim đồng hồ)' : ' (ngược chiều: khí nhận công)') : 'chỉ xét cho chu trình');
      var e = endX(); out('TT', st.mode === 'cycle' ? 'chu trình: về lại A, ΔU = 0' : f(e[0] * e[1] / (st.VA * st.PA), 3));
      nVA.value = st.VA; nPA.value = st.PA; nVB.value = f(st.mode === 'V' ? st.VA : st.VB, 1).replace(',', '.'); nPB.value = f(e[1], 1).replace(',', '.');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var cols = [C.orange, C.blue, C.green, C.purple];
      var area = board.create('curve', [[], []], o({ strokeWidth: 0, fillColor: C.blue, fillOpacity: 0.25 }));
      area.updateDataArray = function () {
        var p = procs(), X = [], Y = [];
        p.forEach(function (s) { for (var k = 0; k <= NS; k++) { var q = s.pt(k / NS); X.push(q[0]); Y.push(q[1]); } });
        if (st.mode !== 'cycle') { var e = p[0].b; X.push(e[0], st.VA, st.VA); Y.push(0, 0, st.PA); }
        this.dataX = X; this.dataY = Y;
      };
      board.create('functiongraph', [function (v) { return st.PA * st.VA / v; }, 1, 50], o({ strokeColor: C.muted, strokeWidth: 1, dash: 2 }));
      [0, 1, 2, 3].forEach(function (k) {
        var c = board.create('curve', [[], []], o({ strokeColor: cols[k], strokeWidth: 3, lastArrow: { type: 2, size: 5 } }));
        c.updateDataArray = function () { var s = procs()[k], X = [], Y = []; if (s) for (var j = 0; j <= NS; j++) { var q = s.pt(j / NS); X.push(q[0]); Y.push(q[1]); } this.dataX = X; this.dataY = Y; };
      });
      if (st.mode === 'cycle') {
        board.create('point', [function () { return st.VB; }, function () { return st.PA; }], o({ name: 'B', size: 2, color: C.text, label: { offset: [6, 10] } }));
        board.create('point', [function () { return st.VA; }, function () { return st.PB; }], o({ name: 'D', size: 2, color: C.text, label: { offset: [-16, -10] } }));
      }
      ref.pA = board.create('point', [st.VA, st.PA], { name: 'A', size: 5, color: C.red, label: { offset: [-16, 12] }, showInfobox: false });
      var e = endX();
      ref.pX = board.create('point', [e[0], e[1]], { name: st.mode === 'cycle' ? 'C' : 'B', size: 5, color: C.red, label: { offset: [8, -10] }, showInfobox: false });
      ref.pA.on('drag', function () { st.VA = Math.round(ref.pA.X() * 2) / 2; st.PA = Math.round(ref.pA.Y() / 5) * 5; sync(); });
      ref.pX.on('drag', function () {
        var x = Math.round(ref.pX.X() * 2) / 2, y = Math.round(ref.pX.Y() / 5) * 5;
        if (st.mode === 'cycle') { st.VB = x; st.PB = y; } else if (st.mode === 'V') st.PB = y; else st.VB = x;
        sync();
      });
      board.create('point', [function () { var p = procs(), u = st.s * p.length, k = Math.min(p.length - 1, Math.floor(u)); return p[k].pt(u - k)[0]; }, function () { var p = procs(), u = st.s * p.length, k = Math.min(p.length - 1, Math.floor(u)); return p[k].pt(u - k)[1]; }], o({ name: '', size: 4, color: C.text, visible: function () { return st.playing || st.s > 0; } }));
      board.create('text', [52, 22, 'V (L)'], o({ fontSize: 12, color: C.muted, anchorX: 'right' }));
      board.create('text', [1, 435, 'P (kPa)'], o({ fontSize: 12, color: C.muted }));
      board.create('text', [function () { return 52; }, 420, function () { var p = procs(), W = 0; p.forEach(function (s) { W += s.W; }); return '|W| = diện tích tô = ' + r0(Math.abs(W)) + ' J'; }], o({ fontSize: 13, anchorX: 'right' }));
      sync();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.s = Math.min(1, st.s + (now - st.last) / 1000 / (st.mode === 'cycle' ? 6 : 3)); st.last = now;
        if (st.s >= 1) st.playing = false;
        B.board.update();
      });
    }
    refresh();
    el.__debug = function () { var p = procs(); return { mode: st.mode, VA: st.VA, PA: st.PA, VB: st.VB, PB: st.PB, procs: p.map(function (s) { return { W: s.W, dU: s.dU, Q: s.Q }; }) }; };
  });
})();
