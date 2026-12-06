/* ch02_dien_truong.js — Điện trường: (1) đường sức và vectơ E của các điện tích điểm; (2) hạt mang điện trong điện trường đều giữa hai bản.
   E = k|q|/r² (kN/C khi q tính bằng μC, r bằng m: k = 8,99 kN·m²/(C·μC)). */
(function () {
  'use strict';

  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  function fitTo(B, x0, y0, x1, y1) {
    if (!B || !B.board) return;
    var b = B.board, A = b.canvasWidth / b.canvasHeight, w = x1 - x0, h = y0 - y1, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    if (w / h > A) h = w / A; else w = h * A;
    b.setBoundingBox([cx - w / 2, cy + h / 2, cx + w / 2, cy - h / 2], true);
  }

  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function sci(x, d) {
    if (!isFinite(x)) return '—';
    if (x === 0) return '0';
    var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e);
    if (Math.abs(+m.toFixed(d == null ? 2 : d)) >= 10) { m /= 10; e += 1; }
    return f(m, d == null ? 2 : d) + '·10' + String(e).split('').map(function (c) { return SUP[c] || c; }).join('');
  }
  function showCtl(node, on) { node.style.display = on ? '' : 'none'; }

  var KE = 8.99, QE = 1.60e-19, ME = 9.11e-31, MP = 1.67e-27;
  GeoWidget.register('ch02_dien_truong', function (ui, el) {
    var D0 = [{ q: 2, x: -2, y: 0 }, { q: -2, x: 2, y: 0 }, { q: 0, x: 0, y: -3 }];
    var st = { mode: 'pt', ch: D0.map(function (c) { return { q: c.q, x: c.x, y: c.y }; }), px: 0, py: 3, q0: 10, E: 5, v0: 1, L: 5, part: 'e', p: 1, playing: false, last: 0 };
    var paths = [[], [], []], sl = [], nxy = [], P = null, first = true, cur = {};
    var m1 = [], m2 = [];
    function Ef(x, y) {
      var ex = 0, ey = 0;
      for (var i = 0; i < 3; i++) { var c = st.ch[i]; if (!c.q) continue; var dx = x - c.x, dy = y - c.y, r2 = Math.max(dx * dx + dy * dy, 1e-4), r = Math.sqrt(r2), k = KE * c.q / (r2 * r); ex += k * dx; ey += k * dy; }
      return [ex, ey];
    }
    function trace(i, k, n) {
      var c = st.ch[i], a = 2 * Math.PI * (k + 0.5) / n, x = c.x + 0.2 * Math.cos(a), y = c.y + 0.2 * Math.sin(a), sg = c.q > 0 ? 1 : -1, X = [x], Y = [y], h = 0.08;
      for (var s = 0; s < 600; s++) {
        var e = Ef(x, y), m = Math.hypot(e[0], e[1]); if (m < 1e-12) break;
        var e2 = Ef(x + sg * e[0] / m * h / 2, y + sg * e[1] / m * h / 2), m2 = Math.hypot(e2[0], e2[1]); if (m2 < 1e-12) break;
        x += sg * e2[0] / m2 * h; y += sg * e2[1] / m2 * h; X.push(x); Y.push(y);
        if (Math.abs(x) > 9.5 || Math.abs(y) > 7.5) break;
        var stop = false;
        for (var j = 0; j < 3; j++) if (st.ch[j].q && Math.hypot(x - st.ch[j].x, y - st.ch[j].y) < 0.15) stop = true;
        if (stop) break;
      }
      if (sg < 0) { X.reverse(); Y.reverse(); }
      return [X, Y];
    }
    function lineCount(i) { var q = Math.abs(st.ch[i].q), qm = Math.max(Math.abs(st.ch[0].q), Math.abs(st.ch[1].q), Math.abs(st.ch[2].q)); return q ? Math.max(6, 2 * Math.round(8 * q / qm)) : 0; }
    function recompute() {
      for (var i = 0; i < 3; i++) { var n = lineCount(i); for (var k = 0; k < 16; k++) paths[i][k] = k < n ? trace(i, k, n) : null; }
    }
    function uni() {
      var q = st.part === 'e' ? QE : QE, m = st.part === 'e' ? ME : MP, E = st.E * 1000, v0 = st.v0 * 1e7, L = st.L / 100;
      var a = q * E / m, dir = st.part === 'e' ? -1 : 1, tL = L / v0;
      var yL = 0.5 * a * tL * tL * 100;          // cm
      var hit = yL >= 2, xEnd = hit ? st.L * Math.sqrt(2 / yL) : st.L;   // y = 0,5 a (x/v0)² ⇒ x tại |y| = 2 cm
      var xp = st.p * xEnd, tp = xp / 100 / v0, yp = 0.5 * a * tp * tp * 100, vy = a * tp;
      return { a: a, dir: dir, tL: tL, yL: yL, hit: hit, xEnd: xEnd, xp: xp, tp: tp, yp: yp, vy: vy, v0: v0, v: Math.hypot(v0, vy), th: Math.atan2(a * tL, v0) * 180 / Math.PI };
    }
    function Y(x) { var u = cur.u; return u.dir * 0.5 * u.a * Math.pow(x / 100 / u.v0, 2) * 100; }
    ui.select({ label: 'Tình huống', value: 'pt', options: [['pt', 'Điện trường của các điện tích điểm'], ['uni', 'Hạt trong điện trường đều giữa hai bản']], onChange: function (v) { st.mode = v; modeUI(); refresh(); } });
    var names = ['q₁', 'q₂', 'q₃'];
    for (var i = 0; i < 3; i++) (function (i) {
      sl[i] = ui.slider({ label: 'Điện tích ' + names[i], min: -5, max: 5, step: 0.5, value: st.ch[i].q, decimals: 1, unit: 'μC', onInput: function (v) { st.ch[i].q = v; refresh(); } });
      m1.push(sl[i].input.parentNode);
    })(i);
    var s0 = ui.slider({ label: 'Điện tích thử q₀ tại P', min: -50, max: 50, step: 1, value: st.q0, decimals: 0, unit: 'nC', onInput: function (v) { st.q0 = v; refresh(); } });
    m1.push(s0.input.parentNode);
    var g = ui.group('Điểm khảo sát P (m)'); m1.push(g);
    nxy[0] = ui.number({ label: 'xP', value: st.px, min: -6.5, max: 6.5, step: 0.1, onChange: function (v) { st.px = v; P && P.moveTo([v, st.py]); refresh(); } }, g);
    nxy[1] = ui.number({ label: 'yP', value: st.py, min: -4.5, max: 5.5, step: 0.1, onChange: function (v) { st.py = v; P && P.moveTo([st.px, v]); refresh(); } }, g);
    var pe = ui.select({ label: 'Hạt mang điện', value: 'e', options: [['e', 'electron (−e)'], ['p', 'proton (+e)']], onChange: function (v) { st.part = v; refresh(); } }); m2.push(pe.parentNode);
    var sE = ui.slider({ label: 'Cường độ điện trường E', min: 0.5, max: 10, step: 0.5, value: st.E, decimals: 1, unit: 'kN/C', onInput: function (v) { st.E = v; refresh(); } }); m2.push(sE.input.parentNode);
    var sv = ui.slider({ label: 'Tốc độ vào v₀', min: 0.5, max: 5, step: 0.5, value: st.v0, decimals: 1, unit: '·10⁷ m/s', onInput: function (v) { st.v0 = v; refresh(); } }); m2.push(sv.input.parentNode);
    var sL = ui.slider({ label: 'Chiều dài bản L', min: 2, max: 10, step: 0.5, value: st.L, decimals: 1, unit: 'cm', onInput: function (v) { st.L = v; fit2(); refresh(); } }); m2.push(sL.input.parentNode);
    var sp = ui.slider({ label: 'Vị trí hạt (theo x)', min: 0, max: 1, step: 0.01, value: st.p, scale: 100, decimals: 0, unit: '%', onInput: function (v) { st.p = v; st.playing = false; refresh(); } }); m2.push(sp.input.parentNode);
    var row = ui.row(); m2.push(row.parentNode);
    ui.button(row, '▶ Phóng hạt', function () { st.p = 0; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; st.p = 1; sp.set(1); refresh(); }, 'btn secondary');
    var out = ui.readout([['e1', ''], ['e2', ''], ['e3', ''], ['net', ''], ['mag', ''], ['ang', ''], ['F', '']]);
    var dts = ui.side.querySelectorAll('dl.readout dt');
    var LAB = { pt: ['Điện trường do q₁ tại P', 'Điện trường do q₂ tại P', 'Điện trường do q₃ tại P', 'E tổng hợp (Eₓ; E_y)', 'Độ lớn E', 'Hướng của E so với Ox', 'Lực lên q₀ tại P'],
                uni: ['Gia tốc a = |q|E/m', 'Thời gian bay qua bản t = L/v₀', 'Độ lệch khỏi trục tại vị trí hạt', 'Vận tốc (vₓ; v_y)', 'Tốc độ v', 'Góc lệch θ khi rời bản', 'Trạng thái'] };
    function modeUI() {
      m1.forEach(function (n) { showCtl(n, st.mode === 'pt'); }); m2.forEach(function (n) { showCtl(n, st.mode === 'uni'); });
      LAB[st.mode].forEach(function (t, i) { dts[i].textContent = t; });
      if (B && B.board) { first = true; if (st.mode === 'pt') fitTo(B, -7, 6, 7, -5); else fit2(); B.board.fullUpdate(); }
    }
    function fit2() { if (st.mode === 'uni') fitTo(B, -2, 4.2, st.L + 9, -4.2); }
    var B = GeoWidget.board2d(ui, { bbox: [-7, 6, 7, -5], axis: true, grid: true, aria: 'Đường sức điện và vectơ cường độ điện trường, hoặc quỹ đạo hạt trong điện trường đều', hint: 'Kéo điểm P hoặc các điện tích · Cuộn để phóng to' });
    function refresh() {
      if (st.mode === 'pt') {
        recompute();
        var tot = Ef(st.px, st.py), mag = Math.hypot(tot[0], tot[1]);
        for (var i = 0; i < 3; i++) {
          var c = st.ch[i];
          if (!c.q) { out('e' + (i + 1), 'không có điện tích'); continue; }
          var dx = st.px - c.x, dy = st.py - c.y, r = Math.max(Math.hypot(dx, dy), 0.05), e = KE * Math.abs(c.q) / (r * r);
          out('e' + (i + 1), f(e) + ' kN/C · ' + (c.q > 0 ? 'hướng ra xa' : 'hướng về') + ' q' + (i + 1) + ' (r = ' + f(r) + ' m)');
        }
        out('net', '(' + f(tot[0]) + '; ' + f(tot[1]) + ') kN/C'); out('mag', f(mag) + ' kN/C = ' + f(mag * 1000, 0) + ' N/C');
        out('ang', mag < 1e-9 ? '–' : f(Math.atan2(tot[1], tot[0]) * 180 / Math.PI, 1) + '°');
        out('F', f(Math.abs(st.q0) * mag) + ' μN · ' + (st.q0 === 0 ? 'q₀ = 0' : st.q0 > 0 ? 'cùng hướng E' : 'ngược hướng E'));
        cur = { E: tot, mag: mag };
        if (B && B.board) {
          for (var k = 0; k < 3; k++) if (pts[k]) { var cl = st.ch[k].q > 0 ? B.C.red : st.ch[k].q < 0 ? B.C.blue : B.C.muted; pts[k].setAttribute({ fillColor: cl, strokeColor: cl }); }
        }
        if (document.activeElement !== nxy[0]) nxy[0].value = +st.px.toFixed(2);
        if (document.activeElement !== nxy[1]) nxy[1].value = +st.py.toFixed(2);
      } else {
        var u = uni(); cur = { u: u };
        out('e1', sci(u.a, 2) + ' m/s²'); out('e2', sci(u.tL, 2) + ' s');
        out('e3', f(u.dir * u.yp) + ' cm (' + (u.dir < 0 ? 'về bản dương' : 'về bản âm') + ')');
        out('net', '(' + sci(u.v0, 2) + '; ' + sci(u.dir * u.vy, 2) + ') m/s'); out('mag', sci(u.v, 3) + ' m/s');
        out('ang', f(u.th, 1) + '°'); out('F', u.hit ? 'đập vào bản tại x = ' + f(u.xEnd) + ' cm' : 'bay ra khỏi bản');
      }
      if (B && B.board) B.board.update();
    }
    var pts = [];
    function draw(board, C) {
      if (first) { if (st.mode === 'pt') fitTo(B, -7, 6, 7, -5); else fit2(); first = false; }
      var isPt = function () { return st.mode === 'pt'; }, isU = function () { return st.mode === 'uni'; };
      for (var i = 0; i < 3; i++) for (var k = 0; k < 16; k++) (function (i, k) {
        var c = board.create('curve', [[NaN], [NaN]], { strokeColor: C.muted, strokeWidth: 1.5, highlight: false, fixed: true, visible: function () { return isPt() && !!(paths[i][k]); } });
        c.updateDataArray = function () { var p = paths[i][k]; if (p && p[0].length > 1) { this.dataX = p[0]; this.dataY = p[1]; } else { this.dataX = [NaN]; this.dataY = [NaN]; } };
        var ax = function (d) { return function () { var p = paths[i][k]; if (!p || p[0].length < 8) return NaN; var m = Math.floor(p[0].length * 0.4); return p[d][m + 2 * 0]; }; };
        var bx = function (d) { return function () { var p = paths[i][k]; if (!p || p[0].length < 8) return NaN; var m = Math.floor(p[0].length * 0.4); return p[d][m + 2]; }; };
        board.create('arrow', [[ax(0), ax(1)], [bx(0), bx(1)]], { strokeColor: C.muted, strokeWidth: 2, fixed: true, highlight: false, visible: function () { var p = paths[i][k]; return isPt() && !!p && p[0].length >= 8; } });
      })(i, k);
      for (var j = 0; j < 3; j++) (function (j) {
        var p = board.create('point', [st.ch[j].x, st.ch[j].y], { name: names[j], size: 7, snapToGrid: true, snapSizeX: 0.1, snapSizeY: 0.1, label: { offset: [8, 8], fontSize: 14 }, visible: isPt });
        p.on('drag', function () { st.ch[j].x = Math.round(p.X() * 10) / 10; st.ch[j].y = Math.round(p.Y() * 10) / 10; refresh(); });
        pts[j] = p;
      })(j);
      P = board.create('point', [st.px, st.py], { name: 'P', size: 6, color: C.orange, fillColor: C.orange, strokeColor: C.orange, snapToGrid: true, snapSizeX: 0.1, snapSizeY: 0.1, label: { offset: [8, 8], fontSize: 14 }, visible: isPt });
      P.on('drag', function () { st.px = Math.round(P.X() * 10) / 10; st.py = Math.round(P.Y() * 10) / 10; refresh(); });
      board.create('arrow', [[function () { return st.px; }, function () { return st.py; }], [function () { var m = cur.mag || 1; return st.px + 1.8 * (cur.E ? cur.E[0] / m : 0); }, function () { var m = cur.mag || 1; return st.py + 1.8 * (cur.E ? cur.E[1] / m : 0); }]], { strokeColor: C.green, strokeWidth: 4, fixed: true, highlight: false, visible: function () { return isPt() && cur.mag > 1e-9; } });
      board.create('text', [function () { return st.px + 0.2; }, function () { return st.py - 0.5; }, 'E (chỉ hướng)'], { color: C.green, fontSize: 12, fixed: true, visible: function () { return isPt() && cur.mag > 1e-9; } });
      // chế độ điện trường đều
      var Lf = function () { return st.L; };
      board.create('segment', [[0, -2], [Lf, -2]], { strokeColor: C.red, strokeWidth: 6, fixed: true, highlight: false, visible: isU });
      board.create('segment', [[0, 2], [Lf, 2]], { strokeColor: C.blue, strokeWidth: 6, fixed: true, highlight: false, visible: isU });
      board.create('text', [function () { return st.L / 2 - 0.4; }, -2.7, '+ + + + + (bản dương)'], { color: C.red, fontSize: 13, fixed: true, visible: isU });
      board.create('text', [function () { return st.L / 2 - 0.4; }, 2.4, '− − − − − (bản âm)'], { color: C.blue, fontSize: 13, fixed: true, visible: isU });
      [0.2, 0.5, 0.8].forEach(function (fr) { board.create('arrow', [[function () { return st.L * fr; }, -1.3], [function () { return st.L * fr; }, 1.3]], { strokeColor: C.muted, strokeWidth: 1.5, fixed: true, highlight: false, visible: isU }); });
      board.create('text', [function () { return st.L * 0.5 + 0.2; }, 0.9, 'E'], { color: C.muted, fontSize: 14, fixed: true, visible: isU });
      var tr = board.create('curve', [function (x) { return x; }, function (x) { return cur.u ? Y(x) : 0; }, 0, function () { return cur.u ? cur.u.xEnd : 1; }], { strokeColor: C.orange, strokeWidth: 3, highlight: false, visible: isU });
      board.create('segment', [[function () { return cur.u ? cur.u.xEnd : 0; }, function () { return cur.u ? Y(cur.u.xEnd) : 0; }], [function () { return st.L + 6; }, function () { if (!cur.u || cur.u.hit) return 0; return Y(st.L) + cur.u.dir * cur.u.a * cur.u.tL / cur.u.v0 * 6 * (cur.u.v0 / cur.u.v0); }]], { strokeColor: C.orange, dash: 2, strokeWidth: 2, fixed: true, highlight: false, visible: function () { return isU() && cur.u && !cur.u.hit; } });
      board.create('segment', [[-1.5, 0], [0, 0]], { strokeColor: C.orange, strokeWidth: 3, fixed: true, highlight: false, visible: isU });
      board.create('point', [function () { return cur.u ? cur.u.xp : 0; }, function () { return cur.u ? Y(cur.u.xp) : 0; }], { name: '', size: 6, color: C.text, fillColor: C.text, strokeColor: C.text, fixed: true, visible: isU });
      refresh();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.p = Math.min(1, st.p + (now - st.last) / 3000); st.last = now; sp.set(st.p);
        if (st.p >= 1) st.playing = false;
        refresh();
      });
    }
    modeUI(); refresh();
    el.__debug = function () { return { mode: st.mode, ch: st.ch, px: st.px, py: st.py, E: cur.E, mag: cur.mag, u: cur.u }; };
  });
})();
