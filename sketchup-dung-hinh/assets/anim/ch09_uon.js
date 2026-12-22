/* ch09_uon.js — Uốn một dãy bậc quanh một tâm. */
GeoAnim.register('ch09_uon', {
  bbox: [-9, 7, 9, -5],
  build: function (S, K) {
    var A = S.value(0.001), n = 12, L = 12, w = 1.6;
    function P(u, v) { var a = A.s.v * Math.PI / 180, R = L / a, t = u / R; return [-6 + (R - v) * Math.sin(t), -2.5 + R - (R - v) * Math.cos(t)]; }
    var seg = [];
    for (var i = 0; i < n; i++) (function (i) {
      var c = i === 6 ? K.orange : K.blue;
      seg.push(S.polygon(function () { var a = i * L / n, b = (i + 1) * L / n; return [P(a, -w / 2), P(b, -w / 2), P(b, w / 2), P(a, w / 2)]; }, { color: c, fill: c, fillOpacity: 0.3, width: 2 }));
    })(i);
    var lab = S.tex([4.6, 4], function () { return '\\text{góc uốn} = ' + S.fmt(A.s.v, 0) + '^\\circ'; }, { color: K.yellow, size: 1.1 });
    var rr = S.tex([4.6, 2.4], function () { return A.s.v < 1 ? '\\text{thang thẳng}' : 'R = \\dfrac{L}{\\alpha} = ' + S.fmt(L / (A.s.v * Math.PI / 180), 1); }, { color: K.green });
    S.step('Dựng thẳng trước: một dãy bậc dài $L$, dễ vẽ và dễ kiểm tra.', seg.map(function (o, i) { return S.fadeIn(o, { delay: i * 0.1 }); }).concat([S.write(lab, { delay: 1 }), S.write(rr, { delay: 1 })]));
    S.step('Radial Bending: chọn gốc, mặt phẳng uốn (khóa bằng Shift hoặc mũi tên), rồi gõ góc.', [S.set(A, { v: 90 }, { dur: 3 })]);
    S.step('Góc càng lớn, bán kính càng nhỏ: mép trong của bậc càng hẹp.', [S.set(A, { v: 150 }, { dur: 2.5 })]);
    S.step('Nếu uốn ngược hướng mong muốn, gõ số đối dấu (ví dụ <b>-90</b>).', [S.set(A, { v: 90 }, { dur: 1.5 })]);
    S.step('Uốn thẳng cả thang làm chiếu nghỉ (cam) bị tròn: cần cắt lại bằng Solid Tools.', [S.indicate(seg[6])]);
  }
});
