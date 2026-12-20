(function () {
  'use strict';
  /* Bài 12.1 — Một nút cứng B (chỉ xoay, không dịch chuyển) nối tối đa ba thanh BA, BC, BD.
     Ngẫu lực M0 đặt tại B được chia theo hệ số phân phối, rồi truyền sang đầu xa theo hệ số truyền.
     Đối chiếu với bộ giải độ cứng. */
  GeoWidget.register('ch12_he_so', function (ui, el) {
    var f = GeoWidget.fmt, MD = GeoWidget.MD;
    var D = { M0: 100, L1: 4, L2: 6, L3: 5, I3: 1, e1: 'fixed', e2: 'pin', e3: 'fixed', diag: 'M' };
    var st = Object.assign({}, D), S = {}, SEL = {};
    S.M0 = ui.slider({ label: 'Ngẫu lực M₀ tại B', min: -150, max: 150, step: 5, value: st.M0, decimals: 0, unit: 'kN·m', onInput: function (v) { st.M0 = v; redraw(); } });
    var opts = [['fixed', 'Đầu xa ngàm'], ['pin', 'Đầu xa khớp'], ['none', 'Bỏ thanh này']];
    S.L1 = ui.slider({ label: 'Thanh BA (trái): L', min: 2, max: 8, step: 0.5, value: st.L1, decimals: 1, unit: 'm', onInput: function (v) { st.L1 = v; redraw(); } });
    SEL.e1 = ui.select({ label: 'Thanh BA', value: st.e1, options: opts, onChange: function (v) { st.e1 = v; redraw(); } });
    S.L2 = ui.slider({ label: 'Thanh BC (phải): L', min: 2, max: 8, step: 0.5, value: st.L2, decimals: 1, unit: 'm', onInput: function (v) { st.L2 = v; redraw(); } });
    SEL.e2 = ui.select({ label: 'Thanh BC', value: st.e2, options: opts, onChange: function (v) { st.e2 = v; redraw(); } });
    S.L3 = ui.slider({ label: 'Cột BD (dưới): L', min: 2, max: 8, step: 0.5, value: st.L3, decimals: 1, unit: 'm', onInput: function (v) { st.L3 = v; redraw(); } });
    S.I3 = ui.slider({ label: 'Tỉ số I cột / I xà', min: 0.25, max: 4, step: 0.25, value: st.I3, decimals: 2, unit: '', onInput: function (v) { st.I3 = v; redraw(); } });
    SEL.e3 = ui.select({ label: 'Cột BD', value: st.e3, options: opts, onChange: function (v) { st.e3 = v; redraw(); } });
    ui.select({ label: 'Hiển thị', value: st.diag, options: [['M', 'Mômen uốn M'], ['def', 'Hình dạng biến dạng'], ['none', 'Chỉ sơ đồ']], onChange: function (v) { st.diag = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(S).forEach(function (k) { S[k].set(st[k]); }); Object.keys(SEL).forEach(function (k) { SEL[k].value = st[k]; }); redraw(); }, 'btn secondary');
    var out = ui.readout([['sk', 'Tổng độ cứng ΣK (×EI)'], ['th', 'Góc xoay θB'], ['st', 'Đối chiếu bộ giải']]);
    var panel = MD.panel(ui), B = null, mod = null, res = null, EI = 20000;
    function redraw() {
      var bars = [
        { key: 'BA', far: 'A', e: st.e1, L: st.L1, I: 1, p: [-st.L1, 0], dir: [-1, 0] },
        { key: 'BC', far: 'C', e: st.e2, L: st.L2, I: 1, p: [st.L2, 0], dir: [1, 0] },
        { key: 'BD', far: 'D', e: st.e3, L: st.L3, I: st.I3, p: [0, -st.L3], dir: [0, -1] }
      ].filter(function (b) { return b.e !== 'none'; });
      var sumK = 0;
      bars.forEach(function (b) { b.K = (b.e === 'fixed' ? 4 : 3) * b.I / b.L; b.cof = b.e === 'fixed' ? 0.5 : 0; sumK += b.K; });
      /* bộ giải độ cứng */
      var nodes = [[0, 0]], members = [], sup = [{ n: 0, type: 'free', ux: 1, uy: 1 }];
      bars.forEach(function (b) {
        nodes.push(b.p); var n = nodes.length - 1; b.n = n;
        if (b.key === 'BC') members.push({ i: 0, j: n, EI: b.I * EI }); else members.push({ i: n, j: 0, EI: b.I * EI });
        b.mi = members.length - 1;
        sup.push({ n: n, type: b.e === 'fixed' ? 'fixed' : 'pin', dir: b.dir });
      });
      mod = { nodes: nodes, members: members, supports: sup, loads: st.M0 ? [{ t: 'P', n: 0, Mz: st.M0 }] : [], EI: EI, EA: 1e10 };
      res = bars.length ? GeoWidget.Frame.solve(mod) : { ok: false };
      var ok = res.ok, h = '<table class="so-lieu" style="margin:.3em 0;font-size:14px"><tr><th>Thanh</th><th>Độ cứng K (×EI)</th><th>Hệ số phân phối</th><th>Mômen phân phối tại B</th><th>Hệ số truyền</th><th>Mômen truyền sang đầu xa</th><th>Bộ giải (B ; đầu xa)</th></tr>';
      bars.forEach(function (b) {
        var DF = b.K / sumK, mB = DF * st.M0, mF = b.cof * mB, o = ok ? res.mem[b.mi] : null;
        var eB = o ? (b.key === 'BC' ? o.f[2] : o.f[5]) : NaN, eF = o ? (b.key === 'BC' ? o.f[5] : o.f[2]) : NaN;
        b.ok = o && Math.abs(eB - mB) < 0.02 && Math.abs(eF - mF) < 0.02;
        h += '<tr><td>' + b.key + (b.e === 'fixed' ? ' (xa ngàm)' : ' (xa khớp)') + '</td><td>' + (b.e === 'fixed' ? '4' : '3') + '·' + f(b.I, 2) + '/' + f(b.L, 1) + ' = ' + f(b.K, 3) + '</td><td>' + f(DF, 3) + '</td><td>' + f(mB, 2) + '</td><td>' + (b.cof ? '1/2' : '0') + '</td><td>M_' + b.far + 'B = ' + f(mF, 2) + '</td><td>' + (o ? f(eB, 2) + ' ; ' + f(eF, 2) : '—') + '</td></tr>';
      });
      h += '</table>';
      panel.innerHTML = '<b>Phân phối ngẫu lực tại nút B</b> (mômen đầu thanh, kN·m, ngược chiều kim đồng hồ dương):' + h +
        '<span style="color:var(--muted);font-size:14px">Tổng mômen phân phối luôn bằng M₀; chỉ thanh có đầu xa ngàm mới truyền mômen sang đầu xa.</span>';
      out('sk', bars.length ? f(sumK, 3) : '—');
      out('th', ok ? f(res.d[0][2] * 1000, 3) + ' ‰ rad (EI = 20 000 kN·m²)' : '—');
      out('st', !bars.length ? 'Không còn thanh nào' : bars.every(function (b) { return b.ok; }) ? 'Khớp ✓' : 'Chưa khớp');
      var bb = [-8.6, 2.6, 8.6, -8.6];
      if (!B) B = GeoWidget.board2d(ui, { bbox: bb, axis: false, grid: false, ratio: 0.72, maxH: 420, hint: 'Nút B chỉ xoay, không dịch chuyển · M vẽ về phía thớ căng', aria: 'Nút cứng B nối ba thanh và biểu đồ mômen' });
      if (B) {
        B.build(function (board, C) {
          if (!res.ok) return;
          var labels = ['B'].concat(bars.map(function (b) { return b.far; }));
          GeoWidget.drawFrame(board, C, mod, res, { size: 0.32, diagram: st.diag, scale: 1.6, defScale: 0.8, showReactions: false, labels: labels, labelOff: [[1.3, -1.3]].concat(bars.map(function (b) { return b.key === 'BD' ? [1.4, 0] : b.key === 'BA' ? [-0.4, -1.6] : [0, 1.5]; })) });
        });
        MD.fit(B, bb);
      }
      el.__st = { bars: bars, ok: res.ok };
    }
    redraw();
    el.__debug = function () { return el.__st; };
  });
})();
