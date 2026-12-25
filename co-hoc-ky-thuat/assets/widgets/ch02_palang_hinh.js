/* ch02_palang_hinh.js — Hình học của palăng n nhánh dây đỡ khối động, dùng chung cho hình tĩnh (Node), widget và hoạt hình.
   PL(n, H, h): trần gắn ở cao độ H (tâm ròng rọc cố định), khối động có tâm ròng rọc ở cao độ h.
   Nhánh 0 là đầu dây tự do (kéo xuống); nhánh 1..n đỡ khối động. n lẻ: đầu cuối buộc vào khối động; n chẵn: buộc lên trần. */
(function (root) {
  'use strict';
  var R = 0.34, DD = 2 * R;
  function arc(cx, cy, d0, d1) { var p = [], i; for (i = 0; i <= 18; i++) { var a = (d0 + (d1 - d0) * i / 18) * Math.PI / 180; p.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); } return p; }
  function circ(c, r) { var p = [], i; for (i = 0; i <= 30; i++) p.push([c[0] + r * Math.cos(i * Math.PI / 15), c[1] + r * Math.sin(i * Math.PI / 15)]); return p; }
  function PL(n, H, h, yPull) {
    var xs = [], k, x0 = -n * R, o = { n: n, R: R, rope: [], wheels: [], frame: [], xs: xs };
    for (k = 0; k <= n; k++) xs.push(x0 + k * DD);
    var tran = H + R + 0.45, bar = h - R - 0.3;
    if (yPull == null) yPull = h - 0.2;
    o.tran = tran; o.bar = bar; o.pull = [xs[0], yPull]; o.anchorTop = n % 2 === 0; o.H = H; o.h = h;
    var line = [[xs[0], yPull], [xs[0], H]];
    for (k = 0; k < n; k++) {
      var cx = (xs[k] + xs[k + 1]) / 2, tren = k % 2 === 0, cy = tren ? H : h;
      line = line.concat(arc(cx, cy, tren ? 180 : 180, tren ? 0 : 360));
      o.wheels.push(circ([cx, cy], R - 0.03), circ([cx, cy], 0.05));
      o.frame.push([[cx, cy], [cx, tren ? tran : bar]]);
    }
    line.push([xs[n], o.anchorTop ? tran : bar]);
    o.rope.push(line);
    var a = xs[1] - 0.12, b = xs[n] + 0.12; if (n === 1) { a = xs[1] - 0.35; b = xs[1] + 0.35; }
    o.barX = [a, b]; o.load = [(a + b) / 2, bar];
    o.frame.push([[a, bar], [b, bar]]);
    return o;
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = PL; else root.CH02_PALANG = PL;
})(typeof window !== 'undefined' ? window : this);
