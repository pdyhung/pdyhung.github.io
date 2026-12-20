/* Trình tự đào – chống của Đồ án 1 trên bộ giải Winkler trong sách: tường võng dần khi hố sâu thêm */
GeoAnim.register('ch12_giai_doan', {
  bbox: [-9, 3.6, 9, -9.4],
  build: function (S, K) {
    var F1 = function (x, d) { return S.fmt(x, d).replace(/\{,\}/g, ','); }, D = window.DA1W, res = D.run(), s = 0.27, y = function (z) { return -z * s; }, sc = 0.16, ix = [0, 1, 3, 5, 7, 9], i;
    var E = ix.map(function (j) { return res[j].exc; }), Wd = ix.map(function (j) { return res[j].w; }), Zs = res[0].z, v = S.value(0);
    function lerp(a, b, t) { return a + (b - a) * t; }
    function cur() { var k = Math.min(E.length - 2, Math.floor(v.s.v)), t = Math.min(1, v.s.v - k); return [k, t]; }
    var soil = S.polygon([[-8.5, 0], [-0.3, 0], [-0.3, y(30)], [-8.5, y(30)]], { color: K.orange, fill: K.orange, fillOpacity: 0.16, width: 1 });
    var pit = S.polygon(function () { var c = cur(), h = lerp(E[c[0]], E[c[0] + 1], c[1]); return [[0.3, 0.001], [8.5, 0.001], [8.5, y(h) - 0.001], [0.3, y(h) - 0.001]]; }, { color: K.grey, fill: '#000000', fillOpacity: 0.88, width: 2, dash: 6 });
    var wl = S.polyline(function () { var c = cur(), a = [], j; for (j = 0; j < Zs.length; j += 2) { if (Zs[j] > 30.001) break; a.push([sc * 1000 * lerp(Wd[c[0]][j], Wd[c[0] + 1][j], c[1]), y(Zs[j])]); } return a; }, { color: K.white, width: 5 });
    var wref = S.segment([0, 0], [0, y(30)], { color: K.grey, dash: 5, width: 1.5 });
    var gl = S.segment([-8.5, y(D.gwl)], [-0.3, y(D.gwl)], { color: K.blue, dash: 8, width: 2 });
    var sx = D.struts.map(function (t) { return S.segment([0.3, y(t.z)], [8, y(t.z)], { color: K.red, width: 5 }); });
    var tE = S.tex([5.2, 2.5], function () { var c = cur(), h = lerp(E[c[0]], E[c[0] + 1], c[1]); return 'H = ' + S.fmt(h, 1) + '\\ \\text{m}'; }, { color: K.yellow, size: 1.1 });
    var tW = S.tex([5.2, 1.5], function () { var c = cur(), w = lerp(res[ix[c[0]]].wmax, res[ix[c[0] + 1]].wmax, c[1]) * 1000; return 'w_{\\max} = ' + S.fmt(w, 1) + '\\ \\text{mm}'; }, { color: K.blue, size: 1.1 });
    var lp = S.text([-5, -3.3], 'đất', { color: K.orange, size: 1.2 }), lh = S.text([4.6, y(9) - 0.3], 'hố đào', { color: K.grey, size: 1.2 }), lw = S.text([-5.2, y(D.gwl) + 0.5], 'mực nước ngoài', { color: K.blue, size: 1.0 });
    var n1 = S.tex([-4.2, -7.0], 'N_1 = ' + S.fmt(res[9].N[0].N, 0) + '\\ \\text{kN/m}', { color: K.pink, size: 1.2 });
    S.step('Trước khi đào: tường đứng thẳng, chỉ có tải thi công và đất hai phía cân bằng.', [S.fadeIn(soil), S.create(wref), S.create(gl, { delay: 0.3 }), S.show(wl), S.show(pit), S.fadeIn([lp, lh, lw, tE, tW], { delay: 0.4 })]);
    S.step('Hạ nước và đào tới −1,5 m. Chưa có chống: tường làm việc như công xôn và nghiêng vào hố ' + F1(res[1].wmax * 1000, 1) + ' mm.', [S.set(v, { v: 1 }, { dur: 1.6 })], { wait: 0.8 });
    S.step('Lắp tầng chống 1 tại −1 m rồi đào tới −5 m. Chuyển vị tiếp tục tăng.', [S.create(sx[0]), S.set(v, { v: 2 }, { dur: 1.6, delay: 0.5 })]);
    S.step('Lắp tầng 2 tại −4,5 m rồi đào tới −8 m. Đỉnh tường bắt đầu bị kéo ngược về phía đất.', [S.create(sx[1]), S.set(v, { v: 3 }, { dur: 1.6, delay: 0.5 })]);
    S.step('Lắp tầng 3 tại −7,5 m rồi đào tới −11 m: bụng tường phình rõ.', [S.create(sx[2]), S.set(v, { v: 4 }, { dur: 1.6, delay: 0.5 })]);
    S.step('Lắp tầng 4 tại −10,5 m rồi đào tới đáy −13 m.', [S.create(sx[3]), S.set(v, { v: 5 }, { dur: 1.6, delay: 0.5 })]);
    S.step('Chuyển vị lớn nhất ' + F1(res[9].wmax * 1000, 1) + ' mm, nằm ở đáy hố. Mỗi giai đoạn kế thừa chuyển vị của giai đoạn trước, nên không thể bỏ qua giai đoạn nào.', [S.indicate(wl)], { wait: 1 });
    S.step('Đỉnh tường lùi về phía đất làm tầng chống 1 bị nhả tải: lực cuối ' + F1(res[9].N[0].N, 0) + ' kN/m, hơi âm. Bài 7 bàn cách xử lý.', [S.indicate(sx[0], { color: K.pink }), S.write(n1, { delay: 0.5 })], { wait: 1 });
  }
});
