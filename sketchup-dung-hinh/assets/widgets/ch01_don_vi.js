/* ch01_don_vi.js — Model Info: Units và Dimensions trên một đoạn tường: đơn vị, độ chính xác, kiểu đầu mũi, hướng chữ. */
(function () {
  'use strict';
  var U = { mm: [1, 'mm'], cm: [10, 'cm'], m: [1000, 'm'], inch: [25.4, '"'], ft: [304.8, "'"] };
  GeoWidget.register('ch01_don_vi', function (ui, el) {
    var st = { L: 7760.04, H: 3000, unit: 'mm', prec: 0, show: true, end: 'slash', align: 'screen', ang: 20 };
    var box = document.createElement('div'); box.style.width = '100%'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0';
    function fm(mm) { var v = mm / U[st.unit][0]; return v.toFixed(st.prec).replace('.', ',') + (st.show ? ' ' + U[st.unit][1] : ''); }
    function endMark(x, y, dx, dy) {
      var c = 'var(--text)';
      if (st.end === 'dot') return '<circle cx="' + x + '" cy="' + y + '" r="4" fill="' + c + '"/>';
      if (st.end === 'arrow') return '<polygon points="' + x + ',' + y + ' ' + (x + dx * 13 - dy * 5) + ',' + (y + dy * 13 + dx * 5) + ' ' + (x + dx * 13 + dy * 5) + ',' + (y + dy * 13 - dx * 5) + '" fill="' + c + '"/>';
      var ux = (dx - dy) * 0.707, uy = (dy + dx) * 0.707;
      return '<line x1="' + (x - ux * 8) + '" y1="' + (y - uy * 8) + '" x2="' + (x + ux * 8) + '" y2="' + (y + uy * 8) + '" stroke="' + c + '" stroke-width="2"/>';
    }
    function dim(p, q, off, text) {
      var dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l, nx = uy, ny = -ux;
      var a = [p[0] + nx * off, p[1] + ny * off], b = [q[0] + nx * off, q[1] + ny * off], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      var rot = Math.atan2(uy, ux) * 180 / Math.PI; if (rot > 90) rot -= 180; if (rot < -90) rot += 180;
      if (st.align === 'screen') rot = 0;
      var s = '';
      [[p, a], [q, b]].forEach(function (w) { s += '<line x1="' + w[0][0] + '" y1="' + w[0][1] + '" x2="' + (w[1][0] + nx * 6) + '" y2="' + (w[1][1] + ny * 6) + '" stroke="var(--muted)"/>'; });
      s += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="var(--text)"/>' + endMark(a[0], a[1], ux, uy) + endMark(b[0], b[1], -ux, -uy);
      var w = text.length * 11.5 + 12;
      s += '<g transform="translate(' + m[0] + ' ' + m[1] + ') rotate(' + rot + ')"><rect x="' + (-w / 2) + '" y="-14" width="' + w + '" height="28" fill="var(--surface)"/><text y="7" text-anchor="middle" font-size="21" fill="var(--text)">' + text + '</text></g>';
      return s;
    }
    function draw() {
      var t = st.ang * Math.PI / 180, k = 340 / Math.max(st.L, st.H * 1.3);
      var Lp = st.L * k, Hp = st.H * k, c = Math.cos(t), sn = Math.sin(t);
      var o = [320 - (Lp * c) / 2, 200 + (Lp * sn) / 2 + Hp / 2];
      var A = o, B = [o[0] + Lp * c, o[1] - Lp * sn], C = [B[0], B[1] - Hp], D = [A[0], A[1] - Hp];
      var s = '<svg viewBox="20 40 600 340" width="100%" role="img" aria-label="Mảng tường có đường kích thước" style="display:block">';
      s += '<polygon points="' + [A, B, C, D].map(function (p) { return p.join(','); }).join(' ') + '" fill="#f1efe9" stroke="#222" stroke-width="1.5"/>';
      s += dim(B, A, 40, fm(st.L)) + dim(A, D, 56, fm(st.H));
      box.innerHTML = s + '</svg>';
      var area = st.L * st.H;
      var shown = +(st.L / U[st.unit][0]).toFixed(st.prec) * U[st.unit][0];
      out('len', fm(st.L));
      out('err', (Math.abs(shown - st.L) < 0.005 ? '0' : Math.abs(shown - st.L).toFixed(2).replace('.', ',')) + ' mm');
      out('a2', Math.round(area).toLocaleString('vi-VN') + ' mm²');
      out('am', (area / 1e6).toFixed(2).replace('.', ',') + ' m²');
    }
    ui.number({ label: 'Chiều dài thật (mm)', value: st.L, min: 500, max: 20000, step: 'any', onChange: function (v) { st.L = v; draw(); } });
    ui.number({ label: 'Chiều cao (mm)', value: st.H, min: 500, max: 8000, step: 'any', onChange: function (v) { st.H = v; draw(); } });
    ui.select({ label: 'Units: đơn vị (Decimal)', value: st.unit, options: [['mm', 'mm'], ['cm', 'cm'], ['m', 'm'], ['inch', 'inch'], ['ft', 'feet']], onChange: function (v) { st.unit = v; draw(); } });
    ui.number({ label: 'Precision (số chữ số thập phân)', value: st.prec, min: 0, max: 5, step: 1, onChange: function (v) { st.prec = Math.round(v); draw(); } });
    ui.checkbox('Display units format (hiện đơn vị)', st.show, function (v) { st.show = v; draw(); });
    ui.select({ label: 'Dimensions: Endpoints', value: st.end, options: [['slash', 'Slash (gạch chéo)'], ['dot', 'Dot (chấm)'], ['arrow', 'Closed Arrow (mũi tên đặc)']], onChange: function (v) { st.end = v; draw(); } });
    ui.select({ label: 'Hướng chữ', value: st.align, options: [['screen', 'Align to screen'], ['line', 'Align to dimension line']], onChange: function (v) { st.align = v; draw(); } });
    ui.slider({ label: 'Độ nghiêng của tường trên màn hình (°)', min: -35, max: 35, step: 1, value: st.ang, onInput: function (v) { st.ang = v; draw(); } });
    var out = ui.readout([['len', 'Số hiện trên dim'], ['err', 'Sai lệch do làm tròn'], ['a2', 'Diện tích (mm²)'], ['am', 'Diện tích (m²)']]);
    draw();
    el.__debug = function () { return st; };
  });
})();
