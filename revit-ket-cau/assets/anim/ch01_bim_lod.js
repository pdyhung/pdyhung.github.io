/* Hoạt hình ch01 b1: BIM, LOD và quy trình làm việc */
GeoAnim.register('ch01_bim_lod', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function R(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    var L = S.value(4.2);
    function X1() { return -4 + L.s.v * 5 / 3; }
    function vol(l) { return 0.22 * 0.4 * (l - 0.22); }

    /* 1. CAD */
    var cadH = S.text([0, 3.6], 'Bản vẽ CAD', { color: K.grey, size: 1.1 });
    var cadA = S.segment([-4, 0.4], [3, 0.4], { color: K.grey, width: 2.5 });
    var cadB = S.segment([-4, -0.4], [3, -0.4], { color: K.grey, width: 2.5 });
    var cadT = S.text([-0.5, 1.4], '220×400', { color: K.grey });
    /* 2. BIM */
    var bimH = S.text([0, 3.6], 'Mô hình BIM', { color: K.blue, size: 1.1 });
    var front = S.polygon(function () { var x = X1(); return R(-4, -0.5, x, 0.5); }, { color: K.blue, fill: K.blue, fillOpacity: 0.3 });
    var top = S.polygon(function () { var x = X1(); return [[-4, 0.5], [x, 0.5], [x + 1.2, 1.3], [-2.8, 1.3]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.5 });
    var side = S.polygon(function () { var x = X1(); return [[x, -0.5], [x + 1.2, 0.3], [x + 1.2, 1.3], [x, 0.5]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.18 });
    var tags = [
      S.text([0, -2.0], 'Vật liệu: bê tông B25', { color: K.text }),
      S.text([0, -2.7], 'Tiết diện: 220 × 400 mm', { color: K.green }),
      S.text([0, -3.4], 'Chiều dài: 4,2 m', { color: K.orange }),
      S.tex([0, -4.2], 'V = 0{,}22 \\times 0{,}4 \\times (4{,}2 - 0{,}22) = ' + S.fmt(vol(4.2), 2) + '\\ \\text{m}^3', { color: K.yellow, size: 0.95 })
    ];
    /* 3. nhiều góc nhìn */
    var lenT = S.tex([0, 2.4], function () { return 'L = ' + S.fmt(L.s.v, 1) + '\\ \\text{m}'; }, { color: K.orange });
    var cx = [-5, 0, 5], cardT = ['Mặt bằng', 'Mặt cắt', 'Thống kê'];
    var cards = [], arrows = [], titles = [];
    cx.forEach(function (c, i) {
      cards.push(S.polygon(R(c - 1.8, -4.4, c + 1.8, -2.2), { color: K.grey, width: 2, fill: K.grey, fillOpacity: 0.08 }));
      titles.push(S.text([c, -2.6], cardT[i], { color: K.text, size: 0.85 }));
      arrows.push(S.arrow([c * 0.55 - 0.5, -0.7], [c, -2.1], { color: K.yellow, width: 2 }));
    });
    var inPlan = S.polygon(function () { return R(-6.5, -3.6, -6.5 + L.s.v * 0.6, -3.3); }, { color: K.blue, fill: K.blue, fillOpacity: 0.5 });
    var inSec = S.polygon(R(-0.275, -4.1, 0.275, -3.1), { color: K.blue, fill: K.blue, fillOpacity: 0.5 });
    var inTab = S.tex([5, -3.6], function () { return 'V = ' + S.fmt(vol(L.s.v), 2) + '\\ \\text{m}^3'; }, { color: K.yellow, size: 0.95 });
    var chg = S.text([0, 3.6], 'Sửa một chỗ: L từ 4,2 m thành 5,0 m', { color: K.yellow, size: 1.0 });

    /* 4. LOD */
    var lx = []; for (var i = 0; i < 6; i++) lx.push(-6.5 + 2.6 * i);
    var lodN = ['LOD 100', 'LOD 200', 'LOD 300', 'LOD 350', 'LOD 400', 'LOD 500'];
    var lodD = ['Khối', 'Gần đúng', 'Chính xác', 'Liên kết', 'Cốt thép', 'Hoàn công'];
    var lod = [];
    function lodItem(i) {
      var c = lx[i], o = [];
      if (i === 0) o.push(S.polygon(R(c - 1.1, -0.4, c + 1.1, 0.4), { color: K.muted, dash: 8, fill: K.muted, fillOpacity: 0.1 }));
      else if (i === 1) o.push(S.polygon(R(c - 1.1, -0.4, c + 1.1, 0.4), { color: K.grey, fill: K.grey, fillOpacity: 0.15 }));
      else o.push(S.polygon(R(c - 1.1, -0.4, c + 1.1, 0.4), { color: K.blue, fill: K.blue, fillOpacity: 0.3 }));
      if (i === 2) o.push(S.text([c, 1.0], '220×400', { color: K.green, size: 0.7 }));
      if (i === 3) {
        o.push(S.polygon(R(c - 1.3, -1.0, c - 1.0, 1.0), { color: K.grey, fill: K.grey, fillOpacity: 0.3, width: 2 }));
        o.push(S.polygon(R(c + 1.0, -1.0, c + 1.3, 1.0), { color: K.grey, fill: K.grey, fillOpacity: 0.3, width: 2 }));
        o.push(S.circle([c, 0], 0.2, { color: K.orange, width: 2.5 }));
      }
      if (i >= 4) {
        o.push(S.segment([c - 1.0, -0.28], [c + 1.0, -0.28], { color: K.yellow, width: 3 }));
        o.push(S.segment([c - 1.0, 0.28], [c + 1.0, 0.28], { color: K.yellow, width: 3 }));
        for (var q = -2; q <= 2; q++) o.push(S.segment([c + q * 0.4, -0.3], [c + q * 0.4, 0.3], { color: K.green, width: 2 }));
      }
      if (i === 5) o.push(S.polyline([[c - 0.35, 1.0], [c - 0.1, 0.75], [c + 0.4, 1.35]], { color: K.green, width: 4 }));
      o.push(S.tex([c, -1.5], '\\text{' + lodN[i] + '}', { color: i === 2 || i === 4 ? K.yellow : K.text, size: 0.8 }));
      o.push(S.text([c, -2.2], lodD[i], { color: K.muted, size: 0.75 }));
      return o;
    }
    for (i = 0; i < 6; i++) lod.push(lodItem(i));
    var lodH = S.text([0, 3.2], 'Cùng một dầm, mô hình chi tiết dần', { color: K.text, size: 1.0 });
    var allLod = [].concat.apply([], lod);

    /* 5. quy trình */
    var pc = [], pBox = [], pNum = [], pLab = [], pSub = [], pArr = [];
    var pn = ['Nhận mô hình', 'Dựng mô hình', 'Phân tích', 'Phối hợp', 'Triển khai'];
    var ps = ['Revit Link', 'LOD 300', 'ETABS, Robot', 'LOD 350', 'LOD 400'];
    for (i = 0; i < 5; i++) {
      var c = -6.4 + 3.2 * i;
      pBox.push(S.polygon(R(c - 1.4, -0.5, c + 1.4, 0.7), { color: K.teal, fill: K.teal, fillOpacity: 0.18, width: 2.5 }));
      pNum.push(S.tex([c, 1.5], String(i + 1), { color: K.teal, size: 1.1 }));
      pLab.push(S.text([c, 0.1], pn[i], { color: K.text, size: 0.72 }));
      pSub.push(S.text([c, -1.3], ps[i], { color: K.yellow, size: 0.75 }));
      if (i < 4) pArr.push(S.arrow([c + 1.45, 0.1], [c + 1.75, 0.1], { color: K.teal, width: 2.5 }));
    }
    var proc = [].concat(pBox, pNum, pLab, pSub, pArr);
    var procH = S.text([0, 3.2], 'Quy trình của bộ môn kết cấu', { color: K.text, size: 1.0 });
    var end1 = S.tex([0, -3.0], '\\text{BIM} = \\text{mô hình số} + \\text{thông tin}', { color: K.yellow, size: 1.25 });
    var end2 = S.text([0, -4.0], 'LOD càng cao, mô hình càng chi tiết và đáng tin', { color: K.text, size: 0.95 });

    S.step('Trên bản vẽ <b>CAD</b>, dầm 220×400 chỉ là hai đường thẳng và một dòng chữ. Máy không "hiểu" đó là dầm.',
      [S.fadeIn(cadH), S.create([cadA, cadB], { dur: 1.5 }), S.write(cadT, { delay: 1 })]);
    S.step('Trong <b>BIM</b>, dầm là một khối 3D thật, mang theo thông tin: vật liệu, tiết diện, chiều dài và cả thể tích tính tự động.',
      [S.fadeOut([cadH, cadA, cadB, cadT], { dur: 0.6 }), S.fadeIn(bimH, { delay: 0.5 }),
        S.create([front, top, side], { delay: 0.5, dur: 1.5 }), S.lag(S.fadeIn(tags, { shift: [0, -0.2] }), 0.5, 1.8)]);
    S.step('Từ cùng một mô hình, Revit sinh ra <b>mặt bằng</b>, <b>mặt cắt</b> và <b>bảng thống kê</b>. Chúng không phải ba bản vẽ riêng.',
      [S.fadeOut(tags, { dur: 0.5 }), S.write(lenT, { delay: 0.3 }),
        S.lag(S.create(cards), 0.3, 0.5), S.lag(S.fadeIn(titles), 0.3, 0.8), S.lag(S.create(arrows), 0.3, 1.2),
        S.lag([S.fadeIn(inPlan), S.fadeIn(inSec), S.write(inTab)], 0.3, 2.0)]);
    S.step('Kéo dài dầm từ 4,2 m lên 5,0 m: <b>sửa một chỗ</b>, mặt bằng và thể tích trong bảng thống kê tự cập nhật.',
      [S.fadeOut(bimH, { dur: 0.4 }), S.fadeIn(chg, { delay: 0.3 }), S.set(L, { v: 5.0 }, { dur: 2.5, delay: 0.5, ease: 'inOut' }), S.indicate(inTab, { delay: 3 })], { wait: 1 });
    var old = [front, top, side, lenT, cards, titles, arrows, inPlan, inSec, inTab, chg];
    S.step('Mô hình có thể "chi tiết đến đâu"? Đó là <b>LOD</b>. LOD 100 chỉ là khối tượng trưng, LOD 200 gần đúng, LOD 300 có tiết diện và cao độ chính xác.',
      [S.fadeOut([].concat.apply([], old.map(function (x) { return x instanceof Array ? x : [x]; })), { dur: 0.6 }),
        S.fadeIn(lodH, { delay: 0.5 }),
        S.lag([lod[0], lod[1], lod[2]].map(function (g) { return S.fadeIn(g, { scale: 0.3 }); }), 1.0, 0.8)], { wait: 1 });
    S.step('LOD 350 thêm chỗ giao với cột và lỗ xuyên dầm để phối hợp. LOD 400 có cốt thép dọc và cốt đai để gia công. LOD 500 là hoàn công, đã kiểm chứng ngoài hiện trường.',
      [S.lag([lod[3], lod[4], lod[5]].map(function (g) { return S.fadeIn(g, { scale: 0.3 }); }), 1.2)], { wait: 1 });
    S.step('Người kỹ sư kết cấu đi qua năm bước: nhận mô hình kiến trúc, dựng mô hình, phân tích, phối hợp, triển khai bản vẽ và bảng thống kê.',
      [S.fadeOut([lodH, allLod], { dur: 0.6 }), S.fadeIn(procH, { delay: 0.5 }),
        S.lag([pBox, pNum, pLab, pSub, pArr].map(function (g) { return S.fadeIn(g, { shift: [0, -0.2] }); }), 0.25, 0.8)]);
    S.step('<b>Tóm lại:</b> BIM là mô hình số mang thông tin; LOD cho biết mô hình đã phát triển đến mức nào cho từng giai đoạn.',
      [S.write(end1), S.fadeIn(end2, { delay: 0.8 }), S.indicate(end1, { delay: 1.5 })], { wait: 1.5 });
  }
});
