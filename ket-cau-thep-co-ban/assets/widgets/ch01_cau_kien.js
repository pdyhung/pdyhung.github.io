/* ch01 bài 7: kiểm tra nhanh cấu kiện thép I cán nóng (GOST 8239-89) theo TCVN 5575:2012:
   kéo đúng tâm σ = N/A_n ≤ fγ_c; uốn σ = M/W_x ≤ fγ_c, τ = VS_x/(I_x t_w) ≤ f_vγ_c; nén đúng tâm σ = N/(φA) ≤ fγ_c, λ ≤ [λ] = 120;
   kéo hoặc nén lệch tâm (kiểm tra bền, đàn hồi): σ = N/A_n ± M/W_x ≤ fγ_c (ổn định của cột nén lệch tâm học ở Chương 4).
   f lấy theo chiều dày cánh t_f. φ = GeoWidget.Steel.phi(λ, f). */
(function () {
  'use strict';
  GeoWidget.register('ch01_cau_kien', function (ui, el) {
    var S = GeoWidget.Steel, L1 = GeoWidget.ch01k, fmt = GeoWidget.fmt;
    var D = { cs: 'uon', sec: 'I30', g: 'CCT38', N: 500, M: 100, V: 120, l0x: 6, l0y: 3, dA: 10, gc: 1.0, sgn: 'nen' };
    var st = Object.assign({}, D), ctl = {};
    var sC = ui.select({ label: 'Trường hợp chịu lực', value: st.cs, options: [['keo', 'Kéo đúng tâm'], ['uon', 'Uốn (M, V)'], ['nen', 'Nén đúng tâm'], ['lech', 'Kéo / nén lệch tâm (bền)']], onChange: function (v) { st.cs = v; show(); redraw(); } });
    var sS = ui.select({ label: 'Tiết diện I cán nóng', value: st.sec, options: S.IBEAMS.map(function (n) { return [n, n]; }), onChange: function (v) { st.sec = v; redraw(); } });
    var sG = ui.select({ label: 'Mác thép', value: st.g, options: S.GRADES.map(function (n) { return [n, n]; }), onChange: function (v) { st.g = v; redraw(); } });
    var sN = ui.select({ label: 'Lực dọc là', value: st.sgn, options: [['nen', 'nén'], ['keo', 'kéo']], onChange: function (v) { st.sgn = v; redraw(); } });
    function sl(k, label, min, max, step, dec, unit) { ctl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    sl('N', 'Lực dọc tính toán N', 0, 2000, 10, 0, 'kN');
    sl('M', 'Mômen tính toán M_x', 0, 300, 1, 0, 'kN·m');
    sl('V', 'Lực cắt tính toán V', 0, 400, 5, 0, 'kN');
    sl('l0x', 'Chiều dài tính toán l₀x', 0.5, 12, 0.1, 1, 'm');
    sl('l0y', 'Chiều dài tính toán l₀y', 0.5, 12, 0.1, 1, 'm');
    sl('dA', 'Giảm yếu do lỗ (A_n = A − ΔA)', 0, 30, 1, 0, '%');
    sl('gc', 'Hệ số điều kiện làm việc γ_c', 0.8, 1.0, 0.05, 2, '');
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { var c = st.cs; st = Object.assign({}, D); st.cs = c; sS.value = st.sec; sG.value = st.g; sN.value = st.sgn; Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['f', 'Cường độ tính toán'], ['a', '—'], ['b', '—'], ['c', '—'], ['k', 'Kết luận']]);
    var dts = ui.side.querySelectorAll('.readout dt');
    var B = GeoWidget.board2d(ui, { bbox: [-300, 250, 600, -250], axis: false, grid: false, ratio: 0.6, maxH: 420,
      hint: 'Trái: tiết diện (mm) · Phải: biểu đồ ứng suất pháp σ trên chiều cao (kéo: cam, nén: xanh) · Nét đứt: ±fγ_c', aria: 'Tiết diện I và biểu đồ ứng suất' });
    var GROUP = { keo: ['N', 'dA', 'gc'], uon: ['M', 'V', 'gc'], nen: ['N', 'l0x', 'l0y', 'gc'], lech: ['N', 'M', 'dA', 'gc', sN] };
    function show() {
      ['N', 'M', 'V', 'l0x', 'l0y', 'dA', 'gc'].forEach(function (k) { ctl[k].input.parentNode.style.display = GROUP[st.cs].indexOf(k) >= 0 ? '' : 'none'; });
      sN.parentNode.style.display = st.cs === 'lech' ? '' : 'none';
      var L = { keo: ['A_n ; σ = N/A_n', 'σ/(fγ_c)', 'Độ mảnh giới hạn thanh kéo [λ] = 400'], uon: ['σ = M/W_x ; σ/(fγ_c)', 'τ = VS_x/(I_x t_w) ; τ/(f_vγ_c)', 'Ghi chú'],
        nen: ['λ_x = l₀x/i_x ; λ_y = l₀y/i_y', 'φ (theo λ_max) ; λ̄', 'σ = N/(φA) ; σ/(fγ_c)'], lech: ['σ_N = N/A_n', 'σ_M = M/W_x', 'σ_max = |σ_N| + σ_M ; σ_max/(fγ_c)'] }[st.cs];
      L.forEach(function (s, i) { dts[i + 1].textContent = s; });
    }
    var cur = null;
    function calc() {
      var I = S.I(st.sec), g = S.grade(st.g, I.tf), f = g.f, fg = f * st.gc, A = I.A * 100, An = A * (1 - st.dA / 100), Wx = I.Wx * 1e3, r = { I: I, g: g, f: f, fg: fg };
      if (st.cs === 'keo') { r.sN = st.N * 1e3 / An; r.sM = 0; r.An = An; r.u = r.sN / fg; }
      else if (st.cs === 'uon') {
        r.sN = 0; r.sM = st.M * 1e6 / Wx; r.tau = st.V * 1e3 * I.Sx * 1e3 / (I.Ix * 1e4 * I.tw); r.u1 = r.sM / fg; r.u2 = r.tau / (g.fv * st.gc); r.u = Math.max(r.u1, r.u2);
      } else if (st.cs === 'nen') {
        r.lx = st.l0x * 100 / I.ix; r.ly = st.l0y * 100 / I.iy; r.lam = Math.max(r.lx, r.ly); r.phi = S.phi(r.lam, f); r.lb = S.lamBar(r.lam, f);
        r.sN = -st.N * 1e3 / A; r.sM = 0; r.sb = st.N * 1e3 / (r.phi * A); r.u = Math.max(r.sb / fg, r.lam / 120);
      } else {
        var s = st.sgn === 'keo' ? 1 : -1; r.sN = s * st.N * 1e3 / An; r.sM = st.M * 1e6 / Wx; r.smax = Math.abs(r.sN) + r.sM; r.u = r.smax / fg;
      }
      return r;
    }
    function draw(board, C) {
      var r = cur, I = r.I, M = GeoWidget.mech(board, C), b = I.b, h = I.h, tw = I.tw, tf = I.tf;
      M.poly([[-b / 2, -h / 2], [b / 2, -h / 2], [b / 2, -h / 2 + tf], [tw / 2, -h / 2 + tf], [tw / 2, h / 2 - tf], [b / 2, h / 2 - tf], [b / 2, h / 2], [-b / 2, h / 2], [-b / 2, h / 2 - tf], [-tw / 2, h / 2 - tf], [-tw / 2, -h / 2 + tf], [-b / 2, -h / 2 + tf]],
        { fill: C.fillBlue, color: C.blue, width: 1.5 });
      M.line([-0.7 * b, 0], [0.7 * b, 0], { color: C.purple, width: 1, dash: 4 }); M.text([0.75 * b, 0], 'x', { color: C.purple, size: 13, ax: 'left' });
      M.text([0, -h / 2 - 0.12 * h], I.name + ' · ' + r.g.name, { size: 13 });
      // biểu đồ σ: trục đứng tại x0, σ dương (kéo) vẽ sang phải; thớ trên chịu σ_N − σ_M (M căng thớ dưới)
      var x0 = b / 2 + 0.75 * h, sc = 0.55 * h / Math.max(r.fg * 1.2, Math.abs(r.sN) + Math.abs(r.sM));
      var top = r.sN - r.sM, bot = r.sN + r.sM;
      M.line([x0, -h / 2], [x0, h / 2], { color: C.text, width: 1.5 });
      M.line([x0 - r.fg * sc, -h / 2], [x0 - r.fg * sc, h / 2], { color: C.purple, width: 1, dash: 2 });
      M.line([x0 + r.fg * sc, -h / 2], [x0 + r.fg * sc, h / 2], { color: C.purple, width: 1, dash: 2 });
      M.text([x0 + r.fg * sc, h / 2 + 0.07 * h], '+fγ_c', { color: C.purple, size: 11 }); M.text([x0 - r.fg * sc, h / 2 + 0.07 * h], '−fγ_c', { color: C.purple, size: 11 });
      function piece(s1, y1, s2, y2) {
        if (Math.abs(s1) < 1e-9 && Math.abs(s2) < 1e-9) return;
        if (s1 * s2 < 0) { var yz = y1 + (y2 - y1) * s1 / (s1 - s2); piece(s1, y1, 0, yz); piece(0, yz, s2, y2); return; }
        var pos = s1 + s2 > 0;
        M.poly([[x0, y1], [x0 + s1 * sc, y1], [x0 + s2 * sc, y2], [x0, y2]], { fill: pos ? C.fillOrange : C.fillBlue, color: pos ? C.orange : C.blue, width: 1.5 });
      }
      piece(bot, -h / 2, top, h / 2);
      if (Math.abs(top) > 0.5) M.text([x0 + top * sc + (top > 0 ? 8 : -8), h / 2 - 0.04 * h], fmt(top, 0), { size: 12, ax: top > 0 ? 'left' : 'right' });
      if (Math.abs(bot) > 0.5 && Math.abs(bot - top) > 0.5) M.text([x0 + bot * sc + (bot > 0 ? 8 : -8), -h / 2 + 0.04 * h], fmt(bot, 0), { size: 12, ax: bot > 0 ? 'left' : 'right' });
      if (st.cs === 'nen') { var xs = x0 - Math.min(r.sb, 1.6 * r.fg) * sc; M.line([xs, -h / 2], [xs, h / 2], { color: r.sb > r.fg ? C.red : C.blue, width: 2, dash: 3 }); M.text([xs, -h / 2 - 0.04 * h], 'N/(φA)', { color: r.sb > r.fg ? C.red : C.blue, size: 11 }); }
      if (st.cs === 'nen') M.text([x0, -h / 2 - 0.12 * h], 'ổn định: σ = N/(φA) = ' + fmt(r.sb, 0) + ' MPa', { color: C.blue, size: 12 });
      if (st.cs === 'uon') M.text([x0, -h / 2 - 0.12 * h], 'τ ở trục trung hoà = ' + fmt(r.tau, 0) + ' MPa', { color: C.green, size: 12 });
    }
    function redraw() {
      cur = calc();
      var r = cur, v = L1.verdict;
      out('f', 'f = ' + r.f + ' MPa, f_v = ' + r.g.fv + ' MPa (t_f = ' + fmt(r.I.tf, 1) + ' mm) ; fγ_c = ' + fmt(r.fg, 1));
      if (st.cs === 'keo') { out('a', fmt(r.An / 100, 2) + ' cm² ; ' + fmt(r.sN, 1) + ' MPa'); out('b', fmt(r.u, 3)); out('c', 'kiểm tra λ khi biết chiều dài thanh'); }
      else if (st.cs === 'uon') { out('a', fmt(r.sM, 1) + ' MPa ; ' + fmt(r.u1, 3)); out('b', fmt(r.tau, 1) + ' MPa ; ' + fmt(r.u2, 3)); out('c', 'σ lớn nhất ở thớ biên, τ lớn nhất ở trục trung hoà'); }
      else if (st.cs === 'nen') { out('a', fmt(r.lx, 1) + ' ; ' + fmt(r.ly, 1) + (r.lam > 120 ? ' ✗ vượt [λ] = 120' : ' ≤ [λ] = 120')); out('b', fmt(r.phi, 3) + ' ; λ̄ = ' + fmt(r.lb, 2)); out('c', fmt(r.sb, 1) + ' MPa ; ' + fmt(r.sb / r.fg, 3)); }
      else { out('a', fmt(r.sN, 1) + ' MPa'); out('b', fmt(r.sM, 1) + ' MPa'); out('c', fmt(r.smax, 1) + ' MPa ; ' + fmt(r.u, 3)); }
      out('k', 'tỉ số sử dụng lớn nhất ' + fmt(r.u, 3) + ' ' + v(r.u));
      var h = r.I.h, b = r.I.b; L1.view(ui, B, [-0.75 * b, 0.68 * h, b / 2 + 1.45 * h, -0.72 * h], 0.6, 420, draw);
    }
    show(); redraw();
    el.__debug = function () { return cur; };
  });
})();
