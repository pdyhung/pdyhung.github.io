(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var PRE = {
    p1: ['x + 5 = 12', [1, 5, 0, 12]],
    p2: ['3x = 21', [3, 0, 0, 21]],
    p3: ['2x + 3 = 11', [2, 3, 0, 11]],
    p4: ['x/4 − 2 = 1 (nhân 4)', [0.25, -2, 0, 1]],
    p5: ['5x − 7 = 3x + 9', [5, -7, 3, 9]],
    p6: ['4x + 6 = 2x + 6 (x = 0)', [4, 6, 2, 6]]
  };
  function side(cx, k) {
    var s = '';
    if (Math.abs(cx) > 1e-9) { s = (Math.abs(cx - 1) < 1e-9 ? '' : (Math.abs(cx + 1) < 1e-9 ? '−' : f(cx))) + 'x'; }
    if (Math.abs(k) > 1e-9 || s === '') { s += s === '' ? f(k) : (k < 0 ? ' − ' + f(-k) : ' + ' + f(k)); }
    return s;
  }
  GeoWidget.register('ch02_can_bang', function (ui, el) {
    var key0 = el.getAttribute('data-preset'); if (!PRE[key0]) key0 = 'p3';
    var st = { key: key0, e: PRE[key0][1].slice(), hist: [], xt: 0 };
    var sel = ui.select({ label: 'Phương trình', value: st.key, options: Object.keys(PRE).map(function (k) { return [k, PRE[k][0]]; }), onChange: function (v) { st.key = v; reset(); } });
    var op = ui.select({ label: 'Phép làm cho cả hai vế', value: 'addc', options: [['addc', 'Cộng k vào hai vế (k âm là trừ)'], ['addx', 'Cộng k·x vào hai vế'], ['mul', 'Nhân hai vế với k'], ['div', 'Chia hai vế cho k']], onChange: function () {} });
    var sk = ui.slider({ label: 'k', min: -12, max: 12, step: 1, value: 3, decimals: 0 });
    var sx = ui.slider({ label: 'Thử x =', min: -12, max: 12, step: 0.5, value: 0, decimals: 1, onInput: function (v) { st.xt = v; refresh(); } });
    var row = ui.row();
    ui.button(row, 'Thực hiện', apply, 'btn');
    ui.button(row, '↶ Hoàn tác', function () { if (st.hist.length) { st.e = st.hist.pop(); refresh(); } }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', reset, 'btn secondary');
    var out = ui.readout([['eq', 'Phương trình hiện tại'], ['sol', 'Nghiệm (x)'], ['L', 'Vế trái tại x thử'], ['R', 'Vế phải tại x thử'], ['bal', 'Cân'], ['steps', 'Số bước đã làm'], ['msg', 'Ghi chú']]);
    var svgNS = 'http://www.w3.org/2000/svg';
    var wrap = document.createElement('div'); wrap.style.cssText = 'width:100%;padding:8px;box-sizing:border-box';
    wrap.innerHTML = '<svg viewBox="0 0 400 260" style="width:100%;max-width:560px;display:block;margin:0 auto" role="img" aria-label="Cân thăng bằng hai vế phương trình"><g id="beam"></g></svg><div class="eqline" style="text-align:center;font-size:1.3em;margin-top:6px;font-weight:600"></div>';
    ui.stage.appendChild(wrap);
    var svg = wrap.querySelector('svg'), eqline = wrap.querySelector('.eqline');
    var msg = '';
    function L(x) { return st.e[0] * x + st.e[1]; }
    function R(x) { return st.e[2] * x + st.e[3]; }
    function reset() { st.e = PRE[st.key][1].slice(); st.hist = []; msg = ''; refresh(); }
    function apply() {
      var k = sk.get(), o = op.value, e = st.e.slice();
      msg = '';
      if (o === 'addc') { e[1] += k; e[3] += k; }
      else if (o === 'addx') { e[0] += k; e[2] += k; }
      else if (o === 'mul') { if (k === 0) { msg = 'Không nhân hai vế với 0 vì mất thông tin.'; refresh(); return; } e = e.map(function (v) { return v * k; }); }
      else { if (k === 0) { msg = 'Không thể chia cho 0.'; refresh(); return; } e = e.map(function (v) { return v / k; }); }
      st.hist.push(st.e); st.e = e; refresh();
    }
    function solution() {
      var A = st.e[0] - st.e[2], Bc = st.e[3] - st.e[1];
      if (Math.abs(A) < 1e-9) return Math.abs(Bc) < 1e-9 ? 'vô số nghiệm' : 'vô nghiệm';
      return f(Bc / A);
    }
    function refresh() {
      var l = L(st.xt), r = R(st.xt), d = l - r, eqs = side(st.e[0], st.e[1]) + ' = ' + side(st.e[2], st.e[3]);
      eqline.textContent = eqs;
      out('eq', eqs); out('sol', solution()); out('L', f(l)); out('R', f(r));
      out('bal', Math.abs(d) < 1e-9 ? 'thăng bằng: x = ' + f(st.xt) + ' là nghiệm' : (d > 0 ? 'nghiêng trái (vế trái lớn hơn)' : 'nghiêng phải (vế phải lớn hơn)'));
      out('steps', String(st.hist.length)); out('msg', msg || (Math.abs(st.e[0] - 1) < 1e-9 && Math.abs(st.e[2]) < 1e-9 && Math.abs(st.e[1]) < 1e-9 ? 'Đã tách được x!' : '—'));
      draw(d);
    }
    function draw(d) {
      var ang = Math.max(-14, Math.min(14, d * 1.2)) * (Math.abs(d) > 1e-9 ? 1 : 0);
      var tx = function (cx, cy, txt, sz, w) { return '<text x="' + cx + '" y="' + cy + '" text-anchor="middle" font-size="' + sz + '" font-weight="' + (w || 400) + '" fill="currentColor">' + txt + '</text>'; };
      var s = '<line x1="200" y1="235" x2="200" y2="110" stroke="currentColor" stroke-width="5"/><rect x="150" y="235" width="100" height="10" rx="3" fill="currentColor"/>';
      s += '<g transform="rotate(' + ang.toFixed(2) + ' 200 110)"><line x1="60" y1="110" x2="340" y2="110" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>';
      s += '<g transform="rotate(' + (-ang).toFixed(2) + ' 60 110)"><line x1="60" y1="110" x2="35" y2="170" stroke="currentColor" stroke-width="1.5"/><line x1="60" y1="110" x2="85" y2="170" stroke="currentColor" stroke-width="1.5"/><rect x="25" y="170" width="70" height="24" rx="6" fill="#1f6feb" opacity="0.85"/>' + tx(60, 187, side(st.e[0], st.e[1]), 12, 700).replace('fill="currentColor"', 'fill="#fff"') + '</g>';
      s += '<g transform="rotate(' + (-ang).toFixed(2) + ' 340 110)"><line x1="340" y1="110" x2="315" y2="170" stroke="currentColor" stroke-width="1.5"/><line x1="340" y1="110" x2="365" y2="170" stroke="currentColor" stroke-width="1.5"/><rect x="305" y="170" width="70" height="24" rx="6" fill="#e8590c" opacity="0.9"/>' + tx(340, 187, side(st.e[2], st.e[3]), 12, 700).replace('fill="currentColor"', 'fill="#fff"') + '</g></g>';
      s += '<circle cx="200" cy="110" r="7" fill="currentColor"/>' + tx(200, 20, 'Vế trái = ' + f(L(st.xt)) + '   |   Vế phải = ' + f(R(st.xt)), 14, 600) + tx(200, 40, '(tại x = ' + f(st.xt) + ')', 12, 400);
      svg.innerHTML = s;
    }
    var eq = ui.stage; void eq; void sel; void svgNS;
    refresh();
    el.__debug = function () { return st; };
  });
})();
