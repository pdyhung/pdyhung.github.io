/* ch05_khoi.js — Bài 2: năm công cụ tạo khối của Family Editor (Extrusion, Blend, Revolve, Sweep, Swept Blend) và Void.
   data-tool="ext|blend|rev|sweep|sb" chọn công cụ ban đầu. Cần: widgets: ['rvt3d', 'ch05_lib', 'ch05_khoi']. */
(function () {
  'use strict';
  var f = function (x, d) { return RVT.f(x, d); };
  var INFO = {
    ext: ['Extrusion', 'Create ▸ Forms ▸ Extrusion', 'Profile kín được kéo thẳng góc với mặt phẳng phác thảo', 'V = a1·b1·D', 'a1, b1, D'],
    blend: ['Blend', 'Create ▸ Forms ▸ Blend', 'Hai profile (đáy và đỉnh) nối với nhau, cách nhau chiều cao D', 'V = D/6·(A1 + 4·Am + A2)', 'a1, b1, a2, b2, D'],
    rev: ['Revolve', 'Create ▸ Forms ▸ Revolve', 'Profile quay quanh trục (Axis Line) một góc', 'V = θ·(R + a1/2)·a1·b1', 'a1, b1, R, θ'],
    sweep: ['Sweep', 'Create ▸ Forms ▸ Sweep', 'Một profile chạy dọc đường dẫn (Path); ở đây là cung tròn', 'V = θ·R·a1·b1', 'a1, b1, R, θ'],
    sb: ['Swept Blend', 'Create ▸ Forms ▸ Swept Blend', 'Hai profile ở hai đầu đường dẫn, tiết diện đổi dần dọc path', 'V = θ·R·(A1 + 4·Am + A2)/6', 'a1, b1, a2, b2, R, θ']
  };
  GeoWidget.register('ch05_khoi', function (ui, el) {
    var st = { tool: el.getAttribute('data-tool') || 'ext', a1: 300, b1: 200, a2: 150, b2: 100, D: 1000, R: 600, th: 90, vd: false, vw: 100, vl: 100 };
    if (!INFO[st.tool]) st.tool = 'ext';
    RVT.selectIn(ui, { label: 'Công cụ tạo khối', value: st.tool, options: Object.keys(INFO).map(function (k) { return [k, INFO[k][0]]; }),
      onChange: function (v) { st.tool = v; build(true); } });
    var g1 = ui.group('Profile 1 (đáy / profile đầu), mm');
    ui.number({ label: 'a1 — rộng (mm)', value: st.a1, min: 50, max: 1500, step: 10, onChange: function (v) { st.a1 = v; build(false); } }, g1);
    ui.number({ label: 'b1 — dài/cao (mm)', value: st.b1, min: 50, max: 1500, step: 10, onChange: function (v) { st.b1 = v; build(false); } }, g1);
    var g2 = ui.group('Profile 2 (đỉnh / profile cuối), mm — Blend, Swept Blend');
    ui.number({ label: 'a2 — rộng (mm)', value: st.a2, min: 20, max: 1500, step: 10, onChange: function (v) { st.a2 = v; build(false); } }, g2);
    ui.number({ label: 'b2 — dài/cao (mm)', value: st.b2, min: 20, max: 1500, step: 10, onChange: function (v) { st.b2 = v; build(false); } }, g2);
    var g3 = ui.group('Chiều sâu, bán kính, góc');
    ui.number({ label: 'D — chiều sâu / cao (mm)', value: st.D, min: 100, max: 3000, step: 50, onChange: function (v) { st.D = v; build(false); } }, g3);
    ui.number({ label: 'R — bán kính (mm)', value: st.R, min: 100, max: 2000, step: 50, onChange: function (v) { st.R = v; build(false); } }, g3);
    ui.number({ label: 'θ — góc quay (độ)', value: st.th, min: 10, max: 360, step: 5, onChange: function (v) { st.th = v; build(false); } }, g3);
    var g4 = ui.group('Void Extrusion (chỉ áp dụng cho Extrusion)');
    ui.checkbox('Khoét lỗ vuông xuyên suốt', false, function (v) { st.vd = v; build(false); }, g4);
    ui.number({ label: 'Cạnh lỗ theo a1 (mm)', value: st.vw, min: 10, max: 1500, step: 10, onChange: function (v) { st.vw = v; build(false); } }, g4);
    ui.number({ label: 'Cạnh lỗ theo b1 (mm)', value: st.vl, min: 10, max: 1500, step: 10, onChange: function (v) { st.vl = v; build(false); } }, g4);
    var out = ui.readout([['t', 'Công cụ'], ['m', 'Menu'], ['u', 'Tham số được dùng'], ['fm', 'Công thức thể tích'], ['A', 'Diện tích profile 1 (A1)'], ['A2', 'Diện tích profile 2 (A2)'], ['v', 'Thể tích']]);
    var S = GeoWidget.scene3d(ui, { cam: [4.2, 3.2, 5], aria: 'Khối được tạo bởi công cụ của Family Editor' }), world = null;
    function V(s) {
      var A1 = s.a1 * s.b1, th = s.th * Math.PI / 180;
      switch (s.tool) {
        case 'ext': var vw = Math.min(s.vw, s.a1), vl = Math.min(s.vl, s.b1); return (A1 - (s.vd ? vw * vl : 0)) * s.D / 1e9;
        case 'blend': return CH05.prismatoid(s.a1, s.b1, s.a2, s.b2, s.D);
        case 'rev': return th * (s.R + s.a1 / 2) * A1 / 1e9;
        case 'sweep': return th * s.R * A1 / 1e9;
        default: return th * s.R * (A1 + 4 * ((s.a1 + s.a2) / 2) * ((s.b1 + s.b2) / 2) + s.a2 * s.b2) / 6 / 1e9;
      }
    }
    function secs() {
      var m = 1e-3, t = st.tool, i, n, r = [];
      if (t === 'ext') return [CH05.rect(0, 0, st.a1 * m, st.b1 * m, 0), CH05.rect(0, 0, st.a1 * m, st.b1 * m, st.D * m)];
      if (t === 'blend') return [CH05.rect(0, 0, st.a1 * m, st.b1 * m, 0), CH05.rect(0, 0, st.a2 * m, st.b2 * m, st.D * m)];
      n = Math.max(2, Math.ceil(st.th / 6));
      for (i = 0; i <= n; i++) {
        var u = i / n, ph = st.th * u * Math.PI / 180, c = Math.cos(ph), s = Math.sin(ph), R = st.R * m, pr;
        if (t === 'rev') pr = [[R, 0], [R + st.a1 * m, 0], [R + st.a1 * m, st.b1 * m], [R, st.b1 * m]];
        else {
          var w = (t === 'sweep' ? st.a1 : st.a1 + (st.a2 - st.a1) * u) * m, h = (t === 'sweep' ? st.b1 : st.b1 + (st.b2 - st.b1) * u) * m;
          pr = [[R - w / 2, -h / 2], [R + w / 2, -h / 2], [R + w / 2, h / 2], [R - w / 2, h / 2]];
        }
        r.push(pr.map(function (q) { return [q[0] * c, q[0] * s, q[1]]; }));
      }
      return r;
    }
    function build(reset) {
      var inf = INFO[st.tool], A1 = st.a1 * st.b1, two = st.tool === 'blend' || st.tool === 'sb', A2 = two ? st.a2 * st.b2 : A1;
      out('t', inf[0]); out('m', inf[1] + ' — ' + inf[2]); out('u', inf[4]); out('fm', inf[3]);
      out('A', f(A1 / 1e6, 4) + ' m²'); out('A2', two ? f(A2 / 1e6, 4) + ' m²' : '(dùng chung profile 1)');
      var v = V(st);
      out('v', f(v, 4) + ' m³' + (st.tool === 'ext' && st.vd ? ' (đã trừ lỗ ' + f(Math.min(st.vw, st.a1) * Math.min(st.vl, st.b1) * st.D / 1e9, 4) + ' m³)' : '') +
        (st.tool !== 'ext' && st.vd ? ' — Void chỉ minh họa với Extrusion' : ''));
      if (!S) return;
      S.dispose(world); world = new THREE.Group(); S.scene.add(world);
      var ss = secs(), info = CH05.center(world, ss), sp = info.span;
      var sc = 2.4 / sp; world.scale.setScalar(sc); world.position.multiplyScalar(sc);   // đưa khối về cỡ ~2,4 để camera mặc định nhìn đủ lớn
      S.setView(2.4, -1.2, { reset: reset, targetY: 0, noGrid: true });
      CH05.loft(S, world, ss, RVT.COL.column, st.tool === 'ext' && st.vd ? 0.55 : 0.92);
      if (st.tool === 'ext' && st.vd) {
        var vw = Math.min(st.vw, st.a1) / 1000, vl = Math.min(st.vl, st.b1) / 1000, D = st.D / 1000;
        RVT.box(S, world, [-vw / 2, -vl / 2, -0.02], [vw / 2, vl / 2, D + 0.02], 0xe03131, 0.8);
        world.add(S.label('Void ' + st.vw + '×' + st.vl, RVT.P(0, 0, D + 0.12 * sp), 0.09 * sp));
      }
      world.add(S.label(inf[0], RVT.P(info.c[0], info.mn[1] - 0.12 * sp, info.mn[2] - 0.08 * sp), 0.1 * sp));
      if (st.tool === 'ext' || st.tool === 'blend') world.add(S.label('D = ' + st.D, RVT.P(info.mx[0] + 0.1 * sp, info.mn[1], st.D / 2000), 0.08 * sp));
      else world.add(S.label('R = ' + st.R + ', θ = ' + st.th + '°', RVT.P(info.c[0], info.mx[1] + 0.12 * sp, info.mx[2] + 0.05 * sp), 0.08 * sp));
    }
    build(true);
    el.__debug = function () { return st; };
  });
})();
