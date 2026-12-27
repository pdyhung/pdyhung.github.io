/* web-lab.js — phòng thực hành của sách: sửa và chạy HTML, CSS, JavaScript (không cần mạng), PHP và SQL (tải máy chạy từ CDN, cần mạng).
   Cùng tệp này được dùng lúc dựng sách để lấy kết quả thật của từng đoạn mã. */
(function () {
  'use strict';
  var CDN_PHP = 'https://cdn.jsdelivr.net/npm/php-wasm@0.2.0/PhpWeb.mjs', CDN_SQL = 'https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/';
  function h(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function b64(s) { return btoa(unescape(encodeURIComponent(s))); }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function ext(n) { return (n.split('?')[0].match(/\.(\w+)$/) || [0, 'txt'])[1].toLowerCase(); }
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }

  /* ================= Tô màu cú pháp ================= */
  function scan(s, rules) {           // rules: [[regex dính (y), lớp | hàm]]
    var i = 0, o = '', plain = '';
    function flush() { o += esc(plain); plain = ''; }
    outer: while (i < s.length) {
      for (var k = 0; k < rules.length; k++) {
        var r = rules[k][0]; r.lastIndex = i; var m = r.exec(s);
        if (m && m[0]) { flush(); o += typeof rules[k][1] === 'function' ? rules[k][1](m) : rules[k][1] ? '<span class="h' + rules[k][1] + '">' + esc(m[0]) + '</span>' : esc(m[0]); i += m[0].length; continue outer; }
      }
      plain += s[i++];
    }
    flush(); return o;
  }
  var JSK = /^(var|let|const|function|return|if|else|for|while|do|switch|case|break|default|continue|new|of|in|typeof|true|false|null|undefined|this|try|catch|finally|throw|class|extends|async|await)$/;
  var PHK = /^(echo|print|function|return|if|else|elseif|for|foreach|as|while|do|switch|case|break|default|continue|new|true|false|null|class|public|private|try|catch|finally|throw|require|require_once|include|include_once|exit|die|isset|empty|unset|array|int|float|string|bool|void|global|use|fn|and|or)$/i;
  var SQK = /^(select|from|where|and|or|not|null|insert|into|values|update|set|delete|create|table|database|drop|alter|add|column|primary|key|auto_increment|unique|default|order|by|asc|desc|limit|group|having|count|sum|avg|min|max|as|like|between|in|is|join|inner|left|on|foreign|references|if|exists|int|varchar|char|float|date|datetime|text|decimal|boolean|current_timestamp|now|use|describe|show|tables|distinct|charset|engine|round)$/i;
  function word(K) { return function (m) { var w = m[1], call = m[2]; return (K.test(w) ? '<span class="hk">' + w + '</span>' : call !== undefined ? '<span class="hf">' + w + '</span>' : w) + (call || ''); }; }
  var HL = {
    js: function (s) { return scan(s, [[/\/\/[^\n]*|\/\*[\s\S]*?\*\//y, 'c'], [/`(?:\\[\s\S]|[^`\\])*`|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/y, 's'], [/\/(?![\/*\s])(?:\\.|\[(?:\\.|[^\]\n])*\]|[^\/\n\\])+\/[gimsuy]*(?=\s*[.,;)\n]|$)/y, 's'], [/\b\d+(?:\.\d+)?\b/y, 'n'], [/([A-Za-z_$À-ỹ][\w$À-ỹ]*)(\s*(?=\())?/y, word(JSK)]]); },
    css: function (s) { return scan(s, [[/\/\*[\s\S]*?\*\//y, 'c'], [/@[\w-]+/y, 'k'], [/([\w-]+)(\s*:)(?=[^{}]*[;}])/y, function (m) { return '<span class="hn">' + m[1] + '</span>' + m[2]; }], [/"[^"\n]*"|'[^'\n]*'/y, 's'], [/#[0-9a-fA-F]{3,8}\b(?=[^{}]*[;}])/y, 's'], [/\b\d+(?:\.\d+)?(?:px|em|rem|%|vh|vw|fr|s|deg)?/y, 'm'], [/[.#]?[A-Za-z][\w-]*(?=[^{};]*\{)/y, 'f']]); },
    sql: function (s) { return scan(s, [[/--[^\n]*|#[^\n]*|\/\*[\s\S]*?\*\//y, 'c'], [/'(?:''|[^'])*'|"[^"]*"/y, 's'], [/\b\d+(?:\.\d+)?\b/y, 'n'], [/([A-Za-z_]\w*)(\s*(?=\())?/y, function (m) { return SQK.test(m[1]) ? '<span class="hk">' + m[1] + '</span>' + (m[2] || '') : m[0]; }]]); },
    phpin: function (s) { return scan(s, [[/\/\/[^\n]*|#[^\n]*|\/\*[\s\S]*?\*\//y, 'c'], [/<\?(?:php|=)|\?>/y, 'd'], [/"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'/y, 's'], [/\$\w+/y, 'm'], [/\b\d+(?:\.\d+)?\b/y, 'n'], [/([A-Za-z_]\w*)(\s*(?=\())?/y, word(PHK)]]); },
    html: function (s) {
      return scan(s, [[/<!--[\s\S]*?-->/y, 'c'], [/<\?(?:php|=)[\s\S]*?(?:\?>|$)/y, function (m) { return HL.phpin(m[0]); }], [/<!DOCTYPE[^>]*>/iy, 'c'],
        [/(<style[^>]*>)([\s\S]*?)(?=<\/style>)/iy, function (m) { return tag(m[1]) + HL.css(m[2]); }], [/(<script[^>]*>)([\s\S]*?)(?=<\/script>)/iy, function (m) { return tag(m[1]) + HL.js(m[2]); }],
        [/<\/?[A-Za-z](?:<\?[\s\S]*?\?>|"[^"]*"|'[^']*'|[^>"'])*>/y, function (m) { return tag(m[0]); }], [/&#?\w+;/y, 'n']]);
    }
  };
  function tag(s) { return scan(s, [[/<\?(?:php|=)[\s\S]*?\?>/y, function (m) { return HL.phpin(m[0]); }], [/<\/?[\w-]+/y, 'k'], [/\/?>/y, 'k'], [/"[^"<]*"|'[^'<]*'/y, 's'], [/[\w-]+(?==)/y, 'n']]); }
  HL.php = HL.html;
  function hl(s, lang) { return HL[lang] ? HL[lang](s) : esc(s); }

  /* ================= Ô soạn mã ================= */
  function editor(code, lang, onInput, onRun) {
    var box = h('div', 'ed'), pre = h('pre'), ta = h('textarea'); pre.setAttribute('aria-hidden', 'true');
    ta.value = code; ta.spellcheck = false; ta.setAttribute('autocapitalize', 'off'); ta.setAttribute('autocomplete', 'off'); ta.setAttribute('wrap', 'off'); ta.setAttribute('aria-label', 'Soạn mã ' + lang);
    box.appendChild(pre); box.appendChild(ta);
    function paint() {
      pre.innerHTML = hl(ta.value, lang) + '\n'; var w = 0; ta.value.split('\n').forEach(function (l) { w = Math.max(w, l.replace(/\t/g, '    ').length); });
      box.style.setProperty('--w', (w + 3) + 'ch');
    }
    ta.addEventListener('input', function () { paint(); onInput && onInput(ta.value); });
    ta.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { ta.blur(); return; }
      if (e.key === 'Enter' && e.ctrlKey) { e.preventDefault(); onRun && onRun(); return; }
      var ins = null;
      if (e.key === 'Tab' && !e.shiftKey) ins = '  ';
      if (e.key === 'Enter') { var s = ta.value.slice(0, ta.selectionStart), l = s.slice(s.lastIndexOf('\n') + 1); ins = '\n' + l.match(/^ */)[0] + (/[{(\[]\s*$/.test(l) ? '  ' : ''); }
      if (ins !== null) { e.preventDefault(); ta.setRangeText(ins, ta.selectionStart, ta.selectionEnd, 'end'); paint(); onInput && onInput(ta.value); }
    });
    paint();
    return { el: box, get: function () { return ta.value; }, set: function (v) { ta.value = v; paint(); }, orig: code };
  }
  function button(bar, t, f, c) { var b = h('button', c, t); b.type = 'button'; b.addEventListener('click', function () { f(b); }); bar.appendChild(b); return b; }
  function copyBtn(bar, get) { button(bar, 'Chép', function (b) { if (navigator.clipboard) navigator.clipboard.writeText(get()).then(function () { b.textContent = 'Đã chép'; setTimeout(function () { b.textContent = 'Chép'; }, 1200); }); }); }

  /* ================= In giá trị như bảng Console ================= */
  function fmt(v, d) {
    if (typeof v === 'string') return d ? "'" + v + "'" : v;
    if (typeof v === 'function') return 'ƒ ' + (v.name || '') + '()';
    if (v === null || typeof v !== 'object') return Object.is(v, -0) ? '-0' : String(v);
    if (v instanceof Error) return String(v);
    if (v.nodeType === 1) return '<' + v.tagName.toLowerCase() + (v.id ? ' id="' + v.id + '"' : '') + '>';
    if (v instanceof Date) return v.toString();
    if (d > 3) return '…';
    if (Array.isArray(v)) return '[' + v.map(function (x) { return fmt(x, (d || 0) + 1); }).join(', ') + ']';
    if (typeof v.length === 'number' && typeof v.item === 'function') return Object.prototype.toString.call(v).slice(8, -1) + '(' + v.length + ')';
    return '{' + Object.keys(v).map(function (k) { return k + ': ' + fmt(v[k], (d || 0) + 1); }).join(', ') + '}';
  }

  /* ================= Chạy JavaScript thuần (Web Worker, có hẹn giờ) ================= */
  function WK() {
    onmessage = function (ev) {
      var d = ev.data, n = 0, r = { ok: true };
      function out() { if (n++ < 400) postMessage({ log: [].map.call(arguments, function (x) { return fmt(x); }).join(' ') }); }
      console.log = console.info = console.warn = console.error = out; self.alert = function (m) { out('🔔 alert: ' + m); };
      function kt(c, m) { if (!c) { var e = new Error(m); e.kt = 1; throw e; } }
      try { new Function('kt', d.code + '\n;' + (d.tests || ''))(kt); }
      catch (e) { r.ok = false; r.kt = !!e.kt; r.err = e.kt ? e.message : String(e); var m = /<anonymous>:(\d+):\d+/.exec(e.stack || ''); if (m && !e.kt) r.line = m[1] - 2; }
      setTimeout(function () { postMessage({ done: r }); }, 30);
    };
  }
  function runJs(code, tests) {
    return new Promise(function (ok) {
      var w = new Worker(URL.createObjectURL(new Blob([fmt.toString() + ';(' + WK.toString() + ')()'], { type: 'text/javascript' }))), out = [];
      var t = setTimeout(function () { w.terminate(); ok({ ok: false, out: out.slice(0, 40).join('\n'), err: 'Chương trình chạy quá 3 giây nên đã bị dừng (có thể do vòng lặp vô hạn).' }); }, 3000);
      w.onmessage = function (e) { if ('log' in e.data) { out.push(e.data.log); return; } clearTimeout(t); w.terminate(); var r = e.data.done; r.out = out.join('\n'); ok(r); };
      w.postMessage({ code: code, tests: tests });
    });
  }

  /* ================= SQL: SQLite đóng vai MySQL ================= */
  var sqlP = null;
  function bootSql() {
    if (!sqlP) sqlP = new Promise(function (ok, bad) {
      var s = document.createElement('script'); s.src = CDN_SQL + 'sql-wasm.js';
      s.onload = function () { window.initSqlJs({ locateFile: function (f) { return CDN_SQL + f; } }).then(ok, bad); };
      s.onerror = function () { bad(new Error('Không tải được máy chạy SQL. Hãy kiểm tra kết nối mạng.')); }; document.head.appendChild(s);
    }).catch(function (e) { sqlP = null; throw e; });
    return sqlP;
  }
  function splitSql(s) {
    var o = [], cur = '', re = /--[^\n]*|#[^\n]*|\/\*[\s\S]*?\*\/|'(?:''|[^'])*'|"[^"]*"|;|[\s\S]/g, m;
    while ((m = re.exec(s))) { if (m[0] === ';') { o.push(cur); cur = ''; } else if (/^(--|#|\/\*)/.test(m[0])) cur += ' '; else cur += m[0]; }
    o.push(cur); return o.map(function (x) { return x.trim(); }).filter(Boolean);
  }
  function lite(q) {                    // đổi cú pháp MySQL thường gặp sang SQLite
    var m;
    if (/^(use|create\s+database|set\s+names|drop\s+database)\b/i.test(q)) return { noop: 1 };
    if (/^show\s+tables/i.test(q)) return { q: "SELECT name AS Tables_in_sao_mai FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name" };
    if ((m = /^(?:describe|desc)\s+`?(\w+)/i.exec(q))) return { desc: m[1] };
    q = q.replace(/^truncate(\s+table)?/i, 'DELETE FROM');
    if (/^create\s+table/i.test(q)) {
      if (/auto_increment/i.test(q)) q = q.replace(/,\s*primary\s+key\s*\(\s*`?\w+`?\s*\)/i, '');
      q = q.replace(/(\(|,)(\s*)(`?\w+`?)\s+(?:big)?int(?:eger)?(?:\(\d+\))?[^,]*?auto_increment[^,)]*/i, '$1$2$3 INTEGER PRIMARY KEY AUTOINCREMENT')
        .replace(/\)\s*(engine|default\s+charset|charset|character\s+set)[^)]*$/i, ')').replace(/\bunsigned\b/ig, '').replace(/\benum\s*\([^)]*\)/ig, 'TEXT').replace(/\b(var)?char\s*\(\d+\)/ig, '$& COLLATE NOCASE');
    }
    return { q: q.replace(/\bnow\(\)/ig, "datetime('now','localtime')") };
  }
  function myErr(e, q) {
    var s = e.message || String(e), m;
    if ((m = /no such table: (\w+)/.exec(s))) return "Table 'sao_mai." + m[1] + "' doesn't exist";
    if ((m = /no such column: "?([\w.]+)/.exec(s))) return "Unknown column '" + m[1] + "' in 'field list'";
    if ((m = /has no column named (\w+)/.exec(s))) return "Unknown column '" + m[1] + "' in 'field list'";
    if ((m = /UNIQUE constraint failed: (\w+)\.(\w+)/.exec(s))) return "Duplicate entry for key '" + m[1] + '.' + (m[2] === 'id' ? 'PRIMARY' : m[2]) + "'";
    if ((m = /NOT NULL constraint failed: \w+\.(\w+)/.exec(s))) return "Column '" + m[1] + "' cannot be null";
    if ((m = /table "?(\w+)"? already exists/.exec(s))) return "Table '" + m[1] + "' already exists";
    if ((m = /near "([^"]*)": syntax error/.exec(s))) return "You have an error in your SQL syntax; check the manual that corresponds to your MySQL server version for the right syntax to use near '" + q.slice(nearAt(q, m[1])).slice(0, 40) + "'";
    if (/incomplete input|unrecognized token/.test(s)) return 'You have an error in your SQL syntax; check the manual that corresponds to your MySQL server version';
    if (/\d+ values for \d+ columns/.test(s)) return "Column count doesn't match value count at row 1";
    if (/FOREIGN KEY constraint failed/.test(s)) return 'Cannot add or update a child row: a foreign key constraint fails';
    return s;
  }
  function nearAt(q, w) { var m = w === ')' && /,\s*(?=\))/.exec(q); return m ? m.index + m[0].length : Math.max(0, q.indexOf(w)); }   // SQLite không cho vị trí lỗi: thừa dấu phẩy trước ngoặc đóng là trường hợp hay gặp
  function q1(db, q, params) {
    var t = lite(q); if (t.noop) return { cols: [], rows: [], aff: 0, id: 0 };
    if (t.desc) {
      var inf = db.exec('PRAGMA table_info(' + t.desc + ')')[0]; if (!inf) throw new Error('no such table: ' + t.desc);
      var ai = /autoincrement/i.test(db.exec("SELECT sql FROM sqlite_master WHERE name='" + t.desc + "'")[0].values[0][0]);
      return { cols: ['Field', 'Type', 'Null', 'Key', 'Default', 'Extra'], rows: inf.values.map(function (r) { return [r[1], /^int/i.test(r[2]) ? 'int(11)' : r[2].toLowerCase(), r[3] || r[5] ? 'NO' : 'YES', r[5] ? 'PRI' : '', r[4], r[5] && ai ? 'auto_increment' : '']; }), aff: 0, id: 0 };
    }
    var s = db.prepare(t.q), rows = [], cols; try { if (params && params.length) s.bind(params); while (s.step()) rows.push(s.get()); cols = s.getColumnNames(); } finally { s.free(); }
    var aff = cols.length ? rows.length : db.getRowsModified(), last = db.exec('SELECT last_insert_rowid()')[0].values[0][0];
    return { cols: cols, rows: rows, aff: aff, id: /^\s*insert/i.test(q) ? last : 0 };
  }
  function newDb(setup) { return bootSql().then(function (S) { var db = new S.Database(); db.run('PRAGMA foreign_keys=ON'); splitSql(setup || '').forEach(function (q) { q1(db, q); }); return db; }); }
  function tableHtml(r) {
    if (!r.rows.length) return '<p class="sql-note">Không có dòng nào.</p>';
    return '<div class="sql-tb"><table><tr>' + r.cols.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr>' + r.rows.slice(0, 50).map(function (x) { return '<tr>' + x.map(function (v) { return '<td' + (v === null ? ' class="nul">NULL' : typeof v === 'number' ? ' class="so">' + v : '>' + esc(v)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>' + (r.rows.length > 50 ? '<p class="sql-note">… và ' + (r.rows.length - 50) + ' dòng nữa</p>' : '');
  }
  function runSql(code, setup, check) {
    return newDb(setup).then(function (db) {
      var html = '', last = null, qs = splitSql(code), err = '';
      for (var i = 0; i < qs.length; i++) {
        try {
          var r = q1(db, qs[i]);
          if (r.cols.length) { last = r; html += (qs.length > 1 ? '<p class="sql-q">' + esc(qs[i].replace(/\s+/g, ' ').slice(0, 90)) + '</p>' : '') + tableHtml(r); }
          else html += '<p class="sql-note">✔ ' + esc(qs[i].split(/\s+/).slice(0, 3).join(' ')) + '…' + (/^(insert|update|delete|truncate)/i.test(qs[i]) ? ' → ' + r.aff + ' dòng bị ảnh hưởng' : ' → xong') + '</p>';
        } catch (e) { err = myErr(e, qs[i]); html += '<p class="sql-err">✘ ' + esc(err) + '</p>'; break; }
      }
      var res = last; if (check && !err) try { res = q1(db, check); } catch (e) { err = myErr(e, check); }
      db.close(); return { ok: !err, err: err, html: html, res: res ? res.rows : null };
    });
  }

  /* ================= PHP thật (WebAssembly) ================= */
  var MYSQLI = '<?php class mysqli_sql_exception extends RuntimeException {} const MYSQLI_ASSOC=1; const MYSQLI_NUM=2; const MYSQLI_BOTH=3; const MYSQLI_REPORT_OFF=0; const MYSQLI_REPORT_ERROR=1; const MYSQLI_REPORT_STRICT=2; const MYSQLI_REPORT_ALL=255; function mysqli_report($f){return true;}' +
    'class mysqli_result implements IteratorAggregate { public $num_rows; private $d; private $i=0; function __construct($r,$str){ $this->d=[]; foreach($r["rows"] as $x){ if($str) $x=array_map(fn($v)=>$v===null?null:(string)$v,$x); $this->d[]=array_combine($r["cols"],$x);} $this->num_rows=count($this->d);} function fetch_assoc(){return $this->d[$this->i++] ?? null;} function fetch_row(){$x=$this->fetch_assoc(); return $x===null?null:array_values($x);} function fetch_object(){$x=$this->fetch_assoc(); return $x===null?null:(object)$x;} function fetch_all($m=MYSQLI_NUM){return $m==MYSQLI_ASSOC?$this->d:array_map("array_values",$this->d);} function free(){} function getIterator():Iterator{return new ArrayIterator($this->d);} }' +
    'class mysqli_stmt { private $c; private $q; private $b=[]; private $r; public $affected_rows=0; public $insert_id=0; public $num_rows=0; function __construct($c,$q){$this->c=$c;$this->q=$q;} function bind_param($t,&...$v){ if(strlen($t)!=count($v)) throw new ArgumentCountError("The number of elements in the type definition string must match the number of bind variables"); if(substr_count($this->q,"?")!=count($v)) throw new ArgumentCountError("The number of variables must match the number of parameters in the prepared statement"); $this->b=[$t,&$v]; return true;} function execute($p=null){ $a=[]; if($p!==null) $a=array_values($p); elseif($this->b) foreach($this->b[1] as $k=>$x) $a[]=$x===null?null:($this->b[0][$k]=="i"?(int)$x:($this->b[0][$k]=="d"?(float)$x:(string)$x)); $this->r=$this->c->_run($this->q,$a); $this->affected_rows=$this->c->affected_rows; $this->insert_id=$this->c->insert_id; return true;} function get_result(){return new mysqli_result($this->r,false);} function close(){return true;} }' +
    'class mysqli { public $connect_error=null; public $connect_errno=0; public $error=""; public $insert_id=0; public $affected_rows=0; function __construct($h="localhost",$u="root",$p="",$d=""){ if($u!=="root"||$p!=="") throw new mysqli_sql_exception("Access denied for user \'$u\'@\'localhost\' (using password: ".($p===""?"NO":"YES").")",1045); if($d!=="sao_mai") throw new mysqli_sql_exception("Unknown database \'$d\'",1049);} function _run($q,$a){ $r=json_decode((new Vrzno)->__sachSql($q,json_encode($a)),true); if(isset($r["err"])) {$this->error=$r["err"]; throw new mysqli_sql_exception($r["err"]);} $this->affected_rows=$r["aff"]; if($r["id"]) $this->insert_id=$r["id"]; return $r;} function set_charset($c){return true;} function query($q){ $r=$this->_run($q,[]); return $r["cols"]?new mysqli_result($r,true):true;} function prepare($q){return new mysqli_stmt($this,$q);} function real_escape_string($s){return str_replace("\'","\'\'",$s);} function close(){return true;} }';
  var phpP = null, phpQ = Promise.resolve(), used = false, buf = '', curDb = null, MK = '\x01', MT = '\x03';
  window.__sachSql = function (q, p) { try { return JSON.stringify(q1(curDb, q, JSON.parse(p))); } catch (e) { return JSON.stringify({ err: myErr(e, q) }); } };
  function bootPhp() {
    if (!phpP) phpP = import(CDN_PHP).then(function (m) { var p = new m.PhpWeb(); p.addEventListener('output', function (e) { buf += e.detail.join(''); }); p.addEventListener('error', function (e) { buf += e.detail.join(''); }); return p.binary.then(function () { return p; }); })
      .catch(function () { phpP = null; throw new Error('Không tải được PHP. Lần chạy đầu cần có mạng.'); });
    return phpP;
  }
  /* exit/die làm máy PHP dừng hẳn, không đọc được header sau đó: đổi thành ngoại lệ nội bộ SachExit trước khi chạy. */
  function fixExit(s) {
    return s.replace(/<\?(?:php|=)[\s\S]*?(?:\?>|$)/g, function (b) { return b.replace(/(\/\/[^\n]*|#[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*')|\b(?:exit|die)\b(\s*\()?/g, function (m, skip, par) { return skip || 'throw new SachExit' + (par ? '(' : '()'); }); });
  }
  /* rq: {files, page, get, post, session, db, html} → {out, headers, session, status} */
  function runPhp(rq) {
    var job = phpQ.then(function () { return bootPhp(); }).then(function (php) {
      var J = function (o) { return 'json_decode(base64_decode("' + b64(JSON.stringify(o || {})) + '"),true)'; };
      var fs = {}; Object.keys(rq.files).forEach(function (f) { fs[f] = ext(f) === 'php' ? fixExit(rq.files[f]) : rq.files[f]; });
      var c = '<?php ob_start(); ini_set("display_errors","1"); ini_set("html_errors","' + (rq.html ? 1 : 0) + '"); error_reporting(E_ALL); date_default_timezone_set("Asia/Ho_Chi_Minh"); @mkdir("/www"); foreach(glob("/www/*.*") as $f) unlink($f); ' +
        'if(!class_exists("SachExit",false)){ class SachExit extends Error { function __construct($m=""){ if(is_string($m)) echo $m; } } } foreach(' + J(fs) + ' as $f=>$n){ if(!is_dir(dirname("/www/$f"))) mkdir(dirname("/www/$f"),0777,true); file_put_contents("/www/$f",$n);} unset($f,$n); chdir("/www"); ' +
        'if(!function_exists("mb_strlen")){ function mb_strlen($s){return preg_match_all("/./us",$s);} function mb_substr($s,$a,$l=null){preg_match_all("/./us",$s,$m);return implode("",array_slice($m[0],$a,$l));} } ' +
        (rq.db ? 'file_put_contents("/tmp/mysqli.php",base64_decode("' + b64(MYSQLI) + '")); if(!class_exists("mysqli",false)) include "/tmp/mysqli.php"; ' : '') +
        '$_SERVER["REQUEST_METHOD"]="' + (rq.post ? 'POST' : 'GET') + '"; $_SERVER["PHP_SELF"]="/' + rq.page + '"; $_SERVER["SCRIPT_NAME"]="/' + rq.page + '"; $_GET=' + J(rq.get) + '; $_POST=' + J(rq.post) + '; $_REQUEST=$_GET+$_POST; ' +
        'session_id("sach"); session_start(); $_SESSION=' + J(rq.session) + '; session_write_close(); unset($GLOBALS["_SESSION"]); header_remove(); try { include "/www/' + rq.page + '"; } catch (SachExit $e) {} ' +
        '$__o=""; while(ob_get_level()) $__o=ob_get_clean().$__o; $__h=headers_list(); $__c=http_response_code(); if(session_status()==PHP_SESSION_ACTIVE) session_write_close(); @session_id("sach"); @session_start(); echo $__o, chr(1), base64_encode(json_encode(["h"=>$__h,"s"=>(object)($_SESSION ?? []),"c"=>$__c]));';
      var pre = used ? php.refresh() : Promise.resolve(); used = true;
      return Promise.resolve(pre).then(function () { buf = ''; curDb = rq.db || null; return php.run(c);
      }).then(function () {
        var i = buf.lastIndexOf(MK), o = i < 0 ? buf : buf.slice(0, i), d = { h: [], s: rq.session || {}, c: 200 };
        if (i >= 0) try { d = JSON.parse(decodeURIComponent(escape(atob(buf.slice(i + 1).trim())))); } catch (e) { /* giữ mặc định */ }
        return { out: o, headers: d.h, session: d.s, status: d.c };
      });
    });
    phpQ = job.catch(function () {}); return job;
  }
  function phpErr(o) { return /(?:^|\n|>)\s*(?:<b>)?(Warning|Notice|Deprecated|Fatal error|Parse error)(?:<\/b>)?:/.test(o); }

  /* ================= Trình duyệt thu nhỏ ================= */
  function PRE(C, fmt) {              // chạy bên trong khung xem trang
    var P = window.parent; function post(o) { o.sach = C.id; P.postMessage(o, '*'); }
    function store(d, kind) {
      function own(n) { return Object.prototype.hasOwnProperty.call(d, n); }
      var api = { getItem: function (n) { n = String(n); return own(n) ? d[n] : null; }, setItem: function (n, v) { d[String(n)] = String(v); post({ store: kind, data: d }); }, removeItem: function (n) { delete d[n]; post({ store: kind, data: d }); }, clear: function () { for (var k in d) delete d[k]; post({ store: kind, data: d }); }, key: function (i) { var k = Object.keys(d)[i]; return k === undefined ? null : k; } };
      return new Proxy({}, { get: function (t, n) { return typeof n === 'symbol' ? undefined : api[n] || (n === 'length' ? Object.keys(d).length : own(n) ? d[n] : undefined); }, set: function (t, n, v) { api.setItem(n, v); return true; }, has: function (t, n) { return own(n); }, deleteProperty: function (t, n) { api.removeItem(n); return true; }, ownKeys: function () { return Object.keys(d); }, getOwnPropertyDescriptor: function (t, n) { return own(n) ? { value: d[n], enumerable: true, configurable: true, writable: true } : undefined; } });
    }
    try { Object.defineProperty(window, 'sessionStorage', { value: store(C.ss, 'ss'), configurable: true }); Object.defineProperty(window, 'localStorage', { value: store(C.ls, 'ls'), configurable: true }); } catch (e) { /* bỏ qua */ }
    ['log', 'info', 'warn', 'error'].forEach(function (k) { console[k] = function () { post({ log: [].map.call(arguments, function (x) { return fmt(x); }).join(' '), bad: k === 'error' }); }; });
    window.alert = function (m) { post({ log: '🔔 alert: ' + m }); }; window.confirm = function (m) { post({ log: '❓ confirm: ' + m + ' → true' }); return true; };
    window.addEventListener('error', function (e) { if (e.message) post({ log: e.message, bad: true, err: true }); });
    window.__go = function (u) { post({ nav: String(u), method: 'GET' }); };
    window.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]'); if (!a || e.defaultPrevented) return; var u = a.getAttribute('href'); e.preventDefault();
      if (u[0] === '#') { var t = u.length > 1 ? document.getElementById(u.slice(1)) : document.documentElement; if (t) t.scrollIntoView(); } else post({ nav: u, method: 'GET' });
    });
    function send(f, sub) { var d = []; new FormData(f, sub || undefined).forEach(function (v, k) { d.push([k, typeof v === 'string' ? v : v.name]); }); post({ nav: f.getAttribute('action') || C.page, method: (f.getAttribute('method') || 'GET').toUpperCase(), data: d }); }
    window.addEventListener('submit', function (e) { if (!e.defaultPrevented) { e.preventDefault(); send(e.target, e.submitter); } });
    HTMLFormElement.prototype.submit = function () { send(this); };
    window.addEventListener('message', function (e) { if (e.source === P && e.data && e.data.run) { var r; try { r = (0, eval)(e.data.run); } catch (x) { r = 'Lỗi: ' + x.message; } post({ ran: e.data.n, val: typeof r === 'object' && r !== null ? fmt(r) : r }); } });
    window.addEventListener('load', function () {
      var f = function () { post({ h: Math.max(document.documentElement.offsetHeight, document.body ? document.body.offsetHeight : 0) }); }; f(); if (window.ResizeObserver) new ResizeObserver(f).observe(document.body); post({ ready: 1 });
      if (C.tests) setTimeout(function () {
        window.q = function (s) { return document.querySelector(s); }; window.qa = function (s) { return [].slice.call(document.querySelectorAll(s)); };
        window.css = function (s, p) { var e = typeof s === 'string' ? document.querySelector(s) : s; return e ? getComputedStyle(e).getPropertyValue(p) : ''; };
        window.nhap = function (id, v) { document.getElementById(id).value = v; return true; }; window.bam = function (s) { document.querySelector(s).click(); return true; };
        post({ tests: C.tests.map(function (t) { try { return !!(0, eval)(t[0]); } catch (e) { return false; } }) });
      }, 80);
    });
  }
  var sites = {}, nsite = 0;
  window.addEventListener('message', function (e) { var d = e.data, s = d && d.sach && sites[d.sach]; if (s && s.fr && (e.source === s.fr.contentWindow || d.ran)) s.msg(d); });
  function fixGo(js) { return js.replace(/(^|[^\w.])(?:window\.|document\.)?location(?:\.href)?\s*=\s*(?!=)([^;\n]+)/g, '$1__go($2)').replace(/(?:window\.)?location\.(?:assign|replace)\(/g, '__go('); }
  function buildDoc(files, html, C) {
    html = html.replace(/<link\b[^>]*href="([^"]+)"[^>]*>/gi, function (m, u) { return has(files, u) ? '<style>\n' + files[u] + '\n</style>' : m; })
      .replace(/<script\b([^>]*)src="([^"]+)"([^>]*)>\s*<\/script>/gi, function (m, a, u, b) { return !has(files, u) ? m : /defer/.test(a + b) ? '<script>window.addEventListener("DOMContentLoaded",function(){(0,eval)(' + JSON.stringify(fixGo(files[u])).replace(/<\//g, '<\\/') + ')})</' + 'script>' : '<script>\n' + fixGo(files[u]) + '\n</' + 'script>'; })
      .replace(/(<script>)([\s\S]*?)(<\/script>)/gi, function (m, a, b, c) { return a + fixGo(b) + c; })
      .replace(/\b(src)="([^"]+)"/gi, function (m, a, u) { return has(files, u) ? a + '="data:image/svg+xml;base64,' + b64(files[u]) + '"' : m; })
      .replace(/url\(["']?([\w\/.-]+)["']?\)/gi, function (m, u) { return has(files, u) ? 'url(data:image/svg+xml;base64,' + b64(files[u]) + ')' : m; });
    var p = '<script>(' + PRE.toString() + ')(' + JSON.stringify(C).replace(/<\//g, '<\\/') + ',' + fmt.toString() + ')</' + 'script>', m;
    if ((m = /<head[^>]*>/i.exec(html)) || (m = /<html[^>]*>/i.exec(html)) || (m = /<!doctype[^>]*>/i.exec(html))) { var i = m.index + m[0].length; return html.slice(0, i) + p + html.slice(i); }
    return '<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8">' + p + '</head><body>' + html + '</body></html>';
  }
  /* phân tích name="a[]" như PHP */
  function phpData(list) { var o = {}; (list || []).forEach(function (x) { var k = x[0], m = /^(.+)\[\]$/.exec(k); if (m) (o[m[1]] = o[m[1]] || []).push(x[1]); else o[k] = x[1]; }); return o; }

  function Site(host, files, opt) {
    var S = this; S.id = 's' + (++nsite); S.files = files; S.opt = opt = opt || {}; sites[S.id] = S; S.ss = {}; S.ls = {}; S.session = {}; S.db = null; S.logs = []; S.reqs = []; S.wait = {};
    S.start = opt.start || Object.keys(files)[0]; S.php = Object.keys(files).some(function (f) { return ext(f) === 'php'; });
    var B = S.el = h('div', 'mb'), bar = h('div', 'mb-bar'); B.appendChild(bar);
    var ho = button(bar, '⟳', function () { S.restart(); }, 'mb-re'); ho.title = 'Mở lại từ trang đầu'; ho.setAttribute('aria-label', 'Mở lại từ trang đầu');
    S.addr = h('span', 'mb-addr'); bar.appendChild(S.addr); S.view = h('div', 'mb-view'); B.appendChild(S.view); S.fr = null;
    S.con = h('div', 'mb-con'); S.con.hidden = true; S.con.appendChild(h('b', null, 'Console')); S.conp = h('pre'); S.con.appendChild(S.conp); B.appendChild(S.con);
    S.pan = h('div', 'mb-pan'); B.appendChild(S.pan); host.appendChild(B);
  }
  Site.prototype.log = function (s, bad) { if (this.logs.length > 200) return; this.logs.push(s); this.con.hidden = false; this.conp.appendChild(h('div', bad ? 'err' : null, s)); this.conp.scrollTop = 1e6; };
  Site.prototype.msg = function (d) {
    var S = this;
    if ('log' in d) { S.log(d.log, d.bad); if (d.err) S.err = d.log; }
    if (d.store) { S[d.store] = d.data; S.panels(); }
    if (d.h && !S.opt.cao) S.fr.style.height = Math.max(110, Math.min(560, Math.ceil(d.h) + 18)) + 'px';
    if (d.ready && S.onready) { var f = S.onready; S.onready = null; f(); }
    if (d.tests && S.ontests) S.ontests(d.tests);
    if (d.ran && S.wait[d.ran]) { S.wait[d.ran](d.val); delete S.wait[d.ran]; }
    if (d.nav) S.cur = S.nav(d.nav, d.method, d.data);
  };
  Site.prototype.show = function (html, name) {
    var S = this; if (S.fr) S.fr.remove(); var f = S.fr = h('iframe'); f.setAttribute('sandbox', 'allow-scripts allow-forms'); f.title = 'Kết quả hiển thị'; if (S.opt.cao) f.style.height = S.opt.cao + 'px';
    f.srcdoc = buildDoc(S.files, html, { id: S.id, page: name.split('?')[0], ss: S.ss, ls: S.ls, tests: S.opt.tests || null }); S.view.appendChild(f); S.panels();
    S.addr.textContent = (S.php ? 'localhost/' : '') + name;
    return new Promise(function (ok) { S.onready = ok; setTimeout(ok, 4000); });
  };
  Site.prototype.nav = function (u, method, data) {
    var S = this;
    if (/^(https?:|mailto:|tel:)/i.test(u)) { S.log('(Khung xem thử không mở liên kết ra ngoài: ' + u + ')'); return Promise.resolve(); }
    var qs0 = u.split('#')[0].split('?'), page = qs0[0].replace(/^\.\//, ''), list = [], post = null;
    new URLSearchParams(qs0[1] || '').forEach(function (v, k) { list.push([k, v]); });
    if (method === 'POST') post = data || []; else if (data) list = data;
    var qs = new URLSearchParams(list).toString(), name = page + (qs ? '?' + qs : '');
    if (S.opt.log) S.reqs.push([method || 'GET', name, post ? new URLSearchParams(post).toString() : '']);
    if (!has(S.files, page)) return S.show('<h1>404 Not Found</h1><p>Không có tệp <b>' + esc(page) + '</b> trên máy chủ.</p>', name);
    if (ext(page) !== 'php') return S.show(S.files[page], name);
    S.addr.textContent = 'Đang chạy PHP… (lần đầu mất vài giây)';
    return S.getDb().then(function () { return runPhp({ files: S.files, page: page, get: phpData(list), post: post ? phpData(post) : null, session: S.session, db: S.db, html: true }); }).then(function (r) {
      S.session = r.session; S.last = r; var loc = r.headers.map(function (x) { return /^Location:\s*(.*)$/i.exec(x); }).filter(Boolean)[0];
      if (loc && (S.hop = (S.hop || 0) + 1) < 6) { if (S.opt.log) S.reqs.push(['302', '→ ' + loc[1], '']); return S.nav(loc[1], 'GET'); }
      if (loc) { S.hop = 0; return S.show('<h1>ERR_TOO_MANY_REDIRECTS</h1><p>Trang chuyển hướng vòng tròn không dừng.</p>', name); }
      S.hop = 0; return S.show(r.out, name);
    }).catch(function (e) { S.addr.textContent = name; S.log(e.message, true); });
  };
  Site.prototype.getDb = function () { var S = this; if (S.db || S.opt.db == null) return Promise.resolve(); return newDb(S.opt.db).then(function (d) { S.db = d; }); };
  Site.prototype.restart = function (first) {
    var S = this; S.ss = {}; S.ls = {}; S.session = {}; S.reqs = []; S.logs = []; S.err = ''; S.conp.textContent = ''; S.con.hidden = true; S.hop = 0; if (S.db) { S.db.close(); S.db = null; }
    if (first != null) return S.show(first, S.start); return S.nav(S.start, 'GET');
  };
  Site.prototype.run = function (expr) { var S = this, n = Math.random(); return new Promise(function (ok) { S.wait[n] = ok; S.fr.contentWindow.postMessage({ run: expr, n: n }, '*'); setTimeout(function () { ok('(không trả lời)'); }, 3000); }); };
  Site.prototype.panels = function () {
    var S = this, o = S.opt, s = ''; function kv(t, d) { var k = Object.keys(d); return '<div><b>' + t + '</b>' + (k.length ? '<table>' + k.map(function (x) { return '<tr><td>' + esc(x) + '</td><td>' + esc(typeof d[x] === 'object' ? JSON.stringify(d[x]) : d[x]) + '</td></tr>'; }).join('') + '</table>' : '<i> (trống)</i>') + '</div>'; }
    if (o.log && S.reqs.length) s += '<div><b>Các yêu cầu đã gửi</b><ol>' + S.reqs.slice(-6).map(function (r) { return '<li><code>' + esc(r[0] + ' ' + r[1]) + '</code>' + (r[2] ? '<br>thân: <code>' + esc(decodeURIComponent(r[2].replace(/\+/g, ' '))) + '</code>' : '') + '</li>'; }).join('') + '</ol></div>';
    if (o.ss) s += kv('sessionStorage', S.ss); if (o.session) s += kv('$_SESSION trên máy chủ', S.session);
    if (o.bang && S.db) try { s += '<div><b>Bảng ' + o.bang + ' trong CSDL</b>' + tableHtml(q1(S.db, 'SELECT * FROM ' + o.bang + ' ORDER BY id DESC LIMIT 6')) + '</div>'; } catch (e) { /* chưa có bảng */ }
    S.pan.innerHTML = s;
  };

  /* ================= Gắn vào trang ================= */
  function setStatic() { [].forEach.call(document.querySelectorAll('pre.wl-static'), function (p) { p.innerHTML = '<code>' + hl(p.textContent, p.dataset.lang) + '</code>'; }); }
  var NAME = { js: 'JavaScript', php: 'PHP', sql: 'SQL' };
  function setBlock(el) {
    var lang = el.dataset.wl, src = el.querySelector('pre.wl-src'), out = el.querySelector('.wl-out'), first = out.innerHTML, hid = out.hidden, bar = h('div', 'wl-bar'), set = el.querySelector('.wl-setup'), setup = set ? set.textContent : '';
    bar.appendChild(h('span', 'wl-name', el.dataset.name || NAME[lang])); var ed = editor(src.textContent, lang, null, go); src.replaceWith(ed.el); el.prepend(bar);
    var b = button(bar, '▶ Chạy', go, 'go'); button(bar, 'Đặt lại', function () { ed.set(ed.orig); out.innerHTML = first; out.hidden = hid; }); copyBtn(bar, ed.get);
    function show(html) { out.hidden = false; out.innerHTML = '<span class="wl-lab">Kết quả</span>' + html; }
    function go() {
      b.disabled = true; show('<pre>' + (lang === 'js' ? 'Đang chạy…' : 'Đang chạy… (lần đầu cần vài giây để tải)') + '</pre>');
      runJob({ t: lang, code: ed.get(), setup: setup }).then(function (r) { show(r.html); }, function (e) { show('<pre><span class="err">' + esc(e.message) + '</span></pre>'); }).then(function () { b.disabled = false; });
    }
  }
  function textOut(r) { return '<pre>' + esc(r.out || '') + (r.err ? (r.out ? '\n' : '') + '<span class="err">' + (r.line > 0 ? 'Dòng ' + r.line + ' → ' : '') + esc(r.err) + '</span>' : !r.out ? '(chạy xong, không in gì)' : '') + '</pre>'; }
  function tabset(tabs, L, names, eds, mk) {
    function open(n) { [].forEach.call(tabs.children, function (t) { t.setAttribute('aria-selected', t.textContent === n); }); names.forEach(function (x) { eds[x].el.hidden = x !== n; }); tabs.dataset.cur = n; }
    tabs.setAttribute('role', 'tablist');
    names.forEach(function (n) { var t = h('button', null, n); t.type = 'button'; t.setAttribute('role', 'tab'); t.addEventListener('click', function () { open(n); }); tabs.appendChild(t); eds[n] = mk(n); L.appendChild(eds[n].el); });
    return open;
  }
  function setSite(el) {
    var o = JSON.parse(el.dataset.opts || '{}'), files = {}, eds = {}, hidden = {}, bar = h('div', 'wl-bar'), tabs = h('div', 'st-tabs'), body = h('div', 'st-body' + (o.doc ? ' doc' : '')), L = h('div', 'st-code'), R = h('div', 'st-view');
    [].forEach.call(el.querySelectorAll('pre[data-file]'), function (p) { files[p.dataset.file] = p.textContent; if (p.dataset.an) hidden[p.dataset.file] = 1; p.remove(); });
    var orig = Object.assign({}, files), site, timer = 0, names = Object.keys(files).filter(function (f) { return !hidden[f]; }), auto = !Object.keys(files).some(function (f) { return ext(f) === 'js' || ext(f) === 'php' || /<script/i.test(files[f]); });
    bar.appendChild(tabs); body.appendChild(L); body.appendChild(R); el.appendChild(bar); el.appendChild(body);
    function go() { clearTimeout(timer); bRun.disabled = true; Promise.resolve(site.restart()).then(function () { bRun.disabled = false; }); }
    var open = tabset(tabs, L, names, eds, function (n) { return editor(files[n], ext(n), function (v) { site.files[n] = v; if (auto) { clearTimeout(timer); timer = setTimeout(go, 500); } }, go); });
    var bRun = button(bar, '▶ Chạy', go, 'go');
    button(bar, 'Đặt lại', function () { names.forEach(function (n) { site.files[n] = orig[n]; eds[n].set(orig[n]); }); if (o.first != null) site.restart(o.first); else go(); });
    copyBtn(bar, function () { return eds[tabs.dataset.cur].get(); });
    site = new Site(R, files, o); el.__site = site; open(o.mo && eds[o.mo] ? o.mo : names[0]);
    site.restart(o.first != null ? o.first : null);
  }
  function setTask(el) {
    var T = JSON.parse(el.querySelector('script.tk').textContent), k = T.t, area = h('div', k === 'tweb' ? 'wl site' : 'wl'), bar = h('div', 'wl-bar'), v = h('p', 'tk-v'), bs; v.setAttribute('aria-live', 'polite');
    el.querySelector('.tk-de').after(area); area.appendChild(bar); area.after(v);
    function verdict(ok, m) { v.className = 'tk-v ' + (ok ? 'ok' : 'bad'); v.textContent = ok ? '✔ Đạt! Bài của bạn qua hết các phép thử.' : '✘ Chưa đạt: ' + (m || 'hãy xem lại kết quả.'); }
    if (k === 'tweb') {
      var tabs = h('div', 'st-tabs'), body = h('div', 'st-body'), L = h('div', 'st-code'), R = h('div', 'st-view'), files = Object.assign({}, T.files), names = Object.keys(files).filter(function (f) { return f.slice(0, 7) !== 'assets/'; }), eds = {}, site;
      bar.appendChild(tabs); body.appendChild(L); body.appendChild(R); area.appendChild(body);
      var play = function (grade) {
        v.textContent = ''; site.opt.tests = grade ? T.tests : null;
        site.ontests = grade ? function (r) { site.opt.tests = null; site.ontests = null; var i = r.indexOf(false); verdict(i < 0, i < 0 ? '' : T.tests[i][1]); } : null; site.restart();
      };
      var open = tabset(tabs, L, names, eds, function (n) { return editor(files[n], ext(n), function (x) { files[n] = x; }, function () { play(true); }); });
      site = new Site(R, files, { start: T.start }); open(T.mo || names[0]); site.restart();
      button(bar, '✔ Chấm bài', function () { play(true); }, 'go'); button(bar, '▶ Chạy', function () { play(false); });
      button(bar, 'Đặt lại', function () { names.forEach(function (n) { files[n] = T.files[n]; eds[n].set(T.files[n]); }); play(false); });
      return;
    }
    bar.appendChild(h('span', 'wl-name', 'Mã của bạn (Ctrl + Enter để chấm)')); var lang = k.slice(1), ed = editor(T.code, lang, null, function () { run(true); }), out = h('div', 'wl-out'); out.hidden = true; area.appendChild(ed.el); area.appendChild(out);
    function run(grade) {
      bs.forEach(function (b) { b.disabled = true; }); v.textContent = ''; out.hidden = false; out.innerHTML = '<pre>Đang chạy…' + (lang === 'js' ? '' : ' (lần đầu cần vài giây để tải)') + '</pre>';
      runJob({ t: grade ? k : lang, code: ed.get(), setup: T.setup, tests: T.tests, check: T.check, want: T.want }).then(function (r) { out.innerHTML = '<span class="wl-lab">Kết quả</span>' + r.html; if (grade) verdict(r.pass, r.msg); }, function (e) { out.innerHTML = '<pre><span class="err">' + esc(e.message) + '</span></pre>'; }).then(function () { bs.forEach(function (b) { b.disabled = false; }); });
    }
    bs = [button(bar, '✔ Chấm bài', function () { run(true); }, 'go'), button(bar, '▶ Chạy', function () { run(false); })]; button(bar, 'Đặt lại', function () { ed.set(T.code); out.hidden = true; v.textContent = ''; });
  }

  /* ================= Một việc chạy mã (dùng chung cho trang sách và lúc dựng) ================= */
  function runJob(j) {
    if (j.t === 'js') return runJs(j.code).then(function (r) { return { ok: r.ok, out: r.out, err: r.err || '', html: textOut(r) }; });
    if (j.t === 'tjs') return runJs(j.code, j.tests).then(function (r) { return { pass: r.ok, msg: r.kt ? r.err : r.ok ? '' : 'mã bị lỗi: ' + r.err, html: textOut(r.kt ? { out: r.out } : r) }; });
    if (j.t === 'sql') return runSql(j.code, j.setup).then(function (r) { return { ok: r.ok, err: r.err, html: r.html || '<pre>(không có lệnh nào)</pre>', out: '' }; });
    if (j.t === 'tsql') return runSql(j.code, j.setup, j.check).then(function (r) { return { pass: r.ok && JSON.stringify(r.res) === JSON.stringify(j.want), res: r.res, msg: r.ok ? 'kết quả chưa đúng yêu cầu.' : 'câu lệnh bị lỗi.', html: r.html || '<pre>(không có lệnh nào)</pre>' }; });
    if (j.t === 'php') return (j.setup ? newDb(j.setup) : Promise.resolve(null)).then(function (db) { return runPhp({ files: { 'vidu.php': j.code }, page: 'vidu.php', db: db }); }).then(function (r) { var o = r.out.replace(/^\n+|\s+$/g, ''); return { ok: !phpErr(r.out), out: o, html: '<pre>' + (esc(o).replace(/^((?:PHP )?(?:Warning|Notice|Deprecated|Fatal error|Parse error):.*)$/gm, '<span class="err">$1</span>') || '(chạy xong, không in gì)') + '</pre>' }; });
    if (j.t === 'tphp') return runPhp({ files: { 'bai.php': j.code, 'cham.php': '<?php function kt($c,$m){ if(!$c){ echo chr(3).$m; exit; } } ob_start(); include "bai.php"; $ra=ob_get_clean(); echo $ra; ' + j.tests + '\n echo chr(3)."OK";' }, page: 'cham.php' }).then(function (r) { var p = r.out.split(MT); return { pass: p[1] === 'OK' && !phpErr(p[0]), msg: p[1] && p[1] !== 'OK' ? p[1] : 'mã bị lỗi, xem thông báo ở trên.', html: '<pre>' + (esc(p[0].trim()) || '(chạy xong, không in gì)') + '</pre>' }; });
    /* hai việc dưới chỉ dùng lúc dựng sách */
    var box = h('div'); box.style.width = (j.w || 760) + 'px'; document.body.appendChild(box);
    if (j.t === 'tweb') return new Promise(function (ok) { var s = new Site(box, j.files, { start: j.start, tests: j.tests }); s.ontests = function (r) { box.remove(); ok({ r: r, err: s.err || '' }); }; setTimeout(function () { ok({ r: ['quá giờ'], err: 'quá giờ' }); }, 9000); s.restart(); });
    if (j.t === 'site') {
      var s = new Site(box, j.files, j.opt), res = { steps: [] };
      return s.restart().then(function () { return sleep(120); }).then(function () {
        if (s.php && ext(s.start) === 'php') res.first = s.last.out; res.log0 = s.logs.join('\n'); var p = Promise.resolve();
        (j.check || []).forEach(function (c) { p = p.then(function () { return s.run(c); }).then(function (v) { res.steps.push(v); return sleep(80).then(function () { return s.cur; }).then(function () { return sleep(100); }); }); });
        return p;
      }).then(function () { res.err = s.err || ''; if (s.last) res.last = s.last.out.slice(0, 1500); res.logs = s.logs; res.reqs = s.reqs; box.remove(); return res; });
    }
    return Promise.reject(new Error('không rõ loại việc ' + j.t));
  }
  window.SachLab = { runJob: runJob, Site: Site, hl: hl, editor: editor, fmt: fmt, esc: esc };
  document.addEventListener('DOMContentLoaded', function () {
    setStatic(); [].forEach.call(document.querySelectorAll('[data-wl]'), setBlock); [].forEach.call(document.querySelectorAll('[data-task]'), setTask);
    var ss = [].slice.call(document.querySelectorAll('[data-site]'));      // khung xem trang chỉ dựng khi cuộn tới gần
    if (!('IntersectionObserver' in window)) { ss.forEach(setSite); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); setSite(e.target); } }); }, { rootMargin: '900px 0px' }); ss.forEach(function (s) { io.observe(s); });
  });
})();
