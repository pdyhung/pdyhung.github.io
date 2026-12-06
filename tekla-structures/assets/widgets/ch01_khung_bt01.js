/* ch01_khung_bt01.js — Khung BT-01 dựng theo 4 giai đoạn (Lưới → Cột dầm → Liên kết → Đánh số), dùng tk3d.
   Tọa độ Tekla (mm trong st, mét trong cảnh). Cột: profile h theo phương X (dầm phương X vào CÁNH cột, dầm phương Y vào BỤNG cột).
   Khối lượng tính theo chiều dài tim trục (sơ bộ), đơn trọng từ TK.prof. */
(function () {
  'use strict';
  var P300 = 'H-300X150X6.5X9', P350 = 'H-350X175X7X11', P250 = 'H-250X125X6X9';
  var BP = { 'H-300X150X6.5X9': { a: 360, b: 180, t: 16, hx: 80, hy: 50 }, 'H-350X175X7X11': { a: 410, b: 255, t: 16, hx: 105, hy: 77.5 } };
  var EP = { w: 140, h: 260, t: 10 };
  var STAGES = ['Lưới trục', 'Cột và dầm', 'Liên kết (bản đế, bản mã)', 'Đánh số (SC-, SB-)'];

  /* Mô hình thuần số liệu (dùng lại được khi kiểm tra đáp số) */
  function model(dx, dy, z1, z2) {
    var xs = [0, dx, 2 * dx], ys = [0, dy, 2 * dy], cols = [], beams = [];
    xs.forEach(function (x, i) { ys.forEach(function (y, j) {
      cols.push({ x: x, y: y, z0: 0, z1: i <= 1 ? z2 : z1, prof: j === 1 ? P350 : P300, grid: 'ABC'[i] + (j + 1) });
    }); });
    function lv(z, xi) { /* xi: số nhịp theo X ở cao độ này (2 ở tầng 1, 1 ở tầng 2) */
      ys.forEach(function (y) { for (var i = 0; i < xi; i++) beams.push({ a: [xs[i], y], b: [xs[i + 1], y], z: z, kind: 'X' }); });
      for (var i = 0; i <= xi; i++) for (var j = 0; j < 2; j++) beams.push({ a: [xs[i], ys[j]], b: [xs[i], ys[j + 1]], z: z, kind: 'Y' });
    }
    lv(z1, 2); lv(z2, 1);
    /* dầm phụ giữa ô (song song trục X), ô A–B/1–2 ở tầng 1 để trống (lỗ thang) */
    [[0, 1, z1], [1, 0, z1], [1, 1, z1], [0, 0, z2], [0, 1, z2]].forEach(function (c) {
      var y = ys[c[1]] + dy / 2; beams.push({ a: [xs[c[0]], y], b: [xs[c[0] + 1], y], z: c[2], kind: 'S' });
    });
    beams.forEach(function (b) { b.L = Math.hypot(b.b[0] - b.a[0], b.b[1] - b.a[1]); b.prof = P250; });
    cols.forEach(function (c) { c.L = c.z1 - c.z0; });
    /* đánh số: nhóm giống nhau (profile + chiều dài + kiểu liên kết), thứ tự ưu tiên X → Y → Z */
    function number(list, key, pos, pre) {
      var sorted = list.slice().sort(function (p, q) { var a = pos(p), b = pos(q); return a[0] - b[0] || a[1] - b[1] || a[2] - b[2]; });
      var map = {}, n = 0; sorted.forEach(function (m) { var k = key(m); if (!map[k]) map[k] = pre + (++n); m.mark = map[k]; }); return n;
    }
    var nSC = number(cols, function (c) { return c.prof + '|' + c.L; }, function (c) { return [c.x, c.y, c.z0]; }, 'SC-');
    var nSB = number(beams, function (b) { return b.kind + '|' + b.L; }, function (b) { return [Math.min(b.a[0], b.b[0]), Math.min(b.a[1], b.b[1]), b.z]; }, 'SB-');
    var kgm = function (p) { return window.TK.prof(p).kg; };
    var kc = 0, kd = 0, lc = 0, ld = 0, kp = 0, nEP = 0;
    cols.forEach(function (c) { lc += c.L; kc += c.L / 1000 * kgm(c.prof); var bp = BP[c.prof]; kp += bp.a * bp.b * bp.t * 7850e-9; });
    beams.forEach(function (b) { ld += b.L; kd += b.L / 1000 * kgm(b.prof); if (b.kind === 'X') nEP += 2; });
    kp += nEP * EP.w * EP.h * EP.t * 7850e-9;
    return { xs: xs, ys: ys, cols: cols, beams: beams, lc: lc, ld: ld, kc: kc, kd: kd, kp: kp, nEP: nEP, nSC: nSC, nSB: nSB };
  }
  window.CH01_BT01 = model;

  GeoWidget.register('ch01_khung_bt01', function (ui, el) {
    var TK = window.TK, f = TK.f;
    var st = { stage: +(el.getAttribute('data-stage') || 4), dx: 3000, dy: 3000, z1: 3000, z2: 6000 };
    var sl = ui.slider({ label: 'Giai đoạn (1–4)', min: 1, max: 4, step: 1, value: st.stage, onInput: function (v) { st.stage = v; draw(); } });
    var row = ui.row('Chọn nhanh giai đoạn');
    ['1 Lưới', '2 Cột dầm', '3 Liên kết', '4 Đánh số'].forEach(function (t, i) {
      ui.button(row, t, function () { st.stage = i + 1; sl.set(i + 1); draw(); }, 'chip');
    });
    var g1 = ui.group('Lưới và cao độ (mm)');
    ui.number({ label: 'Bước lưới X (A–B–C)', value: st.dx, min: 1500, max: 6000, step: 100, onChange: function (v) { st.dx = v; draw(true); } }, g1);
    ui.number({ label: 'Bước lưới Y (1–2–3)', value: st.dy, min: 1500, max: 6000, step: 100, onChange: function (v) { st.dy = v; draw(true); } }, g1);
    var nz1 = ui.number({ label: 'Cao độ tầng 1', value: st.z1, min: 2000, max: 6000, step: 100, onChange: function (v) { if (v >= st.z2) { nz1.classList.add('invalid'); return; } st.z1 = v; draw(true); } }, g1);
    var nz2 = ui.number({ label: 'Cao độ tầng 2 (A–B)', value: st.z2, min: 3000, max: 12000, step: 100, onChange: function (v) { if (v <= st.z1) { nz2.classList.add('invalid'); return; } st.z2 = v; draw(true); } }, g1);
    var rr = ui.row(); ui.button(rr, '↺ Đặt lại BT-01', function () { st = { stage: 4, dx: 3000, dy: 3000, z1: 3000, z2: 6000 }; sl.set(4); nz1.value = 3000; nz2.value = 6000; g1.querySelectorAll('input')[0].value = 3000; g1.querySelectorAll('input')[1].value = 3000; draw(true); }, 'btn secondary');
    var out = ui.readout([['gd', 'Giai đoạn'], ['nc', 'Số cột'], ['nd', 'Số dầm'], ['lc', 'Tổng dài cột / dầm'], ['kc', 'Thép cột'], ['kd', 'Thép dầm H250'], ['kp', 'Bản đế + bản mã'], ['kt', 'Tổng khối lượng thép'], ['mk', 'Số mark khác nhau']]);

    var S = GeoWidget.scene3d(ui, { cam: [5.2, 3.6, 6.2], aria: 'Khung thép BT-01 ba chiều' });
    var g = null, M = null;

    function refresh() {
      out('gd', st.stage + '. ' + STAGES[st.stage - 1]);
      var on = st.stage >= 2;
      out('nc', on ? M.cols.length + ' (H300: ' + M.cols.filter(function (c) { return c.prof === P300; }).length + ', H350: ' + M.cols.filter(function (c) { return c.prof === P350; }).length + ')' : 'chưa dựng');
      out('nd', on ? M.beams.length + ' (chính ' + M.beams.filter(function (b) { return b.kind !== 'S'; }).length + ', phụ ' + M.beams.filter(function (b) { return b.kind === 'S'; }).length + ')' : 'chưa dựng');
      out('lc', on ? f(M.lc / 1000, 1) + ' m / ' + f(M.ld / 1000, 1) + ' m' : '–');
      out('kc', on ? f(M.kc, 1) + ' kg' : '–');
      out('kd', on ? f(M.kd, 1) + ' kg' : '–');
      out('kp', st.stage >= 3 ? f(M.kp, 1) + ' kg (' + M.cols.length + ' bản đế, ' + M.nEP + ' bản mã)' : 'chưa làm liên kết');
      var tot = (on ? M.kc + M.kd : 0) + (st.stage >= 3 ? M.kp : 0);
      out('kt', on ? f(tot, 1) + ' kg ≈ ' + f(tot / 1000, 2) + ' tấn' : '–');
      out('mk', st.stage >= 4 ? 'SC: ' + M.nSC + ', SB: ' + M.nSB + ' (' + (M.cols.length + M.beams.length) + ' assembly)' : 'chưa đánh số (?)');
    }

    function draw(reset) {
      M = model(st.dx, st.dy, st.z1, st.z2);
      refresh();
      if (!S) return;
      var ext = Math.max(2 * st.dx, 2 * st.dy, st.z2) / 1000;
      if (reset || !g) S.setView(ext * 0.74, -st.z2 / 2000 - 0.45, { reset: !g || reset === 'view' });
      if (g) S.dispose(g);
      g = new THREE.Group(); S.scene.add(g);
      var cx = st.dx / 1000, cy = st.dy / 1000, cz = st.z2 / 2000;
      g.position.fromArray(TK.P(-cx, -cy, -cz));
      var X = M.xs.map(function (v) { return v / 1000; }), Y = M.ys.map(function (v) { return v / 1000; });
      TK.grids(S, g, X, Y, { z: 0, ext: 0.8, size: 0.28 });
      TK.level(S, g, st.z1 / 1000, '+' + (st.z1 / 1000).toFixed(2), [X[0] - 0.5, Y[0] - 0.5, X[2] + 0.5, Y[2] + 0.5]);
      TK.level(S, g, st.z2 / 1000, '+' + (st.z2 / 1000).toFixed(2), [X[0] - 0.5, Y[0] - 0.5, X[1] + 0.5, Y[2] + 0.5]);
      g.add(S.label('±0.00', TK.P(X[2] + 1.1, Y[0] - 0.5, 0), 0.2));
      if (st.stage >= 2) {
        M.cols.forEach(function (c) {
          var x = c.x / 1000, y = c.y / 1000;
          /* rot 90: chiều cao tiết diện h nằm theo phương X */
          TK.member(S, g, [x, y, c.z0 / 1000], [x, y, c.z1 / 1000], c.prof, { rot: 90, color: c.prof === P350 ? 0x3f5f99 : TK.COL.column });
        });
        M.beams.forEach(function (b) {
          var a = [b.a[0] / 1000, b.a[1] / 1000], e = [b.b[0] / 1000, b.b[1] / 1000], z = b.z / 1000;
          var ca = colAt(b.a), cb = colAt(b.b), d = trim(b, ca), d2 = trim(b, cb);
          var ux = (e[0] - a[0]) / (b.L / 1000), uy = (e[1] - a[1]) / (b.L / 1000);
          TK.member(S, g, [a[0] + ux * d, a[1] + uy * d, z], [e[0] - ux * d2, e[1] - uy * d2, z], b.prof, { depth: 'top', color: b.kind === 'S' ? 0xe8a35a : TK.COL.beam });
        });
      }
      if (st.stage >= 3) {
        M.cols.forEach(function (c) {
          var bp = BP[c.prof], x = c.x / 1000, y = c.y / 1000, A = bp.a / 2000, B = bp.b / 2000, t = bp.t / 1000;
          TK.plate(S, g, [[x - A, y - B, -t / 2], [x + A, y - B, -t / 2], [x + A, y + B, -t / 2], [x - A, y + B, -t / 2]], bp.t, TK.COL.plate);
          [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (s) { TK.bolt(S, g, [x + s[0] * bp.hx / 1000, y + s[1] * bp.hy / 1000, -0.06], [0, 0, 1], 24, 260); });
        });
        M.beams.forEach(function (b) {
          if (b.kind !== 'X') return;
          [b.a, b.b].forEach(function (p, k) {
            var c = colAt(p); if (!c) return;
            var h = TK.prof(c.prof).h / 2000 + EP.t / 2000, sx = (k === 0 ? 1 : -1) * Math.sign(b.b[0] - b.a[0]);
            var x = p[0] / 1000 + sx * h, y = p[1] / 1000, zt = b.z / 1000 + 0.005, zb = zt - EP.h / 1000, w = EP.w / 2000;
            TK.plate(S, g, [[x, y - w, zb], [x, y + w, zb], [x, y + w, zt], [x, y - w, zt]], EP.t, TK.COL.plate);
          });
        });
      }
      if (st.stage >= 4) {
        M.cols.forEach(function (c) { g.add(S.label(c.mark, TK.P(c.x / 1000, c.y / 1000, Math.min(c.z1, st.z1) / 2000), 0.17)); });
        M.beams.forEach(function (b) { g.add(S.label(b.mark, TK.P((b.a[0] + b.b[0]) / 2000, (b.a[1] + b.b[1]) / 2000, b.z / 1000 + 0.18), 0.15)); });
      }
    }
    function colAt(p) { for (var i = 0; i < M.cols.length; i++) if (M.cols[i].x === p[0] && M.cols[i].y === p[1]) return M.cols[i]; return null; }
    /* khoảng lùi đầu dầm tại nút (m): vào cánh cột (dầm X) = h/2 + bản mã; vào bụng cột (dầm Y) = tw/2 + 10; dầm phụ vào bụng dầm chính */
    function trim(b, c) {
      if (b.kind === 'S') return 0.013;
      if (!c) return 0.013;
      var p = TK.prof(c.prof);
      return b.kind === 'X' ? p.h / 2000 + EP.t / 1000 : p.tw / 2000 + 0.01;
    }
    draw('view');
    if (S) S.onTheme(function () { draw(); });
    el.__S = S;
    el.__debug = function () { return { st: st, kc: M.kc, kd: M.kd, kp: M.kp, nc: M.cols.length, nd: M.beams.length, nSC: M.nSC, nSB: M.nSB }; };
  });
})();
