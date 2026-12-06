/* ch08_add_in.js — Bài 3: ước tính thời gian tiết kiệm khi dùng add-in, và đường dẫn cài đặt. */
(function () {
  'use strict';
  function f(x, d) { return (+x).toFixed(d).replace('.', ','); }
  function el2(tag, css, html) { var e = document.createElement(tag); if (css) e.style.cssText = css; if (html != null) e.innerHTML = html; return e; }
  var TH = 'border:1px solid var(--border);padding:3px 6px;background:var(--surface);color:var(--text);text-align:center;font-weight:600;';
  var TD = 'border:1px solid var(--border);padding:3px 6px;color:var(--text);text-align:right;font-variant-numeric:tabular-nums;';
  var TL = 'border:1px solid var(--border);padding:3px 6px;color:var(--text);text-align:left;';

  /* [nhãn, số lần/dự án, phút thủ công, phút bằng add-in, phút cài + học] — số liệu giả định để tập tính */
  var P = {
    sheet: ['Xuất PDF/DWG hàng loạt các sheet', 30, 6, 1, 120],
    tag: ['Đánh số, ghi nhãn cấu kiện tự động', 400, 0.5, 0.05, 90],
    check: ['Kiểm tra mô hình (cột thiếu tầng, dầm lệch trục…)', 12, 25, 5, 60],
    rebar: ['Đặt thép hàng loạt theo bảng', 40, 15, 4, 240]
  };
  GeoWidget.register('ch08_add_in', function (ui, el) {
    var key = el.getAttribute('data-preset') || 'sheet', p = P[key];
    var st = { n: p[1], a: p[2], b: p[3], s: p[4], pr: 3, yr: '2024', scope: 'user' };
    var inN, inA, inB, inS;
    ui.select({ label: 'Công việc mẫu', value: key, options: Object.keys(P).map(function (k) { return [k, P[k][0]]; }), onChange: function (v) { p = P[v]; st.n = p[1]; st.a = p[2]; st.b = p[3]; st.s = p[4]; inN.value = st.n; inA.value = st.a; inB.value = st.b; inS.value = st.s; draw(); } });
    var g = ui.group('Giả định (nhập số)');
    inN = ui.number({ label: 'Số lần lặp mỗi dự án', value: st.n, min: 1, max: 5000, step: 1, onChange: function (v) { st.n = v; draw(); } }, g);
    inA = ui.number({ label: 'Phút/lần làm tay', value: st.a, min: 0.01, max: 600, step: 0.05, onChange: function (v) { st.a = v; draw(); } }, g);
    inB = ui.number({ label: 'Phút/lần dùng add-in', value: st.b, min: 0.01, max: 600, step: 0.05, onChange: function (v) { st.b = v; draw(); } }, g);
    inS = ui.number({ label: 'Phút cài đặt + học dùng', value: st.s, min: 0, max: 3000, step: 5, onChange: function (v) { st.s = v; draw(); } }, g);
    ui.number({ label: 'Số dự án dùng lại', value: st.pr, min: 1, max: 50, step: 1, onChange: function (v) { st.pr = Math.round(v); draw(); } }, g);
    var g2 = ui.group('Cài đặt');
    RVT_sel(ui, { label: 'Phiên bản Revit', value: st.yr, options: [['2021', '2021'], ['2022', '2022'], ['2023', '2023'], ['2024', '2024'], ['2025', '2025']], onChange: function (v) { st.yr = v; draw(); } }, g2);
    RVT_sel(ui, { label: 'Phạm vi', value: st.scope, options: [['user', 'Chỉ người dùng hiện tại'], ['all', 'Mọi người dùng trên máy']], onChange: function (v) { st.scope = v; draw(); } }, g2);
    var out = ui.readout([['man', 'Tổng giờ làm tay'], ['add', 'Tổng giờ dùng add-in (cả cài đặt)'], ['sv', 'Tiết kiệm (giờ)'], ['pc', 'Giảm thời gian (%)'], ['be', 'Số lần hòa vốn (cả các dự án)'], ['path', 'Thư mục chép tệp .addin']]);
    var box = el2('div', 'padding:14px;color:var(--text);min-height:240px;font-size:13px');
    ui.stage.appendChild(box);
    function RVT_sel(ui, o, grp) { var s = ui.select(o); if (grp) grp.appendChild(s.parentNode); return s; }
    function draw() {
      var tot = st.n * st.pr, man = tot * st.a / 60, add = (tot * st.b + st.s) / 60, sv = man - add;
      var per = st.a - st.b, be = per > 0 ? Math.ceil(st.s / per) : Infinity;
      var path = st.scope === 'user' ? '%AppData%\\Autodesk\\Revit\\Addins\\' + st.yr : 'C:\\ProgramData\\Autodesk\\Revit\\Addins\\' + st.yr;
      out('man', f(man, 1)); out('add', f(add, 1)); out('sv', f(sv, 1)); out('pc', man > 0 ? f(sv / man * 100, 0) + '%' : '0%'); out('be', isFinite(be) ? String(be) : 'không bao giờ'); out('path', path);
      var mx = Math.max(man, add, 0.01), wa = man / mx * 100, wb = add / mx * 100;
      box.innerHTML = '<div style="margin-bottom:6px;color:var(--muted)">Thời gian tổng cộng (giờ)</div>' +
        '<div style="margin:6px 0">Làm tay: <b>' + f(man, 1) + ' h</b><div style="height:20px;width:' + wa + '%;background:var(--orange,#f59e0b);border-radius:4px"></div></div>' +
        '<div style="margin:6px 0">Add-in (gồm cài + học): <b>' + f(add, 1) + ' h</b><div style="height:20px;width:' + wb + '%;background:var(--accent,#3b82f6);border-radius:4px"></div></div>' +
        '<div style="margin-top:12px;padding:8px;border:1px dashed var(--border);border-radius:6px;word-break:break-all">Tệp <code>.addin</code> chép vào: <code>' + path + '</code></div>';
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
