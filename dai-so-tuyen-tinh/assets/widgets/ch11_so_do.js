/* ch11_so_do.js — Sơ đồ giao hoán có số: đi thẳng [x]_B → D → [T(x)]_B, hoặc đi vòng C → A → C⁻¹. */
(function () {
  'use strict';
  var css = '.ch11sd{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:6px 8px;align-items:center;justify-items:center;padding:16px 10px;box-sizing:border-box;width:100%}' +
    '.ch11sd .box{border:2px solid var(--border);border-radius:10px;padding:6px 10px;text-align:center;font-size:14px;max-width:100%;box-sizing:border-box;overflow-x:auto}' +
    '.ch11sd .arw{text-align:center;font-size:14px;color:var(--muted)}.ch11sd .box.on{border-color:#2e9e5b;background:rgba(46,158,91,.12)}' +
    '.ch11sd .arw.on{color:#2e9e5b;font-weight:700}.ch11sd .hide{visibility:hidden}';

  GeoWidget.register('ch11_so_do', function (ui, el) {
    if (!document.getElementById('ch11sd-css')) { var s = document.createElement('style'); s.id = 'ch11sd-css'; s.textContent = css; document.head.appendChild(s); }
    var A0 = [[2, 1], [1, 2]], C0 = [[1, 1], [1, -1]], c0 = [[2], [1]];
    var st = { A: A0, C: C0, c: [2, 1], step: 4, path: 'vong' };
    var ma = LA.matrixInput(ui, { label: 'Ma trận chuẩn $A$', value: A0, onChange: function (M) { st.A = LA.num(M); render(); } });
    var mC = LA.matrixInput(ui, { label: 'Ma trận đổi cơ sở $C$', value: C0, onChange: function (M) { st.C = LA.num(M); render(); } });
    var mc = LA.matrixInput(ui, { label: 'Đầu vào $[\\vec x]_{\\mathcal B}$', value: c0, onChange: function (M) { st.c = [LA.num(M[0][0]), LA.num(M[1][0])]; render(); } });
    var row = ui.row('Đường đi');
    ui.button(row, 'Vòng: C, A, C⁻¹', function () { st.path = 'vong'; st.step = 1; render(); }, 'chip');
    ui.button(row, 'Thẳng: D', function () { st.path = 'thang'; st.step = 4; render(); }, 'chip');
    ui.button(ui.row(), 'Bước tiếp ▶', function () { if (st.path !== 'vong') { st.path = 'vong'; st.step = 0; } st.step = st.step >= 4 ? 1 : st.step + 1; render(); }, 'btn');
    ui.button(ui.row(), '↺ Đặt lại', function () { st.A = A0; st.C = C0; st.c = [2, 1]; st.step = 4; st.path = 'vong'; ma.set(A0); mC.set(C0); mc.set(c0); render(); }, 'btn secondary');
    var out = ui.readout([['D', 'D = C⁻¹AC'], ['v', 'Đi vòng cho [T(x)]_B'], ['d', 'Đi thẳng D[x]_B']]);
    ui.stage.style.height = 'auto'; ui.stage.style.overflowX = 'auto';
    var box = document.createElement('div'); box.className = 'ch11sd'; ui.stage.appendChild(box);
    var P = LA.panel(ui);
    function txt(v) { return '(' + LA.num(v).map(function (x) { return GeoWidget.fmt(x, 2); }).join('; ') + ')'; }

    function render() {
      var Ci = LA.inv(st.C);
      if (!Ci) {
        box.innerHTML = '<div class="box" style="grid-column:1/-1">C không khả nghịch (det C = 0): hai cột của C không lập thành cơ sở, nên không có sơ đồ.</div>';
        out('D', 'không xác định'); out('v', '—'); out('d', '—'); P(''); return;
      }
      var D = LA.mm(LA.mm(Ci, st.A), st.C), x = LA.mv(st.C, st.c), Tx = LA.mv(st.A, x), back = LA.mv(Ci, Tx), direct = LA.mv(D, st.c);
      out('D', '[' + LA.num(D).map(function (r) { return r.map(function (v) { return GeoWidget.fmt(v, 2); }).join('  '); }).join(' ; ') + ']');
      out('v', txt(back)); out('d', txt(direct));
      var v = st.path === 'vong', k = st.step;
      function cell(on, label, val, show) { return '<div class="box' + (on ? ' on' : '') + '">' + label + '<br>' + (show ? '$' + val + '$' : '$?$') + '</div>'; }
      function arw(on, t) { return '<div class="arw' + (on ? ' on' : '') + '">' + t + '</div>'; }
      LA.render(box,
        cell(true, 'vectơ $\\vec x$', LA.texV(x), !v || k >= 1) +
        arw(v && k === 2, '$A$<br>$\\longrightarrow$') +
        cell(v && k >= 2, '$T(\\vec x)$', LA.texV(Tx), !v || k >= 2) +
        arw(v && k === 1, '$\\uparrow C$') + '<div></div>' + arw(v && k === 3, '$\\downarrow C^{-1}$') +
        cell(true, '$[\\vec x]_{\\mathcal B}$', LA.texV(st.c), true) +
        arw(!v, '$D$<br>$\\longrightarrow$') +
        cell(!v || k >= 3, '$[T(\\vec x)]_{\\mathcal B}$', LA.texV(direct), !v || k >= 3));
      P('$$D = C^{-1}AC = ' + LA.texM(Ci) + LA.texM(st.A) + LA.texM(st.C) + ' = ' + LA.texM(D) + '$$');
    }
    render();
    el.__debug = function () { return st; };
  });
})();
