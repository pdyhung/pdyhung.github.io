/* ch08_mat_do_dien_tich.js — Bài 7: Mật độ dân số, so sánh hai vùng (người/km²), vẽ chấm. */
(function () {
  'use strict';
  var PI = Math.PI;
  function fmt(x, d) { d = d == null ? 2 : d; var s = Math.abs(x) >= 1e6 ? x.toFixed(0) : x.toFixed(d); if (s.indexOf('.') >= 0) s = s.replace(/\.?0+$/, ''); var parts = s.split('.'); parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' '); return parts.join(','); }
  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }
  /* ---------------- Mật độ theo diện tích ---------------- */
  GeoWidget.register('ch08_mat_do_dien_tich', function (ui) {
    var R = { A: { area: 4, pop: 6000 }, B: { area: 9, pop: 9000 } };
    ['A', 'B'].forEach(function (k) {
      var g = ui.group('Vùng ' + k);
      ui.number({ label: 'Diện tích (km²)', value: R[k].area, min: 0.01, max: 1e6, onChange: function (v) { R[k].area = v; draw(); } }, g);
      ui.number({ label: 'Dân số (người)', value: R[k].pop, min: 0, max: 1e9, onChange: function (v) { R[k].pop = Math.round(v); draw(); } }, g);
    });
    var setOut = ui.readout([['dA', 'Mật độ vùng A'], ['dB', 'Mật độ vùng B'], ['cmp', 'So sánh'], ['dot', 'Mỗi chấm']]);
    var c = document.createElement('canvas'); c.setAttribute('role', 'img'); ui.stage.appendChild(c);
    var hint = document.createElement('div'); hint.className = 'hint'; hint.textContent = 'Diện tích hình vuông tỉ lệ với diện tích mỗi vùng; số chấm tỉ lệ với dân số.'; ui.stage.appendChild(hint);
    function nice(x) { var p = Math.pow(10, Math.floor(Math.log10(Math.max(x, 1)))); var m = x / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p; }
    function draw() {
      var dA = R.A.pop / R.A.area, dB = R.B.pop / R.B.area;
      setOut('dA', fmt(dA) + ' người/km²'); setOut('dB', fmt(dB) + ' người/km²');
      setOut('cmp', Math.abs(dA - dB) < 1e-9 * Math.max(dA, dB, 1) ? 'Hai vùng đông như nhau' : (dA > dB ? 'Vùng A đông đúc hơn (gấp ' + fmt(dA / Math.max(dB, 1e-12)) + ' lần)' : 'Vùng B đông đúc hơn (gấp ' + fmt(dB / Math.max(dA, 1e-12)) + ' lần)'));
      var per = nice(Math.max(R.A.pop, R.B.pop) / 700); setOut('dot', fmt(per, 0) + ' người');
      var W = ui.stage.clientWidth, H = Math.max(320, Math.min(460, Math.round(W * 0.62)));
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = W * dpr; c.height = H * dpr; c.style.width = W + 'px'; c.style.height = H + 'px'; ui.stage.style.height = H + 'px';
      var ctx = c.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      var maxSide = Math.min((W - 60) / 2, H - 90), sA = Math.sqrt(R.A.area), sB = Math.sqrt(R.B.area), k = maxSide / Math.max(sA, sB);
      var css = function (n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); };
      [['A', sA, 20, 0x4f8cff], ['B', sB, 40 + maxSide, 0x3fb950]].forEach(function (z, idx) {
        var side = z[1] * k, x0 = z[2] + (maxSide - side) / 2, y0 = 40 + (maxSide - side) / 2;
        ctx.fillStyle = idx ? 'rgba(63,185,80,0.12)' : 'rgba(79,140,255,0.12)'; ctx.strokeStyle = idx ? '#3fb950' : '#4f8cff'; ctx.lineWidth = 2;
        ctx.fillRect(x0, y0, side, side); ctx.strokeRect(x0, y0, side, side);
        ctx.fillStyle = css('--text'); ctx.font = '600 15px "Segoe UI", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('Vùng ' + z[0] + ': ' + fmt(R[z[0]].area) + ' km²', z[2] + maxSide / 2, 26);
        var dots = Math.min(3000, Math.round(R[z[0]].pop / per)), rand = rng(idx ? 777 : 12345);
        ctx.fillStyle = idx ? '#1a7f37' : '#1f6feb';
        var rad = Math.max(1.2, Math.min(3, side / 60));
        for (var i = 0; i < dots; i++) { ctx.beginPath(); ctx.arc(x0 + rad + rand() * (side - 2 * rad), y0 + rad + rand() * (side - 2 * rad), rad, 0, 7); ctx.fill(); }
      });
      c.setAttribute('aria-label', 'Vùng A mật độ ' + fmt(dA) + ' người trên km vuông; vùng B ' + fmt(dB));
    }
    new ResizeObserver(draw).observe(ui.stage);
    window.addEventListener('themechange', draw);
    draw();
  });
})();
