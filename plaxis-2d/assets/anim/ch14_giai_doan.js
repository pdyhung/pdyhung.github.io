/* Trình tự đào – chống của Đồ án 3 trên bộ giải Winkler trong sách: cừ võng dần, lực chống xuất hiện */
GeoAnim.register('ch14_giai_doan', {
  bbox: [-9, 3.2, 9, -8.6],
  build: function (S, K) {
    var D = window.DA3W, res = D.run(), s = 0.6, y = function (z) { return -z * s; }, sc = 0.11, E = res.map(function (r, j) { return D.stages[j].exc; }), i, v = S.value(0);
    var fp = function (x, d) { return S.fmt(x, d).replace('{,}', ','); };
    function lerp(a, b, t) { return a + (b - a) * t; }
    function cur() { var k = Math.min(E.length - 2, Math.floor(v.s.v)), t = Math.min(1, v.s.v - k); return [k, t]; }
    var soil = S.polygon([[-8.5, 0], [-0.2, 0], [-0.2, y(12)], [-8.5, y(12)]], { color: K.orange, fill: K.orange, fillOpacity: 0.16, width: 1 });
    var pit = S.polygon(function () { var c = cur(), h = lerp(E[c[0]], E[c[0] + 1], c[1]); return [[0.3, 0.001], [8.5, 0.001], [8.5, y(h) - 0.001], [0.3, y(h) - 0.001]]; }, { color: K.grey, fill: '#000000', fillOpacity: 0.88, width: 2, dash: 6 });
    var wl = S.polyline(function () { var c = cur(), a = [], j; for (j = 0; j < res[0].z.length; j += 2) a.push([sc * 1000 * lerp(res[c[0]].w[j], res[c[0] + 1].w[j], c[1]), y(res[0].z[j])]); return a; }, { color: K.white, width: 5 });
    var wref = S.segment([0, 0], [0, y(12)], { color: K.grey, dash: 5, width: 1.5 }), gl = S.segment([-8.5, y(D.gwl)], [-0.2, y(D.gwl)], { color: K.blue, dash: 8, width: 2 });
    var sx = S.segment([0.3, y(D.struts[0].z)], [8, y(D.struts[0].z)], { color: K.red, width: 6 });
    var tw = S.tex([-4.6, y(7.2)], 'w_{max} = ' + S.fmt(res[4].wmax * 1000, 1) + '\\ \\text{mm}', { color: K.yellow, size: 1.05 }), tn = S.tex([-4.6, y(9.2)], 'N = ' + S.fmt(res[4].N[0].N, 1) + '\\ \\text{kN/m}', { color: K.pink, size: 1.05 });
    var tc = S.text([4.5, y(7.5)], 'không chống: không hội tụ', { color: K.red, size: 0.85 });
    S.step('Ép cừ và đặt tải: chưa đào, cừ đứng thẳng, đất hai phía cân bằng.', [S.fadeIn(soil), S.create(wref), S.create(gl, { delay: 0.3 }), S.show(wl), S.show(pit)]);
    S.step('Đào tới −1,0 m. Chưa có chống: cừ làm việc như công xôn và nghiêng vào hố ' + fp(res[1].wmax * 1000, 1) + ' mm.', [S.set(v, { v: 1 }, { dur: 1.6 })], { wait: 0.8 });
    S.step('Lắp tầng chống tại −0,75 m. Lắp xong chưa có chuyển vị mới nên chưa có lực.', [S.create(sx)]);
    S.step('Đào tới −3,0 m. Cừ võng thêm, kéo thanh chống vào làm việc: lực chống ' + fp(res[3].N[0].N, 1) + ' kN/m.', [S.set(v, { v: 3 }, { dur: 1.8 })]);
    S.step('Đào tới đáy −4,5 m: đáy hố sâu thêm một chút mà mô men tăng gần gấp ba, từ ' + fp(res[3].Mmax, 0) + ' lên ' + fp(res[4].Mmax, 0) + ' kNm/m.', [S.set(v, { v: 4 }, { dur: 1.8 })]);
    S.step('Chuyển vị lớn nhất nằm ở cao độ đáy hố.', [S.write(tw), S.indicate(wl, { delay: 0.5 })]);
    S.step('Lực chống cuối là lực trên mỗi mét tường: nhân với bước 5 m mới ra lực một thanh.', [S.write(tn), S.indicate(sx, { delay: 0.5 })]);
    S.step('Bỏ thanh chống thì cừ công xôn không giữ nổi hố 4,5 m: bộ giải không hội tụ. Chống phải lắp sớm.', [S.fadeIn(tc), S.indicate(tc, { delay: 0.6 })], { wait: 1 });
  }
});
