/* ch12__lib.js — Bộ máy phân phối mômen (phương pháp Cross) cho các widget chương 12.
   Quy ước: mômen đầu thanh dương khi ngược chiều kim đồng hồ tác dụng lên đầu thanh (giống chương 11).
   Mô hình:
     nodes: [[x,y],…], names: ['A','B',…], joint: ['fixed'|'free'|'pinEnd', …]
       fixed  = ngàm (không cân bằng); free = nút cứng xoay được (cân bằng); pinEnd = đầu khớp ngoài cùng
       (cân bằng với hệ số phân phối 1, hoặc được "thả" ngay từ đầu nếu dùng độ cứng hiệu chỉnh).
     members: [{i, j, I (tỉ đối), loads:[{t:'w',w}|{t:'P',P,a}]}] — tải vuông góc thanh, hướng về phía −y cục bộ.
     sway: [hệ số ψ của từng thanh cho chuyển vị Δ' = 1] (dùng cho trạng thái lệch). */
(function () {
  'use strict';
  var MD = GeoWidget.MD = {};
  function fem(L, loads) {
    var Fi = 0, Fj = 0;
    (loads || []).forEach(function (q) {
      if (q.t === 'w') { Fi += q.w * L * L / 12; Fj -= q.w * L * L / 12; }
      else if (q.t === 'P') { var a = q.a, b = L - a; Fi += q.P * a * b * b / (L * L); Fj -= q.P * a * a * b / (L * L); }
    });
    return [Fi, Fj];
  }
  MD.fem = fem;
  /* Dựng bảng: ends[2m] = đầu i của thanh m, ends[2m+1] = đầu j. opts.modified: dùng 3EI/L cho thanh có đầu xa là khớp ngoài cùng.
     opts.femOverride: mảng mômen ban đầu thay cho mômen ngàm (dùng cho trạng thái lệch). */
  MD.setup = function (s, opts) {
    opts = opts || {};
    var ends = [], nn = s.nodes.length;
    s.members.forEach(function (m, k) {
      var a = s.nodes[m.i], b = s.nodes[m.j], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      var F = opts.femOverride ? [opts.femOverride[2 * k], opts.femOverride[2 * k + 1]] : fem(L, m.loads);
      var relI = opts.modified && s.joint[m.i] === 'pinEnd', relJ = opts.modified && s.joint[m.j] === 'pinEnd';
      var I = m.I || 1;
      /* đầu i */
      ends.push({ m: k, node: m.i, far: 2 * k + 1, name: s.names[m.i] + s.names[m.j], L: L,
        K: relJ ? 3 * I / L : 4 * I / L, cofIn: relI ? 0 : 0.5, F: F[0], released: relI });
      ends.push({ m: k, node: m.j, far: 2 * k, name: s.names[m.j] + s.names[m.i], L: L,
        K: relI ? 3 * I / L : 4 * I / L, cofIn: relJ ? 0 : 0.5, F: F[1], released: relJ });
      if (s.joint[m.j] === 'cant') {          // công xôn tĩnh định: độ cứng 0, mômen đầu thanh tính trực tiếp
        var Mc = 0; (m.loads || []).forEach(function (q) { Mc += q.t === 'w' ? q.w * L * L / 2 : q.P * q.a; });
        var ei = ends[2 * k], ej = ends[2 * k + 1];
        ei.K = 0; ei.cofIn = 0; ei.F = opts.femOverride ? ei.F : Mc; ej.K = 0; ej.F = 0; ej.released = true; ej.cofIn = 0; ei.cant = true;
        return;
      }
      if (relJ && !opts.femOverride) { ends[2 * k].F = F[0] - F[1] / 2; ends[2 * k + 1].F = 0; }
      if (relI && !opts.femOverride) { ends[2 * k + 1].F = F[1] - F[0] / 2; ends[2 * k].F = 0; }
    });
    /* cofIn: hệ số truyền từ đầu xa sang đầu này (1/2; bằng 0 nếu đầu này đã được thả khớp) */
    var balanced = [];
    for (var n = 0; n < nn; n++) {
      var t = s.joint[n], at = ends.filter(function (e) { return e.node === n; });
      var rel = at.length && at.every(function (e) { return e.released; });
      var bal = t === 'free' || (t === 'pinEnd' && !rel);
      var sumK = at.reduce(function (q, e) { return q + (e.released ? 0 : e.K); }, 0);
      at.forEach(function (e) { e.DF = bal && !e.released ? e.K / sumK : 0; });
      balanced.push(bal);
    }
    var T = { s: s, ends: ends, balanced: balanced, rows: [{ kind: 'F', label: 'Mômen ngàm', v: ends.map(function (e) { return e.F; }) }], Mext: s.Mext || [], phase: 'bal', cycle: 0 };
    return T;
  };
  MD.sum = function (T) {
    var t = T.ends.map(function () { return 0; });
    T.rows.forEach(function (r) { r.v.forEach(function (x, i) { t[i] += x; }); });
    return t;
  };
  /* Một nửa bước: cân bằng các nút (kind 'B') hoặc truyền (kind 'C'). Trả về độ lớn lớn nhất của dòng vừa thêm. */
  MD.step = function (T) {
    var ends = T.ends, v = ends.map(function () { return 0; }), big = 0;
    if (T.phase === 'bal') {
      var cur = MD.sum(T);
      T.cycle++;
      T.balanced.forEach(function (bal, n) {
        if (!bal) return;
        var U = -(T.Mext[n] || 0);
        ends.forEach(function (e, i) { if (e.node === n) U += cur[i]; });
        ends.forEach(function (e, i) { if (e.node === n) v[i] = -e.DF * U; });
      });
      T.rows.push({ kind: 'B', label: 'Cân bằng ' + T.cycle, v: v });
      T.phase = 'co';
    } else {
      var last = T.rows[T.rows.length - 1].v;
      ends.forEach(function (e, i) { v[i] = e.cofIn * last[e.far]; });
      T.rows.push({ kind: 'C', label: 'Truyền ' + T.cycle, v: v });
      T.phase = 'bal';
    }
    v.forEach(function (x) { big = Math.max(big, Math.abs(x)); });
    return big;
  };
  MD.run = function (T, tol, maxHalf) {
    tol = tol || 0.005; maxHalf = maxHalf || 200;
    for (var k = 0; k < maxHalf; k++) { var b = MD.step(T); if (b < tol && T.phase === 'bal') break; }
  };
  /* Bảng HTML. exact: mảng mômen chính xác theo thứ tự ends (có thể null). maxRows: số dòng cuối hiển thị */
  MD.table = function (T, exact, opts) {
    opts = opts || {};
    var f = GeoWidget.fmt, s = T.s, ends = T.ends, cols = [];
    s.nodes.forEach(function (p, n) { ends.forEach(function (e, i) { if (e.node === n) cols.push(i); }); });
    var h = '<table class="so-lieu md-table" style="margin:.3em 0;font-size:13.5px;min-width:' + (90 + 62 * cols.length) + 'px"><tr><th>Nút</th>';
    var groups = [];
    cols.forEach(function (i) { var n = ends[i].node; if (!groups.length || groups[groups.length - 1].n !== n) groups.push({ n: n, c: 0 }); groups[groups.length - 1].c++; });
    groups.forEach(function (g) { h += '<th colspan="' + g.c + '">' + s.names[g.n] + '</th>'; });
    h += '</tr><tr><th>Đầu thanh</th>' + cols.map(function (i) { return '<th>' + ends[i].name + '</th>'; }).join('') + '</tr>';
    h += '<tr><td>Hệ số phân phối</td>' + cols.map(function (i) { var e = ends[i]; return '<td>' + (T.balanced[e.node] && !e.released ? f(e.DF, 3) : (e.released ? 'thả' : '0')) + '</td>'; }).join('') + '</tr>';
    var rows = T.rows, skip = opts.maxRows && rows.length > opts.maxRows + 1 ? rows.length - opts.maxRows : 0;
    rows.forEach(function (r, k) {
      if (k > 0 && k < skip) { if (k === 1) h += '<tr><td colspan="' + (cols.length + 1) + '" style="color:var(--muted)">… ' + (skip - 1) + ' dòng đầu đã thu gọn …</td></tr>'; return; }
      var last = k === rows.length - 1 && k > 0;
      h += '<tr' + (last ? ' style="background:var(--accent-soft)"' : '') + '><td>' + r.label + '</td>' + cols.map(function (i) {
        var x = r.v[i]; return '<td' + (r.kind === 'B' ? ' style="color:var(--accent)"' : '') + '>' + (Math.abs(x) < 5e-4 ? '0' : f(x, 2)) + '</td>'; }).join('') + '</tr>';
    });
    var tot = MD.sum(T);
    h += '<tr style="font-weight:700;border-top:2px solid var(--border)"><td>Tổng</td>' + cols.map(function (i) { return '<td>' + f(tot[i], 2) + '</td>'; }).join('') + '</tr>';
    if (exact) h += '<tr><td>Chính xác (bộ giải)</td>' + cols.map(function (i) { return '<td style="color:var(--muted)">' + f(exact[i], 2) + '</td>'; }).join('') + '</tr>';
    return h + '</table>';
  };
  /* Mômen đầu thanh chính xác từ bộ giải độ cứng, theo thứ tự ends */
  MD.exact = function (res) {
    var out = [];
    res.mem.forEach(function (o) { out.push(o.f[2], o.f[5]); });
    return out;
  };
  MD.maxErr = function (T, exact) {
    var t = MD.sum(T), e = 0;
    t.forEach(function (x, i) { e = Math.max(e, Math.abs(x - exact[i])); });
    return e;
  };
  /* Vẽ biểu đồ mômen gần đúng từ mômen đầu thanh hiện tại (đường liền) và chính xác (nét đứt).
     endM: mômen đầu thanh theo thứ tự ends; s: mô hình; sc: tỉ lệ (đơn vị vẽ / kN·m) */
  MD.drawM = function (board, C, s, endM, sc, opts) {
    opts = opts || {};
    s.members.forEach(function (m, k) {
      var a = s.nodes[m.i], b = s.nodes[m.j], L = Math.hypot(b[0] - a[0], b[1] - a[1]), c = (b[0] - a[0]) / L, sn = (b[1] - a[1]) / L;
      var nx = -sn, ny = c, xs = [], ys = [], poly = [[a[0], a[1]]];
      for (var q = 0; q <= 48; q++) {
        var x = L * q / 48, M0 = 0;
        (m.loads || []).forEach(function (ld) {
          if (ld.t === 'w') M0 += ld.w * x * (L - x) / 2;
          else if (ld.t === 'P') M0 += x <= ld.a ? ld.P * (L - ld.a) * x / L : ld.P * ld.a * (L - x) / L;
        });
        var M = -endM[2 * k] * (1 - x / L) + endM[2 * k + 1] * x / L + M0;
        var px = a[0] + c * x - nx * M * sc, py = a[1] + sn * x - ny * M * sc;
        xs.push(px); ys.push(py); poly.push([px, py]);
      }
      poly.push([b[0], b[1]]);
      if (opts.dash) board.create('curve', [xs, ys], { strokeColor: opts.color || C.muted, strokeWidth: 1.5, dash: 2, fixed: true, highlight: false });
      else {
        board.create('polygon', poly, { fixed: true, highlight: false, fillColor: C.fillBlue, fillOpacity: 1, withLines: false, vertices: { visible: false } });
        board.create('curve', [xs, ys], { strokeColor: opts.color || C.blue, strokeWidth: 2, fixed: true, highlight: false });
      }
    });
  };
  MD.fit = function (B, bb) {
    if (!B || !B.board) return;
    var r = B.board.canvasWidth || 600, s = B.board.canvasHeight || 400, l = bb[2] - bb[0], h = bb[1] - bb[3], b = bb.slice();
    if (h / l < s / r) { var nh = l * s / r, e = (nh - h) / 2; b[1] += e; b[3] -= e; }
    else { var nl = h * r / s, g = (nl - l) / 2; b[0] -= g; b[2] += g; }
    B.board.setBoundingBox(b, true);
  };
  MD.panel = function (ui) {
    var d = document.createElement('div');
    d.style.cssText = 'padding:10px 16px 12px;border-top:1px solid var(--border);font-size:15px;line-height:1.5;overflow-x:auto';
    ui.el.appendChild(d);
    return d;
  };
  /* Mô hình cho bộ giải độ cứng từ mô hình phân phối (loads → Pm/w theo trục cục bộ) */
  MD.frameModel = function (s, EI) {
    var sup = [];
    s.joint.forEach(function (t, n) {
      var sp = s.sup && s.sup[n];
      if (sp) { sup.push(Object.assign({ n: n }, sp)); return; }
      if (t === 'fixed') sup.push({ n: n, type: 'fixed', dir: s.dir && s.dir[n] || [0, -1] });
      else if (t === 'pinEnd') sup.push({ n: n, type: s.vertical ? 'pin' : 'roller' });
    });
    var loads = [];
    s.members.forEach(function (m, k) {
      (m.loads || []).forEach(function (q) {
        if (q.t === 'w') loads.push({ t: 'w', m: k, w: -q.w });
        else if (q.t === 'P') loads.push({ t: 'Pm', m: k, a: q.a, P: -q.P });
      });
    });
    (s.nodeLoads || []).forEach(function (l) { loads.push(l); });
    return { nodes: s.nodes, members: s.members.map(function (m) { return { i: m.i, j: m.j, EI: (m.I || 1) * EI }; }), supports: sup.concat(s.extraSup || []), loads: loads, EI: EI, EA: 1e10 };
  };
})();

