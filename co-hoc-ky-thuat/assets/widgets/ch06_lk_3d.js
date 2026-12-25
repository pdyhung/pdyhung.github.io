/* ch06_lk_3d.js — Phản lực của các liên kết không gian (trục bản lề, ổ đỡ là trục y; z hướng lên). */
(function () {
  'use strict';
  var XAM = 0x8899aa, CAM = 0xe8703a, TIM = 0x9166e0, XANH = 0x3b82f6;
  var LK = {
    day: { ten: 'Dây cáp', F: [], M: [], t: 'Một ẩn: lực căng $T$ dọc dây.' },
    mat: { ten: 'Mặt nhẵn', F: [2], M: [], t: 'Một ẩn: lực pháp tuyến $N$ vuông góc mặt.' },
    cau: { ten: 'Khớp cầu', F: [0, 1, 2], M: [], t: 'Ba lực $F_x, F_y, F_z$; quay tự do.' },
    odo: { ten: 'Ổ đỡ đơn (trục y)', F: [0, 2], M: [0, 2], t: 'Trượt dọc $y$ và quay quanh $y$ được: $F_x, F_z, M_x, M_z$.' },
    banle: { ten: 'Bản lề đơn (trục y)', F: [0, 1, 2], M: [0, 2], t: 'Chỉ quay quanh $y$ được: $F_x, F_y, F_z, M_x, M_z$.' },
    ngam: { ten: 'Ngàm', F: [0, 1, 2], M: [0, 1, 2], t: 'Không chuyển động nào: đủ sáu ẩn.' }
  };
  GeoWidget.register('ch06_lk_3d', function (ui, el) {
    var st = { k: 'cau', cap: false, goc: 50 };
    var sel = ui.select({ label: 'Liên kết', value: st.k, options: Object.keys(LK).map(function (k) { return [k, LK[k].ten]; }), onChange: function (v) { st.k = v; ve(); } });
    var cb = ui.checkbox('Lắp thành cặp thẳng hàng (bỏ mômen)', false, function (b) { st.cap = b; ve(); });
    var sl = ui.slider({ label: 'Góc nghiêng của dây', min: 20, max: 90, step: 1, value: st.goc, decimals: 0, unit: '°', onInput: function (v) { st.goc = v; ve(); } });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = { k: 'cau', cap: false, goc: 50 }; sel.value = st.k; cb.checked = false; sl.set(50); ve(); }, 'btn secondary');
    var out = ui.readout([['f', 'Ẩn lực'], ['m', 'Ẩn mômen'], ['n', 'Tổng số ẩn']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Liên kết trong không gian và phản lực' }), P = CO.panel(ui);
    var e = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], ten = ['x', 'y', 'z'];
    function mom() { var L = LK[st.k]; return st.cap && (st.k === 'odo' || st.k === 'banle') ? [] : L.M; }
    var lai = CO.group3(S, function (g) {
      var L = LK[st.k], O = [0, 0, 0], k = st.k;
      CO.axes3(S, 3.2, g);
      CO.rod3(S, O, [0, 2.6, 0], XAM, g, 0.09);
      if (k === 'mat') CO.plate3(S, [[-1, -1, -0.12], [1, -1, -0.12], [1, 1, -0.12], [-1, 1, -0.12]], XAM, g);
      if (k === 'cau') CO.dot3(S, O, XAM, g, 0.2);
      if (k === 'odo' || k === 'banle') CO.rod3(S, [0, -0.3, 0], [0, 0.3, 0], XAM, g, 0.22, 0.6);
      if (k === 'ngam') CO.plate3(S, [[-1, 0, -1], [1, 0, -1], [1, 0, 1], [-1, 0, 1]], XAM, g);
      if (k === 'day') {
        var a = st.goc * Math.PI / 180, u = [0, -Math.cos(a), Math.sin(a)];
        CO.rod3(S, O, CO.mul(2.6, u), XAM, g, 0.02); CO.arrow3(S, O, CO.mul(1.6, u), CAM, g, { r: 0.05, label: 'T' });
      }
      L.F.forEach(function (i) { CO.arrow3(S, CO.mul(-1.8, e[i]), O, CAM, g, { r: 0.05 }); g.add(S.label('F' + ten[i], CO.p3(CO.mul(-2.1, e[i])), 0.2)); });
      mom().forEach(function (i) { CO.arrow3(S, O, CO.mul(2, e[i]), TIM, g, { r: 0.05, two: true }); g.add(S.label('M' + ten[i], CO.p3(CO.add(CO.mul(2.2, e[i]), [0, 0, 0.3])), 0.2)); });
      CO.arrow3(S, [0, 2.6, 1.3], [0, 2.6, 0.1], XANH, g, { r: 0.04, label: 'P' });
    });
    function ve() {
      var L = LK[st.k], nf = st.k === 'day' ? 1 : L.F.length, nm = mom().length;
      out('f', String(nf)); out('m', String(nm)); out('n', String(nf + nm));
      P(L.t + (st.cap && (st.k === 'odo' || st.k === 'banle') ? ' Lắp thành cặp thẳng hàng: thường bỏ mômen của từng cái.' : ''));
      lai();
    }
    if (S) S.setView(3.9, -1.5, { reset: true, cell: 1, targetY: 0.2 });
    ve();
    el.__debug = function () { return st; };
  });
})();
