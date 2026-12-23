/* ch08_chung.js — Vẽ ma trận (từng ô là một công thức + hai ngoặc vuông) cho các cảnh hoạt hình chương 8. */
window.CH08A = {
  /* mat(S, K, [cx, cy], M (chuỗi/số), {dx, dy, color, size}) → { cells, br, all, at(i, j), box(i0, j0, i1, j1, opt) } */
  mat: function (S, K, c, M, o) {
    o = o || {}; var m = M.length, n = M[0].length, dx = o.dx || 1, dy = o.dy || 1;
    function at(i, j) { return [c[0] + (j - (n - 1) / 2) * dx, c[1] - (i - (m - 1) / 2) * dy]; }
    var cells = M.map(function (r, i) { return r.map(function (x, j) { return S.tex(at(i, j), String(x), { color: o.color || K.white, size: o.size || 1 }); }); });
    var w = (n - 1) / 2 * dx + dx * 0.55, h = (m - 1) / 2 * dy + dy * 0.55;
    var br = [-1, 1].map(function (s) { var x = c[0] + s * w; return S.polyline([[x - s * 0.2, c[1] + h], [x, c[1] + h], [x, c[1] - h], [x - s * 0.2, c[1] - h]], { color: K.grey, width: 2 }); });
    var all = br.concat([].concat.apply([], cells));
    return { cells: cells, br: br, all: all, at: at,
      box: function (i0, j0, i1, j1, opt) {
        var a = at(i0, j0), b = at(i1, j1), x0 = a[0] - dx * 0.42, x1 = b[0] + dx * 0.42, y0 = a[1] + dy * 0.4, y1 = b[1] - dy * 0.4;
        return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], Object.assign({ color: K.yellow, width: 2, fill: K.yellow, fillOpacity: 0.16 }, opt || {}));
      } };
  }
};
