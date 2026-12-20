(function () {
  'use strict';
  /* Bài 12.3 — Phân phối mômen cho khung không có chuyển vị ngang. */
  GeoWidget.register('ch12_khung_khong_lech', function (ui, el) {
    var F = { type: 'fixed', dir: [0, -1] };
    GeoWidget.MD.widget(ui, el, [
      { title: 'Ví dụ 1: khung cổng có giằng, P = 40 kN cách B 2 m', bb: [-2.2, 6, 8.2, -1.2], labelOff: [[-1.8, 0.4], [-1.6, 1.4], [0.9, 2.3], [1.8, 0.4]],
        s: { nodes: [[0, 0], [0, 4], [6, 4], [6, 0]], names: ['A', 'B', 'C', 'D'], joint: ['fixed', 'free', 'free', 'fixed'], sup: [F, null, null, F], extraSup: [{ n: 2, type: 'rollerX', side: 1 }],
          members: [{ i: 0, j: 1 }, { i: 1, j: 2, loads: [{ t: 'P', P: 40, a: 2 }] }, { i: 3, j: 2 }] } },
      { title: 'Ví dụ 2: khung chữ Γ, gối cố định ở đầu xà', bb: [-2, 6, 7.6, -1.2], labelOff: [[-1.8, 0.4], [-1.6, 1.4], [1.6, 1.2]],
        s: { nodes: [[0, 0], [0, 4], [6, 4]], names: ['A', 'B', 'C'], joint: ['fixed', 'free', 'pinEnd'], sup: [F, null, { type: 'pin' }], vertical: true,
          members: [{ i: 0, j: 1 }, { i: 1, j: 2, loads: [{ t: 'w', w: 15 }] }] } },
      { title: 'Ví dụ 3: khung đối xứng có công xôn, I_xà = 2I_cột', bb: [-2.2, 6.4, 10.4, -1.2], labelOff: [[-1.8, 0.4], [-1.6, 1.4], [1.2, 1.4], [1.8, 0.4], [1.2, 1.4]],
        s: { nodes: [[0, 0], [0, 4], [6, 4], [6, 0], [8, 4]], names: ['A', 'B', 'C', 'D', 'E'], joint: ['fixed', 'free', 'free', 'fixed', 'cant'], sup: [F, null, null, F, null], extraSup: [{ n: 2, type: 'rollerX', side: 1 }],
          members: [{ i: 0, j: 1 }, { i: 1, j: 2, I: 2, loads: [{ t: 'w', w: 20 }] }, { i: 3, j: 2 }, { i: 2, j: 4, loads: [{ t: 'P', P: 15, a: 2 }] }] },
        note: 'Công xôn CE dài 2 m chịu lực 15 kN ở đầu. Công xôn tĩnh định: đầu EC có mômen 0 và không nhận mômen truyền, coi như "thanh có đầu xa tự do" (độ cứng 0).' }
    ], { modified: true, ratio: 0.62 });
  });
})();
