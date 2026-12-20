/* STAMP: 25.5|1082|-600|-33,263,380,267|877 */
/* Mô men tường của bốn giai đoạn đào (PK.wall, đồ án 1) rồi đường bao max, min. Dữ liệu lấy mẫu mỗi 1 m. */
GeoAnim.register('ch11_bao_noi_luc', {
  bbox: [-8, 3.5, 8, -6.5],
  build: function (S, K) {
    var Z = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30], MS = [[0,-4,64,116,144,136,93,29,-37,-80,-99,-103,-99,-90,-83,-77,-63,-46,-30,-17,-8,-2,2,3,3,3,2,1,1,0,0],[0,-4,61,110,135,228,375,463,482,426,315,175,29,-100,-191,-247,-253,-231,-193,-151,-108,-70,-39,-18,-4,3,5,5,3,1,0],[0,-4,-14,-40,-90,-33,118,210,391,649,816,879,834,700,500,262,22,-196,-364,-458,-467,-422,-351,-271,-194,-127,-73,-36,-13,-3,0],[0,-4,-56,-124,-216,-211,-121,-89,68,337,518,731,965,1076,1057,932,734,489,221,-44,-283,-470,-581,-595,-531,-428,-311,-196,-95,-26,0]], EX = [0,0,64,116,144,228,375,463,482,649,816,879,965,1076,1057,932,734,489,221,0,0,1,2,3,3,3,5,5,3,1,0], EN = [0,-4,-56,-124,-216,-211,-121,-115,-118,-105,-99,-103,-99,-100,-191,-247,-253,-231,-364,-458,-467,-470,-581,-595,-531,-428,-311,-196,-95,-26,0], NM = [5,8,11,13];
    var sc = 1 / 6, x0 = -1.5, ks = 1 / 250, i;
    function pts(a) { return Z.map(function (z, j) { return [x0 + a[j] * ks, -z * sc]; }); }
    var cols = [K.blue, K.green, K.orange, K.red], fin = MS[3];
    var axis = S.segment([x0, 0.3], [x0, -5.2], { color: K.grey, width: 3 }), top = S.segment([x0 - 4, 0], [x0 + 5, 0], { color: K.grey, width: 1.5 });
    var tm = S.tex([x0 + 4.2, 0.45], 'M\\ (\\mathrm{kNm/m})\\ \\rightarrow', { color: K.muted, size: 0.9 }), tz = S.tex([x0 - 0.5, -4.9], 'z', { color: K.muted, size: 0.9 });
    var cs = MS.map(function (a, j) { return S.polyline(pts(a), { color: cols[j], width: 4 }); });
    var lg = NM.map(function (e, j) { return S.text([5.9, 3.0 - 0.5 * j], 'đào −' + e + ' m', { color: cols[j] }); });
    var ep = S.polyline(pts(EX), { color: K.yellow, width: 5 }), en = S.polyline(pts(EN), { color: K.yellow, width: 5 }), lgE = S.text([5.9, 0.5], 'bao max, min', { color: K.yellow });
    var best = 0, zb = 0; for (i = 0; i < Z.length; i++) { var d = EX[i] - Math.max(0, fin[i]); if (d > best) { best = d; zb = Z[i]; } }
    var mk = S.segment([x0 - 3.5, -zb * sc], [x0 + 3.5, -zb * sc], { color: K.white, width: 2, dash: 6 });
    var tb = S.text([5.6, -zb * sc + 0.45], 'z = −' + S.fmt(zb, 0) + ' m', { color: K.white }), tb2 = S.text([5.6, -zb * sc], 'bao hơn giai đoạn cuối', { color: K.white }), tb3 = S.text([5.6, -zb * sc - 0.45], S.fmt(best, 0) + ' kNm/m', { color: K.white });
    var tf = S.tex([x0 + 1, -5.8], 'M^{+}(z)=\\max_k M_k(z),\\quad M^{-}(z)=\\min_k M_k(z)', { color: K.yellow, size: 1.05 });
    S.step('Tường là dầm thẳng đứng. Ta vẽ mô men $M$ theo độ sâu $z$, mô men dương căng phía hố.', [S.create([axis, top]), S.write(tm, { delay: 0.4 }), S.write(tz, { delay: 0.5 })]);
    S.step('Sau khi đào tới −5 m: mô men còn nhỏ, chỉ có một tầng chống làm việc.', [S.create(cs[0]), S.write(lg[0], { delay: 0.5 })]);
    S.step('Đào tới −8 m: mô men tăng và dời xuống sâu.', [S.create(cs[1]), S.write(lg[1], { delay: 0.5 })]);
    S.step('Đào tới −11 m.', [S.create(cs[2]), S.write(lg[2], { delay: 0.5 })]);
    S.step('Giai đoạn cuối, đào tới −13 m: mô men lớn nhất nằm dưới đáy hố.', [S.create(cs[3]), S.write(lg[3], { delay: 0.5 })]);
    S.step('Thép phải chịu được giá trị xấu nhất ở mỗi độ sâu. Ta mờ các đường đi và nối giá trị lớn nhất, nhỏ nhất: đó là <b>đường bao</b>.', [S.set(cs, { opacity: 0.3 }, { dur: 0.8 }), S.create(ep, { delay: 0.5 }), S.create(en, { delay: 0.5 }), S.write(lgE, { delay: 0.9 })]);
    S.step('Có chỗ bao lớn hơn nhiều so với giai đoạn cuối: nếu chỉ dùng giai đoạn cuối sẽ thiếu thép ở đó.', [S.create(mk), S.write(tb, { delay: 0.4 }), S.write(tb2, { delay: 0.5 }), S.write(tb3, { delay: 0.6 }), S.indicate(ep, { delay: 0.6 })]);
    S.step('Thép phía hố theo $M^{+}$, thép phía đất theo $M^{-}$.', [S.write(tf), S.indicate(tf, { delay: 0.8 })], { wait: 1 });
  }
});
