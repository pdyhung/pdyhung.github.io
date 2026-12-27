/* anim.js — Động cơ "cảnh hoạt hình" kiểu video giảng toán: nền tối, nét vẽ hiện dần, biến hình mượt,
   phụ đề từng bước (KaTeX), nút phát/tạm dừng/tua, tốc độ, đọc lời (tiếng Việt), toàn màn hình.
   Nhúng: <div data-anim="chNN_ten" data-title="…"></div>; cảnh viết trong book/assets/anim/chNN_ten.js:
     GeoAnim.register('chNN_ten', { bbox: [xmin, ymax, xmax, ymin], build: function (S, K) { … } });
   Xem book/assets/anim/_HUONG_DAN.md để biết API. */
(function () {
  'use strict';
  var registry = {};
  /* Bảng màu (nền tối, độ tương phản cao) */
  var K = {
    bg: '#0f1117', text: '#ece9e1', muted: '#8b93a1', grid: '#2a3140', axis: '#5d6675',
    blue: '#58c4dd', yellow: '#ffd94a', green: '#83c167', red: '#fc6255', orange: '#ff9a3c',
    purple: '#b48ef0', teal: '#5cd0b3', pink: '#f27fb2', white: '#f4f4f4', grey: '#9aa3ad'
  };
  var DUR = 1;   // thời lượng mặc định của một hoạt ảnh (giây)

  /* ---------- tiện ích ---------- */
  function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function svg(tag, attrs) { var e = document.createElementNS('http://www.w3.org/2000/svg', tag); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  var EASE = {
    smooth: function (t) { return t * t * t * (t * (6 * t - 15) + 10); },
    linear: function (t) { return t; },
    inOut: function (t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; },
    out: function (t) { return 1 - Math.pow(1 - t, 3); },
    there: function (t) { return Math.sin(Math.PI * t); }    // đi rồi về (nhấn mạnh)
  };
  function hex2rgb(c) {
    if (c.charAt(0) !== '#') return null;
    if (c.length === 4) c = '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3];
    return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
  }
  function lerpColor(a, b, t) {
    var x = hex2rgb(a), y = hex2rgb(b); if (!x || !y) return t < 0.5 ? a : b;
    var r = [0, 1, 2].map(function (i) { return Math.round(lerp(x[i], y[i], t)); });
    return '#' + r.map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join('');
  }
  function clone(v) { return v == null || typeof v !== 'object' ? v : JSON.parse(JSON.stringify(v)); }
  function lerpVal(a, b, t) {
    if (typeof a === 'number' && typeof b === 'number') return lerp(a, b, t);
    if (typeof a === 'string' && typeof b === 'string' && a.charAt(0) === '#' && b.charAt(0) === '#') return lerpColor(a, b, t);
    if (Array.isArray(a) && Array.isArray(b)) {
      if (Array.isArray(a[0]) || Array.isArray(b[0])) {           // danh sách điểm: lấy mẫu lại cho cùng số điểm rồi nội suy
        var n = Math.max(a.length, b.length), A = resample(a, n), B = resample(b, n);
        return A.map(function (p, i) { return [lerp(p[0], B[i][0], t), lerp(p[1], B[i][1], t)]; });
      }
      return a.map(function (v, i) { return lerp(v, b[i] != null ? b[i] : v, t); });
    }
    return t < 1 ? a : b;
  }
  function resample(pts, n) {
    if (pts.length === n) return pts;
    if (pts.length === 1) { var r = []; for (var k = 0; k < n; k++) r.push(pts[0].slice()); return r; }
    var d = [0];
    for (var i = 1; i < pts.length; i++) d.push(d[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    var L = d[d.length - 1] || 1, out = [], j = 1;
    for (var m = 0; m < n; m++) {
      var s = L * m / (n - 1);
      while (j < pts.length - 1 && d[j] < s) j++;
      var seg = (d[j] - d[j - 1]) || 1, u = clamp((s - d[j - 1]) / seg, 0, 1);
      out.push([lerp(pts[j - 1][0], pts[j][0], u), lerp(pts[j - 1][1], pts[j][1], u)]);
    }
    return out;
  }
  function rot(p, c, a) { var co = Math.cos(a), si = Math.sin(a), x = p[0] - c[0], y = p[1] - c[1]; return [c[0] + x * co - y * si, c[1] + x * si + y * co]; }
  function fmt(x, d) {
    if (!isFinite(x)) return '—';
    var s = (+x.toFixed(d == null ? 2 : d)).toString(); if (s === '-0') s = '0';
    return s.replace('.', '{,}').replace(/^-/, '-');
  }
  /* Chữ có công thức $…$ → HTML (KaTeX nếu có) */
  function texHTML(s, display) {
    s = String(s);
    if (!window.katex) return s.replace(/\$/g, '');
    if (display === 'math') { try { return katex.renderToString(s, { throwOnError: false }); } catch (e) { return s; } }
    return s.replace(/\$\$([^$]+)\$\$|\$([^$]+)\$|\{,\}/g, function (m, a, b) {
      if (m === '{,}') return ',';   // dấu phẩy thập phân nằm ngoài công thức
      try { return katex.renderToString(a || b, { throwOnError: false, displayMode: !!a }); } catch (e) { return m; }
    });
  }
  /* Đọc lời: chuyển công thức đơn giản thành lời tiếng Việt */
  function speakable(s) {
    return String(s).replace(/<[^>]+>/g, ' ').replace(/\$([^$]+)\$/g, function (m, t) {
      t = t.replace(/\\[dt]frac/g, '\\frac').replace(/\\(left|right|,|;|!|quad|qquad)/g, ' ')
        .replace(/\\Rightarrow/g, ' suy ra ').replace(/\\le(q)?\b/g, ' nhỏ hơn hoặc bằng ').replace(/\\ge(q)?\b/g, ' lớn hơn hoặc bằng ')
        .replace(/\\sum/g, ' tổng ').replace(/\\cos/g, ' cốt ').replace(/\\sin/g, ' sin ').replace(/\\tan/g, ' tang ')
        .replace(/\\(var)?epsilon/g, ' ép xi lông ').replace(/\\sigma/g, ' xích ma ').replace(/\\tau/g, ' tô ').replace(/\\Delta/g, ' đen ta ')
        .replace(/\\delta/g, ' đen ta ').replace(/\\theta/g, ' tê ta ').replace(/\\nu/g, ' nuy ').replace(/\\alpha/g, ' an pha ')
        .replace(/\\gamma/g, ' gam ma ').replace(/\\phi/g, ' phi ').replace(/\\mu/g, ' muy ').replace(/\\times/g, ' nhân ').replace(/\\div/g, ' chia ')
        .replace(/_\{?max\}?/g, ' lớn nhất ').replace(/_\{?([A-Za-z0-9]+)\}?/g, ' $1 ').replace(/\//g, ' chia ');
      return ' ' + t.replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '$1 phần $2').replace(/\\sqrt\{([^}]*)\}/g, 'căn $1')
        .replace(/\^\{?2\}?/g, ' bình phương').replace(/\^\{?3\}?/g, ' lập phương').replace(/\^\\circ|\^\{\\circ\}/g, ' độ')
        .replace(/\\(cdot|times)/g, ' nhân ').replace(/\\angle|\\widehat/g, 'góc ').replace(/\\triangle/g, 'tam giác ')
        .replace(/\\pi/g, 'pi').replace(/\\parallel/g, ' song song ').replace(/\\perp/g, ' vuông góc ').replace(/\\approx/g, ' xấp xỉ ')
        .replace(/=/g, ' bằng ').replace(/\+/g, ' cộng ').replace(/(^|[^a-z])-/g, '$1 trừ ').replace(/</g, ' nhỏ hơn ').replace(/>/g, ' lớn hơn ')
        .replace(/\{,\}/g, ' phẩy ').replace(/\\[a-zA-Z]+/g, ' ').replace(/[{}_^\\]/g, ' ') + ' ';
    }).replace(/\s+/g, ' ').trim();
  }

  /* ---------- CSS (đưa vào trang một lần) ---------- */
  var CSS = '.anim{border:1px solid var(--border,#333);border-radius:14px;overflow:hidden;margin:1.4rem 0;background:' + K.bg + ';color:' + K.text + ';box-shadow:0 6px 24px rgba(0,0,0,.18)}' +
    '.anim-head{display:flex;align-items:center;gap:.5rem;padding:.55rem .9rem;background:#171a22;border-bottom:1px solid #232835;font-weight:600;font-size:.95rem}' +
    '.anim-head .tag{white-space:nowrap;font-size:.72rem;font-weight:600;letter-spacing:.04em;color:#0f1117;background:' + K.yellow + ';border-radius:5px;padding:.1rem .4rem}' +
    '.anim-stage{position:relative;margin:0 auto;overflow:hidden;touch-action:manipulation;cursor:pointer;user-select:none}' +
    '.anim-stage>svg{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible}' +
    '.anim-tex{position:absolute;white-space:nowrap;pointer-events:none;line-height:1.15;will-change:transform,opacity}' +
    '.anim-tex .katex{font-size:1.12em}' +
    '.anim-cap{min-height:3.4em;padding:.65rem 1rem .55rem;font-size:1.04rem;line-height:1.5;text-align:center;background:#12151c;border-top:1px solid #232835;transition:opacity .25s}' +
    '.anim-cap .katex{font-size:1.05em}' +
    '.anim-ctl{display:flex;flex-wrap:wrap;align-items:center;gap:.35rem;padding:.45rem .6rem;background:#171a22;border-top:1px solid #232835}' +
    '.anim-ctl button,.anim-ctl select{background:#232835;color:' + K.text + ';border:1px solid #333a4a;border-radius:8px;padding:.3rem .6rem;font:inherit;font-size:.9rem;cursor:pointer;min-height:34px}' +
    '.anim-ctl button:hover{background:#2d3444}.anim-ctl button.on{background:' + K.blue + ';color:#0f1117;border-color:' + K.blue + '}' +
    '.anim-ctl .grow{flex:1 1 140px;display:flex;align-items:center;gap:.4rem;min-width:120px}' +
    '.anim-ctl input[type=range]{flex:1;accent-color:' + K.yellow + ';min-width:80px}' +
    '.anim-ctl .tm{font-variant-numeric:tabular-nums;font-size:.8rem;color:' + K.muted + ';white-space:nowrap}' +
    '.anim-dots{display:flex;gap:4px;padding:0 .9rem .5rem;background:#12151c;justify-content:center;flex-wrap:wrap}' +
    '.anim-dots i{width:22px;height:5px;border-radius:3px;background:#2a3140;cursor:pointer}.anim-dots i.done{background:#5d6675}.anim-dots i.cur{background:' + K.yellow + '}' +
    '.anim-over{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.6rem;background:rgba(15,17,23,.55);backdrop-filter:blur(2px);transition:opacity .3s;z-index:3}' +
    '.anim-over b{width:74px;height:74px;border-radius:50%;background:' + K.yellow + ';color:#0f1117;display:flex;align-items:center;justify-content:center;font-size:2rem;padding-left:6px;box-shadow:0 4px 18px rgba(0,0,0,.4)}' +
    '.anim-over span{font-size:.95rem;color:' + K.text + ';background:rgba(0,0,0,.35);padding:.15rem .6rem;border-radius:6px}' +
    '.anim:fullscreen{display:flex;flex-direction:column;justify-content:center;border-radius:0}.anim:fullscreen .anim-cap{font-size:1.35rem}' +
    '@media (max-width:600px){.anim-cap{font-size:.95rem;padding:.5rem .6rem}.anim-ctl button{padding:.25rem .45rem}}';


  /* ---------- Giọng đọc tiếng Việt ----------
     Chỉ đọc bằng giọng tiếng Việt. Ưu tiên giọng tự nhiên (Edge: HoaiMy, NamMinh), rồi giọng cài trên máy (Windows: An),
     rồi giọng Google. Không có giọng tiếng Việt thì không đọc bằng giọng tiếng Anh mà báo cho người học. */
  var VI_VOICE = null;
  function pickVi() {
    if (!window.speechSynthesis) return null;
    var vs = speechSynthesis.getVoices().filter(function (x) { return /^vi([-_]|$)/i.test(x.lang) || /vietnam|tiếng việt/i.test(x.name); });
    function score(v) { var n = v.name; return (/HoaiMy|NamMinh|Natural|Online/i.test(n) ? 4 : 0) + (/Google/i.test(n) ? 2 : 0) + (v.localService ? 1 : 0); }
    vs.sort(function (a, b) { return score(b) - score(a); });
    VI_VOICE = vs[0] || null;
    return VI_VOICE;
  }
  if (window.speechSynthesis) {
    pickVi();
    try { speechSynthesis.addEventListener('voiceschanged', pickVi); } catch (e) { speechSynthesis.onvoiceschanged = pickVi; }
  }
  var NO_VI = 'Máy chưa có giọng đọc tiếng Việt nên phần đọc lời đang tắt. Cách bật: mở sách bằng trình duyệt <b>Microsoft Edge</b> (có sẵn giọng HoaiMy, NamMinh), hoặc trên Windows vào <b>Cài đặt → Thời gian và ngôn ngữ → Giọng nói → Thêm giọng nói → Tiếng Việt</b> rồi tải lại trang. Trên điện thoại: cài giọng tiếng Việt trong phần Chuyển văn bản thành giọng nói.';

  /* ================= Cảnh ================= */
  function Scene(el, def) {
    var self = this;
    this.def = def; this.el = el;
    var bb = def.bbox || [-8, 4.5, 8, -4.5];
    this.bb = bb;
    this.objs = []; this.anims = []; this.steps = []; this.always = [];
    this.T = 0; this.total = 0; this.playing = false; this.speed = 1; this.speech = false; this.holdForSpeech = false;

    el.classList.add('anim'); el.setAttribute('tabindex', '0');
    var head = h('div', 'anim-head', '<span class="tag">HOẠT HÌNH</span><span>' + texHTML(el.getAttribute('data-title') || def.title || 'Xem minh họa động') + '</span>');
    var stage = this.stage = h('div', 'anim-stage');
    stage.setAttribute('role', 'img'); stage.setAttribute('aria-label', 'Hoạt hình minh họa: ' + (el.getAttribute('data-title') || def.title || ''));
    var S = this.svg = svg('svg', {});
    this.gGrid = svg('g', {}); this.gShape = svg('g', {}); this.gPt = svg('g', {});
    S.appendChild(this.gGrid); S.appendChild(this.gShape); S.appendChild(this.gPt);
    stage.appendChild(S);
    this.texLayer = h('div', null); this.texLayer.style.cssText = 'position:absolute;inset:0;pointer-events:none';
    stage.appendChild(this.texLayer);
    var over = this.over = h('div', 'anim-over', '<b>▶</b><span>Bấm để xem</span>');
    stage.appendChild(over);
    var cap = this.cap = h('div', 'anim-cap');
    var dots = this.dots = h('div', 'anim-dots');
    var ctl = h('div', 'anim-ctl');
    function btn(t, title, f) { var b = h('button', null, t); b.type = 'button'; b.title = title; b.setAttribute('aria-label', title); b.addEventListener('click', function (e) { e.stopPropagation(); f(); }); ctl.appendChild(b); return b; }
    btn('⏮', 'Bước trước', function () { self.gotoStep(self.curStep() - (self.T - self.steps[self.curStep()].start > 0.6 ? 0 : 1)); });
    this.bPlay = btn('▶', 'Phát / Tạm dừng (phím cách)', function () { self.toggle(); });
    btn('⏭', 'Bước sau', function () { self.gotoStep(self.curStep() + 1); });
    btn('↺', 'Xem lại từ đầu', function () { self.seek(0); self.play(); });
    var grow = h('div', 'grow'); var rng = this.rng = document.createElement('input');
    rng.type = 'range'; rng.min = 0; rng.max = 1000; rng.value = 0; rng.setAttribute('aria-label', 'Tua');
    rng.addEventListener('input', function () { self.pause(); self.seek(self.total * rng.value / 1000); });
    this.tm = h('span', 'tm', '0:00');
    grow.appendChild(rng); grow.appendChild(this.tm); ctl.appendChild(grow);
    var sp = document.createElement('select'); sp.title = 'Tốc độ'; sp.setAttribute('aria-label', 'Tốc độ');
    [['0.5', '0,5×'], ['0.75', '0,75×'], ['1', '1×'], ['1.5', '1,5×'], ['2', '2×']].forEach(function (o) { var x = document.createElement('option'); x.value = o[0]; x.textContent = o[1]; sp.appendChild(x); });
    sp.value = '1'; sp.addEventListener('change', function () { self.speed = +sp.value; }); sp.addEventListener('click', function (e) { e.stopPropagation(); });
    ctl.appendChild(sp);
    if ('speechSynthesis' in window) {
      this.bVoice = btn('🔈', 'Đọc lời thuyết minh (tiếng Việt)', function () {
        if (!self.speech && !(VI_VOICE || pickVi())) { self.speech = false; self.cap.innerHTML = NO_VI; self._cap = null; return; }
        self.speech = !self.speech; self.bVoice.classList.toggle('on', self.speech); self.bVoice.textContent = self.speech ? '🔊' : '🔈';
        if (!self.speech) speechSynthesis.cancel(); else if (self.playing) self.say(self.curStep());
      });
    }
    btn('⛶', 'Toàn màn hình', function () {
      if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) el.requestFullscreen();
    });
    el.appendChild(head); el.appendChild(stage); el.appendChild(cap); el.appendChild(dots); el.appendChild(ctl);
    stage.addEventListener('click', function () { self.toggle(); });
    el.addEventListener('keydown', function (e) {
      if (e.target.tagName === 'SELECT' || e.target.tagName === 'INPUT') return;
      if (e.key === ' ' || e.key === 'k') { e.preventDefault(); self.toggle(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); self.gotoStep(self.curStep() + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); self.gotoStep(self.curStep() - 1); }
    });

    /* dựng cảnh */
    var api = new SceneAPI(this);
    def.build(api, K);
    this.compile();
    this.layout();
    this.steps.forEach(function (s, i) {
      var d = h('i'); d.title = 'Bước ' + (i + 1); d.addEventListener('click', function () { self.gotoStep(i); }); dots.appendChild(d);
    });
    if ('ResizeObserver' in window) new ResizeObserver(function () { self.layout(); }).observe(el);
    document.addEventListener('fullscreenchange', function () { self.layout(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { if (!es[0].isIntersecting && self.playing) self.pause(); }).observe(el);
    // ảnh bìa: khung cuối của cảnh, mờ dưới nút phát
    this.render(this.total); this.showCaption(-1);
  }

  Scene.prototype.layout = function () {
    var bb = this.bb, dx = bb[2] - bb[0], dy = bb[1] - bb[3];
    var full = document.fullscreenElement === this.el;
    var W = this.el.clientWidth || 640;
    var maxH = full ? window.innerHeight - 200 : Math.min(560, Math.max(260, window.innerHeight * 0.62));
    var sc = Math.min(W / dx, maxH / dy);
    this.sc = sc; this.W = dx * sc; this.H = dy * sc;
    this.stage.style.width = this.W + 'px'; this.stage.style.height = this.H + 'px';
    this.svg.setAttribute('viewBox', '0 0 ' + this.W + ' ' + this.H);
    this.drawGrid();
    this.render(this.T);
  };
  Scene.prototype.px = function (p) { return [(p[0] - this.bb[0]) * this.sc, (this.bb[1] - p[1]) * this.sc]; };
  Scene.prototype.drawGrid = function () {
    var g = this.gGrid, d = this.def, bb = this.bb, self = this;
    while (g.firstChild) g.removeChild(g.firstChild);
    if (!d.grid && !d.axes) return;
    var step = d.gridStep || 1;
    function ln(x1, y1, x2, y2, c, w) { var a = self.px([x1, y1]), b = self.px([x2, y2]); g.appendChild(svg('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: c, 'stroke-width': w })); }
    if (d.grid) {
      for (var x = Math.ceil(bb[0] / step) * step; x <= bb[2]; x += step) ln(x, bb[3], x, bb[1], K.grid, 1);
      for (var y = Math.ceil(bb[3] / step) * step; y <= bb[1]; y += step) ln(bb[0], y, bb[2], y, K.grid, 1);
    }
    if (d.axes) {
      ln(bb[0], 0, bb[2], 0, K.axis, 1.6); ln(0, bb[3], 0, bb[1], K.axis, 1.6);
      if (d.axes === 'numbers') {
        for (var u = Math.ceil(bb[0]); u <= bb[2]; u++) if (u) { var p = self.px([u, 0]); var t = svg('text', { x: p[0], y: p[1] + 15, fill: K.muted, 'font-size': 11, 'text-anchor': 'middle' }); t.textContent = u; g.appendChild(t); }
        for (var v = Math.ceil(bb[3]); v <= bb[1]; v++) if (v) { var q = self.px([0, v]); var t2 = svg('text', { x: q[0] - 7, y: q[1] + 4, fill: K.muted, 'font-size': 11, 'text-anchor': 'end' }); t2.textContent = v; g.appendChild(t2); }
      }
    }
  };

  /* Biên dịch dòng thời gian: chạy thử mọi hoạt ảnh để ghi lại trạng thái "trước" của từng cái */
  Scene.prototype.compile = function () {
    var self = this;
    this.objs.forEach(function (o) { if (o.dyn) o.dyn(); });
    this.objs.forEach(function (o) { o.s0 = clone(o.s); });
    var t = 0;
    this.steps.forEach(function (st) {
      st.start = t;
      var end = 0;
      st.anims.sort(function (a, b) { return a.delay - b.delay; });
      st.anims.forEach(function (a) {
        a.start = t + a.delay; a.init(); a.apply(1); self.anims.push(a);
        self.objs.forEach(function (o) { if (o.dyn) o.dyn(); });
        end = Math.max(end, a.delay + a.dur);
      });
      var read = st.text ? clamp(speakable(st.text).length * 0.055, 1.4, 6) : 0.6;
      st.dur = end + (st.wait != null ? st.wait : Math.max(0.5, read - end * 0.5));
      t += st.dur;
    });
    this.total = t;
  };
  Scene.prototype.render = function (T) {
    this.T = T;
    this.objs.forEach(function (o) { o.s = clone(o.s0); });
    for (var i = 0; i < this.anims.length; i++) {
      var a = this.anims[i]; if (T < a.start) continue;
      var p = a.dur > 0 ? clamp((T - a.start) / a.dur, 0, 1) : 1;
      a.apply(a.ease(p));
    }
    this.objs.forEach(function (o) { if (o.dyn) o.dyn(); });
    this.always.forEach(function (f) { f(); });
    this.objs.forEach(function (o) {
      if (!o.o) return;
      if (typeof o.o.visible === 'function' && !o.o.visible()) o.s.opacity = 0;
      if (typeof o.o.color === 'function') o.s.color = o.o.color();       // màu theo hàm
    });
    var self = this;
    this.objs.forEach(function (o) { if (o.draw) o.draw(self); });
    if (this.total) {
      this.rng.value = Math.round(1000 * T / this.total);
      this.tm.textContent = mmss(T) + ' / ' + mmss(this.total);
    }
  };
  function mmss(t) { t = Math.round(t); return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); }
  Scene.prototype.curStep = function (T) {
    T = T == null ? this.T : T;
    for (var i = this.steps.length - 1; i >= 0; i--) if (T >= this.steps[i].start - 1e-6) return i;
    return 0;
  };
  Scene.prototype.showCaption = function (i) {
    if (i === this._cap) return; this._cap = i;
    var st = this.steps[i];
    this.cap.innerHTML = st && st.text ? texHTML(st.text) : (i < 0 ? texHTML(this.def.intro || 'Bấm ▶ để xem từng bước. Có thể tua, đổi tốc độ, bật đọc lời 🔈.') : '');
    [].forEach.call(this.dots.children, function (d, k) { d.className = k < i ? 'done' : k === i ? 'cur' : ''; });
  };
  Scene.prototype.say = function (i) {
    if (!this.speech || !this.steps[i] || !this.steps[i].text) return;
    var self = this;
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(this.steps[i].speak || speakable(this.steps[i].text));
    u.lang = 'vi-VN'; u.rate = Math.min(1.6, 1.05 * this.speed);
    var v = VI_VOICE || pickVi(); if (!v) { this.speaking = false; return; } u.voice = v; u.lang = v.lang || 'vi-VN';
    this.speaking = true; u.onend = u.onerror = function () { self.speaking = false; };
    speechSynthesis.speak(u);
  };
  Scene.prototype.seek = function (T) {
    T = clamp(T, 0, this.total); this.render(T);
    var i = this.curStep(T); this.showCaption(i);
    if (this.playing && i !== this._spoken) { this._spoken = i; this.say(i); }
  };
  Scene.prototype.gotoStep = function (i) {
    i = clamp(i, 0, this.steps.length - 1);
    if (window.speechSynthesis) speechSynthesis.cancel(); this.speaking = false; this._spoken = -1;
    this.seek(this.steps[i].start + 1e-4);
    if (!this.playing) this.play();
  };
  Scene.prototype.toggle = function () { if (this.playing) this.pause(); else this.play(); };
  Scene.prototype.play = function () {
    var self = this;
    if (this.T >= this.total - 1e-3) this.seek(0);
    this.playing = true; this.over.style.opacity = 0; this.over.style.pointerEvents = 'none';
    this.bPlay.textContent = '⏸'; this._spoken = -1;
    var last = performance.now();
    this.seek(this.T);
    function tick(now) {
      if (!self.playing) return;
      var dt = Math.min(0.1, (now - last) / 1000) * self.speed; last = now;
      var i = self.curStep(), st = self.steps[i], end = st.start + st.dur;
      var T = self.T + dt;
      // khi đọc lời: chờ đọc xong mới sang bước sau
      if (self.speech && self.speaking && T >= end - 0.05) T = Math.max(self.T, end - 0.05);
      self.seek(T);
      if (self.T >= self.total - 1e-6 && !self.speaking) { self.pause(true); return; }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  };
  Scene.prototype.pause = function (ended) {
    this.playing = false; this.bPlay.textContent = '▶';
    if (window.speechSynthesis && !ended) speechSynthesis.cancel();
    this.speaking = false;
    if (ended) { this.over.innerHTML = '<b>↺</b><span>Xem lại</span>'; this.over.style.opacity = 1; this.over.style.pointerEvents = ''; }
  };

  /* ================= Đối tượng ================= */
  function isObj(x) { return x && x.__mob; }
  /* Tọa độ: mảng [x,y], đối tượng điểm (theo vị trí của nó), hoặc hàm trả về [x,y] */
  function P(x) { return typeof x === 'function' ? x() : isObj(x) ? x.s.pos : x; }
  function isDyn(x) { return typeof x === 'function' || isObj(x); }

  function base(scene, type, s, o) {
    o = o || {};
    var m = { __mob: true, type: type, scene: scene, o: o, s: s };
    s.opacity = o.show ? 1 : 0;
    s.color = (typeof o.color === 'function' ? o.color() : o.color) || s.color || K.white;
    scene.objs.push(m);
    return m;
  }
  function pathD(scene, pts, closed) {
    if (!pts.length) return '';
    var d = '';
    for (var i = 0; i < pts.length; i++) { var q = scene.px(pts[i]); d += (i ? 'L' : 'M') + q[0].toFixed(2) + ' ' + q[1].toFixed(2); }
    return d + (closed ? 'Z' : '');
  }
  function lenPx(scene, pts, closed) {
    var L = 0;
    for (var i = 1; i < pts.length; i++) { var a = scene.px(pts[i - 1]), b = scene.px(pts[i]); L += Math.hypot(b[0] - a[0], b[1] - a[1]); }
    if (closed && pts.length > 1) { var c = scene.px(pts[pts.length - 1]), e = scene.px(pts[0]); L += Math.hypot(e[0] - c[0], e[1] - c[1]); }
    return L;
  }
  function makePath(scene, pts, o) {
    o = o || {};
    var s = { pts: isDyn(pts) || (Array.isArray(pts) && pts.some(isDyn)) ? [] : clone(pts), width: o.width != null ? o.width : 3,
      fill: o.fill || null, fillOpacity: o.fillOpacity != null ? o.fillOpacity : (o.fill ? 0.35 : 0), draw: o.show ? 1 : 0,
      dash: o.dash || 0, closed: !!o.closed, head: o.arrow ? 1 : 0, scale: 1 };
    var m = base(scene, 'path', s, o);
    if (typeof pts === 'function') m.dyn = function () { m.s.pts = pts(); };
    else if (Array.isArray(pts) && pts.some(isDyn)) m.dyn = function () { m.s.pts = pts.map(P); };
    m.el = svg('path', { fill: 'none', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
    m.head = svg('path', {});
    (o.under ? scene.gGrid : scene.gShape).appendChild(m.el); scene.gShape.appendChild(m.head);
    m.draw = function (sc) {
      var s = m.s, pts = s.pts, vis = s.opacity > 0.001 && s.draw > 0.001 && pts.length;
      m.el.style.display = vis ? '' : 'none'; m.head.style.display = vis && s.head ? '' : 'none';
      if (!vis) return;
      m.el.setAttribute('d', pathD(sc, pts, s.closed));
      m.el.setAttribute('stroke', s.width > 0 ? s.color : 'none'); m.el.setAttribute('stroke-width', s.width * s.scale);
      m.el.setAttribute('opacity', s.opacity);
      var fo = s.fill ? s.fillOpacity * clamp(s.draw * 2 - 1, 0, 1) : 0;
      m.el.setAttribute('fill', s.fill || 'none'); m.el.setAttribute('fill-opacity', fo);
      var L = lenPx(sc, pts, s.closed);
      if (s.draw < 0.999) {
        var dl = L * s.draw;
        m.el.setAttribute('stroke-dasharray', s.dash ? dashUpTo(s.dash, dl, L) : dl + ' ' + (L + 1));
      } else m.el.setAttribute('stroke-dasharray', s.dash ? s.dash + ' ' + s.dash * 0.8 : 'none');
      if (s.head && pts.length > 1) {
        // đầu mũi tên ở cuối phần đã vẽ
        var tip = pointAt(sc, pts, s.draw), back = pointAt(sc, pts, Math.max(0, s.draw - 0.0001 - 2 / (L || 1)));
        var ang = Math.atan2(tip[1] - back[1], tip[0] - back[0]), hl = Math.min(16, 6 + s.width * 3), hw = hl * 0.55;
        var p1 = [tip[0] - hl * Math.cos(ang) + hw * Math.sin(ang), tip[1] - hl * Math.sin(ang) - hw * Math.cos(ang)];
        var p2 = [tip[0] - hl * Math.cos(ang) - hw * Math.sin(ang), tip[1] - hl * Math.sin(ang) + hw * Math.cos(ang)];
        m.head.setAttribute('d', 'M' + tip.join(' ') + 'L' + p1.join(' ') + 'L' + p2.join(' ') + 'Z');
        m.head.setAttribute('fill', s.color); m.head.setAttribute('opacity', s.opacity * s.head);
      }
    };
    return m;
  }
  function dashUpTo(d, dl, L) { var a = [], u = 0; while (u + d < dl) { a.push(d, d * 0.8); u += d * 1.8; } a.push(Math.max(0, dl - u), L + 1); return a.join(' '); }
  function pointAt(sc, pts, f) {
    var L = lenPx(sc, pts, false), target = L * clamp(f, 0, 1), u = 0;
    for (var i = 1; i < pts.length; i++) {
      var a = sc.px(pts[i - 1]), b = sc.px(pts[i]), l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (u + l >= target - 1e-9) { var k = l ? (target - u) / l : 0; return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; }
      u += l;
    }
    return sc.px(pts[pts.length - 1]);
  }

  function makePoint(scene, pos, o) {
    o = o || {};
    var s = { pos: isDyn(pos) ? [0, 0] : pos.slice(), r: o.r || 5, scale: 1 };
    var m = base(scene, 'point', s, o);
    if (isDyn(pos)) m.dyn = function () { m.s.pos = P(pos).slice(); };
    m.el = svg('circle', {}); scene.gPt.appendChild(m.el);
    if (o.label != null) {
      m.lab = makeTex(scene, function () { var q = m.s.pos, d = o.labelDir || [0.32, 0.32]; return [q[0] + d[0] * (o.labelDist || 1), q[1] + d[1] * (o.labelDist || 1)]; },
        o.label, { color: o.labelColor || o.color || K.white, size: o.labelSize || 1, show: o.show });
      m.lab.follow = m;
    }
    m.draw = function (sc) {
      var q = sc.px(m.s.pos);
      m.el.setAttribute('cx', q[0]); m.el.setAttribute('cy', q[1]); m.el.setAttribute('r', m.s.r * m.s.scale);
      m.el.setAttribute('fill', m.s.color); m.el.setAttribute('opacity', m.s.opacity);
      m.el.style.display = m.s.opacity > 0.001 ? '' : 'none';
    };
    return m;
  }

  function makeTex(scene, pos, tex, o) {
    o = o || {};
    var s = { pos: isDyn(pos) ? [0, 0] : pos.slice(), tex: typeof tex === 'function' ? '' : String(tex), size: o.size || 1, scale: 1, reveal: 1 };
    var m = base(scene, 'tex', s, o);
    var dynPos = isDyn(pos), dynTex = typeof tex === 'function';
    if (dynPos || dynTex) m.dyn = function () { if (dynPos) m.s.pos = P(pos).slice(); if (dynTex) m.s.tex = String(tex()); };
    m.el = h('div', 'anim-tex'); scene.texLayer.appendChild(m.el);
    var anchor = o.anchor || 'center';    // center | left | right
    var shown = null;
    m.draw = function (sc) {
      var s = m.s, op = s.opacity * (m.follow ? m.follow.s.opacity : 1);
      m.el.style.display = op > 0.001 ? '' : 'none';
      if (op <= 0.001) return;
      if (s.tex !== shown) { shown = s.tex; m.el.innerHTML = o.math === false ? texHTML(s.tex) : (/\$/.test(s.tex) ? texHTML(s.tex) : texHTML(s.tex, 'math')); }
      var q = sc.px(s.pos), fs = Math.max(10, Math.min(26, sc.sc * 0.42)) * s.size;
      var tx = anchor === 'left' ? '0' : anchor === 'right' ? '-100%' : '-50%';
      m.el.style.left = q[0] + 'px'; m.el.style.top = q[1] + 'px'; m.el.style.fontSize = fs + 'px';
      m.el.style.color = s.color; m.el.style.opacity = op;
      m.el.style.transform = 'translate(' + tx + ',-50%) scale(' + s.scale + ')';
      m.el.style.clipPath = s.reveal < 0.999 ? 'inset(-20% ' + (100 - s.reveal * 100) + '% -20% -5%)' : '';
    };
    return m;
  }

  /* ================= API viết cảnh ================= */
  function SceneAPI(scene) { this.scene = scene; this.K = K; this.ease = EASE; this.fmt = fmt; }
  var A = SceneAPI.prototype;
  /* --- đối tượng --- */
  A.point = function (p, o) { return makePoint(this.scene, p, o); };
  A.dot = A.point;
  A.tex = function (p, s, o) { return makeTex(this.scene, p, s, o); };
  A.text = function (p, s, o) { o = o || {}; o.math = false; return makeTex(this.scene, p, s, o); };
  A.path = function (pts, o) { return makePath(this.scene, pts, o); };
  A.segment = function (a, b, o) { return makePath(this.scene, [a, b], o); };
  A.arrow = function (a, b, o) { o = o || {}; o.arrow = true; return makePath(this.scene, [a, b], o); };
  A.vector = A.arrow;
  A.line = function (a, b, o) {   // đường thẳng kéo dài qua a, b
    var bb = this.scene.bb, R = Math.hypot(bb[2] - bb[0], bb[1] - bb[3]);
    return makePath(this.scene, function () {
      var p = P(a), q = P(b), d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, ux = (q[0] - p[0]) / d, uy = (q[1] - p[1]) / d;
      return [[p[0] - ux * R, p[1] - uy * R], [p[0] + ux * R, p[1] + uy * R]];
    }, o);
  };
  A.polygon = function (pts, o) { o = o || {}; o.closed = true; return makePath(this.scene, pts, o); };
  A.polyline = function (pts, o) { return makePath(this.scene, pts, o); };
  A.circlePts = function (c, r, a0, a1, n) {
    a0 = a0 == null ? 0 : a0; a1 = a1 == null ? 2 * Math.PI : a1; n = n || 96; var out = [];
    for (var i = 0; i <= n; i++) { var t = a0 + (a1 - a0) * i / n; out.push([c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)]); }
    return out;
  };
  /* đường tròn tâm c (mảng/điểm/hàm), bán kính r (số hoặc hàm) */
  A.circle = function (c, r, o) {
    var self = this;
    if (isDyn(c) || typeof r === 'function') return makePath(this.scene, function () { return self.circlePts(P(c), typeof r === 'function' ? r() : r); }, o);
    return makePath(this.scene, this.circlePts(c, r), o);
  };
  /* cung tròn, góc tính bằng ĐỘ (ngược chiều kim đồng hồ) */
  A.arc = function (c, r, d0, d1, o) {
    var self = this, f = function (v) { return (typeof v === 'function' ? v() : v) * Math.PI / 180; };
    return makePath(this.scene, function () { return self.circlePts(P(c), typeof r === 'function' ? r() : r, f(d0), f(d1), 64); }, o);
  };
  /* góc tại đỉnh A tạo bởi tia A→B và A→C (lấy góc nhỏ hơn 180°). o.r: bán kính, o.right: kí hiệu góc vuông, o.label */
  A.angle = function (B, Aa, C, o) {
    o = o || {}; var self = this, r = o.r || 0.6;
    function geo() {
      var a = P(Aa), b = P(B), c = P(C);
      var t1 = Math.atan2(b[1] - a[1], b[0] - a[0]), t2 = Math.atan2(c[1] - a[1], c[0] - a[0]), d = t2 - t1;
      while (d <= -Math.PI) d += 2 * Math.PI; while (d > Math.PI) d -= 2 * Math.PI;
      if (o.ccw) { while (d < 0) d += 2 * Math.PI; }     // o.ccw: góc quay ngược chiều kim đồng hồ từ AB đến AC (có thể > 180°)
      return { a: a, t1: t1, d: d };
    }
    var m = makePath(this.scene, function () {
      var g = geo();
      if (o.right) {
        var u = [Math.cos(g.t1) * r * 0.75, Math.sin(g.t1) * r * 0.75], v = [Math.cos(g.t1 + g.d) * r * 0.75, Math.sin(g.t1 + g.d) * r * 0.75];
        return [[g.a[0] + u[0], g.a[1] + u[1]], [g.a[0] + u[0] + v[0], g.a[1] + u[1] + v[1]], [g.a[0] + v[0], g.a[1] + v[1]]];
      }
      var pts = self.circlePts(g.a, r, g.t1, g.t1 + g.d, 40);
      if (o.fill) { pts.unshift(g.a.slice()); pts.push(g.a.slice()); }
      return pts;
    }, { color: o.color || K.yellow, width: o.width || 2.5, fill: o.fill, fillOpacity: o.fillOpacity, show: o.show });
    if (o.label != null) {
      m.lab = makeTex(this.scene, function () { var g = geo(), t = g.t1 + g.d / 2, R = r + (o.labelDist || 0.38); return [g.a[0] + R * Math.cos(t), g.a[1] + R * Math.sin(t)]; },
        o.label, { color: o.labelColor || o.color || K.yellow, size: o.labelSize || 0.85, show: o.show });
      m.lab.follow = m;
    }
    m.measure = function () { return Math.abs(geo().d) * 180 / Math.PI; };
    return m;
  };
  /* đánh dấu hai đoạn bằng nhau: n gạch nhỏ ở giữa đoạn a–b */
  A.ticks = function (a, b, n, o) {
    o = o || {}; n = n || 1;
    return makePath(this.scene, function () {
      var p = P(a), q = P(b), mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
      var ux = (q[0] - p[0]) / d, uy = (q[1] - p[1]) / d, L = o.len || 0.18, gap = 0.1, out = [];
      for (var i = 0; i < n; i++) {
        var k = (i - (n - 1) / 2) * gap, cx = mx + ux * k, cy = my + uy * k;
        out.push([cx - uy * L, cy + ux * L], [cx + uy * L, cy - ux * L], [NaN, NaN]);
      }
      return out.filter(function (x) { return !isNaN(x[0]); });
    }, { color: o.color || K.white, width: o.width || 2, show: o.show });
  };
  /* đồ thị hàm số y = f(x) */
  A.graph = function (f, x0, x1, o) {
    var pts = []; for (var i = 0; i <= 200; i++) { var x = x0 + (x1 - x0) * i / 200; pts.push([x, f(x)]); }
    return makePath(this.scene, pts, o);
  };
  /* biến số có thể hoạt ảnh (như "ValueTracker"): S.value(0) → S.set(v, {v: 5}); đọc v.s.v */
  A.value = function (v) { var m = base(this.scene, 'value', { v: v }, { show: true }); m.get = function () { return m.s.v; }; return m; };
  /* hàm chạy sau mỗi khung hình (cập nhật chữ/số phụ thuộc) */
  A.always = function (f) { this.scene.always.push(f); };

  /* --- hoạt ảnh --- (mọi hàm nhận một đối tượng hoặc mảng đối tượng; o: {dur, delay, ease}) */
  function anim(o, init, apply) {
    o = o || {};
    return { dur: o.dur != null ? o.dur : DUR, delay: o.delay || 0, ease: EASE[o.ease] || o.ease || EASE.smooth, init: init, apply: apply };
  }
  function many(x, f) {
    if (!Array.isArray(x)) return [f(x)];
    var out = []; (function rec(l) { l.forEach(function (y) { if (Array.isArray(y)) rec(y); else if (isObj(y)) out.push(y); }); })(x);
    return out.map(f);
  }
  function flat(list) { var out = []; (function rec(l) { l.forEach(function (x) { if (Array.isArray(x)) rec(x); else if (x) out.push(x); }); })(list); return out; }
  /* Vẽ dần (nét chạy từ đầu đến cuối, rồi tô màu) */
  A.create = function (x, o) {
    return many(x, function (m) {
      return anim(o, function () {}, function (t) {
        m.s.opacity = 1;
        if (m.type === 'path') m.s.draw = t;
        else if (m.type === 'tex') { m.s.reveal = t; }
        else { m.s.opacity = t; m.s.scale = 0.3 + 0.7 * t + 0.25 * Math.sin(Math.PI * t); }
        if (m.lab) { m.lab.s.opacity = clamp(t * 2 - 1, 0, 1); }
      });
    });
  };
  A.draw = A.create;
  /* Viết chữ/công thức từ trái sang phải */
  A.write = function (x, o) { return A.create.call(this, x, Object.assign({ dur: 1.2 }, o || {})); };
  A.fadeIn = function (x, o) {
    o = o || {};
    return many(x, function (m) {
      var sh = o.shift, from;
      return anim(o, function () { from = m.s.pos ? m.s.pos.slice() : null; }, function (t) {
        m.s.opacity = t; if (m.type === 'path') m.s.draw = 1;
        if (m.lab) m.lab.s.opacity = t;
        if (sh && from) m.s.pos = [from[0] - sh[0] * (1 - t), from[1] - sh[1] * (1 - t)];
        if (o.scale && m.s.scale != null) m.s.scale = lerp(o.scale, 1, t);
      });
    });
  };
  A.fadeOut = function (x, o) {
    o = o || {};
    return many(x, function (m) {
      var a0, from;
      return anim(o, function () { a0 = m.s.opacity; from = m.s.pos ? m.s.pos.slice() : null; }, function (t) {
        m.s.opacity = a0 * (1 - t);
        if (o.shift && from) m.s.pos = [from[0] + o.shift[0] * t, from[1] + o.shift[1] * t];
      });
    });
  };
  /* Hiện ngay, không hoạt ảnh */
  A.show = function (x, o) { return A.fadeIn.call(this, x, Object.assign({}, o || {}, { dur: 0 })); };
  A.hide = function (x, o) { return A.fadeOut.call(this, x, Object.assign({}, o || {}, { dur: 0 })); };
  /* Nội suy các thuộc tính trạng thái: màu (color, fill), độ dày (width), độ mờ (opacity, fillOpacity), pts, pos, v (biến số)… */
  A.set = function (x, props, o) {
    /* Cho phép viết gộp S.set(v, { v: 5, dur: 2, delay: 1, ease: 'inOut' }): tách thời lượng, độ trễ, nhịp khỏi các thuộc tính cần đổi */
    if (props && ('dur' in props || 'delay' in props || 'ease' in props)) {
      var q = {}, tm = {};
      for (var n in props) (n === 'dur' || n === 'delay' || n === 'ease' ? tm : q)[n] = props[n];
      props = q; o = Object.assign(tm, o || {});
    }
    return many(x, function (m) {
      var from = {};
      return anim(o, function () { for (var k in props) from[k] = clone(m.s[k]); }, function (t) {
        for (var k in props) m.s[k] = lerpVal(from[k], props[k], t);
      });
    });
  };
  A.to = A.set;
  /* Biến hình: đổi các điểm của hình thành hình mới (pts hoặc một hình khác) */
  A.transform = function (m, target, o) {
    var pts = isObj(target) ? target.s.pts : target;
    return this.set(m, { pts: pts }, o)[0];
  };
  A.move = function (x, to, o) { return this.set(x, { pos: to }, o); };
  A.shift = function (x, d, o) {
    return many(x, function (m) {
      var f;
      return anim(o, function () { f = clone(m.s.pos || m.s.pts); }, function (t) {
        if (m.s.pos) m.s.pos = [f[0] + d[0] * t, f[1] + d[1] * t];
        else m.s.pts = f.map(function (p) { return [p[0] + d[0] * t, p[1] + d[1] * t]; });
      });
    });
  };
  /* Quay quanh tâm c một góc (độ), dọc cung tròn */
  A.rotate = function (x, deg, c, o) {
    return many(x, function (m) {
      var f;
      return anim(o, function () { f = clone(m.s.pos || m.s.pts); }, function (t) {
        var a = deg * Math.PI / 180 * t, cc = P(c);
        if (m.s.pos) m.s.pos = rot(f, cc, a); else m.s.pts = f.map(function (p) { return rot(p, cc, a); });
      });
    });
  };
  /* Phóng to/thu nhỏ quanh tâm c với tỉ số k (phép vị tự) */
  A.scale = function (x, k, c, o) {
    return many(x, function (m) {
      var f;
      return anim(o, function () { f = clone(m.s.pos || m.s.pts); }, function (t) {
        var kk = lerp(1, k, t), cc = P(c);
        var g = function (p) { return [cc[0] + (p[0] - cc[0]) * kk, cc[1] + (p[1] - cc[1]) * kk]; };
        if (m.s.pos) m.s.pos = g(f); else m.s.pts = f.map(g);
      });
    });
  };
  /* Nhấn mạnh: phóng nhẹ và đổi sang màu vàng rồi trở lại */
  A.indicate = function (x, o) {
    o = Object.assign({ dur: 0.9, ease: 'linear' }, o || {});
    var col = o.color || K.yellow;
    return many(x, function (m) {
      var c0, w0, sc0;
      return anim(o, function () { c0 = m.s.color; w0 = m.s.width; sc0 = m.s.scale; }, function (t) {
        var k = Math.sin(Math.PI * t);
        m.s.color = lerpColor(c0, col, k);
        if (m.s.scale != null) m.s.scale = sc0 * (1 + (m.type === 'path' ? 0.6 : 0.3) * k);
      });
    });
  };
  /* Đổi nội dung công thức (mờ đi – hiện lại) */
  A.retex = function (m, s, o) {
    var old;
    return anim(Object.assign({ dur: 0.7 }, o || {}), function () { old = m.s.tex; }, function (t) {
      m.s.tex = t < 0.5 ? old : s; m.s.opacity = t >= 1 ? 1 : Math.max(0.05, Math.abs(1 - 2 * t));
    });
  };
  /* Hoạt ảnh tùy ý: f(t) với t từ 0 đến 1 (phải đặt GIÁ TRỊ TUYỆT ĐỐI, không cộng dồn) */
  A.tween = function (f, o) { return anim(o, function () {}, f); };
  A.wait = function (sec) { return anim({ dur: sec }, function () {}, function () {}); };
  /* Lệch nhịp: các hoạt ảnh bắt đầu cách nhau gap giây */
  A.lag = function (list, gap, delay) { if (delay && typeof delay === 'object') delay = delay.delay; list = flat(list); list.forEach(function (a, i) { a.delay = (a.delay || 0) + (delay || 0) + i * (gap == null ? 0.25 : gap); }); return list; };
  /* Một bước: phụ đề + các hoạt ảnh chạy cùng lúc. o: {wait: giây dừng thêm, speak: lời đọc riêng} */
  A.step = function (text, anims, o) {
    o = o || {};
    this.scene.steps.push({ text: text, anims: flat(anims || []), wait: o.wait, speak: o.speak });
  };

  /* ---------- gắn vào trang ---------- */
  function mount() {
    if (!document.getElementById('anim-css')) { var st = document.createElement('style'); st.id = 'anim-css'; st.textContent = CSS; document.head.appendChild(st); }
    [].forEach.call(document.querySelectorAll('[data-anim]'), function (el) {
      var d = registry[el.getAttribute('data-anim')];
      if (!d || el.getAttribute('data-mounted')) return;
      el.setAttribute('data-mounted', '1');
      try { el.__scene = new Scene(el, d); }
      catch (e) { el.innerHTML = '<div style="padding:1rem">Không tải được hoạt hình: ' + e.message + '</div>'; console.error(e); }
    });
  }
  window.GeoAnim = { register: function (name, def) { registry[name] = def; }, K: K, mount: mount, _registry: registry };
  /* Gọi mount nhiều lần vẫn an toàn (data-mounted). Cần cả DOMContentLoaded: script defer chạy lúc readyState = 'interactive', cảnh có thể chưa tải xong. */
  if (document.readyState !== 'complete') { document.addEventListener('DOMContentLoaded', mount); window.addEventListener('load', mount); } else setTimeout(mount, 0);
})();
