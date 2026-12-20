(function () {
  'use strict';
  /* Bài 12.4 — Khung cổng có chuyển vị ngang bằng phân phối mômen: trạng thái I (thêm giằng giả tại C, phân phối tải),
     trạng thái II (cho khung lệch Δ', mômen giả định M' ở cột), tổ hợp M = M_I + c·M_II với c = −R/R'. */
  GeoWidget.register('ch12_khung_co_lech', function (ui, el) {
    var f = GeoWidget.fmt, MD = GeoWidget.MD, EI = 20000;
    var D = { H: 0, P: 40, a: 2, Mp: 100, base: 'fixed', h: 4, L: 6 };
    var st = Object.assign({}, D), S = {};
    S.H = ui.slider({ label: 'Lực ngang H tại B', min: 0, max: 40, step: 1, value: st.H, decimals: 0, unit: 'kN', onInput: function (v) { st.H = v; reset(); } });
    S.P = ui.slider({ label: 'Lực P trên xà', min: 0, max: 80, step: 2, value: st.P, decimals: 0, unit: 'kN', onInput: function (v) { st.P = v; reset(); } });
    S.a = ui.slider({ label: 'Vị trí P cách B', min: 0.5, max: 5.5, step: 0.5, value: st.a, decimals: 1, unit: 'm', onInput: function (v) { st.a = v; reset(); } });
    S.Mp = ui.slider({ label: "Mômen giả định M′ (cột, trạng thái II)", min: 20, max: 200, step: 10, value: st.Mp, decimals: 0, unit: 'kN·m', onInput: function (v) { st.Mp = v; reset(); } });
    var sb = ui.select({ label: 'Chân cột', value: st.base, options: [['fixed', 'Ngàm'], ['pin', 'Khớp (dùng 3EI/L)']], onChange: function (v) { st.base = v; reset(); } });
    var row = ui.row();
    ui.button(row, 'Bước tiếp ▶', function () { stepOnce(); redraw(); }, 'btn');
    ui.button(row, 'Chạy hết ⏩', function () { MD.run(T1, 0.005); MD.run(T2, 0.005); redraw(); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(S).forEach(function (k) { S[k].set(st[k]); }); sb.value = st.base; reset(); }, 'btn secondary');
    var out = ui.readout([['ph', 'Đang làm'], ['r1', 'Lực giằng giả R (trạng thái I)'], ['r2', "Lực giằng R′ (trạng thái II)"], ['c', 'Hệ số c = −R/R′'], ['er', 'Sai lệch so với chính xác']]);
    var panel = MD.panel(ui), B = null, s = null, T1 = null, T2 = null, ex = null, mod = null, res = null;
    function model() {
      var h = st.h, L = st.L, pin = st.base === 'pin', sp = pin ? { type: 'pin' } : { type: 'fixed', dir: [0, -1] };
      return { nodes: [[0, 0], [0, h], [L, h], [L, 0]], names: ['A', 'B', 'C', 'D'], joint: [pin ? 'pinEnd' : 'fixed', 'free', 'free', pin ? 'pinEnd' : 'fixed'], sup: [sp, null, null, sp],
        members: [{ i: 0, j: 1 }, { i: 1, j: 2, loads: st.P ? [{ t: 'P', P: st.P, a: st.a }] : [] }, { i: 3, j: 2 }],
        nodeLoads: st.H ? [{ t: 'P', n: 1, Fx: st.H, label: 'H' }] : [] };
    }
    function done(T) { if (T.phase !== 'bal' || T.rows.length < 2) return false; var last = T.rows[T.rows.length - 1].v; return last.every(function (x) { return Math.abs(x) < 0.005; }) || unb(T) < 0.005; }
    function unb(T) { var cur = MD.sum(T), big = 0; T.balanced.forEach(function (bal, n) { if (!bal) return; var U = 0; T.ends.forEach(function (e, i) { if (e.node === n) U += cur[i]; }); big = Math.max(big, Math.abs(U)); }); return big; }
    function stepOnce() { if (!done(T1)) MD.step(T1); else if (!done(T2)) MD.step(T2); }
    function restraint(M, Hx) {        // lực giằng tại C cần để giữ xà (dương sang phải)
      var h = st.h;
      return -Hx + (M[0] + M[1]) / h + (M[4] + M[5]) / h;
    }
    function reset() {
      s = model();
      var pin = st.base === 'pin', Mp = st.Mp;
      T1 = MD.setup(s, { modified: pin });
      var ov = pin ? [0, Mp / 2, 0, 0, 0, Mp / 2] : [Mp, Mp, 0, 0, Mp, Mp];
      T2 = MD.setup(s, { modified: pin, femOverride: ov });
      mod = MD.frameModel(s, EI); res = GeoWidget.Frame.solve(mod); ex = MD.exact(res);
      redraw();
    }
    function redraw() {
      var M1 = MD.sum(T1), M2 = MD.sum(T2), R1 = restraint(M1, st.H), R2 = restraint(M2, 0), c = Math.abs(R2) > 1e-9 ? -R1 / R2 : 0;
      var Mf = M1.map(function (x, i) { return x + c * M2[i]; }), err = 0;
      Mf.forEach(function (x, i) { err = Math.max(err, Math.abs(x - ex[i])); });
      var d1 = done(T1), d2 = done(T2);
      out('ph', !d1 ? 'Trạng thái I: ' + (T1.phase === 'bal' ? 'cân bằng nút' : 'truyền') : !d2 ? 'Trạng thái II: ' + (T2.phase === 'bal' ? 'cân bằng nút' : 'truyền') : 'Xong, đã tổ hợp');
      out('r1', f(R1, 3) + ' kN'); out('r2', f(R2, 3) + ' kN'); out('c', f(c, 4)); out('er', f(err, 3) + ' kN·m');
      var names = T1.ends.map(function (e) { return e.name; }), order = [0, 1, 2, 3, 5, 4];
      var sum = '<table class="so-lieu" style="margin:.3em 0;font-size:13.5px"><tr><th></th>' + order.map(function (i) { return '<th>' + names[i] + '</th>'; }).join('') + '</tr>' +
        '<tr><td>M_I</td>' + order.map(function (i) { return '<td>' + f(M1[i], 2) + '</td>'; }).join('') + '</tr>' +
        '<tr><td>c·M_II</td>' + order.map(function (i) { return '<td>' + f(c * M2[i], 2) + '</td>'; }).join('') + '</tr>' +
        '<tr style="font-weight:700"><td>M = M_I + c·M_II</td>' + order.map(function (i) { return '<td>' + f(Mf[i], 2) + '</td>'; }).join('') + '</tr>' +
        '<tr><td>Chính xác (bộ giải)</td>' + order.map(function (i) { return '<td style="color:var(--muted)">' + f(ex[i], 2) + '</td>'; }).join('') + '</tr></table>';
      panel.innerHTML = '<b>Trạng thái I</b>: thêm giằng giả tại C, phân phối mômen do tải.' + MD.table(T1, null, { maxRows: 8 }) +
        '<b>Trạng thái II</b>: bỏ tải, cho xà lệch sang phải Δ′ sao cho mômen ngàm ở cột là M′ = ' + f(st.Mp, 0) + ' kN·m' + (st.base === 'pin' ? ' (chân khớp: đỉnh cột M′/2)' : '') + '.' + MD.table(T2, null, { maxRows: 8 }) +
        '<b>Tổ hợp</b>: R = ' + f(R1, 3) + ' kN, R′ = ' + f(R2, 3) + ' kN, c = −R/R′ = ' + f(c, 4) + sum;
      var bb = [-2.4, 6.4, 8.4, -1.4];
      if (!B) B = GeoWidget.board2d(ui, { bbox: bb, axis: false, grid: false, ratio: 0.66, maxH: 420, hint: 'Đường liền: tổ hợp hiện tại · nét đứt: chính xác · M vẽ về phía thớ căng', aria: 'Khung cổng có chuyển vị ngang và biểu đồ mômen' });
      if (B) {
        var big = 1; ex.forEach(function (x) { big = Math.max(big, Math.abs(x)); }); big = Math.max(big, st.P * st.L / 4 * 0.6);
        var sc = 1.0 / big;
        B.build(function (board, C) {
          MD.drawM(board, C, s, Mf, sc, {});
          MD.drawM(board, C, s, ex, sc, { dash: true, color: C.orange });
          GeoWidget.drawFrame(board, C, mod, res, { size: 0.26, diagram: 'none', showReactions: false, labels: s.names, labelOff: [[-1.8, 0.4], [-1.6, 1.4], [1.4, 1.4], [1.8, 0.4]] });
        });
        MD.fit(B, bb);
      }
      el.__st = { R1: R1, R2: R2, c: c, Mf: Mf, ex: ex, err: err };
    }
    reset();
    el.__debug = function () { return el.__st; };
  });
})();
