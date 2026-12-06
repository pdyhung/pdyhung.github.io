/* ch08_central_local.js — Bài 6: mô phỏng Central/Local: borrow, Synchronize with Central, Reload Latest, Editing Request. */
(function () {
  'use strict';
  function f(x, d) { return (+x).toFixed(d).replace('.', ','); }
  function el2(tag, css, html) { var e = document.createElement(tag); if (css) e.style.cssText = css; if (html != null) e.innerHTML = html; return e; }
  var TH = 'border:1px solid var(--border);padding:3px 6px;background:var(--surface);color:var(--text);text-align:center;font-weight:600;';
  var TD = 'border:1px solid var(--border);padding:3px 6px;color:var(--text);text-align:right;font-variant-numeric:tabular-nums;';
  var TL = 'border:1px solid var(--border);padding:3px 6px;color:var(--text);text-align:left;';

  var WS = ['Cột', 'Dầm', 'Sàn', 'Móng'];
  var EL = [[1, 0], [2, 0], [3, 1], [4, 1], [5, 2], [6, 2], [7, 3], [8, 3]];   /* [id, chỉ số workset] */
  var OWN = { own: [1, 2, 3, 1], auto: [0, 0, 0, 0] };                         /* chủ workset ở chế độ "sở hữu" (người 1–3) */
  GeoWidget.register('ch08_central_local', function (ui, el) {
    var st;
    function reset() {
      st = st || { mode: el.getAttribute('data-mode') || 'auto', user: 1, elem: 1, msg: 'Chọn người dùng, số hiệu phần tử rồi bấm "Sửa phần tử".', log: [] };
      st.rev = 0; st.last = EL.map(function () { return 0; }); st.borrow = EL.map(function () { return 0; });
      st.loc = [null, { rev: 0, pend: {} }, { rev: 0, pend: {} }, { rev: 0, pend: {} }]; st.log = [];
    }
    reset();
    var sm = ui.select({ label: 'Quyền sở hữu workset', value: st.mode, options: [['auto', 'Mượn phần tử tự động (workset không gán chủ)'], ['own', 'Mỗi người sở hữu một số workset (Editable = Yes)']], onChange: function (v) { st.mode = v; reset(); draw(); } });
    var g = ui.group('Thao tác (nhập số)');
    var iu = ui.number({ label: 'Người dùng (1–3)', value: 1, min: 1, max: 3, step: 1, onChange: function (v) { st.user = Math.max(1, Math.min(3, Math.round(v))); draw(); } }, g);
    var ie = ui.number({ label: 'Phần tử số (1–8)', value: 1, min: 1, max: 8, step: 1, onChange: function (v) { st.elem = Math.max(1, Math.min(8, Math.round(v))); draw(); } }, g);
    var bar = el2('div', 'display:flex;flex-wrap:wrap;gap:6px;margin-top:6px'); g.appendChild(bar);
    ui.button(bar, 'Sửa phần tử', edit, 'btn');
    ui.button(bar, 'Reload Latest', reload, 'btn secondary');
    ui.button(bar, 'Synchronize with Central', sync, 'btn secondary');
    ui.button(bar, 'Đặt lại', function () { reset(); st.msg = 'Đã đặt lại: Central ở rev 0.'; draw(); }, 'btn secondary');
    var out = ui.readout([['rev', 'Central: số lần đồng bộ (rev)'], ['l1', 'Local 1: rev / chờ đẩy / đang mượn'], ['l2', 'Local 2: rev / chờ đẩy / đang mượn'], ['l3', 'Local 3: rev / chờ đẩy / đang mượn'], ['msg', 'Thao tác gần nhất']]);
    var box = el2('div', 'padding:10px;color:var(--text);font-size:12.5px;min-height:260px;overflow:auto');
    ui.stage.appendChild(box);
    function owner(e) { return st.mode === 'own' ? OWN.own[EL[e][1]] : 0; }
    function edit() {
      var u = st.user, e = st.elem - 1, L = st.loc[u];
      if (owner(e) && owner(e) !== u) st.msg = 'Người ' + u + ' không sửa được: workset ' + WS[EL[e][1]] + ' do người ' + owner(e) + ' sở hữu. Gửi Editing Request, chủ workset phải chấp nhận.';
      else if (st.borrow[e] && st.borrow[e] !== u) st.msg = 'Người ' + u + ' không sửa được: phần tử ' + (e + 1) + ' đang do người ' + st.borrow[e] + ' mượn. Gửi Editing Request hoặc chờ họ đồng bộ.';
      else if (st.last[e] > L.rev) st.msg = 'Người ' + u + ' bị chặn: phần tử ' + (e + 1) + ' đã được người khác đồng bộ sau lần cập nhật gần nhất. Cần Reload Latest.';
      else { if (!owner(e)) st.borrow[e] = u; L.pend[e] = 1; st.msg = 'Người ' + u + ' sửa phần tử ' + (e + 1) + (owner(e) ? ' (workset của mình).' : ': mượn thành công (borrow).'); }
      draw();
    }
    function reload() { var u = st.user; st.loc[u].rev = st.rev; st.msg = 'Người ' + u + ' Reload Latest: local cập nhật tới rev ' + st.rev + ', vẫn giữ phần đang sửa và đang mượn.'; draw(); }
    function sync() {
      var u = st.user, L = st.loc[u], n = Object.keys(L.pend).length;
      if (n) { st.rev++; Object.keys(L.pend).forEach(function (e) { st.last[e] = st.rev; }); }
      for (var e = 0; e < EL.length; e++) if (st.borrow[e] === u) st.borrow[e] = 0;
      L.pend = {}; L.rev = st.rev;
      st.msg = 'Người ' + u + ' đồng bộ: ' + (n ? 'đẩy ' + n + ' phần tử lên Central (rev ' + st.rev + ')' : 'không có thay đổi để đẩy') + ', nhận bản mới nhất và trả lại mọi phần tử đã mượn.'; draw();
    }
    function draw() {
      var h = '<table style="border-collapse:collapse;width:100%;min-width:300px"><tr>' + ['Phần tử', 'Workset', 'Chủ workset', 'Đang mượn', 'Rev trên Central'].map(function (t) { return '<th style="' + TH + '">' + t + '</th>'; }).join('') + '</tr>';
      EL.forEach(function (r, e) {
        h += '<tr' + (e === st.elem - 1 ? ' style="outline:2px solid var(--accent,#3b82f6)"' : '') + '><td style="' + TL + '">' + r[0] + '</td><td style="' + TL + '">' + WS[r[1]] + '</td><td style="' + TD + '">' + (owner(e) ? 'Người ' + owner(e) : '—') + '</td><td style="' + TD + '">' + (st.borrow[e] ? 'Người ' + st.borrow[e] : '—') + '</td><td style="' + TD + '">' + st.last[e] + '</td></tr>';
      });
      box.innerHTML = h + '</table><p style="margin:8px 0 0;color:var(--muted)">Người dùng đang chọn: ' + st.user + '. ' + '</p><p style="margin:6px 0 0;font-weight:600">' + st.msg + '</p>';
      out('rev', String(st.rev));
      for (var u = 1; u <= 3; u++) { var L = st.loc[u], nb = 0; for (var e = 0; e < EL.length; e++) if (st.borrow[e] === u) nb++; out('l' + u, L.rev + ' / ' + Object.keys(L.pend).length + ' / ' + nb); }
      out('msg', st.msg.indexOf('không sửa được') >= 0 || st.msg.indexOf('bị chặn') >= 0 ? 'Bị chặn' : 'Thành công');
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
