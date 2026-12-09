/* Hoạt hình ch08 bài 6: khối tròn xoay — quay hình phẳng quanh trục */
GeoAnim.register('ch08_tron_xoay', {
  bbox: [-8, 4.4, 8, -4.6],
  build: function (S, K) {
    var k = 0.32;   // độ dẹt của hình chiếu (đường tròn nhìn nghiêng thành elip)
    function proj(cx, p, t) { return [cx + p[0] * Math.cos(t), p[1] - k * p[0] * Math.sin(t)]; }
    var semi = []; for (var i = 0; i <= 24; i++) { var u = -Math.PI / 2 + Math.PI * i / 24; semi.push([1.5 * Math.cos(u), 1.5 * Math.sin(u)]); }
    var defs = [
      { cx: -5, col: K.blue, prof: [[0, -1.25], [1.5, -1.25], [1.5, 1.25], [0, 1.25]], tr: [[1.5, -1.25], [1.5, 1.25]],
        rad: function () { return 1.5; }, name: 'hình trụ', V: Math.PI * 1.5 * 1.5 * 2.5, f: 'V = \\pi r^2 h' },
      { cx: 0, col: K.green, prof: [[0, -1.25], [1.5, -1.25], [0, 1.25]], tr: [[1.5, -1.25], [0.75, 0]],
        rad: function (y) { return 1.5 * (1.25 - y) / 2.5; }, name: 'hình nón', V: Math.PI * 1.5 * 1.5 * 2.5 / 3, f: 'V = \\tfrac13 \\pi r^2 h' },
      { cx: 5, col: K.orange, prof: semi, tr: [[1.5, 0], [1.2, 0.9], [1.2, -0.9]],
        rad: function (y) { return Math.sqrt(Math.max(0, 2.25 - y * y)); }, name: 'hình cầu', V: 4 / 3 * Math.PI * Math.pow(1.5, 3), f: 'V = \\tfrac43 \\pi R^3' }
    ];
    var hSec = S.value(-1.1);
    var G = defs.map(function (d) {
      var phi = S.value(0), g = { d: d, phi: phi };
      g.axis = S.segment([d.cx, -2.1], [d.cx, 2.4], { color: K.grey, width: 1.6, dash: 6 });
      g.ghost = S.polygon(d.prof.map(function (p) { return [d.cx + p[0], p[1]]; }), { color: d.col, width: 1.2, dash: 4 });
      g.sil = S.polygon(d.prof.concat(d.prof.slice().reverse().map(function (p) { return [-p[0], p[1]]; })).map(function (p) { return [d.cx + p[0], p[1]]; }),
        { color: d.col, width: 2, fill: d.col, fillOpacity: 0.18 });
      g.prof = S.polygon(function () { return d.prof.map(function (p) { return proj(d.cx, p, phi.s.v * Math.PI / 180); }); }, { color: d.col, fill: d.col, fillOpacity: 0.55, width: 2.5 });
      g.traces = d.tr.map(function (p) {
        return S.path(function () {
          var out = [], T = phi.s.v * Math.PI / 180, n = Math.max(2, Math.ceil(T / 0.08));
          for (var j = 0; j <= n; j++) out.push(proj(d.cx, p, T * j / n));
          return out;
        }, { color: K.yellow, width: 2, show: true, visible: function () { return phi.s.v > 0.5; } });
      });
      g.sec = S.polygon(function () {
        var y = hSec.s.v, r = d.rad(y), out = [];
        for (var j = 0; j < 48; j++) { var t = 2 * Math.PI * j / 48; out.push([d.cx + r * Math.cos(t), y + k * r * Math.sin(t)]); }
        return out;
      }, { color: K.yellow, fill: K.yellow, fillOpacity: 0.45, width: 2 });
      g.lab = S.text([d.cx, -2.75], d.name, { color: d.col, size: 0.95 });
      g.fv = S.tex([d.cx, -3.7], d.f + ' \\approx ' + S.fmt(d.V, 2), { color: d.col, size: 0.85 });
      return g;
    });
    var rect = G[0], cone = G[1], sph = G[2];
    function spin(g) { return S.set(g.phi, { v: 360 }, { dur: 4, ease: 'inOut' }); }
    function after(g) { return [S.fadeOut(g.traces, { dur: 0.6, delay: 4.1 }), S.create(g.sil, { delay: 4.1, dur: 1 }), S.fadeOut(g.prof, { delay: 4.4, dur: 0.6 }), S.write(g.lab, { delay: 4.6 })]; }

    S.step('Quay một hình phẳng <b>một vòng</b> quanh một đường thẳng (trục) nằm trong mặt phẳng của nó, ta được một <b>khối tròn xoay</b>.',
      [S.create(rect.axis), S.create(rect.ghost, { delay: 0.4 }), S.fadeIn(rect.prof, { delay: 0.8 })]);
    S.step('Hình chữ nhật $1{,}5 \\times 2{,}5$ quay quanh cạnh dài: mỗi đỉnh vạch ra một <b>đường tròn</b> có tâm nằm trên trục…',
      [spin(rect)].concat(after(rect)), { wait: 0.3 });
    S.step('…và ta được <b>hình trụ</b> bán kính $r = 1{,}5$, chiều cao $h = 2{,}5$.', [S.write(rect.fv)]);
    S.step('Tam giác vuông quay quanh một cạnh góc vuông cho <b>hình nón</b>.',
      [S.create(cone.axis), S.create(cone.ghost), S.fadeIn(cone.prof, { delay: 0.4 }), S.set(cone.phi, { v: 360 }, { dur: 4, ease: 'inOut', delay: 0.6 }),
       S.fadeOut(cone.traces, { dur: 0.6, delay: 4.7 }), S.create(cone.sil, { delay: 4.7 }), S.fadeOut(cone.prof, { delay: 5, dur: 0.6 }), S.write(cone.lab, { delay: 5.2 }), S.write(cone.fv, { delay: 5.8 })]);
    S.step('Nửa hình tròn quay quanh đường kính cho <b>hình cầu</b>.',
      [S.create(sph.axis), S.create(sph.ghost), S.fadeIn(sph.prof, { delay: 0.4 }), S.set(sph.phi, { v: 360 }, { dur: 4, ease: 'inOut', delay: 0.6 }),
       S.fadeOut(sph.traces, { dur: 0.6, delay: 4.7 }), S.create(sph.sil, { delay: 4.7 }), S.fadeOut(sph.prof, { delay: 5, dur: 0.6 }), S.write(sph.lab, { delay: 5.2 }), S.write(sph.fv, { delay: 5.8 })]);
    S.step('Cắt khối bằng mặt phẳng <b>vuông góc với trục</b>: mặt cắt luôn là một <b>hình tròn</b> có tâm trên trục.',
      [S.fadeIn(G.map(function (g) { return g.sec; })), S.set(hSec, { v: 1.1 }, { dur: 3, delay: 0.6 }), S.set(hSec, { v: -0.2 }, { dur: 2, delay: 3.8 })]);
    S.step('Hình trụ: mặt cắt không đổi. Hình nón: nhỏ dần lên đỉnh. Hình cầu: lớn nhất ở giữa. Bán kính mặt cắt quyết định hình dáng của khối.',
      [S.set(hSec, { v: 1.0 }, { dur: 2.4 }), S.set(hSec, { v: -0.9 }, { dur: 2.6, delay: 2.5 })]);
    S.step('<b>Tổng kết:</b> trụ $V = \\pi r^2 h$, nón $V = \\tfrac13 \\pi r^2 h$, cầu $V = \\tfrac43 \\pi R^3$. Với cùng $r$ và $h$, nón chỉ bằng $\\tfrac13$ trụ.',
      [S.fadeOut(G.map(function (g) { return g.sec; })), S.indicate(G.map(function (g) { return g.fv; }), { dur: 1.2 })], { wait: 1.5 });
  }
});
