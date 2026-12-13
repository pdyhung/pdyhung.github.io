/* Hoạt hình ch04 bài 2: Tag — nhãn lấy từ tham số Mark (Instance) + Type name (Type); đếm tag; cao độ sàn */
GeoAnim.register('ch04_tag', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function fx(x, d) { return x.toFixed(d).replace('.', '{,}'); }
    function lagC(list, gap, delay) { return S.lag(list.map(function (o) { return S.create(o); }), gap, delay); }
    var xs = [-5.5, -1.83, 1.83, 5.5], ys = [2, 0, -2];
    var nx = xs.length, ny = ys.length;
    var hT = S.value(400);
    var slabs = [], bx = [], by = [], cols = [], tags = [];
    var i, j;
    for (j = 0; j < ny - 1; j++) for (i = 0; i < nx - 1; i++)
      slabs.push(S.polygon([[xs[i], ys[j]], [xs[i + 1], ys[j]], [xs[i + 1], ys[j + 1]], [xs[i], ys[j + 1]]], { color: K.purple, width: 1, fill: K.purple, fillOpacity: 0.12 }));
    for (j = 0; j < ny; j++) for (i = 0; i < nx - 1; i++)
      bx.push(S.segment([xs[i], ys[j]], [xs[i + 1], ys[j]], { color: K.blue, width: 5 }));
    for (i = 0; i < nx; i++) for (j = 0; j < ny - 1; j++)
      by.push(S.segment([xs[i], ys[j]], [xs[i], ys[j + 1]], { color: K.green, width: 5 }));
    for (i = 0; i < nx; i++) for (j = 0; j < ny; j++)
      cols.push(S.polygon([[xs[i] - 0.17, ys[j] - 0.17], [xs[i] + 0.17, ys[j] - 0.17], [xs[i] + 0.17, ys[j] + 0.17], [xs[i] - 0.17, ys[j] + 0.17]], { color: K.red, width: 2, fill: K.red, fillOpacity: 0.7 }));
    var n = 0;
    for (j = 0; j < ny; j++) for (i = 0; i < nx - 1; i++) {
      n++;
      tags.push((function (k, cx, cy) {
        return S.tex([cx, cy + 0.32], function () { return '\\text{D1-' + k + '}\\,(220{\\times}' + Math.round(hT.s.v) + ')'; }, { color: K.yellow, size: 0.62 });
      })(n, (xs[i] + xs[i + 1]) / 2, ys[j]));
    }
    var nBX = (nx - 1) * ny, nBY = nx * (ny - 1), nC = nx * ny, nS = (nx - 1) * (ny - 1), nAll = nBX + nBY + nC + nS;

    var mark = S.tex([-7.6, 3.9], '\\text{Mark}=\\text{D1-1}', { color: K.orange, size: 0.8, anchor: 'left' });
    var plus = S.tex([-3.3, 3.9], '+', { color: K.white, size: 0.9 });
    var typ = S.tex([-2.7, 3.9], '\\text{Type}=220{\\times}400', { color: K.teal, size: 0.8, anchor: 'left' });
    var arr = S.arrow([1.5, 3.9], [2.5, 3.9], { color: K.white, width: 3 });
    var res = S.tex([2.8, 3.9], function () { return '\\text{D1-1}\\,(220{\\times}' + Math.round(hT.s.v) + ')'; }, { color: K.yellow, size: 0.85, anchor: 'left' });

    var cnt = [
      S.tex([-6.4, -3.3], '(4-1)\\cdot3=' + nBX, { color: K.blue, size: 0.8 }),
      S.tex([-2.4, -3.3], '4\\cdot(3-1)=' + nBY, { color: K.green, size: 0.8 }),
      S.tex([1.4, -3.3], '4\\cdot3=' + nC, { color: K.red, size: 0.8 }),
      S.tex([5.2, -3.3], '(4-1)(3-1)=' + nS, { color: K.purple, size: 0.8 })
    ];
    var lab = [
      S.text([-6.4, -2.75], 'dầm theo X', { color: K.blue, size: 0.65 }),
      S.text([-2.4, -2.75], 'dầm theo Y', { color: K.green, size: 0.65 }),
      S.text([1.4, -2.75], 'cột', { color: K.red, size: 0.65 }),
      S.text([5.2, -2.75], 'sàn', { color: K.purple, size: 0.65 })
    ];
    var total = S.tex([0, -4.3], nBX + '+' + nBY + '+' + nC + '+' + nS + '=' + nAll + '\\ \\text{tag}', { color: K.yellow, size: 1 });

    var zL = 3.6, off = -0.1, zF = Math.round((zL + off) * 1000) / 1000;
    var zFp = fx(zF, 3).replace('{,}', ',');
    var wc = slabs[slabs.length - 1];
    var spot = S.tex([3.67, -1], '+' + fx(zF, 3), { color: K.yellow, size: 0.9 });
    var zf = S.tex([0, -3.3], 'z=' + fx(zL, 3) + '+(' + fx(off, 3) + ')=+' + fx(zF, 3) + '\\ \\text{m}', { color: K.yellow, size: 1 });

    S.step('Mặt bằng tầng 2, lưới 4 × 3 trục: dầm, cột và sàn. Nếu gõ tay từng nhãn dầm thì khi đổi tiết diện bạn phải sửa cả loạt. Tag giúp việc này tự động.',
      [lagC(slabs, 0.08), lagC(bx.concat(by), 0.08, 0.6), lagC(cols, 0.04, 1.8)]);
    S.step('Tag đọc tham số của cấu kiện: <b>Mark</b> là tham số Instance (riêng từng dầm), <b>Type name</b> là tham số Type (chung cả kiểu). Ghép lại thành nhãn $\\text{D1-1}\\,(220{\\times}400)$.',
      [S.fadeIn(mark), S.fadeIn(plus, { delay: 0.5 }), S.fadeIn(typ, { delay: 0.8 }), S.create(arr, { delay: 1.4 }), S.write(res, { delay: 1.6 }), S.indicate(bx[0], { delay: 2, color: K.yellow }), S.fadeIn(tags[0], { delay: 2.3 })], { wait: 1 });
    S.step('<b>Tag All</b> đặt nhãn cho mọi dầm cùng lúc; mỗi dầm có Mark riêng (D1-1, D1-2, …) nhưng chung Type name.',
      [lagC(tags.slice(1), 0.15)]);
    S.step('Đổi Type dầm từ 220×400 sang 220×450: tất cả các nhãn đổi theo ngay, không cần sửa tay. Còn Mark là Instance nên mỗi nhãn vẫn giữ số riêng.',
      [S.retex(typ, '\\text{Type}=220{\\times}450'), S.set(hT, { v: 450, dur: 0.8, delay: 0.3 }), S.indicate(tags, { delay: 1, color: K.orange })]);
    S.step('Đếm số tag: dầm theo X, dầm theo Y, cột (mỗi giao điểm trục), sàn (mỗi ô). Tổng cộng ' + nAll + ' tag.',
      [S.fadeOut([mark, plus, typ, arr, res], { dur: 0.5 }), lagC(lab, 0.2), lagC(cnt, 0.3, 0.3), S.indicate(bx, { delay: 0.5 }), S.indicate(by, { delay: 1.2 }), S.indicate(cols, { delay: 1.8, color: K.yellow }), S.indicate(slabs, { delay: 2.4, color: K.yellow }), S.write(total, { delay: 3 })], { wait: 1 });
    S.step('Cao độ sàn: sàn WC hạ 100 mm so với Level 2 (+3,600). Spot Elevation đọc $z = z_{\\text{Level}} + \\text{Offset}$ ra +' + zFp + ' m.',
      [S.fadeOut(cnt.concat(lab, [total]), { dur: 0.5 }), S.set(wc, { color: K.yellow, fill: K.yellow, fillOpacity: 0.35, width: 3, delay: 0.5 }), S.fadeIn(spot, { delay: 0.8 }), S.write(zf, { delay: 1 })]);
    S.step('<b>Tóm lại:</b> nhãn = Mark (Instance) + Type name (Type); Tag All đặt hàng loạt; cao độ sàn hạ cốt = Level + Height Offset, ghi bằng Spot Elevation.',
      [S.indicate(tags[0], { color: K.yellow }), S.indicate(zf, { delay: 0.5 })], { wait: 1.5 });
  }
});