/* Widget bảng phân phối mômen dùng chung (bài 12.2, 12.3): chọn bài toán mẫu, bấm "Phân phối bước tiếp" để
   chạy từng nửa vòng (cân bằng nút / truyền), so với kết quả chính xác của bộ giải độ cứng. */
(function () {
  'use strict';
  var MD = GeoWidget.MD;
  MD.widget = function (ui, el, presets, opt) {
    opt = opt || {};
    var f = GeoWidget.fmt, EI = 20000;
    var st = { p: 0, mod: opt.modified != null ? opt.modified : false }, T = null, ex = null, s = null, mod = null, res = null;
    var sel = ui.select({ label: 'Bài toán', value: '0', options: presets.map(function (p, i) { return [String(i), p.title]; }), onChange: function (v) { st.p = +v; reset(); } });
    var chk = ui.checkbox('Dùng độ cứng hiệu chỉnh 3EI/L cho nhịp có đầu khớp ngoài cùng', st.mod, function (v) { st.mod = v; reset(); });
    var row = ui.row();
    ui.button(row, 'Phân phối bước tiếp ▶', function () { MD.step(T); redraw(); }, 'btn');
    ui.button(row, 'Chạy đến hội tụ ⏩', function () { MD.run(T, 0.005); redraw(); }, 'btn secondary');
    ui.button(row, '↺ Làm lại', function () { reset(); }, 'btn secondary');
    var out = ui.readout([['ph', 'Bước kế tiếp'], ['er', 'Sai lệch lớn nhất so với chính xác'], ['nb', 'Mômen không cân bằng lớn nhất']]);
    var panel = MD.panel(ui), B = null;
    function reset() {
      s = presets[st.p].s;
      T = MD.setup(s, { modified: st.mod });
      mod = MD.frameModel(s, EI); res = GeoWidget.Frame.solve(mod); ex = MD.exact(res);
      redraw();
    }
    function unbalanced() {
      var cur = MD.sum(T), big = 0;
      T.balanced.forEach(function (bal, n) { if (!bal) return; var U = -(T.Mext[n] || 0); T.ends.forEach(function (e, i) { if (e.node === n) U += cur[i]; }); big = Math.max(big, Math.abs(U)); });
      return big;
    }
    function redraw() {
      var nb = unbalanced();
      out('ph', T.phase === 'bal' ? 'Cân bằng các nút (vòng ' + (T.cycle + 1) + ')' : 'Truyền mômen sang đầu xa (vòng ' + T.cycle + ')');
      out('er', f(MD.maxErr(T, ex), 3) + ' kN·m');
      out('nb', f(nb, 3) + ' kN·m' + (nb < 0.01 && T.phase === 'bal' ? ' ✓ đã cân bằng' : ''));
      panel.innerHTML = (presets[st.p].note ? '<div style="margin-bottom:4px">' + presets[st.p].note + '</div>' : '') + MD.table(T, ex, { maxRows: 12 }) +
        '<span style="color:var(--muted);font-size:13.5px">Dòng xanh: mômen cân bằng (−hệ số phân phối × mômen không cân bằng). Dòng "Truyền": một nửa mômen cân bằng ở đầu kia của thanh.</span>';
      var bb = presets[st.p].bb, W = bb[2] - bb[0];
      if (!B) B = GeoWidget.board2d(ui, { bbox: bb, axis: false, grid: false, ratio: opt.ratio || 0.5, maxH: 420, hint: 'Đường liền: mômen theo bảng hiện tại · nét đứt: kết quả chính xác · M vẽ về phía thớ căng', aria: 'Kết cấu và biểu đồ mômen trong quá trình phân phối' });
      if (B) {
        var cur = MD.sum(T), big = 1;
        ex.forEach(function (x) { big = Math.max(big, Math.abs(x)); });
        s.members.forEach(function (m) { (m.loads || []).forEach(function (q) { var L = Math.hypot(s.nodes[m.j][0] - s.nodes[m.i][0], s.nodes[m.j][1] - s.nodes[m.i][1]); big = Math.max(big, q.t === 'w' ? q.w * L * L / 8 : q.P * L / 4); }); });
        var sc = 0.1 * W / big;
        B.build(function (board, C) {
          MD.drawM(board, C, s, cur, sc, {});
          MD.drawM(board, C, s, ex, sc, { dash: true, color: C.orange });
          GeoWidget.drawFrame(board, C, mod, res, { size: W / 40, diagram: 'none', showReactions: false, labels: s.names, labelOff: presets[st.p].labelOff });
        });
        MD.fit(B, bb);
      }
      el.__st = { T: T, ex: ex, err: MD.maxErr(T, ex) };
    }
    reset();
    el.__debug = function () { return el.__st; };
    return { sel: sel, chk: chk };
  };
})();
