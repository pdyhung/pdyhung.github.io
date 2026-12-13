/* Hoạt hình ch07 bài 2: Numbering so sánh chiều dài với dung sai; 10 dầm H250 -> số mark thay đổi theo dung sai */
GeoAnim.register('ch07_numbering', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var L = [6000, 6002, 6001, 6000, 6003, 6002, 6004, 6000, 6001, 6003];
    var pal = [K.blue, K.green, K.orange, K.purple, K.pink, K.teal];
    function groups(tol) {
      var first = [], g = L.map(function (x) {
        for (var k = 0; k < first.length; k++) if (Math.abs(x - first[k]) <= tol) return k;
        first.push(x); return first.length - 1;
      });
      return { g: g, n: first.length };
    }
    var tol = S.value(2), c = S.value(0);
    function T() { return Math.round(tol.s.v); }
    var bars = [], lens = [], marks = [];
    L.forEach(function (x, i) {
      var y = 3.4 - 0.72 * i;
      bars.push(S.polygon([[-4.2, y - 0.2], [2.2, y - 0.2], [2.2, y + 0.2], [-4.2, y + 0.2]], {
        color: function () { return c.s.v > 0.5 ? pal[groups(T()).g[i] % pal.length] : K.white; },
        fill: function () { return c.s.v > 0.5 ? pal[groups(T()).g[i] % pal.length] : K.white; }, fillOpacity: 0.35, width: 2.5 }));
      lens.push(S.tex([-6.0, y], 'L=' + x + '\\,\\text{mm}', { color: K.text, size: 0.75 }));
      marks.push(S.tex([3.7, y], function () { return c.s.v > 0.5 ? 'SB\\text{-}' + (groups(T()).g[i] + 1) : '?'; }, { color: K.white, size: 0.85 }));
    });
    var tolT = S.tex([5.9, 2.4], function () { return '\\Delta = ' + T() + '\\ \\text{mm}'; }, { color: K.orange, size: 1.1 });
    var cntT = S.tex([5.9, 1.3], function () { return '\\text{số mark} = ' + groups(T()).n; }, { color: K.yellow, size: 0.95 });
    var ruleT = S.tex([6.1, -0.6], '|6003-6000| = 3 > 2', { color: K.red, size: 0.62 });
    var newT = S.tex([6.1, -1.4], '\\Rightarrow \\text{nhóm mới}', { color: K.red, size: 0.8 });
    var cfg = S.tex([0, -4.3], '\\text{Use old numbers}\\ \\cdot\\ \\text{Compare Holes}\\ \\cdot\\ \\Delta = 2\\ \\text{mm}', { color: K.yellow, size: 0.85 });

    S.step('Mười dầm H250 trông giống hệt nhau trên bản vẽ, nhưng chiều dài thực lệch nhau vài milimét.',
      [S.lag(bars.map(function (b) { return S.create(b, { dur: 0.6 }); }), 0.1), S.lag(lens.map(function (t) { return S.write(t, { dur: 0.6 }); }), 0.1, 0.4)]);
    S.step('Chưa đánh số thì mọi dầm chưa có mark: báo cáo hiện dấu "?".', [S.lag(marks.map(function (t) { return S.fadeIn(t); }), 0.08)]);
    S.step('Numbering với <b>dung sai $2$ mm</b>: so mỗi dầm với dầm đầu tiên của nhóm; lệch không quá $2$ mm thì dùng lại số.',
      [S.set(c, { v: 1, dur: 0.2 }), S.write(tolT, { delay: 0.3 }), S.write(cntT, { delay: 0.8 })]);
    S.step('Dầm $6003$ lệch dầm $6000$ tới $3$ mm, vượt dung sai, nên sang nhóm mới.',
      [S.indicate(bars[4], { dur: 1.2 }), S.indicate(lens[4], { dur: 1.2 }), S.write(ruleT, { delay: 0.5 }), S.write(newT, { delay: 1.2 })]);
    S.step('Hạ dung sai về $0$: chỉ những dầm dài đúng bằng nhau mới chung số, nên có nhiều mark hơn.',
      [S.fadeOut([ruleT, newT], { dur: 0.3 }), S.set(tol, { v: 0, dur: 2, ease: 'inOut' })]);
    S.step('Nới dung sai lên $5$ mm: tất cả dồn về một số. Dung sai quá lớn làm lẫn cấu kiện khác nhau!',
      [S.set(tol, { v: 5, dur: 2.5, ease: 'inOut' }), S.indicate(cntT, { delay: 2.5 })]);
    S.step('Thiết lập của khóa: <b>Use old numbers</b>, Compare Holes, dung sai $2$ mm, rồi lưu thành tệp @DANH SO CK.',
      [S.set(tol, { v: 2, dur: 2, ease: 'inOut' }), S.write(cfg, { delay: 1 })]);
    S.step('<b>Tóm lại:</b> Numbering gộp các cấu kiện "giống nhau" theo tiêu chí và dung sai bạn đặt; mười dầm này còn $2$ mark.',
      [S.indicate(cntT, { dur: 1.2 })], { wait: 1.2 });
  }
});
