/* ch08_dan_trang.js — Bài 4: dàn view lên sheet, đổi khổ giấy và tỷ lệ. SVG tự vẽ; đơn vị trên giấy: mm. */
(function () {
  'use strict';
  function f(x, d) { return (+x).toFixed(d).replace('.', ','); }
  function el2(tag, css, html) { var e = document.createElement(tag); if (css) e.style.cssText = css; if (html != null) e.innerHTML = html; return e; }
  var TH = 'border:1px solid var(--border);padding:3px 6px;background:var(--surface);color:var(--text);text-align:center;font-weight:600;';
  var TD = 'border:1px solid var(--border);padding:3px 6px;color:var(--text);text-align:right;font-variant-numeric:tabular-nums;';
  var TL = 'border:1px solid var(--border);padding:3px 6px;color:var(--text);text-align:left;';

  var SZ = { A4: [297, 210], A3: [420, 297], A2: [594, 420], A1: [841, 594], A0: [1189, 841] };
  var STD = [10, 20, 25, 50, 75, 100, 150, 200, 250, 300, 500, 1000];
  GeoWidget.register('ch08_dan_trang', function (ui, el) {
    var st = { sz: el.getAttribute('data-sheet') || 'A3', ml: 20, mo: 5, tb: 40, A: { w: 11.4, h: 7.5, s: 100 }, B: { w: 4.5, h: 4.0, s: 50 } };
    var s1 = ui.select({ label: 'Khổ giấy (sheet)', value: st.sz, options: Object.keys(SZ).map(function (k) { return [k, k + ' (' + SZ[k][0] + '×' + SZ[k][1] + ' mm)']; }), onChange: function (v) { st.sz = v; draw(); } });
    var ga = ui.group('View A: mặt bằng (kích thước thật, m)');
    ui.number({ label: 'Rộng (m)', value: st.A.w, min: 0.5, max: 200, step: 0.1, onChange: function (v) { st.A.w = v; draw(); } }, ga);
    ui.number({ label: 'Cao (m)', value: st.A.h, min: 0.5, max: 200, step: 0.1, onChange: function (v) { st.A.h = v; draw(); } }, ga);
    ui.number({ label: 'Tỷ lệ 1 :', value: st.A.s, min: 5, max: 2000, step: 5, onChange: function (v) { st.A.s = v; draw(); } }, ga);
    var gb = ui.group('View B: mặt cắt / chi tiết');
    ui.number({ label: 'Rộng (m)', value: st.B.w, min: 0.2, max: 200, step: 0.1, onChange: function (v) { st.B.w = v; draw(); } }, gb);
    ui.number({ label: 'Cao (m)', value: st.B.h, min: 0.2, max: 200, step: 0.1, onChange: function (v) { st.B.h = v; draw(); } }, gb);
    ui.number({ label: 'Tỷ lệ 1 :', value: st.B.s, min: 5, max: 2000, step: 5, onChange: function (v) { st.B.s = v; draw(); } }, gb);
    var gk = ui.group('Khung bản vẽ (mm)');
    ui.number({ label: 'Lề trái', value: st.ml, min: 0, max: 50, step: 1, onChange: function (v) { st.ml = v; draw(); } }, gk);
    ui.number({ label: 'Lề các cạnh còn lại', value: st.mo, min: 0, max: 50, step: 1, onChange: function (v) { st.mo = v; draw(); } }, gk);
    ui.number({ label: 'Chiều cao dải khung tên', value: st.tb, min: 0, max: 120, step: 5, onChange: function (v) { st.tb = v; draw(); } }, gk);
    var out = ui.readout([['ua', 'Vùng đặt view (mm)'], ['a', 'View A trên giấy (mm)'], ['b', 'View B trên giấy (mm)'], ['ok', 'Kết quả'], ['sa', 'Tỷ lệ chuẩn nhỏ nhất cho A vừa vùng'], ['fr', 'Diện tích còn trống (%)']]);
    var box = el2('div', 'padding:6px;display:flex;justify-content:center;align-items:center');
    var note = el2('div', 'padding:4px 10px 8px;font-size:13px;color:var(--text)'); ui.stage.appendChild(note);
    ui.stage.appendChild(box);
    function draw() {
      var S = SZ[st.sz], W = S[0], H = S[1], uw = W - st.ml - st.mo, uh = H - 2 * st.mo - st.tb;
      var a = { w: st.A.w * 1000 / st.A.s, h: st.A.h * 1000 / st.A.s }, b = { w: st.B.w * 1000 / st.B.s, h: st.B.h * 1000 / st.B.s };
      var gap = 10, pad = 5, ax = st.ml + pad, ay = st.mo + pad, bx, by, ok = true, msg;
      var fitA = a.w + 2 * pad <= uw && a.h + 2 * pad <= uh;
      if (a.w + b.w + gap + 2 * pad <= uw && Math.max(a.h, b.h) + 2 * pad <= uh) { bx = ax + a.w + gap; by = ay; msg = 'Vừa, B bên phải'; }
      else if (Math.max(a.w, b.w) + 2 * pad <= uw && a.h + b.h + gap + 2 * pad <= uh) { bx = ax; by = ay + a.h + gap; msg = 'Vừa, B bên dưới'; }
      else { bx = ax + a.w + gap; by = ay; ok = false; msg = fitA ? 'Không vừa: B tràn' : 'Không vừa: A tràn'; }
      var sa = 'không có'; for (var i = 0; i < STD.length; i++) { if (st.A.w * 1000 / STD[i] + 2 * pad <= uw && st.A.h * 1000 / STD[i] + 2 * pad <= uh) { sa = '1:' + STD[i]; break; } }
      var free = Math.max(0, 100 - (a.w * a.h + b.w * b.h) / (uw * uh) * 100);
      var fs = W / 40, col = ok ? 'var(--blue,#3b82f6)' : 'var(--red,#dc2626)';
      var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;max-width:680px;height:auto;display:block" role="img" aria-label="Sheet ' + st.sz + ' có hai view">' +
        '<style>.l{font:' + fs + 'px sans-serif;fill:var(--text)}.m{font:' + (fs * 0.8) + 'px sans-serif;fill:var(--muted)}</style>' +
        '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="var(--surface)" stroke="var(--border)" stroke-width="' + W / 400 + '"/>' +
        '<rect x="' + st.ml + '" y="' + st.mo + '" width="' + (W - st.ml - st.mo) + '" height="' + (H - 2 * st.mo) + '" fill="none" stroke="var(--text)" stroke-width="' + W / 300 + '"/>' +
        '<rect x="' + (W - st.mo - Math.min(185, uw)) + '" y="' + (H - st.mo - st.tb) + '" width="' + Math.min(185, uw) + '" height="' + st.tb + '" fill="none" stroke="var(--muted)" stroke-dasharray="' + W / 80 + '"/>' +
        '<text class="m" x="' + (W - st.mo - Math.min(185, uw) + 3) + '" y="' + (H - st.mo - st.tb / 2 + fs / 3) + '">khung tên</text>' +
        '<rect x="' + ax + '" y="' + ay + '" width="' + a.w + '" height="' + a.h + '" fill="var(--fill-blue,rgba(59,130,246,.18))" stroke="' + col + '" stroke-width="' + W / 300 + '"/>' +
        '<text class="l" x="' + (ax + 3) + '" y="' + (ay + fs + 2) + '">A  1:' + st.A.s + '</text>' +
        '<rect x="' + bx + '" y="' + by + '" width="' + b.w + '" height="' + b.h + '" fill="var(--fill-orange,rgba(245,158,11,.2))" stroke="' + col + '" stroke-width="' + W / 300 + '"/>' +
        '<text class="l" x="' + (bx + 3) + '" y="' + (by + fs + 2) + '">B  1:' + st.B.s + '</text></svg>';
      box.innerHTML = svg;
      out('ua', f(uw, 0) + '×' + f(uh, 0)); out('a', f(a.w, 0) + '×' + f(a.h, 0)); out('b', f(b.w, 0) + '×' + f(b.h, 0)); out('ok', msg); out('sa', sa); out('fr', f(free, 0) + '%');
      note.textContent = ok ? msg + '.' : msg + ': giảm tỷ lệ hoặc tăng khổ giấy.';
      st.res = { ok: ok, a: a, b: b, uw: uw, uh: uh };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
