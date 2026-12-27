// |A ∪ B| = |A| + |B| − |A ∩ B|, với 20, 15, 8.
GeoAnim.register('ch03_bu_tru', {
  bbox: [-7.6, 4.5, 7.6, -4.5],
  build: function (S, K) {
    function tron(cx, cy, r) { var p = []; for (var i = 0; i < 72; i++) p.push([cx + r * Math.cos(i * Math.PI / 36), cy + r * Math.sin(i * Math.PI / 36)]); return p; }
    var r = 2.3, k = 1.4, y = 1, A = S.polygon(tron(-k, y, r), { color: K.yellow, width: 3, fill: K.yellow, fillOpacity: 0.16 }), B = S.polygon(tron(k, y, r), { color: K.blue, width: 3, fill: K.blue, fillOpacity: 0.16 });
    var t = Math.acos(k / r), P = [], i; for (i = 0; i <= 24; i++) P.push([-k + r * Math.cos(-t + 2 * t * i / 24), y + r * Math.sin(-t + 2 * t * i / 24)]); for (i = 0; i <= 24; i++) P.push([k - r * Math.cos(-t + 2 * t * i / 24), y - r * Math.sin(-t + 2 * t * i / 24)]);
    var G = S.polygon(P, { color: K.orange, width: 4, fill: K.orange, fillOpacity: 0.45 });
    var nA = S.text([-5.3, 2.9], 'Bóng đá<br><b>20</b>', { color: K.yellow }), nB = S.text([5.3, 2.9], 'Cầu lông<br><b>15</b>', { color: K.blue }), a = S.text([-2.4, y], '<b>12</b>', { color: K.white }), g = S.text([0, y], '<b>8</b>', { color: K.white }), b = S.text([2.4, y], '<b>7</b>', { color: K.white });
    var c1 = S.text([0, -2.2], '20 + 15 = 35', { color: K.white, size: 1.2 }), c2 = S.text([0, -3.5], '35 − 8 = <b>27</b> &nbsp; (= 12 + 8 + 7)', { color: K.green, size: 1.2 });
    S.step('20 bạn thích <b>bóng đá</b>, gồm cả những bạn thích thêm cầu lông.', [S.create(A), S.write(nA, { delay: 0.5 })]);
    S.step('15 bạn thích <b>cầu lông</b>.', [S.create(B), S.write(nB, { delay: 0.5 })]);
    S.step('8 bạn thích cả hai, nằm trong phần <b>giao</b>.', [S.create(G), S.write(g, { delay: 0.6 })]);
    S.step('Cộng 20 + 15 thì 8 bạn này bị đếm <b>hai lần</b>.', [S.write(c1), S.indicate(G, { delay: 0.6 })]);
    S.step('Trừ bớt một lần. Có <b>27</b> bạn thích ít nhất một môn.', [S.write(c2), S.write(a, { delay: 0.6 }), S.write(b, { delay: 0.8 })], { wait: 1.5 });
  }
});
