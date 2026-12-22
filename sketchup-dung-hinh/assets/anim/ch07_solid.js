/* ch07_solid.js — Union, Intersect, Subtract, Split trên mặt cắt hai khối. */
GeoAnim.register('ch07_solid', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var A = [[-4, -2], [1, -2], [1, 1], [-4, 1]], B = [[-1, -0.5], [4, -0.5], [4, 3], [-1, 3]];
    var a = S.polygon(A, { color: K.blue, fill: K.blue, fillOpacity: 0.4 }), b = S.polygon(B, { color: K.orange, fill: K.orange, fillOpacity: 0.4 });
    var la = S.text([-3.2, -1.3], 'A', { color: K.blue }), lb = S.text([3.2, 2.2], 'B', { color: K.orange });
    var U = S.polygon([[-4, -2], [1, -2], [1, -0.5], [4, -0.5], [4, 3], [-1, 3], [-1, 1], [-4, 1]], { color: K.green, fill: K.green, fillOpacity: 0.55, width: 4 });
    var I = S.polygon([[-1, -0.5], [1, -0.5], [1, 1], [-1, 1]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.8, width: 3 });
    var AmB = S.polygon([[-4, -2], [1, -2], [1, -0.5], [-1, -0.5], [-1, 1], [-4, 1]], { color: K.blue, fill: K.blue, fillOpacity: 0.6, width: 3 });
    var BmA = S.polygon([[1, -0.5], [4, -0.5], [4, 3], [-1, 3], [-1, 1], [1, 1]], { color: K.orange, fill: K.orange, fillOpacity: 0.6, width: 3 });
    var name = S.value(0), N = ['Hai khối solid A, B', 'Outer Shell / Union', 'Intersect', 'Subtract (chọn B trước): A − B', 'Split: A−B, A∩B, B−A'];
    var t = S.text([0, -4], function () { return N[Math.round(name.s.v)]; }, { size: 1 });
    S.step('Hai group kín A và B chồng một phần lên nhau.', [S.create([a, b]), S.write(la), S.write(lb), S.write(t, { delay: 0.5 })]);
    S.step('<b>Outer Shell</b> và <b>Union</b> hợp thành một khối; chỗ chồng chỉ tính một lần.', [S.set(name, { v: 1 }, { dur: 0.01 }), S.fadeOut([a, b, la, lb]), S.fadeIn(U, { delay: 0.6 })]);
    S.step('<b>Intersect</b> chỉ giữ phần chung.', [S.set(name, { v: 2 }, { dur: 0.01 }), S.fadeOut(U), S.fadeIn(I, { delay: 0.6 })]);
    S.step('<b>Subtract</b>: chọn khối dao B trước rồi khối A. B bị xóa, A bị khoét.', [S.set(name, { v: 3 }, { dur: 0.01 }), S.fadeOut(I), S.fadeIn(AmB, { delay: 0.6 })]);
    S.step('<b>Split</b> cắt thành ba khối riêng, khối nào cũng kín.', [S.set(name, { v: 4 }, { dur: 0.01 }), S.fadeIn([I, BmA])]);
    S.step('Tách ra để thấy rõ, rồi xóa phần không cần.', [S.shift(AmB, [-1, -0.4]), S.shift(BmA, [1.2, 0.5])]);
  }
});
