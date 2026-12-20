/* Hoạt hình ch12 bài 2: khoá nút, mở nút, phân phối và truyền mômen cho dầm hai nhịp (Ví dụ 1) */
GeoAnim.register('ch12_khoa_mo_nut', {
  bbox: [-8, 4.8, 8, -4.6],
  build: function (S, K) {
    var xA = -5, xB = 2.2, xC = 7, y0 = 3, sc = 1.2;
    function shape(tB) {      // đường đàn hồi phóng đại: nhịp AB ngàm A, nhịp BC khớp C; tB góc xoay vẽ tại B
      var p = [], i, s;
      for (i = 0; i <= 40; i++) { s = i / 40; var L = xB - xA; p.push([xA + L * s, y0 - 0.55 * 16 * s * s * (1 - s) * (1 - s) + L * tB * (-s * s + s * s * s)]); }
      for (i = 1; i <= 40; i++) { s = i / 40; var L2 = xC - xB; p.push([xB + L2 * s, y0 - 0.3 * Math.sin(Math.PI * s) + L2 * tB * (s - 2 * s * s + s * s * s) ]); }
      return p;
    }
    var beam = S.path(shape(0), { color: K.white, width: 4 });
    var wall = S.path([[xA, y0 - 0.9], [xA, y0 + 0.9]], { color: K.grey, width: 4 });
    var sB = S.polygon([[xB, y0 - 0.1], [xB - 0.35, y0 - 0.75], [xB + 0.35, y0 - 0.75]], { color: K.white, width: 2 });
    var sC = S.polygon([[xC, y0 - 0.1], [xC - 0.35, y0 - 0.75], [xC + 0.35, y0 - 0.75]], { color: K.white, width: 2 });
    var clamp = S.polygon([[xB - 0.45, y0 - 0.45], [xB + 0.45, y0 - 0.45], [xB + 0.45, y0 + 0.45], [xB - 0.45, y0 + 0.45]], { color: K.yellow, width: 3, fill: K.yellow, fillOpacity: 0.25 });
    var lk = S.text([xB, y0 + 0.95], 'khoá', { color: K.yellow, size: 0.75 });
    var loads = [];
    for (var i = 0; i <= 6; i++) { var x = xA + 0.4 + (xB - xA - 0.8) * i / 6; loads.push(S.arrow([x, y0 + 1.3], [x, y0 + 0.25], { color: K.red, width: 2 })); }
    var P = S.arrow([(xB + xC) / 2, y0 + 1.6], [(xB + xC) / 2, y0 + 0.25], { color: K.red, width: 3 });
    var lA = S.tex([xA - 0.4, y0 + 1.2], 'A'), lB = S.tex([xB, y0 + 1.6], 'B', { size: 0.9 }), lC = S.tex([xC + 0.4, y0 + 1.1], 'C');
    var cols = [xA + 0.6, xB - 0.7, xB + 0.7, xC - 0.5], rows = [1.1, 0.1, -0.9, -1.9, -3.1];
    var heads = ['M_{AB}', 'M_{BA}', 'M_{BC}', 'M_{CB}'].map(function (t, k) { return S.tex([cols[k], rows[0]], t, { color: K.grey, size: 0.8 }); });
    var rl = ['\\text{ngàm}', '\\text{cân bằng}', '\\text{truyền}', '\\Sigma'].map(function (t, k) { return S.tex([-6.9, rows[k + 1]], t, { color: K.grey, size: 0.75 }); });
    function num(k, r, v, c) { return S.tex([cols[k], rows[r]], v, { color: c || K.white, size: 0.85 }); }
    var F = [num(0, 1, '36'), num(1, 1, '-36'), num(2, 1, '22{,}5'), num(3, 1, '0')];
    var Bl = [num(1, 2, '+6{,}35', K.blue), num(2, 2, '+7{,}15', K.blue)];
    var Co = [num(0, 3, '+3{,}18', K.green), num(3, 3, '0', K.green)];
    var Sm = [num(0, 4, '39{,}18', K.yellow), num(1, 4, '-29{,}65', K.yellow), num(2, 4, '29{,}65', K.yellow), num(3, 4, '0', K.yellow)];
    var line = S.path([[-7.6, rows[4] + 0.5], [7.6, rows[4] + 0.5]], { color: K.grey, width: 1.5 });
    var ub = S.tex([xB, -4.1], '\\text{không cân bằng: } -36 + 22{,}5 = -13{,}5', { color: K.orange, size: 0.85 });
    var dfs = S.tex([xB, -4.1], '\\mu_{BA} = 0{,}471,\\ \\mu_{BC} = 0{,}529:\\ \\ +13{,}5 \\to +6{,}35,\\ +7{,}15', { color: K.blue, size: 0.85 });
    var arcB = S.arc([xB, y0], 0.75, -20, 200, { color: K.blue, width: 3, arrow: true });
    var arrCo = S.arrow([xB - 1.2, y0 - 1.25], [xA + 1.2, y0 - 1.25], { color: K.green, width: 2.5 });
    var lco = S.tex([(xA + xB) / 2, y0 - 1.6], '\\times \\tfrac12', { color: K.green, size: 0.8 });
    S.step('Dầm $ABC$ của Ví dụ 1: ngàm tại $A$, gối tại $B$ và $C$. Bước đầu tiên: <b>khoá</b> nút $B$ để nó không xoay được.',
      [S.create([beam, wall, sB, sC]), S.write([lA, lB, lC], { delay: 0.3 }), S.lag(S.create(loads.concat([P])), 0.06, 0.5), S.create(clamp, { delay: 1.2 }), S.write(lk, { delay: 1.4 })]);
    S.step('Khi $B$ bị khoá, mỗi nhịp là một dầm ngàm. Mômen ở các đầu thanh là mômen ngàm. Nhịp $BC$ có đầu $C$ là khớp nên dùng mômen ngàm hiệu chỉnh $3PL/16 = 22{,}5$ kN·m.',
      [S.write(heads.concat(rl[0])), S.write(F, { delay: 0.6 })]);
    S.step('Hai mômen tại $B$ không triệt tiêu: nút còn chịu mômen không cân bằng $-13{,}5$ kN·m, do cái khoá gánh.',
      [S.indicate([F[1], F[2]]), S.write(ub, { delay: 0.5 })]);
    S.step('Mở khoá: nút $B$ xoay cho tới khi cân bằng. Mômen cân bằng $+13{,}5$ chia cho hai thanh theo <b>hệ số phân phối</b>, tỉ lệ với độ cứng $4EI/6$ và $3EI/4$.',
      [S.fadeOut([clamp, lk]), S.transform(beam, shape(0.35)), S.create(arcB, { delay: 0.4 }), S.fadeOut(ub, { delay: 0.6 }), S.write(dfs, { delay: 0.9 }), S.write(rl[1], { delay: 1.2 }), S.write(Bl, { delay: 1.4 })]);
    S.step('Mômen vừa thêm vào đầu $BA$ được <b>truyền</b> một nửa sang ngàm $A$: $+3{,}18$ kN·m. Đầu $C$ là khớp đã thả nên không nhận gì.',
      [S.create(arrCo), S.write(lco, { delay: 0.3 }), S.write(rl[2], { delay: 0.5 }), S.write(Co, { delay: 0.8 })]);
    S.step('Cộng từng cột: $M_{AB} = 39{,}18$, $M_{BA} = -29{,}65$, $M_{BC} = 29{,}65$ kN·m, đúng kết quả của phương pháp góc xoay – độ võng. Chỉ có một nút cần cân bằng nên một vòng là đủ.',
      [S.create(line), S.write(rl[3], { delay: 0.3 }), S.write(Sm, { delay: 0.6 })], { wait: 1.5 });
  }
});
