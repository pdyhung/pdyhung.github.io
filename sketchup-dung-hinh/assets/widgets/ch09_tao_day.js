/* ch09_tao_day.js — Tạo dày mái dốc: Push/Pull từng mặt, JointPushPull theo pháp tuyến, đẩy theo một phương. */
(function () {
  'use strict';
  function svg(w, h, body, label) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" style="display:block;max-width:' + w + 'px;margin:auto" role="img" aria-label="' + label + '">' + body + '</svg>'; }
  function tx(x, y, t, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.a || 'middle') + '" font-size="' + Math.round((o.s || 16) * (window.innerWidth < 600 ? 1.35 : 1)) + '" font-weight="' + (o.w || 400) + '" fill="' + (o.c || 'var(--text)') + '">' + t + '</text>'; }
  function ln(x1, y1, x2, y2, c, w, d) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || 'var(--text)') + '" stroke-width="' + (w || 1.5) + '"' + (d ? ' stroke-dasharray="' + d + '"' : '') + '/>'; }
  function pg(p, fill, st, w, d) { return '<polygon points="' + p.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' ') + '" fill="' + fill + '" stroke="' + (st || 'var(--text)') + '" stroke-width="' + (w || 1.5) + '" stroke-linejoin="round"' + (d ? ' stroke-dasharray="' + d + '"' : '') + '/>'; }
  function f(x, d) { return String(+(+x).toFixed(d == null ? 2 : d)).replace('-', '−').replace('.', ','); }
  function screen(ui) { var b = document.createElement('div'); b.style.width = '100%'; ui.stage.appendChild(b); ui.stage.style.minHeight = '0'; return b; }
  GeoWidget.register('ch09_tao_day', function (ui, el) {
    var st = { way: 'pp', a: 35, t: 200 };
    var box = screen(ui);
    ui.select({ label: 'Công cụ', value: st.way, options: [['pp', 'Push/Pull: đẩy từng mặt'], ['j', 'JointPushPull (J): theo pháp tuyến, liền mép'], ['v', 'JointPushPull: theo một phương đứng']], onChange: function (v) { st.way = v; draw(); } });
    var g = ui.group('Mái');
    ui.number({ label: 'Góc dốc (độ)', value: st.a, min: 10, max: 60, step: 1, onChange: function (v) { st.a = v; draw(); } }, g);
    ui.number({ label: 'Khoảng đẩy (mm)', value: st.t, min: 50, max: 500, step: 10, onChange: function (v) { st.t = v; draw(); } }, g);
    var out = ui.readout([['vg', 'Bề dày đo vuông góc mái'], ['vd', 'Bề dày đo theo phương đứng'], ['khe', 'Ở đỉnh mái'], ['nx', 'Nhận xét']]);
    function draw() {
      var a = st.a * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a), half = 2000, s = 0.11, cx = 320, top = 120;
      var rise = half * Math.tan(a), sc = Math.min(s, 190 / Math.max(rise, 1));
      function P(x, z) { return [cx + x * sc, top + (rise - z) * sc]; }
      var A = [-half, 0], M = [0, rise], B = [half, 0], t = st.t * 1;
      var k = t * sc < 6 ? 6 / (t * sc) : 1; t = t * k;
      var out_ = '';
      out_ += '';
      var body = '';
      if (st.way === 'pp') {
        [[A, M, -1], [M, B, 1]].forEach(function (q) {
          var nx = q[2] * sn, nz = c;
          body += pg([P(q[0][0], q[0][1]), P(q[1][0], q[1][1]), P(q[1][0] + nx * t, q[1][1] + nz * t), P(q[0][0] + nx * t, q[0][1] + nz * t)], 'rgba(70,120,230,.25)');
        });
        body += pg([P(0, rise), P(-sn * t, rise + c * t), P(sn * t, rise + c * t)], 'rgba(224,49,49,.25)', '#e03131', 2, '5 4');
      } else {
        var apex = st.way === 'j' ? rise + t / c : rise + t;
        var LA = st.way === 'j' ? [-half - sn * t, c * t] : [-half, t], LB = st.way === 'j' ? [half + sn * t, c * t] : [half, t];
        body += pg([P(A[0], 0), P(0, rise), P(B[0], 0), P(LB[0], LB[1]), P(0, apex), P(LA[0], LA[1])], 'rgba(70,120,230,.25)');
        body += ln(P(0, rise)[0], P(0, rise)[1], P(0, apex)[0], P(0, apex)[1], 'var(--muted)', 1, '4 3');
      }
      body += ln(P(A[0], 0)[0], P(A[0], 0)[1], P(0, rise)[0], P(0, rise)[1], '#d9480f', 3) + ln(P(0, rise)[0], P(0, rise)[1], P(B[0], 0)[0], P(B[0], 0)[1], '#d9480f', 3);
      body += tx(cx, top + rise * sc + 34, 'mặt mái ban đầu (màu cam), dốc ' + f(st.a, 0) + '°', { c: '#d9480f' });
      if (st.way === 'pp') body += tx(cx, 30, 'hở ở đỉnh mái', { c: '#e03131', w: 700 });
      box.innerHTML = svg(640, Math.round(top + rise * sc + 50), body, 'Mặt cắt mái dốc được tạo dày');
      var vg = st.way === 'v' ? st.t * c : st.t, vd = st.way === 'v' ? st.t : st.t / c;
      out('vg', f(vg, 1) + ' mm'); out('vd', f(vd, 1) + ' mm');
      out('khe', st.way === 'pp' ? 'hở một khe hình nêm, góc ' + f(2 * st.a, 0) + '°' : 'hai phía gặp nhau, liền');
      out('nx', st.way === 'pp' ? 'Phải sửa tay ở đỉnh.' : st.way === 'j' ? 'Đúng bề dày vật liệu; hợp cho tấm mái, vỏ cong.' : 'Giữ phương đẩy; bề dày thật mỏng hơn số gõ.');
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
