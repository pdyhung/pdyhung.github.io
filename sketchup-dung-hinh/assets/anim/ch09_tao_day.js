/* ch09_tao_day.js — Tạo dày mái dốc bằng pháp tuyến. */
GeoAnim.register('ch09_tao_day', {
  bbox: [-8, 6, 8, -4],
  build: function (S, K) {
    var c = Math.cos(Math.PI / 5), s = Math.sin(Math.PI / 5), H = 5 * Math.tan(Math.PI / 5), y0 = -2.5;
    var roof = S.polyline([[-5, y0], [0, y0 + H], [5, y0]], { color: K.orange, width: 4 });
    var t = S.value(0.01);
    var L = S.polygon(function () { var d = t.s.v; return [[-5, y0], [0, y0 + H], [-s * d, y0 + H + c * d], [-5 - s * d, y0 + c * d]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 2 });
    var R = S.polygon(function () { var d = t.s.v; return [[0, y0 + H], [5, y0], [5 + s * d, y0 + c * d], [s * d, y0 + H + c * d]]; }, { color: K.green, fill: K.green, fillOpacity: 0.3, width: 2 });
    var gap = S.polygon([[0, y0 + H], [-s * 1.4, y0 + H + c * 1.4], [s * 1.4, y0 + H + c * 1.4]], { color: K.red, fill: K.red, fillOpacity: 0.45, width: 2 });
    var join = S.polygon([[0, y0 + H], [-s * 1.4, y0 + H + c * 1.4], [0, y0 + H + 1.4 / c], [s * 1.4, y0 + H + c * 1.4]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.45, width: 2 });
    var tx = S.tex([0, 4.9], '\\text{Push/Pull từng mặt: hở ở đỉnh}', { color: K.red });
    var tx2 = S.tex([0, 4.9], '\\text{JointPushPull: các mặt giữ liền}', { color: K.yellow });
    S.step('Mái là hai mặt mỏng (cam). Cần cho nó bề dày.', [S.create(roof)]);
    S.step('Push/Pull đẩy từng mặt theo đúng pháp tuyến của nó.', [S.show(L), S.show(R), S.set(t, { v: 1.4 }, { dur: 2 })]);
    S.step('Hai tấm không gặp nhau: hở một khe hình nêm.', [S.fadeIn(gap), S.write(tx)]);
    S.step('JointPushPull đẩy đồng thời và kéo dài mép cho chúng gặp nhau.', [S.fadeOut(gap), S.fadeOut(tx), S.fadeIn(join, { delay: 0.5 }), S.write(tx2, { delay: 0.5 })]);
    S.step('Bề dày đo vuông góc mái vẫn đúng số bạn gõ.', [S.indicate(join)]);
  }
});
