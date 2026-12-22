/* ch08_khung_loft.js — Đường dốc cong: từ khung phẳng đến khung 3D kín, rồi phủ lưới. */
GeoAnim.register('ch08_khung_loft', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var n = 10, t = S.value(0), o = S.value(0);
    function P(i, outer) {
      var u = i / n, a = Math.PI * (1 - u) * 0.85 + 0.24, r = outer ? 6 : 3.8;
      return [r * Math.cos(a), r * Math.sin(a) * 0.55 - 2.6 + t.s.v * (u * 3) + (outer ? o.s.v : 0)];
    }
    function edge(outer) { return function () { var a = []; for (var i = 0; i <= n; i++) a.push(P(i, outer)); return a; }; }
    var ei = S.polyline(edge(false), { color: K.blue, width: 4 }), eo = S.polyline(edge(true), { color: K.green, width: 4 });
    var c0 = S.segment(function () { return P(0, false); }, function () { return P(0, true); }, { color: K.orange, width: 4 });
    var c1 = S.segment(function () { return P(n, false); }, function () { return P(n, true); }, { color: K.orange, width: 4 });
    var ribs = [];
    for (var i = 1; i < n; i++) (function (i) { ribs.push(S.segment(function () { return P(i, false); }, function () { return P(i, true); }, { color: K.teal, width: 2 })); })(i);
    var faces = [];
    for (var j = 0; j < n; j++) (function (j) { faces.push(S.polygon(function () { return [P(j, false), P(j, true), P(j + 1, true), P(j + 1, false)]; }, { color: K.muted, width: 1, fill: K.purple, fillOpacity: 0.35 })); })(j);
    var a = S.text([-5.8, -2.8], 'đầu thấp', { color: K.orange, size: 0.85 }), b = S.text([5.8, 0.4], 'đầu cao', { color: K.orange, size: 0.85 });
    var gap = S.point(function () { return P(n, true); }, { color: K.red, r: 8 });
    S.step('Bắt đầu từ hai mép cong vẽ trên mặt bằng: mép trong (xanh dương) và mép ngoài (xanh lá).', [S.create(ei), S.create(eo, { delay: 0.5 })]);
    S.step('Dùng <b>Move</b> nâng đầu cao lên: hai mép thành đường không gian.', [S.set(t, { v: 1 }, { dur: 2.5 })]);
    S.step('Nâng thêm mép ngoài cao hơn mép trong (siêu cao), để xe không bị văng.', [S.set(o, { v: 0.45 }, { dur: 1.5 })]);
    S.step('Nối đầu dưới, rồi đầu trên. Thiếu đoạn này thì khung còn <b>hở</b>.', [S.create(c0), S.fadeIn(gap, { delay: 0.6 }), S.write(a, { delay: 0.6 })]);
    S.step('Đóng nốt đầu trên: khung 3D đã kín.', [S.create(c1), S.fadeOut(gap), S.write(b, { delay: 0.6 })]);
    S.step('Chọn cả khung, bấm <b>Skinning of Contours</b>: mặt được phủ thành nhiều mảnh nhỏ đều nhau.', [S.lag(faces.map(function (f) { return S.fadeIn(f); }), 0.12), S.lag(ribs.map(function (r) { return S.create(r); }), 0.1)]);
    S.step('Bật <b>Hidden Geometry</b> thấy lưới đều: mặt dốc đổi cao độ từ từ, không gãy.', [S.lag(ribs.map(function (r) { return S.indicate(r); }), 0.1)]);
  }
});
