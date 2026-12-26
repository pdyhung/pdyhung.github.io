/* dam-widgets.js — gộp từ cvl3_src/widgets/*.js */
/* w1_noi_luc.js — Các minh họa về nội lực dầm: noi_luc (biểu đồ V, M), mat_cat (mặt cắt), vi_phan (liên hệ vi phân). */
(function () {
  'use strict';
  var f = DAM.f, C = DAM.C;

  /* ---------- các dầm mẫu (kN, m) ---------- */
  var PRESETS = {
    don_gian_P: { name: 'Dầm đơn giản, lực tập trung', L: 6, sup: [{ t: 'pin', x: 0 }, { t: 'roller', x: 6 }], loads: [{ t: 'P', x: 2, P: 30 }] },
    don_gian_q: { name: 'Dầm đơn giản, tải phân bố đều', L: 8, sup: [{ t: 'pin', x: 0 }, { t: 'roller', x: 8 }], loads: [{ t: 'q', x1: 0, x2: 8, w1: 10, w2: 10 }] },
    cong_xon_P: { name: 'Dầm công xôn, lực ở đầu tự do', L: 3, sup: [{ t: 'fixed', x: 0 }], loads: [{ t: 'P', x: 3, P: 12 }] },
    cong_xon_q: { name: 'Dầm công xôn, tải phân bố đều', L: 4, sup: [{ t: 'fixed', x: 0 }], loads: [{ t: 'q', x1: 0, x2: 4, w1: 6, w2: 6 }] },
    dau_thua: { name: 'Dầm có đầu thừa', L: 8, sup: [{ t: 'pin', x: 0 }, { t: 'roller', x: 6 }], loads: [{ t: 'q', x1: 0, x2: 6, w1: 10, w2: 10 }, { t: 'P', x: 8, P: 15 }] },
    thuan_tuy: { name: 'Uốn thuần túy (ngẫu lực hai đầu)', L: 6, sup: [{ t: 'pin', x: 0 }, { t: 'roller', x: 6 }], loads: [{ t: 'C', x: 0, C: 20 }, { t: 'C', x: 6, C: -20 }], lock: true },
    bon_diem: { name: 'Uốn bốn điểm (hai lực đối xứng)', L: 6, sup: [{ t: 'pin', x: 0 }, { t: 'roller', x: 6 }], loads: [{ t: 'P', x: 2, P: 20 }, { t: 'P', x: 4, P: 20 }] },
    vd_ch1: { name: 'Ví dụ của chương (lực, ngẫu lực, tải tam giác)', L: 14, sup: [{ t: 'roller', x: 4 }, { t: 'pin', x: 14 }], labels: { 0: 'A', 2: 'B', 4: 'C', 7: 'D', 10: 'E', 14: 'F' },
      loads: [{ t: 'P', x: 0, P: 10 }, { t: 'C', x: 2, C: 10 }, { t: 'q', x1: 4, x2: 7, w1: 0, w2: 4 }, { t: 'q', x1: 10, x2: 14, w1: 4, w2: 4 }] },
    cau: { name: 'Dầm cầu chịu xe tải', L: 36, sup: [{ t: 'pin', x: 0 }, { t: 'roller', x: 36 }], loads: [{ t: 'q', x1: 0, x2: 36, w1: 3.6, w2: 3.6 }, { t: 'q', x1: 10.5, x2: 25.5, w1: 5, w2: 5 }] },
    can_cau: { name: 'Dầm công xôn của xe cẩu', L: 1.5, sup: [{ t: 'fixed', x: 0 }], loads: [{ t: 'P', x: 1.5, P: 30 }] },
    thiet_ke: { name: 'Dầm thiết kế (bài toán cuối khóa)', L: 3.9, sup: [{ t: 'pin', x: 0 }, { t: 'roller', x: 3 }], labels: { 0: 'A', 3: 'B' },
      loads: [{ t: 'P', x: 0.6, P: 90 }, { t: 'q', x1: 0.6, x2: 2.4, w1: 145, w2: 145 }, { t: 'P', x: 3.9, P: 90 }] }
  };
  DAM.PRESETS = PRESETS;
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function holder(ui) { var d = document.createElement('div'); d.style.display = 'grid'; d.style.gap = '10px'; ui.side.appendChild(d); return d; }
  function moveLast(ui, into) { into.appendChild(ui.side.lastChild); }

  /* ============ noi_luc: dầm + biểu đồ V, M ============ */
  GeoWidget.register('noi_luc', function (ui, el) {
    var names = (el.getAttribute('data-preset') || 'don_gian_P').split(',');
    var show = el.getAttribute('data-show'); show = show == null ? 'VM' : show;
    var st = { p: names[0], x: 0, defl: el.getAttribute('data-defl') === '1' }, beam, spec;
    if (names.length > 1) ui.select({ label: 'Chọn dầm', options: names.map(function (n) { return [n, PRESETS[n].name]; }), value: st.p, onChange: function (v) { st.p = v; load(); } });
    var box = holder(ui);
    var xs = ui.slider({ label: 'Vị trí mặt cắt x', min: 0, max: 1, step: 0.01, value: 0, decimals: 2, unit: 'm', onInput: function (v) { st.x = v; draw(); } });
    ui.checkbox(' Hiện đường đàn hồi (phóng đại)', st.defl, function (v) { st.defl = v; draw(); });
    var out = ui.readout([['R', 'Phản lực'], ['V', 'V(x)'], ['M', 'M(x)'], ['Vm', '|V| lớn nhất'], ['Mp', 'M dương lớn nhất'], ['Mn', 'M âm lớn nhất']]);
    var H = 206 + show.length * 128;
    var S = new DAM.Svg(ui.stage, 640, H, 'Sơ đồ dầm và biểu đồ nội lực');
    function load() {
      spec = clone(PRESETS[st.p]); box.innerHTML = '';
      spec.loads.forEach(function (l, i) {
        if (spec.lock) return;
        if (l.t === 'q') { var mq = Math.max(l.w1, l.w2) || 1; l.k1 = l.w1 / mq; l.k2 = l.w2 / mq; }
        var nm = l.t === 'P' ? 'Lực P' + (i + 1) : l.t === 'q' ? 'Tải q' + (i + 1) : 'Ngẫu lực C' + (i + 1);
        var big = Math.max(5, Math.abs(l.P || l.w2 || l.w1 || l.C || 10));
        if (l.t === 'P') ui.slider({ label: nm, min: -2 * big, max: 2 * big, step: big / 20, value: l.P, decimals: 1, unit: 'kN', onInput: function (v) { l.P = v; rebuild(); } });
        else if (l.t === 'q') ui.slider({ label: nm, min: 0, max: 2 * big, step: big / 20, value: Math.max(l.w1, l.w2), decimals: 1, unit: 'kN/m', onInput: function (v) { l.w1 = l.k1 * v; l.w2 = l.k2 * v; rebuild(); } });
        else ui.slider({ label: nm, min: -2 * big, max: 2 * big, step: big / 20, value: l.C, decimals: 1, unit: 'kN·m', onInput: function (v) { l.C = v; rebuild(); } });
        moveLast(ui, box);
        if (l.t === 'P' || l.t === 'C') { ui.slider({ label: '  vị trí', min: 0, max: spec.L, step: spec.L / 100, value: l.x, decimals: 2, unit: 'm', onInput: function (v) { l.x = v; rebuild(); } }); moveLast(ui, box); }
      });
      xs.input.max = spec.L; xs.input.step = spec.L / 200; st.x = Math.min(st.x, spec.L); xs.set(st.x);
      rebuild();
    }
    function rebuild() {
      beam = new DAM.Beam({ L: spec.L, sup: spec.sup, loads: spec.loads.filter(function (l) { return !(l.t === 'q' && Math.max(l.w1, l.w2) < 1e-12); }) });
      draw();
    }
    function draw() {
      S.clear(); var m = 64, L = beam.L, X = function (x) { return m + (640 - 2 * m) * x / L; };
      var defl = null;
      if (st.defl) { var d = beam.deflection(240), mx = 0; d.forEach(function (p) { mx = Math.max(mx, Math.abs(p[1])); }); if (mx > 0) defl = d.map(function (p) { return [p[0], -p[1] / mx * 26]; }); }
      var y = DAM.drawBeam(S, beam, X, 88, { showR: true, labels: spec.labels, defl: defl });
      var r = beam.VM(st.x, 1), rl = beam.VM(st.x, -1), Ys = [];
      for (var i = 0; i < show.length; i++) {
        var w = show.charAt(i), g = DAM.drawDiagram(S, beam, X, y, 120, w);
        Ys.push([w, g.Y]); y += 128;
      }
      S.line(X(st.x), 20, X(st.x), y - 6, C.purple, 1.6, '5 4');
      Ys.forEach(function (t) { var v = t[0] === 'V' ? r.V : r.M; S.circle(X(st.x), t[1](v), 4.5, C.purple, 2, C.purple, 1); });
      out('R', beam.R.map(function (q) { return f(q.F, 2) + ' kN tại ' + f(q.x, 2) + ' m'; }).join('; ') + (beam.RC.length ? '; M = ' + f(beam.RC[0].C, 2) + ' kN·m' : ''));
      out('V', Math.abs(rl.V - r.V) > 1e-6 ? f(rl.V, 2) + ' → ' + f(r.V, 2) + ' kN' : f(r.V, 2) + ' kN');
      out('M', Math.abs(rl.M - r.M) > 1e-6 ? f(rl.M, 2) + ' → ' + f(r.M, 2) + ' kN·m' : f(r.M, 2) + ' kN·m');
      var e = beam.extremes();
      out('Vm', f(Math.abs(e.V[1]), 2) + ' kN tại x = ' + f(e.V[0], 2) + ' m');
      out('Mp', e.Mmax[2] > 1e-6 ? f(e.Mmax[2], 2) + ' kN·m tại x = ' + f(e.Mmax[0], 2) + ' m' : 'không có');
      out('Mn', e.Mmin[2] < -1e-6 ? f(e.Mmin[2], 2) + ' kN·m tại x = ' + f(e.Mmin[0], 2) + ' m' : 'không có');
    }
    load();
  });

  /* ============ mat_cat: phương pháp mặt cắt ============ */
  GeoWidget.register('mat_cat', function (ui, el) {
    var spec = { L: 8, sup: [{ t: 'pin', x: 0 }, { t: 'roller', x: 8 }], loads: [{ t: 'P', x: 3, P: 24 }, { t: 'q', x1: 4, x2: 8, w1: 6, w2: 6 }] };
    var st = { x: 2, left: true, P: 24, q: 6 }, beam;
    ui.slider({ label: 'Vị trí mặt cắt x', min: 0.05, max: 7.95, step: 0.05, value: st.x, decimals: 2, unit: 'm', onInput: function (v) { st.x = v; draw(); } });
    ui.slider({ label: 'Lực P (tại x = 3 m)', min: 0, max: 50, step: 1, value: st.P, decimals: 0, unit: 'kN', onInput: function (v) { st.P = v; draw(); } });
    ui.slider({ label: 'Tải q (đoạn 4–8 m)', min: 0, max: 15, step: 0.5, value: st.q, decimals: 1, unit: 'kN/m', onInput: function (v) { st.q = v; draw(); } });
    ui.select({ label: 'Phần được xét', options: [['L', 'Phần bên trái mặt cắt'], ['R', 'Phần bên phải mặt cắt']], value: 'L', onChange: function (v) { st.left = v === 'L'; draw(); } });
    var out = ui.readout([['R', 'Phản lực'], ['VL', 'V tính từ phần trái'], ['VR', 'V tính từ phần phải'], ['ML', 'M tính từ phần trái'], ['MR', 'M tính từ phần phải']]);
    var S = new DAM.Svg(ui.stage, 640, 360, 'Phương pháp mặt cắt: sơ đồ tự do của một phần dầm');
    function draw() {
      spec.loads[0].P = st.P; spec.loads[1].w1 = spec.loads[1].w2 = st.q;
      beam = new DAM.Beam({ L: spec.L, sup: spec.sup, loads: spec.loads.filter(function (l) { return !(l.t === 'q' && l.w1 === 0); }) });
      S.clear();
      var m = 50, X = function (x) { return m + 540 * x / 8; };
      S.text(8, 16, 'Dầm nguyên vẹn', C.muted, 12.5, 'start');
      DAM.drawBeam(S, beam, X, 86, { showR: false });
      S.line(X(st.x), 30, X(st.x), 120, C.purple, 2, '5 4');
      var r = beam.VM(st.x, 1), Ra = beam.R[0].F, Rb = beam.R[1].F;
      // sơ đồ tự do phần được xét (dịch xuống)
      var yb = 262, gap = 26;
      var x0 = st.left ? 0 : st.x, x1 = st.left ? st.x : 8;
      var Xp = function (x) { return X(x) + (st.left ? -gap / 2 : gap / 2); };
      S.text(320, 168, 'Sơ đồ tự do của ' + (st.left ? 'phần bên trái' : 'phần bên phải') + ' (V, M vẽ theo chiều dương)', C.text, 13, 'middle', 600);
      S.rect(Xp(x0), yb - 6, Xp(x1) - Xp(x0), 12, C.text, 1.6, C.muted, 0.3);
      // tải trong phần
      beam.loads.forEach(function (l) {
        if (l.t === 'P' && l.x >= x0 && l.x <= x1 && l.P) { S.arrow(Xp(l.x), yb - 52, Xp(l.x), yb - 8, C.red, 2.3, 9); S.text(Xp(l.x), yb - 60, f(l.P, 1) + ' kN', C.red, 12.5, 'middle', 600); }
        if (l.t === 'q') {
          var a = Math.max(l.x1, x0), b = Math.min(l.x2, x1);
          if (b > a) { S.poly([[Xp(a), yb - 8], [Xp(a), yb - 30], [Xp(b), yb - 30], [Xp(b), yb - 8]], C.blue, 1.3, C.blue, 0.12); var n = Math.max(1, Math.round((Xp(b) - Xp(a)) / 22)); for (var i = 0; i <= n; i++) S.arrow(Xp(a + (b - a) * i / n), yb - 30, Xp(a + (b - a) * i / n), yb - 8, C.blue, 1.2, 6); S.text((Xp(a) + Xp(b)) / 2, yb - 40, f(l.w1, 1) + ' kN/m', C.blue, 12, 'middle'); }
        }
      });
      beam.R.forEach(function (q) { if (q.x >= x0 - 1e-9 && q.x <= x1 + 1e-9) { S.arrow(Xp(q.x), yb + 50, Xp(q.x), yb + 8, C.green, 2.3, 9); S.text(Xp(q.x) + (q.x === 0 ? -4 : 4), yb + 58, f(q.F, 2) + ' kN', C.green, 12.5, q.x === 0 ? 'end' : 'start', 600); } });
      // nội lực tại mặt cắt: V dương làm phân tố quay thuận chiều kim đồng hồ: mặt phải của phần trái -> V hướng xuống; mặt trái của phần phải -> V hướng lên
      var xc = Xp(st.x), Vd = st.left ? 1 : -1;
      var Vv = r.V, Mv = r.M;
      var dirDown = (Vd > 0) === (Vv >= 0);   // chiều thật
      S.arrow(xc + (st.left ? 10 : -10), dirDown ? yb - 34 : yb + 34, xc + (st.left ? 10 : -10), dirDown ? yb + 2 : yb - 2, C.orange, 2.6, 9);
      S.text(xc + (st.left ? 16 : -16), dirDown ? yb - 40 : yb + 44, 'V = ' + f(Math.abs(Vv), 2) + ' kN', C.orange, 12.5, st.left ? 'start' : 'end', 700);
      // M dương: mặt phải của phần trái quay ngược chiều kim đồng hồ; mặt trái của phần phải quay thuận
      var ccw = st.left ? Mv >= 0 : Mv < 0;
      S.couple(xc, yb, 20, !ccw, C.purple, 2.4);
      S.text(xc + (st.left ? 26 : -26), yb + 28, 'M = ' + f(Math.abs(Mv), 2) + ' kN·m', C.purple, 12.5, st.left ? 'start' : 'end', 700);
      S.text(320, 345, 'Chiều mũi tên là chiều thật. Giá trị có dấu: V = ' + f(Vv, 2) + ' kN, M = ' + f(Mv, 2) + ' kN·m', C.muted, 12.5);
      // tính từ hai phía
      var VL = 0, ML = 0, VR = 0, MR = 0, x = st.x;
      beam.R.forEach(function (q) { if (q.x < x) { VL += q.F; ML += q.F * (x - q.x); } else { VR += q.F; MR += q.F * (q.x - x); } });
      beam.loads.forEach(function (l) {
        if (l.t === 'P') { if (l.x < x) { VL -= l.P; ML -= l.P * (x - l.x); } else { VR -= l.P; MR -= l.P * (l.x - x); } }
        if (l.t === 'q') {
          var a = l.x1, b = Math.min(l.x2, x); if (b > a) { var F = l.w1 * (b - a); VL -= F; ML -= F * (x - (a + b) / 2); }
          a = Math.max(l.x1, x); b = l.x2; if (b > a) { var G = l.w1 * (b - a); VR -= G; MR -= G * ((a + b) / 2 - x); }
        }
      });
      out('R', 'R_A = ' + f(Ra, 2) + ' kN, R_B = ' + f(Rb, 2) + ' kN');
      out('VL', 'V = ΣF↑(trái) = ' + f(VL, 2) + ' kN');
      out('VR', 'V = −ΣF↑(phải) = ' + f(-VR, 2) + ' kN');
      out('ML', 'M = Σ mômen (trái) = ' + f(ML, 2) + ' kN·m');
      out('MR', 'M = Σ mômen (phải) = ' + f(MR, 2) + ' kN·m');
    }
    draw();
  });

  /* ============ vi_phan: q → V → M ============ */
  GeoWidget.register('vi_phan', function (ui, el) {
    var P = {
      deu: { name: 'Dầm đơn giản, q đều 8 kN/m', L: 6, sup: [{ t: 'pin', x: 0 }, { t: 'roller', x: 6 }], loads: [{ t: 'q', x1: 0, x2: 6, w1: 8, w2: 8 }] },
      tam_giac: { name: 'Dầm đơn giản, q tam giác 0 → 12 kN/m', L: 6, sup: [{ t: 'pin', x: 0 }, { t: 'roller', x: 6 }], loads: [{ t: 'q', x1: 0, x2: 6, w1: 0, w2: 12 }] },
      cong_xon: { name: 'Công xôn, q đều 6 kN/m + lực 10 kN', L: 4, sup: [{ t: 'fixed', x: 0 }], loads: [{ t: 'q', x1: 0, x2: 4, w1: 6, w2: 6 }, { t: 'P', x: 4, P: 10 }] },
      hon_hop: { name: 'Dầm đơn giản, lực 20 kN + q đều 5 kN/m một nửa', L: 8, sup: [{ t: 'pin', x: 0 }, { t: 'roller', x: 8 }], loads: [{ t: 'P', x: 2, P: 20 }, { t: 'q', x1: 4, x2: 8, w1: 5, w2: 5 }] }
    };
    var st = { p: 'deu', a: 1, b: 3 }, beam, sa, sb;
    ui.select({ label: 'Chọn dầm', options: Object.keys(P).map(function (k) { return [k, P[k].name]; }), value: st.p, onChange: function (v) { st.p = v; setup(); } });
    sa = ui.slider({ label: 'Điểm x₁', min: 0, max: 6, step: 0.05, value: st.a, decimals: 2, unit: 'm', onInput: function (v) { st.a = v; draw(); } });
    sb = ui.slider({ label: 'Điểm x₂', min: 0, max: 6, step: 0.05, value: st.b, decimals: 2, unit: 'm', onInput: function (v) { st.b = v; draw(); } });
    var out = ui.readout([['aq', '−∫q dx (x₁→x₂)'], ['dV', 'ΔV = V(x₂) − V(x₁)'], ['aV', '∫V dx (x₁→x₂)'], ['dM', 'ΔM = M(x₂) − M(x₁)'], ['s', 'Tại x₂: −q và V']]);
    var S = new DAM.Svg(ui.stage, 640, 470, 'Biểu đồ tải, lực cắt và mômen với diện tích tô màu');
    function setup() { var p = P[st.p]; beam = new DAM.Beam(p); sa.input.max = sb.input.max = p.L; st.a = Math.min(st.a, p.L); st.b = Math.min(st.b, p.L); sa.set(st.a); sb.set(st.b); draw(); }
    function integ(fn, a, b) { var n = 200, s = 0; for (var i = 0; i < n; i++) { var x = a + (b - a) * (i + 0.5) / n; s += fn(x); } return s * (b - a) / n; }
    function draw() {
      S.clear(); var L = beam.L, m = 64, X = function (x) { return m + (640 - 2 * m) * x / L; };
      var a = Math.min(st.a, st.b), b = Math.max(st.a, st.b);
      var gq = DAM.drawDiagram(S, beam, X, 8, 120, 'q', { unit: 'kN/m', color: C.blue });
      S.text(X(L) + 6, 22, '(vẽ −q)', C.muted, 11, 'start');
      var gV = DAM.drawDiagram(S, beam, X, 160, 145, 'V', { values: false });
      var gM = DAM.drawDiagram(S, beam, X, 315, 145, 'M', { values: false });
      function shade(g, fn, color) {
        var P = [[X(a), g.base]]; for (var i = 0; i <= 60; i++) { var x = a + (b - a) * i / 60; P.push([X(x), g.Y(fn(x))]); } P.push([X(b), g.base]);
        S.poly(P, color, 0, color, 0.42);
      }
      if (b - a > 1e-6) { shade(gq, function (x) { return -beam.q(x); }, C.blue); shade(gV, function (x) { return beam.VM(x, 1).V; }, C.orange); }
      [a, b].forEach(function (x, i) { S.line(X(x), 8, X(x), 460, C.purple, 1.4, '5 4'); S.text(X(x), 465, i ? 'x₂' : 'x₁', C.purple, 12, 'middle', 700); });
      // tiếp tuyến tại x₂
      var r = beam.VM(b, -1), qx = beam.q(b), dx = L * 0.12;
      S.line(X(b - dx), gV.Y(r.V + qx * dx), X(Math.min(L, b + dx)), gV.Y(r.V - qx * (Math.min(L, b + dx) - b)), C.red, 2.2);
      S.line(X(b - dx), gM.Y(r.M - r.V * dx), X(Math.min(L, b + dx)), gM.Y(r.M + r.V * (Math.min(L, b + dx) - b)), C.red, 2.2);
      S.circle(X(b), gV.Y(r.V), 4, C.red, 2, C.red, 1); S.circle(X(b), gM.Y(r.M), 4, C.red, 2, C.red, 1);
      var aq = -integ(function (x) { return beam.q(x); }, a, b), aV = integ(function (x) { return beam.VM(x, 1).V; }, a, b);
      var V1 = beam.VM(a, 1).V, V2 = beam.VM(b, -1).V, M1 = beam.VM(a, 1).M, M2 = beam.VM(b, -1).M;
      out('aq', f(aq, 2) + ' kN'); out('dV', f(V2 - V1, 2) + ' kN' + (Math.abs(aq - (V2 - V1)) > 0.01 ? ' (có lực tập trung trong đoạn)' : ' ✔'));
      out('aV', f(aV, 2) + ' kN·m'); out('dM', f(M2 - M1, 2) + ' kN·m' + (Math.abs(aV - (M2 - M1)) > 0.02 ? ' (có ngẫu lực trong đoạn)' : ' ✔'));
      out('s', '−q = ' + f(-qx, 2) + ' kN/m; V = ' + f(r.V, 2) + ' kN');
    }
    setup();
  });
})();

