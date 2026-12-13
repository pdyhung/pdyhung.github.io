/* Hoạt hình ch04: Component catalog — tìm, chèn, chỉnh, lưu; lỗ = d + tolerance, e ≥ 1,5d, s ≥ 2,5d */
GeoAnim.register('ch04_catalog', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function dim(p, q, txt, o, col, sz) { /* đoạn kích thước + nhãn; o = vectơ lệch nhãn */
      var m = [(p[0] + q[0]) / 2 + o[0], (p[1] + q[1]) / 2 + o[1]];
      return [S.segment(p, q, { color: col, width: 2 }), S.tex(m, txt, { color: col, size: sz || 0.8 })];
    }

    var d = 24, tol = 2, hole = d + tol, emin = 1.5 * d, smin = 2.5 * d;
    var fm = function (x) { return S.fmt(x, x % 1 ? 1 : 0); };
    /* Dầm bắt vào cột (mặt đứng) */
    var col = S.polygon([[-6, -4], [-5, -4], [-5, 3.8], [-6, 3.8]], { color: K.blue, fill: K.blue, fillOpacity: 0.2, width: 3 });
    var beam = S.polygon([[-4.9, 0.6], [1.4, 0.6], [1.4, 2.0], [-4.9, 2.0]], { color: K.green, fill: K.green, fillOpacity: 0.2, width: 3 });
    var lcol = S.text([-6.9, -4.6], 'Cột', { color: K.blue, anchor: 'left' });
    var lbeam = S.text([-2.6, 2.6], 'Dầm', { color: K.green });
    var q = S.tex([-4.95, 1.3], '?', { color: K.yellow, size: 1.6 });
    /* Catalog */
    var rows = [['1042', 'Base plate', 3.1], ['144', 'Beam to column', 1.6], ['185', 'Beam to beam', 0.1]].map(function (r) {
      return { box: S.polygon([[2.2, r[2] + 0.55], [7.6, r[2] + 0.55], [7.6, r[2] - 0.55], [2.2, r[2] - 0.55]], { color: K.muted, fill: K.muted, fillOpacity: 0.1, width: 2 }),
               tx: S.text([2.5, r[2]], '<b>' + r[0] + '</b>  ' + r[1], { anchor: 'left', color: K.text }) };
    });
    var search = S.text([2.2, 4.3], 'Search: <b>beam to column</b>', { anchor: 'left', color: K.yellow });
    /* Thứ tự chọn */
    var n1 = S.point([-5.5, 3.0], { color: K.blue, r: 9, label: '1', labelDir: [0, 0.6] });
    var n2 = S.point([0.4, 1.3], { color: K.green, r: 9, label: '2', labelDir: [0, 0.6] });
    var t1 = S.text([-4.7, 3.5], 'phần tử chính (đỡ)', { color: K.blue, anchor: 'left', size: 0.9 });
    var t2 = S.text([-0.2, -0.4], 'phần tử phụ (được đỡ)', { color: K.green, size: 0.9 });
    /* Liên kết */
    var plate = S.polygon([[-4.9, 0.4], [-4.7, 0.4], [-4.7, 2.2], [-4.9, 2.2]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.8, width: 2 });
    var bolts = [0.8, 1.3, 1.8].map(function (y) { return S.segment([-5.2, y], [-4.45, y], { color: K.orange, width: 4 }); });
    var lplate = S.text([-3.4, -1.2], 'bản mã + bu lông', { color: K.yellow, size: 0.9 });
    /* Chi tiết lỗ */
    var cx = 5, cy = -1.9, k = 0.1;
    var rod = S.circle([cx, cy], d / 2 * k, { color: K.green, fill: K.green, fillOpacity: 0.5, width: 3 });
    var hl = S.circle([cx, cy], hole / 2 * k, { color: K.yellow, width: 3 });
    var ld = S.tex([cx, cy + 1.9], 'd = ' + d + ' \\text{ (bu lông)}', { color: K.green, size: 0.9 });
    var lh = S.tex([cx, cy - 1.7], '\\varnothing_{\\text{lỗ}} = d + \\text{tol.}', { color: K.yellow, size: 0.95 });
    var lh2 = S.tex([cx, cy - 2.4], '= ' + d + ' + ' + tol + ' = ' + hole, { color: K.yellow, size: 1.1 });
    /* e, s tối thiểu */
    var kk = 0.04, x0 = 2.3, yb = -2.4, pr = 0.5;
    var pl = S.polygon([[x0, yb + 0.9], [x0 + (2 * emin + smin) * kk, yb + 0.9], [x0 + (2 * emin + smin) * kk, yb - 0.9], [x0, yb - 0.9]], { color: K.white, fill: K.white, fillOpacity: 0.1, width: 2 });
    var b1 = S.circle([x0 + emin * kk, yb], pr, { color: K.yellow, width: 3 });
    var b2 = S.circle([x0 + (emin + smin) * kk, yb], pr, { color: K.yellow, width: 3 });
    var de = dim([x0, yb - 1.25], [x0 + emin * kk, yb - 1.25], 'e \\ge ' + fm(emin), [0, -0.5], K.orange, 0.8);
    var ds = dim([x0 + emin * kk, yb - 1.25], [x0 + (emin + smin) * kk, yb - 1.25], 's \\ge ' + fm(smin), [0, -0.5], K.purple, 0.8);
    var f1 = S.tex([5, -0.5], 'e_{\\min} = 1{,}5\\,d = ' + fm(emin), { size: 1, color: K.orange });
    var f2 = S.tex([5, -1.2], 's_{\\min} = 2{,}5\\,d = ' + fm(smin), { size: 1, color: K.purple });
    var sv = S.text([-1.8, -3.5], 'Save as: <b>144-H250</b>', { color: K.yellow });
    var sv2 = S.text([-1.8, -4.3], '(số hiệu – tiết diện, để dùng lại)', { color: K.muted, size: 0.85 });

    S.step('Một <b>nút liên kết</b>: dầm bắt vào cột. Vẽ tay từng bản mã, từng lỗ bu lông cho hàng chục nút thì rất lâu.',
      [S.create(col), S.create(beam, { delay: 0.5 }), S.fadeIn([lcol, lbeam], { delay: 0.8 }), S.write(q, { delay: 1.2 })]);
    S.step('Tekla có sẵn hàng trăm liên kết trong <b>Component catalog</b> (Ctrl+F). Gõ từ khóa vào ô Search và chọn liên kết giống bản vẽ nhất.',
      [S.fadeIn(search), S.lag(rows.map(function (r) { return [S.create(r.box), S.fadeIn(r.tx)]; }), 0.3, 0.4)]);
    S.step('Dầm vào cánh cột nên chọn <b>144</b>. Không có liên kết nào giống 100%: chọn gần nhất rồi chỉnh thông số.',
      [S.set(rows[1].box, { color: K.yellow, fill: K.yellow, fillOpacity: 0.25 }), S.indicate(rows[1].tx, { color: K.yellow })]);
    S.step('Chèn: bấm <b>cột trước</b> (phần tử chính, đỡ), rồi bấm <b>dầm</b> (phần tử phụ, được đỡ).',
      [S.fadeOut(q), S.create(n1), S.fadeIn(t1, { delay: 0.3 }), S.create(n2, { delay: 1.2 }), S.fadeIn(t2, { delay: 1.5 })]);
    S.step('Liên kết tự dựng: bản mã và bu lông xuất hiện ở đầu dầm. Mở hộp thoại, đổi số liệu thì cả liên kết đổi theo.',
      [S.fadeOut([n1, n2, t1, t2]), S.fadeOut([rows[0].box, rows[0].tx, rows[2].box, rows[2].tx, search]), S.create(plate, { delay: 0.4 }), S.lag(bolts.map(function (b) { return S.create(b); }), 0.2, 0.9), S.fadeIn(lplate, { delay: 1.3 })]);
    S.step('Lỗ phải rộng hơn bu lông mới lắp được: đường kính lỗ = $d$ + tolerance. Bu lông M24, tolerance 2 cho lỗ Ø26.',
      [S.create(rod), S.create(hl, { delay: 0.8 }), S.fadeIn(ld, { delay: 0.3 }), S.write([lh, lh2], { delay: 1.2 })]);
    S.step('Hai khoảng cách tối thiểu (TCVN 5575): tim bu lông tới mép $\\ge 1{,}5d$, giữa hai tim $\\ge 2{,}5d$. Với M24: 36 và 60 mm.',
      [S.fadeOut([rod, hl, ld, lh, lh2]), S.fadeOut([rows[1].box, rows[1].tx]), S.create(pl, { delay: 0.4 }), S.create([b1, b2], { delay: 0.8 }), S.fadeIn([de, ds], { delay: 1.4 }), S.write([f1, f2], { delay: 1.8 })]);
    S.step('Chỉnh xong thì <b>Save as</b> với tên "số hiệu–tiết diện" để dùng lại ở dự án khác. Quy trình: <b>tìm → chèn → chỉnh → lưu</b>.',
      [S.fadeIn([sv, sv2]), S.indicate(sv, { color: K.yellow, dur: 1.2 })], { wait: 1.5 });
  }
});
