/* ch01 bài 3: sơ đồ luồng dữ liệu giữa các chương trình SACS (vẽ SVG). Chọn loại bài toán → tô sáng các chương trình và mũi tên được dùng.
   Tính: DAF một bậc tự do (ζ = 5 %) từ T_n, T_w quyết định có thêm nhánh DYNPAC cho in-place; số ẩn 6N và số ẩn còn lại khi ngưng tụ topside
   thành superelement chỉ giữ n_B nút biên. Mức khái niệm: tên tệp và tuỳ chọn cụ thể xem hướng dẫn SACS. Mặc định khớp Ví dụ 1 của Bài 3. */
(function () {
  'use strict';
  GeoWidget.register('ch01_luong_sacs', function (ui, el) {
    var L1 = GeoWidget.ch01s, fmt = GeoWidget.fmt, S = L1.svg;
    var N = {
      PRE: [20, 62, 'PRECEDE', 'dựng mô hình (đồ họa)'], MOD: [240, 62, 'Tệp mô hình sacinp', 'JOINT, MEMBER, GRUP…', 1],
      SUP: [680, 62, 'SUPERELEMENT', 'ngưng tụ độ cứng'], DYN: [20, 168, 'DYNPAC', 'dao động riêng, khối lượng'],
      SEA: [240, 168, 'SEASTATE', 'sóng, dòng chảy, gió'], TOW: [460, 168, 'TOW', 'quán tính vận chuyển'],
      MOS: [680, 168, 'MOSES', 'chuyển động sà lan', 2], SIV: [240, 272, 'SACS IV', 'giải tĩnh tuyến tính'],
      COM: [460, 272, 'COMBINE', 'gộp, tổ hợp kết quả'], POST: [130, 372, 'POST', 'kiểm tra cấu kiện, UC'], JC: [350, 372, 'JOINT CAN', 'kiểm tra nút ống']
    };
    var BW = 170, BH = 52;
    var VIA = { 'MOD-SIV': [[262, 114], [215, 140], [215, 248], [262, 272]], 'SUP-SIV': [[720, 114], [655, 140], [655, 250], [430, 250], [395, 272]] };
    var E = [['PRE', 'MOD'], ['MOD', 'SEA'], ['MOD', 'TOW'], ['MOD', 'DYN'], ['MOD', 'SUP'], ['MOD', 'SIV'], ['DYN', 'SEA'], ['SEA', 'SIV'], ['TOW', 'SIV'], ['MOS', 'TOW'],
      ['SUP', 'SIV'], ['SIV', 'POST'], ['SIV', 'JC'], ['SIV', 'COM'], ['COM', 'POST']];
    var JOB = {
      ip: { n: ['PRE', 'MOD', 'SEA', 'SIV', 'POST', 'JC'], e: ['PRE-MOD', 'MOD-SEA', 'SEA-SIV', 'SIV-POST', 'SIV-JC'] },
      li: { n: ['PRE', 'MOD', 'SIV', 'POST', 'JC'], e: ['PRE-MOD', 'MOD-SIV', 'SIV-POST', 'SIV-JC'] },
      tr: { n: ['PRE', 'MOD', 'TOW', 'MOS', 'SIV', 'POST'], e: ['PRE-MOD', 'MOD-TOW', 'MOS-TOW', 'TOW-SIV', 'SIV-POST'] },
      se: { n: ['PRE', 'MOD', 'SUP', 'SEA', 'SIV', 'COM', 'POST', 'JC'], e: ['PRE-MOD', 'MOD-SUP', 'SUP-SIV', 'MOD-SEA', 'SEA-SIV', 'SIV-COM', 'COM-POST', 'SIV-JC'] }
    };
    var DO = { PRE: 'PRECEDE: dựng hoặc sửa hình học, tiết diện, nhóm', MOD: 'lưu tệp mô hình sacinp', SEA: 'SEASTATE: tạo tải trọng lượng, sóng, dòng chảy, gió',
      DYN: 'DYNPAC: tính tần số, dạng dao động → lực quán tính hoặc hệ số động cho tải sóng', TOW: 'TOW: tạo tải quán tính từ chuyển động sà lan',
      MOS: 'MOSES (nếu dùng): tính chuyển động sà lan', SUP: 'SUPERELEMENT: ngưng tụ topside về các nút biên', SIV: 'SACS IV: giải hệ phương trình, nội lực, chuyển vị',
      COM: 'COMBINE: gộp kết quả các lần chạy, lập tổ hợp', POST: 'POST: kiểm tra cấu kiện ống theo API RP 2A, UC', JC: 'JOINT CAN: kiểm tra nút ống' };
    var st = { job: 'ip', Tn: 1.3, Tw: 10, Nt: 800, nB: 16 }, ctl = {};
    ui.select({ label: 'Bài toán', value: st.job, options: [['ip', 'In-place (sóng, gió, dòng chảy)'], ['li', 'Nâng (lifting)'], ['tr', 'Vận chuyển trên sà lan'], ['se', 'Ghép jacket + topside (superelement)']],
      onChange: function (v) { st.job = v; redraw(); } });
    function sl(k, label, min, max, step, dec, unit) { ctl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    sl('Tn', 'Chu kỳ riêng kết cấu T_n', 0.5, 6, 0.05, 2, 's');
    sl('Tw', 'Chu kỳ sóng T_w', 5, 16, 0.5, 1, 's');
    sl('Nt', 'Số nút mô hình topside', 50, 3000, 10, 0, '');
    sl('nB', 'Số nút biên giữ lại (superelement)', 4, 64, 1, 0, '');
    var out = ui.readout([['d', 'DAF (ζ = 5 %) ; r = T_n/T_w'], ['y', 'Nhánh động (DYNPAC)'], ['q', 'Số ẩn topside: 6N → 6n_B'], ['run', 'Trình tự chạy']]);
    var wrap = document.createElement('div'); wrap.className = 'board2d'; ui.stage.appendChild(wrap);
    var hint = document.createElement('div'); hint.className = 'hint'; hint.textContent = 'Khung tô cam: chương trình được dùng · Khung nét đứt: tệp dữ liệu · MOSES là phần mềm riêng'; ui.stage.appendChild(hint);
    var cur;
    function clip(c, d) { var tx = Math.abs(d[0]) > 1e-9 ? (BW / 2 + 4) / Math.abs(d[0]) : 1e9, ty = Math.abs(d[1]) > 1e-9 ? (BH / 2 + 4) / Math.abs(d[1]) : 1e9, t = Math.min(tx, ty); return [c[0] + d[0] * t, c[1] + d[1] * t]; }
    function draw() {
      var C = L1.colors(), r = cur, on = {}, eon = {};
      r.nodes.forEach(function (k) { on[k] = 1; }); r.edges.forEach(function (k) { eon[k] = 1; });
      wrap.innerHTML = '';
      var svg = S('svg', { viewBox: '0 0 864 440', width: '100%', role: 'img', 'aria-label': 'Sơ đồ luồng dữ liệu SACS', 'font-family': 'sans-serif' }, wrap);
      var defs = S('defs', {}, svg);
      [['a0', C.muted], ['a1', C.orange]].forEach(function (m) {
        var mk = S('marker', { id: 'ch01m' + m[0], viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, defs);
        S('path', { d: 'M0,0 L10,5 L0,10 z', fill: m[1] }, mk);
      });
      var ex = S('rect', { x: 8, y: 8, width: 848, height: 424, rx: 10, fill: 'none', stroke: C.purple, 'stroke-width': 1.5, 'stroke-dasharray': '6 4' }, svg); void ex;
      var t0 = S('text', { x: 20, y: 34, fill: C.purple, 'font-size': 15, 'font-weight': 'bold' }, svg); t0.textContent = 'SACS Executive — quản lý dự án, chạy các chương trình, xem kết quả';
      E.forEach(function (e) {
        var a = N[e[0]], b = N[e[1]], ca = [a[0] + BW / 2, a[1] + BH / 2], cb = [b[0] + BW / 2, b[1] + BH / 2], dx = cb[0] - ca[0], dy = cb[1] - ca[1], L = Math.hypot(dx, dy), d = [dx / L, dy / L];
        var p1 = clip(ca, d), p2 = clip(cb, [-d[0], -d[1]]), k = eon[e[0] + '-' + e[1]], pts = VIA[e[0] + '-' + e[1]] || [p1, p2];
        S('polyline', { points: pts.map(function (p) { return p.join(','); }).join(' '), fill: 'none', stroke: k ? C.orange : C.border, 'stroke-width': k ? 3 : 1.5, 'marker-end': 'url(#ch01m' + (k ? 'a1' : 'a0') + ')' }, svg);
      });
      Object.keys(N).forEach(function (k) {
        var n = N[k], a = on[k];
        S('rect', { x: n[0], y: n[1], width: BW, height: BH, rx: 8, fill: a ? C.fillOrange : C.bg, stroke: a ? C.orange : C.muted, 'stroke-width': a ? 2.5 : 1.2,
          'stroke-dasharray': n[4] === 1 ? '5 3' : n[4] === 2 ? '2 3' : null, opacity: a ? 1 : 0.75 }, svg);
        var t1 = S('text', { x: n[0] + BW / 2, y: n[1] + 22, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 'bold', fill: a ? C.text : C.muted }, svg); t1.textContent = n[2];
        var t2 = S('text', { x: n[0] + BW / 2, y: n[1] + 40, 'text-anchor': 'middle', 'font-size': 11.5, fill: C.muted }, svg); t2.textContent = n[3];
      });
    }
    function redraw() {
      var r = { r: st.Tn / st.Tw }; r.daf = L1.daf(r.r, 0.05); r.dyn = st.Tn >= 3;
      var J = JOB[st.job]; r.nodes = J.n.slice(); r.edges = J.e.slice();
      if (st.job === 'ip' && r.dyn) { r.nodes.splice(2, 0, 'DYN'); r.edges.push('MOD-DYN', 'DYN-SEA'); }
      r.q0 = 6 * st.Nt; r.q1 = 6 * st.nB;
      r.steps = r.nodes.filter(function (k) { return k !== 'MOD'; }).map(function (k, i) { return (i + 1) + ') ' + DO[k]; });
      cur = r;
      out('d', fmt(r.daf, 3) + ' ; r = ' + fmt(r.r, 3));
      out('y', st.job !== 'ip' ? 'không áp dụng cho bài toán này' : r.dyn ? 'T_n ≥ 3 s: thêm DYNPAC trước SEASTATE' : 'T_n < 3 s: tựa tĩnh, có thể bỏ qua');
      out('q', fmt(r.q0, 0) + ' → ' + fmt(r.q1, 0) + (st.job === 'se' ? ' (giảm ' + fmt(r.q0 / r.q1, 0) + ' lần)' : ' (chỉ dùng khi ghép superelement)'));
      out('run', r.steps.join('  '));
      draw();
    }
    window.addEventListener('themechange', draw);
    redraw();
    el.__debug = function () { return cur; };
  });
})();