/* w2_tiet_dien.js — cong_uon (độ cong, biến dạng), tiet_dien (trục trung hòa, I, ứng suất, mômen chống uốn). */
(function () {
  'use strict';
  var f = DAM.f, g = DAM.g, C = DAM.C;
  function panel(ui) { var d = document.createElement('div'); d.className = 'co-panel'; d.style.cssText = 'padding:8px 14px;overflow-x:auto;border-top:1px solid var(--border);font-size:14.5px'; ui.el.appendChild(d); return d; }
  function holder(ui) { var d = document.createElement('div'); d.style.display = 'grid'; d.style.gap = '10px'; ui.side.appendChild(d); return d; }

  /* ============ cong_uon ============ */
  GeoWidget.register('cong_uon', function (ui, el) {
    var mode = el.getAttribute('data-mode') || 'bien_dang';
    var st = { rho: 20, h: 400, sign: 1, M: 60, E: 200, b: 150 };
    if (mode === 'bien_dang') {
      ui.slider({ label: 'Bán kính cong ρ', min: 2, max: 200, step: 0.5, value: st.rho, decimals: 1, unit: 'm', onInput: function (v) { st.rho = v; draw(); } });
      ui.slider({ label: 'Chiều cao dầm h', min: 100, max: 1000, step: 10, value: st.h, decimals: 0, unit: 'mm', onInput: function (v) { st.h = v; draw(); } });
      ui.select({ label: 'Chiều mômen', options: [['1', 'M dương (võng xuống, “mặt cười”)'], ['-1', 'M âm (vồng lên, “mặt mếu”)']], value: '1', onChange: function (v) { st.sign = +v; draw(); } });
    } else {
      ui.slider({ label: 'Mômen uốn M', min: -300, max: 300, step: 1, value: st.M, decimals: 0, unit: 'kN·m', onInput: function (v) { st.M = v; draw(); } });
      ui.slider({ label: 'Môđun đàn hồi E', min: 10, max: 210, step: 1, value: st.E, decimals: 0, unit: 'GPa', onInput: function (v) { st.E = v; draw(); } });
      ui.slider({ label: 'Bề rộng b', min: 50, max: 400, step: 5, value: st.b, decimals: 0, unit: 'mm', onInput: function (v) { st.b = v; draw(); } });
      ui.slider({ label: 'Chiều cao h', min: 100, max: 800, step: 10, value: st.h, decimals: 0, unit: 'mm', onInput: function (v) { st.h = v; draw(); } });
    }
    var rows = mode === 'bien_dang' ? [['k', 'Độ cong κ = 1/ρ'], ['et', 'ε thớ trên = −c/ρ'], ['eb', 'ε thớ dưới = +c/ρ'], ['L', 'Thớ trung hòa']]
      : [['I', 'I = bh³/12'], ['EI', 'Độ cứng chống uốn EI'], ['k', 'κ = M/(EI)'], ['r', 'ρ = 1/κ'], ['e', 'ε thớ trên / dưới'], ['s', 'σ = Eε thớ trên / dưới']];
    var out = ui.readout(rows);
    var S = new DAM.Svg(ui.stage, 640, 380, 'Đoạn dầm bị uốn và biểu đồ biến dạng');
    function draw() {
      S.clear();
      var kappa, sign, h = st.h, c = h / 2;
      if (mode === 'bien_dang') { kappa = st.sign / st.rho; }
      else { var I = st.b * Math.pow(h, 3) / 12, EI = st.E * 1e3 * I; kappa = st.M * 1e6 / EI * 1000; /* 1/m */ }
      sign = kappa >= 0 ? 1 : -1;
      var ka = Math.abs(kappa) * (mode === 'bien_dang' ? 1 : 150), Rs = ka > 1e-9 ? 60 / ka : 1e9;   // bán kính trên màn hình (px); chế độ mômen phóng đại 150 lần
      var cx = 210, cy = 200, hs = Math.max(30, Math.min(90, h * 0.14)), Ls = 300, th = Ls / Rs;
      th = Math.min(th, 2.6);
      // tâm cong: M dương → tâm ở phía trên
      var oy = cy - sign * Rs;
      function pt(r, a) { return [cx + r * Math.sin(a), oy + sign * r * Math.cos(a)]; }
      function arcPts(r) { var P = []; for (var i = 0; i <= 40; i++) { var a = -th / 2 + th * i / 40; P.push(pt(r, a)); } return P; }
      var rTop = Rs + sign * hs / 2 * (-1) * (-1), rN = Rs;
      // thớ trên cách tâm cong: nếu tâm ở trên (sign>0) thớ trên gần tâm hơn: r = Rs - hs/2
      var rT = Rs - sign * hs / 2, rB = Rs + sign * hs / 2;
      if (Rs > 5e5) {
        S.rect(cx - Ls / 2, cy - hs / 2, Ls, hs, C.text, 1.6, C.muted, 0.25);
        S.line(cx - Ls / 2 - 10, cy, cx + Ls / 2 + 10, cy, C.blue, 1.6, '7 4');
      } else {
        var band = arcPts(rT).concat(arcPts(rB).reverse());
        S.poly(band, C.text, 1.6, C.muted, 0.25);
        S.poly(arcPts(Rs), C.blue, 1.6, 'none', null, false, '7 4');
        [0.25, 0.75].forEach(function (q) { S.poly(arcPts(Rs + sign * (q - 0.5) * hs), C.muted, 0.8, 'none', null, false, '2 3'); });
        // hai mặt cắt đầu đoạn kéo dài về tâm
        [-th / 2, th / 2].forEach(function (a) { var p = pt(rT, a), q = pt(rB, a); S.line(p[0], p[1], q[0], q[1], C.text, 2); if (Rs < 420) { var o = [cx, oy]; S.line(p[0], p[1], o[0], o[1], C.purple, 1, '4 4'); } });
        if (Rs < 420 && oy > -40 && oy < 420) { S.circle(cx, oy, 3, C.purple, 1.5, C.purple, 1); S.text(cx + 8, oy + (sign > 0 ? -2 : 4), 'O (tâm cong)', C.purple, 12, 'start'); var pm = pt(Rs, th / 2); S.text((cx + pm[0]) / 2 + 10, (oy + pm[1]) / 2, 'ρ', C.purple, 15, 'start', 700, true); }
      }
      S.text(cx, 360, sign > 0 ? 'Thớ trên co lại (nén), thớ dưới dãn ra (kéo)' : 'Thớ trên dãn ra (kéo), thớ dưới co lại (nén)', C.muted, 12.5);
      S.text(cx - Ls / 2 - 14, cy, 'TTH', C.blue, 12, 'end', 600);
      // biểu đồ biến dạng
      var x0 = 500, eT = -kappa * c / 1000, eB = kappa * c / 1000, em = Math.max(Math.abs(eT), 1e-12), kk = 80 / em;
      S.line(x0, cy - 100, x0, cy + 100, C.text, 1.3);
      S.poly([[x0, cy - 100], [x0 + eT * kk, cy - 100], [x0 + eB * kk, cy + 100], [x0, cy + 100]], C.purple, 1.8, C.purple, 0.15);
      S.line(x0 - 90, cy, x0 + 90, cy, C.blue, 1, '5 4');
      S.text(x0, cy - 122, 'ε(y) = −y/ρ', C.text, 13, 'middle', 600, true);
      S.text(x0 + eT * kk + (eT < 0 ? -4 : 4), cy - 110, g(eT, 3), eT < 0 ? C.blue : C.red, 12, eT < 0 ? 'end' : 'start', 600);
      S.text(x0 + eB * kk + (eB < 0 ? -4 : 4), cy + 112, g(eB, 3), eB < 0 ? C.blue : C.red, 12, eB < 0 ? 'end' : 'start', 600);
      if (mode === 'bien_dang') {
        out('k', g(kappa, 3) + ' 1/m'); out('et', g(eT, 3) + ' (' + f(eT * 1e6, 0) + ' µε)'); out('eb', g(eB, 3) + ' (' + f(eB * 1e6, 0) + ' µε)'); out('L', 'ε = 0, chiều dài không đổi');
      } else {
        var I2 = st.b * Math.pow(h, 3) / 12;
        out('I', g(I2, 4) + ' mm⁴'); out('EI', g(st.E * 1e3 * I2 / 1e9, 4) + ' kN·m²');
        out('k', g(kappa, 3) + ' 1/m'); out('r', Math.abs(kappa) > 1e-12 ? f(1 / kappa, 1) + ' m' : '∞');
        out('e', g(eT, 3) + ' / ' + g(eB, 3)); out('s', f(st.E * 1e3 * eT, 1) + ' / ' + f(st.E * 1e3 * eB, 1) + ' MPa');
      }
    }
    draw();
  });

  /* ============ tiet_dien ============ */
  var SHAPES = {
    rect: { name: 'Chữ nhật', dims: [['b', 'Bề rộng b', 50, 500, 200], ['h', 'Chiều cao h', 80, 900, 400]], make: function (d) { return [{ b: d.b, h: d.h, y0: 0, n: 'Chữ nhật' }]; } },
    I: { name: 'Chữ I đối xứng', dims: [['bf', 'Bề rộng cánh b_f', 60, 400, 200], ['tf', 'Dày cánh t_f', 4, 50, 15], ['tw', 'Dày bụng t_w', 4, 40, 10], ['hw', 'Cao bụng h_w', 80, 900, 370]],
      make: function (d) { return [{ b: d.bf, h: d.tf, y0: 0, n: 'Cánh dưới' }, { b: d.tw, h: d.hw, y0: d.tf, n: 'Bụng' }, { b: d.bf, h: d.tf, y0: d.tf + d.hw, n: 'Cánh trên' }]; } },
    Iu: { name: 'Chữ I không đối xứng', dims: [['bt', 'Cánh trên b₁', 60, 400, 250], ['tt', 'Dày cánh trên t₁', 5, 80, 50], ['bb', 'Cánh dưới b₂', 60, 400, 200], ['tb', 'Dày cánh dưới t₂', 5, 80, 50], ['tw', 'Dày bụng t_w', 5, 80, 50], ['hw', 'Cao bụng h_w', 80, 900, 525]],
      make: function (d) { return [{ b: d.bb, h: d.tb, y0: 0, n: 'Cánh dưới' }, { b: d.tw, h: d.hw, y0: d.tb, n: 'Bụng' }, { b: d.bt, h: d.tt, y0: d.tb + d.hw, n: 'Cánh trên' }]; } },
    T: { name: 'Chữ T', dims: [['bf', 'Bề rộng cánh b_f', 50, 400, 150], ['tf', 'Dày cánh t_f', 5, 100, 50], ['tw', 'Dày bụng t_w', 5, 100, 50], ['hw', 'Cao bụng h_w', 40, 600, 150]],
      make: function (d) { return [{ b: d.tw, h: d.hw, y0: 0, n: 'Bụng' }, { b: d.bf, h: d.tf, y0: d.hw, n: 'Cánh' }]; } },
    Tn: { name: 'Chữ T ngược (cánh ở dưới)', dims: [['bf', 'Bề rộng cánh b_f', 50, 400, 150], ['tf', 'Dày cánh t_f', 5, 100, 50], ['tw', 'Dày bụng t_w', 5, 100, 50], ['hw', 'Cao bụng h_w', 40, 600, 150]],
      make: function (d) { return [{ b: d.bf, h: d.tf, y0: 0, n: 'Cánh' }, { b: d.tw, h: d.hw, y0: d.tf, n: 'Bụng' }]; } },
    box: { name: 'Hộp rỗng', dims: [['B', 'Bề rộng B', 80, 500, 200], ['H', 'Chiều cao H', 80, 800, 300], ['t', 'Chiều dày t', 4, 60, 15]],
      make: function (d) { var t = Math.min(d.t, d.B / 2 - 1, d.H / 2 - 1); return [{ b: d.B, h: t, y0: 0, n: 'Bản dưới' }, { b: 2 * t, h: d.H - 2 * t, y0: t, n: 'Hai thành' }, { b: d.B, h: t, y0: d.H - t, n: 'Bản trên' }]; } },
    W356: { name: 'W356×45 (bài giảng)', dims: [], make: function () { return [{ b: 171, h: 9.8, y0: 0, n: 'Cánh dưới' }, { b: 6.9, h: 332.4, y0: 9.8, n: 'Bụng' }, { b: 171, h: 9.8, y0: 342.2, n: 'Cánh trên' }]; } }
  };
  DAM.SHAPES = SHAPES;
  var PARTC = ['var(--accent)', 'var(--warn)', 'var(--ex)', 'var(--thm)'];

  /* Vẽ tiết diện; trả {X, Y, k, right} */
  DAM.drawSection = function (S, sec, x0, y0, Hmax, Wmax, o) {
    o = o || {}; var k = Math.min(Hmax / sec.H, Wmax / sec.B), cx = x0 + Wmax / 2;
    function X(x) { return cx + x * k; } function Y(y) { return y0 + (Hmax - sec.H * k) / 2 + (sec.H - y) * k; }
    sec.rects.forEach(function (r, i) { S.rect(X(-r.b / 2), Y(r.y0 + r.h), r.b * k, r.h * k, C.text, 1.5, o.parts ? PARTC[i % 4] : C.muted, o.parts ? 0.25 : 0.22); });
    if (o.na !== false) { S.line(X(-sec.B / 2) - 16, Y(sec.yc), X(sec.B / 2) + 16, Y(sec.yc), C.blue, 1.6, '7 4'); S.text(X(-sec.B / 2) - 20, Y(sec.yc), 'TTH', C.blue, 12, 'end', 600); }
    return { X: X, Y: Y, k: k };
  };

  GeoWidget.register('tiet_dien', function (ui, el) {
    var mode = el.getAttribute('data-mode') || 'sigma';
    var list = (el.getAttribute('data-shapes') || 'rect,I,T,Tn,Iu,box').split(',');
    var st = { s: el.getAttribute('data-shape') || list[0], d: {}, M: +(el.getAttribute('data-m') || 100), yp: null, sk: 150, sn: 150 };
    if (list.length > 1) ui.select({ label: 'Dạng tiết diện', options: list.map(function (k) { return [k, SHAPES[k].name]; }), value: st.s, onChange: function (v) { st.s = v; build(); } });
    var box = holder(ui), extra = holder(ui), sec, pan = panel(ui);
    if (mode === 'sigma') {
      ui.slider({ label: 'Mômen uốn M', min: -2500, max: 2500, step: 1, value: st.M, decimals: 0, unit: 'kN·m', onInput: function (v) { st.M = v; draw(); } });
      if (el.getAttribute('data-allow')) {
        ui.slider({ label: '[σ] kéo', min: 10, max: 300, step: 1, value: st.sk, decimals: 0, unit: 'MPa', onInput: function (v) { st.sk = v; draw(); } });
        ui.slider({ label: '[σ] nén', min: 10, max: 300, step: 1, value: st.sn, decimals: 0, unit: 'MPa', onInput: function (v) { st.sn = v; draw(); } });
      }
    }
    var rows = { na: [['A', 'Diện tích A'], ['y', 'Trọng tâm ȳ (từ đáy)'], ['ct', 'c trên / c dưới']],
      I: [['y', 'Trọng tâm ȳ (từ đáy)'], ['I', 'I đối với TTH'], ['own', 'Σ I riêng / Σ A·d²']],
      sigma: [['I', 'I đối với TTH'], ['c', 'c trên / c dưới'], ['st', 'σ thớ trên'], ['sb', 'σ thớ dưới'], ['ok', 'Kiểm tra']],
      S: [['A', 'Diện tích A'], ['I', 'I đối với TTH'], ['S', 'S = I/c (nhỏ hơn)'], ['m', 'Khối lượng thép'], ['e', 'S so với chữ nhật cùng A, cùng cao']] }[mode];
    var out = ui.readout(rows);
    var S = new DAM.Svg(ui.stage, 640, 380, 'Tiết diện ngang và kết quả tính');
    function build() {
      var sh = SHAPES[st.s]; box.innerHTML = ''; st.d = {};
      sh.dims.forEach(function (q) {
        st.d[q[0]] = q[4];
        ui.slider({ label: q[1], min: q[2], max: q[3], step: 1, value: q[4], decimals: 0, unit: 'mm', onInput: function (v) { st.d[q[0]] = v; draw(); } });
        box.appendChild(ui.side.lastChild);
      });
      draw();
    }
    function draw() {
      var parts = SHAPES[st.s].make(st.d); sec = new DAM.Section(parts);
      if (st.s === 'W356') sec.I = 121e6;   // giá trị bảng (kể cả góc lượn)
      S.clear();
      var G = DAM.drawSection(S, sec, 40, 30, 300, mode === 'sigma' ? 230 : 300, { parts: mode === 'na' || mode === 'I' });
      var X = G.X, Y = G.Y;
      // kích thước tổng
      S.line(X(sec.B / 2) + 34, Y(0), X(sec.B / 2) + 34, Y(sec.H), C.muted, 1); S.text(X(sec.B / 2) + 40, Y(sec.H / 2), 'H = ' + f(sec.H, 1), C.text, 12, 'start');
      S.line(X(-sec.B / 2), Y(sec.H) - 14, X(sec.B / 2), Y(sec.H) - 14, C.muted, 1); S.text(X(0), Y(sec.H) - 24, 'B = ' + f(sec.B, 1), C.text, 12);
      var html = '';
      if (mode === 'na' || mode === 'I') {
        var rowsH = '', sA = 0, sAy = 0, sI = 0, sAd = 0;
        parts.forEach(function (p, i) {
          var A = p.b * p.h, yi = p.y0 + p.h / 2, Ii = p.b * Math.pow(p.h, 3) / 12, d = yi - sec.yc;
          sA += A; sAy += A * yi; sI += Ii; sAd += A * d * d;
          S.circle(X(0), Y(yi), 3.5, PARTC[i % 4], 1.5, PARTC[i % 4], 1);
          if (mode === 'na') { S.line(X(sec.B / 2) + 12 + 7 * i, Y(0), X(sec.B / 2) + 12 + 7 * i, Y(yi), PARTC[i % 4], 1.6); }
          else { S.arrow(X(-sec.B / 2) - 46 - 10 * i, Y(sec.yc), X(-sec.B / 2) - 46 - 10 * i, Y(yi), PARTC[i % 4], 1.6, 6); }
          rowsH += mode === 'na' ? '<tr><td style="color:' + PARTC[i % 4] + '">' + p.n + '</td><td>' + f(A, 1) + '</td><td>' + f(yi, 2) + '</td><td>' + f(A * yi, 0) + '</td></tr>'
            : '<tr><td style="color:' + PARTC[i % 4] + '">' + p.n + '</td><td>' + f(p.b, 1) + '×' + f(p.h, 1) + '</td><td>' + g(Ii, 4) + '</td><td>' + f(d, 2) + '</td><td>' + g(A * d * d, 4) + '</td></tr>';
        });
        html = mode === 'na'
          ? '<table><tr><th>Phần</th><th>Aᵢ (mm²)</th><th>ȳᵢ (mm)</th><th>Aᵢȳᵢ (mm³)</th></tr>' + rowsH + '<tr><th>Tổng</th><th>' + f(sA, 1) + '</th><th></th><th>' + f(sAy, 0) + '</th></tr></table><p>ȳ = ΣAᵢȳᵢ / ΣAᵢ = ' + f(sAy, 0) + ' / ' + f(sA, 1) + ' = <b>' + f(sec.yc, 2) + ' mm</b> (đo từ đáy).</p>'
          : '<table><tr><th>Phần</th><th>b×h (mm)</th><th>bh³/12 (mm⁴)</th><th>dᵢ (mm)</th><th>Aᵢdᵢ² (mm⁴)</th></tr>' + rowsH + '<tr><th>Tổng</th><th></th><th>' + g(sI, 4) + '</th><th></th><th>' + g(sAd, 4) + '</th></tr></table><p>I = Σ(Iᵢ + Aᵢdᵢ²) = ' + g(sI, 4) + ' + ' + g(sAd, 4) + ' = <b>' + g(sI + sAd, 4) + ' mm⁴</b>.</p>';
        S.text(X(0), 368, mode === 'na' ? 'Chấm màu: trọng tâm từng phần · đường đứng: ȳᵢ đo từ đáy' : 'Mũi tên: khoảng cách dᵢ từ trọng tâm phần đến TTH', C.muted, 12);
        out(mode === 'na' ? 'A' : 'y', mode === 'na' ? f(sec.A, 1) + ' mm²' : f(sec.yc, 2) + ' mm');
        if (mode === 'na') { out('y', f(sec.yc, 2) + ' mm'); out('ct', f(sec.ctop, 2) + ' / ' + f(sec.cbot, 2) + ' mm'); }
        else { out('I', g(sec.I, 4) + ' mm⁴'); out('own', g(sI, 3) + ' / ' + g(sAd, 3)); }
      } else if (mode === 'sigma') {
        var M = st.M * 1e6, sT = -M * sec.ctop / sec.I, sB = M * sec.cbot / sec.I, x0 = 470, m = Math.max(Math.abs(sT), Math.abs(sB), 1e-9), kk = 110 / m;
        S.line(x0, Y(0), x0, Y(sec.H), C.text, 1.3);
        S.poly([[x0, Y(sec.H)], [x0 + sT * kk, Y(sec.H)], [x0 + sB * kk, Y(0)], [x0, Y(0)]], C.purple, 1.8, C.purple, 0.15);
        S.line(x0 - 120, Y(sec.yc), x0 + 120, Y(sec.yc), C.blue, 1, '5 4');
        S.text(x0, 16, 'σ = −My/I', C.text, 13, 'middle', 600, true);
        S.text(x0 + sT * kk + (sT < 0 ? -5 : 5), Y(sec.H) - 10, f(sT, 1) + ' MPa', sT < 0 ? C.blue : C.red, 12.5, sT < 0 ? 'end' : 'start', 700);
        S.text(x0 + sB * kk + (sB < 0 ? -5 : 5), Y(0) + 12, f(sB, 1) + ' MPa', sB < 0 ? C.blue : C.red, 12.5, sB < 0 ? 'end' : 'start', 700);
        S.text(x0, 368, 'Đỏ: kéo (+) · Xanh: nén (−)', C.muted, 12);
        out('I', g(sec.I, 4) + ' mm⁴'); out('c', f(sec.ctop, 1) + ' / ' + f(sec.cbot, 1) + ' mm');
        out('st', f(sT, 2) + ' MPa' + (sT < 0 ? ' (nén)' : sT > 0 ? ' (kéo)' : ''));
        out('sb', f(sB, 2) + ' MPa' + (sB < 0 ? ' (nén)' : sB > 0 ? ' (kéo)' : ''));
        if (el.getAttribute('data-allow')) {
          var tk = Math.max(sT, sB, 0), tn = -Math.min(sT, sB, 0), ok1 = tk <= st.sk, ok2 = tn <= st.sn;
          out('ok', 'kéo ' + f(tk, 1) + (ok1 ? ' ≤ ' : ' > ') + f(st.sk, 0) + (ok1 ? ' ✔' : ' ✘') + ' · nén ' + f(tn, 1) + (ok2 ? ' ≤ ' : ' > ') + f(st.sn, 0) + (ok2 ? ' ✔' : ' ✘'));
          var Mk = st.sk * sec.I / (M >= 0 ? sec.cbot : sec.ctop) / 1e6, Mn = st.sn * sec.I / (M >= 0 ? sec.ctop : sec.cbot) / 1e6;
          html = '<p>Mômen cho phép theo điều kiện kéo: ' + f(Mk, 1) + ' kN·m; theo điều kiện nén: ' + f(Mn, 1) + ' kN·m → [M] = <b>' + f(Math.min(Mk, Mn), 1) + ' kN·m</b> (cùng chiều M đang xét).</p>';
        } else out('ok', 'σmax = M·c/I = ' + f(Math.max(Math.abs(sT), Math.abs(sB)), 2) + ' MPa');
      } else {
        var A = sec.A, Sx = sec.I / sec.c, Sr = A * sec.H / 6;
        S.text(X(0), 368, 'Diện tích càng xa TTH, S càng lớn với cùng lượng vật liệu', C.muted, 12);
        var bx = 410, bw = 150;
        [['S tiết diện này', Sx, C.orange], ['S chữ nhật cùng A, cùng H', Sr, C.muted]].forEach(function (q, i) {
          var mm = Math.max(Sx, Sr); S.rect(bx, 80 + i * 70, bw * q[1] / mm, 30, q[2], 1.2, q[2], 0.35); S.text(bx, 70 + i * 70, q[0], C.text, 12.5, 'start', 600); S.text(bx, 124 + i * 70, g(q[1], 3) + ' mm³', C.text, 12, 'start');
        });
        out('A', f(A, 0) + ' mm²'); out('I', g(sec.I, 4) + ' mm⁴'); out('S', g(Sx, 4) + ' mm³'); out('m', f(A * 7850 / 1e6, 1) + ' kg/m (thép)'); out('e', 'gấp ' + f(Sx / Sr, 2) + ' lần');
      }
      pan.innerHTML = html; pan.style.display = html ? '' : 'none';
    }
    build();
  });
})();

