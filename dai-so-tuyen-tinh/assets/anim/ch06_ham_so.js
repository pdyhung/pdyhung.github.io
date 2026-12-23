/* Hoạt hình ch06 bài 1: hàm R² → R² dời từng điểm; lưới thẳng bị uốn cong. */
GeoAnim.register('ch06_ham_so', {
  bbox: [-6, 5, 11, -5], axes: true, grid: false,
  build: function (S, K) {
    function grid(map, color, o) {
      var out = [], k, i;
      for (k = -2; k <= 2; k++) [0, 1].forEach(function (vert) { var line = k;
        out.push(S.polyline(function () {
          var pts = [];
          for (i = 0; i <= 24; i++) { var u = -2 + i / 6; pts.push(map(vert ? [line, u] : [u, line])); }
          return pts;
        }, Object.assign({ color: color, width: k ? 1.3 : 2.4 }, o || {})));
      });
      return out;
    }
    var t = S.value(0);
    function f(p) { return [p[0] + t.s.v * p[1] * p[1] / 4, p[1]]; }
    var x = [1, 2], y = [x[0] + x[1] * x[1] / 4, x[1]];
    var bg = grid(function (p) { return p; }, K.grey, { dash: 3 });
    var fg = grid(f, K.teal);
    var P = S.point(x, { color: K.purple, r: 7, label: '\\vec x', labelDir: [-0.45, 0.35] });
    var Q = S.point(y, { color: K.green, r: 7, label: 'f(\\vec x)', labelDir: [0.6, 0.4] });
    var ax = S.arrow([0, 0], x, { color: K.purple, width: 5 }), ay = S.arrow([0, 0], y, { color: K.green, width: 5 });
    var hop = S.arrow(x, y, { color: K.yellow, width: 2.5, dash: 6 });
    var box = S.tex([8, 3.6], 'f: \\mathbb{R}^2 \\to \\mathbb{R}^2', { color: K.white, size: 1.05 });
    var rule = S.tex([8, 2], 'f(x;\\ y) = (x + \\tfrac14 y^2;\\ y)', { color: K.teal, size: 0.9 });
    var v1 = S.tex([8, 0.3], '\\vec x = (1;\\ 2)', { color: K.purple });
    var v2 = S.tex([8, -0.9], 'f(\\vec x) = (2;\\ 2)', { color: K.green });
    var note = S.tex([8, -2.8], 'f(\\vec 0) = \\vec 0', { color: K.yellow });
    S.step('Một hàm $f: \\mathbb{R}^2 \\to \\mathbb{R}^2$ nhận một vectơ và trả ra đúng <b>một</b> vectơ.', [S.write(box), S.create(bg)]);
    S.step('Bỏ vào máy vectơ $\\vec x = (1;\\ 2)$.', [S.create(ax), S.create(P, { delay: 0.5 }), S.write(v1, { delay: 0.5 })]);
    S.step('Quy tắc ở đây: cộng thêm $\\tfrac14 y^2$ vào hoành độ, giữ tung độ. Đầu ra là $(2;\\ 2)$.', [S.write(rule), S.create(hop, { delay: 1 }), S.create(ay, { delay: 1.6 }), S.create(Q, { delay: 2 }), S.write(v2, { delay: 2 })]);
    S.step('Áp dụng quy tắc cho <b>mọi</b> điểm cùng lúc: lưới ô vuông bị uốn thành những đường cong.', [S.show(fg), S.set(t, { v: 1 }, { dur: 3 })], { wait: 0.8 });
    S.step('Chú ý: trục ngang đứng yên, gốc tọa độ vẫn ở chỗ cũ, vì $f(0;\\ 0) = (0;\\ 0)$.', [S.write(note), S.indicate(note, { delay: 0.8 })]);
    S.step('Tập mọi đầu vào là <b>tập xác định</b>, nơi đầu ra rơi vào là <b>tập đích</b>, các đầu ra thật sự đạt được là <b>tập giá trị</b>.', [S.indicate(ax), S.indicate(ay, { delay: 0.8 })], { wait: 1 });
  }
});
