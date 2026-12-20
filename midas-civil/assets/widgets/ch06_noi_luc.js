/* ch06_noi_luc.js — Biểu đồ nội lực M, V, N của khung cổng và các phép kiểm tra tại nút */
(function () {
  'use strict';
  GeoWidget.register('ch06_noi_luc', function (ui, el) {
    var fr = MK.fr, st = { L: 4, h: 3, q: 2, P: 5, base: 'fix', comp: 'M', cs: 'TH', k: 1 };
    var g = ui.group('Khung cổng (cột 20×20, dầm 20×30 cm)');
    ui.number({ label: 'Nhịp L (m)', value: st.L, min: 2, max: 12, step: 0.5, onChange: function (v) { st.L = v; draw(); } }, g);
    ui.number({ label: 'Chiều cao cột h (m)', value: st.h, min: 2, max: 8, step: 0.5, onChange: function (v) { st.h = v; draw(); } }, g);
    ui.number({ label: 'q trên dầm (kN/m)', value: st.q, min: 0, max: 50, step: 0.5, onChange: function (v) { st.q = v; draw(); } }, g);
    ui.number({ label: 'P ngang tại nút 2 (kN)', value: st.P, min: -50, max: 50, step: 1, onChange: function (v) { st.P = v; draw(); } }, g);
    ui.select({ label: 'Thành phần', value: st.comp, options: [['M', 'My: mô men uốn'], ['V', 'Fz: lực cắt'], ['N', 'Fx: lực dọc']], onChange: function (v) { st.comp = v; draw(); } });
    ui.select({ label: 'Chân cột', value: st.base, options: [['fix', 'Ngàm'], ['pin', 'Gối cố định']], onChange: function (v) { st.base = v; draw(); } });
    ui.select({ label: 'Trường hợp tải / tổ hợp', value: st.cs, options: [['BT', 'BT: bản thân'], ['TT', 'TT: q và P'], ['TH', 'TH = 1,25·BT + 1,5·TT']], onChange: function (v) { st.cs = v; draw(); } });
    var out = ui.readout([['mb', 'M giữa dầm (nút 3)'], ['mt', 'M đỉnh cột trái'], ['mi', 'M đầu trái dầm'], ['dm', 'Hiệu M cột − M dầm'], ['mc', 'M chân cột trái'], ['vc', 'V chân cột trái'], ['nc', 'N cột trái (đầu I)'], ['mx', 'M lớn nhất theo trị tuyệt đối']]);
    var W = 600, H = 460, K = MK.svg(ui, W, H, draw);
    var NAME = { M: 'Mô men My (vẽ phía thớ căng), kN·m', V: 'Lực cắt Fz, kN', N: 'Lực dọc Fx (kéo +), kN' };
    function draw() {
      var C = K.C(); K.clear();
      var M = fr.kc1({ L: st.L, h: st.h, cb: 0.2, ch: 0.2, bb: 0.2, bh: 0.3, q: st.q, P: st.P, base: st.base }), sol = M[st.cs];
      fr.draw(K, M.F, sol, { W: W, H: H, pad: 62, top: 112, bot: 20, mode: st.comp, amp: 70, dec: 2 });
      K.text(W / 2, 24, NAME[st.comp], { 'text-anchor': 'middle', 'font-size': 21, 'font-weight': 700 });
      var mb = sol.at(1, st.L / 2).M, mt = sol.at(0, st.h).M, mi = sol.at(1, 0).M, best = { M: 0 };
      for (var e = 0; e < 4; e++) { var b = fr.maxM(sol, e, 40); if (Math.abs(b.M) > Math.abs(best.M)) best = { M: b.M, e: e + 1, x: b.x }; }
      out('mb', MK.f(mb, 2) + ' kN·m'); out('mt', MK.f(mt, 2) + ' kN·m'); out('mi', MK.f(mi, 2) + ' kN·m');
      out('dm', MK.f(mt - mi, 4) + ' (đúng = 0)');
      out('mc', MK.f(sol.at(0, 0).M, 2) + ' kN·m'); out('vc', MK.f(sol.at(0, 0).V, 2) + ' kN'); out('nc', MK.f(sol.at(0, 0).N, 2) + ' kN');
      out('mx', MK.f(best.M, 2) + ' (PT ' + best.e + ')');
      st.res = { mb: mb, mt: mt, mi: mi };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