/* w3_dan_deo_tiep.js — dan_deo (uốn đàn dẻo), lop_dam (dầm ghép lớp), ung_suat_tiep (τ = VQ/Ib). */
(function () {
  'use strict';
  var f = DAM.f, g = DAM.g, C = DAM.C;
  function panel(ui) { var d = document.createElement('div'); d.className = 'co-panel'; d.style.cssText = 'padding:8px 14px;overflow-x:auto;border-top:1px solid var(--border);font-size:14.5px'; ui.el.appendChild(d); return d; }

  /* ============ dan_deo ============ */
  var EP = {
    rect: { name: 'Chữ nhật 100 × 200 mm (thép, σ_Y = 250 MPa)', sY: 250, E: 200000, make: function () { return DAM.shapes.rect(100, 200); } },
    I: { name: 'Chữ I đồng thau (bài giảng: σ_Y = 410 MPa)', sY: 410, E: 205000, make: function () { return DAM.shapes.I(200, 12.5, 12.5, 300); } },
    T: { name: 'Chữ T thép (bài giảng: σ_Y = 250 MPa)', sY: 250, E: 200000, make: function () { return DAM.shapes.T(150, 50, 50, 150); } },
    Tn: { name: 'Chữ T ngược 150×50 + 50×150', sY: 250, E: 200000, make: function () { return DAM.shapes.Tinv(150, 50, 50, 150); } },
    box: { name: 'Hộp 200 × 300, dày 15 mm', sY: 250, E: 200000, make: function () { return DAM.shapes.box(200, 300, 15); } }
  };
  GeoWidget.register('dan_deo', function (ui, el) {
    var list = (el.getAttribute('data-shapes') || 'rect,I,T').split(',');
    var st = { s: list[0], phi: +(el.getAttribute('data-phi') || 1.6) };
    if (list.length > 1) ui.select({ label: 'Tiết diện', options: list.map(function (k) { return [k, EP[k].name]; }), value: st.s, onChange: function (v) { st.s = v; setup(); } });
    var sl = ui.slider({ label: 'Độ cong κ/κ_Y', min: 0, max: 15, step: 0.05, value: st.phi, decimals: 2, unit: '', onInput: function (v) { st.phi = v; draw(); } });
    var out = ui.readout([['My', 'Mômen chảy M_Y = σ_Y·I/c'], ['Mp', 'Mômen dẻo M_p'], ['k', 'Hệ số hình dạng M_p/M_Y'], ['yn', 'TTH hiện tại (từ đáy)'], ['y0', 'TTH đàn hồi → dẻo'], ['ez', 'Lõi đàn hồi'], ['M', 'Mômen hiện tại M'], ['r', 'M / M_Y']]);
    var S = new DAM.Svg(ui.stage, 640, 430, 'Tiết diện, biểu đồ biến dạng và ứng suất khi uốn đàn dẻo');
    var sec, P, My, Mp, yp, curve;
    function setup() {
      P = EP[st.s]; sec = P.make(); My = P.sY * sec.I / sec.c; var pl = sec.plastic(P.sY); Mp = pl.Mp; yp = pl.yp;
      curve = []; for (var i = 0; i <= 60; i++) { var ph = 15 * i / 60, kap = ph * (P.sY / P.E) / sec.c; curve.push([ph, ph === 0 ? 0 : sec.elastoplastic(P.sY, P.E, kap).M / My]); }
      draw();
    }
    function draw() {
      S.clear();
      var eY = P.sY / P.E, kap = st.phi * eY / sec.c, r = st.phi > 0 ? sec.elastoplastic(P.sY, P.E, kap) : { yn: sec.yc, M: 0, sig: function () { return 0; } };
      var G = DAM.drawSection(S, sec, 10, 26, 240, 170, { na: false }), X = G.X, Y = G.Y;
      var yE = st.phi > 0 ? eY / kap : Infinity, lo = r.yn - yE, hi = r.yn + yE;
      // tô vùng chảy dẻo trên tiết diện
      sec.rects.forEach(function (q) {
        var a = q.y0, b = q.y0 + q.h;
        [[a, Math.min(b, lo)], [Math.max(a, hi), b]].forEach(function (z) { if (z[1] > z[0]) S.rect(X(-q.b / 2), Y(z[1]), q.b * G.k, (z[1] - z[0]) * G.k, 'none', 0, C.orange, 0.55); });
      });
      S.line(X(-sec.B / 2) - 10, Y(r.yn), X(sec.B / 2) + 10, Y(r.yn), C.blue, 1.8, '7 4');
      S.line(X(-sec.B / 2) - 10, Y(sec.yc), X(sec.B / 2) + 10, Y(sec.yc), C.muted, 1, '2 3');
      S.text(X(sec.B / 2) + 14, Y(r.yn), 'TTH', C.blue, 11.5, 'start', 600);
      S.text(95, 284, 'Cam: vùng đã chảy dẻo', C.muted, 11.5);
      // biểu đồ biến dạng
      var x1 = 300, x2 = 500, Ytop = Y(sec.H), Ybot = Y(0);
      var eT = -kap * (sec.H - r.yn), eB = kap * r.yn, em = Math.max(Math.abs(eT), Math.abs(eB), eY * 1.05), ke = 70 / em;
      S.line(x1, Ytop, x1, Ybot, C.text, 1.2);
      S.poly([[x1, Ytop], [x1 + eT * ke, Ytop], [x1 + eB * ke, Ybot], [x1, Ybot]], C.purple, 1.6, C.purple, 0.14);
      [-eY, eY].forEach(function (e) { S.line(x1 + e * ke, Ytop - 6, x1 + e * ke, Ybot + 6, C.muted, 1, '3 3'); });
      S.text(x1 + eY * ke, Ybot + 16, '+ε_Y', C.muted, 11); S.text(x1 - eY * ke, Ybot + 16, '−ε_Y', C.muted, 11);
      S.text(x1, 14, 'Biến dạng ε', C.text, 12.5, 'middle', 600);
      S.text(x1 + eT * ke - 4, Ytop - 9, g(eT, 3), C.blue, 11.5, 'end'); S.text(x1 + eB * ke + 4, Ybot + 4, g(eB, 3), C.red, 11.5, 'start');
      // biểu đồ ứng suất
      var ks = 80 / P.sY, pts = [[x2, Ytop]];
      for (var i = 0; i <= 120; i++) { var y = sec.H - sec.H * i / 120; pts.push([x2 + r.sig(y) * ks, Y(y)]); }
      pts.push([x2, Ybot]);
      S.line(x2, Ytop, x2, Ybot, C.text, 1.2);
      S.poly(pts, C.orange, 1.8, C.orange, 0.16);
      [-1, 1].forEach(function (s) { S.line(x2 + s * P.sY * ks, Ytop - 6, x2 + s * P.sY * ks, Ybot + 6, C.muted, 1, '3 3'); });
      S.text(x2 + P.sY * ks, Ybot + 16, '+σ_Y', C.muted, 11); S.text(x2 - P.sY * ks, Ybot + 16, '−σ_Y', C.muted, 11);
      S.text(x2, 14, 'Ứng suất σ', C.text, 12.5, 'middle', 600);
      [x1, x2].forEach(function (x) { S.line(x - 95, Y(r.yn), x + 95, Y(r.yn), C.blue, 1, '5 4'); });
      // đường cong M–κ
      var gx = 60, gy = 410, gw = 540, gh = 100, ym = Math.max(1.05 * Mp / My, 1.2);
      var PX = function (ph) { return gx + gw * ph / 15; }, PY = function (m) { return gy - gh * m / ym; };
      S.line(gx, gy, gx + gw, gy, C.text, 1.2); S.line(gx, gy, gx, gy - gh - 4, C.text, 1.2);
      S.line(gx, PY(Mp / My), gx + gw, PY(Mp / My), C.red, 1.2, '6 4'); S.text(gx + gw, PY(Mp / My) - 8, 'M_p/M_Y = ' + f(Mp / My, 3), C.red, 11.5, 'end', 600);
      S.line(gx, PY(1), gx + gw, PY(1), C.muted, 1, '3 3'); S.text(gx + 4, PY(1) - 7, 'M_Y', C.muted, 11, 'start');
      S.poly(curve.map(function (p) { return [PX(p[0]), PY(p[1])]; }), C.blue, 2.2, 'none', null, false);
      S.circle(PX(st.phi), PY(r.M / My), 5, C.purple, 2, C.purple, 1);
      S.text(gx + gw / 2, gy + 14, 'κ/κ_Y', C.text, 12); S.text(gx - 6, gy - gh, 'M/M_Y', C.text, 12, 'end');
      out('My', f(My / 1e6, 1) + ' kN·m'); out('Mp', f(Mp / 1e6, 1) + ' kN·m'); out('k', f(Mp / My, 3));
      out('yn', f(r.yn, 1) + ' mm'); out('y0', f(sec.yc, 1) + ' → ' + f(yp, 1) + ' mm');
      out('ez', !isFinite(yE) || yE >= sec.H ? 'cả tiết diện còn đàn hồi' : f(Math.max(0, lo), 1) + ' → ' + f(Math.min(sec.H, hi), 1) + ' mm');
      out('M', f(r.M / 1e6, 1) + ' kN·m'); out('r', f(r.M / My, 3));
    }
    setup();
  });

  /* ============ lop_dam: dầm ghép ba tấm ============ */
  GeoWidget.register('lop_dam', function (ui, el) {
    var st = { P: 6, glued: false };
    ui.slider({ label: 'Lực ở giữa nhịp P', min: 0, max: 12, step: 0.1, value: st.P, decimals: 1, unit: 'kN', onInput: function (v) { st.P = v; draw(); } });
    ui.checkbox(' Dán keo các lớp với nhau', st.glued, function (v) { st.glued = v; draw(); });
    var out = ui.readout([['s1', 'σ max khi các tấm rời'], ['s2', 'σ max khi dán keo'], ['t', 'τ ở mặt dán (gần gối)'], ['n', 'Nhận xét']]);
    var S = new DAM.Svg(ui.stage, 640, 340, 'Dầm ghép ba tấm gỗ: rời và dán keo');
    var b = 100, t = 50, L = 2000;
    function draw() {
      S.clear();
      var x0 = 70, Wd = 500, ts = 26, y0 = 120, amp = 8 * st.P / (st.glued ? 9 : 1);   // phóng đại; dán keo: I lớn gấp 9 nên võng nhỏ 9 lần
      function w(x) { var u = x / L; return u <= 0.5 ? (3 * u - 4 * u * u * u) : (3 * (1 - u) - 4 * Math.pow(1 - u, 3)); }    // dạng võng dầm đơn giản, lực giữa (chuẩn hóa = 1 ở giữa)
      function th(x) { var u = x / L, d = u <= 0.5 ? (3 - 12 * u * u) : -(3 - 12 * Math.pow(1 - u, 2)); return d; }      // dw/du
      var k = Wd / L;
      function P2(x, yLocal, yAxis) {   // điểm trên tấm: yLocal so với đáy cả dầm (px), quay quanh trục yAxis
        var dy = yLocal - yAxis, rot = th(x) * amp / Wd;    // góc nghiêng mặt cắt (rad, theo px)
        return [x0 + x * k + dy * rot, y0 + 3 * ts - yLocal + amp * w(x)];
      }
      for (var i = 0; i < 3; i++) {
        var yb = i * ts, yt = (i + 1) * ts, ax = st.glued ? 1.5 * ts : (i + 0.5) * ts, P = [];
        for (var j = 0; j <= 40; j++) P.push(P2(L * j / 40, yt, ax));
        for (j = 40; j >= 0; j--) P.push(P2(L * j / 40, yb, ax));
        S.poly(P, C.text, 1.4, ['var(--warn)', 'var(--ex)', 'var(--accent)'][i], 0.25);
      }
      // gối và lực
      S.poly([[x0, y0 + 3 * ts + 2], [x0 - 10, y0 + 3 * ts + 18], [x0 + 10, y0 + 3 * ts + 18]], C.text, 1.4, C.bg, 1);
      S.poly([[x0 + Wd, y0 + 3 * ts + 2], [x0 + Wd - 10, y0 + 3 * ts + 18], [x0 + Wd + 10, y0 + 3 * ts + 18]], C.text, 1.4, C.bg, 1);
      S.arrow(x0 + Wd / 2, y0 - 70 + amp, x0 + Wd / 2, y0 - 4 + amp, C.red, 2.4, 9); S.text(x0 + Wd / 2 + 8, y0 - 66 + amp, 'P = ' + f(st.P, 1) + ' kN', C.red, 12.5, 'start', 600);
      S.text(320, 300, st.glued ? 'Dán keo: cả khối uốn chung một trục trung hòa, mặt cắt vẫn phẳng, đầu dầm thẳng hàng.'
        : 'Các tấm rời: mỗi tấm uốn quanh trục riêng, các lớp TRƯỢT lên nhau (nhìn hai đầu dầm).', C.muted, 12.5);
      S.text(320, 320, 'Hình võng được phóng đại rất nhiều', C.muted, 11.5);
      var M = st.P * 1e3 * L / 4, V = st.P * 1e3 / 2;
      var s1 = (M / 3) / (b * t * t / 6), s2 = M / (b * Math.pow(3 * t, 2) / 6), I = b * Math.pow(3 * t, 3) / 12, Q = b * t * t, tau = V * Q / (I * b);
      out('s1', f(s1, 2) + ' MPa'); out('s2', f(s2, 2) + ' MPa'); out('t', f(tau, 3) + ' MPa (keo phải chịu được)');
      out('n', 'dán keo giảm σ ' + f(s1 / s2, 1) + ' lần; độ võng giảm 9 lần');
    }
    draw();
  });

  /* ============ ung_suat_tiep ============ */
  var TS = {
    rect: { name: 'Chữ nhật 250 × 625 mm', make: function () { return DAM.shapes.rect(250, 625); } },
    T: { name: 'Chữ T: cánh 150×50, bụng 50×150', make: function () { return DAM.shapes.T(150, 50, 50, 150); } },
    I: { name: 'Chữ I: cánh 200×15, bụng 10×370', make: function () { return DAM.shapes.I(200, 15, 10, 370); } },
    W356: { name: 'W356×45 (bài giảng)', make: function () { var s = DAM.shapes.I(171, 9.8, 6.9, 332.4); s.I = 121e6; return s; } }
  };
  GeoWidget.register('ung_suat_tiep', function (ui, el) {
    var list = (el.getAttribute('data-shapes') || 'rect,T,I,W356').split(',');
    var st = { s: list[0], V: +(el.getAttribute('data-v') || 100), y: null };
    if (list.length > 1) ui.select({ label: 'Tiết diện', options: list.map(function (k) { return [k, TS[k].name]; }), value: st.s, onChange: function (v) { st.s = v; setup(); } });
    ui.slider({ label: 'Lực cắt V', min: 0, max: 400, step: 1, value: st.V, decimals: 0, unit: 'kN', onInput: function (v) { st.V = v; draw(); } });
    var ys = ui.slider({ label: 'Vị trí đường cắt y (từ đáy)', min: 0, max: 625, step: 0.5, value: 300, decimals: 1, unit: 'mm', onInput: function (v) { st.y = v; draw(); } });
    var out = ui.readout([['A', 'A′ (phía trên)'], ['yb', 'ȳ′ (tới TTH)'], ['Q', 'Q = A′ȳ′'], ['b', 'b tại đường cắt'], ['t', 'τ = VQ/(Ib)'], ['tm', 'τmax (tại TTH)'], ['av', 'V/A'], ['ra', 'τmax : (V/A)']]);
    var S = new DAM.Svg(ui.stage, 640, 360, 'Tiết diện, phần diện tích phía trên đường cắt và phân bố ứng suất tiếp');
    var sec;
    function setup() { sec = TS[st.s].make(); ys.input.max = sec.H; st.y = sec.yc; ys.set(st.y); draw(); }
    function draw() {
      S.clear(); var V = st.V * 1e3, y = Math.max(0, Math.min(sec.H, st.y));
      var G = DAM.drawSection(S, sec, 20, 30, 300, 250, {}), X = G.X, Y = G.Y;
      sec.rects.forEach(function (q) { var lo = Math.max(q.y0, y), hi = q.y0 + q.h; if (hi > lo) S.rect(X(-q.b / 2), Y(hi), q.b * G.k, (hi - lo) * G.k, 'none', 0, C.orange, 0.5); });
      S.line(X(-sec.B / 2) - 12, Y(y), X(sec.B / 2) + 12, Y(y), C.orange, 2, '6 3');
      var A1 = sec.areaAbove(y), Q = sec.Q(y), yb = A1 > 0 ? Q / A1 : 0, b = sec.width(Math.min(y, sec.H - 1e-6));
      if (A1 > 0) { S.circle(X(0), Y(sec.yc + yb), 4, C.red, 1.5, C.red, 1); S.arrow(X(sec.B / 2) + 26, Y(sec.yc), X(sec.B / 2) + 26, Y(sec.yc + yb), C.red, 1.6, 6); S.text(X(sec.B / 2) + 32, Y(sec.yc + yb / 2), 'ȳ′', C.red, 13, 'start', 700, true); }
      // phân bố τ
      var x0 = 430, pts = [], tmax = 0, ty;
      for (var i = 0; i <= 400; i++) {
        ty = sec.H * i / 400;
        [-1, 1].forEach(function (sd) { var yy = Math.max(1e-6, Math.min(sec.H - 1e-6, ty + sd * 1e-6 * sec.H)), w = sec.width(yy); if (w > 0) { var tt = V * sec.Q(yy) / (sec.I * w); pts.push([yy, tt]); tmax = Math.max(tmax, tt); } });
      }
      pts.sort(function (a, b) { return a[0] - b[0]; });
      var kt = 150 / (tmax || 1), P = [[x0, Y(0)]].concat(pts.map(function (p) { return [x0 + p[1] * kt, Y(p[0])]; })).concat([[x0, Y(sec.H)]]);
      S.line(x0, Y(0), x0, Y(sec.H), C.text, 1.3);
      S.poly(P, C.purple, 1.8, C.purple, 0.15);
      var tc = b > 0 ? V * Q / (sec.I * b) : 0;
      S.line(x0, Y(y), x0 + tc * kt, Y(y), C.orange, 2.4); S.circle(x0 + tc * kt, Y(y), 4, C.orange, 2, C.orange, 1);
      S.text(x0 + tc * kt + 6, Y(y) - 9, f(tc, 2) + ' MPa', C.orange, 12, 'start', 700);
      S.line(x0 - 20, Y(sec.yc), x0 + 170, Y(sec.yc), C.blue, 1, '5 4');
      S.text(x0 + 60, 16, 'τ(y) = VQ/(Ib)', C.text, 13, 'middle', 600, true);
      var tm = V * sec.Q(sec.yc) / (sec.I * sec.width(sec.yc));
      out('A', f(A1, 1) + ' mm²'); out('yb', f(yb, 2) + ' mm'); out('Q', g(Q, 4) + ' mm³'); out('b', f(b, 1) + ' mm');
      out('t', f(tc, 3) + ' MPa'); out('tm', f(tm, 3) + ' MPa'); out('av', f(V / sec.A, 3) + ' MPa'); out('ra', f(tm / (V / sec.A), 2));
    }
    setup();
  });
})();

