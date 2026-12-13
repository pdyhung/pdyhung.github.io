/* Hoạt hình ch07 bài 3: chọn tập đối tượng -> Assembly list / Part list / Material list; kiểm chéo tổng khối lượng */
GeoAnim.register('ch07_bao_cao', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var g300 = (2 * 150 * 9 + (300 - 18) * 6.5) * 7850e-6, g250 = (2 * 125 * 9 + (250 - 18) * 6) * 7850e-6;
    var wc = g300 * 6, wb = g250 * 6, qc = 4, qb = 12;
    var W = qc * wc + qb * wb, Wmiss = qc * wc + (qb - 2) * wb;
    var f = function (x) { return S.fmt(x, 1); };
    var cols = [], beams = [], i;
    for (i = 0; i < qc; i++) cols.push(S.polygon([[-4.5 + 3 * i - 0.25, 1.6], [-4.5 + 3 * i + 0.25, 1.6], [-4.5 + 3 * i + 0.25, 4.2], [-4.5 + 3 * i - 0.25, 4.2]], { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 2.5 }));
    for (i = 0; i < qb; i++) beams.push(S.polygon([[-5.5 + 0.9 * i, 0.4], [-4.95 + 0.9 * i, 0.4], [-4.95 + 0.9 * i, 0.8], [-5.5 + 0.9 * i, 0.8]], { color: K.green, fill: K.green, fillOpacity: 0.35, width: 2.5 }));
    var lc = S.tex([6.6, 2.9], 'SC\\text{-}1\\times ' + qc, { color: K.blue, size: 0.8 });
    var lb = S.tex([6.6, 0.6], 'SB\\text{-}1\\times ' + qb, { color: K.green, size: 0.8 });
    var sel = S.polygon([[-6, 4.6], [5.4, 4.6], [5.4, 0.1], [-6, 0.1]], { color: K.yellow, width: 2.5, dash: 8, fillOpacity: 0 });
    var title = S.tex([0, -0.7], '\\text{Assembly list}', { color: K.yellow, size: 0.95 });
    function arr(rows, tot) {
      return '\\begin{array}{lrrr}\\text{Mark}&\\text{SL}&\\text{kg/cái}&\\text{kg}\\\\' + rows.map(function (r) {
        return r[0] + '&' + r[1] + '&' + f(r[2]) + '&' + f(r[1] * r[2]);
      }).join('\\\\') + '\\\\ \\hline \\text{Cộng}&&&' + f(tot) + '\\end{array}';
    }
    var tAsm = arr([['SC\\text{-}1', qc, wc], ['SB\\text{-}1', qb, wb]], W);
    var tPart = arr([['H300\\text{-}1', qc, wc], ['H250\\text{-}1', qb, wb]], W);
    var tMat = '\\begin{array}{lrr}\\text{Profile}&\\text{Dài (m)}&\\text{kg}\\\\H300&' + f(qc * 6) + '&' + f(qc * wc) + '\\\\H250&' + f(qb * 6) + '&' + f(qb * wb) + '\\\\ \\hline \\text{Cộng}&&' + f(W) + '\\end{array}';
    var tMiss = arr([['SC\\text{-}1', qc, wc], ['SB\\text{-}1', qb - 2, wb]], Wmiss);
    var tab = S.tex([0, -2.8], tAsm, { color: K.white, size: 0.95 });
    var note = S.tex([0, -4.6], '\\text{(ví dụ rút gọn: chỉ thân H, chưa tính bản mã)}', { color: K.muted, size: 0.65 });
    var fin = S.tex([0, -2.8], 'W_{\\mathrm{asm}} = W_{\\mathrm{part}} = W_{\\mathrm{mat}} = ' + f(W) + '\\ \\text{kg}', { color: K.yellow, size: 1.05 });

    S.step('Mô hình có $' + qc + '$ cột $SC\\text{-}1$ và $' + qb + '$ dầm $SB\\text{-}1$ đã được đánh số.',
      [S.lag(cols.map(function (m) { return S.create(m, { dur: 0.5 }); }), 0.15), S.lag(beams.map(function (m) { return S.create(m, { dur: 0.4 }); }), 0.06, 0.5), S.write(lc, { delay: 1 }), S.write(lb, { delay: 1.4 })]);
    S.step('Bật <b>Select assembly</b> và quét chọn: <b>tập đối tượng được chọn</b> quyết định số liệu của báo cáo.',
      [S.create(sel, { dur: 1.2 })]);
    S.step('<b>Assembly list</b>: mỗi dòng là một assembly mark. Khối lượng cả nhóm $= q \\cdot w$, tổng $' + f(W) + '$ kg.',
      [S.write(title), S.write(tab, { delay: 0.5, dur: 1.5 }), S.fadeIn(note, { delay: 1.5 })]);
    S.step('<b>Part list</b>: mỗi dòng là một part mark (danh sách cắt thép). Cùng tập chọn nên tổng vẫn là $' + f(W) + '$ kg.',
      [S.retex(title, '\\text{Part list}'), S.retex(tab, tPart)]);
    S.step('<b>Material list</b>: gom theo profile, cho tổng chiều dài và khối lượng để đặt mua thép.',
      [S.retex(title, '\\text{Material list}'), S.retex(tab, tMat)]);
    S.step('Ba bảng phải khớp: $W_{\\mathrm{asm}} = \\sum q_i w_i = W_{\\mathrm{part}} = W_{\\mathrm{mat}}$. Lệch nhau là dấu hiệu tập chọn hoặc đánh số có vấn đề.',
      [S.fadeOut([title, tab, note], { dur: 0.4 }), S.write(fin, { delay: 0.6 }), S.indicate(fin, { delay: 1.8 })]);
    S.step('Chọn sót $2$ dầm thì báo cáo thiếu $2 \\times ' + f(wb) + '$ kg: chỉ còn $' + f(Wmiss) + '$ kg.',
      [S.fadeOut(fin, { dur: 0.4 }), S.set([beams[10], beams[11]], { color: K.red, fill: K.red, delay: 0.4 }),
       S.write(title, { delay: 0.6 }), S.retex(title, '\\text{Assembly list (chọn thiếu)}', { delay: 0.8 }), S.write(tab, { delay: 0.6 }), S.retex(tab, tMiss, { delay: 1 })]);
    S.step('<b>Tóm lại:</b> chọn đủ đối tượng, chọn đúng mẫu báo cáo, rồi kiểm chéo tổng khối lượng giữa các bảng.',
      [S.indicate(tab, { dur: 1.2 })], { wait: 1.2 });
  }
});
