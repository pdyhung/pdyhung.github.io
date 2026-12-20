/* ch01 bài 1: cùng nhịp 12 m, cùng tải đều — dầm, dàn, vòm ba khớp, dây cáp, khung chịu lực khác nhau thế nào */
(function () {
  'use strict';
  GeoWidget.register('ch01_dang_ket_cau', function (ui, el) {
    var fmt = GeoWidget.fmt, L = 12;
    var FORMS = [['dam', 'Dầm đơn giản'], ['dan', 'Dàn Pratt'], ['vom', 'Vòm ba khớp parabol'], ['cap', 'Dây cáp (treo)'], ['khung', 'Khung cổng chân ngàm']];
    var D = { form: 'dam', w: 10, f: 3, diag: 'M' };
    var st = Object.assign({}, D);
    var sF = ui.select({ label: 'Dạng kết cấu (nhịp 12 m)', value: st.form, options: FORMS, onChange: function (v) { st.form = v; redraw(); } });
    var sw = ui.slider({ label: 'Tải đều w (trên mặt bằng)', min: 2, max: 30, step: 1, value: st.w, unit: 'kN/m', onInput: function (v) { st.w = v; redraw(); } });
    var sf = ui.slider({ label: 'Chiều cao dàn, mũi tên vòm, độ võng cáp, chiều cao cột', min: 1.5, max: 6, step: 0.5, value: st.f, decimals: 1, unit: 'm', onInput: function (v) { st.f = v; redraw(); } });
    var sD = ui.select({ label: 'Hiển thị', value: st.diag, options: [['M', 'Mômen uốn M'], ['N', 'Lực dọc N'], ['none', 'Chỉ sơ đồ']], onChange: function (v) { st.diag = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); sF.value = st.form; sw.set(st.w); sf.set(st.f); sD.value = st.diag; redraw(); }, 'btn secondary');
    var out = ui.readout([['M', 'Mômen uốn lớn nhất |M|'], ['Nc', 'Lực nén lớn nhất'], ['Nt', 'Lực kéo lớn nhất'], ['H', 'Phản lực ngang mỗi gối'], ['how', 'Cách chịu lực chủ yếu']]);
    var B = GeoWidget.board2d(ui, { bbox: [-2, 8, 14, -6], axis: false, grid: false, ratio: 0.62, maxH: 460,
      hint: 'Biểu đồ M vẽ về phía thớ căng · Dàn: cam kéo, xanh nén · Tải đặt theo mặt bằng', aria: 'So sánh dầm, dàn, vòm, dây cáp và khung cùng nhịp' });
    function model() {
      var w = st.w, f = st.f, nodes = [], members = [], sup = [], loads = [], n, i;
      if (st.form === 'dam') {
        nodes = [[0, 0], [L, 0]]; members = [{ i: 0, j: 1 }]; sup = [{ n: 0, type: 'pin' }, { n: 1, type: 'roller' }];
        loads = [{ t: 'wg', m: 0, w: w }];
      } else if (st.form === 'dan') {
        n = 4; var a = L / n;
        for (i = 0; i <= n; i++) nodes.push([i * a, 0]);
        for (i = 0; i <= n; i++) nodes.push([i * a, f]);
        var T = function (k) { return n + 1 + k; };
        for (i = 0; i < n; i++) members.push({ i: i, j: i + 1, type: 'truss' }, { i: T(i), j: T(i + 1), type: 'truss' });
        for (i = 0; i <= n; i++) members.push({ i: i, j: T(i), type: 'truss' });
        for (i = 0; i < n; i++) members.push(i < n / 2 ? { i: T(i), j: i + 1, type: 'truss' } : { i: i, j: T(i + 1), type: 'truss' });
        sup = [{ n: 0, type: 'pin' }, { n: n, type: 'roller' }];
        for (i = 0; i <= n; i++) loads.push({ t: 'P', n: T(i), Fy: -w * a * (i === 0 || i === n ? 0.5 : 1), label: fmt(w * a * (i === 0 || i === n ? 0.5 : 1), 0) });   // tải mái đặt ở nút biên trên
      } else {
        n = 12; var dx = L / n, sg = st.form === 'cap' ? -1 : 1;
        if (st.form === 'khung') {
          nodes = [[0, 0], [0, f], [L, f], [L, 0]];
          members = [{ i: 0, j: 1 }, { i: 1, j: 2 }, { i: 3, j: 2 }];
          sup = [{ n: 0, type: 'fixed', dir: [0, -1] }, { n: 3, type: 'fixed', dir: [0, -1] }];
          loads = [{ t: 'wg', m: 1, w: w }];
        } else {
          for (i = 0; i <= n; i++) { var x = i * dx; nodes.push([x, sg * 4 * f * x * (L - x) / (L * L)]); }
          for (i = 0; i < n; i++) members.push({ i: i, j: i + 1, hinge: i === n / 2 - 1 ? [false, true] : [false, false], EI: st.form === 'cap' ? 50 : 2e4, EA: 1e8 });
          sup = [{ n: 0, type: 'pin' }, { n: n, type: 'pin' }];
          for (i = 0; i <= n; i++) loads.push({ t: 'P', n: i, Fy: -w * dx * (i === 0 || i === n ? 0.5 : 1), label: '' });
        }
      }
      return { nodes: nodes, members: members, supports: sup, loads: loads, EI: 2e4, EA: 1e8 };
    }
    var cur = null;
    function draw(board, C) {
      var c = cur, diag = st.form === 'dan' ? 'N' : st.diag, flat = diag === 'M' && c.Mabs < 1e-6 * st.w * L * L;
      if (flat) diag = 'none';
      var band = st.form === 'vom' || st.form === 'cap', mm = band ? Object.assign({}, c.m, { loads: [] }) : c.m;
      GeoWidget.drawFrame(board, C, mm, c.r, { size: 0.38, diagram: diag, scale: st.form === 'khung' ? 1.2 : 2.0, showReactions: true, values: true });
      var M = GeoWidget.mech(board, C);
      if (flat) M.text([L / 2, st.form === 'cap' ? -st.f - 1.0 : -1.0], 'M ≈ 0 trên toàn bộ ' + (st.form === 'cap' ? 'dây' : 'vòm'), { color: C.blue, size: 14 });
      if (band) {   // vẽ tải đều theo mặt bằng như một dải mũi tên phía trên
        var top = st.form === 'vom' ? st.f + 1.6 : 1.6, k;
        M.line([0, top], [L, top], { color: C.red, width: 1.5 });
        for (k = 0; k <= 12; k++) { var x = k, y = st.form === 'vom' ? 4 * st.f * x * (L - x) / (L * L) : -4 * st.f * x * (L - x) / (L * L); M.force([x, top], [x, (st.form === 'vom' ? y : Math.min(y + 0.15, top - 0.2)) + 0.15], null, { color: C.red, width: 1.2 }); }
        M.text([L / 2, top + 0.45], fmt(st.w, 0) + ' kN/m', { color: C.red, size: 13 });
      }
    }
    function redraw() {
      var m = model(), r = GeoWidget.Frame.solve(m);
      cur = { m: m, r: r, Mabs: 0 };
      if (!r.ok) { ['M', 'Nc', 'Nt', 'H', 'how'].forEach(function (k) { out(k, '—'); }); return; }
      var F = GeoWidget.Frame, eM = F.extremes(r, 'M'), eN = F.extremes(r, 'N'), Mabs = st.form === 'dan' ? 0 : Math.max(Math.abs(eM.max), Math.abs(eM.min));
      cur.Mabs = Mabs;
      var Nc = Math.min(0, eN.min), Nt = Math.max(0, eN.max), H = Math.abs(r.R[0][0]);
      out('M', st.form === 'dan' ? '0 (thanh dàn chỉ chịu lực dọc)' : fmt(Mabs, 2) + ' kN·m');
      out('Nc', Nc < -1e-6 ? fmt(-Nc, 2) + ' kN' : 'không có');
      out('Nt', Nt > 1e-6 ? fmt(Nt, 2) + ' kN' : 'không có');
      out('H', fmt(H, 2) + ' kN');
      var big = 0.05 * st.w * L * L / 8;
      out('how', st.form === 'dam' ? 'uốn: thớ dưới kéo, thớ trên nén' : st.form === 'dan' ? 'kéo, nén dọc trục trong từng thanh' :
        st.form === 'vom' ? (Mabs < big ? 'nén dọc trục, gần như không uốn' : 'nén và uốn') : st.form === 'cap' ? 'kéo dọc dây, không uốn' : 'uốn ở xà và cột, có phản lực ngang');
      if (B) {
        var f = st.f, Y = { dam: [-3.0, 2.0], dan: [-2.6, f + 1.8], vom: [-2.4, f + 2.4], cap: [-f - 2.6, 2.6], khung: [-2.2, f + 2.6] }[st.form];
        GeoWidget.ch01.view(ui, B, [-2, Y[1], 14, Y[0]], 0.62, 460, draw);
      }
    }
    redraw();
    el.__debug = function () { return { st: st, ok: cur.r.ok }; };
  });
})();
