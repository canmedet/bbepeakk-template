/* ==========================================================================
   Cinevia — ortak arayüz: sidebar, topbar, footer, bileşenler, yardımcılar
   Saf JavaScript, bağımlılık yok. Durum localStorage'da tutulur (demo).
   ========================================================================== */
(function () {
  'use strict';
  const D = window.DB, IC = window.IC;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const lower = (s) => String(s).toLocaleLowerCase('tr');
  const qs = (k) => new URLSearchParams(location.search).get(k);

  /* ---------- durum (localStorage) ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem('cv_' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('cv_' + k, JSON.stringify(v)); } catch (e) { /* file:// veya gizli mod */ } }
  };
  const inList = (k, id) => store.get(k, []).indexOf(id) > -1;
  const toggleList = (k, id) => { const a = store.get(k, []); const i = a.indexOf(id); if (i > -1) a.splice(i, 1); else a.unshift(id); store.set(k, a); return i === -1; };
  const DEFAULT_USER = { name: 'admin', av: 0, vip: true };
  const user = () => { const u = store.get('user', DEFAULT_USER); return u || null; };

  /* ---------- URL yardımcıları ---------- */
  const url = (t) => (t.type === 'film' ? 'film.html' : 'dizi.html') + '?id=' + t.id;
  const watchUrl = (t, s, e) => 'izle.html?id=' + t.id + (t.type === 'dizi' ? '&s=' + (s || 1) + '&e=' + (e || 1) : '');
  const meta = (t) => t.year + ' · ' + t.genres.slice(0, 2).join(', ');

  /* ---------- bileşenler ---------- */
  const C = {
    poster(t, o) {
      o = o || {};
      const top = t.ribbon ? '<span class="ribbon">' + esc(t.ribbon) + '</span>' : (o.lang !== false && t.lang ? '<span class="lang">' + t.lang.map((l) => '<span>' + l + '</span>').join('') + '</span>' : '');
      return '<a class="poster' + (o.boxed ? ' boxed' : '') + '" href="' + url(t) + '" title="' + esc(t.title) + '">' +
        '<div class="media"><img loading="lazy" src="' + t.poster + '" alt="' + esc(t.title) + '">' + top +
        '<span class="rate">' + IC.star + t.rating.toFixed(1) + '</span>' +
        (o.badge !== false && t.badge ? '<span class="badge">' + esc(t.badge) + '</span>' : '') +
        '<span class="play">' + IC.play + '</span></div>' +
        '<div class="info"><div class="t">' + esc(t.title) + '</div><div class="m">' + esc(o.sub || meta(t)) + '</div></div></a>';
    },
    wide(t, o) {
      o = o || {};
      return '<a class="wide" href="' + (o.href || watchUrl(t, o.s, o.e)) + '"><div class="media"><img loading="lazy" src="' + (o.img || t.wide) + '" alt="' + esc(t.title) + '">' +
        (o.ep ? '<span class="ep tag accent">' + esc(o.ep) + '</span>' : '') +
        (o.dur ? '<span class="dur">' + esc(o.dur) + '</span>' : '') +
        (o.p != null ? '<span class="bar"><i style="width:' + o.p + '%"></i></span>' : '') +
        '</div><div class="t">' + esc(o.title || t.title) + '</div><div class="m">' + esc(o.sub || meta(t)) + '</div></a>';
    },
    story(t, seen) {
      return '<button class="story' + (seen ? ' seen' : '') + '" data-trailer="' + t.id + '" type="button"><div class="ring"><span><img loading="lazy" src="' + t.poster + '" alt=""></span></div>' +
        '<span class="y">' + t.year + '</span><div class="t">' + esc(t.title) + '</div></button>';
    },
    col(c) {
      const imgs = c.items.slice(0, 3).map((id) => '<img loading="lazy" src="' + D.byId[id].poster + '" alt="">').join('');
      return '<a class="col-card" href="koleksiyon.html?id=' + c.id + '"><div class="stack">' + imgs + '</div><div class="t">' + esc(c.name) + '</div>' +
        '<div class="m"><span>@' + esc(c.user) + '</span><b>' + c.items.length + ' yapım</b></div></a>';
    },
    news(n, feature) {
      return '<a class="news' + (feature ? ' feature' : '') + '" href="haber.html?id=' + n.id + '"><div class="th"><img loading="lazy" src="' + n.img + '" alt=""><span class="tag accent">' + esc(n.tag) + '</span></div>' +
        '<div class="b"><div class="t">' + esc(n.title) + '</div><div class="x">' + esc(n.ex) + '</div>' +
        '<div class="m"><span>' + IC.calendar + esc(n.date) + '</span><span>' + IC.clock + esc(n.read) + ' okuma</span></div></div></a>';
    },
    rank(t, i, pts) {
      return '<a class="rank" href="' + url(t) + '"><span class="n">' + (i + 1) + '</span><img loading="lazy" src="' + t.poster + '" alt="">' +
        '<div><div class="t">' + esc(t.title) + '</div><div class="m">' + t.year + ' · ' + (t.type === 'dizi' ? t.seasons + ' Sezon' : t.duration) + ' · ' + esc(t.country) + '</div>' +
        '<div class="g">' + t.genres.map((g) => '<span class="tag">' + esc(g) + '</span>').join('') + '<span class="tag imdb">IMDb ' + t.imdb.toFixed(1) + '</span></div></div>' +
        '<div class="p"><b>' + (pts || '') + '</b><small>izlenme puanı</small></div></a>';
    },
    mini(t, sub) {
      return '<a class="mini" href="' + url(t) + '"><img loading="lazy" src="' + t.poster + '" alt=""><div><div class="t">' + esc(t.title) + '</div><div class="m">' + esc(sub || meta(t)) + '</div></div></a>';
    },
    empty(title, text, icon) {
      return '<div class="empty">' + (IC[icon] || IC.info) + '<h3>' + esc(title) + '</h3><p>' + esc(text) + '</p></div>';
    }
  };

  /* ---------- toast & modal ---------- */
  let toastT;
  function toast(msg, icon) {
    let el = $('.toast');
    if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.innerHTML = (IC[icon] || IC.check) + '<span>' + esc(msg) + '</span>';
    requestAnimationFrame(() => el.classList.add('show'));
    clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2600);
  }
  function modal(o) {
    closeModal(true);
    const scrim = document.createElement('div'); scrim.className = 'scrim';
    const m = document.createElement('div'); m.className = 'modal' + (o.video ? ' video' : ''); m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
    m.innerHTML = '<div class="hd">' + (o.title && !o.video ? '<h3>' + esc(o.title) + '</h3>' : '<span></span>') + '<button class="close" type="button" aria-label="Kapat">' + IC.close + '</button></div>' + o.html;
    document.body.append(scrim, m);
    requestAnimationFrame(() => { scrim.classList.add('open'); m.classList.add('open'); });
    scrim.onclick = () => closeModal(); $('.close', m).onclick = () => closeModal();
    if (o.onOpen) o.onOpen(m);
    return m;
  }
  function closeModal(now) {
    $$('.scrim, .modal').forEach((el) => { el.classList.remove('open'); if (now) el.remove(); else setTimeout(() => el.remove(), 300); });
  }
  function trailer(id) {
    const t = D.byId[id]; if (!t) return;
    const seen = store.get('stories', []); if (seen.indexOf(id) < 0) { seen.push(id); store.set('stories', seen); }
    $$('.story[data-trailer="' + id + '"]').forEach((s) => s.classList.add('seen'));
    modal({ video: true, html: '<div class="player"><div class="poster-bg" style="background-image:url(' + t.wide + ')"></div>' +
      '<button class="big-play" type="button" aria-label="Oynat">' + IC.play + '</button>' +
      '<div class="msg"><div><h3>' + esc(t.title) + ' — Fragman</h3><p style="color:var(--muted);margin-top:6px">Bu bir HTML şablonudur. Fragman videosunu (ör. &lt;video&gt; ya da YouTube embed) buraya ekleyebilirsiniz.</p></div></div>' +
      '<div class="note">' + esc(t.title) + ' · ' + t.year + ' · Resmî Fragman</div></div>',
      onOpen(m) { const p = $('.player', m); $('.big-play', m).onclick = () => p.classList.add('clicked'); } });
  }

  /* ---------- sidebar ---------- */
  const PF = {}; D.platforms.forEach((p) => { PF[p[0]] = p; });
  const pf = (name) => { const p = PF[name]; return '<span class="pf" style="background:' + p[1] + '">' + p[2] + '</span>'; };
  const MENU = [
    ['home', 'index.html', 'home', 'Anasayfa'], ['kesfet', 'kesfet.html', 'compass', 'Keşfet'], ['trend', 'trendler.html', 'trend', 'Trendler'],
    ['takvim', 'takvim.html', 'calendar', 'Takvim'], ['dizi', 'kesfet.html?tur=dizi', 'tv', 'TV Dizileri'], ['film', 'kesfet.html?tur=film', 'film', 'Sinema Filmleri'],
    ['haber', 'haberler.html', 'news', 'Haberler'], ['liste', 'profil.html#liste', 'list', 'İstek Listesi'], ['forum', 'forum.html', 'feed', 'Sosyal Akış'],
    ['vip', 'kayit.html?vip=1', 'crown', 'VIP Bölümü', '<span class="badge">VIP</span>']
  ];
  const PLATFORM_MENU = ['Disney+', 'Netflix', 'BluTV', 'Exxen'];
  const MENU2 = [['canli', 'takvim.html#canli', 'live', 'Canlı TV', '<span class="badge" style="background:var(--danger)">CANLI</span>'], ['birlikte', 'izle.html?id=dahmer&s=1&e=1', 'users', 'Birlikte İzle'], ['enler', 'trendler.html?donem=gun', 'fire', 'Günün En İyileri']];
  const TOP10 = [['lastofus', '9.8K'], ['dahmer', '8.1K'], ['dune2', '7.6K'], ['hotd', '6.9K'], ['oppenheimer', '6.2K'], ['blackmirror', '5.4K'], ['crown', '4.8K'], ['romulus', '4.1K'], ['dark', '3.7K'], ['got', '3.2K']];
  const DAY = 864e5;
  const UPCOMING = [['Dune: Bölüm Üç', 'x-dune', 12.4], ['The Last of Us 3. Sezon', 'w-lastofus', 41.2], ['House of the Dragon 3. Sezon', 'hero-dahmer', 73.6]];

  function sidebar(nav) {
    const el = $('#sidebar'); if (!el) return;
    const item = (m) => '<a href="' + m[1] + '" data-k="' + m[0] + '"' + (m[0] === nav ? ' class="on" aria-current="page"' : '') + '>' + (IC[m[2]] || '') + '<span>' + m[3] + '</span>' + (m[4] || '') + '</a>';
    const start = Date.now();
    el.innerHTML =
      '<a class="brand" href="index.html" aria-label="Cinevia anasayfa">' + IC.logo + '<span>Cine<b>via</b></span></a>' +
      '<form class="side-search" action="kesfet.html" role="search" autocomplete="off">' + IC.search + '<input name="q" type="search" placeholder="Film, dizi, oyuncu ara..." aria-label="Ara"><div class="suggest"></div></form>' +
      '<nav class="side-sec" aria-label="Ana menü"><div class="side-title">Menü</div><div class="side-menu">' + MENU.map(item).join('') +
      PLATFORM_MENU.map((p) => '<a href="kesfet.html?platform=' + encodeURIComponent(p) + '" data-k="pf-' + p + '"' + (nav === 'pf-' + p ? ' class="on"' : '') + '>' + pf(p) + '<span>' + p + (p === 'Netflix' ? ' Bölümü' : p === 'Disney+' ? '' : ' Bölümü') + '</span></a>').join('') +
      MENU2.map(item).join('') + '</div></nav>' +
      '<div class="side-sec"><div class="side-title">Popüler Türler</div><div class="genre-chips" style="margin:0">' +
      ['Aksiyon', 'Bilim Kurgu', 'Dram', 'Gerilim', 'Korku', 'Komedi', 'Suç', 'Fantastik'].map((g) => '<a class="chip" href="kesfet.html?genre=' + encodeURIComponent(g) + '">' + g + '</a>').join('') + '</div></div>' +
      '<div class="side-sec"><div class="side-title">Günün En İyileri</div><ol class="top-list">' +
      TOP10.map((x, i) => { const t = D.byId[x[0]]; return '<li><a href="' + url(t) + '"><span class="n">' + (i + 1) + '</span><span style="min-width:0"><span class="t" style="display:block">' + esc(t.title) + '</span><span class="p">+' + x[1] + ' puan</span></span></a></li>'; }).join('') + '</ol></div>' +
      '<div class="side-sec"><div class="side-title">Beklenen Yapımlar</div><div class="upcoming">' +
      UPCOMING.map((u) => '<a href="takvim.html"><img loading="lazy" src="' + D.I(u[1]) + '" alt=""><span class="o"><span class="t">' + esc(u[0]) + '</span><span class="cd" data-to="' + Math.round(start + u[2] * DAY) + '"></span></span></a>').join('') + '</div></div>' +
      '<div class="side-sec"><div class="side-title">Çeviri Durumu</div>' +
      [['dahmer', 'S2 B4', 80], ['hotd', 'S2 B8', 45], ['presumed', 'S1 B6', 20]].map((x) => { const t = D.byId[x[0]]; return '<div style="margin:0 4px 12px"><div style="display:flex;justify-content:space-between;font-size:12px"><span>' + esc(t.title) + ' <span style="color:var(--muted)">' + x[1] + '</span></span><b style="color:var(--accent-2)">%' + x[2] + '</b></div><div class="strength"><i style="width:' + x[2] + '%;background:var(--accent)"></i></div></div>'; }).join('') + '</div>' +
      '<div class="side-foot">© ' + new Date().getFullYear() + ' Cinevia<br>Açık kaynak HTML şablonu · Demo içerik</div>';
    const tick = () => $$('.cd[data-to]', el).forEach((c) => {
      let s = Math.max(0, Math.floor((+c.dataset.to - Date.now()) / 1000));
      const d = Math.floor(s / 86400); s %= 86400; const h = Math.floor(s / 3600); s %= 3600; const m = Math.floor(s / 60); s %= 60;
      const p = (n) => String(n).padStart(2, '0');
      c.textContent = d + 'g ' + p(h) + ':' + p(m) + ':' + p(s);
    });
    tick(); setInterval(tick, 1000);
    searchBox($('.side-search', el));
  }

  function searchBox(form) {
    const inp = $('input', form), box = $('.suggest', form); let cur = -1;
    const render = () => {
      const v = lower(inp.value.trim()); cur = -1;
      if (v.length < 2) { box.classList.remove('open'); return; }
      const res = D.titles.filter((t) => lower(t.title).indexOf(v) > -1 || t.genres.some((g) => lower(g).indexOf(v) > -1)).slice(0, 5);
      box.innerHTML = (res.length ? res.map((t) => '<a href="' + url(t) + '"><img src="' + t.poster + '" alt=""><div><div class="t">' + esc(t.title) + '</div><div class="m">' + (t.type === 'dizi' ? 'Dizi' : 'Film') + ' · ' + t.year + '</div></div></a>').join('') :
        '<div class="m" style="padding:10px;color:var(--muted);font-size:12px">Sonuç bulunamadı</div>') +
        '<a class="all" href="kesfet.html?q=' + encodeURIComponent(inp.value.trim()) + '">Tüm sonuçları gör</a>';
      box.classList.add('open');
    };
    inp.addEventListener('input', render);
    inp.addEventListener('focus', render);
    inp.addEventListener('keydown', (e) => {
      const links = $$('a', box); if (!box.classList.contains('open') || !links.length) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault(); cur = (cur + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length;
        links.forEach((a, i) => a.classList.toggle('on', i === cur));
      } else if (e.key === 'Enter' && cur > -1) { e.preventDefault(); location.href = links[cur].href; }
      else if (e.key === 'Escape') box.classList.remove('open');
    });
    document.addEventListener('click', (e) => { if (!form.contains(e.target)) box.classList.remove('open'); });
  }

  /* ---------- topbar ---------- */
  const TOPNAV = [['kesfet', 'kesfet.html', 'Keşfet'], ['trend', 'trendler.html', 'En İyiler'], ['yeni', 'kesfet.html?tur=dizi&sira=yeni', 'Yeni Diziler'], ['film', 'kesfet.html?tur=film', 'Yabancı Film İzle'],
    ['seri', 'koleksiyon.html?id=k6', 'Seri Filmler'], ['koleksiyon', 'koleksiyonlar.html', 'Koleksiyon', 'dot'], ['forum', 'forum.html', 'Forum'], ['haber', 'haberler.html', 'Haberler'], ['iletisim', 'iletisim.html', 'İletişim']];
  const NOTIFS = [['hotd', 'House of the Dragon', '2. Sezon 8. Bölüm yayında', '10 dk önce', 1], ['dahmer', 'Dahmer', 'Türkçe altyazı eklendi', '1 saat önce', 1], ['dune2', 'Dune: Bölüm İki', '4K kalite seçeneği eklendi', 'Dün', 0], ['crown', 'The Crown', 'İstek listendeki dizi güncellendi', '2 gün önce', 0]];
  const THEMES = [['', '#1e9bff', 'Mavi'], ['theme-red', '#e50914', 'Kırmızı'], ['theme-green', '#16c784', 'Yeşil'], ['theme-purple', '#8b5cf6', 'Mor']];

  function topbar(nav) {
    const el = $('#topbar'); if (!el) return;
    const u = user();
    const read = store.get('notif-read', false);
    el.innerHTML =
      '<button class="burger" type="button" aria-label="Menüyü aç">' + IC.menu + '</button>' +
      '<a class="brand-m" href="index.html">' + IC.logo + '<span>Cine<b>via</b></span></a>' +
      '<nav class="topnav" aria-label="Üst menü"><a class="home' + (nav === 'home' ? ' on' : '') + '" href="index.html" aria-label="Anasayfa">' + IC.home + '</a>' +
      TOPNAV.map((n) => '<a href="' + n[1] + '" class="' + (n[3] || '') + (n[0] === nav ? ' on' : '') + '">' + n[2] + '</a>').join('') + '</nav>' +
      '<div class="top-r">' +
      '<button class="icon-btn js-search" type="button" aria-label="Ara">' + IC.search + '</button>' +
      '<button class="icon-btn js-bell" type="button" aria-label="Bildirimler">' + IC.bell + (read ? '' : '<span class="pip"></span>') + '</button>' +
      '<button class="icon-btn js-cast" type="button" aria-label="Cihaza yansıt">' + IC.cast + '</button>' +
      (u ? '<button class="user-btn js-user" type="button" aria-haspopup="true"><img src="' + D.avatars[u.av || 0] + '" alt=""><span class="u">@' + esc(u.name) + '<small>' + (u.vip ? 'VIP Üye' : 'Üye') + '</small></span>' + IC.chevronD + '</button>'
        : '<a class="btn sm" href="giris.html">' + IC.user + 'Giriş Yap</a>') +
      '</div>' +
      '<div class="dropdown panel-pop js-notifs" role="menu"><div class="hd" style="justify-content:space-between"><b>Bildirimler</b><button type="button" class="js-readall" style="width:auto;padding:4px 8px;color:var(--accent)">Tümünü okundu say</button></div>' +
      NOTIFS.map((n) => '<a class="notif' + (n[4] && !read ? ' unread' : '') + '" href="' + url(D.byId[n[0]]) + '"><img src="' + D.byId[n[0]].poster + '" alt=""><div><div class="t">' + n[1] + '</div><div class="m">' + n[2] + '</div><div class="m">' + n[3] + '</div></div></a>').join('') + '</div>' +
      (u ? '<div class="dropdown js-menu" role="menu"><div class="hd"><img src="' + D.avatars[u.av || 0] + '" alt=""><div><b>@' + esc(u.name) + '</b><div style="font-size:11.5px;color:var(--accent-2)">' + (u.vip ? 'VIP Üye' : 'Standart Üye') + '</div></div></div>' +
        '<a href="profil.html">' + IC.user + 'Profilim</a><a href="profil.html#liste">' + IC.bookmark + 'İstek Listem</a><a href="profil.html#favoriler">' + IC.heart + 'Favorilerim</a><a href="profil.html#ayarlar">' + IC.settings + 'Ayarlar</a>' +
        '<div style="padding:10px;border-top:1px solid var(--line);margin-top:6px"><div style="font-size:11px;color:var(--muted);margin-bottom:8px">Tema rengi</div><div class="theme-dots">' +
        THEMES.map((t) => '<button type="button" data-theme="' + t[0] + '" style="background:' + t[1] + '" aria-label="' + t[2] + ' tema" title="' + t[2] + '"></button>').join('') + '</div>' +
        '<div style="font-size:11px;color:var(--muted);margin:12px 0 8px">Dil</div>' + LANG_TG + '</div>' +
        '<button type="button" class="js-logout">' + IC.logout + 'Çıkış Yap</button></div>' : '');

    const bell = $('.js-bell', el), np = $('.js-notifs', el), ub = $('.js-user', el), menu = $('.js-menu', el);
    const closeAll = () => $$('.dropdown', el).forEach((d) => d.classList.remove('open'));
    bell.onclick = (e) => { e.stopPropagation(); const o = np.classList.contains('open'); closeAll(); np.classList.toggle('open', !o); };
    if (ub) ub.onclick = (e) => { e.stopPropagation(); const o = menu.classList.contains('open'); closeAll(); menu.classList.toggle('open', !o); };
    $$('.dropdown', el).forEach((d) => d.addEventListener('click', (e) => e.stopPropagation()));
    document.addEventListener('click', closeAll);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeAll(); closeModal(); document.body.classList.remove('side-open'); } });
    $('.js-readall', el).onclick = () => { store.set('notif-read', true); $$('.notif', el).forEach((n) => n.classList.remove('unread')); const p = $('.pip', bell); if (p) p.remove(); };
    $('.js-cast', el).onclick = () => toast('Yakında yayın yapılabilecek cihaz bulunamadı (demo)', 'cast');
    $('.burger', el).onclick = (e) => { e.stopPropagation(); document.body.classList.add('side-open'); };
    $('.js-search', el).onclick = (e) => {
      e.stopPropagation();
      if (window.matchMedia('(max-width: 1080px)').matches) document.body.classList.add('side-open');
      const i = $('.side-search input'); if (i) setTimeout(() => i.focus(), 200);
    };
    document.addEventListener('click', (e) => { if (document.body.classList.contains('side-open') && !$('#sidebar').contains(e.target)) document.body.classList.remove('side-open'); });
    if (menu) {
      const cur = store.get('theme', '');
      $$('[data-theme]', menu).forEach((b) => { b.classList.toggle('on', b.dataset.theme === cur); b.onclick = () => { setTheme(b.dataset.theme); $$('[data-theme]', menu).forEach((x) => x.classList.toggle('on', x === b)); }; });
      $('.js-logout', menu).onclick = () => { store.set('user', false); toast('Çıkış yapıldı', 'logout'); setTimeout(() => location.reload(), 700); };
    }
  }
  const LANG_TG = '<div class="lang-tg" data-i18n-skip><button type="button" data-lang="tr">Türkçe</button><button type="button" data-lang="en">English</button></div>';
  function setTheme(t) { THEMES.forEach((x) => { if (x[0]) document.body.classList.remove(x[0]); }); if (t) document.body.classList.add(t); store.set('theme', t); }

  /* ---------- footer ---------- */
  function footer() {
    const el = $('#footer'); if (!el) return;
    el.innerHTML =
      '<div><a class="brand" href="index.html">' + IC.logo + '<span>Cine<b>via</b></span></a><p>Film ve dizi portalları için hazırlanmış, açık kaynak ve bağımlılıksız HTML / CSS / JS şablonu. Tüm içerikler örnek amaçlıdır.</p>' +
      '<div class="socials-row"><a href="#" aria-label="Instagram">' + IC.instagram + '</a><a href="#" aria-label="X">' + IC.x + '</a><a href="#" aria-label="YouTube">' + IC.youtube + '</a><a href="#" aria-label="Discord">' + IC.discord + '</a></div></div>' +
      '<div><h4>Keşfet</h4><a href="kesfet.html?tur=film">Filmler</a><a href="kesfet.html?tur=dizi">Diziler</a><a href="trendler.html">Trendler</a><a href="takvim.html">Yayın Takvimi</a><a href="koleksiyonlar.html">Koleksiyonlar</a></div>' +
      '<div><h4>Topluluk</h4><a href="forum.html">Forum</a><a href="haberler.html">Haberler</a><a href="profil.html">Profilim</a><a href="kayit.html?vip=1">VIP Üyelik</a></div>' +
      '<div><h4>Kurumsal</h4><a href="iletisim.html">İletişim</a><a href="iletisim.html#sss">S.S.S.</a><a href="#">Gizlilik Politikası</a><a href="#">Kullanım Koşulları</a></div>' +
      '<div class="copy"><span>© ' + new Date().getFullYear() + ' Cinevia — MIT lisanslı açık kaynak şablon.</span>' + LANG_TG + '<span>Görseller ve yapım adları yalnızca demo amaçlıdır.</span></div>';
  }

  /* ---------- genel davranışlar ---------- */
  function carousels(root) {
    $$('.carousel', root).forEach((c) => {
      if (c.dataset.ready) return; c.dataset.ready = 1;
      const tr = $('.track', c); if (!tr) return;
      const prev = document.createElement('button'), next = document.createElement('button');
      prev.className = 'arrow prev'; next.className = 'arrow next'; prev.type = next.type = 'button';
      prev.setAttribute('aria-label', 'Önceki'); next.setAttribute('aria-label', 'Sonraki');
      prev.innerHTML = IC.chevronL; next.innerHTML = IC.chevronR; c.append(prev, next);
      const upd = () => { prev.disabled = tr.scrollLeft < 5; next.disabled = tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 5; };
      prev.onclick = () => tr.scrollBy({ left: -tr.clientWidth * 0.9 }); next.onclick = () => tr.scrollBy({ left: tr.clientWidth * 0.9 });
      tr.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd); setTimeout(upd, 60);
    });
  }
  function tabs(root) {
    $$('[data-tabs]', root).forEach((bar) => {
      const btns = $$('[data-tab]', bar);
      btns.forEach((b) => b.addEventListener('click', () => {
        btns.forEach((x) => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); const p = document.getElementById(x.dataset.tab); if (p) p.classList.toggle('on', on); });
        carousels(document.getElementById(b.dataset.tab));
      }));
    });
  }
  function pager(el, pages, cur, go) {
    if (!el) return;
    if (pages < 2) { el.innerHTML = ''; return; }
    let h = '<button type="button" data-p="' + Math.max(1, cur - 1) + '" aria-label="Önceki sayfa">' + IC.chevronL + '</button>';
    for (let i = 1; i <= pages; i++) {
      if (i === 1 || i === pages || Math.abs(i - cur) <= 1) h += '<button type="button" data-p="' + i + '"' + (i === cur ? ' class="on" aria-current="page"' : '') + '>' + i + '</button>';
      else if (Math.abs(i - cur) === 2) h += '<button type="button" disabled>…</button>';
    }
    h += '<button type="button" data-p="' + Math.min(pages, cur + 1) + '" aria-label="Sonraki sayfa">' + IC.chevronR + '</button>';
    el.innerHTML = h;
    $$('[data-p]', el).forEach((b) => b.onclick = () => go(+b.dataset.p));
  }

  function globals() {
    // tema
    const th = store.get('theme', ''); if (th) document.body.classList.add(th);
    // favicon (data URI)
    if (!$('link[rel="icon"]')) {
      const l = document.createElement('link'); l.rel = 'icon';
      l.href = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect x="2" y="2" width="36" height="36" rx="10" fill="#1e9bff"/><path d="M15 12.5v15l12-7.5z" fill="#fff"/></svg>');
      document.head.appendChild(l);
    }
    // yukarı çık
    const tt = document.createElement('button'); tt.className = 'to-top'; tt.type = 'button'; tt.setAttribute('aria-label', 'Yukarı çık'); tt.innerHTML = IC.arrowUp;
    tt.onclick = () => window.scrollTo({ top: 0 }); document.body.appendChild(tt);
    window.addEventListener('scroll', () => tt.classList.toggle('show', window.scrollY > 600), { passive: true });
    // SEO metni aç/kapa
    $$('.seo').forEach((s) => { const b = $('button', s); if (b) b.onclick = () => { s.classList.toggle('open'); b.textContent = s.classList.contains('open') ? 'Daha az göster' : 'Devamını oku'; }; });
    // fragman tetikleyicileri
    document.addEventListener('click', (e) => { const t = e.target.closest('[data-trailer]'); if (t) { e.preventDefault(); trailer(t.dataset.trailer); } });
    // dil seçici
    const ac = $('.auth-card'); if (ac) ac.insertAdjacentHTML('beforeend', '<div style="display:flex;justify-content:center;margin-top:18px">' + LANG_TG + '</div>');
    const L = (window.I18N && window.I18N.lang) || 'tr';
    const markLang = () => document.querySelectorAll('[data-lang]').forEach((b) => b.classList.toggle('on', b.dataset.lang === L));
    setTimeout(markLang, 0);
    document.addEventListener('click', (e) => { const b = e.target.closest('[data-lang]'); if (b && window.I18N) { e.preventDefault(); window.I18N.set(b.dataset.lang); } });
    // kırık görsel yedeği
    document.addEventListener('error', (e) => { const i = e.target; if (i.tagName === 'IMG' && !i.dataset.fb) { i.dataset.fb = 1; i.style.visibility = 'hidden'; } }, true);
  }

  function init() {
    const body = document.body;
    let nav = body.dataset.nav || '';
    if (body.dataset.page === 'kesfet') {
      const tur = qs('tur'), p = qs('platform');
      if (p) nav = 'pf-' + p; else if (tur === 'dizi') nav = qs('sira') === 'yeni' ? 'yeni' : 'dizi'; else if (tur === 'film') nav = 'film';
    }
    globals(); sidebar(nav); topbar(nav); footer();
    // sidebar'da olmayan üst menü anahtarlarını eşle
    const sideMap = { yeni: 'dizi', koleksiyon: '', seri: '' };
    if (sideMap[nav] !== undefined) { const a = $('#sidebar [data-k="' + sideMap[nav] + '"]'); if (a) a.classList.add('on'); }
    const page = window.PAGES && window.PAGES[body.dataset.page];
    if (page) page();
    carousels(); tabs();
  }

  window.UI = { $, $$, esc, lower, qs, store, inList, toggleList, user, url, watchUrl, meta, C, toast, modal, closeModal, trailer, pager, carousels, tabs, setTheme };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
