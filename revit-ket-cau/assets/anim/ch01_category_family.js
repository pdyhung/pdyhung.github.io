/* Hoạt hình ch01 b5: Category > Family > Type > Instance; sửa Type và Instance, Duplicate */
GeoAnim.register('ch01_category_family', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function RC(cx, cy, w, h) { return [[cx - w / 2, cy - h / 2], [cx + w / 2, cy - h / 2], [cx + w / 2, cy + h / 2], [cx - w / 2, cy + h / 2]]; }
    function node(cx, cy, w, h, col, s, sz) {
      return [S.polygon(RC(cx, cy, w, h), { color: col, width: 2.5, fill: col, fillOpacity: 0.15 }), S.text([cx, cy], s, { color: col, size: sz || 0.8 })];
    }
    var cat = node(0, 4.1, 6.4, 0.9, K.purple, 'Category: Structural Columns');
    var fam = node(0, 2.6, 7.6, 0.9, K.teal, 'Family: M_Concrete-Rectangular-Column', 0.75);
    var t1 = node(-4.4, 1.0, 3.4, 0.9, K.blue, 'Type C1: 220 × 220', 0.75);
    var t2 = node(4.4, 1.0, 3.4, 0.9, K.green, 'Type C2: 220 × 300', 0.75);
    var l0 = S.segment([0, 3.65], [0, 3.05], { color: K.muted, width: 2 });
    var l1 = S.segment([-1.2, 2.15], [-4.4, 1.45], { color: K.muted, width: 2 });
    var l2 = S.segment([1.2, 2.15], [4.4, 1.45], { color: K.muted, width: 2 });
    /* instance: bình đồ cột, 1 m = 2 đơn vị cho b, h */
    var bC1 = S.value(0.22);
    var xs1 = [-6.0, -4.4, -2.8], xs2 = [2.8, 4.4, 6.0], yI = -1.5;
    var Ctype = S.value(0);     /* 1: cột 1-A thuộc C3 */
    var c3b = S.value(0.22), c3h = S.value(0.22);
    var inst1 = [];
    inst1[0] = S.polygon(function () {
      var x = xs1[0], b = c3b.s.v, h = c3h.s.v;
      return [[x - b, yI - h], [x + b, yI - h], [x + b, yI + h], [x - b, yI + h]];
    }, { color: function () { return Ctype.s.v > 0.5 ? K.yellow : K.blue; }, width: 2.5, fill: K.blue, fillOpacity: 0.4 });
    inst1[1] = S.polygon(function () { var x = xs1[1], b = bC1.s.v; return [[x - b, yI - 0.22], [x + b, yI - 0.22], [x + b, yI + 0.22], [x - b, yI + 0.22]]; }, { color: K.blue, width: 2.5, fill: K.blue, fillOpacity: 0.4 });
    inst1[2] = S.polygon(function () { var x = xs1[2], b = bC1.s.v; return [[x - b, yI - 0.22], [x + b, yI - 0.22], [x + b, yI + 0.22], [x - b, yI + 0.22]]; }, { color: K.blue, width: 2.5, fill: K.blue, fillOpacity: 0.4 });
    var inst2 = xs2.map(function (x) {
      return S.polygon(RC(x, yI, 0.22 * 2, 0.3 * 2), { color: K.green, width: 2.5, fill: K.green, fillOpacity: 0.4 });
    });
    var il = xs1.concat(xs2).map(function (x, i) { return S.segment([i < 3 ? -4.4 : 4.4, 0.55], [x, yI + 0.75], { color: K.muted, width: 1.5 }); });
    var iT = S.text([0, -2.9], 'Instance: từng cột đặt trong mô hình', { color: K.orange, size: 0.8 });
    var eT = S.tex([-4.4, -3.7], function () { return '\\text{Edit Type: } b = ' + Math.round(bC1.s.v * 1000) + '\\ \\text{mm}'; }, { color: K.red, size: 0.9 });
    var eU = S.text([-4.4, -4.5], 'Cả 3 cột C1 đổi theo', { color: K.red, size: 0.75 });
    var t3b = node(0, 1.0, 2.8, 0.9, K.yellow, 'Type C3: 300 × 300', 0.75);
    var dup = S.text([0, -4.5], 'Duplicate: kiểu mới chỉ cho cột 1-A', { color: K.yellow, size: 0.85 });
    var l3 = S.segment([0, 1.45], [0, 2.15], { color: K.muted, width: 2 });
    var insT = S.text([5.0, -2.3], 'Top Offset (Instance)', { color: K.orange, size: 0.75 });
    var insU = S.text([5.0, -3.0], 'chỉ cột này đổi', { color: K.orange, size: 0.75 });
    var vol = 3 * 0.22 * 0.22 * 3.6 + 3 * 0.22 * 0.3 * 3.6;
    var e1 = S.tex([0, 2.2], '\\text{Category}\\to\\text{Family}\\to\\text{Type}\\to\\text{Instance}', { color: K.yellow, size: 1.0 });
    var e2 = S.tex([0, 0.6], '\\text{Type: đổi cả họ}\\qquad \\text{Instance: đổi một cột}', { color: K.text, size: 0.85 });
    var e3 = S.tex([0, -0.8], 'V = 3\\cdot 0{,}22^2\\cdot 3{,}6 + 3\\cdot 0{,}22\\cdot 0{,}3\\cdot 3{,}6 \\approx ' + S.fmt(vol, 3) + '\\ \\text{m}^3', { color: K.muted, size: 0.8 });

    S.step('Revit xếp mọi đối tượng theo bốn tầng. Tầng lớn nhất là <b>Category</b>: nhóm do Revit định sẵn, ví dụ Structural Columns.',
      [S.create(cat, { dur: 1 })]);
    S.step('Trong một Category có nhiều <b>Family</b>: họ cùng hình dạng, ví dụ cột bê tông chữ nhật. Có family hệ thống, nạp được (.rfa) và tại chỗ.',
      [S.create(l0, { dur: 0.4 }), S.create(fam, { delay: 0.3 })]);
    S.step('Mỗi Family có nhiều <b>Type</b>: mỗi kiểu là một bộ kích thước b × h, ví dụ C1 220 × 220 và C2 220 × 300.',
      [S.create([l1, l2], { dur: 0.4 }), S.create(t1, { delay: 0.4 }), S.create(t2, { delay: 0.8 })]);
    S.step('Cuối cùng là <b>Instance</b>: từng cột thật đặt trong mô hình. Ở đây có 3 cột C1 và 3 cột C2.',
      [S.create(il, { dur: 0.5 }), S.create(inst1, { delay: 0.5 }), S.create(inst2, { delay: 0.9 }), S.fadeIn(iT, { delay: 1.4 })]);
    S.step('Sửa b của Type C1 từ 220 lên 300 trong <b>Edit Type</b>: cả ba cột C1 to ra cùng lúc, vì tham số Type dùng chung.',
      [S.fadeIn([eT, eU], { dur: 0.5 }), S.set(bC1, { v: 0.3 }, { delay: 0.6, dur: 1.5 }), S.indicate(t1[0], { delay: 0.6, color: K.red })], { wait: 1 });
    S.step('Muốn chỉ một cột khác đi thì không sửa Type chung. Hoàn lại C1, rồi <b>Duplicate</b> thành Type mới C3 300 × 300 cho cột 1-A.',
      [S.set(bC1, { v: 0.22 }, { dur: 0.8 }), S.fadeOut([eT, eU], { dur: 0.5 }), S.create([l3, t3b], { delay: 0.8 }),
        S.set(c3b, { v: 0.3 }, { delay: 1.8, dur: 1 }), S.set(c3h, { v: 0.3 }, { delay: 1.8, dur: 1 }), S.set(Ctype, { v: 1 }, { delay: 1.8, dur: 0.2 }), S.fadeIn(dup, { delay: 1.8 })], { wait: 1 });
    S.step('Tham số <b>Instance</b> như Top Offset thì riêng từng cột: đổi ở một cột, các cột khác không đổi.',
      [S.fadeOut(dup, { dur: 0.4 }), S.fadeIn([insT, insU], { delay: 0.5 }), S.indicate(inst2[2], { delay: 0.6, color: K.orange })], { wait: 1 });
    S.step('<b>Tóm lại:</b> bốn tầng từ lớn đến nhỏ; Type đổi cả họ, Instance đổi từng cột; tạo kích thước mới bằng Duplicate.',
      [S.fadeOut([cat, fam, t1, t2, t3b, l0, l1, l2, l3, il, inst1, inst2, iT, insT, insU], { dur: 0.5 }), S.write(e1, { delay: 0.5 }), S.fadeIn([e2, e3], { delay: 1.3 }), S.indicate(e1, { delay: 2.2 })], { wait: 1 });
  }
});
