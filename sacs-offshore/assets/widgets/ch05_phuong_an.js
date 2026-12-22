/* ch05 bài 1: so sánh phương án nâng (mặt phẳng chứa hai sling của một module đối xứng bốn điểm nâng).
   Lực tĩnh V = W g / 4 mỗi điểm nâng, chưa nhân hệ số. Đơn vị vẽ: m. */
(function () {
  'use strict';
  GeoWidget.register('ch05_phuong_an', function (ui, el) {
    var O = GeoWidget.Off, L5 = GeoWidget.ch05, fmt = GeoWidget.fmt;
    var D = { mode: 'hook', W: 80, L: 12, h: 10.392, hb: 3, e: 0 };
    var st = Object.assign({}, D), ctl = {};
    var sel = ui.select({ label: 'Phương án', value: st.mode, options: [['hook', 'Một móc, bốn sling'], ['bar', 'Spreader bar'], ['beam', 'Dầm nâng (lifting beam)'], ['tandem', 'Hai cần cẩu']],
      onChange: function (v) { st.mode = v; redraw(); } });
    ctl.W = ui.slider({ label: 'Trọng lượng module W', min: 10, max: 400, step: 1, value: st.W, decimals: 0, unit: 't', onInput: function (v) { st.W = v; redraw(); } });
    ctl.L = ui.slider({ label: 'Khoảng cách hai điểm nâng trong mặt phẳng sling', min: 4, max: 30, step: 0.1, value: st.L, decimals: 1, unit: 'm', onInput: function (v) { st.L = v; redraw(); } });
    ctl.h = ui.slider({ label: 'Chiều cao móc trên điểm nâng (với spreader bar: trên thanh)', min: 1, max: 25, step: 0.001, value: st.h, decimals: 2, unit: 'm', onInput: function (v) { st.h = v; redraw(); } });
    ctl.hb = ui.slider({ label: 'Chiều cao thanh spreader / dầm nâng trên điểm nâng', min: 1, max: 8, step: 0.1, value: st.hb, decimals: 1, unit: 'm', onInput: function (v) { st.hb = v; redraw(); } });
    ctl.e = ui.slider({ label: 'Hai cẩu: trọng tâm lệch về phía cẩu 2', min: -4, max: 4, step: 0.1, value: st.e, decimals: 1, unit: 'm', onInput: function (v) { st.e = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Ví dụ 2 (góc 60°)', function () { st = Object.assign({}, D, { mode: st.mode }); ['W', 'L', 'h', 'hb', 'e'].forEach(function (k) { ctl[k].set(st[k]); }); redraw(); }, 'btn secondary');
    ui.button(row, 'Góc 45°', function () { st.h = st.L / 2; ctl.h.set(st.h); redraw(); }, 'chip');
    var out = ui.readout([['V', 'Tải đứng tĩnh mỗi điểm nâng V = Wg/4'], ['ang', 'Góc sling nối vào module'], ['T', 'Lực sling nối vào module'], ['H', 'Lực ngang ép vào module (mỗi điểm)'],
      ['x', 'Rigging phụ'], ['hr', 'Chiều cao từ điểm nâng tới móc'], ['kl', 'Nhận xét']]);
    var Bd = GeoWidget.board2d(ui, { bbox: [-10, 16, 10, -4], axis: false, grid: false, ratio: 0.72, maxH: 470,
      hint: 'Mặt phẳng chứa hai sling · Xám: module · Xanh: sling · Cam: thanh/dầm của rigging', aria: 'Sơ đồ phương án nâng' });
    var cur = null;
    function calc() {
      var V = st.W * O.g / 4, a = st.L / 2, r = { V: V };
      if (st.mode === 'hook') {
        r.ang = Math.atan2(st.h, a) * 180 / Math.PI; r.T = O.lift.slingForce(V, r.ang); r.H = V / Math.tan(r.ang * Math.PI / 180); r.hr = st.h;
        r.x = 'không có'; r.xv = 0;
      } else if (st.mode === 'bar') {
        r.ang = 90; r.T = V; r.H = 0; r.angT = Math.atan2(st.h, a) * 180 / Math.PI;
        r.Tt = O.lift.slingForce(V, r.angT); r.N = V / Math.tan(r.angT * Math.PI / 180); r.hr = st.hb + st.h;
        r.x = 'thanh nén N = ' + fmt(r.N, 1) + ' kN; sling trên ' + fmt(r.Tt, 1) + ' kN ở ' + fmt(r.angT, 1) + '°'; r.xv = r.N;
      } else if (st.mode === 'beam') {
        r.ang = 90; r.T = V; r.H = 0; r.M = V * a; r.hr = st.hb + 1.5;
        r.x = 'dầm chịu mômen M = V·L/2 = ' + fmt(r.M, 0) + ' kN·m'; r.xv = r.M;
      } else {
        var e = Math.max(-a + 0.1, Math.min(a - 0.1, st.e));
        r.ang = 90; r.T = null; r.H = 0; r.F1 = st.W * O.g * (a - e) / st.L; r.F2 = st.W * O.g * (a + e) / st.L; r.hr = st.h;
        r.x = 'cẩu 1: ' + fmt(r.F1, 1) + ' kN; cẩu 2: ' + fmt(r.F2, 1) + ' kN'; r.xv = r.F1; r.e = e;
      }
      return r;
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), a = st.L / 2, c = cur, hm = 2.2;
      M.poly([[-a - 0.6, 0], [a + 0.6, 0], [a + 0.6, -hm], [-a - 0.6, -hm]], { fill: C.bg, color: C.muted, width: 1.5 });
      M.text([0, -hm / 2], 'module ' + fmt(st.W, 0) + ' t', { color: C.muted, size: 13 });
      [-a, a].forEach(function (x) { M.dot([x, 0], { size: 4, color: C.red }); });
      if (st.mode === 'hook') {
        var hk = [0, st.h];
        M.line([-a, 0], hk, { color: C.blue, width: 3 }); M.line([a, 0], hk, { color: C.blue, width: 3 });
        M.dot(hk, { size: 5, color: C.text });
        M.force([-a, 0], [-a + 1.8, 0], '', { color: C.orange, width: 2.5 }); M.force([a, 0], [a - 1.8, 0], '', { color: C.orange, width: 2.5 });
        M.text([-a + 0.9, -0.55], 'H', { color: C.orange, size: 13 });
        var th = c.ang * Math.PI / 180, pts = [];
        for (var k = 0; k <= 20; k++) { var q = th * k / 20; pts.push([-a + 1.4 * Math.cos(q), 1.4 * Math.sin(q)]); }
        board.create('curve', [pts.map(function (p) { return p[0]; }), pts.map(function (p) { return p[1]; })], { strokeColor: C.yellow, strokeWidth: 2, fixed: true, highlight: false });
        M.text([-a + 2.3, 0.7], fmt(c.ang, 1) + '°', { color: C.yellow, size: 13 });
        M.text([a / 2 + 0.9, st.h / 2 + 0.4], 'T = ' + fmt(c.T, 1) + ' kN', { color: C.blue, size: 13, ax: 'left' });
        M.dim([a + 1.2, 0], [a + 1.2, st.h], 'h = ' + fmt(st.h, 2), [0.4, 0], { tx: 1.4, ty: 0 });
      } else if (st.mode === 'bar') {
        var yb = st.hb, hk2 = [0, st.hb + st.h];
        M.line([-a, 0], [-a, yb], { color: C.blue, width: 3 }); M.line([a, 0], [a, yb], { color: C.blue, width: 3 });
        M.line([-a - 0.3, yb], [a + 0.3, yb], { color: C.orange, width: 7 });
        M.line([-a, yb], hk2, { color: C.blue, width: 3 }); M.line([a, yb], hk2, { color: C.blue, width: 3 });
        M.dot(hk2, { size: 5, color: C.text });
        M.text([0, yb - 0.6], 'nén N = ' + fmt(c.N, 1) + ' kN', { color: C.orange, size: 13 });
        M.text([a / 2 + 0.9, yb + st.h / 2 + 0.4], fmt(c.Tt, 1) + ' kN', { color: C.blue, size: 13, ax: 'left' });
        M.text([a + 0.5, yb / 2], 'V', { color: C.blue, size: 13, ax: 'left' });
      } else if (st.mode === 'beam') {
        var yb2 = st.hb;
        M.line([-a, 0], [-a, yb2], { color: C.blue, width: 3 }); M.line([a, 0], [a, yb2], { color: C.blue, width: 3 });
        M.poly([[-a - 0.3, yb2], [a + 0.3, yb2], [a + 0.3, yb2 + 0.6], [-a - 0.3, yb2 + 0.6]], { fill: C.fillOrange, color: C.orange, width: 2 });
        M.line([0, yb2 + 0.6], [0, yb2 + 1.5], { color: C.blue, width: 3 }); M.dot([0, yb2 + 1.5], { size: 5, color: C.text });
        M.text([0, yb2 - 0.6], 'M giữa dầm = ' + fmt(c.M, 0) + ' kN·m', { color: C.orange, size: 13 });
      } else {
        var e = c.e;
        M.line([-a, 0], [-a, st.h], { color: C.blue, width: 3 }); M.line([a, 0], [a, st.h], { color: C.blue, width: 3 });
        M.dot([-a, st.h], { size: 5, color: C.text }); M.dot([a, st.h], { size: 5, color: C.text });
        M.text([-a - 0.4, st.h + 0.8], 'cẩu 1: ' + fmt(c.F1, 0) + ' kN', { color: C.blue, size: 13, ax: 'left' });
        M.text([a + 0.4, st.h + 0.8], 'cẩu 2: ' + fmt(c.F2, 0) + ' kN', { color: C.blue, size: 13, ax: 'right' });
        M.dot([e, -hm / 2 - 0.5], { size: 5, color: C.purple }); M.text([e, -hm / 2 - 1.0], 'CoG', { color: C.purple, size: 12 });
      }
    }
    function redraw() {
      cur = calc();
      var c = cur;
      out('V', fmt(c.V, 1) + ' kN');
      out('ang', fmt(c.ang, 1) + '°' + (c.ang < 59.99 ? ' (dưới 60°)' : ''));
      out('T', c.T == null ? 'sling đứng, mỗi cẩu nhận phần của mình' : fmt(c.T, 1) + ' kN = ' + fmt(c.T / c.V, 3) + ' V');
      out('H', fmt(c.H, 1) + ' kN');
      out('x', c.x);
      out('hr', fmt(c.hr, 2) + ' m' + (st.mode === 'beam' ? ' (giả định 1,5 m treo dầm vào móc)' : ''));
      var msg = st.mode === 'hook' ? (c.ang >= 59.99 ? 'góc ≥ 60°: đạt thực hành thường gặp (minh họa)' : 'góc < 60°: tăng chiều cao móc hoặc dùng spreader') :
        st.mode === 'bar' ? 'module không bị ép ngang; thanh spreader chịu nén (Bài 6)' : st.mode === 'beam' ? 'chiều cao thấp nhất, đổi lại dầm chịu uốn' : 'cần quy trình phối hợp hai cẩu; tải chia theo vị trí trọng tâm';
      out('kl', msg);
      var a = st.L / 2, top = (st.mode === 'bar' ? st.hb + st.h : st.mode === 'beam' ? st.hb + 1.5 : st.h) + 1.8;
      L5.view(ui, Bd, [-a - 3.5, top, a + 4.5, -3.6], 0.72, 470, draw);
    }
    redraw();
    el.__debug = function () { return { V: cur.V, ang: cur.ang, T: cur.T, H: cur.H, N: cur.N, M: cur.M, F1: cur.F1, F2: cur.F2, hr: cur.hr }; };
  });
})();
