/**
 * Kareem Mustafa: portfolio as a code editor.
 * Splash, typed hero, emulator boot, scroll spy, gutter/minimap,
 * command palette and project peek.
 */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(pointer: fine)').matches;
  var LH = 24;

  var AR = document.documentElement.lang === 'ar';
  var RTL = document.documentElement.dir === 'rtl';
  var T = AR ? {
    splash: ['جارٍ فتح my-portfolio…', 'فهرسة 15 مشروعًا…', 'مزامنة Gradle…', 'جاهز'],
    toastBuild: 'تم البناء بنجاح: التطبيق يعمل على المحاكي',
    toastCv: 'جارٍ تحميل السيرة الذاتية',
    noMatch: 'لا يوجد ملف مطابق. جرّب "kt" أو "dart" أو "cv".',
    actRun: ['> تشغيل التطبيق', 'Gradle'], actTheme: ['> تبديل الثيم', 'فاتح / داكن'], actAi: ['> أدوات الذكاء الاصطناعي', 'Claude, Cursor, Codex'],
    actCv: ['> تحميل السيرة الذاتية', 'cv.pdf'], actMail: ['> راسل كريم', 'kareemabunaga@gmail.com'],
    actLang: ['> English version', 'EN'],
    info: { overview: 'فكرة المشروع', problem: 'المشكلة التي يحلها', role: 'دوري في المشروع', tech: 'التقنيات', features: 'أهم الوظائف' }
  } : {
    splash: ['Opening my-portfolio…', 'Indexing 15 projects…', 'Syncing Gradle…', 'Ready'],
    toastBuild: 'BUILD SUCCESSFUL: app launched on the emulator',
    toastCv: 'Downloading cv.pdf',
    noMatch: 'No matching file. Try "kt", "dart" or "cv".',
    actRun: ['> Run app', 'Gradle'], actTheme: ['> Toggle theme', 'light / dark'], actAi: ['> AI toolkit', 'Claude, Cursor, Codex'],
    actCv: ['> Download CV', 'cv.pdf'], actMail: ['> Email Kareem', 'kareemabunaga@gmail.com'],
    actLang: ['> النسخة العربية', 'ع'],
    info: { overview: 'Project Overview', problem: 'Business Problem', role: 'My Role', tech: 'Technologies', features: 'Key Features' }
  };
  var LANG_URL = AR ? 'index.html' : 'ar.html';

  var editor = $('#editor');
  var code = $('#code');
  var sections = $$('.file');
  var STORAGE_THEME = 'portfolio-theme';

  /* ---------------- Theme ---------------- */
  function setTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem(STORAGE_THEME, t); } catch (e) {}
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'dark' ? '#0c1020' : '#e4e7f2');
    sync();
    setTimeout(buildMinimap, 50);
  }
  function toggleTheme() {
    setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  }
  $('#theme-toggle').addEventListener('click', toggleTheme);

  function sync() {
    var s = $('#sb-sync');
    s.classList.add('is-syncing');
    clearTimeout(sync.t);
    sync.t = setTimeout(function () { s.classList.remove('is-syncing'); }, 900);
  }

  /* ---------------- Toast ---------------- */
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('is-shown');
    clearTimeout(toast.t);
    toast.t = setTimeout(function () { t.classList.remove('is-shown'); }, 3200);
  }

  /* ---------------- Splash ---------------- */
  function splash(done) {
    var el = $('#splash');
    var status = $('#splash-status');
    var fill = $('#splash-fill');
    var steps = T.splash;
    var dt = reduceMotion ? 60 : 380;
    steps.forEach(function (s, i) {
      setTimeout(function () {
        status.textContent = s;
        fill.style.width = ((i + 1) / steps.length * 100) + '%';
      }, i * dt);
    });
    setTimeout(function () {
      el.classList.add('is-done');
      document.body.classList.add('is-ready');
      setTimeout(function () { el.remove(); }, 700);
      done();
    }, steps.length * dt + 120);
  }

  /* ---------------- Typed hero ---------------- */
  var CODE = [
    ['c', "// Hi, I'm Kareem. I build software and run IT.\n"],
    ['k', 'package '], ['p', 'dev.kareem.portfolio\n\n'],
    ['a', '@Developer\n'],
    ['k', 'class\n'],
    ['big', 'KareemMustafa'],
    ['p', '\n    : '], ['t', 'SoftwareAndITEngineer'], ['p', '() {\n'],
    ['k', '    override val '], ['p', 'role = '], ['s', '"Software & IT Engineer"'], ['p', '\n'],
    ['k', '    override val '], ['p', 'location = '], ['s', '"Riyadh, Saudi Arabia"'], ['p', '\n'],
    ['k', '    val '], ['p', 'since = '], ['n', '2022'], ['p', '\n'],
    ['k', '    val '], ['p', 'focus = '], ['f', 'listOf'], ['p', '(\n        '], ['s', '"Software Development"'], ['p', ', '], ['s', '"IT Operations"'], ['p', ',\n        '], ['s', '"Systems Administration"'], ['p', ', '], ['s', '"Web Solutions"'], ['p', '\n    )\n'],
    ['k', '    val '], ['p', 'stack = '], ['f', 'listOf'], ['p', '('], ['s', '"Flutter"'], ['p', ', '], ['s', '"Kotlin"'], ['p', ', '], ['s', '"Laravel"'], ['p', ')\n'],
    ['k', '    val '], ['p', 'ai = '], ['f', 'listOf'], ['p', '('], ['s', '"Claude"'], ['p', ', '], ['s', '"Cursor"'], ['p', ', '], ['s', '"Codex"'], ['p', ')\n\n'],
    ['k', '    fun '], ['f', 'hire'], ['p', '() = '], ['f', 'contact'], ['p', '('], ['s', '"kareemabunaga@gmail.com"'], ['p', ')\n'],
    ['p', '}']
  ];

  if (AR) {
    CODE[0] = ['c', '// أهلاً، أنا كريم. أطوّر البرمجيات وأدير عمليات تقنية المعلومات\n'];
    var AR_CODE = {
      '"Software & IT Engineer"': '"مهندس برمجيات وتقنية معلومات"', '"Riyadh, Saudi Arabia"': '"الرياض، السعودية"',
      '"Software Development"': '"تطوير البرمجيات"', '"IT Operations"': '"عمليات تقنية المعلومات"',
      '"Systems Administration"': '"إدارة الأنظمة"', '"Web Solutions"': '"حلول الويب"'
    };
    CODE.forEach(function (tok, i) {
      if (AR_CODE[tok[1]]) CODE[i] = ['s', AR_CODE[tok[1]]];
    });
  }

  var typing = { done: false, skip: false };

  function typeHero(onDone) {
    var pre = $('#typed');
    var out = $('#typed-code');
    out.textContent = '';
    pre.classList.add('is-typing');
    var ti = 0, ci = 0, span = null;

    function finish() {
      if (typing.done) return;
      typing.done = true;
      out.innerHTML = '';
      CODE.forEach(function (tok) {
        var s = document.createElement('span');
        s.className = tok[0];
        s.textContent = tok[1];
        out.appendChild(s);
      });
      pre.classList.remove('is-typing');
      onDone();
    }

    if (reduceMotion) { finish(); return; }
    pre.addEventListener('click', function () { typing.skip = true; }, { once: true });

    function step() {
      if (typing.skip) { finish(); return; }
      if (ti >= CODE.length) { finish(); return; }
      var tok = CODE[ti];
      if (!span) {
        span = document.createElement('span');
        span.className = tok[0];
        out.appendChild(span);
      }
      var big = tok[0] === 'big';
      var n = big ? 1 : 3;
      span.textContent += tok[1].substr(ci, n);
      ci += n;
      if (ci >= tok[1].length) { ti++; ci = 0; span = null; }
      setTimeout(step, big ? 70 : 16);
    }
    step();
  }

  /* ---------------- Build + emulator ---------------- */
  var building = false;
  function runBuild(notify) {
    if (building) return;
    building = true;
    var btn = $('#run-btn');
    var screen = $('#screen');
    btn.classList.add('is-running');
    screen.classList.remove('is-booting', 'is-booted');
    $('.device-wrap').classList.add('is-on');
    sync();
    setTimeout(function () {
      screen.classList.add('is-booting');
      setTimeout(function () { screen.classList.add('is-booted'); }, reduceMotion ? 0 : 1400);
    }, reduceMotion ? 0 : 1560);
    setTimeout(function () {
      btn.classList.remove('is-running');
      building = false;
      if (notify) toast(T.toastBuild);
    }, reduceMotion ? 0 : 1820);
  }
  $('#run-btn').addEventListener('click', function () {
    goto('main');
    runBuild(true);
  });

  /* ---------------- Navigation + scroll spy ---------------- */
  var current = null;

  function goto(id, smooth) {
    var sec = document.getElementById(id);
    if (!sec) return;
    editor.scrollTo({ top: sec.offsetTop - (id === 'main' ? 0 : 8), behavior: smooth === false || reduceMotion ? 'auto' : 'smooth' });
    closeDrawer();
  }

  document.addEventListener('click', function (e) {
    var g = e.target.closest('[data-goto]');
    if (!g) return;
    if (g.hasAttribute('data-folder') && e.target.closest('.chev')) return;
    e.preventDefault();
    goto(g.getAttribute('data-goto'));
  });

  function setActive(sec) {
    if (current === sec) return;
    current = sec;
    var id = sec.id;
    $$('.tab').forEach(function (t) {
      var on = t.getAttribute('data-goto') === id;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      if (on && t.scrollIntoView) t.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });
    $$('.tree-file[data-goto]').forEach(function (t) { t.classList.toggle('is-active', t.getAttribute('data-goto') === id); });
    var path = sec.getAttribute('data-path');
    var chev = ' <i class="fa-solid fa-chevron-' + (RTL ? 'left' : 'right') + '"></i> ';
    var crumbs = 'my-portfolio' + chev + (path ? path + chev : '') + '<b>' + sec.getAttribute('data-file') + '</b>';
    $('#breadcrumbs').innerHTML = crumbs;
    $('#sb-lang').textContent = sec.getAttribute('data-lang');
    buildOutline(sec);
  }

  function buildOutline(sec) {
    var ol = $('#outline');
    ol.innerHTML = '';
    var heads = $$('h3', sec).filter(function (h) { return !h.closest('.ai-code'); }).slice(0, 9);
    if (sec.id === 'main') heads = [];
    heads.forEach(function (h) {
      var li = document.createElement('li');
      var b = document.createElement('button');
      b.textContent = h.textContent.replace(/[":{]/g, '').trim();
      b.addEventListener('click', function () {
        var top = h.getBoundingClientRect().top - code.getBoundingClientRect().top - 40;
        editor.scrollTo({ top: top, behavior: reduceMotion ? 'auto' : 'smooth' });
        closeDrawer();
      });
      li.appendChild(b);
      ol.appendChild(li);
    });
    if (!heads.length) {
      var li = document.createElement('li');
      li.innerHTML = '<button disabled>class KareemMustafa</button>';
      ol.appendChild(li);
    }
  }

  var ticking = false;
  editor.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var y = editor.scrollTop + editor.clientHeight * 0.35;
      var active = sections[0];
      sections.forEach(function (s) { if (s.offsetTop <= y) active = s; });
      if (editor.scrollTop + editor.clientHeight >= editor.scrollHeight - 4) active = sections[sections.length - 1];
      setActive(active);
      updateMinimapView();
      checkReveal();
    });
  }, { passive: true });

  /* ---------------- Explorer ---------------- */
  $$('[data-folder]').forEach(function (f) {
    f.addEventListener('click', function (e) {
      if (f.hasAttribute('data-goto') && !e.target.closest('.chev')) return; // projects folder navigates
      e.preventDefault();
      e.stopPropagation();
      var open = !f.classList.contains('is-open');
      f.classList.toggle('is-open', open);
      f.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  $('#act-explorer').addEventListener('click', function () {
    var wb = $('.workbench');
    wb.classList.toggle('no-explorer');
    this.classList.toggle('is-active', !wb.classList.contains('no-explorer'));
  });

  function openDrawer() { $('#explorer').classList.add('is-open'); $('#scrim').classList.add('is-on'); }
  function closeDrawer() { $('#explorer').classList.remove('is-open'); $('#scrim').classList.remove('is-on'); }
  $('#explorer-open').addEventListener('click', openDrawer);
  $('#explorer-close').addEventListener('click', closeDrawer);
  $('#scrim').addEventListener('click', closeDrawer);

  /* ---------------- Projects: tree, tilt, peek ---------------- */
  var projects = $$('.project');
  var treeProjects = $('#tree-projects');
  projects.forEach(function (p, i) {
    var b = document.createElement('button');
    b.className = 'tree-file';
    b.innerHTML = p.querySelector('.project-bar .fi').outerHTML + p.getAttribute('data-file');
    b.addEventListener('click', function () { closeDrawer(); openPeek(i); });
    treeProjects.appendChild(b);

    p.addEventListener('click', function () { openPeek(i); });

    if (finePointer && !reduceMotion) {
      p.addEventListener('mousemove', function (e) {
        var r = p.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        p.style.transform = 'perspective(900px) rotateX(' + (-y * 7) + 'deg) rotateY(' + (x * 9) + 'deg) translateY(-4px)';
      });
      p.addEventListener('mouseleave', function () { p.style.transform = ''; });
    }
  });

  var peek = $('#peek');
  var peekIndex = 0;
  function fillInfo(p) {
    var dl = $('#peek-info');
    dl.innerHTML = '';
    ['overview', 'problem', 'role', 'tech', 'features'].forEach(function (key) {
      var src = key === 'overview' ? p.querySelector('.project-desc') : p.querySelector('[data-info="' + key + '"]');
      if (!src) return;
      var dt = document.createElement('dt');
      var dd = document.createElement('dd');
      dt.textContent = T.info[key];
      if (key === 'features') {
        var ul = document.createElement('ul');
        ul.className = 'y-hl';
        src.textContent.split('|').forEach(function (f) {
          var li = document.createElement('li');
          li.textContent = f.trim();
          ul.appendChild(li);
        });
        dd.appendChild(ul);
      } else {
        dd.textContent = src.textContent.split('|').map(function (x) { return x.trim(); }).join(AR ? '، ' : ', ');
      }
      dl.appendChild(dt);
      dl.appendChild(dd);
    });
  }
  var visitLabel = $('#peek-link span').textContent;
  function setLink(a, p, attr) {
    var url = p.getAttribute(attr);
    a.hidden = !url;
    if (!url) return;
    a.href = url;
    a.querySelector('span').textContent = p.getAttribute(attr + '-label') || visitLabel;
  }

  /* Mobile apps: their screens swipe inside a phone frame */
  var track = $('#phone-track');
  var shotIndex = 0;
  function fillPhone(shots) {
    track.innerHTML = '';
    shots.forEach(function (s) {
      var img = document.createElement('img');
      img.src = s.getAttribute('data-shot');
      img.alt = s.textContent;
      track.appendChild(img);
    });
  }
  function showCaption() {
    var img = track.children[shotIndex];
    if (img) $('#shot-cap').textContent = img.alt + '  ' + (shotIndex + 1) + '/' + track.children.length;
  }
  function goShot(i) {
    var n = track.children.length;
    if (!n) return;
    shotIndex = (i + n) % n;
    track.scrollTo({ left: track.children[shotIndex].offsetLeft, behavior: reduceMotion ? 'auto' : 'smooth' });
    showCaption();
  }
  var shotT;
  track.addEventListener('scroll', function () {
    clearTimeout(shotT);
    shotT = setTimeout(function () {
      if (!track.clientWidth) return;
      shotIndex = Math.min(track.children.length - 1, Math.round(Math.abs(track.scrollLeft) / track.clientWidth));
      showCaption();
    }, 90);
  }, { passive: true });
  $('#shot-prev').addEventListener('click', function () { goShot(shotIndex - 1); });
  $('#shot-next').addEventListener('click', function () { goShot(shotIndex + 1); });
  $('#peek-app').addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    e.stopPropagation();
    goShot(shotIndex + ((e.key === 'ArrowRight') !== AR ? 1 : -1));
  });

  function openPeek(i) {
    peekIndex = (i + projects.length) % projects.length;
    var p = projects[peekIndex];
    $('#peek-img').src = p.querySelector('img').getAttribute('src');
    $('#peek-img').alt = p.querySelector('.project-title').textContent + ' screenshot';
    $('#peek-file').innerHTML = p.querySelector('.project-bar .fi').outerHTML + 'projects/' + p.getAttribute('data-file');
    $('#peek-title').textContent = p.querySelector('.project-title').textContent;
    $('#peek-stack').textContent = p.querySelector('.project-stack').textContent;
    fillInfo(p);
    setLink($('#peek-link'), p, 'data-url');
    setLink($('#peek-link2'), p, 'data-url2');
    var shots = $$('[data-shot]', p);
    $('#peek-img').hidden = shots.length > 0;
    $('#peek-app').hidden = !shots.length;
    fillPhone(shots);
    if (!peek.open) {
      if (peek.showModal) peek.showModal(); else peek.setAttribute('open', '');
    } else {
      peek.animate && peek.querySelector('.peek-body').animate([{ opacity: 0, transform: 'translateX(12px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'ease-out' });
    }
    peek.querySelector('.peek-body').scrollTop = 0;
    if (shots.length) { track.scrollLeft = 0; shotIndex = 0; showCaption(); }
  }
  function closePeek() { if (peek.close) peek.close(); else peek.removeAttribute('open'); }
  $('#peek-close').addEventListener('click', closePeek);
  $('#peek-prev').addEventListener('click', function () { openPeek(peekIndex - 1); });
  $('#peek-next').addEventListener('click', function () { openPeek(peekIndex + 1); });
  peek.addEventListener('click', function (e) { if (e.target === peek) closePeek(); });
  peek.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') openPeek(peekIndex + 1);
    if (e.key === 'ArrowLeft') openPeek(peekIndex - 1);
  });

  /* ---------------- An icon for every skill chip ---------------- */
  var SI = 'https://cdn.jsdelivr.net/npm/simple-icons@15/icons/';
  var ICONS = {
    // brands: [simple-icons slug, color] (null color = follow the text color)
    'flutter': ['flutter', '#54c5f8'], 'dart': ['dart', '#40c4ff'], 'kotlin': ['kotlin', '#a77bff'],
    'android': ['android', '#3ddc84'], 'ios': ['apple', null], 'laravel': ['laravel', '#ff2d20'],
    'firebase': ['firebase', '#ffca28'], 'json': ['json', null], 'sqlite': ['sqlite', '#4aa8e0'],
    'git': ['git', '#f05032'], 'github': ['github', null], 'ccna training': ['cisco', '#1ba0d7'],
    'git & github': ['git', '#f05032'], 'iti android': ['android', '#3ddc84'],
    // concepts: Font Awesome
    'cross-platform development': 'fa-solid fa-layer-group', 'responsive ui': 'fa-solid fa-mobile-screen-button',
    'restful apis': 'fa-solid fa-arrows-left-right', 'api integration': 'fa-solid fa-plug', 'authentication': 'fa-solid fa-lock',
    'computer networks': 'fa-solid fa-network-wired', 'tcp/ip': 'fa-solid fa-ethernet', 'routing & switching': 'fa-solid fa-route',
    'dns': 'fa-solid fa-globe', 'dhcp': 'fa-solid fa-tower-broadcast', 'lan/wan': 'fa-solid fa-sitemap',
    'it support': 'fa-solid fa-headset', 'system administration': 'fa-solid fa-server', 'network troubleshooting': 'fa-solid fa-screwdriver-wrench',
    'clean architecture': 'fa-solid fa-layer-group', 'mvvm': 'fa-solid fa-diagram-project', 'solid principles': 'fa-solid fa-cubes',
    'design patterns': 'fa-solid fa-puzzle-piece', 'reusable components': 'fa-solid fa-recycle',
    'object-oriented programming': 'fa-solid fa-cube', 'data structures': 'fa-solid fa-table-cells', 'algorithms': 'fa-solid fa-infinity',
    'software development life cycle': 'fa-solid fa-arrows-spin', 'problem solving': 'fa-solid fa-lightbulb', 'debugging': 'fa-solid fa-bug',
    'sql': 'fa-solid fa-database', 'sql / sqlite': 'fa-solid fa-database', 'local storage': 'fa-solid fa-hard-drive',
    'error handling': 'fa-solid fa-triangle-exclamation', 'performance optimization': 'fa-solid fa-gauge-high', 'version control': 'fa-solid fa-code-branch',
    'ai-assisted development': 'fa-solid fa-wand-magic-sparkles', 'ai api integration': 'fa-solid fa-robot', 'ai tools for software development': 'fa-solid fa-toolbox',
    'it & networking': 'fa-solid fa-network-wired',
    'mobile app development': 'fa-solid fa-mobile-screen', 'exploring artificial intelligence': 'fa-solid fa-brain',
    'learning new programming technologies': 'fa-solid fa-graduation-cap', 'data analysis': 'fa-solid fa-chart-line',
    'software engineering': 'fa-solid fa-laptop-code', 'mansoura university': 'fa-solid fa-building-columns',
    'gate technology': 'fa-solid fa-building', 'code icons': 'fa-solid fa-code', 'freelance': 'fa-solid fa-briefcase',
    'client work': 'fa-solid fa-handshake', 'nabd it': 'fa-solid fa-heart-pulse', 'al shroq limited': 'fa-solid fa-building',
    'it operations': 'fa-solid fa-server',
    'systems administration': 'fa-solid fa-server', 'dns management': 'fa-solid fa-globe', 'hosting & domain management': 'fa-solid fa-hard-drive',
    'website deployment': 'fa-solid fa-cloud-arrow-up', 'android development': ['android', '#3ddc84'],
    'web hosting': 'fa-solid fa-hard-drive', 'domain management': 'fa-solid fa-globe', 'microsoft 365': 'fa-brands fa-microsoft',
    'email administration': 'fa-solid fa-envelope', 'server management': 'fa-solid fa-server', 'lan / wan': 'fa-solid fa-sitemap',
    'rest apis': 'fa-solid fa-arrows-left-right', 'chatgpt': ['openai', '#10a37f'], 'claude': ['claude', '#d97757'], 'cursor': ['cursor', null],
    'saudi platforms': 'fa-solid fa-building-columns', 'it infrastructure': 'fa-solid fa-network-wired', 'cloud infrastructure': 'fa-solid fa-cloud'
  };
  $$('.arr li, .y-tags li, .commit-tags li').forEach(function (li) {
    var spec = ICONS[(li.getAttribute('data-ic') || li.textContent).trim().toLowerCase()];
    if (!spec) return;
    var ic;
    if (typeof spec === 'string') {
      ic = document.createElement('i');
      ic.className = spec + ' chip-ic';
    } else {
      ic = document.createElement('span');
      ic.className = 'brand-ic chip-ic' + (spec[1] ? '' : ' brand-fg');
      ic.style.setProperty('--icon', "url('" + SI + spec[0] + ".svg')");
      if (spec[1]) ic.style.setProperty('--brand', spec[1]);
    }
    ic.setAttribute('aria-hidden', 'true');
    li.insertBefore(ic, li.firstChild);
    li.classList.add('has-ic');
  });

  /* ---------------- AI tool cards: glow follows the pointer ---------------- */
  $$('.tool').forEach(function (t) {
    t.addEventListener('mousemove', function (e) {
      var r = t.getBoundingClientRect();
      t.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      t.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* ---------------- Reveal ---------------- */
  function countUp(el) {
    var to = +el.getAttribute('data-to');
    if (reduceMotion) { el.textContent = to; return; }
    var t0 = null;
    function f(t) {
      if (!t0) t0 = t;
      var k = Math.min(1, (t - t0) / 1400);
      el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(f);
    }
    requestAnimationFrame(f);
  }

  // clip-path hides the element from IntersectionObserver, so check rects on scroll instead
  var pending = [];
  function reveal(el, i) {
    el.style.setProperty('--d', (i * 0.09) + 's');
    el.classList.add('is-in');
    setTimeout(function () { el.style.removeProperty('--d'); }, 1400 + i * 90);
    $$('.counter', el).forEach(countUp);
    if (el.closest('#gitlog')) $('#gitlog').classList.add('is-drawn');
  }
  function checkReveal() {
    if (!pending.length) return;
    var r = editor.getBoundingClientRect();
    var limit = r.bottom - Math.min(80, r.height * 0.1);
    var n = 0;
    pending = pending.filter(function (el) {
      var b = el.getBoundingClientRect();
      if (b.top < limit) { reveal(el, b.bottom > r.top ? n++ : 0); return false; }
      return true;
    });
  }

  /* ---------------- Gutter + current line ---------------- */
  var gutter = $('#gutter');
  var lineCount = 0;
  function buildGutter() {
    var n = Math.ceil(code.scrollHeight / LH);
    if (n === lineCount) return;
    lineCount = n;
    var html = '';
    for (var i = 1; i <= n; i++) html += '<span>' + i + '</span>';
    gutter.innerHTML = html;
    gutter.style.height = (n * LH) + 'px';
  }

  var curLine = $('#current-line');
  var lastLine = null;
  editor.addEventListener('mousemove', function (e) {
    var r = editor.getBoundingClientRect();
    var y = e.clientY - r.top + editor.scrollTop;
    var line = Math.floor(y / LH);
    var col = Math.max(1, Math.floor((e.clientX - code.getBoundingClientRect().left) / 8.4) + 1);
    curLine.style.top = (line * LH) + 'px';
    if (lastLine) lastLine.classList.remove('is-current');
    lastLine = gutter.children[line] || null;
    if (lastLine) lastLine.classList.add('is-current');
    $('#sb-pos').textContent = 'Ln ' + (line + 1) + ', Col ' + col;
  });

  /* ---------------- Minimap ---------------- */
  var mm = $('#minimap');
  var mmTrack = $('#minimap-track');
  var mmView = $('#minimap-view');
  var scale = 1;
  function buildMinimap() {
    if (!mm.offsetParent) return;
    var total = code.scrollHeight;
    var h = mmTrack.clientHeight;
    scale = h / Math.max(total, 1);
    var cRect = code.getBoundingClientRect();
    var cs = getComputedStyle(document.documentElement);
    var colors = {
      H2: cs.getPropertyValue('--fg'), H3: cs.getPropertyValue('--k'), IMG: cs.getPropertyValue('--f'),
      PRE: cs.getPropertyValue('--t'), LI: cs.getPropertyValue('--s'), DD: cs.getPropertyValue('--fg-dim')
    };
    var frag = document.createDocumentFragment();
    $$('h2, h3, p, li, dd, dt, pre, .project', code).forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (!r.height) return;
      var rows = el.tagName === 'PRE' ? 14 : Math.max(1, Math.min(6, Math.round(r.height / 26)));
      var w = Math.min(100, Math.max(18, (el.textContent || '').length / 3));
      for (var j = 0; j < rows; j++) {
        var top = (r.top - cRect.top + j * (r.height / rows)) * scale;
        var i = document.createElement('i');
        i.style.top = top + 'px';
        i.style.width = (el.classList.contains('project') ? 70 : (j === rows - 1 ? w * 0.6 : w)) + '%';
        i.style.background = colors[el.tagName] || cs.getPropertyValue('--fg-faint');
        if (el.tagName === 'H2') { i.style.height = '4px'; }
        frag.appendChild(i);
      }
    });
    mmTrack.innerHTML = '';
    mmTrack.appendChild(frag);
    updateMinimapView();
  }
  function updateMinimapView() {
    mmView.style.top = (6 + editor.scrollTop * scale) + 'px';
    mmView.style.height = Math.max(20, editor.clientHeight * scale) + 'px';
  }
  var dragging = false;
  function mmScroll(e) {
    var r = mmTrack.getBoundingClientRect();
    var y = (e.clientY - r.top) / scale - editor.clientHeight / 2;
    editor.scrollTo({ top: y, behavior: 'auto' });
  }
  mm.addEventListener('mousedown', function (e) { dragging = true; editor.style.scrollBehavior = 'auto'; mmScroll(e); e.preventDefault(); });
  window.addEventListener('mousemove', function (e) { if (dragging) mmScroll(e); });
  window.addEventListener('mouseup', function () { if (dragging) { dragging = false; editor.style.scrollBehavior = ''; } });

  /* ---------------- Layout observers ---------------- */
  var relayoutT;
  function relayout() {
    clearTimeout(relayoutT);
    relayoutT = setTimeout(function () { buildGutter(); buildMinimap(); checkReveal(); }, 120);
  }
  if ('ResizeObserver' in window) {
    var ro = new ResizeObserver(relayout);
    ro.observe(code);
    ro.observe(editor);
  } else {
    window.addEventListener('resize', relayout);
  }
  window.addEventListener('load', relayout);

  /* ---------------- Command palette ---------------- */
  var palette = $('#palette');
  var pInput = $('#palette-input');
  var pList = $('#palette-list');
  var pSel = 0;
  var pItems = [];

  function paletteSource() {
    var items = sections.map(function (s) {
      return { label: s.getAttribute('data-file'), hint: s.getAttribute('data-lang'), run: function () { goto(s.id); } };
    });
    projects.forEach(function (p, i) {
      items.push({ label: 'projects/' + p.getAttribute('data-file'), hint: p.querySelector('.project-title').textContent, run: function () { openPeek(i); } });
    });
    items.push(
      { label: T.actRun[0], hint: T.actRun[1], run: function () { $('#run-btn').click(); } },
      { label: T.actTheme[0], hint: T.actTheme[1], run: toggleTheme },
      { label: T.actAi[0], hint: T.actAi[1], run: function () { goto('ai'); } },
      { label: T.actCv[0], hint: T.actCv[1], run: function () { downloadCV(); } },
      { label: T.actLang[0], hint: T.actLang[1], run: switchLang },
      { label: T.actMail[0], hint: T.actMail[1], run: function () { window.location.href = 'mailto:kareemabunaga@gmail.com'; } }
    );
    return items;
  }

  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function renderPalette() {
    var q = pInput.value.trim().toLowerCase();
    pItems = paletteSource().filter(function (it) {
      return !q || (it.label + ' ' + it.hint).toLowerCase().indexOf(q) !== -1;
    });
    pSel = Math.min(pSel, Math.max(0, pItems.length - 1));
    if (!pItems.length) { pList.innerHTML = '<li class="palette-empty">' + esc(T.noMatch) + '</li>'; return; }
    pList.innerHTML = pItems.map(function (it, i) {
      var label = esc(it.label);
      if (q) {
        var at = it.label.toLowerCase().indexOf(q);
        if (at !== -1) label = esc(it.label.slice(0, at)) + '<mark>' + esc(it.label.slice(at, at + q.length)) + '</mark>' + esc(it.label.slice(at + q.length));
      }
      return '<li role="option" data-i="' + i + '" class="' + (i === pSel ? 'is-sel' : '') + '">' + label + '<small>' + esc(it.hint) + '</small></li>';
    }).join('');
    var sel = pList.querySelector('.is-sel');
    if (sel) sel.scrollIntoView({ block: 'nearest' });
  }
  function openPalette() {
    palette.hidden = false;
    pInput.value = '';
    pSel = 0;
    renderPalette();
    setTimeout(function () { pInput.focus(); }, 10);
  }
  function closePalette() { palette.hidden = true; }
  function runPalette(i) {
    var it = pItems[i];
    closePalette();
    if (it) it.run();
  }
  pInput.addEventListener('input', function () { pSel = 0; renderPalette(); });
  pInput.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { pSel = Math.min(pItems.length - 1, pSel + 1); renderPalette(); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { pSel = Math.max(0, pSel - 1); renderPalette(); e.preventDefault(); }
    else if (e.key === 'Enter') { runPalette(pSel); }
    else if (e.key === 'Escape') { closePalette(); }
  });
  pList.addEventListener('click', function (e) {
    var li = e.target.closest('li[data-i]');
    if (li) runPalette(+li.getAttribute('data-i'));
  });
  palette.addEventListener('click', function (e) { if (e.target === palette) closePalette(); });
  $('#palette-open').addEventListener('click', openPalette);
  $('#act-search').addEventListener('click', openPalette);

  document.addEventListener('keydown', function (e) {
    var mod = e.ctrlKey || e.metaKey;
    if (mod && (e.key === 'k' || e.key === 'K' || e.key === 'p' || e.key === 'P')) { e.preventDefault(); palette.hidden ? openPalette() : closePalette(); }
    else if (e.key === 'Escape' && !palette.hidden) { closePalette(); }
  });

  /* ---------------- Language switch ---------------- */
  function switchLang() {
    window.location.href = LANG_URL + (current ? '#' + current.id : '');
  }
  $$('[data-lang-switch]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); switchLang(); });
  });

  /* ---------------- CV download ---------------- */
  function downloadCV() {
    var a = document.createElement('a');
    a.href = 'files/cv.pdf';
    a.download = 'Kareem-Mustafa-CV.pdf';
    document.body.appendChild(a);
    a.click();
    a.remove();
    toast(T.toastCv);
  }

  /* ---------------- Clock in the emulator ---------------- */
  function tick() {
    var d = new Date();
    $('#clock').textContent = d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2);
  }
  tick();
  setInterval(tick, 20000);

  /* ---------------- Boot ---------------- */
  setActive(sections[0]);
  buildGutter();

  var startAt = (location.hash || '').slice(1);
  splash(function () {
    if (startAt && document.getElementById(startAt) && startAt !== 'main') {
      setTimeout(function () { goto(startAt, false); }, 50);
    }
    pending = $$('[data-reveal]');
    checkReveal();
    typeHero(function () {
      $('#hero-actions').classList.add('is-in');
      setTimeout(runBuild, reduceMotion ? 0 : 300);
      relayout();
    });
    relayout();
  });
})();
