/* ch02_to_hop.js - To hop tai trong: data-mode=cu (TCVN 2737:1995, ULS1-9/SLS1-5) hoac moi (TCVN 2737:2023, 17 to hop ULS). */
(function () {
  'use strict';
  var CSS = '.c2w{padding:10px;color:var(--text);font-size:14px}.c2w .tw{overflow-x:auto}.c2w table{width:100%;border-collapse:collapse;font-size:13px}.c2w th,.c2w td{padding:3px 6px;border-bottom:1px solid var(--border);text-align:right}.c2w th:first-child,.c2w td:first-child{text-align:left}.c2w th{background:var(--surface-2);color:var(--text)}.c2w tr.hl td{background:var(--accent-soft);font-weight:700}.c2w .cap{font-size:12.5px;color:var(--muted);margin-top:6px}.c2w svg{width:100%;height:auto;display:block}.c2w h4{margin:8px 0 4px;font-size:14px}.c2w .ok{color:var(--green,#2e9e5b);font-weight:700}.c2w .bad{color:var(--red,#d64545);font-weight:700}';
  function addCss() { if (document.getElementById('c2w-css')) return; var s = document.createElement('style'); s.id = 'c2w-css'; s.textContent = CSS; document.head.appendChild(s); }
  function fmt(x, d) { return String(+(+x).toFixed(d == null ? 2 : d)).replace('-', '−').replace('.', ','); }
  function mk(ui) { var b = document.createElement('div'); b.className = 'c2w'; ui.stage.appendChild(b); return b; }
  function tbl(head, rows, hl) { return '<div class="tw"><table><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' + rows.map(function (r, i) { return '<tr' + (hl && hl.indexOf(i) >= 0 ? ' class="hl"' : '') + '>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>'; }

  function combosCu() {
    var u = [['ULS1', 1.1, 1.2, 0, 0], ['ULS2', 1.1, 0, 1.2, 0], ['ULS3', 1.1, 0, -1.2, 0], ['ULS4', 1.1, 0, 0, 1.2], ['ULS5', 1.1, 0, 0, -1.2],
      ['ULS6', 1.1, 1.08, 1.08, 0], ['ULS7', 1.1, 1.08, -1.08, 0], ['ULS8', 1.1, 1.08, 0, 1.08], ['ULS9', 1.1, 1.08, 0, -1.08]];
    var s = [['SLS1', 1, 1, 0, 0], ['SLS2', 1, 0, 1, 0], ['SLS3', 1, 0, -1, 0], ['SLS4', 1, 0, 0, 1], ['SLS5', 1, 0, 0, -1]];
    return { u: u, s: s };
  }
  function combosMoi(o) {
    var gG = 1.35, gQ = 1.5, kq = o.single ? gQ : gQ * o.psi, g5 = o.g5 === 'ex' ? 0.85 * gG : +o.g5;
    var u = [['ULS1 (1)', gG, kq, 0, 0]], k = 2, i, sg = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    function add(tag, g, l, w) { for (i = 0; i < 4; i++) u.push(['ULS' + (k++) + ' ' + tag, g, l, sg[i][0] * w, sg[i][1] * w]); }
    add('(2)', gG, kq, 0.6 * gQ); add('(3)', gG, o.single ? 0 : gQ * o.psi, 1.5); add('(4)', gG, 0, 1.5); add('(5)', g5, 0, 1.5);
    var s = [['SLS1', 1, 1, 0, 0], ['SLS2', 1, o.psi, 1, 0], ['SLS3', 1, o.psi, -1, 0], ['SLS4', 1, o.psi, 0, 1], ['SLS5', 1, o.psi, 0, -1]];
    return { u: u, s: s };
  }
  GeoWidget.register('ch02_to_hop', function (ui, el) {
    addCss();
    var moi = el.getAttribute('data-mode') === 'moi';
    var st = { D: 300, SDL: 100, WALL: 80, LIVE: 60, WX: 40, WY: 15, psi: 0.8, single: false, g5: 'ex' };
    var box = mk(ui);
    var g1 = ui.group('Hệ quả tiêu chuẩn tại một mặt cắt (kN·m hoặc kN)');
    [['D', 'DEAD (trọng lượng bản thân)'], ['SDL', 'SDL (hoàn thiện)'], ['WALL', 'WALL (tường)'], ['LIVE', 'LIVE (hoạt tải)'], ['WX', 'WX (gió X, chiều +)'], ['WY', 'WY (gió Y, chiều +)']].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: -5000, max: 5000, step: 1, onChange: function (v) { st[a[0]] = v; render(); } }, g1);
    });
    if (moi) {
      var g2 = ui.group('Tham số TCVN 2737 mới');
      ui.number({ label: 'ψ0 (Bảng 2)', value: st.psi, min: 0.3, max: 1, step: 0.05, onChange: function (v) { st.psi = v; render(); } }, g2);
      ui.checkbox('Chỉ có MỘT hoạt tải (không nhân ψ0)', false, function (c) { st.single = c; render(); }, g2);
      ui.select({ label: 'Hệ số 0,85γG của tổ hợp (5)', value: 'ex', options: [['ex', '1,1475 (chính xác)'], ['1.15', '1,15'], ['1.1', '1,1 (template)']], onChange: function (v) { st.g5 = v; render(); } });
    }
    var out = ui.readout([['n', 'Số tổ hợp ULS'], ['umax', 'ULS lớn nhất (+)'], ['umin', 'ULS nhỏ nhất (−)'], ['smax', 'SLS lớn nhất'], ['smin', 'SLS nhỏ nhất']]);
    function val(c) { return c[1] * (st.D + st.SDL + st.WALL) + c[2] * st.LIVE + c[3] * st.WX + c[4] * st.WY; }
    function calc() { var cb = moi ? combosMoi(st) : combosCu(); var uv = cb.u.map(val), sv = cb.s.map(val); return { cb: cb, uv: uv, sv: sv, umax: Math.max.apply(null, uv), umin: Math.min.apply(null, uv), smax: Math.max.apply(null, sv), smin: Math.min.apply(null, sv) }; }
    function rows(list, vals) { return list.map(function (c, i) { return [c[0], fmt(c[1], 3), fmt(c[2], 3), fmt(c[3], 3), fmt(c[4], 3), fmt(vals[i], 1)]; }); }
    function render() {
      var c = calc(), iu = [c.uv.indexOf(c.umax), c.uv.indexOf(c.umin)], is = [c.sv.indexOf(c.smax), c.sv.indexOf(c.smin)];
      var head = ['Tổ hợp', 'G*', 'LIVE', 'WX', 'WY', 'Giá trị'];
      box.innerHTML = '<h4>ULS - tính thép (' + (moi ? 'TCVN 2737:2023, γG = 1,35' : 'TCVN 2737:1995, n = 1,1 / 1,2') + ')</h4>' + tbl(head, rows(c.cb.u, c.uv), iu) +
        '<h4>SLS - võng, nứt, chuyển vị (hệ số = 1)</h4>' + tbl(head, rows(c.cb.s, c.sv), is) +
        '<div class="cap">G* = hệ số chung của DEAD + SDL + WALL. Hàng tô đậm là giá trị lớn nhất / nhỏ nhất (ENV = Envelope). Gió có hai chiều (±) nên số tổ hợp tăng gấp đôi.</div>';
      out('n', c.cb.u.length + ' ULS + ' + c.cb.s.length + ' SLS');
      out('umax', fmt(c.umax, 1) + ' (' + c.cb.u[iu[0]][0] + ')');
      out('umin', fmt(c.umin, 1) + ' (' + c.cb.u[iu[1]][0] + ')');
      out('smax', fmt(c.smax, 1) + ' (' + c.cb.s[is[0]][0] + ')');
      out('smin', fmt(c.smin, 1) + ' (' + c.cb.s[is[1]][0] + ')');
    }
    render();
    el.__debug = function () { return { st: st, c: calc() }; };
    window.CH02_TO_HOP = { cu: combosCu, moi: combosMoi };
  });
})();
