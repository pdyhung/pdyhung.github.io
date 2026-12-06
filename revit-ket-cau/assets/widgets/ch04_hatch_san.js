/* ch04_hatch_san.js — Bài 3: Filter theo Height Offset From Level tô hatch sàn âm; ký hiệu lỗ mở; thể tích sàn trừ lỗ. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  function fm(x, d) { return (+(+x).toFixed(d == null ? 2 : d)).toString().replace('-', '−').replace('.', ','); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function box(ui) { var d = document.createElement('div'); d.style.cssText = 'padding:6px;color:var(--text)'; ui.stage.appendChild(d); return d; }

  var SL = [['S1', 'Phòng', 0, 0, 4.2, 4.5], ['S2', 'WC', 4.2, 0, 2.4, 1.8], ['S3', 'Ban công', 0, 4.5, 3.6, 1.2], ['S4', 'Logia', 4.2, 1.8, 2.4, 1.5]];
  var OPS = { eq: ['Equals (=)', function (a, b) { return a === b; }], lt: ['Is less than (<)', function (a, b) { return a < b; }], gt: ['Is greater than (>)', function (a, b) { return a > b; }] };
  GeoWidget.register('ch04_hatch_san', function (ui, el) {
    var st = { op: 'eq', val: -100, off: [0, -100, -50, -100], pat: 'diag', oa: 0.9, ob: 1.2, t: 120 };
    var g = ui.group('Bộ lọc "Sàn âm" (Floor)');
    ui.select({ label: 'Điều kiện lọc', value: st.op, options: [['eq', 'Equals'], ['lt', 'Is less than'], ['gt', 'Is greater than']], onChange: function (v) { st.op = v; draw(); } });
    ui.number({ label: 'Giá trị lọc (mm)', value: st.val, min: -1000, max: 1000, step: 10, onChange: function (v) { st.val = v; draw(); } }, g);
    ui.select({ label: 'Mẫu hatch (VV ▸ Filters ▸ Pattern)', value: st.pat, options: [['diag', 'Diagonal'], ['cross', 'Crosshatch'], ['dots', 'Dots'], ['none', 'Không hatch']], onChange: function (v) { st.pat = v; draw(); } });
    var g2 = ui.group('Height Offset From Level của từng sàn (mm)');
    SL.forEach(function (s, i) { ui.number({ label: s[0] + ' ' + s[1], value: st.off[i], min: -1000, max: 1000, step: 10, onChange: function (v) { st.off[i] = v; draw(); } }, g2); });
    var g3 = ui.group('Lỗ mở trên S1 và chiều dày sàn');
    ui.number({ label: 'Lỗ mở rộng a (m)', value: st.oa, min: 0, max: 3, step: 0.1, onChange: function (v) { st.oa = v; draw(); } }, g3);
    ui.number({ label: 'Lỗ mở dài b (m)', value: st.ob, min: 0, max: 3, step: 0.1, onChange: function (v) { st.ob = v; draw(); } }, g3);
    ui.number({ label: 'Sàn dày t (mm)', value: st.t, min: 80, max: 300, step: 10, onChange: function (v) { st.t = v; draw(); } }, g3);
    var out = ui.readout([['m', 'Sàn thỏa bộ lọc'], ['a', 'Diện tích hatch (m²)'], ['a1', 'Diện tích S1 trừ lỗ (m²)'], ['v', 'Thể tích bê tông S1 sau khi trừ lỗ (m³)']]);
    var root = box(ui);
    function draw() {
      var k = 62, m = 14, W = 6.6 * k + 2 * m + 70, H = 5.7 * k + 2 * m, s = '', hit = [], area = 0, fn = OPS[st.op][1];
      var PAT = { diag: '<path d="M0 8 L8 0" style="stroke:var(--text)" stroke-width="1.2"/>', cross: '<path d="M0 8 L8 0 M0 0 L8 8" style="stroke:var(--text)" stroke-width="1"/>', dots: '<circle cx="4" cy="4" r="1.3" style="fill:var(--text)"/>' };
      s += '<defs><pattern id="hp' + (el.__id || 0) + '" width="8" height="8" patternUnits="userSpaceOnUse">' + (PAT[st.pat] || '') + '</pattern></defs>';
      SL.forEach(function (sl, i) {
        var on = fn(st.off[i], st.val); if (on) { hit.push(sl[0]); area += sl[4] * sl[5]; }
        var x = m + sl[2] * k, y = m + sl[3] * k, w = sl[4] * k, h = sl[5] * k;
        s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" style="fill:var(--surface);stroke:var(--text)" stroke-width="2"/>';
        if (on && st.pat !== 'none') s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="url(#hp' + (el.__id || 0) + ')" opacity="0.65"/>';
        s += '<text x="' + (x + 6) + '" y="' + (y + 16) + '" font-size="13" font-weight="700" style="fill:var(--text);stroke:var(--surface);stroke-width:4px;paint-order:stroke">' + sl[0] + ' ' + sl[1] + '</text><text x="' + (x + 6) + '" y="' + (y + 32) + '" font-size="12" style="fill:var(--text);stroke:var(--surface);stroke-width:4px;paint-order:stroke">' + (st.off[i] === 0 ? '±0' : (st.off[i] > 0 ? '+' : '−') + Math.abs(st.off[i])) + ' mm</text>';
      });
      var ox = m + 1.9 * k, oy = m + 1.4 * k, ow = st.oa * k, oh = st.ob * k;
      if (ow > 0 && oh > 0) s += '<rect x="' + ox + '" y="' + oy + '" width="' + ow + '" height="' + oh + '" style="fill:var(--surface);stroke:#e03131" stroke-width="2"/><path d="M' + ox + ' ' + oy + ' L' + (ox + ow) + ' ' + (oy + oh) + ' M' + (ox + ow) + ' ' + oy + ' L' + ox + ' ' + (oy + oh) + '" style="stroke:#e03131" stroke-width="1.5"/>';
      s += '<text x="' + (ox + ow / 2) + '" y="' + (oy + oh + 16) + '" text-anchor="middle" font-size="12" font-weight="700" style="fill:#e03131">Lỗ mở ' + fm(st.oa, 1) + '×' + fm(st.ob, 1) + '</text>';
      root.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;max-width:' + W + 'px;height:auto;display:block;margin:auto" role="img" aria-label="Mặt bằng sàn có hatch sàn âm và lỗ mở">' + s + '</svg>';
      var a1 = SL[0][4] * SL[0][5] - st.oa * st.ob;
      out('m', hit.length ? hit.join(', ') + ' (' + hit.length + ' sàn)' : 'Không có sàn nào'); out('a', fm(area, 2)); out('a1', fm(a1, 2)); out('v', fm(a1 * st.t / 1000, 3));
      st.res = { hit: hit, area: area, a1: a1, v: a1 * st.t / 1000 };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
