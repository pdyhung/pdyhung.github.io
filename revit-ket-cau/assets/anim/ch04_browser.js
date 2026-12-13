/* Hoạt hình ch04 bài 6: tham số Bộ môn/Hạng mục + Browser Organization biến danh sách phẳng thành cây */
GeoAnim.register('ch04_browser', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function lagC(list, gap, delay) { return S.lag(list.map(function (o) { return S.create(o); }), gap, delay); }
    var DIS = { 'Kết cấu': K.blue, 'Kiến trúc': K.green, 'Cơ điện': K.purple };
    var V = [];
    [1, 2].forEach(function (t) {
      V.push(['MB kết cấu T' + t, 'Kết cấu', 'Mặt bằng']);
      V.push(['MB cột T' + t, 'Kết cấu', 'Mặt bằng']);
      V.push(['MB kiến trúc T' + t, 'Kiến trúc', 'Mặt bằng']);
      V.push(['MC dầm T' + t, 'Kết cấu', 'Mặt cắt']);
    });
    V.push(['Mặt đứng 1', 'Kiến trúc', 'Mặt đứng']);
    V.push(['Mặt đứng 2', 'Kiến trúc', 'Mặt đứng']);
    V.push(['Mô hình 3D', 'Kết cấu', '3D']);
    V.push(['MB cơ điện', 'Cơ điện', 'Mặt bằng']);
    var n = 2, N = 4 * n + 4;
    var rowY = function (i) { return 3.5 - i * 0.55; };
    var names = [], dis = [], cat = [];
    V.forEach(function (v, i) {
      names.push(S.text([-7.8, rowY(i)], v[0], { color: K.text, size: 0.62, anchor: 'left' }));
      dis.push(S.text([-4.7, rowY(i)], v[1], { color: DIS[v[1]], size: 0.62, anchor: 'left' }));
      cat.push(S.text([-2.7, rowY(i)], v[2], { color: K.grey, size: 0.62, anchor: 'left' }));
    });
    var hdr = [
      S.text([-7.8, 4.4], 'Khung nhìn', { color: K.white, size: 0.7, anchor: 'left' }),
      S.text([-4.7, 4.4], 'Bộ môn', { color: K.orange, size: 0.7, anchor: 'left' }),
      S.text([-2.7, 4.4], 'Hạng mục', { color: K.teal, size: 0.7, anchor: 'left' })
    ];
    var fN = S.tex([-4.2, -4.3], 'N=4n+4=4\\cdot' + n + '+4=' + N, { color: K.yellow, size: 0.9 });
    // cây
    var groups = ['Kết cấu', 'Kiến trúc', 'Cơ điện'], tree = [], ty = 3.8, treeSum = 0, cntTx = [];
    var counts = {};
    groups.forEach(function (g) {
      var inG = V.filter(function (v) { return v[1] === g; });
      tree.push(S.text([0.6, ty], g + ' (' + inG.length + ')', { color: DIS[g], size: 0.8, anchor: 'left' }));
      treeSum += inG.length; counts[g] = inG.length; ty -= 0.7;
      var cats = []; inG.forEach(function (v) { if (cats.indexOf(v[2]) < 0) cats.push(v[2]); });
      cats.forEach(function (c) {
        var m = inG.filter(function (v) { return v[2] === c; }).length;
        tree.push(S.text([1.5, ty], c + ' (' + m + ')', { color: K.grey, size: 0.68, anchor: 'left' }));
        ty -= 0.62;
      });
      ty -= 0.2;
    });
    var cap = S.text([4.6, 4.4], 'Browser Organization', { color: K.yellow, size: 0.7 });
    var rule = S.tex([4.6, -2.7], '\\text{Group by: Bộ môn}\\ \\to\\ \\text{Then by: Hạng mục}', { color: K.yellow, size: 0.62 });
    var fSum = S.tex([4.2, -4.4], counts['Kết cấu'] + '+' + counts['Kiến trúc'] + '+' + counts['Cơ điện'] + '=' + treeSum + '=N', { color: K.yellow, size: 0.9 });
    var extraRow = S.text([-7.8, rowY(V.length)], 'MB móng (chưa điền)', { color: K.red, size: 0.62, anchor: 'left' });
    var qq = S.text([0.6, ty], '??? (1)', { color: K.red, size: 0.8, anchor: 'left' });
    var qq2 = S.text([1.5, ty - 0.6], 'MB móng', { color: K.red, size: 0.68, anchor: 'left' });
    var fN2 = S.tex([-4.2, -4.3], 'N=' + (N + 1), { color: K.red, size: 0.9 });

    S.step('Một dự án chỉ 2 tầng đã có ' + N + ' khung nhìn: mặt bằng kết cấu, mặt bằng cột, mặt bằng kiến trúc, mặt cắt dầm cho mỗi tầng, cộng 4 khung nhìn chung. Danh sách phẳng khó tìm.',
      [S.fadeIn(hdr[0]), lagC(names, 0.12, 0.4), S.write(fN, { delay: 2.3 })], { wait: 1 });
    S.step('Tạo hai <b>Project Parameter</b> gắn cho Views: <b>Bộ môn</b> và <b>Hạng mục</b>, rồi điền giá trị cho từng khung nhìn.',
      [S.fadeIn(hdr[1]), S.fadeIn(hdr[2], { delay: 0.4 }), lagC(dis, 0.1, 0.8), lagC(cat, 0.1, 1.4)], { wait: 1 });
    S.step('Trong <b>Browser Organization</b> đặt Group by = Bộ môn, Then by = Hạng mục: Project Browser tự xếp thành cây thư mục.',
      [S.fadeIn(cap), S.write(rule, { delay: 0.3 }), S.set(names.concat(dis, cat), { opacity: 0.35, dur: 0.8, delay: 0.5 }), lagC(tree, 0.18, 1)]);
    S.step('Kiểm tra: số khung nhìn trong các nhóm cộng lại đúng bằng $N = ' + N + '$, không thiếu cái nào.',
      [S.fadeOut(rule, { dur: 0.4 }), S.write(fSum, { delay: 0.4 }), S.indicate(tree.filter(function (_, i) { return true; }), { delay: 1, color: K.yellow })]);
    S.step('Khung nhìn chưa điền tham số sẽ rơi vào nhóm <b>???</b>. Thêm "MB móng" mà quên điền thì nó nằm riêng ở đó, và $N$ tăng lên ' + (N + 1) + '.',
      [S.fadeOut(fSum, { dur: 0.4 }), S.fadeIn(extraRow), S.fadeIn([qq, qq2], { delay: 0.6 }), S.retex(fN, 'N=' + (N + 1), { delay: 0.8 }), S.indicate(qq, { delay: 1, color: K.red })]);
    S.step('<b>Tóm lại:</b> tạo Project Parameter, đặt Group by / Then by trong Browser Organization, rồi điền giá trị cho từng khung nhìn và Sheet; cây gọn, ai mở dự án cũng tìm đúng.',
      [S.indicate([tree[0], tree[4], tree[8]], { dur: 1.2 })], { wait: 1.5 });
  }
});
