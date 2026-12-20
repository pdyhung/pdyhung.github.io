/* ch03__lib.js — Tiện ích riêng của Chương 3 (dàn phẳng): sinh hình học các dạng dàn thường gặp, đặt tên nút, vẽ dàn.
   GeoWidget.ch03.truss(type, n, a, h) → { nodes, members: [[i,j],…], bottom: [chỉ số nút biên dưới], top: [chỉ số nút biên trên], kind: [...] }
     type: 'pratt' | 'howe' | 'warren' | 'mai' (dàn mái tam giác) | 'pratt_nghieng' (dàn Pratt có thanh đầu xiên)
   kind[m]: 'duoi' (biên dưới), 'tren' (biên trên), 'dung' (thanh đứng), 'xien' (thanh xiên) */
(function () {
  'use strict';
  var LET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  function name(i) { return i < 26 ? LET[i] : LET[i % 26] + Math.floor(i / 26); }

  function truss(type, n, a, h) {
    var nodes = [], mem = [], kind = [], bottom = [], top = [];
    function add(i, j, k) { mem.push([i, j]); kind.push(k); }
    var i;
    for (i = 0; i <= n; i++) { nodes.push([i * a, 0]); bottom.push(i); }
    if (type === 'warren') {
      for (i = 0; i < n; i++) { nodes.push([(i + 0.5) * a, h]); top.push(n + 1 + i); }
      for (i = 0; i < n; i++) add(i, i + 1, 'duoi');
      for (i = 0; i < n - 1; i++) add(n + 1 + i, n + 2 + i, 'tren');
      for (i = 0; i < n; i++) { add(i, n + 1 + i, 'xien'); add(n + 1 + i, i + 1, 'xien'); }
    } else if (type === 'mai') {
      var half = n / 2;
      for (i = 1; i < n; i++) { nodes.push([i * a, h * (1 - Math.abs(i - half) / half)]); top.push(n + i); }
      var T = function (k) { return k === 0 ? 0 : k === n ? n : n + k; };
      for (i = 0; i < n; i++) add(i, i + 1, 'duoi');
      for (i = 0; i < n; i++) add(T(i), T(i + 1), 'tren');
      for (i = 1; i < n; i++) add(i, n + i, 'dung');
      for (i = 1; i < n - 1; i++) { if (i < half) add(n + i, i + 1, 'xien'); else add(i, n + i + 1, 'xien'); }
    } else if (type === 'pratt_nghieng') {
      for (i = 1; i < n; i++) { nodes.push([i * a, h]); top.push(n + i); }
      var Tq = function (k) { return n + k; };
      for (i = 0; i < n; i++) add(i, i + 1, 'duoi');
      for (i = 1; i < n - 1; i++) add(Tq(i), Tq(i + 1), 'tren');
      add(0, Tq(1), 'xien'); add(n, Tq(n - 1), 'xien');
      for (i = 1; i < n; i++) add(i, Tq(i), 'dung');
      for (i = 1; i < n - 1; i++) { if (i < n / 2) add(Tq(i), i + 1, 'xien'); else add(i, Tq(i + 1), 'xien'); }
    } else {   // pratt | howe chữ nhật, có thanh đứng ở đầu dàn
      for (i = 0; i <= n; i++) { nodes.push([i * a, h]); top.push(n + 1 + i); }
      var Tt = function (k) { return n + 1 + k; };
      for (i = 0; i < n; i++) add(i, i + 1, 'duoi');
      for (i = 0; i < n; i++) add(Tt(i), Tt(i + 1), 'tren');
      for (i = 0; i <= n; i++) add(i, Tt(i), 'dung');
      for (i = 0; i < n; i++) {
        var left = i < n / 2;
        if (type === 'pratt') { if (left) add(Tt(i), i + 1, 'xien'); else add(i, Tt(i + 1), 'xien'); }
        else { if (left) add(i, Tt(i + 1), 'xien'); else add(Tt(i), i + 1, 'xien'); }
      }
    }
    return { nodes: nodes, members: mem, kind: kind, bottom: bottom, top: top, n: n, a: a, h: h, type: type };
  }

  /* Mô hình cho bộ giải: gối cố định ở nút 0, gối di động ở nút n; tải: [{n, Fy}] */
  function model(t, loads, EA) {
    return {
      nodes: t.nodes, members: t.members.map(function (m) { return { i: m[0], j: m[1], type: 'truss' }; }),
      supports: [{ n: 0, type: 'pin' }, { n: t.n, type: 'roller' }],
      loads: loads.map(function (l) { return { t: 'P', n: l.n, Fx: l.Fx || 0, Fy: l.Fy || 0 }; }), EA: EA || 1e6
    };
  }

  /* Tên thanh theo tên hai nút, ví dụ "BC" */
  function mname(t, m) { var mm = t.members[m]; return name(mm[0]) + name(mm[1]); }

  /* Vẽ dàn: như GeoWidget.drawFrame nhưng lực ở nút biên dưới vẽ treo phía dưới nút (không cắt qua thanh),
     nhãn nút tự đặt: nút trên ghi phía trên, nút dưới ghi phía dưới, nút gối ghi lệch sang ngoài. */
  function draw(board, C, model, res, o) {
    o = o || {};
    var sz = o.size || 0.45, nodes = model.nodes, ymin = Math.min.apply(null, nodes.map(function (p) { return p[1]; }));
    var xs = nodes.map(function (p) { return p[0]; }), xmid = (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2;
    var sup = {}; (model.supports || []).forEach(function (s) { sup[s.n] = 1; });
    var labels = o.labels || nodes.map(function (p, i) { return name(i); });
    var topLoad = {}; (model.loads || []).forEach(function (l) { if (l.Fy < 0 && nodes[l.n][1] > ymin + 1e-6) topLoad[l.n] = 1; });
    var off = nodes.map(function (p, i) {
      if (sup[i]) return [p[0] < xmid ? -1.3 : 1.3, 0.55];
      if (topLoad[i]) return [-0.9, 0.75];
      return p[1] > ymin + 1e-6 ? [0, 0.95] : [-0.75, -0.95];
    });
    var noLoad = Object.assign({}, model, { loads: [] });
    GeoWidget.drawFrame(board, C, noLoad, res, { size: sz, diagram: o.diagram || 'N', showReactions: o.showReactions, values: o.values, labels: labels, labelOff: o.labelOff || off, showLoads: false });
    var M = GeoWidget.mech(board, C), mx = 0;
    (model.loads || []).forEach(function (l) { mx = Math.max(mx, Math.abs(l.Fy || 0), Math.abs(l.Fx || 0)); });
    (model.loads || []).forEach(function (l, k) {
      if (l.t !== 'P' || !l.Fy) return;
      var p = nodes[l.n], len = sz * (2.2 + 1.6 * Math.abs(l.Fy) / (mx || 1)), down = l.Fy < 0, below = p[1] <= ymin + 1e-6;
      var a, b;
      if (below && down) { a = [p[0], p[1] - sz * 0.25]; b = [p[0], p[1] - sz * 0.25 - len]; }
      else if (down) { a = [p[0], p[1] + sz * 0.25 + len]; b = [p[0], p[1] + sz * 0.25]; }
      else { a = [p[0], p[1] - sz * 0.25 - len]; b = [p[0], p[1] - sz * 0.25]; }
      M.force(a, b, null, { color: C.red, width: 2.5 });
      var t = below && down ? b : a;
      M.text([t[0] + sz * 0.9, t[1] + (below && down ? sz * 0.3 : -sz * 0.3)], GeoWidget.fmt(Math.abs(l.Fy), 0), { color: C.red, size: 12 });
    });
  }

  /* Nới khung nhìn cho đúng tỉ lệ khung vẽ để setBoundingBox (giữ tỉ lệ) không cắt mất hai bên, rồi vẽ lại */
  function view(ui, B, bb, ratio, maxH, drawFn) {
    if (!B) return;
    var W = (B.board && B.board.canvasWidth) || ui.stage.clientWidth || 600;
    var H = (B.board && B.board.canvasHeight) || Math.max(320, Math.min(maxH || 520, Math.round(W * (ratio || 0.72))));
    var w = bb[2] - bb[0], h = bb[1] - bb[3], a = W / H, f;
    if (w / h > a) { var d = (w / a - h) / 2; f = [bb[0], bb[1] + d, bb[2], bb[3] - d]; }
    else { var e = (h * a - w) / 2; f = [bb[0] - e, bb[1], bb[2] + e, bb[3]]; }
    if (B.board) B.board.setBoundingBox(f, true); else B.bbox = f;
    B.build(drawFn);
  }

  GeoWidget.ch03 = { truss: truss, model: model, name: name, mname: mname, draw: draw, view: view };
})();
