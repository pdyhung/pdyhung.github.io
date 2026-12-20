/* ch05 bài 1: so sánh hình dạng dàn và hệ thanh bụng — cùng nhịp, cùng tải mái, xem lực trong thanh cánh và thanh bụng */
(function () {
  'use strict';
  GeoWidget.register('ch05_hinh_dang', function (ui, el) {
    var L5 = GeoWidget.ch05, fmt = GeoWidget.fmt;
    var D = { shape: 'thang', web: 'tamgiac_dung', L: 24, h: 3.4, h0: 2.2, w: 12 };
    var st = Object.assign({}, D), ctl = {};
    ctl.shape = ui.select({ label: 'Hình dạng dàn', value: st.shape, options: [['thang', 'Hình thang'], ['tamgiac', 'Tam giác'], ['songsong', 'Cánh song song'], ['cung', 'Đa giác (cánh trên theo parabol)']], onChange: function (v) { st.shape = v; redraw(); } });
    ctl.web = ui.select({ label: 'Hệ thanh bụng', value: st.web, options: [['tamgiac_dung', 'Tam giác có thanh đứng phụ'], ['tamgiac', 'Tam giác (chỉ thanh đứng giữa)'], ['xien', 'Thanh xiên (xiên kéo, đứng nén)']], onChange: function (v) { st.web = v; redraw(); } });
    ctl.L = ui.slider({ label: 'Nhịp L (khoang 3 m)', min: 12, max: 36, step: 6, value: st.L, unit: 'm', onInput: function (v) { st.L = v; redraw(); } });
    ctl.h = ui.slider({ label: 'Chiều cao giữa nhịp h', min: 1.5, max: 6, step: 0.1, value: st.h, decimals: 1, unit: 'm', onInput: function (v) { st.h = v; redraw(); } });
    ctl.h0 = ui.slider({ label: 'Chiều cao đầu dàn h₀ (dàn hình thang)', min: 0.6, max: 3.5, step: 0.1, value: st.h0, decimals: 1, unit: 'm', onInput: function (v) { st.h0 = v; redraw(); } });
    ctl.w = ui.slider({ label: 'Tải mái quy về đường w', min: 2, max: 30, step: 0.5, value: st.w, decimals: 1, unit: 'kN/m', onInput: function (v) { st.w = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Dàn mẫu', function () { st = Object.assign({}, D); ['L', 'h', 'h0', 'w'].forEach(function (k) { ctl[k].set(st[k]); }); ctl.shape.value = st.shape; ctl.web.value = st.web; redraw(); }, 'btn secondary');
    var out = ui.readout([['top', 'Cánh trên: nén lớn nhất'], ['bot', 'Cánh dưới: kéo lớn nhất'], ['web', 'Thanh bụng: |N| lớn nhất'], ['ref', 'So sánh M₀/h (dầm đơn giản)'], ['idx', 'Chỉ số vật liệu Σ|N|·l'], ['cnt', 'Số thanh ; số nút']]);
    var B = GeoWidget.board2d(ui, { bbox: [-2, 7, 26, -3], axis: false, grid: false, ratio: 0.45, maxH: 400,
      hint: 'Cam: kéo · Xanh: nén · Số ghi lực dọc (kN) · Mũi tên đỏ: lực nút do tải mái', aria: 'Sơ đồ dàn với lực dọc trong các thanh' });
    var cur = null;
    function calc() {
      var h0 = Math.min(st.h0, st.h);
      var t = L5.truss({ shape: st.shape, web: st.web, L: st.L, n: st.L / 3, h0: h0, h: st.h });
      var m = L5.model(t, L5.loads(t, st.w));
      var r = GeoWidget.Frame.solve(m), s = { top: 0, bot: 0, web: 0, webName: '', idx: 0 };
      if (r.ok) r.mem.forEach(function (o, i) {
        var N = o.N(0), k = t.kind[i], q = t.members[i];
        if (k === 'tren') s.top = Math.min(s.top, N);
        else if (k === 'duoi') s.bot = Math.max(s.bot, N);
        else if (Math.abs(N) > Math.abs(s.web) + 1e-6) { s.web = N; s.webName = t.name[q[0]] + '–' + t.name[q[1]]; }
        s.idx += Math.abs(N) * o.L;
      });
      return { t: t, m: m, r: r, s: s };
    }
    function draw(board, C) {
      if (!cur.r.ok) return;
      var lab = cur.t.name.map(function (nm, i) { return (i === cur.t.sup[0] || i === cur.t.sup[1] || cur.t.nodes[i][0] === st.L / 2) ? nm : ''; });
      var off = cur.t.nodes.map(function (p, i) { if (i === cur.t.sup[0]) return [-1.9, -1.0]; if (i === cur.t.sup[1]) return [1.9, -1.0]; return p[1] > 0 ? [0.9, 1.0] : [0, -1.4]; });
      L5.draw(board, C, cur.m, cur.r, { size: 0.42, diagram: 'N', showReactions: false, values: st.L <= 30, labels: lab, labelOff: off, loadValues: st.L <= 24 });
    }
    function redraw() {
      cur = calc();
      var s = cur.s, M0 = st.w * st.L * st.L / 8;
      if (!cur.r.ok) { ['top', 'bot', 'web', 'ref', 'idx'].forEach(function (k) { out(k, '—'); }); out('cnt', 'Hệ biến hình'); }
      else {
        out('top', fmt(-s.top, 1) + ' kN');
        out('bot', fmt(s.bot, 1) + ' kN');
        out('web', fmt(Math.abs(s.web), 1) + ' kN (' + s.webName + (s.web > 0 ? ', kéo)' : ', nén)'));
        out('ref', 'M₀ = ' + fmt(M0, 0) + ' kN·m ; M₀/h = ' + fmt(M0 / st.h, 1) + ' kN');
        out('idx', fmt(s.idx, 0) + ' kN·m');
        out('cnt', cur.t.members.length + ' ; ' + cur.t.nodes.length);
      }
      L5.view(ui, B, [-2.2, st.h + 2.6, st.L + 2.2, -2.4], 0.45, 400, draw);
    }
    redraw();
    el.__debug = function () { return { st: st, ok: cur.r.ok, top: cur.s.top, bot: cur.s.bot, web: cur.s.web, idx: cur.s.idx }; };
  });
})();