/* w4_thiet_ke.js — mohr_ben (thuyết bền), diem_kiem_tra (ứng suất tại một điểm của dầm), chon_tiet_dien (thiết kế). */
(function () {
  'use strict';
  var f = DAM.f, g = DAM.g, C = DAM.C;

  /* phân tố ứng suất: σ theo phương x (ngang), τ trên các mặt */
  function element(S, cx, cy, a, s, t, smax, tmax) {
    S.rect(cx - a / 2, cy - a / 2, a, a, C.text, 1.6, C.muted, 0.18);
    var ks = 46 / (smax || 1), kt = 34 / (tmax || 1);
    if (Math.abs(s) > 1e-6) {
      var L = Math.max(14, Math.abs(s) * ks), d = s > 0 ? 1 : -1;
      [1, -1].forEach(function (side) {
        var x = cx + side * a / 2;
        if (d > 0) S.arrow(x, cy, x + side * L, cy, C.red, 2.2, 8); else S.arrow(x + side * L, cy, x + side * 2, cy, C.blue, 2.2, 8);
      });
      S.text(cx + a / 2 + L + 6, cy - 12, 'σ = ' + f(s, 1), s > 0 ? C.red : C.blue, 12, 'start', 600);
    }
    if (Math.abs(t) > 1e-6) {
      var T = 18 + 0.62 * a * Math.min(1, Math.abs(t) / (tmax || 1)), q = t > 0 ? 1 : -1, o = 9;
      // τ dương: mặt phải hướng lên (theo y lên), mặt trái hướng xuống, mặt trên hướng phải, mặt dưới hướng trái
      S.arrow(cx + a / 2 + o, cy + q * T / 2, cx + a / 2 + o, cy - q * T / 2, C.orange, 2, 7);
      S.arrow(cx - a / 2 - o, cy - q * T / 2, cx - a / 2 - o, cy + q * T / 2, C.orange, 2, 7);
      S.arrow(cx - q * T / 2, cy - a / 2 - o, cx + q * T / 2, cy - a / 2 - o, C.orange, 2, 7);
      S.arrow(cx + q * T / 2, cy + a / 2 + o, cx - q * T / 2, cy + a / 2 + o, C.orange, 2, 7);
      S.text(cx, cy + a / 2 + 26, 'τ = ' + f(t, 1), C.orange, 12, 'middle', 600);
    }
  }
  function mohr(S, x0, y0, W, H, s, t, allowT) {
    var c = s / 2, R = Math.hypot(s / 2, t), s1 = c + R, s2 = c - R;
    var lo = Math.min(0, s2) - 0.2 * R - 1e-9, hi = Math.max(0, s1) + 0.2 * R + 1e-9, k = Math.min(W / (hi - lo), (H - 30) / (2.4 * R + 1e-9));
    var X = function (v) { return x0 + (v - lo) * k; }, Yc = y0 + H / 2, Y = function (v) { return Yc + v * k; };
    S.line(X(lo), Yc, X(hi), Yc, C.text, 1.2); S.line(X(0), Yc - 1.2 * R * k - 6, X(0), Yc + 1.2 * R * k + 6, C.text, 1.2);
    S.text(X(hi), Yc - 9, 'σ', C.text, 13, 'end', 600, true); S.text(X(0) + 6, Yc - 1.2 * R * k - 2, 'τ', C.text, 13, 'start', 600, true);
    if (allowT) { S.line(X(c) - 1.3 * R * k, Yc - allowT * k, X(c) + 1.3 * R * k, Yc - allowT * k, C.green, 1.4, '6 4'); S.text(X(c) + 1.3 * R * k, Yc - allowT * k - 8, '[τ]', C.green, 11.5, 'end', 600); }
    S.circle(X(c), Yc, R * k, C.purple, 2, C.purple, 0.08);
    S.line(X(s), Y(t), X(0), Y(-t), C.blue, 1.4); S.circle(X(s), Y(t), 3.5, C.blue, 1.4, C.blue, 1); S.circle(X(0), Y(-t), 3.5, C.blue, 1.4, C.blue, 1);
    S.line(X(c), Yc, X(c), Yc - R * k, C.orange, 1.6, '5 3');
    S.circle(X(s1), Yc, 3.5, C.red, 1.5, C.red, 1); S.circle(X(s2), Yc, 3.5, C.red, 1.5, C.red, 1);
    S.text(X(s1) + 4, Yc + 13, 'σ₁', C.red, 12, 'start', 700); S.text(X(s2) - 4, Yc + 13, 'σ₂', C.red, 12, 'end', 700);
    S.text(X(c) + 5, Yc - R * k - 8, 'τmax = ' + f(R, 1), C.orange, 12, 'start', 700);
    return { s1: s1, s2: s2, R: R };
  }

  /* ============ mohr_ben ============ */
  GeoWidget.register('mohr_ben', function (ui, el) {
    var st = { s: 120, t: 60, sY: 250, n: 1.2 };
    ui.slider({ label: 'σ (ứng suất pháp do uốn)', min: -300, max: 300, step: 1, value: st.s, decimals: 0, unit: 'MPa', onInput: function (v) { st.s = v; draw(); } });
    ui.slider({ label: 'τ (ứng suất tiếp do lực cắt)', min: -200, max: 200, step: 1, value: st.t, decimals: 0, unit: 'MPa', onInput: function (v) { st.t = v; draw(); } });
    ui.slider({ label: 'Giới hạn chảy σ_Y', min: 100, max: 500, step: 5, value: st.sY, decimals: 0, unit: 'MPa', onInput: function (v) { st.sY = v; draw(); } });
    ui.slider({ label: 'Hệ số an toàn n', min: 1, max: 3, step: 0.05, value: st.n, decimals: 2, unit: '', onInput: function (v) { st.n = v; draw(); } });
    var out = ui.readout([['p', 'σ₁ ; σ₂ (MPa)'], ['R', 'τmax = R (MPa)'], ['a', '[σ] ; [τ] (MPa)'], ['N', 'TB ứng suất pháp'], ['T', 'TB Tresca']]);
    var S = new DAM.Svg(ui.stage, 640, 360, 'Phân tố ứng suất và vòng tròn Mohr');
    function draw() {
      S.clear();
      element(S, 130, 170, 90, st.s, st.t, 300, 200);
      S.text(130, 40, 'Phân tố tại điểm khảo sát', C.text, 12.5, 'middle', 600);
      var sa = st.sY / st.n, ta = sa / 2;
      var m = mohr(S, 280, 20, 340, 320, st.s, st.t, ta);
      var tabs = Math.max(m.R, Math.abs(m.s1) / 2, Math.abs(m.s2) / 2), smax = Math.max(Math.abs(m.s1), Math.abs(m.s2));
      out('p', f(m.s1, 1) + ' ; ' + f(m.s2, 1)); out('R', f(m.R, 1));
      out('a', f(sa, 1) + ' ; ' + f(ta, 1));
      out('N', f(smax, 1) + (smax <= sa ? ' ≤ ' : ' > ') + f(sa, 1) + (smax <= sa ? ' ✔' : ' ✘'));
      out('T', f(tabs, 1) + (tabs <= ta ? ' ≤ ' : ' > ') + f(ta, 1) + (tabs <= ta ? ' ✔' : ' ✘'));
    }
    draw();
  });

  /* ============ diem_kiem_tra ============ */
  GeoWidget.register('diem_kiem_tra', function (ui, el) {
    var spec = DAM.PRESETS[el.getAttribute('data-preset') || 'thiet_ke'];
    var beam = new DAM.Beam(spec), sec = DAM.shapes.I(171, 9.8, 6.9, 332.4); sec.I = 121e6;
    var st = { x: +(el.getAttribute('data-x') || 0.6), p: el.getAttribute('data-point') || 'B', y: 0, sY: 250, n: 1.2 };
    var yf = 342.2, pts = { A: sec.H, B: yf, C: sec.yc };
    ui.slider({ label: 'Mặt cắt x', min: 0, max: spec.L, step: 0.01, value: st.x, decimals: 2, unit: 'm', onInput: function (v) { st.x = v; draw(); } });
    ui.select({ label: 'Điểm trên mặt cắt', options: [['A', 'A — thớ trên cùng'], ['B', 'B — tiếp giáp cánh và bụng'], ['C', 'C — trục trung hòa'], ['U', 'Tùy chọn (thanh trượt)']], value: st.p, onChange: function (v) { st.p = v; draw(); } });
    var ys = ui.slider({ label: 'y tùy chọn (từ TTH)', min: -176, max: 176, step: 0.5, value: 100, decimals: 1, unit: 'mm', onInput: function (v) { st.y = v; st.p = 'U'; draw(); } });
    ui.slider({ label: 'Hệ số an toàn n', min: 1, max: 2.5, step: 0.05, value: st.n, decimals: 2, unit: '', onInput: function (v) { st.n = v; draw(); } });
    var out = ui.readout([['VM', 'V (kN) ; M (kN·m)'], ['s', 'σ = −My/I'], ['t', 'τ = VQ/(Ib)'], ['m', 'σ₁ ; σ₂ (MPa)'], ['R', 'τmax (MPa)'], ['ok', 'So với [τ]']]);
    var S = new DAM.Svg(ui.stage, 640, 470, 'Biểu đồ nội lực, tiết diện W356×45, phân tố ứng suất và vòng Mohr');
    function draw() {
      S.clear();
      var m = 72, Wd = 310, X = function (x) { return m + Wd * x / spec.L; };
      S.text(m, 10, 'Dầm thiết kế · W356×45 · σ_Y = 250 MPa', C.muted, 12, 'start');
      var gV = DAM.drawDiagram(S, beam, X, 22, 95, 'V', { values: false }), gM = DAM.drawDiagram(S, beam, X, 120, 95, 'M', { values: false });
      var r = beam.VM(st.x, st.x > 0 ? -1 : 1);
      S.line(X(st.x), 22, X(st.x), 215, C.purple, 1.6, '5 4');
      S.circle(X(st.x), gV.Y(r.V), 4, C.purple, 2, C.purple, 1); S.circle(X(st.x), gM.Y(r.M), 4, C.purple, 2, C.purple, 1);
      S.text(X(st.x) + 6, gV.Y(r.V) - 8, f(r.V, 1), C.blue, 11.5, 'start', 600); S.text(X(st.x) + 6, gM.Y(r.M) - 8, f(r.M, 1), C.orange, 11.5, 'start', 600);
      // tiết diện
      var G = DAM.drawSection(S, sec, 430, 20, 190, 150, {});
      var yAbs = st.p === 'U' ? sec.yc + st.y : pts[st.p], yRel = yAbs - sec.yc;
      if (st.p !== 'U') ys.set(yRel);
      S.circle(G.X(0), G.Y(yAbs), 4.5, C.red, 1.5, C.red, 1); S.text(G.X(0) + 9, G.Y(yAbs) - 9, st.p === 'U' ? 'P' : st.p, C.red, 14, 'start', 700, true);
      var M = r.M * 1e6, V = r.V * 1e3, s = -M * yRel / sec.I;
      var yq = Math.min(yAbs, sec.H - 1e-6), b = st.p === 'B' ? 6.9 : sec.width(yq), t = Math.abs(yAbs - sec.H) < 1e-6 ? 0 : V * sec.Q(yq) / (sec.I * b);
      // τ trên tiết diện có dấu theo V; dùng độ lớn cho phân tố
      element(S, 130, 340, 80, s, t, 220, 110);
      S.text(130, 250, 'Phân tố tại điểm ' + (st.p === 'U' ? 'P' : st.p), C.text, 12.5, 'middle', 600);
      var ta = st.sY / st.n / 2, mm = mohr(S, 280, 230, 340, 230, s, t, ta);
      out('VM', f(r.V, 1) + ' ; ' + f(r.M, 1));
      out('s', f(s, 1) + ' MPa' + (s < 0 ? ' (nén)' : s > 0 ? ' (kéo)' : ''));
      out('t', f(t, 1) + ' MPa');
      out('m', f(mm.s1, 1) + ' ; ' + f(mm.s2, 1)); out('R', f(mm.R, 1));
      out('ok', f(mm.R, 1) + (mm.R <= ta ? ' ≤ ' : ' > ') + f(ta, 1) + (mm.R <= ta ? ' ✔' : ' ✘'));
    }
    draw();
  });

  /* ============ chon_tiet_dien ============ */
  GeoWidget.register('chon_tiet_dien', function (ui, el) {
    var spec = DAM.PRESETS.thiet_ke, beam = new DAM.Beam(spec), e = beam.extremes();
    var Mmax = Math.abs(e.Mabs[2]), Vmax = Math.abs(e.V[1]);
    var VB = 175.5, MB = 105.3;   // tổ hợp V, M lớn đồng thời (ngay trái x = 0,6 m)
    var PRE = { W356: { name: 'W356×45 (bài giảng)', d: 352, bf: 171, tf: 9.8, tw: 6.9, I: 121e6, S: 688e3 }, I1: { name: 'I hàn 400 × 180 × 10 × 7', d: 400, bf: 180, tf: 10, tw: 7 }, I2: { name: 'I hàn 300 × 150 × 9 × 6', d: 300, bf: 150, tf: 9, tw: 6 } };
    var st = { p: 'W356', d: 352, bf: 171, tf: 9.8, tw: 6.9, sY: 250, n: 1.2 }, sl = {};
    ui.select({ label: 'Tiết diện ban đầu', options: Object.keys(PRE).map(function (k) { return [k, PRE[k].name]; }), value: st.p, onChange: function (v) { st.p = v; var q = PRE[v]; ['d', 'bf', 'tf', 'tw'].forEach(function (k) { st[k] = q[k]; sl[k].set(q[k]); }); draw(); } });
    [['d', 'Chiều cao d', 150, 700, 1], ['bf', 'Bề rộng cánh b_f', 60, 400, 1], ['tf', 'Dày cánh t_f', 4, 40, 0.1], ['tw', 'Dày bụng t_w', 3, 30, 0.1]].forEach(function (q) {
      sl[q[0]] = ui.slider({ label: q[1], min: q[2], max: q[3], step: q[4], value: st[q[0]], decimals: q[4] < 1 ? 1 : 0, unit: 'mm', onInput: function (v) { st[q[0]] = v; st.p = 'tu_chon'; draw(); } });
    });
    ui.slider({ label: 'Hệ số an toàn n', min: 1, max: 2.5, step: 0.05, value: st.n, decimals: 2, unit: '', onInput: function (v) { st.n = v; draw(); } });
    var out = ui.readout([['Sr', 'S cần'], ['S', 'S có'], ['A', 'τ tại A (MPa)'], ['C', 'τ tại C (MPa)'], ['B', 'τmax tại B (MPa)'], ['ta', '[τ] (MPa)'], ['m', 'Khối lượng']]);
    var S = new DAM.Svg(ui.stage, 640, 360, 'Tiết diện chữ I và mức sử dụng tại ba điểm kiểm tra');
    function draw() {
      S.clear();
      var hw = st.d - 2 * st.tf, sec = DAM.shapes.I(st.bf, st.tf, st.tw, hw), I = sec.I, Sx = sec.I / sec.c;
      var q = PRE[st.p]; if (q && q.I) { I = q.I; Sx = q.S; }
      var sa = st.sY / st.n, ta = sa / 2, Sreq = Mmax * 1e6 / sa;
      var sA = Mmax * 1e6 * (st.d / 2) / I, tA = sA / 2;
      var Qc = sec.Q(sec.yc), tC = Vmax * 1e3 * Qc / (I * st.tw);
      var yB = hw / 2, QB = st.bf * st.tf * (hw / 2 + st.tf / 2), tB = VB * 1e3 * QB / (I * st.tw), sB = MB * 1e6 * yB / I, RB = Math.hypot(sB / 2, tB);
      var G = DAM.drawSection(S, sec, 20, 30, 280, 200, {});
      S.circle(G.X(0), G.Y(sec.H), 4, C.red, 1.5, C.red, 1); S.text(G.X(0) - 8, G.Y(sec.H) - 8, 'A', C.red, 13, 'end', 700, true);
      S.circle(G.X(0), G.Y(sec.H - st.tf), 4, C.red, 1.5, C.red, 1); S.text(G.X(0) + 8, G.Y(sec.H - st.tf) + 12, 'B', C.red, 13, 'start', 700, true);
      S.circle(G.X(0), G.Y(sec.yc), 4, C.red, 1.5, C.red, 1); S.text(G.X(0) + 8, G.Y(sec.yc) + 12, 'C', C.red, 13, 'start', 700, true);
      var bx = 290, bw = 300;
      [['A (thớ biên)', tA], ['B (tiếp giáp)', RB], ['C (trục trung hòa)', tC], ['S cần / S có', Sreq / Sx * ta]].forEach(function (z, i) {
        var u = z[1] / ta, y = 60 + i * 66, col = u <= 1 ? C.green : C.red;
        S.text(bx, y - 12, z[0], C.text, 12.5, 'start', 600);
        S.rect(bx, y, bw, 20, C.border, 1, C.bg2, 1); S.rect(bx, y, bw * Math.min(u, 1.4) / 1.4, 20, col, 1, col, 0.45);
        S.line(bx + bw / 1.4, y - 4, bx + bw / 1.4, y + 24, C.text, 1.4, '4 3');
        S.text(bx + bw + 4, y + 10, f(u * 100, 0) + '%', col, 12.5, 'start', 700);
      });
      S.text(bx + bw / 1.4, 330, '100% = giới hạn cho phép', C.muted, 11.5);
      out('Sr', g(Sreq, 4) + ' mm³'); out('S', g(Sx, 4) + ' mm³' + (Sx >= Sreq ? ' ✔' : ' ✘'));
      out('A', f(tA, 1)); out('C', f(tC, 1)); out('B', f(RB, 1)); out('ta', f(ta, 1));
      out('m', f(sec.A * 7850 / 1e6, 1) + ' kg/m');
    }
    draw();
  });
})();
