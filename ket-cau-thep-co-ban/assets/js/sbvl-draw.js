/* sbvl-draw.js — Tiện ích vẽ cơ học trên bảng JSXGraph (mũi tên lực, gối, ngàm, đường kích thước, thang màu ứng suất).
   Dùng trong hàm vẽ của board2d: var M = GeoWidget.mech(board, C); M.force([x,y],[x2,y2], 'P'); … */
(function () {
  'use strict';
  function fixed(o) { return Object.assign({ fixed: true, highlight: false, withLabel: false }, o || {}); }

  GeoWidget.mech = function (board, C) {
    var M = {};
    /* Mũi tên lực từ a tới b (đầu mũi tên ở b) */
    M.force = function (a, b, label, o) {
      o = o || {};
      var col = o.color || C.red;
      board.create('arrow', [a, b], fixed({ strokeColor: col, strokeWidth: o.width || 3, lastArrow: { type: 2, size: 5 } }));
      if (label) {
        var t = o.labelAt || [a[0] + (o.lx || 0), a[1] + (o.ly || 0)];
        board.create('text', [t[0], t[1], label], fixed({ color: col, fontSize: o.fontSize || 15, anchorX: o.anchorX || 'middle', anchorY: o.anchorY || 'middle', useKatex: false, parse: false }));
      }
    };
    M.line = function (a, b, o) {
      o = o || {};
      return board.create('segment', [a, b], fixed({ strokeColor: o.color || C.text, strokeWidth: o.width || 2, dash: o.dash || 0 }));
    };
    M.poly = function (pts, o) {
      o = o || {};
      return board.create('polygon', pts, fixed({ fillColor: o.fill || C.fillBlue, fillOpacity: o.opacity != null ? o.opacity : 1,
        borders: { strokeColor: o.color || C.text, strokeWidth: o.width != null ? o.width : 1.5, fixed: true, highlight: false },
        vertices: { visible: false, fixed: true } }));
    };
    M.text = function (p, s, o) {
      o = o || {};
      return board.create('text', [p[0], p[1], s], fixed({ color: o.color || C.text, fontSize: o.size || 14, anchorX: o.ax || 'middle', anchorY: o.ay || 'middle', parse: false }));
    };
    M.dot = function (p, o) {
      o = o || {};
      return board.create('point', p, fixed({ size: o.size || 3, strokeColor: o.color || C.text, fillColor: o.fill || o.color || C.text, name: '' }));
    };
    /* Gạch chéo dọc theo đoạn a–b, phía "side" (vector pháp tuyến đơn vị), dài h */
    M.hatch = function (a, b, side, h, n, o) {
      o = o || {}; n = n || 8;
      M.line(a, b, { color: o.color || C.text, width: 2.5 });
      for (var i = 0; i <= n; i++) {
        var t = i / n, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t;
        var dx = (b[0] - a[0]) / n * 0.7, dy = (b[1] - a[1]) / n * 0.7;
        M.line([x, y], [x + side[0] * h - dx, y + side[1] * h - dy], { color: o.color || C.muted, width: 1.2 });
      }
    };
    /* Gối cố định (chốt) tại p, tam giác hướng xuống */
    M.pin = function (p, s, o) {
      s = s || 0.4; o = o || {};
      M.poly([[p[0], p[1]], [p[0] - s, p[1] - s * 1.3], [p[0] + s, p[1] - s * 1.3]], { fill: C.bg, color: C.text });
      M.hatch([p[0] - s * 1.4, p[1] - s * 1.3], [p[0] + s * 1.4, p[1] - s * 1.3], [0, -1], s * 0.5, 6);
      M.dot(p, { size: 3, fill: C.bg });
    };
    M.roller = function (p, s) {
      s = s || 0.4;
      M.poly([[p[0], p[1]], [p[0] - s, p[1] - s * 1.1], [p[0] + s, p[1] - s * 1.1]], { fill: C.bg, color: C.text });
      board.create('circle', [[p[0] - s * 0.5, p[1] - s * 1.3], s * 0.2], fixed({ strokeColor: C.text, fillColor: C.bg, strokeWidth: 1.5 }));
      board.create('circle', [[p[0] + s * 0.5, p[1] - s * 1.3], s * 0.2], fixed({ strokeColor: C.text, fillColor: C.bg, strokeWidth: 1.5 }));
      M.hatch([p[0] - s * 1.4, p[1] - s * 1.5], [p[0] + s * 1.4, p[1] - s * 1.5], [0, -1], s * 0.5, 6);
    };
    /* Đường kích thước giữa a và b, đẩy ra theo pháp tuyến "off" */
    M.dim = function (a, b, label, off, o) {
      o = o || {}; off = off || [0, -0.5];
      var A = [a[0] + off[0], a[1] + off[1]], B = [b[0] + off[0], b[1] + off[1]], col = o.color || C.muted;
      M.line(a, A, { color: col, width: 1, dash: 2 }); M.line(b, B, { color: col, width: 1, dash: 2 });
      board.create('arrow', [A, B], fixed({ strokeColor: col, strokeWidth: 1.3, firstArrow: { type: 2, size: 4 }, lastArrow: { type: 2, size: 4 } }));
      var m = [(A[0] + B[0]) / 2 + (o.tx || 0), (A[1] + B[1]) / 2 + (o.ty != null ? o.ty : 0.25)];
      M.text(m, label, { color: col, size: o.size || 13 });
    };
    /* Thang màu: v trong [-1, 1] → xanh (nén) … xám … đỏ cam (kéo) */
    M.heat = function (v) {
      v = Math.max(-1, Math.min(1, v));
      var a = Math.abs(v), base = C.dark ? [70, 76, 88] : [214, 214, 210];
      var tgt = v >= 0 ? (C.dark ? [255, 120, 60] : [232, 89, 12]) : (C.dark ? [91, 157, 255] : [31, 111, 235]);
      var c = base.map(function (b, i) { return Math.round(b + (tgt[i] - b) * a); });
      return 'rgb(' + c.join(',') + ')';
    };
    return M;
  };

  /* Định dạng số kiểu Việt Nam, giữ 3 chữ số có nghĩa khi số nhỏ */
  GeoWidget.sig = function (x, n) {
    if (!isFinite(x)) return '—';
    n = n || 3;
    if (x === 0) return '0';
    var d = Math.max(0, n - 1 - Math.floor(Math.log10(Math.abs(x))));
    return GeoWidget.fmt(x, Math.min(d, 6));
  };
})();
