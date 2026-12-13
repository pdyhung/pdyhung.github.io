/* Hoạt hình ch02 b2: Modify khác Create; đo khoảng cách F, H, V; xóa đường đo bằng R */
GeoAnim.register('ch02_sua_luoi_do_khoang_cach', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var k = 0.6, ox = -6.8, oy = -2.6, ext = 0.6;
    var bB = S.value(3000), bC = S.value(6000);
    function xs(i) { return ox + [0, bB.s.v, bC.s.v][i] * k / 1000; }
    function ys(j) { return oy + [0, 3000, 6000][j] * k / 1000; }
    var topY = ys(2) + ext, botY = oy - ext;
    function build(color, w, dash) {
      var o = { lines: [], i: 0 };
      [0, 1, 2].forEach(function (i) {
        o.lines.push(S.segment(function () { return [xs(i), botY]; }, function () { return [xs(i), topY]; }, { color: color, width: w, dash: dash }));
        o.lines.push(S.segment(function () { return [ox - ext, ys(i)]; }, function () { return [xs(2) + ext, ys(i)]; }, { color: color, width: w, dash: dash }));
      });
      return o.lines;
    }
    var grid = build(K.blue, 2.5, 0);
    var dup = build(K.red, 5, 9);
    var labsX = [], labsY = [];
    ['A', 'B', 'C'].forEach(function (n, i) { labsX.push(S.tex(function () { return [xs(i), topY + 0.45]; }, n, { color: K.blue })); });
    ['1', '2', '3'].forEach(function (n, j) { labsY.push(S.tex([ox - ext - 0.45, ys(j)], n, { color: K.green })); });
    var cnt = S.value(3);
    var px = 1.4;
    var tCnt = S.tex([px, 3.6], function () { return 'n_X = ' + Math.round(cnt.s.v); }, { color: K.white, size: 1.2, anchor: 'left' });
    var tField = S.tex([px, 3.6], '\\text{X}:\\; 0 \\quad 3000 \\quad 3000', { color: K.blue, size: 1, anchor: 'left' });
    var tPos = S.tex([px, 2.4], '\\Rightarrow\\; 0;\\; 3000;\\; 6000', { color: K.yellow, size: 1, anchor: 'left' });
    var tField2 = S.tex([px, 3.6], '\\text{X}:\\; 0 \\quad 5000 \\quad 4000', { color: K.blue, size: 1, anchor: 'left' });
    var tPos2 = S.tex([px, 2.4], '\\Rightarrow\\; 0;\\; 5000;\\; 9000', { color: K.yellow, size: 1, anchor: 'left' });
    var warn = S.text([px, 2.3], 'Create: thêm bộ lưới mới chồng lên', { color: K.red, size: 0.85, anchor: 'left' });
    var ok = S.text([px, 2.3], 'Modify sửa chính lưới đang có', { color: K.green, size: 0.9, anchor: 'left' });
    /* đo khoảng cách A1 -> C3 */
    var P1 = S.point(function () { return [xs(0), ys(0)]; }, { color: K.yellow, r: 5, label: 'A1', labelDir: [-0.5, -0.35] });
    var P2 = S.point(function () { return [xs(2), ys(2)]; }, { color: K.yellow, r: 5, label: 'C3', labelDir: [0.5, 0.35] });
    var Pc = S.point(function () { return [xs(2), ys(0)]; }, { color: K.white, r: 3 });
    var segF = S.segment(P1, P2, { color: K.yellow, width: 3.5 });
    var segH = S.segment(P1, Pc, { color: K.blue, width: 3.5 });
    var segV = S.segment(Pc, P2, { color: K.green, width: 3.5 });
    var dxm = 6000, dym = 6000, dist = Math.hypot(dxm, dym);
    var lH = S.tex(function () { return [(xs(0) + xs(2)) / 2, ys(0) - 0.95]; }, '\\text{H}: ' + dxm, { color: K.blue, size: 0.85 });
    var lV = S.tex(function () { return [xs(2) + 0.95, (ys(0) + ys(2)) / 2 + 0.5]; }, '\\text{V}: ' + dym, { color: K.green, size: 0.85 });
    var lF = S.tex([px, 3.6], '\\text{F}:\\; \\sqrt{6000^2 + 6000^2} \\approx ' + S.fmt(dist, 2), { color: K.yellow, size: 0.95, anchor: 'left' });
    var kF = S.tex([px + 0.2, 0.9], '\\boxed{\\text{F}}\\ \\text{chéo}', { color: K.yellow, size: 0.9, anchor: 'left' });
    var kH = S.tex([px + 0.2, -0.1], '\\boxed{\\text{H}}\\ \\text{ngang}', { color: K.blue, size: 0.9, anchor: 'left' });
    var kV = S.tex([px + 0.2, -1.1], '\\boxed{\\text{V}}\\ \\text{dọc}', { color: K.green, size: 0.9, anchor: 'left' });
    var kR = S.tex([px + 0.2, -2.1], '\\boxed{\\text{R}}\\ \\text{xóa đường đo}', { color: K.muted, size: 0.9, anchor: 'left' });

    S.step('Lưới BT-01 vừa dựng: hộp thoại nhập <b>0 3000 3000</b> cho X và Y, nên chỉ có <b>ba</b> trục theo mỗi phương.',
      [S.lag(S.create(grid, { dur: 0.9 }), 0.12), S.lag(S.write(labsX.concat(labsY)), 0.1, 1), S.write(tCnt, { delay: 1.2 })]);
    S.step('Lỡ bấm <b>Create</b> thêm lần nữa: Tekla tạo bộ lưới <b>mới</b> chồng khít lên bộ cũ (nét đỏ). Số trục X thành 6!',
      [S.create(dup, { dur: 1 }), S.set(cnt, { v: 6, dur: 1, delay: 0.5 }), S.fadeIn(warn, { delay: 1 }), S.indicate(tCnt, { color: K.red, delay: 1.2 })]);
    S.step('Cách sửa: xóa bộ thừa và dùng <b>Modify</b>, nút này cập nhật chính lưới đang chọn.',
      [S.fadeOut(dup, { dur: 0.6 }), S.set(cnt, { v: 3, dur: 0.8 }), S.fadeOut(warn, { dur: 0.4 }), S.fadeIn(ok, { delay: 0.6 })]);
    S.step('Đổi ô X thành <b>0 5000 4000</b> rồi Modify: trục B lùi sang 5000, trục C sang 5000 + 4000 = 9000.',
      [S.fadeOut([tCnt, ok], { dur: 0.3 }), S.write(tField, { delay: 0.3 }), S.retex(tField, '\\text{X}:\\; 0 \\quad 5000 \\quad 4000', { delay: 1.2 }),
       S.set(bB, { v: 5000, dur: 1.5, delay: 1.2 }), S.set(bC, { v: 9000, dur: 1.5, delay: 1.2 }), S.write(tPos2, { delay: 1.8 })]);
    S.step('Hoàn tác về 0 3000 3000 để đo thử. Số đo chỉ để <b>kiểm tra</b>, đường đo không thuộc mô hình.',
      [S.fadeOut([tPos2], { dur: 0.3 }), S.retex(tField, '\\text{X}:\\; 0 \\quad 3000 \\quad 3000', { delay: 0.3 }),
       S.set(bB, { v: 3000, dur: 1.2, delay: 0.3 }), S.set(bC, { v: 6000, dur: 1.2, delay: 0.3 }), S.write(tPos, { delay: 1 })]);
    S.step('Phím <b>F</b> đo khoảng cách thẳng giữa A1 và C3: chênh X = 6000, chênh Y = 6000.',
      [S.fadeOut([tField, tPos], { dur: 0.3 }), S.create([P1, P2]), S.create(segF, { delay: 0.5 }), S.write(lF, { delay: 1 })]);
    S.step('Hai phép đo thành phần: <b>H</b> đo hình chiếu ngang, <b>V</b> đo hình chiếu đứng — đều 6000. Chéo là cạnh huyền: $\\sqrt{6000^2 + 6000^2}$.',
      [S.create([segH, segV, Pc]), S.write([lH, lV], { delay: 0.8 }), S.indicate(segF, { delay: 1.5 })]);
    S.step('Phím tắt do khóa đặt trong Keyboard shortcuts: F, H, V để đo; <b>R</b> vẽ lại khung nhìn, xóa các đường đo tạm.',
      [S.fadeOut(lF, { dur: 0.3 }), S.lag([S.write(kF), S.write(kH), S.write(kV), S.write(kR)], 0.35, 0.3)]);
    S.step('Bấm R: đường đo biến mất, lưới và mô hình vẫn nguyên. Nhớ: sửa lưới bằng <b>Modify</b>, không bấm Create lại.',
      [S.fadeOut([segF, segH, segV, Pc, P1, P2, lH, lV], { dur: 0.8 }), S.indicate(kR, { delay: 0.3 }), S.indicate(grid[0], { delay: 1 })], { wait: 1.2 });
  }
});
