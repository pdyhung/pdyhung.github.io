/* ch05_family_2d.js — Bài 6: Family 2D. Detail Component có kích thước theo mô hình (co lại khi đổi tỉ lệ); Annotation có kích thước theo giấy (không đổi). Widget HTML thuần. */
(function () {
  'use strict';
  var f = function (x, d) { x = +(+x).toFixed(d == null ? 2 : d); return String(x).replace('.', ','); };
  GeoWidget.register('ch05_family_2d', function (ui, el) {
    var st = { kind: el.getAttribute('data-kind') || 'detail', size: 600, N: 50, ref: 50 };
    ui.select({ label: 'Loại family 2D', value: st.kind, options: [['detail', 'Detail Component (kích thước theo mô hình)'], ['annot', 'Generic Annotation (kích thước theo giấy)']], onChange: function (v) { st.kind = v; draw(); } });
    var g = ui.group('Tham số');
    ui.number({ label: 'Cạnh ký hiệu khai báo (mm)', value: st.size, min: 2, max: 3000, step: 1, onChange: function (v) { st.size = v; draw(); } }, g);
    ui.number({ label: 'Tỉ lệ bản vẽ 1 : N (N =)', value: st.N, min: 5, max: 500, step: 5, onChange: function (v) { st.N = v; draw(); } }, g);
    var out = ui.readout([['k', 'Loại'], ['p', 'Kích thước trên giấy'], ['mo', 'Kích thước tương đương ngoài thực tế'], ['ch', 'Khi đổi tỉ lệ']]);
    var wrap = document.createElement('div'); wrap.style.cssText = 'padding:12px;display:flex;flex-wrap:wrap;gap:12px;justify-content:center;align-items:flex-end';
    ui.stage.appendChild(wrap); ui.stage.style.minHeight = '0';
    function box(N, label) {
      var paper = st.kind === 'detail' ? st.size / N : st.size, px = Math.max(2, Math.min(150, paper * 8)), d = document.createElement('div');
      d.style.cssText = 'text-align:center;font-size:12px;color:var(--muted)';
      d.innerHTML = '<svg width="' + (px + 4) + '" height="' + (px + 4) + '" role="img" aria-label="' + label + '"><rect x="2" y="2" width="' + px + '" height="' + px + '" fill="none" stroke="var(--text)" stroke-width="2"/>' +
        '<line x1="2" y1="2" x2="' + (px + 2) + '" y2="' + (px + 2) + '" stroke="var(--text)"/><line x1="' + (px + 2) + '" y1="2" x2="2" y2="' + (px + 2) + '" stroke="var(--text)"/></svg><div>' + label + '<br>giấy ' + f(paper, 2) + ' mm</div>';
      return d;
    }
    function draw() {
      var paper = st.kind === 'detail' ? st.size / st.N : st.size, real = paper * st.N;
      out('k', st.kind === 'detail' ? 'Detail Component (template Detail Item)' : 'Generic Annotation (template Generic Annotation)');
      out('p', f(paper, 2) + ' mm trên bản vẽ 1:' + st.N);
      out('mo', f(real, 0) + ' mm (' + f(real / 1000, 3) + ' m)');
      out('ch', st.kind === 'detail' ? 'Giữ nguyên kích thước thực ' + f(st.size, 0) + ' mm, nên trên giấy to nhỏ theo tỉ lệ' : 'Giữ nguyên ' + f(st.size, 0) + ' mm trên giấy, nên kích thước thực tế tương đương đổi theo tỉ lệ');
      wrap.innerHTML = '';
      [st.N * 2, st.N, Math.max(5, Math.round(st.N / 2))].forEach(function (N, i) { wrap.appendChild(box(N, ['Tỉ lệ 1:' + N + ' (nhỏ hơn)', 'Tỉ lệ 1:' + N + ' (đang chọn)', 'Tỉ lệ 1:' + N + ' (lớn hơn)'][i])); });
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
