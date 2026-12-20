/* Đọc kết quả Đồ án 1: chuyển vị cuối, bao mô men, lực chống; tầng chống 1 nhả tải */
GeoAnim.register('ch12_ket_qua', {
  bbox: [-8.5, 3.2, 11.5, -9.6],
  build: function (S, K) {
    var F1 = function (x, d) { return S.fmt(x, d).replace(/\{,\}/g, ','); }, D = window.DA1W, res = D.run(), fin = res[res.length - 1], s = 0.27, y = function (z) { return -z * s; }, i, j;
    var kw = 0.16, kM = 0.0036, kN = 0.0125, Mp = [], Mn = [], Wf = [];
    for (j = 0; j < fin.z.length; j++) { if (fin.z[j] > 30.001) break; var mp = 0, mn = 0; res.forEach(function (r) { mp = Math.max(mp, r.M[j]); mn = Math.min(mn, r.M[j]); }); Mp.push([-6 + mp * kM, y(fin.z[j])]); Mn.push([-6 + mn * kM, y(fin.z[j])]); Wf.push([kw * fin.w[j] * 1000, y(fin.z[j])]); }
    var wall = S.segment([0, 0], [0, y(30)], { color: K.white, width: 7 }), pit = S.polygon([[0.3, 0], [4.5, 0], [4.5, y(13)], [0.3, y(13)]], { color: K.grey, fill: '#000000', fillOpacity: 0.85, width: 1, dash: 5 });
    var sx = D.struts.map(function (t) { return S.segment([0.3, y(t.z)], [4.3, y(t.z)], { color: K.red, width: 2, dash: 4 }); });
    var wp = S.polyline(Wf, { color: K.blue, width: 4 }), tw = S.tex([5.6, y(13) - 0.1], 'w_{\\max} = ' + S.fmt(fin.wmax * 1000, 1) + '\\ \\text{mm}', { color: K.blue, size: 1.34, anchor: 'left' });
    var ax = S.segment([-6, 0], [-6, y(30)], { color: K.grey, width: 1.5 }), mpl = S.polyline(Mp, { color: K.green, width: 4 }), mnl = S.polyline(Mn, { color: K.green, width: 4 });
    var tm = S.tex([-3.4, 2.3], 'M_{\\max} = ' + S.fmt(Math.max.apply(null, res.map(function (r) { return r.Mmax; })), 0), { color: K.green, size: 1.34 }), tn = S.tex([-3.4, 1.4], 'M_{\\min} = ' + S.fmt(Math.min.apply(null, res.map(function (r) { return r.Mmin; })), 0), { color: K.green, size: 1.34 });
    var nb = fin.N.map(function (n, k) { var L = n.N * kN; return S.arrow([0.3, y(n.z)], [0.3 + L, y(n.z)], { color: n.N < 0 ? K.pink : K.orange, width: 5 }); });
    var nt = fin.N.map(function (n) { return S.text([Math.max(0.3, 0.3 + n.N * kN) + 0.4, y(n.z) + 0.05], S.fmt(n.N, 0), { color: n.N < 0 ? K.pink : K.orange, size: 0.98, anchor: 'left' }); });
    var w0 = res[1].w[2] * 1000, w9 = fin.w[2] * 1000, k1 = D.struts[0].k;
    var f1 = S.tex([5.4, -5.6], 'N_1 = k\\,(w_{f} - w_{0})', { color: K.pink, size: 1.28 }), f2 = S.tex([5.4, -6.7], '= ' + S.fmt(k1 / 1000, 1) + '\\,(' + S.fmt(w9, 2) + ' - ' + S.fmt(w0, 2) + ') = ' + S.fmt(k1 * (w9 - w0) / 1000, 0), { color: K.pink, size: 1.28 });
    var nrm = D.run({ stages: D.stages.map(function (S0, k) { return k === D.stages.length - 1 ? Object.assign({}, S0, { struts: S0.struts.slice(1) }) : S0; }) }), nf = nrm[nrm.length - 1];
    var f3 = S.text([1.5, -8.6], 'bỏ tầng 1 ở giai đoạn cuối: w = ' + F1(nf.wmax * 1000, 1) + ' mm, M max = ' + F1(nf.Mmax, 0), { color: K.yellow, size: 1.22 });
    S.step('Giai đoạn cuối: hố đã đào tới −13 m, cả bốn tầng chống đã lắp. Ta đọc ba nhóm kết quả.', [S.create(wall), S.fadeIn(pit, { delay: 0.3 }), S.lag(sx.map(function (a) { return S.create(a); }), 0.2, 0.6)]);
    S.step('Một, chuyển vị ngang: tường võng vào hố, lớn nhất ' + F1(fin.wmax * 1000, 1) + ' mm, ở ngang đáy hố.', [S.create(wp), S.write(tw, { delay: 0.8 })]);
    S.step('Hai, bao mô men: lấy giá trị lớn nhất của mọi giai đoạn tại từng độ sâu, không chỉ giai đoạn cuối.', [S.fadeOut([wp, tw]), S.create(ax, { delay: 0.5 }), S.create([mpl, mnl], { delay: 0.7 }), S.write([tm, tn], { delay: 1.2 })]);
    S.step('Ba, lực chống từng tầng, tính trên mỗi mét tường. Tầng 3 chịu lớn nhất; tầng 1 hơi âm.', [S.fadeOut([mpl, mnl, ax, tm, tn].concat(sx)), S.create(nb, { delay: 0.5 }), S.fadeIn(nt, { delay: 0.8 })]);
    S.step('Vì sao tầng 1 âm? Khi hố sâu thêm, tường xoay quanh các tầng dưới và đỉnh tường lùi ngược về phía đất, làm thanh chống nhả tải.', [S.write([f1, f2]), S.indicate(nb[0], { delay: 0.5 })]);
    S.step('Thanh chống thật không chịu kéo. Chạy lại không có tầng 1 ở giai đoạn cuối để biết nó có cần không.', [S.write(f3)], { wait: 1 });
    S.step('Kết quả gần như không đổi, nên lực âm nhỏ này không đe dọa an toàn. Ghi rõ trong thuyết minh và vẫn kiểm tra sau khi chạy đối chứng Drained với Undrained (A).', [S.indicate(f3)], { wait: 1.2 });
  }
});
