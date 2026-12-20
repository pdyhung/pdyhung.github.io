(function () {
  'use strict';
  /* Bài 12.2 — Bảng phân phối mômen cho dầm liên tục, chạy từng bước. */
  GeoWidget.register('ch12_bang_phan_phoi', function (ui, el) {
    var R = { type: 'roller' };
    var lo = [[-1.8, -2.4], [0, -2.6], [0, -2.6], [1.8, -2.4]];
    GeoWidget.MD.widget(ui, el, [
      { title: 'Ví dụ 1: hai nhịp, A ngàm, C khớp', bb: [-1.2, 4.2, 11.2, -3.4], labelOff: lo,
        s: { nodes: [[0, 0], [6, 0], [10, 0]], names: ['A', 'B', 'C'], joint: ['fixed', 'free', 'pinEnd'], sup: [{ type: 'fixed', dir: [-1, 0] }, R, R],
          members: [{ i: 0, j: 1, loads: [{ t: 'w', w: 12 }] }, { i: 1, j: 2, loads: [{ t: 'P', P: 30, a: 2 }] }] } },
      { title: 'Ví dụ 2: ba nhịp, A ngàm, D khớp', bb: [-1.6, 5.6, 17.6, -4.6], labelOff: lo,
        s: { nodes: [[0, 0], [6, 0], [12, 0], [16, 0]], names: ['A', 'B', 'C', 'D'], joint: ['fixed', 'free', 'free', 'pinEnd'], sup: [{ type: 'fixed', dir: [-1, 0] }, R, R, R],
          members: [{ i: 0, j: 1, loads: [{ t: 'w', w: 10 }] }, { i: 1, j: 2, loads: [{ t: 'P', P: 60, a: 3 }] }, { i: 2, j: 3, loads: [{ t: 'w', w: 12 }] }] } },
      { title: 'Ba nhịp đều 5 m, hai đầu khớp, tải đều 10 kN/m', bb: [-1.4, 5, 16.4, -4], labelOff: lo,
        s: { nodes: [[0, 0], [5, 0], [10, 0], [15, 0]], names: ['A', 'B', 'C', 'D'], joint: ['pinEnd', 'free', 'free', 'pinEnd'], sup: [{ type: 'pin' }, R, R, R],
          members: [{ i: 0, j: 1, loads: [{ t: 'w', w: 10 }] }, { i: 1, j: 2, loads: [{ t: 'w', w: 10 }] }, { i: 2, j: 3, loads: [{ t: 'w', w: 10 }] }] } },
      { title: 'Hai nhịp, hai đầu ngàm, nhịp phải dài gấp đôi', bb: [-1.4, 5, 13.4, -4], labelOff: lo,
        s: { nodes: [[0, 0], [4, 0], [12, 0]], names: ['A', 'B', 'C'], joint: ['fixed', 'free', 'fixed'], sup: [{ type: 'fixed', dir: [-1, 0] }, R, { type: 'fixed', dir: [1, 0] }],
          members: [{ i: 0, j: 1, loads: [{ t: 'w', w: 15 }] }, { i: 1, j: 2, I: 2, loads: [{ t: 'w', w: 15 }] }] }, note: 'Nhịp BC có mômen quán tính gấp đôi nhịp AB.' }
    ], { modified: false, ratio: 0.42 });
  });
})();
