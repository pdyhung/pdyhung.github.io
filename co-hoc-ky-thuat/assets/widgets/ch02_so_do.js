/* ch02_so_do.js — Tự lắp FBD: đánh dấu các lực tác dụng lên vật; lực đúng vẽ cam/xanh, lực thừa vẽ đỏ kèm giải thích. */
(function () {
  'use strict';
  var D = Math.PI / 180, c = function (a) { return Math.cos(a * D); }, s = function (a) { return Math.sin(a * D); };
  /* mỗi tình huống: góc mặc định, ds(W, a) → [{t: tên, dung, v: vectơ, m: nhãn, vi: vì sao sai}] */
  var TH = {
    den: { ten: 'Đèn treo hai dây (xét nút O)', W: 40, a: 35, nhanA: 'Góc hai dây với phương ngang (độ)', amin: 15, amax: 75,
      ds: function (W, a) { var T = W / (2 * s(a)); return [
        { t: 'Trọng lượng đèn (kéo xuống)', dung: 1, v: [0, -W], m: 'W' }, { t: 'Lực dây OA kéo nút', dung: 1, v: CO.polar(T, 180 - a), m: 'T_A' }, { t: 'Lực dây OB kéo nút', dung: 1, v: CO.polar(T, a), m: 'T_B' },
        { t: 'Lực nút kéo dây OA', v: CO.polar(T, -a), m: '?', vi: 'đó là lực tác dụng lên dây, không phải lên nút' }, { t: 'Lực trần giữ đầu dây A', v: [-W * 0.6, W * 0.8], m: '?', vi: 'trần không chạm vào nút O' }]; } },
    doc: { ten: 'Khối trên dốc nhẵn, dây giữ', W: 200, a: 30, nhanA: 'Góc dốc (độ)', amin: 5, amax: 60,
      ds: function (W, a) { return [
        { t: 'Trọng lượng khối', dung: 1, v: [0, -W], m: 'W' }, { t: 'Lực căng dây (dọc dốc, hướng lên)', dung: 1, v: CO.polar(W * s(a), a), m: 'T' }, { t: 'Phản lực pháp tuyến của dốc', dung: 1, v: CO.polar(W * c(a), 90 + a), m: 'N' },
        { t: 'Lực ma sát', v: CO.polar(0.4 * W, a + 180), m: '?', vi: 'dốc nhẵn nên không có ma sát' }, { t: 'Lực khối ép xuống dốc', v: CO.polar(W * c(a), a - 90), m: '?', vi: 'lực này tác dụng lên dốc' }]; } },
    cau: { ten: 'Quả cầu tựa tường nhẵn', W: 60, a: 20, nhanA: 'Góc dây với tường (độ)', amin: 5, amax: 60,
      ds: function (W, a) { return [
        { t: 'Trọng lượng quả cầu', dung: 1, v: [0, -W], m: 'W' }, { t: 'Lực căng dây', dung: 1, v: CO.polar(W / c(a), 90 + a), m: 'T' }, { t: 'Tường đẩy cầu (nằm ngang, ra xa tường)', dung: 1, v: [W * Math.tan(a * D), 0], m: 'N' },
        { t: 'Tường giữ cầu theo phương đứng (ma sát)', v: [0, 0.6 * W], m: '?', vi: 'tường nhẵn không giữ theo phương dọc tường' }, { t: 'Cầu ép vào tường', v: [-W * 0.7, 0], m: '?', vi: 'lực này tác dụng lên tường' }]; } }
  };
  var THU_TU = [0, 3, 1, 4, 2];
  GeoWidget.register('ch02_so_do', function (ui, el) {
    var st = { k: 'doc', W: 200, a: 30, on: [false, false, false, false, false] }, B, P, boxes = [];
    ui.select({ label: 'Tình huống', value: st.k, options: Object.keys(TH).map(function (k) { return [k, TH[k].ten]; }), onChange: function (k) { st.k = k; st.W = TH[k].W; st.a = TH[k].a; st.on = [false, false, false, false, false]; wI.value = st.W; aI.value = st.a; dat(); lai(); } });
    var g = ui.group('Số liệu');
    var wI = ui.number({ label: 'Trọng lượng W (N)', value: st.W, min: 1, max: 1000, step: 1, onChange: function (x) { st.W = x; lai(); } }, g);
    var aI = ui.number({ label: 'Góc (độ)', value: st.a, min: 5, max: 75, step: 1, onChange: function (x) { st.a = Math.max(TH[st.k].amin, Math.min(TH[st.k].amax, x)); aI.value = st.a; lai(); } }, g);
    var g2 = ui.group('Lực nào tác dụng lên vật?');
    THU_TU.forEach(function (i) { boxes[i] = ui.checkbox(' ', false, function (b) { st.on[i] = b; lai(); }, g2); });
    var row = ui.row();
    ui.button(row, 'Xem đáp án', function () { var L = TH[st.k].ds(st.W, st.a); st.on = L.map(function (l) { return !!l.dung; }); dat(); lai(); }, 'btn');
    ui.button(row, '↺ Xóa chọn', function () { st.on = [false, false, false, false, false]; dat(); lai(); }, 'btn secondary');
    var out = ui.readout([['k', 'Đánh giá'], ['g', 'Góc đang dùng']]);
    B = GeoWidget.board2d(ui, { bbox: [-7, 6, 7, -6], grid: false, axis: false, aria: 'Sơ đồ vật thể tự do đang lắp' }); P = CO.panel(ui);
    function dat() {
      var L = TH[st.k].ds(st.W, st.a);
      boxes.forEach(function (b, i) { b.checked = st.on[i]; var lab = b.closest('label') || b.parentNode; var t = lab.lastChild; if (t && t.nodeType === 3) t.nodeValue = ' ' + L[i].t; else { var sp = lab.querySelector('span'); if (sp) sp.textContent = L[i].t; else lab.appendChild(document.createTextNode(' ' + L[i].t)); } });
    }
    function so() {
      var L = TH[st.k].ds(st.W, st.a), thua = L.filter(function (l, i) { return st.on[i] && !l.dung; }), thieu = L.filter(function (l, i) { return !st.on[i] && l.dung; }).length, dung = !thua.length && !thieu;
      out('k', dung ? '✔ Sơ đồ đúng' : (thua.length ? '✘ Có lực thừa' : '… còn thiếu ' + thieu + ' lực')); out('g', CO.s(st.a, 1) + '°');
      var h = thua.map(function (l) { return '<div>✘ <b>' + l.t + '</b>: ' + l.vi + '.</div>'; }).join('');
      if (dung) h = '<div>Cân bằng cho: ' + L.filter(function (l) { return l.dung; }).map(function (l) { return '$' + l.m + ' \\approx ' + CO.n(CO.len(l.v), 1) + '\\text{ N}$'; }).join(', ') + '.</div>';
      P(h || '<div>Đánh dấu các lực ở bảng bên.</div>');
    }
    function lai() { if (B) B.build(draw); so(); }
    function draw(board, C) {
      var L = TH[st.k].ds(st.W, st.a), k = 3.8 / Math.max.apply(null, L.filter(function (l) { return l.dung; }).map(function (l) { return CO.len(l.v); }));
      CO.draw(board, CO.shape.circle([0, 0], 0.22), { color: C.text, fill: C.text, opacity: 1, layer: 9 });
      CO.draw(board, [[[-6, 0], [6, 0]], [[0, -5.6], [0, 5.6]]], { color: C.muted, width: 1, dash: 2, layer: 2 });
      L.forEach(function (l, i) {
        if (!st.on[i]) return;
        var mau = l.dung ? (l.m === 'W' ? C.blue : C.orange) : C.red;
        var v = CO.mul(k, l.v); if (CO.len(v) > 5.2) v = CO.mul(5.2, CO.unit(v));
        CO.force(board, [0, 0], v, mau, { label: l.m, off: 0.55, dash: l.dung ? 0 : 2 });
      });
    }
    dat(); lai();
    el.__debug = function () { return st; };
  });
})();
