/* ch02_luoi.js — Bài 2: Lưới trục (Grid) trên mặt bằng, HTML/SVG thuần. */
(function () {
  'use strict';
  GeoWidget.register('ch02_luoi', function (ui, el) {
    var st = { x: [3.6, 4.2, 3.6], y: [4.5, 3.0], d: 0 };
    var f = function (x, d) { return (+(+x).toFixed(d)).toFixed(d).replace('.', ','); };
    var gr = ui.group('Khoảng cách giữa các trục (m)');
    [['Trục 1–2', 'x', 0], ['Trục 2–3', 'x', 1], ['Trục 3–4', 'x', 2], ['Trục A–B', 'y', 0], ['Trục B–C', 'y', 1]].forEach(function (a) {
      ui.number({ label: a[0], value: st[a[1]][a[2]], min: 0.5, max: 15, step: 0.1, onChange: function (v) { st[a[1]][a[2]] = v; draw(); } }, gr);
    });
    ui.number({ label: 'Dời trục 3 sang phải (mm)', value: 0, min: -1500, max: 1500, step: 50, onChange: function (v) { st.d = v; draw(); } }, gr);
    var out = ui.readout([['xs', 'Tọa độ trục 1–4 (từ trục 1)'], ['ys', 'Tọa độ trục A–C (từ trục A)'], ['sp', 'Nhịp sau khi dời trục 3'], ['tot', 'Kích thước bao'], ['A', 'Diện tích bao các trục'], ['cells', 'Số ô lưới · giao điểm (vị trí cột)'], ['dg', 'Đường chéo ô lớn nhất · đường chéo bao']]);
    var box = document.createElement('div'); box.style.cssText = 'padding:6px;display:flex;justify-content:center;';
    ui.stage.appendChild(box);
    var BL = '#3b82f6';
    function spansX() { var s = st.x.slice(); s[1] += st.d / 1000; s[2] -= st.d / 1000; return s; }
    function cum(s) { var r = [0]; s.forEach(function (v) { r.push(r[r.length - 1] + v); }); return r; }
    function draw() {
      var sx = spansX(), sy = st.y, X = cum(sx), Y = cum(sy), tx = X[X.length - 1], ty = Y[Y.length - 1];
      var okay = sx.every(function (v) { return v > 0.05; });
      var sc = Math.max(6, Math.min(34, 330 / Math.max(tx, 1), 190 / Math.max(ty, 1)));
      var mx = 84, mt = 50, mb = 76, W = tx * sc + 2 * mx, Hh = ty * sc + mt + mb;
      var s = '<svg viewBox="0 0 ' + W.toFixed(0) + ' ' + Hh.toFixed(0) + '" style="width:100%;max-width:560px;height:auto;display:block" role="img" aria-label="Mặt bằng lưới trục">';
      var px = function (x) { return mx + x * sc; }, py = function (y) { return Hh - mb - y * sc; };
      X.forEach(function (x, i) {
        s += '<line x1="' + px(x) + '" y1="' + (py(0) + 22) + '" x2="' + px(x) + '" y2="' + (py(ty) - 22) + '" stroke="' + BL + '" stroke-width="1.2" stroke-dasharray="9 3 2 3"/>';
        [py(ty) - 22 - 11, py(0) + 22 + 11].forEach(function (cy) {
          s += '<circle cx="' + px(x) + '" cy="' + cy + '" r="11" fill="var(--surface)" stroke="' + BL + '" stroke-width="1.5"/><text x="' + px(x) + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">' + (i + 1) + '</text>';
        });
        if (i < sx.length) s += '<text x="' + px(x + sx[i] / 2) + '" y="' + (py(0) + 22 + 40) + '" text-anchor="middle" font-size="12" fill="var(--muted)">' + f(sx[i] * 1000, 0) + '</text>';
      });
      Y.forEach(function (y, j) {
        s += '<line x1="' + (px(0) - 22) + '" y1="' + py(y) + '" x2="' + (px(tx) + 22) + '" y2="' + py(y) + '" stroke="' + BL + '" stroke-width="1.2" stroke-dasharray="9 3 2 3"/>';
        [px(0) - 22 - 11, px(tx) + 22 + 11].forEach(function (cx) {
          s += '<circle cx="' + cx + '" cy="' + py(y) + '" r="11" fill="var(--surface)" stroke="' + BL + '" stroke-width="1.5"/><text x="' + cx + '" y="' + (py(y) + 4.5) + '" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">' + String.fromCharCode(65 + j) + '</text>';
        });
        if (j < sy.length) s += '<text x="' + (px(0) - 22 - 26) + '" y="' + (py(y + sy[j] / 2) + 4) + '" text-anchor="end" font-size="12" fill="var(--muted)" transform="rotate(0)">' + f(sy[j] * 1000, 0) + '</text>';
      });
      X.forEach(function (x) { Y.forEach(function (y) { s += '<rect x="' + (px(x) - 3.5) + '" y="' + (py(y) - 3.5) + '" width="7" height="7" fill="var(--text)" opacity="0.55"/>'; }); });
      s += '<circle cx="' + px(0) + '" cy="' + py(0) + '" r="5.5" fill="none" stroke="#e8590c" stroke-width="2"/><text x="' + (px(0) + 8) + '" y="' + (py(0) - 8) + '" font-size="11" fill="#e8590c">gốc (0; 0)</text>';
      s += '</svg>';
      box.innerHTML = s;
      var mx = 0, my = 0; sx.forEach(function (v) { mx = Math.max(mx, v); }); sy.forEach(function (v) { my = Math.max(my, v); });
      out('xs', X.map(function (v, i) { return (i + 1) + ': ' + f(v, 2); }).join(' · ') + ' m' + (okay ? '' : '  (có nhịp ≤ 0: trục bị chồng/đảo thứ tự)'));
      out('ys', Y.map(function (v, j) { return String.fromCharCode(65 + j) + ': ' + f(v, 2); }).join(' · ') + ' m');
      out('sp', sx.map(function (v) { return f(v, 2); }).join(' / ') + ' m');
      out('tot', f(tx, 2) + ' × ' + f(ty, 2) + ' m');
      out('A', f(tx * ty, 2) + ' m²');
      out('cells', sx.length * sy.length + ' ô · ' + X.length * Y.length + ' giao điểm');
      out('dg', f(Math.sqrt(mx * mx + my * my), 2) + ' m · ' + f(Math.sqrt(tx * tx + ty * ty), 2) + ' m');
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
