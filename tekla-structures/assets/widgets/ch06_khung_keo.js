/* ch06_khung_keo.js — Khung nhà xưởng BT-02: cột và kèo tổ hợp tiết diện thay đổi (3D, dùng tk3d).
   Khung nằm trong mặt phẳng Y–Z (nhịp theo trục Y từ trục A đến trục B). Mọi số liệu nhập bằng mm.
   Mô hình tính (window.CH06_KHUNG) tách riêng để kiểm tra đáp số. Khối lượng chỉ gồm bụng + cánh (chưa kể bản mã, sườn, xà gồ). */
(function () {
  'use strict';
  var RHO = 7850e-9; /* kg/mm³ */
  var DEF = { B: 11800, tos: 5300, rz: 6240, z0: 400, c0: 150, c1: 400, r0: 400, r1: 200, r2: 300, L1: 3900,
    cb: 150, ctw: 8, ctf: 10, rb: 150, rtw: 6, rtf: 8, nf: 5, Lb: 36000, sp: 1200, s: 2000 };
  function areaH(h, b, tw, tf) { return 2 * b * tf + (h - 2 * tf) * tw; }
  function model(p) {
    var half = p.B / 2, rise = p.rz - p.tos, slope = rise / half, th = Math.atan(slope), cs = Math.cos(th);
    var Lr = Math.hypot(half, rise), Lc = p.tos - p.z0, L1 = Math.min(Math.max(p.L1, 100), Lr - 100);
    var sS = p.c1 / cs; /* điểm bắt đầu kèo (mặt trong cột) dọc theo mái */
    if (L1 <= sS) L1 = sS + 100;
    var seg1 = L1 - sS, seg2 = Lr - L1;
    var Ac = areaH((p.c0 + p.c1) / 2, p.cb, p.ctw, p.ctf), kgCol = Ac * Lc * RHO;
    var kgR1 = areaH((p.r0 + p.r1) / 2, p.rb, p.rtw, p.rtf) * seg1 * RHO, kgR2 = areaH((p.r1 + p.r2) / 2, p.rb, p.rtw, p.rtf) * seg2 * RHO;
    var kgFrame = 2 * kgCol + 2 * (kgR1 + kgR2);
    var hs = p.c0 + (p.c1 - p.c0) * Math.min(Math.max(p.s, 0), Lc) / Lc;
    return { half: half, rise: rise, slope: slope, pct: slope * 100, deg: th * 180 / Math.PI, Lr: Lr, Lc: Lc, L1: L1, sS: sS, seg1: seg1, seg2: seg2,
      kgCol: kgCol, kgR1: kgR1, kgR2: kgR2, kgRaf: kgR1 + kgR2, kgFrame: kgFrame, kgAll: kgFrame * p.nf, roof: 2 * Lr * p.Lb / 1e6, hs: hs, Ac: Ac };
  }
  window.CH06_KHUNG = model; window.CH06_KHUNG_DEF = DEF;

  GeoWidget.register('ch06_khung_keo', function (ui, el) {
    var TK = window.TK, f = TK.f;
    var st = JSON.parse(JSON.stringify(DEF)); st.purlin = false;
    var M = model(st), S = null, g = null, cur = null;
    function inp(label, key, min, max, step, grp) {
      var i = ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; draw(); } }, grp);
      refs[key] = i; return i;
    }
    var refs = {};
    var g1 = ui.group('Khung (mm): trục A–B, cao độ');
    inp('Nhịp khung B (trục A–B)', 'B', 4000, 40000, 100, g1);
    inp('Cao độ chân cột (bản đế)', 'z0', 0, 2000, 10, g1);
    inp('Cao độ TOS (đỉnh cột, nách)', 'tos', 2500, 12000, 10, g1);
    inp('Cao độ đỉnh kèo', 'rz', 2600, 14000, 10, g1);
    var g2 = ui.group('Cột vát (component 94): h chân → h đỉnh, cánh b, bụng tw, cánh tf');
    inp('h chân cột', 'c0', 100, 800, 10, g2); inp('h đỉnh cột', 'c1', 100, 1000, 10, g2);
    inp('Bề rộng cánh cột b', 'cb', 80, 400, 5, g2); inp('Dày bụng cột tw', 'ctw', 4, 20, 0.5, g2); inp('Dày cánh cột tf', 'ctf', 4, 30, 0.5, g2);
    var g3 = ui.group('Kèo vát: h nách → h chuyển → h đỉnh');
    inp('h kèo tại nách', 'r0', 100, 1000, 10, g3); inp('h kèo tại chỗ chuyển', 'r1', 100, 800, 10, g3); inp('h kèo tại đỉnh', 'r2', 100, 800, 10, g3);
    inp('Chỗ chuyển cách trục A (dọc mái)', 'L1', 500, 20000, 50, g3);
    inp('Bề rộng cánh kèo b', 'rb', 80, 400, 5, g3); inp('Dày bụng kèo tw', 'rtw', 4, 20, 0.5, g3); inp('Dày cánh kèo tf', 'rtf', 4, 30, 0.5, g3);
    var g4 = ui.group('Toàn nhà và tra tiết diện');
    inp('Số khung (trục 1–5)', 'nf', 2, 20, 1, g4); inp('Chiều dài nhà', 'Lb', 3000, 120000, 500, g4);
    inp('Vị trí s trên cột (từ chân)', 's', 0, 12000, 50, g4);
    ui.checkbox('Hiện xà gồ Z200 @ bước', false, function (v) { st.purlin = v; draw(); }, g4);
    inp('Bước xà gồ dọc mái', 'sp', 600, 2500, 50, g4);
    var rr = ui.row(); ui.button(rr, '↺ Đặt lại BT-02', function () { var pu = st.purlin; st = JSON.parse(JSON.stringify(DEF)); st.purlin = pu; Object.keys(refs).forEach(function (k) { refs[k].value = st[k]; }); draw(true); }, 'btn secondary');
    var out = ui.readout([['sl', 'Độ dốc mái'], ['lr', 'Dài mái mỗi bên (dọc dốc)'], ['lc', 'Chiều dài cột'], ['hs', 'h cột tại vị trí s'], ['kc', '1 cột vát'], ['kr', '1 kèo (2 đoạn)'], ['kf', '1 khung (2 cột + 2 kèo)'], ['ka', 'Toàn bộ (số khung × 1 khung)'], ['ar', 'Diện tích mái (2 mái)'], ['ok', 'Kiểm tra số liệu']]);
    S = GeoWidget.scene3d(ui, { cam: [7.5, 3.4, 8.5], aria: 'Khung nhà xưởng BT-02 ba chiều' });

    function refresh() {
      M = model(st);
      var bad = [];
      if (st.rz <= st.tos) bad.push('đỉnh ≤ TOS');
      if (st.tos <= st.z0 + 200) bad.push('TOS quá thấp');
      if (st.c0 > st.c1) bad.push('h chân > h đỉnh');
      out('sl', f(M.pct, 2) + ' % (' + f(M.deg, 2) + '°)');
      out('lr', f(M.Lr, 1) + ' mm');
      out('lc', f(M.Lc, 0) + ' mm');
      out('hs', f(M.hs, 1) + ' mm');
      out('kc', f(M.kgCol, 1) + ' kg'); out('kr', f(M.kgRaf, 1) + ' kg');
      out('kf', f(M.kgFrame, 1) + ' kg'); out('ka', f(M.kgAll, 0) + ' kg');
      out('ar', f(M.roof, 1) + ' m²');
      out('ok', bad.length ? '⚠ ' + bad[0] : 'Hợp lý');
    }
    /* dầm I vát trong mặt phẳng Y–Z: B0,B1 = đường dưới/ngoài, T0,T1 = đường trên/trong, mỗi điểm [y,z] (mm) */
    function ibeam(B0, B1, T0, T1, bf, tw, tf, color) {
      function nrm(b, t) { var dy = t[0] - b[0], dz = t[1] - b[1], L = Math.hypot(dy, dz); return [dy / L, dz / L]; }
      function sh(p, n, d) { return [p[0] + n[0] * d, p[1] + n[1] * d]; }
      var n0 = nrm(B0, T0), n1 = nrm(B1, T1), b = bf / 2000;
      function P(x, q) { return [x, q[0] / 1000, q[1] / 1000]; }
      TK.plate(S, cur, [P(0, sh(B0, n0, tf)), P(0, sh(B1, n1, tf)), P(0, sh(T1, n1, -tf)), P(0, sh(T0, n0, -tf))], tw, color);
      TK.plate(S, cur, [P(-b, sh(B0, n0, tf / 2)), P(b, sh(B0, n0, tf / 2)), P(b, sh(B1, n1, tf / 2)), P(-b, sh(B1, n1, tf / 2))], tf, color);
      TK.plate(S, cur, [P(-b, sh(T0, n0, -tf / 2)), P(b, sh(T0, n0, -tf / 2)), P(b, sh(T1, n1, -tf / 2)), P(-b, sh(T1, n1, -tf / 2))], tf, color);
    }
    function draw(reset) {
      refresh(); if (!S) return;
      var th = M.deg * Math.PI / 180, cs = Math.cos(th), sn = Math.sin(th), B = st.B, top = Math.max(st.rz, st.tos) / 1000;
      if (g) S.dispose(g);
      S.setView(Math.max(B / 1000 * 0.42, top * 0.8, st.Lb / 1000 * 0.3), -top / 2 - 0.5, { reset: !g || reset === 'view' });
      g = new THREE.Group(); S.scene.add(g); g.position.fromArray(TK.P(-st.Lb / 2000, -B / 2000, -top / 2));
      var xs = []; /* vị trí các khung dọc nhà: BT-02 = 10000-10000-8000-8000 (tỉ lệ theo chiều dài), còn lại chia đều */
      for (var q = 0; q < st.nf; q++) xs.push(st.nf === 5 ? [0, 10, 20, 28, 36][q] / 36 * st.Lb : q * st.Lb / (st.nf - 1));
      xs.forEach(function (xm, fi) {
      cur = new THREE.Group(); cur.position.fromArray(TK.P(xm / 1000, 0, 0)); g.add(cur);
      g.add(S.label(String(fi + 1), TK.P(xm / 1000, -1.3, 0), 0.25));
      [0, 1].forEach(function (side) {
        function Y(y) { return side ? B - y : y; }
        ibeam([Y(0), st.z0], [Y(0), st.tos], [Y(st.c0), st.z0], [Y(st.c1), st.tos + M.slope * st.c1], st.cb, st.ctw, st.ctf, TK.COL.column);
        /* kèo: đoạn 1 và đoạn 2 */
        function topPt(s) { return [Y(s * cs), st.tos + s * sn]; }
        function hAt(s) { return s <= M.L1 ? st.r0 + (st.r1 - st.r0) * (s - M.sS) / (M.L1 - M.sS) : st.r1 + (st.r2 - st.r1) * (s - M.L1) / (M.Lr - M.L1); }
        function botPt(s) { var t = topPt(s), h = hAt(s); return [t[0] + (side ? -1 : 1) * h * sn, t[1] - h * cs]; }
        [[M.sS, M.L1], [M.L1, M.Lr]].forEach(function (sg) { ibeam(botPt(sg[0]), botPt(sg[1]), topPt(sg[0]), topPt(sg[1]), st.rb, st.rtw, st.rtf, TK.COL.beam); });
        /* bản mã đầu kèo tại nách (PL12) */
        var a = topPt(M.sS), b = botPt(M.sS), x = 0.1;
        TK.plate(S, cur, [[-x, a[0] / 1000, a[1] / 1000], [x, a[0] / 1000, a[1] / 1000], [x, b[0] / 1000, b[1] / 1000], [-x, b[0] / 1000, b[1] / 1000]], 12, TK.COL.plate);
        /* bản đế chân cột */
        var yc = st.c0 / 2, y1 = Y(yc - 125) / 1000, y2 = Y(yc + 125) / 1000, zb = st.z0 / 1000 - 0.008;
        TK.plate(S, cur, [[-0.125, y1, zb], [0.125, y1, zb], [0.125, y2, zb], [-0.125, y2, zb]], 16, TK.COL.plate);
        /* xà gồ */
        if (st.purlin && fi === 0) {
          var list = [], k;
          for (k = 0; k * st.sp <= M.Lr - 1; k++) list.push(k * st.sp);
          if (list[list.length - 1] < M.Lr - 1) list.push(M.Lr);
          list.forEach(function (s) {
            var t = topPt(s), nrmv = [side ? sn : -sn, cs];
            var c = [t[0] / 1000 + nrmv[0] * 0.1, t[1] / 1000 + nrmv[1] * 0.1];
            TK.member(S, g, [0, c[0], c[1]], [st.Lb / 1000, c[0], c[1]], 'ZZ200-2-20-68-20-62', { rot: side ? -M.deg : M.deg, color: TK.COL.purlin });
          });
        }
      });
      });
      /* lưới, cao độ */
      var mat = TK.COL;
      [0, B].forEach(function (y, i) { g.add(S.line(TK.P(-0.8, y / 1000, 0), TK.P(st.Lb / 1000 + 0.8, y / 1000, 0), { color: mat.grid, dashed: true, depthTest: true })); g.add(S.label(i ? 'B' : 'A', TK.P(-1.4, y / 1000, 0), 0.3)); });
      g.add(S.line(TK.P(-0.8, 0, 0), TK.P(-0.8, B / 1000, 0), { color: mat.grid, dashed: true, depthTest: true }));
      g.add(S.label('±0.00', TK.P(0, -0.9, 0), 0.22)); g.add(S.label('+' + f(st.z0 / 1000, 2), TK.P(0, -0.9, st.z0 / 1000), 0.2));
      g.add(S.label('+' + f(st.tos / 1000, 2), TK.P(0, -0.9, st.tos / 1000), 0.2)); g.add(S.label('+' + f(st.rz / 1000, 2), TK.P(0, B / 2000, st.rz / 1000 + 0.35), 0.2));
      g.add(S.line(TK.P(0, -0.7, st.z0 / 1000), TK.P(0, 0, st.z0 / 1000), { color: mat.level, dashed: true, depthTest: true }));
      g.add(S.line(TK.P(0, -0.7, st.tos / 1000), TK.P(0, 0, st.tos / 1000), { color: mat.level, dashed: true, depthTest: true }));
    }
    draw('view'); if (S) S.onTheme(function () { draw(); });
    el.__S = S; el.__debug = function () { return { st: st, M: M }; };
  });
})();
