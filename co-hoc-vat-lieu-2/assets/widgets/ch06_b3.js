/* ch06_b3.js — Cùng một lượng vật liệu: tròn, vuông, chữ nhật, hộp, ống kín, ống xẻ rãnh. So τ max và góc xoắn. */
(function () {
  'use strict';
  GeoWidget.register('ch06_b3', function (ui, el) {
    var dau = { A: 1200, t: 4, k: 4, T: 0.3, G: 80, loai: 'xe' }, st = Object.assign({}, dau), B, list, F = CH06.f, num = {};
    var ten = [['tron', 'Tròn đặc'], ['vuong', 'Vuông đặc'], ['cn', 'Chữ nhật'], ['hop', 'Hộp vuông mỏng'], ['ong', 'Ống tròn kín'], ['xe', 'Ống xẻ rãnh']];
    var sl = ui.select({ label: 'Tiết diện đang xem', value: st.loai, options: ten, onChange: function (v) { st.loai = v; ve(); } });
    var sT = ui.slider({ label: 'Mômen xoắn T (kN·m)', min: 0.05, max: 2, step: 0.01, value: st.T, decimals: 2, onInput: function (v) { st.T = v; ve(); } });
    var g = ui.group('Thông số');
    [['A', 'Diện tích A (mm²)', 200, 20000], ['t', 'Chiều dày thành t (mm)', 0.5, 12], ['k', 'Tỉ số a/b (chữ nhật)', 1, 20], ['G', 'G (GPa)', 1, 200]].forEach(function (q) {
      num[q[0]] = ui.number({ label: q[1], value: st[q[0]], min: q[2], max: q[3], onChange: function (v) {
        var o = Object.assign({}, st); o[q[0]] = v;
        if (o.A < 40 * o.t * o.t) { num[q[0]].classList.add('invalid'); num[q[0]].title = 'Thành phải mỏng: A ≥ 40 t²'; return; }
        num[q[0]].classList.remove('invalid'); st = o; ve(); } }, g);
    });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); sl.value = st.loai; sT.set(st.T); Object.keys(num).forEach(function (k) { num[k].value = st[k]; num[k].classList.remove('invalid'); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['kt', 'Kích thước'], ['J', 'J tương đương (mm⁴)'], ['t', 'τ max (MPa)'], ['p', 'Góc xoắn (°/m)'], ['r', 'So với tròn đặc: τ ; φ']]);
    function tinh() {
      var A = st.A, t = st.t, T = st.T * 1e6, G = st.G * 1000, d = Math.sqrt(4 * A / Math.PI), a = Math.sqrt(A), al = XO.chuNhat(1, 1);
      var b = Math.sqrt(A / st.k), c = st.k * b, cn = XO.chuNhat(c, b), s = A / (4 * t), r = A / (2 * Math.PI * t);
      var o = {
        tron: { J: XO.J(d), t: XO.tau(T, d / 2, XO.J(d)), kt: 'd = ' + F(d, 1) + ' mm', d: d },
        vuong: { J: al.be * a * a * a * a, t: T / (al.al * a * a * a), kt: 'cạnh ' + F(a, 1) + ' mm', w: a, h: a },
        cn: { J: cn.be * c * b * b * b, t: T / (cn.al * c * b * b), kt: F(c, 1) + ' × ' + F(b, 1) + ' mm', w: c, h: b },
        hop: { J: XO.JKin(s * s, [[4 * s, t]]), t: XO.ongKin(T, s * s, t), kt: 'cạnh đường giữa ' + F(s, 1) + ', t = ' + F(t, 1), w: s + t, h: s + t, wi: s - t },
        ong: { J: XO.JKin(Math.PI * r * r, [[2 * Math.PI * r, t]]), t: XO.ongKin(T, Math.PI * r * r, t), kt: 'bán kính giữa ' + F(r, 1) + ', t = ' + F(t, 1), d: 2 * r + t, di: 2 * r - t },
        xe: { J: XO.JHo([[2 * Math.PI * r, t]]), kt: 'bán kính giữa ' + F(r, 1) + ', t = ' + F(t, 1), d: 2 * r + t, di: 2 * r - t }
      };
      o.xe.t = T * t / o.xe.J;
      for (var k in o) o[k].p = XO.deg(T / (G * o[k].J)) * 1000;
      return o;
    }
    function ve() {
      list = tinh(); var q = list[st.loai];
      out('kt', q.kt); out('J', CO.s(+q.J.toPrecision(3), 0)); out('t', F(q.t, 1)); out('p', F(q.p, 2));
      out('r', '×' + F(q.t / list.tron.t, 2) + ' ; ×' + F(q.p / list.tron.p, 2));
      if (B && B.board) B.board.update();
    }
    var CX = 5, CY = 3.9, R = 2.3;
    function hinh() {
      var q = list[st.loai], k, out2 = [];
      if (st.loai === 'tron') out2 = [CO.shape.circle([CX, CY], R)[0]];
      else if (st.loai === 'ong') { k = R / (q.d / 2); out2 = [CO.shape.circle([CX, CY], R)[0], CO.shape.circle([CX, CY], q.di / 2 * k)[0].slice().reverse()]; }
      else if (st.loai === 'xe') {
        k = R / (q.d / 2); var ri = q.di / 2 * k, p = [], i;
        for (i = 0; i <= 60; i++) p.push(CO.add([CX, CY], CO.polar(R, 4 + 352 * i / 60)));
        for (i = 60; i >= 0; i--) p.push(CO.add([CX, CY], CO.polar(ri, 4 + 352 * i / 60)));
        p.push(p[0]); out2 = [p];
      } else {
        k = 2 * R / Math.max(q.w, q.h) * (st.loai === 'cn' ? 1.3 : 0.92); var w = q.w * k / 2, h = q.h * k / 2;
        out2 = [[[CX - w, CY - h], [CX + w, CY - h], [CX + w, CY + h], [CX - w, CY + h], [CX - w, CY - h]]];
        if (st.loai === 'hop') { var u = q.wi * k / 2; out2.push([[CX - u, CY - u], [CX - u, CY + u], [CX + u, CY + u], [CX + u, CY - u], [CX - u, CY - u]]); }
      }
      return out2;
    }
    function draw(board, C) {
      list = tinh();
      CO.draw(board, function () { var h = hinh(); return [h[0]]; }, { color: C.text, width: 1.8, fill: C.orange, opacity: 0.28 });
      CO.draw(board, function () { var h = hinh(); return h[1] ? [h[1]] : []; }, { color: C.text, width: 1.6, fill: C.bg, opacity: 1, layer: 6 });
      CO.text(board, [CX, 6.75], function () { return ten.filter(function (x) { return x[0] === st.loai; })[0][1] + ', cùng diện tích A'; }, C.text, { fontSize: 14 });
      CO.text(board, [-0.3, 0.55], 'τ max (MPa), thang logarit', C.orange, { fontSize: 13, anchorX: 'left' });
      var lg = function (v) { var vs = ten.map(function (x) { return list[x[0]].t; }), lo = Math.log(Math.min.apply(null, vs) / 3), hi = Math.log(Math.max.apply(null, vs)); return 0.3 + 5.2 * (Math.log(v) - lo) / (hi - lo); };
      ten.forEach(function (x, i) {
        var y = -0.2 - 0.85 * i;
        CO.draw(board, function () { var w = lg(list[x[0]].t); return [[[3.2, y - 0.28], [3.2 + w, y - 0.28], [3.2 + w, y + 0.28], [3.2, y + 0.28], [3.2, y - 0.28]]]; }, { color: C.orange, width: 1.2, fill: C.orange, opacity: 0.45 });
        CO.draw(board, function () { if (st.loai !== x[0]) return []; var w = lg(list[x[0]].t); return [[[3.2, y - 0.34], [3.2 + w, y - 0.34], [3.2 + w, y + 0.34], [3.2, y + 0.34], [3.2, y - 0.34]]]; }, { color: C.red, width: 2.4 });
        CO.text(board, [3.0, y], x[1], C.text, { fontSize: 13, anchorX: 'right' });
        CO.text(board, function () { return [3.35 + lg(list[x[0]].t), y]; }, function () { return F(list[x[0]].t, 1); }, C.orange, { fontSize: 13, anchorX: 'left' });
      });
    }
    B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-0.8, 7.1, 10.2, -6.6], 1.1, 640), ratio: 1.1, maxH: 640, aria: 'Tiết diện và biểu đồ ứng suất tiếp lớn nhất', hint: 'Chọn tiết diện ở bảng điều khiển' });
    if (B) B.build(draw);
    ve();
    el.__debug = function () { return st; };
  });
})();
