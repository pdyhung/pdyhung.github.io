/* ch05_bo_goc.js — Bo góc bằng 2 Point Arc: khi nào đường xem trước đổi màu xanh lơ, tím. */
(function () {
  'use strict';
  function mk(ui){ var b=document.createElement('div'); b.style.cssText='width:100%'; ui.stage.appendChild(b); ui.stage.style.minHeight='0'; return b; }
  function f(x,d){ return String(+(+x).toFixed(d==null?0:d)).replace('.',','); }
  function T(x,y,s,o){ o=o||{}; return '<text x="'+x+'" y="'+y+'" font-size="'+(o.s||23)+'" text-anchor="'+(o.a||'middle')+'" fill="'+(o.c||'var(--text)')+'">'+s+'</text>'; }
  function P(a){ return a.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}).join(' '); }
  GeoWidget.register('ch05_bo_goc', function (ui, el) {
    var st = { d1: 600, d2: 850, h: 120 };
    var box = mk(ui), W = 640, H = 460, O = [110, 70], sc = 0.27;
    function info() {
      var c = Math.hypot(st.d1, st.d2), half = 2 * Math.atan(2 * st.h / c);
      var p1 = Math.atan2(st.d2, st.d1), p2 = Math.atan2(st.d1, st.d2);
      return { c: c, R: (st.h * st.h + c * c / 4) / (2 * st.h), t1: Math.abs(half - p1) * 180 / Math.PI < 0.8, t2: Math.abs(half - p2) * 180 / Math.PI < 0.8, p1: p1, half: half };
    }
    function draw() {
      var k = info(), col = k.t1 && k.t2 ? '#d6339e' : (k.t1 || k.t2 ? '#0fb5c9' : 'var(--text)');
      var A = [O[0] + st.d1 * sc, O[1]], B = [O[0], O[1] + st.d2 * sc];
      var mx = (st.d1) / 2, my = st.d2 / 2, nx = st.d2 / k.c, ny = st.d1 / k.c; /* pháp tuyến dây cung, hướng về góc là (-nx,-ny) */
      var M = [mx - nx * st.h, my - ny * st.h];
      var cx = mx + nx * (k.R - st.h), cy = my + ny * (k.R - st.h);
      var a0 = Math.atan2(0 - cy, st.d1 - cx), am = Math.atan2(M[1] - cy, M[0] - cx), a1 = Math.atan2(st.d2 - cy, 0 - cx);
      function norm(a) { return (a % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI); }
      var sw = norm(a1 - a0); if (norm(am - a0) > sw) sw -= 2 * Math.PI;
      var arc = []; for (var i = 0; i <= 48; i++) { var a = a0 + sw * i / 48; arc.push([O[0] + (cx + k.R * Math.cos(a)) * sc, O[1] + (cy + k.R * Math.sin(a)) * sc]); }
      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" aria-label="Bo một góc vuông bằng cung tròn" style="display:block">';
      s += '<polygon points="' + P([O, [610, O[1]], [610, 430], [O[0], 430]]) + '" fill="#9db7d0" fill-opacity="0.35" stroke="var(--text)" stroke-width="2"/>';
      s += '<polyline points="' + P(arc) + '" fill="none" stroke="' + col + '" stroke-width="4"/>';
      [[A, '1', k.t1], [B, '2', k.t2]].forEach(function (q) { s += '<circle cx="' + q[0][0] + '" cy="' + q[0][1] + '" r="6" fill="' + (q[2] ? '#2f9e44' : '#e03131') + '"/>'; });
      s += T(A[0], A[1] - 14, 'điểm 1' + (k.t1 ? ': trơn' : ': gãy'), { c: k.t1 ? '#2f9e44' : '#e03131' });
      s += T(B[0] + 12, B[1] + 6, 'điểm 2' + (k.t2 ? ': trơn' : ': gãy'), { a: 'start', c: k.t2 ? '#2f9e44' : '#e03131' });
      s += T(O[0] - 10, O[1] - 12, 'góc', { a: 'end', c: 'var(--muted)' });
      s += T(400, 410, k.t1 && k.t2 ? 'Tím: tiếp tuyến cả hai cạnh, bấm đúp được' : (k.t1 || k.t2 ? 'Xanh lơ: chỉ tiếp tuyến một cạnh' : 'Đen: chưa tiếp tuyến cạnh nào'), { s: 24, c: col });
      box.innerHTML = s + '</svg>';
      out('r', Math.round(k.R) + ' mm'); out('t1', k.t1 ? 'tiếp tuyến' : 'gãy'); out('t2', k.t2 ? 'tiếp tuyến' : 'gãy');
      out('col', k.t1 && k.t2 ? 'tím' : (k.t1 || k.t2 ? 'xanh lơ' : 'đen'));
    }
    var s1 = ui.slider({ label: 'Điểm 1 cách góc (mm)', min: 100, max: 1200, step: 10, value: st.d1, onInput: function (v) { st.d1 = v; draw(); } });
    var s2 = ui.slider({ label: 'Điểm 2 cách góc (mm)', min: 100, max: 1200, step: 10, value: st.d2, onInput: function (v) { st.d2 = v; draw(); } });
    var sh = ui.slider({ label: 'Bulge (mm)', min: 20, max: 700, step: 1, value: st.h, onInput: function (v) { st.h = v; draw(); } });
    var row = ui.row('Bắt tiếp tuyến như SketchUp');
    ui.button(row, 'Theo cạnh 1', function () { var k = info(); sh.set(st.h = Math.round(k.c / 2 * Math.tan(k.p1 / 2))); draw(); }, 'chip');
    ui.button(row, 'Cả hai cạnh', function () { s2.set(st.d2 = st.d1); var k = info(); sh.set(st.h = Math.round(k.c / 2 * Math.tan(Math.PI / 8))); draw(); }, 'chip');
    var out = ui.readout([['col', 'Màu xem trước'], ['r', 'Bán kính cung'], ['t1', 'Tại điểm 1'], ['t2', 'Tại điểm 2']]);
    draw(); el.__debug = function () { return st; };
  });
})();
