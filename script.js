/**
 * Kareem Mustafa: portfolio as a code editor.
 * Splash, typed hero, fake Gradle build + emulator boot, scroll spy,
 * gutter/minimap, command palette, project peek and a small terminal.
 */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(pointer: fine)').matches;
  var isMobile = function () { return window.matchMedia('(max-width: 860px)').matches; };
  var LH = 24;

  var AR = document.documentElement.lang === 'ar';
  var RTL = document.documentElement.dir === 'rtl';
  var T = AR ? {
    splash: ['جارٍ فتح my-portfolio…', 'فهرسة 11 مشروعًا…', 'مزامنة Gradle…', 'جاهز'],
    installing: 'جارٍ تثبيت KareemMustafa.apk على محاكي Pixel…',
    launched: 'تم تشغيل التطبيق. اكتب help لتستكشف المعرض من هنا.',
    toastBuild: 'تم البناء بنجاح: التطبيق يعمل على المحاكي',
    toastCv: 'جارٍ تحميل السيرة الذاتية',
    noMatch: 'لا يوجد ملف مطابق. جرّب "kt" أو "dart" أو "cv".',
    actRun: ['> تشغيل التطبيق', 'Gradle'], actTheme: ['> تبديل الثيم', 'فاتح / داكن'], actAi: ['> أدوات الذكاء الاصطناعي', 'Claude, Cursor, Codex'],
    actTerm: ['> إظهار أو إخفاء الطرفية', 'Ctrl `'], actCv: ['> تحميل السيرة الذاتية', 'cv.pdf'], actMail: ['> راسل كريم', 'kareemabunaga@gmail.com'],
    actLang: ['> English version', 'EN'],
    help: 'الأوامر المتاحة:',
    helpRows: [['about', 'من أنا'], ['skills', 'المهارات'], ['ai', 'أدوات الذكاء الاصطناعي'], ['projects', 'قائمة المشاريع'],
      ['open <n>', 'افتح المشروع رقم n'], ['contact', 'طرق التواصل'], ['cv', 'تحميل السيرة الذاتية'],
      ['goto <file>', 'انتقل إلى main أو skills أو ai أو projects أو about أو cv'], ['theme', 'تبديل الثيم'],
      ['lang', 'English version'], ['run', 'إعادة بناء وتشغيل التطبيق'], ['clear', 'مسح الطرفية']],
    about: ['كريم مصطفى، مهندس برمجيات مقيم في الرياض، المملكة العربية السعودية.',
      'خريج هندسة البرمجيات (جامعة المنصورة، 2024). أبني تطبيقات Flutter وKotlin منذ 2022،',
      'إلى جانب أنظمة Laravel وعمليات تقنية المعلومات والتطوير بمساعدة الذكاء الاصطناعي.'],
    skillsRows: [['موبايل', 'Flutter, Dart, Kotlin, Android, iOS'], ['باك إند', 'Laravel, REST APIs, JSON, Firebase'],
      ['IT', 'الشبكات، TCP/IP، DNS، DHCP، إدارة الأنظمة'], ['المعمارية', 'Clean Architecture, MVVM, SOLID'],
      ['البيانات', 'SQL, SQLite، التخزين المحلي'], ['الممارسات', 'Git, GitHub، تتبّع الأخطاء، تحسين الأداء']],
    aiTitle: 'أدوات الذكاء الاصطناعي التي أعمل بها:',
    aiRows: [['Claude', 'من Anthropic'], ['Cursor', 'محرر أكواد بالذكاء الاصطناعي'], ['Codex', 'وكيل برمجة من OpenAI'], ['ChatGPT', 'من OpenAI'], ['GitHub Copilot', 'من GitHub'], ['Gemini', 'من Google']],
    aiPractices: 'الممارسات: التطوير بمساعدة AI، ربط واجهات AI، أدوات AI لتطوير البرمجيات',
    openHint: 'اكتب open ورقم المشروع لقراءة تفاصيله.',
    openErr: function (a) { return 'open: لا يوجد مشروع "' + a + '". اكتب projects لعرض القائمة.'; },
    opening: function (f) { return 'جارٍ فتح ' + f + '…'; },
    contact: ['البريد', 'الهاتف', 'واتساب', 'لينكدإن'],
    hire: 'اختيار رائع. هذه طرق التواصل معي:',
    gotoErr: function (a) { return 'goto: ملف غير معروف "' + a + '". جرّب main أو skills أو ai أو projects أو about أو cv.'; },
    themeSet: function (t) { return 'تم تغيير الثيم إلى ' + (t === 'dark' ? 'الداكن' : 'الفاتح') + '.'; },
    sudo: 'محاولة جيدة. الصلاحية متاحة فقط لـ: sudo hire-me',
    notFound: function (c) { return 'الأمر غير موجود: ' + c + '. اكتب help لعرض الأوامر.'; }
  } : {
    splash: ['Opening my-portfolio…', 'Indexing 11 projects…', 'Syncing Gradle…', 'Ready'],
    installing: 'Installing KareemMustafa.apk on Pixel emulator…',
    launched: 'App launched. Type help to explore this portfolio from here.',
    toastBuild: 'BUILD SUCCESSFUL: app launched on the emulator',
    toastCv: 'Downloading cv.pdf',
    noMatch: 'No matching file. Try "kt", "dart" or "cv".',
    actRun: ['> Run app', 'Gradle'], actTheme: ['> Toggle theme', 'light / dark'], actAi: ['> AI toolkit', 'Claude, Cursor, Codex'],
    actTerm: ['> Toggle terminal', 'Ctrl `'], actCv: ['> Download CV', 'cv.pdf'], actMail: ['> Email Kareem', 'kareemabunaga@gmail.com'],
    actLang: ['> النسخة العربية', 'ع'],
    help: 'Available commands:',
    helpRows: [['about', 'who I am'], ['skills', 'what I work with'], ['ai', 'AI tools I build with'], ['projects', 'list my apps'],
      ['open <n>', 'open project number n'], ['contact', 'how to reach me'], ['cv', 'download my CV'],
      ['goto <file>', 'jump to main, skills, ai, projects, about or cv'], ['theme', 'switch light or dark'],
      ['lang', 'النسخة العربية'], ['run', 'build and launch the app again'], ['clear', 'clear the terminal']],
    about: ['Kareem Mustafa, Software Engineer based in Riyadh, Saudi Arabia.',
      'Software Engineering graduate (Mansoura University, 2024). Building Flutter and Kotlin apps since 2022,',
      'plus Laravel systems, IT operations, and AI-assisted development.'],
    skillsRows: [['Mobile', 'Flutter, Dart, Kotlin, Android, iOS'], ['Backend', 'Laravel, REST APIs, JSON, Firebase'],
      ['IT', 'Networks, TCP/IP, DNS, DHCP, System Administration'], ['Architecture', 'Clean Architecture, MVVM, SOLID'],
      ['Data', 'SQL, SQLite, Local Storage'], ['Practices', 'Git, GitHub, Debugging, Performance']],
    aiTitle: 'AI tools I build with:',
    aiRows: [['Claude', 'by Anthropic'], ['Cursor', 'AI code editor'], ['Codex', 'coding agent by OpenAI'], ['ChatGPT', 'by OpenAI'], ['GitHub Copilot', 'by GitHub'], ['Gemini', 'by Google']],
    aiPractices: 'Practices: AI-Assisted Development, AI API Integration, AI Tools for Software Development',
    openHint: 'Type open <number> to read about one.',
    openErr: function (a) { return 'open: no project "' + a + '". Run projects to see the list.'; },
    opening: function (f) { return 'Opening ' + f + '…'; },
    contact: ['Email', 'Phone', 'WhatsApp', 'LinkedIn'],
    hire: 'Great choice. Here is how to reach me:',
    gotoErr: function (a) { return 'goto: unknown file "' + a + '". Try main, skills, ai, projects, about or cv.'; },
    themeSet: function (t) { return 'Theme set to ' + t + '.'; },
    sudo: 'Nice try. Permission is only granted for: sudo hire-me',
    notFound: function (c) { return 'command not found: ' + c + '. Type help to see what works.'; }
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
    ['c', "// Hi, I'm Kareem. I build mobile apps, web systems and IT solutions.\n"],
    ['k', 'package '], ['p', 'dev.kareem.portfolio\n\n'],
    ['a', '@Developer\n'],
    ['k', 'class\n'],
    ['big', 'KareemMustafa'],
    ['p', '\n    : '], ['t', 'SoftwareEngineer'], ['p', '() {\n'],
    ['k', '    override val '], ['p', 'role = '], ['s', '"Software Engineer"'], ['p', '\n'],
    ['k', '    override val '], ['p', 'location = '], ['s', '"Riyadh, Saudi Arabia"'], ['p', '\n'],
    ['k', '    val '], ['p', 'since = '], ['n', '2022'], ['p', '\n'],
    ['k', '    val '], ['p', 'stack = '], ['f', 'listOf'], ['p', '('], ['s', '"Flutter"'], ['p', ', '], ['s', '"Kotlin"'], ['p', ', '], ['s', '"Laravel"'], ['p', ', '], ['s', '"iOS"'], ['p', ')\n'],
    ['k', '    val '], ['p', 'ai = '], ['f', 'listOf'], ['p', '('], ['s', '"Claude"'], ['p', ', '], ['s', '"Cursor"'], ['p', ', '], ['s', '"Codex"'], ['p', ')\n\n'],
    ['k', '    fun '], ['f', 'hire'], ['p', '() = '], ['f', 'contact'], ['p', '('], ['s', '"kareemabunaga@gmail.com"'], ['p', ')\n'],
    ['p', '}']
  ];

  if (AR) {
    CODE[0] = ['c', '// أهلاً، أنا كريم. أبني تطبيقات موبايل وأنظمة ويب وحلولاً تقنية\n'];
    CODE.forEach(function (tok, i) {
      if (tok[1] === '"Software Engineer"') CODE[i] = ['s', '"مهندس برمجيات"'];
      if (tok[1] === '"Riyadh, Saudi Arabia"') CODE[i] = ['s', '"الرياض، السعودية"'];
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

  /* ---------------- Terminal ---------------- */
  var termOut = $('#term-out');
  var term = $('#term');
  var panel = $('#panel');

  function print(text, cls, html) {
    var p = document.createElement('p');
    p.dir = 'auto';
    if (cls) p.className = cls;
    if (html) p.innerHTML = text; else p.textContent = text;
    termOut.appendChild(p);
    term.scrollTop = term.scrollHeight;
    return p;
  }

  function setPanel(open) {
    panel.classList.toggle('is-closed', !open);
    $('#act-terminal').classList.toggle('is-active', open);
    if (open && !isMobile()) setTimeout(function () { $('#term-input').focus({ preventScroll: true }); }, 300);
  }
  function togglePanel() { setPanel(panel.classList.contains('is-closed')); }
  $('#panel-close').addEventListener('click', function () { setPanel(false); });
  $('#sb-terminal').addEventListener('click', togglePanel);
  $('#act-terminal').addEventListener('click', togglePanel);
  term.addEventListener('click', function (e) { if (e.target.tagName !== 'A') $('#term-input').focus(); });

  /* ---------------- Build + emulator ---------------- */
  var building = false;
  function runBuild() {
    if (building) return;
    building = true;
    var btn = $('#run-btn');
    var wrap = $('.device-wrap');
    var screen = $('#screen');
    btn.classList.add('is-running');
    screen.classList.remove('is-booting', 'is-booted');
    wrap.classList.add('is-on');
    sync();

    var lines = [
      ['❯ ./gradlew installDebug', 'cmd'],
      ['> Task :app:preBuild UP-TO-DATE', 'dim'],
      ['> Task :app:compileDebugKotlin', 'dim'],
      ['> Task :app:mergeDebugResources', 'dim'],
      ['> Task :app:packageDebug', 'dim'],
      ['BUILD SUCCESSFUL in 1s', 'ok'],
      [T.installing, 'info'],
      [T.launched, 'warn']
    ];
    var dt = reduceMotion ? 0 : 260;
    lines.forEach(function (l, i) {
      setTimeout(function () {
        print(l[0], l[1]);
        if (i === 6) {
          screen.classList.add('is-booting');
          setTimeout(function () { screen.classList.add('is-booted'); }, reduceMotion ? 0 : 1400);
        }
        if (i === lines.length - 1) {
          btn.classList.remove('is-running');
          building = false;
          if (panel.classList.contains('is-closed')) toast(T.toastBuild);
        }
      }, i * dt);
    });
  }
  $('#run-btn').addEventListener('click', function () {
    termOut.innerHTML = '';
    if (!isMobile()) setPanel(true);
    goto('main');
    runBuild();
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
  function openPeek(i) {
    peekIndex = (i + projects.length) % projects.length;
    var p = projects[peekIndex];
    $('#peek-img').src = p.querySelector('img').getAttribute('src');
    $('#peek-img').alt = p.querySelector('.project-title').textContent + ' screenshot';
    $('#peek-file').innerHTML = p.querySelector('.project-bar .fi').outerHTML + 'projects/' + p.getAttribute('data-file');
    $('#peek-title').textContent = p.querySelector('.project-title').textContent;
    $('#peek-stack').textContent = p.querySelector('.project-stack').textContent;
    $('#peek-desc').textContent = p.querySelector('.project-desc').textContent;
    var url = p.getAttribute('data-url');
    $('#peek-link').hidden = !url;
    if (url) $('#peek-link').href = url;
    if (!peek.open) {
      if (peek.showModal) peek.showModal(); else peek.setAttribute('open', '');
    } else {
      peek.animate && peek.querySelector('.peek-body').animate([{ opacity: 0, transform: 'translateX(12px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'ease-out' });
    }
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
    'it operations': 'fa-solid fa-server'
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
      { label: T.actTerm[0], hint: T.actTerm[1], run: togglePanel },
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
    else if (mod && e.key === '`') { e.preventDefault(); togglePanel(); }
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

  /* ---------------- Terminal commands ---------------- */
  var history = [];
  var hIndex = 0;
  var COMMANDS = {
    help: function () {
      print(T.help, 'info');
      T.helpRows.forEach(function (c) { print('  ' + (c[0] + '              ').slice(0, 14) + c[1], 'dim'); });
    },
    about: function () {
      print(T.about[0]);
      print(T.about[1], 'dim');
      print(T.about[2], 'dim');
    },
    whoami: function () { COMMANDS.about(); },
    skills: function () {
      [['Android', 92], ['Flutter', 88]].forEach(function (s) {
        var bar = new Array(Math.round(s[1] / 5) + 1).join('█') + new Array(21 - Math.round(s[1] / 5)).join('░');
        print((s[0] + '                    ').slice(0, 12) + bar + ' ' + s[1] + '%', 'ok');
      });
      T.skillsRows.forEach(function (s) {
        print((s[0] + '              ').slice(0, 12) + s[1], 'dim');
      });
    },
    projects: function () {
      projects.forEach(function (p, i) {
        print('  ' + (i + 1) + '  ' + (p.getAttribute('data-file') + '                         ').slice(0, 24) + p.querySelector('.project-stack').textContent, i % 2 ? 'dim' : '');
      });
      print(T.openHint, 'info');
    },
    ls: function () { COMMANDS.projects(); },
    ai: function () {
      print(T.aiTitle, 'info');
      T.aiRows.forEach(function (t) {
        print('  ' + (t[0] + '                ').slice(0, 16) + t[1], 'ok');
      });
      print(T.aiPractices, 'dim');
    },
    open: function (arg) {
      var n = parseInt(arg, 10);
      var idx = -1;
      if (!isNaN(n)) idx = n - 1;
      else if (arg) projects.forEach(function (p, i) { if (p.getAttribute('data-file').toLowerCase().indexOf(arg.toLowerCase()) !== -1 && idx < 0) idx = i; });
      if (idx < 0 || idx >= projects.length) { print(T.openErr(arg || ''), 'warn'); return; }
      print(T.opening(projects[idx].getAttribute('data-file')), 'ok');
      openPeek(idx);
    },
    contact: function () {
      var pad = function (w) { return (w + '          ').slice(0, 10); };
      print(pad(T.contact[0]) + '<a href="mailto:kareemabunaga@gmail.com" dir="ltr">kareemabunaga@gmail.com</a>', '', true);
      print(pad(T.contact[1]) + '<a href="tel:+966530572149" dir="ltr">+966 530572149</a>', '', true);
      print(pad(T.contact[2]) + '<a href="https://wa.me/201024115925" target="_blank" rel="noopener" dir="ltr">+20 1024115925</a>', '', true);
      print(pad(T.contact[3]) + '<a href="https://www.linkedin.com/in/karim-mustafa-451471216" target="_blank" rel="noopener" dir="ltr">karim-mustafa</a>', '', true);
    },
    hire: function () { print(T.hire, 'ok'); COMMANDS.contact(); },
    cv: function () { downloadCV(); print(T.toastCv, 'ok'); },
    lang: function () { switchLang(); },
    goto: function (arg) {
      var map = { main: 'main', 'main.kt': 'main', home: 'main', skills: 'skills', 'skills.json': 'skills', ai: 'ai', 'ai.config.ts': 'ai', projects: 'portfolio', portfolio: 'portfolio', about: 'about', 'about.log': 'about', cv: 'cv', resume: 'cv', 'resume.yaml': 'cv' };
      var id = map[(arg || '').toLowerCase()];
      if (!id) { print(T.gotoErr(arg || ''), 'warn'); return; }
      goto(id);
    },
    cd: function (arg) { COMMANDS.goto(arg); },
    theme: function (arg) {
      if (arg === 'dark' || arg === 'light') setTheme(arg); else toggleTheme();
      print(T.themeSet(document.documentElement.getAttribute('data-theme')), 'ok');
    },
    run: function () { termOut.innerHTML = ''; runBuild(); },
    clear: function () { termOut.innerHTML = ''; },
    date: function () { print(AR ? new Date().toLocaleString('ar-SA-u-nu-latn-ca-gregory') : new Date().toString()); },
    echo: function (arg) { print(arg || ''); },
    sudo: function (arg) {
      if (/hire/.test(arg || '')) { COMMANDS.hire(); return; }
      print(T.sudo, 'warn');
    }
  };

  $('#term-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var input = $('#term-input');
    var raw = input.value.trim();
    input.value = '';
    print('❯ ' + raw, 'cmd');
    if (!raw) return;
    history.push(raw);
    hIndex = history.length;
    var parts = raw.split(/\s+/);
    var cmd = parts.shift().toLowerCase();
    var fn = COMMANDS[cmd];
    if (fn) fn(parts.join(' '));
    else print(T.notFound(cmd), 'warn');
  });
  $('#term-input').addEventListener('keydown', function (e) {
    if (e.key === 'ArrowUp' && history.length) { hIndex = Math.max(0, hIndex - 1); this.value = history[hIndex]; e.preventDefault(); }
    if (e.key === 'ArrowDown' && history.length) { hIndex = Math.min(history.length, hIndex + 1); this.value = history[hIndex] || ''; e.preventDefault(); }
    if (e.key === 'Tab') {
      e.preventDefault();
      var v = this.value.toLowerCase();
      var m = Object.keys(COMMANDS).filter(function (k) { return k.indexOf(v) === 0; });
      if (m.length === 1) this.value = m[0] + ' ';
      else if (m.length > 1) print(m.join('   '), 'dim');
    }
  });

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
  if (isMobile()) setPanel(false);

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
