/* Hoạt hình ch04: sao chép liên kết bằng O, Apply cho hướng ngược, sửa hàng loạt để hết va chạm */
GeoAnim.register('ch04_sao_chep_chinh_lien_ket_hang', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var N = 6, y0 = 3.0, xs = [];
    for (var i = 0; i < N; i++) xs.push(-6.2 + i * 2.5);
    function dir(i) { return i < 3 ? 1 : -1; }
    var cols = xs.map(function (x) { return S.polygon([[x - 0.4, y0 - 0.4], [x + 0.4, y0 - 0.4], [x + 0.4, y0 + 0.4], [x - 0.4, y0 + 0.4]], { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 2.5 }); });
    var nums = xs.map(function (x, i) { return S.text([x, y0 + 0.95], String(i + 1), { color: K.muted, size: 0.8 }); });
    function conn(i, col) {
      var x = xs[i], sg = dir(i), a = x + sg * 0.4, b = x + sg * 0.85, c = x + sg * 1.5;
      return [S.polygon([[a, y0 - 0.6], [b, y0 - 0.6], [b, y0 + 0.6], [a, y0 + 0.6]], { color: col, fill: col, fillOpacity: 0.4, width: 2.5 }),
        S.segment([b, y0], [c, y0], { color: col, width: 2 })];
    }
    var srcA = conn(0, K.yellow), srcB = conn(3, K.orange);
    var copiesA = [conn(1, K.yellow), conn(2, K.yellow)], copiesB = [conn(4, K.orange), conn(5, K.orange)];
    var flat = function (arr) { return arr.reduce(function (a, b) { return a.concat(b); }, []); };
    var lA = S.text([-5.4, y0 - 1.3], 'nguồn A (+X)', { color: K.yellow, size: 0.85 });
    var lB = S.text([2.1, y0 - 1.3], 'nguồn B (−X)', { color: K.orange, size: 0.85 });
    var keyO = S.text([-0.0, 0.8], 'phím O: chỉ chép sang vị trí cùng phương, cùng chiều, cùng kích thước', { color: K.white, size: 0.85 });
    var wrong = S.polygon([[xs[3] - 0.4, y0 - 0.4], [xs[3] + 0.4, y0 - 0.4], [xs[3] + 0.4, y0 + 0.4], [xs[3] - 0.4, y0 + 0.4]], { color: K.red, width: 3, dash: 6 });
    var cnt = S.tex([0, 0.0], '6 \\text{ nút} = 2 \\text{ nguồn tạo tay} + 4 \\text{ nút chép (O)}', { color: K.green, size: 1.0 });

    /* ---------- va chạm ---------- */
    var cx = -4.8, cy = -2.9;
    var web = S.polygon([[cx - 0.08, cy - 1.3], [cx + 0.08, cy - 1.3], [cx + 0.08, cy + 1.3], [cx - 0.08, cy + 1.3]], { color: K.blue, fill: K.blue, fillOpacity: 0.4, width: 2.5 });
    var lw = S.text([cx, cy - 1.55], 'bụng cột', { color: K.blue, size: 0.8 });
    var stA = S.polygon([[cx - 2.4, cy - 0.35], [cx + 0.9, cy - 0.35], [cx + 0.9, cy + 0.35], [cx - 2.4, cy + 0.35]], { color: K.green, fill: K.green, fillOpacity: 0.35, width: 2.5 });
    var stB = S.polygon([[cx - 0.9, cy - 0.35], [cx + 2.4, cy - 0.35], [cx + 2.4, cy + 0.35], [cx - 0.9, cy + 0.35]], { color: K.purple, fill: K.purple, fillOpacity: 0.35, width: 2.5 });
    var clash = S.polygon([[cx - 0.9, cy - 0.35], [cx + 0.9, cy - 0.35], [cx + 0.9, cy + 0.35], [cx - 0.9, cy + 0.35]], { color: K.red, fill: K.red, fillOpacity: 0.65, width: 2 });
    var lcl = S.tex([cx + 3.9, cy + 0.9], '4 \\text{ clashes (PLATE)}', { color: K.red, size: 0.95 });
    var lsa = S.text([cx - 1.5, cy + 0.75], 'sườn 187 trái', { color: K.green, size: 0.8 });
    var lsb = S.text([cx + 1.5, cy - 0.75], 'sườn 187 phải', { color: K.purple, size: 0.8 });
    var fixT = S.tex([cx + 6.6, cy + 0.9], '\\text{far side} = \\text{None}', { color: K.orange, size: 0.95 });
    var zero = S.tex([cx + 6.6, cy - 0.4], '0 \\text{ clashes}', { color: K.green, size: 1.1 });
    var batch = S.text([cx + 6.3, cy - 1.3], 'chọn 1 liên kết đã sửa + giữ Ctrl chọn các nút còn lại, rồi Modify', { color: K.white, size: 0.78 });

    S.step('Khung BT-01 có hàng chục nút giống nhau. Làm tay từng nút vừa lâu vừa dễ sai, nên ta làm <b>một</b> nút thật đúng rồi sao chép.',
      [S.create(cols, { dur: 1 }), S.lag(S.write(nums), 0.1, 0.5), S.create(srcA, { delay: 1.2 }), S.write(lA, { delay: 1.8 })]);
    S.step('Bấm liên kết nguồn, nhấn <b>O</b>, rồi bấm các cột đích cùng chiều: bản sao hiện ra với đúng thuộc tính của nguồn.',
      [S.write(keyO), S.lag(copiesA.map(function (c) { return S.fadeIn(c, { shift: [-1.5, 0], dur: 0.9 }); }), 0.6, 1.2)]);
    S.step('Nút 4 quay <b>ngược chiều</b> (−X): O không dùng được ở đây.',
      [S.create(cols.slice(0, 0).concat([wrong])), S.indicate(cols[3], { color: K.red })]);
    S.step('Ta tạo một nguồn riêng cho hướng −X: mở hộp thoại, <b>Apply</b> rồi làm như tạo mới, hoặc làm tay nút 4.',
      [S.fadeOut(wrong, { dur: 0.4 }), S.create(srcB, { delay: 0.5 }), S.write(lB, { delay: 1 })]);
    S.step('Rồi O cho các nút còn lại của cùng hướng.',
      [S.lag(copiesB.map(function (c) { return S.fadeIn(c, { shift: [1.5, 0], dur: 0.9 }); }), 0.6)]);
    S.step('Kết quả: 6 nút chỉ cần <b>2</b> liên kết gốc làm tay, 4 nút còn lại sao chép.',
      [S.write(cnt), S.indicate(cnt, { delay: 0.8 })]);
    S.step('Nút giữa hai dầm: nếu cả hai liên kết 187 đều tạo sườn <b>far side</b> thì hai sườn đè lên nhau — Clash check báo <b>4 clashes</b>.',
      [S.create(web), S.write(lw, { delay: 0.4 }), S.create([stA, stB], { delay: 0.6 }), S.fadeIn(clash, { delay: 1.4 }), S.write(lcl, { delay: 1.6 }),
        S.write(lsa, { delay: 1.2 }), S.write(lsb, { delay: 1.2 })]);
    S.step('Sửa: tab Stiffener, đặt sườn <b>far side</b> là <b>None</b>, Modify. Làm hàng loạt: chọn liên kết đã sửa, giữ Ctrl chọn các nút khác rồi Modify.',
      [S.write(fixT), S.fadeOut([stB, clash, lcl, lsb], { delay: 1.0, dur: 0.8 }), S.write(batch, { delay: 1.4 }), S.write(zero, { delay: 2.0 })], { wait: 1.5 });
  }
});
