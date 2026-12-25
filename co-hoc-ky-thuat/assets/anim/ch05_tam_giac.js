/* Hoạt hình ch05 bài 2: cắt tam giác thành dải song song một cạnh; trọng tâm mọi dải nằm trên trung tuyến; hai trung tuyến cắt nhau ở 1/3 chiều cao. */
GeoAnim.register('ch05_tam_giac', {
  bbox: [-8, 5.4, 8, -4.6],
  build: function (S, K) {
    var A = [-6, -2.8], B = [3, -2.8], C = [-2, 3.8], N = 11;
    var tron = function (P, Q, t) { return [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t]; }, mid = function (P, Q) { return tron(P, Q, 0.5); };
    var tg = S.polygon([A, B, C], { color: K.white, width: 3 });
    var bo = function (P, Q, T, mau) {                                            // dải song song cạnh PQ, đỉnh đối T
      var d = [], c = [];
      for (var i = 0; i < N; i++) {
        var t0 = i / N, t1 = (i + 0.86) / N, tm = (i + 0.43) / N;
        d.push(S.polygon([tron(P, T, t0), tron(Q, T, t0), tron(Q, T, t1), tron(P, T, t1)], { color: mau, fill: mau, fillOpacity: 0.3, width: 1 }));
        c.push(S.point(mid(tron(P, T, tm), tron(Q, T, tm)), { color: K.yellow, r: 4 }));
      }
      return { d: d, c: c, tt: S.segment(T, mid(P, Q), { color: mau, width: 4 }) };
    };
    var h = bo(A, B, C, K.blue), v = bo(B, C, A, K.teal);
    var G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    var dG = S.point(G, { color: K.green, r: 8 }), nG = S.tex([G[0] + 0.55, G[1] + 0.35], 'G', { color: K.green, size: 1.2 });
    var cao = S.segment([4.2, -2.8], [4.2, 3.8], { color: K.grey, width: 2 }), ng = [S.segment([-2, 3.8], [4.5, 3.8], { color: K.grey, width: 1.5, dash: 6 }), S.segment([3, -2.8], [4.5, -2.8], { color: K.grey, width: 1.5, dash: 6 }), S.segment(G, [5.6, G[1]], { color: K.green, width: 2, dash: 6 })];
    var nh = S.tex([4.55, 1.8], 'h', { color: K.white, size: 1.1 }), ph = S.segment([5.4, -2.8], [5.4, G[1]], { color: K.green, width: 5 }), np = S.tex([6.2, (-2.8 + G[1]) / 2], '\\dfrac h3', { color: K.green, size: 1.1 });
    var f = S.tex([0, -4], '\\bar y = \\dfrac h3', { color: K.green, size: 1.2 });
    S.step('Một tấm tôn tam giác đồng chất. Treo ở đâu thì nó không nghiêng?', [S.create(tg, { dur: 1.3 })]);
    S.step('Cắt thành các dải hẹp song song với đáy. Trọng tâm mỗi dải nằm ở <b>giữa</b> dải.', [S.lag(h.d.map(function (p) { return S.create(p, { dur: 0.5 }); }), 0.1), S.lag(h.c.map(function (p) { return S.create(p, { dur: 0.3 }); }), 0.1, 1.2)]);
    S.step('Các điểm giữa xếp thẳng hàng trên <b>trung tuyến</b>. Vậy trọng tâm cả tấm nằm trên đường này.', [S.create(h.tt, { dur: 1.2 })]);
    S.step('Làm lại với các dải song song cạnh bên: được thêm một trung tuyến.', [S.fadeOut(h.d), S.fadeOut(h.c), S.lag(v.d.map(function (p) { return S.create(p, { dur: 0.5 }); }), 0.1, 0.4), S.lag(v.c.map(function (p) { return S.create(p, { dur: 0.3 }); }), 0.1, 1.4), S.create(v.tt, { delay: 2.6 })]);
    S.step('Trọng tâm phải nằm trên cả hai, nên nó là <b>giao điểm</b> $G$.', [S.fadeOut(v.d), S.fadeOut(v.c), S.create(dG, { delay: 0.5 }), S.write(nG, { delay: 0.9 })]);
    S.step('Các trung tuyến cắt nhau tại điểm cách đáy đúng $\\tfrac13$ chiều cao.', [S.create(cao), S.create(ng), S.write(nh, { delay: 0.5 }), S.create(ph, { delay: 1 }), S.write(np, { delay: 1.4 })]);
    S.step('Đó là lí do hợp lực của tải tam giác đặt cách đầu lớn một phần ba chiều dài.', [S.write(f), S.indicate(dG, { delay: 1 })], { wait: 1 });
  }
});
