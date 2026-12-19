(function () {
	'use strict';
	var root = document.documentElement;
	function save(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }

	/* ---------- Ngôn ngữ VI / EN ---------- */
	document.getElementById('langBtn').addEventListener('click', function () {
		var next = root.dataset.lang === 'en' ? 'vi' : 'en';
		root.dataset.lang = next;
		root.lang = next;
		save('lang', next);
	});

	/* ---------- Sáng / tối (mặc định tối) ---------- */
	document.getElementById('themeBtn').addEventListener('click', function () {
		var next = root.dataset.theme === 'light' ? 'dark' : 'light';
		root.dataset.theme = next;
		save('theme', next);
	});

	/* ---------- Menu điện thoại ---------- */
	var nav = document.getElementById('nav');
	var menuBtn = document.getElementById('menuBtn');
	function setMenu(open) { nav.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', String(open)); }
	menuBtn.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
	nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });

	/* ---------- Đánh dấu mục đang xem ---------- */
	var links = Array.prototype.slice.call(nav.querySelectorAll('a:not(.nav-cta)'));
	if ('IntersectionObserver' in window) {
		var spy = new IntersectionObserver(function (entries) {
			entries.forEach(function (en) {
				if (!en.isIntersecting) return;
				links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id); });
			});
		}, { rootMargin: '-45% 0px -50% 0px' });
		links.forEach(function (a) { var s = document.querySelector(a.getAttribute('href')); if (s) spy.observe(s); });
	}

	/* ---------- Tủ sách: tìm kiếm, lọc theo loại, chủ đề, năm ---------- */
	(function () {
		var section = document.getElementById('books');
		if (!section) return;
		var items = Array.prototype.slice.call(section.querySelectorAll('.book'));
		var groups = Array.prototype.slice.call(section.querySelectorAll('.shelf-group'));
		var kindBtns = Array.prototype.slice.call(section.querySelectorAll('[data-kind-filter]'));
		var catBtns = Array.prototype.slice.call(section.querySelectorAll('[data-cat-filter]'));
		var search = document.getElementById('bookSearch');
		var yearSel = document.getElementById('bookYear');
		var result = document.getElementById('shelfResult');
		var empty = document.getElementById('shelfEmpty');
		var state = { kind: 'all', cat: 'all', year: 'all', words: [] };

		function norm(s) {
			s = String(s || '');
			if (s.normalize) s = s.normalize('NFD');
			return s.replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase().replace(/\s+/g, ' ').trim();
		}
		items.forEach(function (it) {
			it._text = norm(it.textContent + ' ' + (it.dataset.keywords || ''));
			it._cats = (it.dataset.cats || '').split(' ');
		});

		/* skip: bỏ qua một tiêu chí để đếm số sách cho từng nút */
		function ok(it, st, skip) {
			if (skip !== 'kind' && st.kind !== 'all' && it.dataset.kind !== st.kind) return false;
			if (skip !== 'cat' && st.cat !== 'all' && it._cats.indexOf(st.cat) < 0) return false;
			if (st.year !== 'all' && it.dataset.year !== st.year) return false;
			for (var i = 0; i < st.words.length; i++) if (it._text.indexOf(st.words[i]) < 0) return false;
			return true;
		}
		function count(fn) { var n = 0; items.forEach(function (it) { if (fn(it)) n++; }); return n; }
		function setN(btn, n) { btn.querySelector('.chip-n').textContent = n; btn.classList.toggle('is-zero', n === 0); }
		function lang() { return document.documentElement.dataset.lang === 'en' ? 'en' : 'vi'; }

		function render() {
			var shown = 0;
			items.forEach(function (it) { it.hidden = !ok(it, state); if (!it.hidden) shown++; });
			groups.forEach(function (g) {
				var n = g.querySelectorAll('.book:not([hidden])').length;
				g.hidden = n === 0;
				g.querySelector('[data-group-n]').textContent = n;
			});
			kindBtns.forEach(function (b) {
				var k = b.dataset.kindFilter;
				setN(b, count(function (it) { return ok(it, state, 'kind') && (k === 'all' || it.dataset.kind === k); }));
			});
			catBtns.forEach(function (b) {
				var c = b.dataset.catFilter;
				setN(b, count(function (it) { return ok(it, state, 'cat') && (c === 'all' || it._cats.indexOf(c) >= 0); }));
			});
			yearSel.disabled = state.kind === 'own';
			empty.hidden = shown !== 0;
			var filtered = state.kind !== 'all' || state.cat !== 'all' || state.year !== 'all' || state.words.length;
			result.innerHTML = filtered
				? '<span class="vi">Đang hiện ' + shown + ' / ' + items.length + ' cuốn</span><span class="en">Showing ' + shown + ' of ' + items.length + ' books</span>'
				: '';
		}
		function press(list, btn) {
			list.forEach(function (b) { var on = b === btn; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); });
		}
		kindBtns.forEach(function (b) {
			b.addEventListener('click', function () {
				state.kind = b.dataset.kindFilter; press(kindBtns, b);
				if (state.kind === 'own') { state.year = 'all'; yearSel.value = 'all'; }
				render();
			});
		});
		catBtns.forEach(function (b) {
			b.addEventListener('click', function () { state.cat = b.dataset.catFilter; press(catBtns, b); render(); });
		});
		yearSel.addEventListener('change', function () {
			state.year = yearSel.value;
			if (state.year !== 'all' && state.kind === 'own') { state.kind = 'read'; press(kindBtns, kindBtns.filter(function (b) { return b.dataset.kindFilter === 'read'; })[0]); }
			render();
		});
		search.addEventListener('input', function () {
			state.words = norm(search.value).split(' ').filter(Boolean);
			render();
		});
		search.addEventListener('keydown', function (e) {
			if (e.key === 'Escape' && search.value) { search.value = ''; state.words = []; render(); }
		});
		document.addEventListener('keydown', function (e) {
			var t = e.target, tag = t && t.tagName;
			if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey || tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
			var r = section.getBoundingClientRect();
			if (r.bottom < 0 || r.top > window.innerHeight) return;
			e.preventDefault(); search.focus();
		});
		document.getElementById('shelfReset').addEventListener('click', function () {
			search.value = ''; state = { kind: 'all', cat: 'all', year: 'all', words: [] };
			yearSel.value = 'all'; press(kindBtns, kindBtns[0]); press(catBtns, catBtns[0]); render();
		});

		function applyLang() {
			var l = lang();
			search.placeholder = search.dataset['ph' + (l === 'en' ? 'En' : 'Vi')];
			Array.prototype.forEach.call(yearSel.options, function (o) { if (o.dataset[l]) o.textContent = o.dataset[l]; });
		}
		document.getElementById('langBtn').addEventListener('click', applyLang);
		applyLang();
		render();
	})();

	document.getElementById('year').textContent = new Date().getFullYear();
})();
