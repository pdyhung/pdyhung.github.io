/* ch08_in_an.js — Bài 5: in sheet ra khổ giấy khác (Fit to page / Zoom), độ phân giải, và tóm tắt định dạng xuất. */
(function () {
  'use strict';
  function f(x, d) { return (+x).toFixed(d).replace('.', ','); }
  function el2(tag, css, html) { var e = document.createElement(tag); if (css) e.style.cssText = css; if (html != null) e.innerHTML = html; return e; }
  var TH = 'border:1px solid var(--border);padding:3px 6px;background:var(--surface);color:var(--text);text-align:center;font-weight:600;';
  var TD = 'border:1px solid var(--border);padding:3px 6px;color:var(--text);text-align:right;font-variant-numeric:tabular-nums;';
  var TL = 'border:1px solid var(--border);padding:3px 6px;color:var(--text);text-align:left;';

  var SZ = { A4: [297, 210], A3: [420, 297], A2: [594, 420], A1: [841, 594], A0: [1189, 841] };
  var FMT = {
    pdf: ['PDF', 'File ▸ Print (Ctrl+P) chọn máy in PDF; hoặc File ▸ Export ▸ PDF (Revit 2022 trở lên)', 'Chọn các sheet, đặt khổ giấy, Combine/Separate, tùy chọn ẩn tham chiếu'],
    dwg: ['DWG', 'File ▸ Export ▸ CAD Formats ▸ DWG', 'Export Setup: ánh xạ lớp (layer), đơn vị, phiên bản AutoCAD; xuất view hoặc sheet'],
    ifc: ['IFC', 'File ▸ Export ▸ IFC', 'Chọn phiên bản IFC (ví dụ IFC2x3 Coordination View 2.0 hoặc IFC4), phạm vi, mức chi tiết hình học']
  };
  GeoWidget.register('ch08_in_an', function (ui, el) {
    var st = { sheet: el.getAttribute('data-sheet') || 'A3', paper: el.getAttribute('data-paper') || 'A4', mode: 'fit', zoom: 100, margin: 5, dpi: 300, scale: 100, fmt: el.getAttribute('data-fmt') || 'pdf' };
    var opt = Object.keys(SZ).map(function (k) { return [k, k]; });
    ui.select({ label: 'Khổ sheet trong Revit', value: st.sheet, options: opt, onChange: function (v) { st.sheet = v; draw(); } });
    ui.select({ label: 'Khổ giấy in (Paper)', value: st.paper, options: opt, onChange: function (v) { st.paper = v; draw(); } });
    ui.select({ label: 'Print Zoom', value: st.mode, options: [['fit', 'Fit to page'], ['zoom', 'Zoom (nhập %)']], onChange: function (v) { st.mode = v; draw(); } });
    var g = ui.group('Thông số số học');
    ui.number({ label: 'Zoom (%)', value: st.zoom, min: 25, max: 400, step: 1, onChange: function (v) { st.zoom = v; draw(); } }, g);
    ui.number({ label: 'Lề không in mỗi cạnh (mm)', value: st.margin, min: 0, max: 30, step: 1, onChange: function (v) { st.margin = v; draw(); } }, g);
    ui.number({ label: 'Tỷ lệ view trên sheet 1 :', value: st.scale, min: 5, max: 2000, step: 5, onChange: function (v) { st.scale = v; draw(); } }, g);
    ui.number({ label: 'Độ phân giải (dpi)', value: st.dpi, min: 72, max: 1200, step: 10, onChange: function (v) { st.dpi = v; draw(); } }, g);
    var gf = ui.group('Xuất tệp');
    var sf = ui.select({ label: 'Định dạng', value: st.fmt, options: [['pdf', 'PDF'], ['dwg', 'DWG'], ['ifc', 'IFC']], onChange: function (v) { st.fmt = v; draw(); } });
    gf.appendChild(sf.parentNode);
    var out = ui.readout([['k', 'Hệ số in'], ['sz', 'Sheet sau khi in (mm)'], ['eff', 'Tỷ lệ thực tế của bản in'], ['m5', '5 m thật vẽ ra giấy (mm)'], ['st', 'Kết quả'], ['px', 'Ảnh đầy trang (px)']]);
    var box = el2('div', 'padding:6px;display:flex;justify-content:center');
    ui.stage.appendChild(box);
    var note = el2('div', 'padding:4px 12px 10px;font-size:13px;color:var(--text)'); ui.stage.appendChild(note);
    function draw() {
      var S = SZ[st.sheet], P = SZ[st.paper], pw = P[0] - 2 * st.margin, ph = P[1] - 2 * st.margin;
      var k = st.mode === 'fit' ? Math.min(pw / S[0], ph / S[1]) : st.zoom / 100;
      var w = S[0] * k, h = S[1] * k, ok = w <= pw + 1e-9 && h <= ph + 1e-9;
      var eff = st.scale / k;
      var px = Math.round(P[0] / 25.4 * st.dpi) + ' × ' + Math.round(P[1] / 25.4 * st.dpi);
      var fm = FMT[st.fmt];
      out('k', f(k * 100, 1) + '%'); out('sz', f(w, 0) + '×' + f(h, 0)); out('eff', '1:' + f(eff, 0));
      out('m5', f(5000 / eff, 1)); out('st', ok ? 'Vừa vùng in' : 'Bị cắt: vượt vùng in'); out('px', px); 
      var vw = P[0], vh = P[1], sc = 1;
      box.innerHTML = '<svg viewBox="0 0 ' + vw + ' ' + vh + '" style="width:100%;max-width:600px;height:auto;display:block" role="img" aria-label="Sheet trên giấy in">' +
        '<rect width="' + vw + '" height="' + vh + '" fill="var(--surface)" stroke="var(--border)" stroke-width="' + vw / 400 + '"/>' +
        '<rect x="' + st.margin + '" y="' + st.margin + '" width="' + pw + '" height="' + ph + '" fill="none" stroke="var(--muted)" stroke-dasharray="' + vw / 60 + '" stroke-width="' + vw / 400 + '"/>' +
        '<rect x="' + st.margin + '" y="' + st.margin + '" width="' + w + '" height="' + h + '" fill="var(--fill-blue,rgba(59,130,246,.18))" stroke="' + (ok ? 'var(--blue,#3b82f6)' : 'var(--red,#dc2626)') + '" stroke-width="' + vw / 250 + '"/>' +
        '<text x="' + (st.margin + vw / 60) + '" y="' + (st.margin + vw / 22) + '" style="font:' + vw / 26 + 'px sans-serif;fill:var(--text)">Sheet ' + st.sheet + ' in trên giấy ' + st.paper + '</text></svg>';
      note.innerHTML = '<b>' + fm[0] + ':</b> ' + fm[1] + '.<br>Tùy chọn chính: ' + fm[2] + '.';
      st.res = { k: k, w: w, h: h, ok: ok, eff: eff };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
