(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  GeoWidget.register('ch15_thang_log', function (ui, el) {
    var D = { m1: 5, m2: 7, d: 1 }, st = { m1: 5, m2: 7, d: 1 };
    var g = ui.group('Thang Richter: cấp động đất M = log₁₀ A (A: biên độ)');
    var n1 = ui.number({ label: 'Cấp M₁', value: st.m1, min: 0, max: 10, step: 0.1, onChange: function (v) { st.m1 = v; refresh(); } }, g);
    var n2 = ui.number({ label: 'Cấp M₂', value: st.m2, min: 0, max: 10, step: 0.1, onChange: function (v) { st.m2 = v; refresh(); } }, g);
    var sd = ui.slider({ label: 'Chữ số đầu d (định luật Benford)', min: 1, max: 9, step: 1, value: st.d, decimals: 0, onInput: function (v) { st.d = Math.round(v); refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.m1 = D.m1; st.m2 = D.m2; st.d = D.d; n1.value = D.m1; n2.value = D.m2; sd.set(D.d); refresh(); }, 'btn secondary');
    var out = ui.readout([['amp', 'Biên độ M₂ so với M₁'], ['en', 'Năng lượng M₂ so với M₁ (≈ 10^(1,5·ΔM))'], ['ben', 'P(chữ số đầu = d) = log₁₀(1 + 1/d)'], ['sum', 'Tổng xác suất d = 1…9']]);
    var box = document.createElement('div'); box.style.cssText = 'padding:12px;overflow-x:auto';
    ui.stage.appendChild(box);
    function sci(x) { return x >= 1e6 ? x.toExponential(2).replace('.', ',').replace('e+', ' × 10^') : f(x, 2); }
    function refresh() {
      var dm = st.m2 - st.m1, tot = 0, i, h = '';
      out('amp', 'gấp ' + sci(Math.pow(10, dm)) + ' lần'); out('en', 'gấp ' + sci(Math.pow(10, 1.5 * dm)) + ' lần');
      for (i = 1; i <= 9; i++) tot += Math.log10(1 + 1 / i);
      out('ben', f(100 * Math.log10(1 + 1 / st.d), 1) + '%'); out('sum', f(tot, 3));
      h += '<div style="margin-bottom:6px"><b>Thang lô-ga-rit:</b> khoảng cách bằng nhau ứng với tỉ số bằng nhau</div><div style="position:relative;height:56px;border-bottom:3px solid var(--muted);margin:10px 8px 28px">';
      for (i = 0; i <= 10; i++) h += '<div style="position:absolute;left:' + (i * 10) + '%;bottom:-3px;height:16px;border-left:2px solid var(--muted)"></div><div style="position:absolute;left:' + (i * 10) + '%;bottom:-26px;transform:translateX(-50%);font-size:12px;color:var(--muted)">' + (i % 2 === 0 ? '10^' + i : '') + '</div>';
      [[st.m1, 'var(--blue,#1f6feb)', 'M₁'], [st.m2, 'var(--orange,#e8590c)', 'M₂']].forEach(function (q) { h += '<div style="position:absolute;left:' + (q[0] * 10) + '%;bottom:0;width:12px;height:12px;margin-left:-6px;border-radius:50%;background:' + q[1] + '"></div><div style="position:absolute;left:' + (q[0] * 10) + '%;bottom:18px;transform:translateX(-50%);font-size:13px">' + q[2] + '</div>'; });
      h += '</div><div style="margin-bottom:6px"><b>Định luật Benford:</b> tỉ lệ chữ số đầu tiên của số liệu thực tế</div>';
      for (i = 1; i <= 9; i++) { var pc = 100 * Math.log10(1 + 1 / i); h += '<div style="display:flex;align-items:center;gap:8px;margin:2px 0;font-size:13px"><span style="width:14px;font-weight:' + (i === st.d ? 700 : 400) + '">' + i + '</span><div style="height:12px;border-radius:3px;width:' + (pc * 2.4) + 'px;background:' + (i === st.d ? 'var(--orange,#e8590c)' : 'var(--blue,#1f6feb)') + '"></div><span>' + f(pc, 1) + '%</span></div>'; }
      box.innerHTML = h;
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
