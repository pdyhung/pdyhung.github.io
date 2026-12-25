/* ch06_luyen.js — Đánh dấu các lực tác dụng lên vật rắn; lực thừa hiện đỏ kèm lý do; chấm điểm. */
(function () {
  'use strict';
  var c = function (a) { return Math.cos(a * Math.PI / 180); }, s = function (a) { return Math.sin(a * Math.PI / 180); };
  /* mỗi tình huống: ds(a) → {shape: [nét], f: [{t, dung, at, v (đơn vị hình), m, vi}]} */
  var TH = {
    goc: { ten: 'Thanh trong góc nhẵn, có dây ngang', a: 55, amin: 30, amax: 75, ds: function (a) {
      var A = [4.4 * c(a), 0], B = [0, 4.4 * s(a)], G = [A[0] / 2, B[1] / 2];
      return { bar: [A, B], nen: [[[0, -0.1], [4, -0.1]], [[-0.1, -0.1], [-0.1, 4.6]], [[-0.1, 0.3], [A[0] - 0.2, 0.3], A]], f: [
        { t: 'Trọng lượng thanh tại G', dung: 1, at: G, v: [0, -1], m: 'W' }, { t: 'Sàn đẩy đầu A lên', dung: 1, at: A, v: [0, 1.2], m: 'N_A', into: 1 }, { t: 'Tường đẩy đầu B ngang', dung: 1, at: B, v: [1.2, 0], m: 'N_B', into: 1 }, { t: 'Dây kéo đầu A về phía tường', dung: 1, at: A, v: [-1.1, 0], m: 'T' },
        { t: 'Ma sát của sàn tại A', at: A, v: [1.1, 0], m: '?', vi: 'sàn nhẵn không có ma sát' }, { t: 'Đầu B ép vào tường', at: B, v: [-1.1, 0], m: '?', vi: 'lực này tác dụng lên tường' }] }; } },
    dam: { ten: 'Dầm: tải xiên và ngẫu lực', a: 50, amin: 20, amax: 80, ds: function (a) {
      return { bar: [[0, 1], [6, 1]], nen: [], cap: [4, 1], f: [
        { t: 'Lực xiên đã cho', dung: 1, at: [2, 1.1], v: [-1.6 * c(a), -1.6 * s(a)], m: 'F', into: 1 }, { t: 'A_x tại gối cố định A', dung: 1, at: [0, 1], v: [1.1, 0], m: 'A_x', into: 1 }, { t: 'A_y tại gối cố định A', dung: 1, at: [0, 0.9], v: [0, 1.2], m: 'A_y', into: 1 }, { t: 'B_y tại gối di động B', dung: 1, at: [6, 0.9], v: [0, 1.2], m: 'B_y', into: 1 },
        { t: 'B_x tại gối di động B', at: [6, 1], v: [1.1, 0], m: '?', vi: 'gối di động lăn ngang được' }, { t: 'Mômen phản lực tại A', at: [0, 1], v: [0, 0], mo: 1, m: '?', vi: 'gối cố định cho dầm quay' }] }; } },
    thang: { ten: 'Thang tựa tường nhẵn, sàn nhám', a: 65, amin: 45, amax: 80, ds: function (a) {
      var A = [4.4 * c(a), 0], B = [0, 4.4 * s(a)], G = [A[0] / 2, B[1] / 2];
      return { bar: [A, B], nen: [[[0, -0.1], [4, -0.1]], [[-0.1, -0.1], [-0.1, 4.6]]], f: [
        { t: 'Trọng lượng thang tại G', dung: 1, at: G, v: [0, -1.3], m: 'W' }, { t: 'Tường đẩy B ngang', dung: 1, at: B, v: [1.2, 0], m: 'N_B', into: 1 }, { t: 'Sàn đỡ A lên', dung: 1, at: A, v: [0, 1.2], m: 'A_y', into: 1 }, { t: 'Ma sát sàn hướng về tường', dung: 1, at: A, v: [-1.1, 0], m: 'A_x', into: 1 },
        { t: 'Ma sát của tường tại B', at: B, v: [0, 1.1], m: '?', vi: 'tường nhẵn không có ma sát' }, { t: 'Thang đè xuống sàn', at: A, v: [0, -1], m: '?', vi: 'lực này tác dụng lên sàn' }] }; } },
    can: { ten: 'Tay cần cẩu: chốt A và dây EC', a: 35, amin: 20, amax: 60, ds: function (a) {
      var A = [0, 1], B = [6, 1], E = [4.5, 1], C = [0, 1 + 4.5 * Math.tan(a * Math.PI / 180)], u = CO.unit(CO.sub(C, E));
      return { bar: [A, B], nen: [[E, C]], f: [
        { t: 'Trọng lượng tay cần', dung: 1, at: [3, 1], v: [0, -1.1], m: 'W_c' }, { t: 'Lực kiện hàng kéo đầu B', dung: 1, at: B, v: [0, -1.6], m: 'W_h' }, { t: 'Lực căng dây tại E, hướng về C', dung: 1, at: E, v: CO.mul(1.6, u), m: 'T' }, { t: 'A_x và A_y tại chốt A', dung: 1, at: A, v: [1.1, 0], v2: [0, 1.1], m: 'A_x', m2: 'A_y', into: 1 },
        { t: 'Dây đẩy tại E, hướng ra xa C', at: E, v: CO.mul(-1, u), m: '?', vi: 'dây chỉ kéo được' }, { t: 'Mômen phản lực tại A', at: A, v: [0, 0], mo: 1, m: '?', vi: 'chốt không cản quay' }] }; } }
  };
  var THU_TU = [4, 0, 2, 5, 1, 3];
  GeoWidget.register('ch06_luyen', function (ui, el) {
    var st = { k: 'goc', a: 55, on: [false, false, false, false, false, false] }, B, P, boxes = [];
    var sel = ui.select({ label: 'Tình huống', value: st.k, options: Object.keys(TH).map(function (k) { return [k, TH[k].ten]; }), onChange: function (k) { st.k = k; st.a = TH[k].a; aI.value = st.a; xoa(); } });
    var g = ui.group('Số liệu');
    var aI = ui.number({ label: 'Góc nghiêng (độ)', value: st.a, min: 20, max: 80, step: 1, onChange: function (x) { st.a = Math.max(TH[st.k].amin, Math.min(TH[st.k].amax, x)); aI.value = st.a; lai(); } }, g);
    var g2 = ui.group('Lực nào tác dụng lên vật?');
    THU_TU.forEach(function (i) { boxes[i] = ui.checkbox(' ', false, function (b) { st.on[i] = b; lai(); }, g2); });
    var row = ui.row();
    ui.button(row, 'Xem đáp án', function () { st.on = TH[st.k].ds(st.a).f.map(function (f) { return !!f.dung; }); dat(); lai(); }, 'btn');
    ui.button(row, '↺ Xóa chọn', function () { xoa(); }, 'btn secondary');
    var out = ui.readout([['d', 'Lực đúng đã chọn'], ['s', 'Lực thừa'], ['p', 'Điểm']]);
    B = GeoWidget.board2d(ui, { bbox: [-3, 6, 8.5, -2.6], grid: false, axis: false, aria: 'Sơ đồ vật thể tự do đang lắp' }); P = CO.panel(ui);
    function dat() { boxes.forEach(function (b, i) { b.checked = st.on[i]; }); }
    function xoa() { st.on = [false, false, false, false, false, false]; dat(); lai(); }
    function draw(board, C) {
      var q = TH[st.k].ds(st.a), anyOn = st.on.some(Boolean);
      CO.draw(board, CO.shape.bar(q.bar[0], q.bar[1], 0.2), { color: C.text, fill: C.muted, opacity: 0.3 });
      CO.text(board, CO.add(q.bar[0], st.k === 'goc' || st.k === 'thang' ? [0.4, 0.35] : [-0.25, 0.45]), 'A', C.text); CO.text(board, CO.add(q.bar[1], st.k === 'goc' || st.k === 'thang' ? [0.3, 0.35] : [0.3, 0.35]), 'B', C.text);
      if (!anyOn) {
        if (q.nen.length) CO.draw(board, q.nen, { color: C.muted, width: 2 });
        if (st.k === 'dam') { CO.draw(board, CO.shape.pin([0, 0.9], 0.8), { color: C.muted }); CO.draw(board, CO.shape.roller([6, 0.9], 0.8), { color: C.muted }); CO.draw(board, CO.shape.moment(q.cap, 0.6, -1), { color: C.purple, width: 3 }); CO.force(board, [2, 1.1], q.f[0].v, C.blue, { into: true, label: 'F' }); }
        if (st.k === 'can') CO.draw(board, CO.shape.pin([-0.1, 1], 0.7, -90), { color: C.muted });
        return;
      }
      if (q.cap) { CO.draw(board, CO.shape.moment(q.cap, 0.6, -1), { color: C.purple, width: 3 }); CO.text(board, [4, 2], 'M', C.purple); }
      q.f.forEach(function (f, i) {
        if (!st.on[i]) return;
        var col = f.dung ? (/^(W|F)/.test(f.m) ? C.blue : C.orange) : C.red;
        if (f.mo) { CO.draw(board, CO.shape.moment(f.at, 0.75, 1), { color: C.red, width: 3, dash: 2 }); CO.text(board, CO.add(f.at, [-0.9, 0.8]), '?', C.red); return; }
        [[f.v, f.m], [f.v2, f.m2]].forEach(function (p) {
          if (!p[0]) return;
          CO.force(board, f.at, p[0], col, { into: !!f.into, dash: f.dung ? 0 : 2 });
          var u = CO.unit(p[0]);
          CO.text(board, f.into ? CO.add(f.at, CO.add(CO.mul(-1, p[0]), CO.mul(-0.4, u))) : CO.add(f.at, CO.add(p[0], CO.mul(0.4, u))), p[1], col);
        });
      });
    }
    function lai() {
      var L = TH[st.k].ds(st.a).f, dung = L.filter(function (f) { return f.dung; }).length, co = 0, sai = [];
      L.forEach(function (f, i) {
        var sp = boxes[i].parentNode, t = sp.lastChild; if (t === boxes[i]) t = sp.appendChild(document.createTextNode(''));
        t.textContent = ' ' + f.t;
        if (st.on[i]) { if (f.dung) co++; else sai.push(f); }
      });
      var p = Math.max(0, co - sai.length);
      out('d', co + '/' + dung); out('s', String(sai.length)); out('p', p + '/' + dung);
      P(sai.length ? sai.map(function (f) { return '<p>✘ <b>' + f.t + '</b>: ' + f.vi + '.</p>'; }).join('') : co === dung ? '<p>✔ Sơ đồ đầy đủ và không thừa lực nào.</p>' : '<p>Chọn các lực <b>tác dụng lên vật</b>. Chưa chọn gì thì hình là mô hình còn liên kết.</p>');
      if (B) B.build(draw);
    }
    lai();
    el.__debug = function () { return st; };
  });
})();
