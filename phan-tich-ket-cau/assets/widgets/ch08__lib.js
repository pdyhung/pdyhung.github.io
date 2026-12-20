/* ch08__lib.js — Dầm một trục (x từ 0 đến L) giải bằng GeoWidget.Frame.solve, kèm hàm M(x), θ(x), v(x) tích phân chính xác
   trong từng thanh từ chuyển vị đầu thanh. Dùng cho chương 8 (chuyển vị: phương pháp hình học).
   def = { L, EI, sup: [[x, 'pin'|'roller'|'fixed']], hinge: [x], loads: [
             {t:'P', x, P}           lực tập trung, P > 0 hướng xuống
             {t:'w', a, b, w, w2}     tải phân bố hướng xuống (hình thang nếu có w2), từ a tới b
             {t:'C', x, M}            ngẫu lực tập trung, M > 0 ngược chiều kim đồng hồ ],
           extra: [x], n: số đoạn chia đều thêm (tuỳ chọn) }
   v > 0 hướng lên, θ > 0 ngược chiều kim đồng hồ, M > 0 căng thớ dưới. */
(function () {
  'use strict';
  var GW = window.GeoWidget || (window.GeoWidget = {});
  function uniq(a) { a.sort(function (p, q) { return p - q; }); var o = []; a.forEach(function (x) { if (!o.length || x - o[o.length - 1] > 1e-9) o.push(x); }); return o; }

  function beam(def) {
    var L = def.L, pts = [0, L];
    (def.sup || []).forEach(function (s) { pts.push(s[0]); });
    (def.hinge || []).forEach(function (x) { pts.push(x); });
    (def.extra || []).forEach(function (x) { if (x > 0 && x < L) pts.push(x); });
    (def.loads || []).forEach(function (l) { if (l.t === 'P' || l.t === 'C') pts.push(l.x); else { pts.push(l.a); pts.push(l.b); } });
    if (def.n) for (var i = 1; i < def.n; i++) pts.push(L * i / def.n);
    pts = uniq(pts.filter(function (x) { return x >= -1e-12 && x <= L + 1e-12; }).map(function (x) { return Math.max(0, Math.min(L, x)); }));
    var nodes = pts.map(function (x) { return [x, 0]; }), idx = function (x) { var k = 0, d = 1e9; pts.forEach(function (p, i) { if (Math.abs(p - x) < d) { d = Math.abs(p - x); k = i; } }); return k; };
    var members = [];
    for (i = 0; i < pts.length - 1; i++) members.push({ i: i, j: i + 1, EI: def.EI, EA: 1e9, hinge: [false, false] });
    (def.hinge || []).forEach(function (x) { var k = idx(x); if (k > 0) members[k - 1].hinge[1] = true; });
    var supports = (def.sup || []).map(function (s) {
      var k = idx(s[0]), o = { n: k, type: s[1] };
      if (s[1] === 'fixed') o.dir = k === 0 ? [-1, 0] : [1, 0];
      return o;
    });
    if (!supports.some(function (s) { return s.type !== 'roller'; })) supports.push({ n: 0, type: 'rollerX', ux: 1, uy: 0 });
    var loads = [];
    (def.loads || []).forEach(function (l) {
      if (l.t === 'P') loads.push({ t: 'P', n: idx(l.x), Fy: -l.P, label: l.label });
      else if (l.t === 'C') loads.push({ t: 'P', n: idx(l.x), Mz: l.M, label: l.label });
      else {
        var w2 = l.w2 != null ? l.w2 : l.w, f = function (x) { return l.w + (w2 - l.w) * (x - l.a) / ((l.b - l.a) || 1); };
        members.forEach(function (m, mi) {
          var x1 = pts[m.i], x2 = pts[m.j], a = Math.max(x1, l.a), b = Math.min(x2, l.b);
          if (b - a < 1e-12) return;
          loads.push({ t: 'w', m: mi, a: a - x1, b: b - x1, w: -f(a), w2: -f(b), label: l.label });
        });
      }
    });
    var model = { nodes: nodes, members: members, supports: supports, loads: loads, EI: def.EI, EA: 1e9 };
    var res = GW.Frame.solve(model);
    var out = { def: def, model: model, res: res, pts: pts, L: L, ok: res.ok };
    if (!res.ok) return out;
    /* tích phân trong từng thanh: θ = θ_i + ∫M/EI, v = v_i + ∫θ */
    var tabs = res.mem.map(function (o) {
      var n = 160, h = o.L / n, xs = [0], th = [o.dl[2]], v = [o.dl[1]], Ms = [o.M(0)];
      for (var k = 1; k <= n; k++) {
        var x = k * h, m = o.M(x), mm = o.M(x - h / 2);
        Ms.push(m);
        th.push(th[k - 1] + (Ms[k - 1] + 4 * mm + m) / 6 * h / o.EI);
        var tm = th[k - 1] + (Ms[k - 1] + mm) / 2 * (h / 2) / o.EI * 1;   // xấp xỉ θ ở giữa bước
        v.push(v[k - 1] + (th[k - 1] + 4 * tm + th[k]) / 6 * h);
        xs.push(x);
      }
      return { xs: xs, th: th, v: v, h: h, n: n };
    });
    function find(x) {
      x = Math.max(0, Math.min(L, x));
      for (var k = 0; k < res.mem.length; k++) { var x1 = pts[k], x2 = pts[k + 1]; if (x <= x2 + 1e-12 || k === res.mem.length - 1) return [k, x - x1]; }
    }
    function interp(t, arr, s) { var i = Math.min(t.n - 1, Math.floor(s / t.h)), f = (s - i * t.h) / t.h; return arr[i] + (arr[i + 1] - arr[i]) * f; }
    out.M = function (x) { var f = find(x); return res.mem[f[0]].M(f[1]); };
    out.V = function (x) { var f = find(x); return res.mem[f[0]].V(f[1]); };
    out.th = function (x) { var f = find(x); return interp(tabs[f[0]], tabs[f[0]].th, f[1]); };
    out.v = function (x) { var f = find(x); return interp(tabs[f[0]], tabs[f[0]].v, f[1]); };
    /* thêm: giá trị ngay bên trái/phải của một điểm (để thấy góc gãy tại khớp) */
    out.thL = function (x) { return out.th(x - 1e-9); };
    out.thR = function (x) { var f = find(x + 1e-9); return interp(tabs[f[0]], tabs[f[0]].th, f[1]); };
    out.sample = function (fn, n) { n = n || 200; var a = []; for (var k = 0; k <= n; k++) { var x = L * k / n; a.push([x, out[fn](x)]); } pts.forEach(function (p) { a.push([p, out[fn](p)]); }); a.sort(function (p, q) { return p[0] - q[0]; }); return a; };
    return out;
  }

  /* Vẽ gối, khớp, tải của dầm đặt tại cao độ y0 (đơn vị bản vẽ), tỷ lệ ngang sx */
  function drawBeam(board, C, def, y0, sx, sz, o) {
    o = o || {};
    var M = GW.mech(board, C), X = function (x) { return x * sx; };
    M.line([X(0), y0], [X(def.L), y0], { color: o.color || C.text, width: 4, dash: o.dash || 0 });
    (def.sup || []).forEach(function (s) {
      var p = [X(s[0]), y0];
      if (s[1] === 'pin') M.pin(p, sz); else if (s[1] === 'roller') M.roller(p, sz);
      else if (s[1] === 'fixed') { var d = s[0] < def.L / 2 ? -1 : 1; M.hatch([p[0], y0 - sz * 1.6], [p[0], y0 + sz * 1.6], [d, 0], sz * 0.7, 7); }
    });
    (def.hinge || []).forEach(function (x) { M.dot([X(x), y0], { size: 4.5, color: C.text, fill: C.bg }); });
    if (o.loads === false) return;
    (def.loads || []).forEach(function (l) {
      if (l.t === 'P') M.force([X(l.x), y0 + sz * 4.2], [X(l.x), y0 + sz * 0.3], l.label || (GW.fmt(l.P, 0) + ' kN'), { labelAt: [X(l.x) + sz * 1.6, y0 + sz * 3.8], fontSize: 13 });
      else if (l.t === 'C') M.text([X(l.x), y0 + sz * 2.2], (l.M > 0 ? '↺ ' : '↻ ') + (l.label || GW.fmt(Math.abs(l.M), 0) + ' kN·m'), { color: C.red, size: 14 });
      else {
        var n = Math.max(2, Math.round((l.b - l.a) * sx / (sz * 1.8))), w2 = l.w2 != null ? l.w2 : l.w, wm = Math.max(Math.abs(l.w), Math.abs(w2)) || 1, top = [];
        for (var k = 0; k <= n; k++) {
          var x = l.a + (l.b - l.a) * k / n, w = l.w + (w2 - l.w) * k / n, hh = sz * (0.8 + 2 * Math.abs(w) / wm);
          top.push([X(x), y0 + hh + sz * 0.15]);
          if (Math.abs(w) > 1e-9) board.create('arrow', [[X(x), y0 + hh + sz * 0.15], [X(x), y0 + sz * 0.15]], { fixed: true, highlight: false, strokeColor: C.red, strokeWidth: 1.4, lastArrow: { type: 2, size: 3 } });
        }
        board.create('curve', [top.map(function (p) { return p[0]; }), top.map(function (p) { return p[1]; })], { strokeColor: C.red, strokeWidth: 1.4, fixed: true, highlight: false });
        M.text([X((l.a + l.b) / 2), y0 + sz * 4.2], l.label || (GW.fmt(l.w, 1) + (w2 !== l.w ? '…' + GW.fmt(w2, 1) : '') + ' kN/m'), { color: C.red, size: 13 });
      }
    });
  }

  GW.ch08 = { beam: beam, drawBeam: drawBeam };
})();
