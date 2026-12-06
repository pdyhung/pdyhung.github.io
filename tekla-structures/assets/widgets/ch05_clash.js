/* ch05_clash.js — 3D (tk3d). Ba chế độ cùng một khung nhìn cột H300 + dầm H250:
   data-mode="clash": dầm A, B vào BỤNG cột từ hai phía, 4 sườn tăng cứng (gần/xa) mỗi dầm -> phát hiện Clash/Warning bằng hộp bao (AABB).
   data-mode="cut"  : dầm vào CÁNH cột, đường Line cut cách tim cột xc -> phần còn lại, khe hở, khối lượng cắt.
   data-mode="clip" : giống clash nhưng thêm Clip plane (trục, vị trí, phía giữ lại) -> đếm part nhìn thấy/bị cắt.
   Toạ độ Tekla (mm trong st, mét trong cảnh). Cột H-300X150X6.5X9 rot 90 (h theo X). Dầm H-250X125X6X9. */
(function () {
  'use strict';
  var PC = 'H-300X150X6.5X9', PB = 'H-250X125X6X9';
  var HC = 300, BC = 150, TWC = 6.5, TFC = 9, HB = 250, BB = 125, TWB = 6, TFB = 9;
  var ZF = HB / 2 - TFB / 2; /* tâm cánh dầm so với tim dầm = 120,5 */
  function overlap(a, b) { /* thể tích giao > 0 (mm) */
    var dx = Math.min(a.b[3], b.b[3]) - Math.max(a.b[0], b.b[0]), dy = Math.min(a.b[4], b.b[4]) - Math.max(a.b[1], b.b[1]), dz = Math.min(a.b[5], b.b[5]) - Math.max(a.b[2], b.b[2]);
    return (dx > 1e-6 && dy > 1e-6 && dz > 1e-6) ? [dx, dy, dz] : null;
  }
  /* Danh sách part của cảnh clash/clip (hộp bao, mm) */
  function parts(st) {
    var L = [], ye = st.ye, ts = st.ts, ww = TWC / 2, bw = BC / 2, xi = HC / 2 - TFC;
    L.push({ n: 'Cột (bụng)', k: 'col', b: [-xi, -ww, -800, xi, ww, 900] });
    L.push({ n: 'Cột (cánh trái)', k: 'col', b: [-HC / 2, -bw, -800, -xi, bw, 900] });
    L.push({ n: 'Cột (cánh phải)', k: 'col', b: [xi, -bw, -800, HC / 2, bw, 900] });
    L.push({ n: 'Dầm A', k: 'beam', b: [-BB / 2, -(ye + 1200), -HB / 2, BB / 2, -ye, HB / 2] });
    L.push({ n: 'Dầm B', k: 'beam', b: [-BB / 2, ye, st.dz - HB / 2, BB / 2, ye + 1200, st.dz + HB / 2] });
    var pe = Math.max(ye, ww + 1);
    L.push({ n: 'Bản mã A', k: 'plate', b: [TWB / 2, -pe, -100, TWB / 2 + 10, -ww, 100] });
    L.push({ n: 'Bản mã B', k: 'plate', b: [TWB / 2, ww, st.dz - 100, TWB / 2 + 10, pe, st.dz + 100] });
    [['A', 0, -1], ['B', st.dz, 1]].forEach(function (q) {
      [['gần', 1], ['xa', -1]].forEach(function (s) {
        var on = q[0] === 'A' ? (s[0] === 'gần' ? st.nearA : st.farA) : (s[0] === 'gần' ? st.nearB : st.farB);
        if (!on) return;
        var sign = q[2] * s[1] * -1; /* A (y<0): gần = phía y<0 */
        var y0 = sign < 0 ? -bw : ww, y1 = sign < 0 ? -ww : bw;
        [['trên', 1], ['dưới', -1]].forEach(function (zz) {
          var zc = q[1] + zz[1] * ZF;
          L.push({ n: 'Sườn ' + q[0] + ' ' + s[0] + ' ' + zz[0], k: 'stiff', side: sign, zc: zc, b: [-xi, y0, zc - ts / 2, xi, y1, zc + ts / 2] });
        });
      });
    });
    return L;
  }
  function clashes(st, L) {
    var res = [], bad = {};
    for (var i = 0; i < L.length; i++) for (var j = i + 1; j < L.length; j++) {
      if (L[i].k === 'col' && L[j].k === 'col') continue;
      var o = overlap(L[i], L[j]);
      if (o) { res.push({ a: L[i].n, b: L[j].n, v: o }); bad[L[i].n] = true; bad[L[j].n] = true; }
    }
    return { list: res, bad: bad };
  }
  function warnings(st, L, cl) {
    var w = [];
    if (st.e < 1.5 * st.d) w.push('Bolt edge distance too small: e = ' + st.e + ' < 1,5d = ' + (1.5 * st.d));
    if (st.ye >= 75 && st.ye - 75 < 5) w.push('Khe hở đầu dầm – cánh cột chỉ ' + (st.ye - 75) + ' mm (< 5 mm)');
    var st2 = L.filter(function (p) { return p.k === 'stiff'; });
    for (var i = 0; i < st2.length; i++) for (var j = i + 1; j < st2.length; j++) {
      var a = st2[i], b = st2[j];
      if (a.side !== b.side || cl.bad[a.n] && cl.bad[b.n] && overlap(a, b)) continue;
      var gap = Math.abs(a.zc - b.zc) - st.ts;
      if (gap >= 0 && gap < 20 && a.n.charAt(5) !== b.n.charAt(5)) w.push(a.n + ' – ' + b.n + ': cách nhau ' + gap + ' mm (< 20 mm)');
    }
    return w;
  }

  GeoWidget.register('ch05_clash', function (ui, el) {
    var TK = window.TK, f = TK.f, mode = el.getAttribute('data-mode') || 'clash';
    var st, inp = {};
    if (mode === 'cut') st = { xc: 160, ang: 0, L: 3000, ends: 2 };
    else st = { ye: 80, dz: 0, ts: 8, nearA: true, farA: mode === 'clash', nearB: true, farB: mode === 'clash', d: 20, e: 40, axis: 'y', pos: 0, keep: 'min' };
    var chk = {};
    var S, g = null;
    function N(label, key, min, max, step, grp) { inp[key] = ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; draw(); } }, grp); }
    if (mode === 'cut') {
      var gc = ui.group('Line cut (mm)');
      N('Đường cắt cách tim cột xc', 'xc', 0, 400, 1, gc);
      N('Chiều dài dầm giữa hai tim cột L', 'L', 1000, 8000, 10, gc);
      N('Góc xiên của đường cắt θ (độ)', 'ang', 0, 60, 1, gc);
      TK.selectIn(ui, { label: 'Số đầu bị cắt', value: String(st.ends), options: [['1', '1 đầu'], ['2', '2 đầu (đối xứng)']], onChange: function (v) { st.ends = +v; draw(); } }, gc);
      var rc = ui.row('Mẫu');
      ui.button(rc, 'Chưa cắt (xc = 0)', function () { set({ xc: 0, ang: 0 }); }, 'chip');
      ui.button(rc, 'Khe hở 10 mm', function () { set({ xc: 160, ang: 0 }); }, 'chip');
      ui.button(rc, 'Cắt xiên 15°', function () { set({ xc: 160, ang: 15 }); }, 'chip');
    } else {
      var g1 = ui.group('Dầm A (y < 0) và dầm B (y > 0) vào bụng cột (mm)');
      N('Đầu dầm cách tim cột ye', 'ye', -50, 300, 1, g1);
      N('Dầm B lệch cao độ dz so với A', 'dz', -60, 60, 1, g1);
      N('Bề dày sườn tăng cứng ts', 'ts', 4, 20, 1, g1);
      var g2 = ui.group('Sườn tăng cứng: gần / xa (near / far side)');
      [['nearA', 'A: sườn phía gần'], ['farA', 'A: sườn phía xa'], ['nearB', 'B: sườn phía gần'], ['farB', 'B: sườn phía xa']].forEach(function (c) {
        chk[c[0]] = ui.checkbox(c[1], st[c[0]], function (v) { st[c[0]] = v; draw(); }, g2);
      });
      var g3 = ui.group('Bu lông bản mã');
      N('Đường kính bu lông d', 'd', 12, 30, 1, g3);
      N('Tim bu lông đến mép bản mã e', 'e', 10, 80, 1, g3);
      if (mode === 'clip') {
        var g4 = ui.group('Clip plane');
        TK.selectIn(ui, { label: 'Mặt phẳng vuông góc trục', value: st.axis, options: [['x', 'X (cắt dọc bụng cột)'], ['y', 'Y (cắt ngang bụng cột)'], ['z', 'Z (cắt nằm ngang)']], onChange: function (v) { st.axis = v; draw(); } }, g4);
        N('Vị trí mặt cắt (mm)', 'pos', -900, 900, 5, g4);
        TK.selectIn(ui, { label: 'Phần được GIỮ lại', value: st.keep, options: [['min', 'Phía tọa độ nhỏ hơn'], ['max', 'Phía tọa độ lớn hơn']], onChange: function (v) { st.keep = v; draw(); } }, g4);
      }
      var r2 = ui.row('Mẫu');
      var preset = function (o) { set(o); ['nearA', 'farA', 'nearB', 'farB'].forEach(function (k) { if (chk[k] && chk[k].checked !== undefined) chk[k].checked = st[k]; }); };
      if (mode === 'clash') {
        ui.button(r2, 'Mặc định thư viện (4 sườn)', function () { preset({ ye: 80, dz: 0, ts: 8, nearA: true, farA: true, nearB: true, farB: true }); }, 'chip');
        ui.button(r2, 'Đã sửa: tắt far side', function () { preset({ nearA: true, farA: false, nearB: true, farB: false }); }, 'chip');
        ui.button(r2, 'Dầm không tự cắt (ye = 0)', function () { preset({ ye: 0, nearA: true, farA: false, nearB: true, farB: false }); }, 'chip');
      }
    }
    function set(o) { Object.keys(o).forEach(function (k) { st[k] = o[k]; if (inp[k]) inp[k].value = o[k]; }); draw(); }
    var out = ui.readout(mode === 'cut'
      ? [['gap', 'Khe hở với cánh cột'], ['ov', 'Phần dầm lẹm vào cột'], ['cut', 'Đoạn bị cắt (tính từ tim cột)'], ['rem', 'Chiều dài dầm sau cắt'], ['kg', 'Khối lượng thép bị cắt'], ['skew', 'Chênh lệch hai mép cánh khi cắt xiên'], ['stt', 'Trạng thái']]
      : mode === 'clip'
        ? [['plane', 'Clip plane'], ['n', 'Số part trong cảnh'], ['vis', 'Nhìn thấy đủ'], ['part', 'Bị cắt một phần'], ['hid', 'Bị ẩn hoàn toàn'], ['list', 'Part bị ẩn / cắt']]
        : [['nclash', 'Số Clash (va chạm thật)'], ['nwarn', 'Số Warning (cảnh báo)'], ['l1', 'Chi tiết 1'], ['l2', 'Chi tiết 2'], ['l3', 'Chi tiết 3'], ['more', 'Còn lại'], ['fix', 'Gợi ý sửa']]);
    S = GeoWidget.scene3d(ui, { cam: [1.5, 1.0, 1.9], aria: 'Cột H300 và dầm H250 trong mô hình kiểm tra va chạm' });

    function applyClip(grp, L) {
      var T = THREE, plane = null;
      if (mode === 'clip') {
        var p = st.pos / 1000, s = st.keep === 'min' ? 1 : -1;
        /* giữ phía tọa độ nhỏ hơn: Tekla x -> x; y -> -z cảnh; z -> y cảnh */
        if (st.axis === 'x') plane = new T.Plane(new T.Vector3(-s, 0, 0), s * p);
        else if (st.axis === 'y') plane = new T.Plane(new T.Vector3(0, 0, s), -s * (-p) * -1);
        else plane = new T.Plane(new T.Vector3(0, -s, 0), s * p);
        if (st.axis === 'y') plane = new T.Plane(new T.Vector3(0, 0, s), s * p); /* Tekla y <= pos  <=>  z_cảnh >= -pos */
      }
      grp.traverse(function (o) {
        if (!o.material) return;
        (Array.isArray(o.material) ? o.material : [o.material]).forEach(function (m) { m.clippingPlanes = plane ? [plane] : null; m.side = plane ? T.DoubleSide : m.side; m.needsUpdate = true; });
      });
      return plane;
    }

    function drawClash() {
      var L = parts(st), cl = clashes(st, L), wr = warnings(st, L, cl);
      var ye = st.ye / 1000;
      TK.member(S, g, [0, 0, -0.8], [0, 0, 0.9], PC, { rot: 90, color: TK.COL.column });
      TK.member(S, g, [0, -ye, 0], [0, -ye - 1.2, 0], PB, { color: cl.bad['Dầm A'] ? 0xe03131 : TK.COL.beam });
      TK.member(S, g, [0, ye, st.dz / 1000], [0, ye + 1.2, st.dz / 1000], PB, { color: cl.bad['Dầm B'] ? 0xe03131 : TK.COL.beam });
      L.forEach(function (p) {
        if (p.k !== 'plate' && p.k !== 'stiff') return;
        var b = p.b, c = cl.bad[p.n] ? 0xe03131 : (p.k === 'plate' ? TK.COL.plate : 0x2f9e44);
        TK.box(S, g, [b[0] / 1000, b[1] / 1000, b[2] / 1000], [b[3] / 1000, b[4] / 1000, b[5] / 1000], c, 1);
      });
      g.add(S.label('Dầm A', TK.P(0, -ye - 0.9, 0.25), 0.12)); g.add(S.label('Dầm B', TK.P(0, ye + 0.9, st.dz / 1000 + 0.25), 0.12));
      return { L: L, cl: cl, wr: wr };
    }

    function draw() {
      if (S && g) S.dispose(g);
      if (S) { g = new THREE.Group(); S.scene.add(g); }
      var info = null, plane = null;
      if (mode === 'cut') {
        var xc = st.xc / 1000, gp = st.xc - HC / 2, kgm = TK.prof(PB).kg, ends = st.ends;
        var overlapLen = Math.max(0, HC / 2 - st.xc), cutLen = st.xc;
        out('gap', f(gp, 0) + ' mm (cánh cột nằm tại ' + f(HC / 2, 0) + ' mm tính từ tim)');
        out('ov', overlapLen > 0 ? f(overlapLen, 0) + ' mm' : 'không');
        out('cut', f(cutLen, 0) + ' mm mỗi đầu');
        out('rem', f(st.L - ends * cutLen, 0) + ' mm (= ' + f(st.L, 0) + ' − ' + ends + ' × ' + f(cutLen, 0) + ')');
        out('kg', f(ends * cutLen / 1000 * kgm, 2) + ' kg (' + f(kgm, 3) + ' kg/m)');
        out('skew', st.ang > 0 ? f(BB * Math.tan(st.ang * Math.PI / 180), 1) + ' mm (= b·tan θ, b = ' + BB + ')' : '0 (cắt vuông góc)');
        out('stt', overlapLen > 0 ? 'Clash: dầm lẹm ' + f(overlapLen, 0) + ' mm vào cột' : gp > 30 ? 'Warning: khe hở ' + f(gp, 0) + ' mm lớn' : 'Đạt: khe hở ' + f(gp, 0) + ' mm');
        if (S) {
          S.setView(1.5, -0.9, { reset: !S.__init }); S.__init = true;
          TK.member(S, g, [0, 0, -0.6], [0, 0, 0.7], PC, { rot: 90, color: TK.COL.column, opacity: 0.6 });
          var xe = Math.max(xc, 0.0001);
          if (xe < 1.3) TK.member(S, g, [xe, 0, 0], [1.3, 0, 0], PB, { color: overlapLen > 0 ? 0xe03131 : TK.COL.beam });
          if (xc > 0.002) TK.member(S, g, [0, 0, 0], [xe, 0, 0], PB, { color: 0xe03131, opacity: 0.28, edges: false });
          g.add(S.label('đường cắt', TK.P(xe, -0.12, 0.2), 0.1));
          g.add(S.line(TK.P(xe, -0.2, 0.3), TK.P(xe, 0.2, -0.3), { color: 0xf08c00, dashed: true, depthTest: false }));
          g.add(S.label('cánh cột', TK.P(HC / 2000, 0.0, 0.6), 0.1));
        }
        el.__dbg = { gap: gp, ov: overlapLen, rem: st.L - ends * cutLen };
        return;
      }
      if (S) { S.setView(1.5, -0.9, { reset: !S.__init }); S.__init = true; info = drawClash(); }
      else { var L0 = parts(st); info = { L: L0, cl: clashes(st, L0) }; info.wr = warnings(st, L0, info.cl); }
      var cl = info.cl, wr = info.wr;
      if (mode === 'clash') {
        var ls = cl.list.map(function (c) { return 'Clash: ' + c.a + ' ↔ ' + c.b; });
        out('nclash', cl.list.length + (cl.list.length ? ' (bản mã/sườn đè lên nhau)' : ' — sạch'));
        out('nwarn', wr.length);
        out('l1', ls[0] || wr[0] || '–'); out('l2', ls[1] || (ls.length ? wr[0] : wr[1]) || '–'); out('l3', ls[2] || '–');
        out('more', ls.length > 3 ? '+ ' + (ls.length - 3) + ' va chạm khác' : '–');
        out('fix', cl.list.length ? 'Mở liên kết, đặt sườn phía xa (far side) = None cho một trong hai dầm, bấm Modify, chạy lại Clash check.' : (wr.length ? 'Xem từng cảnh báo: hợp lý thì giữ, chưa hợp lý thì sửa.' : 'Không còn lỗi.'));
        if (S) S.__cl = cl;
      } else {
        var P = info.L, nv = 0, np = 0, nh = 0, names = [], ax = { x: 0, y: 1, z: 2 }[st.axis], pos = st.pos;
        P.forEach(function (p) {
          var lo = p.b[ax], hi = p.b[ax + 3], keepMin = st.keep === 'min', full, none;
          full = keepMin ? hi <= pos : lo >= pos; none = keepMin ? lo >= pos : hi <= pos;
          if (full) nv++; else if (none) { nh++; names.push(p.n + ' (ẩn)'); } else { np++; names.push(p.n + ' (cắt)'); }
        });
        out('plane', 'vuông góc trục ' + st.axis.toUpperCase() + ' tại ' + f(pos, 0) + ' mm, giữ ' + (st.keep === 'min' ? 'phía nhỏ hơn' : 'phía lớn hơn'));
        out('n', P.length); out('vis', nv); out('part', np); out('hid', nh); out('list', names.length ? names.slice(0, 5).join('; ') + (names.length > 5 ? '…' : '') : 'không có');
        el.__dbg = { nv: nv, np: np, nh: nh };
      }
      if (S) { plane = applyClip(g, info.L); }
      el.__dbg = el.__dbg || { nclash: cl.list.length, nwarn: wr.length };
      if (mode === 'clash') el.__dbg = { nclash: cl.list.length, nwarn: wr.length };
    }
    draw();
    if (S) S.onTheme(function () { draw(); });
    el.__S = S;
    el.__debug = function () { return { st: st, dbg: el.__dbg }; };
  });
})();
