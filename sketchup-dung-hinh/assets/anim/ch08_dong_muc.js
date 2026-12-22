/* ch08_dong_muc.js — Đường đồng mức thành bề mặt, rồi Drape đường tròn xuống sườn dốc (mặt cắt đứng). */
GeoAnim.register('ch08_dong_muc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var lift = S.value(0), cols = [K.blue, K.teal, K.green, K.yellow, K.orange];
    function curve(k) {
      return function () {
        var a = [], i, rx = 6.4 - k * 1.25;
        for (i = 0; i <= 40; i++) { var t = i / 40 * 2 * Math.PI; a.push([rx * Math.cos(t) * (1 + 0.05 * Math.sin(3 * t)), rx * 0.34 * Math.sin(t) * (1 + 0.07 * Math.cos(4 * t)) - 2.2 + lift.s.v * k * 1.05]); }
        return a;
      };
    }
    var cs = [0, 1, 2, 3, 4].map(function (k) { return S.polyline(curve(k), { color: cols[k], width: 4 }); });
    var zt = S.tex([-7.6, 4.4], 'z = 0,\\;1,\\;2,\\;3,\\;4\\ m', { color: K.white, anchor: 'left' });
    var skin = [];
    for (var k = 0; k < 4; k++) (function (k) { for (var i = 0; i < 40; i += 2) (function (i) { skin.push(S.segment(function () { return curve(k)()[i]; }, function () { return curve(k + 1)()[i + (i % 4 ? -1 : 1)]; }, { color: K.muted, width: 1.5 })); })(i); })(k);
    var h = S.value(0);
    function ring() { var a = [], i; for (i = 0; i <= 40; i++) { var t = i / 40 * 2 * Math.PI, x = 1.9 * Math.cos(t) + 1.6, y = 0.62 * Math.sin(t) + 3.3; var on = -2.2 + Math.max(0, 1 - Math.sqrt(x * x + 0.8) / 6.4) * 4.6 + 0.6 * Math.sin(t); a.push([x, y + (on - y) * h.s.v]); } return a; }
    var road = S.polyline(ring, { color: K.red, width: 5 });
    var note = S.text([4.9, 4.4], 'đường cần đặt', { color: K.red, size: 0.85 });
    S.step('Bản địa hình CAD cho các <b>đường đồng mức</b>: mỗi đường là các điểm cùng một cao độ.', [S.lag(cs.map(function (c) { return S.create(c); }), 0.2)]);
    S.step('Mỗi đường được đặt đúng cao độ $z$ của nó.', [S.set(lift, { v: 1 }, { dur: 2.2 }), S.write(zt, { delay: 1 })]);
    S.step('<b>From Contours</b> nối các đường kề nhau bằng lưới tam giác thành bề mặt đồi.', [S.lag(skin.map(function (s) { return S.create(s); }), 0.02)]);
    S.step('Vẽ đường (ở đây là đường tròn) phẳng, đúng vị trí trên mặt bằng, <b>phía trên</b> đồi.', [S.create(road), S.write(note, { delay: 0.6 })]);
    S.step('<b>Drape</b>: từng điểm rơi thẳng đứng xuống mặt đất.', [S.set(h, { v: 1 }, { dur: 2.5 }), S.fadeOut(note)]);
    S.step('Trên sườn dốc, đường tròn thành đường cong méo, gần như elip nghiêng: hình chiếu bằng vẫn là tròn.', [S.indicate(road)]);
  }
});
