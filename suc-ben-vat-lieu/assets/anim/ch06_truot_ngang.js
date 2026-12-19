/* Hoạt hình ch06 bài 1: ba ván rời uốn cong thì trượt lên nhau; ván dán chặt thì lớp keo chịu lực trượt */
GeoAnim.register('ch06_truot_ngang', {
  bbox: [-8.5, 4.5, 8.5, -4.5],
  build: function (S, K) {
    var k = S.value(0), mode = S.value(0);   // mode 0: rời; 1: dán
    var cx = -0.5, L = 9, t = 0.55, y0 = 1.2;
    /* mỗi ván cong quanh trục trung hòa riêng (rời) hoặc chung (dán) */
    function pt(s, y, yc) {
      var kk = k.s.v; if (kk < 1e-4) return [cx + s, y0 + y];
      var R = 1 / kk, yy = y - yc, th = s * kk;
      return [cx + (R - yy) * Math.sin(th), y0 + yc + R - (R - yy) * Math.cos(th)];
    }
    function board(j) {
      var yb = (j - 1) * t - t / 2, yt = yb + t;
      return function () {
        var m = mode.s.v, p = [], q = [], i, n = 30;
        var yc = (1 - m) * (yb + yt) / 2;
        for (i = 0; i <= n; i++) { var s = -L / 2 + L * i / n; p.push(pt(s, yt, yc)); q.push(pt(s, yb, yc)); }
        return p.concat(q.reverse());
      };
    }
    var cols = [K.blue, K.teal, K.blue];
    var bds = [0, 1, 2].map(function (j) { return S.polygon(board(j), { color: K.white, fill: cols[j], fillOpacity: 0.3, width: 2 }); });
    var P = S.arrow([cx, y0 + 3.2], [cx, y0 + 1.1], { color: K.red, width: 3 });
    var lab1 = S.text([cx, -2.4], 'ván rời: đầu các ván lệch nhau', { color: K.yellow, size: 0.85 });
    var lab2 = S.text([cx, -2.4], 'ván dán chặt: không còn trượt, keo chịu lực', { color: K.green, size: 0.85 });
    var f = S.tex([cx, -3.6], 'q = \\dfrac{V\\,Q}{I}', { color: K.white, size: 1.1 });
    S.step('Ba tấm ván đặt chồng lên nhau, chưa liên kết.', [S.create(bds)], { wait: 0.3 });
    S.step('Ấn lực ở giữa: mỗi tấm ván cong riêng quanh trục của nó, mặt dưới tấm trên dãn ra còn mặt trên tấm dưới co lại, nên các đầu ván <b>trượt lệch</b> nhau.',
      [S.create(P), S.set(k, { v: 0.09 }, { dur: 2, delay: 0.4 }), S.write(lab1, { delay: 1.5 })]);
    S.step('Dán chặt các tấm: cả khối cong như một dầm, mặt cắt vẫn phẳng. Muốn vậy, lớp keo phải chịu một lực trượt nằm ngang.',
      [S.fadeOut(lab1), S.set(mode, { v: 1 }, { dur: 2 }), S.write(lab2, { delay: 1.5 })]);
    S.step('Lực trượt trên một đơn vị chiều dài dầm gọi là <b>dòng cắt</b>: $q = VQ/I$.', [S.write(f)], { wait: 1 });
  }
});
