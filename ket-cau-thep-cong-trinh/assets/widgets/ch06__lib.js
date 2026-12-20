/* ch06__lib.js — Tiện ích chung cho chương 6 (kết cấu thép ứng suất trước).
   - KCT6.prestress(model, tendons, X, ref): giải hệ có dây căng; lực căng X (kN) đo trong thanh dây "ref" khi CHƯA có tải.
     Bộ giải tuyến tính nên: cho các thanh dây ngắn đi 1 mm (tải "dL"), đo lực trong dây, rồi nhân tỉ lệ để được đúng X.
     Trả { rX: chỉ căng dây, rP: chỉ tải (dây có mặt nhưng chưa căng), rT: căng + tải, d: độ ngắn dây (m) }.
   - KCT6.tableBox(el), KCT6.f(x, d): bảng HTML dưới widget, định dạng số. */
(function () {
  'use strict';
  var K6 = window.KCT6 = {};
  K6.E = 2.1e5;     // MPa, thép kết cấu
  K6.f = function (x, d) { return GeoWidget.fmt(Math.abs(x) < 1e-9 ? 0 : x, d == null ? 1 : d); };
  function withLoads(model, loads) { var m = Object.assign({}, model); m.loads = loads; return m; }
  K6.prestress = function (model, tendons, X, ref, loads) {
    var unit = tendons.map(function (t) { return { t: 'dL', m: t, d: -0.001 }; });
    var rU = GeoWidget.Frame.solve(withLoads(model, unit));
    if (!rU.ok) return { ok: false };
    var oU = rU.mem[ref], FU = oU.N(oU.L / 2), k = Math.abs(FU) > 1e-12 ? X / FU : 0;
    var dl = tendons.map(function (t) { return { t: 'dL', m: t, d: -0.001 * k }; });
    var rX = GeoWidget.Frame.solve(withLoads(model, dl));
    var rP = GeoWidget.Frame.solve(withLoads(model, loads || []));
    var rT = GeoWidget.Frame.solve(withLoads(model, (loads || []).concat(dl)));
    return { ok: rX.ok && rP.ok && rT.ok, rX: rX, rP: rP, rT: rT, d: -0.001 * k };
  };
  /* Lực dọc giữa thanh */
  K6.N = function (r, m) { var o = r.mem[m]; return o.N(o.L / 2); };
  /* Bảng HTML đặt dưới thân widget */
  K6.tableBox = function (el) {
    var d = document.createElement('div');
    d.className = 'ptkc-table';
    d.style.cssText = 'padding:0 .9rem .7rem;overflow-x:auto';
    el.appendChild(d);
    return d;
  };
  /* Ẩn/hiện một điều khiển (slider trả về {input}, select trả về phần tử select) */
  K6.show = function (ctl, on) {
    var e = ctl && (ctl.input || ctl);
    var box = e && e.closest ? e.closest('.ctl') : null;
    if (box) box.style.display = on ? '' : 'none';
  };
})();
