/* code-lab.js — sửa và chạy mã Python ngay trên trang (Pyodide tải từ CDN khi bấm "Chạy" lần đầu, cần mạng),
   chấm bài tự viết mã, và widget "tung_buoc" (xem chương trình chạy từng dòng, dữ liệu có sẵn, không cần mạng). */
(function () {
  'use strict';
  var CDN = 'https://cdn.jsdelivr.net/pyodide/v0.29.0/full/';
  var worker = null, ready = false, jobs = {}, nid = 0;
  /* Chạy trong Web Worker: vòng lặp vô hạn không làm treo trang. */
  var WSRC = 'var P;importScripts("' + CDN + 'pyodide.js");' +
    'var L=loadPyodide({indexURL:"' + CDN + '"}).then(function(p){P=p;postMessage({ready:1})},function(e){postMessage({fail:String(e)})});' +
    'onmessage=function(ev){L.then(function(){var d=ev.data,out=[],n=0;' +
    'P.setStdout({batched:function(s){if(n++<2000)out.push(s)}});P.setStderr({batched:function(s){out.push(s)}});' +
    'var g=P.toPy({__name__:"__main__"});var r={id:d.id};' +
    'try{P.runPython(d.code,{globals:g,filename:"<ma>"});if(d.tests){r.stage="test";P.runPython(d.tests,{globals:g,filename:"<cham>"})}r.ok=true}' +
    'catch(e){r.ok=false;r.err=String(e.message||e)}r.out=out.join("\\n");g.destroy();postMessage(r)})}';
  function boot() {
    if (worker) return;
    worker = new Worker(URL.createObjectURL(new Blob([WSRC], { type: 'text/javascript' })));
    worker.onmessage = function (e) {
      var d = e.data;
      if (d.ready) { ready = true; for (var k in jobs) arm(jobs[k]); return; }
      if (d.fail) { fail('Không tải được Python. Hãy kiểm tra kết nối mạng.'); return; }
      var j = jobs[d.id]; if (!j) return; delete jobs[d.id]; clearTimeout(j.timer); j.done(d);
    };
    worker.onerror = function () { fail('Không tải được Python. Lần chạy đầu cần có mạng.'); };
  }
  function fail(msg) { var js = jobs; jobs = {}; if (worker) worker.terminate(); worker = null; ready = false; for (var k in js) { clearTimeout(js[k].timer); js[k].done({ ok: false, sys: msg, out: '' }); } }
  function arm(j) { j.wait && j.wait('Đang chạy…'); j.timer = setTimeout(function () { fail('Chương trình chạy quá 8 giây nên đã bị dừng (có thể do vòng lặp vô hạn).'); }, 8000); }
  function exec(code, tests, wait, done) {
    boot(); var j = { wait: wait, done: done }, id = ++nid; jobs[id] = j;
    if (ready) arm(j); else wait('Đang tải Python (lần đầu mất vài giây)…');
    worker.postMessage({ id: id, code: code, tests: tests || '' });
  }
  /* Rút gọn traceback: số dòng trong mã của người học và dòng lỗi cuối. */
  function shortErr(s) {
    var ls = s.trim().split('\n'), last = '', line = '';
    ls.forEach(function (l) { var m = l.match(/File "<ma>", line (\d+)/); if (m) line = m[1]; });
    for (var i = ls.length - 1; i >= 0; i--) if (/^[\w.]+(Error|Exception|Interrupt|Iteration|Exit|Warning)?\b(:|$)/.test(ls[i])) { last = ls.slice(i).join('\n'); break; }
    return (line ? 'Dòng ' + line + ' → ' : '') + (last || ls[ls.length - 1]);
  }
  function h(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function button(bar, t, f, c) { var b = h('button', c, t); b.type = 'button'; b.addEventListener('click', f); bar.appendChild(b); return b; }
  function editor(pre) {
    var orig = pre.textContent, ta = null;
    return {
      open: function (focus) {
        if (ta) return; ta = h('textarea', 'py-edit'); ta.value = orig; ta.spellcheck = false; ta.setAttribute('aria-label', 'Soạn mã Python'); ta.setAttribute('autocapitalize', 'off');
        ta.rows = Math.max(4, orig.split('\n').length + 1); pre.hidden = true; pre.style.display = 'none'; pre.after(ta); if (focus) ta.focus();
        ta.addEventListener('keydown', function (e) {
          if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); ta.setRangeText('    ', ta.selectionStart, ta.selectionEnd, 'end'); }
          if (e.key === 'Escape') ta.blur();
          if (e.key === 'Enter' && !e.ctrlKey) {        // tự thụt dòng
            var s = ta.value.slice(0, ta.selectionStart), l = s.slice(s.lastIndexOf('\n') + 1), ind = l.match(/^ */)[0] + (/:\s*(#.*)?$/.test(l) ? '    ' : '');
            e.preventDefault(); ta.setRangeText('\n' + ind, ta.selectionStart, ta.selectionEnd, 'end');
          }
          if (e.key === 'Enter' && e.ctrlKey) { e.preventDefault(); ta.dispatchEvent(new CustomEvent('run', { bubbles: true })); }
        });
      },
      reset: function () { if (ta) ta.value = orig; },
      get: function () { return ta ? ta.value : orig; }
    };
  }
  function outbox(box) {
    var pre = box.querySelector('pre');
    return function (r) {
      box.hidden = false; pre.textContent = '';
      if (typeof r === 'string') { pre.textContent = r; return; }
      pre.textContent = r.out || '';
      if (!r.ok) pre.appendChild(h('span', 'err', (r.out ? '\n' : '') + (r.sys || shortErr(r.err))));
      else if (!r.out) pre.textContent = '(chạy xong, không in gì)';
    };
  }
  function setupBlocks() {
    [].forEach.call(document.querySelectorAll('[data-py]'), function (el) {
      var bar = el.querySelector('.py-bar'), ed = editor(el.querySelector('.py-src')), ob = el.querySelector('.py-out'), show = outbox(ob), orig = ob.innerHTML, hid = ob.hidden;
      function go() { bRun.disabled = true; exec(ed.get(), '', show, function (r) { bRun.disabled = false; show(r); }); }
      var bRun = button(bar, '▶ Chạy', go, 'go');
      button(bar, 'Sửa mã', function () { ed.open(true); });
      button(bar, 'Đặt lại', function () { ed.reset(); ob.innerHTML = orig; ob.hidden = hid; show = outbox(ob); });
      button(bar, 'Chép', function (e) { var b = e.target; if (navigator.clipboard) navigator.clipboard.writeText(ed.get()).then(function () { b.textContent = 'Đã chép'; setTimeout(function () { b.textContent = 'Chép'; }, 1200); }); });
      el.addEventListener('run', go);
    });
  }
  function setupTasks() {
    [].forEach.call(document.querySelectorAll('[data-pytask]'), function (el) {
      var pre = el.querySelector('.py-src'), ed = editor(pre), t = document.createElement('textarea');
      t.innerHTML = el.querySelector('.py-tests').textContent; var tests = t.value;
      var wrap = h('div', 'py'), bar = h('div', 'py-bar'); bar.appendChild(h('span', 'py-name', 'Mã của bạn (Ctrl + Enter để chấm)'));
      pre.before(wrap); wrap.appendChild(bar); wrap.appendChild(pre);
      var ob = h('div', 'py-out'); ob.hidden = true; ob.appendChild(h('span', 'py-lab', 'Kết quả')); ob.appendChild(h('pre')); wrap.appendChild(ob);
      var show = outbox(ob), v = h('p', 'py-verdict'); v.setAttribute('aria-live', 'polite'); wrap.after(v); ed.open(false);
      function run(grade) {
        bs.forEach(function (b) { b.disabled = true; }); v.textContent = '';
        exec(ed.get(), grade ? tests : '', show, function (r) {
          bs.forEach(function (b) { b.disabled = false; });
          if (!grade || r.sys || (!r.ok && r.stage !== 'test')) { show(r); return; }
          show({ ok: true, out: r.out });
          v.className = 'py-verdict ' + (r.ok ? 'ok' : 'bad');
          v.textContent = r.ok ? '✔ Đạt! Mã của bạn qua hết các phép thử.' : '✘ Chưa đạt: ' + shortErr(r.err).replace(/^AssertionError: /, '');
        });
      }
      var bs = [button(bar, '✔ Chấm bài', function () { run(true); }, 'go'), button(bar, '▶ Chạy', function () { run(false); })];
      button(bar, 'Đặt lại', function () { ed.reset(); ob.hidden = true; v.textContent = ''; });
      wrap.addEventListener('run', function () { run(true); });
    });
  }

  /* ================= Chạy từng bước ================= */
  var COL = ['#1f6feb', '#c2410c', '#15803d', '#9333ea', '#be185d', '#0e7490', '#a16207', '#dc2626'];
  var DARK = ['#6cb0ff', '#ff9a5c', '#56d06f', '#c9a4ff', '#ff8cc6', '#4fd3e8', '#e5c04b', '#ff8080'];
  function col(k) { return (document.documentElement.getAttribute('data-theme') === 'dark' ? DARK : COL)[(k - 1) % 8]; }
  var KIND = { list: 'danh sách', dict: 'từ điển', tuple: 'bộ', set: 'tập hợp' };
  if (window.GeoWidget) GeoWidget.register('tung_buoc', function (ui, el) {
    var D = JSON.parse(el.querySelector('script').textContent), i = 0, timer = 0, N = D.steps.length;
    var root = h('div', 'tb'); ui.stage.appendChild(root);
    var ctl = h('div', 'tb-ctl'); root.appendChild(ctl);
    button(ctl, '⏮', function () { stop(); go(0); }, 'btn secondary').title = 'Về đầu';
    button(ctl, '◀ Lùi', function () { stop(); go(i - 1); }, 'btn secondary');
    button(ctl, 'Tiếp ▶', function () { stop(); go(i + 1); }, 'btn');
    var bp = button(ctl, 'Tự chạy', function () { if (timer) stop(); else { if (i >= N - 1) go(0); bp.textContent = 'Dừng'; timer = setInterval(function () { if (i >= N - 1) stop(); else go(i + 1); }, 1500); } }, 'btn secondary');
    var rg = h('input'); rg.type = 'range'; rg.min = 0; rg.max = N - 1; rg.value = 0; rg.setAttribute('aria-label', 'Bước'); rg.addEventListener('input', function () { stop(); go(+rg.value); }); ctl.appendChild(rg);
    var cnt = h('span'); ctl.appendChild(cnt);
    var note = h('div', 'tb-note'); note.setAttribute('aria-live', 'polite'); root.appendChild(note);
    var grid = h('div', 'tb-grid'); root.appendChild(grid);
    var left = h('div'), code = h('div', 'tb-code'); left.appendChild(code); grid.appendChild(left);
    var rows = D.src.map(function (s, k) { var d = h('div'); d.innerHTML = '<i>' + (k + 1) + '</i>' + (s || ' '); code.appendChild(d); return d; });
    var out = h('div', 'py-out tb-out'); out.appendChild(h('span', 'py-lab', 'Màn hình in ra')); var op = h('pre'); out.appendChild(op); left.appendChild(out);
    var mem = h('div', 'tb-mem'); grid.appendChild(mem);
    function stop() { clearInterval(timer); timer = 0; bp.textContent = 'Tự chạy'; }
    function kv(p, k, v, isNew) {
      var d = h('div', 'tb-kv' + (isNew ? ' new' : '')); d.appendChild(h('span', null, k)); var s;
      if (v && v.r) { s = h('span', 'tb-ref', '● #' + v.r); s.style.setProperty('--oc', col(v.r)); s.dataset.ref = v.r; }
      else s = h('span', v === 'phương thức' || v === 'property' ? 'tb-dim' : null, v);
      d.appendChild(s); p.appendChild(d);
    }
    function find(list, k) { for (var q = 0; q < (list || []).length; q++) if (list[q][0] === k) return JSON.stringify(list[q][1]); }
    function go(n) {
      i = Math.max(0, Math.min(N - 1, n)); var s = D.steps[i], p = D.steps[i - 1] || { f: [], h: {} };
      rg.value = i; cnt.textContent = (i + 1) + ' / ' + N;
      rows.forEach(function (r, k) { r.classList.toggle('cur', k + 1 === s.l); });
      var r = rows[s.l - 1]; if (r) { var a = r.offsetTop - code.offsetTop; if (code.scrollHeight > code.clientHeight) code.scrollTop = a - code.clientHeight / 2; }
      var rv = 'r' in s ? (s.r && s.r.r ? 'đối tượng #' + s.r.r : s.r) : null;
      if (s.l === 0) note.innerHTML = '<b>Chương trình kết thúc.</b>';
      else if (rv !== null) { note.textContent = 'Hàm kết thúc' + (rv === 'None' ? ', quay về nơi đã gọi nó.' : ' và trả về ' + rv + '.'); }
      else { note.innerHTML = '<b>Sắp chạy dòng ' + s.l + '.</b> '; if (D.notes[s.l]) note.appendChild(document.createTextNode(D.notes[s.l])); }
      op.textContent = s.o;
      mem.textContent = ''; var c1 = h('div'), c2 = h('div'); c1.appendChild(h('h4', null, 'Biến')); c2.appendChild(h('h4', null, 'Lớp và đối tượng'));
      s.f.forEach(function (f, q) {
        var b = h('div', 'tb-fr' + (q === s.f.length - 1 ? ' top' : '')); b.appendChild(h('b', null, f[0]));
        var old = p.f[q] && p.f[q][0] === f[0] ? p.f[q][1] : [];
        f[1].forEach(function (x) { kv(b, x[0], x[1], i > 0 && find(old, x[0]) !== JSON.stringify(x[1])); }); c1.appendChild(b);
      });
      Object.keys(s.h).sort(function (a, b) { return a - b; }).forEach(function (k) {
        var o = s.h[k], b = h('div', 'tb-ob k-' + o[0]); b.style.setProperty('--oc', col(+k)); b.dataset.id = k;
        b.appendChild(h('b', null, '#' + k + ' ' + (o[0] === 'class' ? 'lớp ' + o[1] : o[0] === 'obj' ? 'đối tượng ' + o[1] : KIND[o[0]] || o[0])));
        var old = (p.h[k] || [0, 0, []])[2]; o[2].forEach(function (x) { kv(b, x[0], x[1], i > 0 && find(old, x[0]) !== JSON.stringify(x[1])); }); c2.appendChild(b);
      });
      if (!Object.keys(s.h).length) c2.appendChild(h('div', 'ctl-note', '(chưa có)'));
      mem.appendChild(c1); mem.appendChild(c2); arrows();
    }
    function arrows() {
      var old = mem.querySelector('svg'); if (old) old.remove();
      var NS = 'http://www.w3.org/2000/svg', sv = document.createElementNS(NS, 'svg'), R = mem.getBoundingClientRect(); if (!R.width) return;
      [].forEach.call(mem.querySelectorAll('.tb-fr [data-ref]'), function (a) {
        var t = mem.querySelector('.tb-ob[data-id="' + a.dataset.ref + '"]'); if (!t) return;
        var A = a.getBoundingClientRect(), T = t.getBoundingClientRect(), x1 = A.right - R.left + 3, y1 = A.top + A.height / 2 - R.top, x2 = T.left - R.left - 2, y2 = T.top - R.top + 12;
        var c = col(+a.dataset.ref), q = document.createElementNS(NS, 'path'); q.setAttribute('d', 'M' + x1 + ' ' + y1 + ' C' + (x1 + 22) + ' ' + y1 + ' ' + (x2 - 22) + ' ' + y2 + ' ' + (x2 - 6) + ' ' + y2);
        q.setAttribute('fill', 'none'); q.setAttribute('stroke', c); q.setAttribute('stroke-width', 2); sv.appendChild(q);
        var m = document.createElementNS(NS, 'path'); m.setAttribute('d', 'M' + (x2 - 8) + ' ' + (y2 - 5) + ' L' + x2 + ' ' + y2 + ' L' + (x2 - 8) + ' ' + (y2 + 5) + 'Z'); m.setAttribute('fill', c); sv.appendChild(m);
      });
      mem.appendChild(sv);
    }
    if ('ResizeObserver' in window) new ResizeObserver(arrows).observe(root);
    new MutationObserver(function () { go(i); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    var m0 = /[?&]buoc=(\d+)/.exec(location.search); go(m0 ? +m0[1] : 0);
  });
  document.addEventListener('DOMContentLoaded', function () { setupBlocks(); setupTasks(); });
})();
