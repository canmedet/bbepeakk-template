/* ==========================================================================
   Cinevia — sayfa scriptleri. <body data-page="..."> değerine göre çalışır.
   ========================================================================== */
(function () {
  'use strict';
  const D = window.DB, IC = window.IC;
  const P = window.PAGES = {};
  const U = () => window.UI;
  const T = D.titles, by = D.byId;
  const dizi = T.filter((t) => t.type === 'dizi'), film = T.filter((t) => t.type === 'film');
  const set = (sel, html) => { const el = typeof sel === 'string' ? document.querySelector(sel) : sel; if (el) el.innerHTML = html; return el; };
  const tagList = (t) => '<span class="tag imdb">IMDb ' + t.imdb.toFixed(1) + '</span><span class="tag">' + t.year + '</span>' + t.genres.map((g) => '<span class="tag">' + g + '</span>').join('') + (t.lang || []).map((l) => '<span class="tag ok">' + (l === 'TR' ? 'Türkçe Dublaj' : 'Altyazılı') + '</span>').join('');

  /* ---------------- ortak: yorumlar ---------------- */
  function comments(el, key) {
    if (!el) return;
    const { store, esc, user, toast } = U();
    const render = () => {
      const mine = store.get('cm_' + key, []);
      const likes = store.get('cm_likes', []);
      const u = user();
      const list = mine.concat(D.comments);
      const one = (c, i, r) => {
        const id = key + ':' + (c.mine ? c.id : (r ? 'r' : 'c') + i + c.u);
        const liked = likes.indexOf(id) > -1;
        const av = c.mine ? D.avatars[c.av || 0] : D.avatars[c.av];
        return '<div class="cm"><img src="' + av + '" alt=""><div><div class="hd"><span class="n">@' + esc(c.u) + '</span>' + (c.mine ? '<span class="tag accent">Sen</span>' : '') + '<span class="d">' + esc(c.d) + '</span>' + (c.spoiler ? '<span class="tag" style="color:var(--warning)">Spoiler</span>' : '') + '</div>' +
          '<div class="b' + (c.spoiler ? ' spoiler" title="Spoiler içeriği görmek için tıklayın' : '') + '">' + esc(c.b) + '</div>' +
          '<div class="acts"><button type="button" class="' + (liked ? 'on' : '') + '" data-like="' + esc(id) + '">' + IC.like + '<span>' + ((c.l || 0) + (liked ? 1 : 0)) + '</span></button>' +
          (r ? '' : '<button type="button" data-reply="' + esc(c.u) + '">' + IC.reply + 'Yanıtla</button>') + '<button type="button" data-flag>' + IC.flag + 'Bildir</button></div>' +
          (c.r && c.r.length ? '<div class="replies">' + c.r.map((x, j) => one(x, j, true)).join('') + '</div>' : '') + '</div></div>';
      };
      el.innerHTML = '<div class="sec-h"><h2>Yorumlar <span class="tag">' + (list.length + D.comments.reduce((a, c) => a + (c.r ? c.r.length : 0), 0)) + '</span></h2></div>' +
        (u ? '<form class="comment-form"><textarea name="b" maxlength="600" placeholder="Bu yapım hakkında düşüncelerini paylaş..." aria-label="Yorum"></textarea><div class="row"><label class="check"><input type="checkbox" name="sp"> Spoiler içeriyor</label><button class="btn sm" type="submit">' + IC.msg + 'Yorum Gönder</button></div></form>'
          : '<div class="notice" style="margin:0">' + IC.info + '<span>Yorum yapabilmek için <a href="giris.html" style="color:var(--accent)">giriş yapmalısın</a>.</span></div>') +
        '<div class="comments">' + list.map((c, i) => one(c, i)).join('') + '</div>';
      const f = el.querySelector('form');
      if (f) f.onsubmit = (e) => {
        e.preventDefault(); const b = f.b.value.trim();
        if (b.length < 3) { toast('Yorum en az 3 karakter olmalı', 'info'); return; }
        mine.unshift({ id: 'm' + Date.now(), mine: true, u: u.name, av: u.av, d: 'Az önce', b, l: 0, spoiler: f.sp.checked });
        store.set('cm_' + key, mine); toast('Yorumun eklendi'); render();
      };
      el.querySelectorAll('.spoiler').forEach((s) => s.onclick = () => s.classList.add('show'));
      el.querySelectorAll('[data-like]').forEach((b) => b.onclick = () => { U().toggleList('cm_likes', b.dataset.like); render(); });
      el.querySelectorAll('[data-reply]').forEach((b) => b.onclick = () => { const ta = el.querySelector('textarea'); if (!ta) { location.href = 'giris.html'; return; } ta.value = '@' + b.dataset.reply + ' '; ta.focus(); });
      el.querySelectorAll('[data-flag]').forEach((b) => b.onclick = () => toast('Yorum moderatörlere bildirildi', 'flag'));
    };
    render();
  }

  /* ---------------- anasayfa ---------------- */
  P.home = function () {
    const { C, store, esc, watchUrl, url, pager } = U();
    // hero
    const slides = [['lastofus', '1. Sezon · 1. Bölüm'], ['dahmer', '1. Sezon · 1. Bölüm'], ['dune2', 'Film · 166 dk'], ['oppenheimer', 'Film · 180 dk'], ['moneyheist', '5. Sezon · 10. Bölüm']];
    const hero = document.getElementById('hero');
    if (hero) {
      hero.innerHTML = slides.map((s, i) => { const t = by[s[0]]; return '<article class="hero-slide' + (i ? '' : ' on') + '" aria-hidden="' + (i ? 'true' : 'false') + '"><div class="bg" style="background-image:url(' + t.wide + ')"></div><div class="hero-body">' +
        '<div class="meta"><span class="tag accent">' + (t.badge || (t.type === 'dizi' ? 'Dizi' : 'Film')) + '</span><span class="tag imdb">IMDb ' + t.imdb.toFixed(1) + '</span><span class="tag">' + t.year + '</span><span class="tag">' + t.genres[0] + '</span></div>' +
        '<h1>' + esc(t.title) + '</h1><div class="sub">' + s[1] + '</div><p class="desc"><b>' + esc(t.title) + '</b> — ' + esc(t.desc) + '</p>' +
        '<div class="acts"><a class="btn link" href="' + watchUrl(t) + '">' + IC.playCircle + 'Şimdi İzle</a><button class="btn link" type="button" data-trailer="' + t.id + '">' + IC.trailer + 'Fragmanı İzle</button><a class="btn link" href="' + url(t) + '">' + IC.info + 'Detaylar</a></div></div></article>'; }).join('') +
        '<div class="hero-dots">' + slides.map((s, i) => '<button type="button" aria-label="Slayt ' + (i + 1) + '"' + (i ? '' : ' class="on"') + '></button>').join('') + '</div>' +
        '<div class="hero-nav"><button type="button" class="pv" aria-label="Önceki">' + IC.chevronL + '</button><button type="button" class="nx" aria-label="Sonraki">' + IC.chevronR + '</button></div>';
      const sl = hero.querySelectorAll('.hero-slide'), dots = hero.querySelectorAll('.hero-dots button'); let cur = 0, timer;
      const go = (n) => { cur = (n + sl.length) % sl.length; sl.forEach((s, i) => { s.classList.toggle('on', i === cur); s.setAttribute('aria-hidden', i !== cur); }); dots.forEach((d, i) => d.classList.toggle('on', i === cur)); restart(); };
      const restart = () => { clearInterval(timer); timer = setInterval(() => go(cur + 1), 7000); };
      dots.forEach((d, i) => d.onclick = () => go(i));
      hero.querySelector('.pv').onclick = () => go(cur - 1); hero.querySelector('.nx').onclick = () => go(cur + 1);
      let x0 = null; hero.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
      hero.addEventListener('touchend', (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); x0 = null; });
      restart();
    }
    // sekmeler
    set('#t-genel .track', dizi.concat(film.slice(0, 4)).map((t) => C.poster(t, { boxed: true, sub: t.type === 'dizi' ? t.seasons + ' Sezon · ' + t.genres[0] : t.year + ' · ' + t.genres[0] })).join(''));
    const letters = Array.from(new Set(dizi.map((t) => t.title.replace(/^The /, '')[0].toLocaleUpperCase('tr')))).sort((a, b) => a.localeCompare(b));
    const az = document.getElementById('t-alfabe');
    if (az) {
      const draw = (l) => {
        az.querySelectorAll('.chip').forEach((c) => c.classList.toggle('on', c.dataset.l === l));
        set(az.querySelector('.grid'), dizi.filter((t) => l === '*' || t.title.replace(/^The /, '')[0].toLocaleUpperCase('tr') === l).sort((a, b) => a.title.localeCompare(b.title)).map((t) => C.poster(t, { boxed: true })).join(''));
      };
      set(az.querySelector('.genre-chips'), '<button class="chip on" type="button" data-l="*">Tümü</button>' + letters.map((l) => '<button class="chip" type="button" data-l="' + l + '">' + l + '</button>').join(''));
      az.querySelectorAll('.chip').forEach((c) => c.onclick = () => draw(c.dataset.l)); draw('*');
    }
    set('#t-kanal .promo-row', D.platforms.filter((p) => p[2]).map((p) => {
      const items = T.filter((t) => t.platform === p[0]);
      return '<a class="promo" href="kesfet.html?platform=' + encodeURIComponent(p[0]) + '" style="min-height:150px"><div class="bg">' + items.concat(items).slice(0, 8).map((t) => '<img src="' + t.poster + '" alt="">').join('') + '</div>' +
        '<h3 style="display:flex;align-items:center;gap:10px"><span class="pf" style="width:30px;height:30px;border-radius:8px;display:grid;place-items:center;font-size:14px;background:' + p[1] + '">' + p[2] + '</span>' + p[0] + '</h3><p>' + items.length + ' yapım · Altyazılı ve dublaj seçenekleriyle</p></a>';
    }).join(''));
    // VIP duyurusu
    const nt = document.getElementById('vip-notice');
    if (nt) { if (store.get('notice-x', false)) nt.remove(); else nt.querySelector('.x').onclick = () => { store.set('notice-x', true); nt.remove(); }; }
    // fragmanlar
    const seen = store.get('stories', []);
    set('#stories', ['hotd', 'lastofus', 'blackmirror', 'crown', 'dahmer', 'presumed', 'dark', 'got', 'westworld', 'ozark', '1899', 'chernobyl'].map((id) => C.story(by[id], seen.indexOf(id) > -1)).join(''));
    // izlemeye devam et
    const cont = [['oppenheimer', 'cw-oppenheimer', 64, null, '1s 12dk kaldı'], ['dahmer', 'ep-s1e3', 35, 'S1 B3', '34 dk kaldı'], ['dune1', 'cw-dune', 82, null, '28 dk kaldı'], ['lastofus', 'w-them', 18, 'S1 B2', '45 dk kaldı'], ['moneyheist', 'w-moneyheist', 50, 'S5 B1', '25 dk kaldı'], ['billions', 'w-billions', 72, 'S3 B4', '15 dk kaldı']];
    set('#continue .track', cont.map((c) => C.wide(by[c[0]], { img: D.I(c[1]), p: c[2], ep: c[3], sub: c[4] })).join(''));
    // son eklenen filmler + sayfalama
    const grid = document.getElementById('latest'), per = 12;
    const sorted = film.slice().sort((a, b) => b.year - a.year);
    const draw = (p) => { set(grid, sorted.slice((p - 1) * per, p * per).map((t) => C.poster(t, { boxed: true })).join('')); pager(document.getElementById('latest-pager'), Math.ceil(sorted.length / per), p, (n) => { draw(n); grid.scrollIntoView({ block: 'start' }); }); };
    if (grid) draw(1);
    // promo arka planları
    document.querySelectorAll('.promo[data-ids] .bg').forEach((bg) => { bg.innerHTML = bg.parentNode.dataset.ids.split(',').map((id) => '<img src="' + by[id].poster + '" alt="">').join(''); });
    set('#cols', D.collections.slice(0, 4).map(C.col).join(''));
    set('#newsrow', D.news.slice(0, 3).map((n) => C.news(n)).join(''));
  };

  /* ---------------- keşfet ---------------- */
  P.kesfet = function () {
    const { C, store, qs, lower, pager, esc } = U();
    const f = document.getElementById('filters'); if (!f) return;
    f.g.innerHTML = '<option value="">Tüm Türler</option>' + D.genres.map((g) => '<option>' + g + '</option>').join('');
    f.p.innerHTML = '<option value="">Tüm Platformlar</option>' + D.platforms.map((p) => '<option>' + p[0] + '</option>').join('');
    const chips = document.getElementById('gchips');
    set(chips, '<button type="button" class="chip on" data-g="">Tümü</button>' + D.genres.map((g) => '<button type="button" class="chip" data-g="' + g + '">' + g + '</button>').join(''));
    // URL'den başlangıç değerleri
    f.tur.value = qs('tur') || ''; f.g.value = qs('genre') || ''; f.p.value = qs('platform') || ''; f.s.value = qs('sira') || 'pop';
    const q = qs('q') || ''; if (q) { f.q.value = q; }
    const head = document.getElementById('kh');
    const title = f.p.value ? f.p.value + ' Yapımları' : f.tur.value === 'dizi' ? 'TV Dizileri' : f.tur.value === 'film' ? 'Sinema Filmleri' : 'Keşfet';
    set(head, '<h1>' + esc(title) + '</h1><p>' + (q ? '“' + esc(q) + '” için arama sonuçları' : 'Binlerce film ve dizi arasından zevkine uygun olanı bul.') + '</p>');
    document.title = title + ' — Cinevia';
    const grid = document.getElementById('kgrid'); let page = 1;
    const view = store.get('view', 'grid'); grid.classList.toggle('list', view === 'list');
    document.querySelectorAll('.view-tg button').forEach((b) => { b.classList.toggle('on', b.dataset.v === view); b.onclick = () => { store.set('view', b.dataset.v); grid.classList.toggle('list', b.dataset.v === 'list'); document.querySelectorAll('.view-tg button').forEach((x) => x.classList.toggle('on', x === b)); }; });
    const run = () => {
      const v = { tur: f.tur.value, g: f.g.value, y: f.y.value, r: +f.r.value || 0, p: f.p.value, s: f.s.value, q: lower(f.q.value.trim()) };
      chips.querySelectorAll('.chip').forEach((c) => c.classList.toggle('on', c.dataset.g === v.g));
      let res = T.filter((t) => (!v.tur || t.type === v.tur) && (!v.g || t.genres.indexOf(v.g) > -1) && (!v.p || t.platform === v.p) && t.rating >= v.r &&
        (!v.q || lower(t.title).indexOf(v.q) > -1) &&
        (!v.y || (v.y === 'old' ? t.year < 2000 : t.year >= +v.y.split('-')[0] && t.year <= +v.y.split('-')[1])));
      const sorters = { pop: (a, b) => b.imdb * 3 + b.year / 1000 - (a.imdb * 3 + a.year / 1000), yeni: (a, b) => b.year - a.year, puan: (a, b) => b.rating - a.rating, az: (a, b) => a.title.localeCompare(b.title, 'tr') };
      res.sort(sorters[v.s] || sorters.pop);
      const per = 18, pages = Math.max(1, Math.ceil(res.length / per)); page = Math.min(page, pages);
      set('#kcount', '<b style="color:#fff">' + res.length + '</b> yapım bulundu');
      set(grid, res.length ? res.slice((page - 1) * per, page * per).map((t) => C.poster(t, { boxed: true, sub: t.year + ' · ' + (t.type === 'dizi' ? t.seasons + ' Sezon' : t.duration) + ' · ' + t.genres[0] })).join('') : '');
      if (!res.length) set(grid, C.empty('Sonuç bulunamadı', 'Filtreleri değiştirerek tekrar deneyebilirsin.', 'search'));
      pager(document.getElementById('kpager'), pages, page, (n) => { page = n; run(); window.scrollTo({ top: 0 }); });
    };
    f.addEventListener('change', () => { page = 1; run(); });
    f.q.addEventListener('input', () => { page = 1; run(); });
    f.s.addEventListener('change', () => { page = 1; run(); });
    f.addEventListener('submit', (e) => e.preventDefault());
    f.querySelector('[type="reset"]').onclick = () => setTimeout(() => { page = 1; run(); });
    chips.querySelectorAll('.chip').forEach((c) => c.onclick = () => { f.g.value = c.dataset.g; page = 1; run(); });
    run();
  };

  /* ---------------- trendler ---------------- */
  P.trend = function () {
    const { C, qs } = U();
    const periods = { gun: 'Bugün', hafta: 'Bu Hafta', ay: 'Bu Ay' };
    const draw = (k) => {
      document.querySelectorAll('#periods .chip').forEach((c) => c.classList.toggle('on', c.dataset.k === k));
      const seed = { gun: 1, hafta: 3, ay: 7 }[k];
      const list = T.slice().sort((a, b) => ((b.imdb * 10 + (b.year % seed) * 3) - (a.imdb * 10 + (a.year % seed) * 3))).slice(0, 15);
      set('#ranks', list.map((t, i) => C.rank(t, i, (Math.round((9.8 - i * 0.55) * 10) / 10 * seed).toFixed(1) + 'K')).join(''));
    };
    set('#periods', Object.keys(periods).map((k) => '<button class="chip" type="button" data-k="' + k + '">' + IC.fire + periods[k] + '</button>').join(''));
    document.querySelectorAll('#periods .chip').forEach((c) => c.onclick = () => draw(c.dataset.k));
    draw(periods[qs('donem')] ? qs('donem') : 'hafta');
  };

  /* ---------------- takvim ---------------- */
  P.takvim = function () {
    const { esc, url, C } = U();
    const days = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
    const months = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
    const today = new Date(); const list = [];
    for (let i = 0; i < 7; i++) { const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i); list.push(d); }
    const items = (i) => dizi.filter((t, j) => (j + i) % 3 === 0).slice(0, 5).map((t, j) => ({ t, time: String(18 + j).padStart(2, '0') + ':' + (j % 2 ? '30' : '00'), ep: (t.seasons || 1) + '. Sezon ' + ((i + j) % 8 + 1) + '. Bölüm' }));
    const draw = (i) => {
      document.querySelectorAll('.cal-days button').forEach((b, k) => b.classList.toggle('on', k === i));
      set('#cal', items(i).map((x) => '<div class="cal-item"><div class="time">' + x.time + '</div><div class="th"><img loading="lazy" src="' + x.t.wide + '" alt=""></div><div><div style="font-weight:700;font-size:15px"><a href="' + url(x.t) + '">' + esc(x.t.title) + '</a></div><div style="color:var(--muted);font-size:12.5px">' + x.ep + ' · ' + (x.t.platform || '') + '</div></div>' +
        '<button class="btn sm ghost" type="button" data-remind="' + x.t.id + '">' + IC.bell + 'Hatırlat</button></div>').join(''));
      document.querySelectorAll('[data-remind]').forEach((b) => b.onclick = () => { b.innerHTML = IC.check + 'Eklendi'; U().toast(by[b.dataset.remind].title + ' için hatırlatıcı kuruldu', 'bell'); });
    };
    set('.cal-days', list.map((d, i) => '<button type="button"><span>' + (i === 0 ? 'Bugün' : days[d.getDay()]) + '</span><b>' + d.getDate() + '</b><small>' + months[d.getMonth()] + ' · ' + items(i).length + ' yayın</small></button>').join(''));
    document.querySelectorAll('.cal-days button').forEach((b, i) => b.onclick = () => draw(i));
    draw(0);
    set('#canli .track', [['Cinevia Sinema', 'hero-thriller', 'Gerilim Kuşağı'], ['Cinevia Dizi', 'w-lastofus', 'Maraton: The Last of Us'], ['Cinevia Aile', 'g-animation', 'Animasyon Saati'], ['Cinevia Aksiyon', 'x-matrix', 'Aksiyon Gecesi'], ['Cinevia Belgesel', 'p-chernobyl', 'Tarih Belgeselleri']].map((c, i) =>
      '<a class="wide" href="izle.html?id=' + ['split', 'lastofus', 'lady', 'killbill', 'chernobyl'][i] + '"><div class="media"><img loading="lazy" src="' + D.I(c[1]) + '" alt=""><span class="ep tag" style="background:var(--danger);color:#fff">● CANLI</span><span class="bar"><i style="width:' + (25 + i * 13) + '%"></i></span></div><div class="t">' + c[0] + '</div><div class="m">Şu an: ' + c[2] + '</div></a>').join(''));
  };

  /* ---------------- detay (film / dizi) ---------------- */
  function detail() {
    const { C, store, esc, qs, watchUrl, toggleList, inList, toast, url } = U();
    const isDizi = document.body.dataset.page === 'dizi';
    let t = by[qs('id')];
    if (!t || (t.type === 'dizi') !== isDizi) t = isDizi ? by.dahmer : by.oppenheimer;
    document.title = t.title + ' (' + t.year + ') — Cinevia';
    set('#crumb', '<a href="index.html">Anasayfa</a>' + IC.chevronR + '<a href="kesfet.html?tur=' + t.type + '">' + (isDizi ? 'Diziler' : 'Filmler') + '</a>' + IC.chevronR + '<span>' + esc(t.title) + '</span>');
    const cast = D.people.slice(isDizi ? 0 : 3, isDizi ? 6 : 9);
    set('#dh', '<div class="bg" style="background-image:url(' + t.wide + ')"></div><div class="cover"><img src="' + t.poster + '" alt="' + esc(t.title) + '"></div><div>' +
      '<h1>' + esc(t.title) + '</h1><div class="orig">' + (isDizi ? t.seasons + ' Sezon · ' : '') + t.year + ' · ' + esc(t.country) + '</div>' +
      '<div class="meta"><div class="score"><div class="ring" style="--p:' + Math.round(t.rating * 10) + '"><b>' + t.rating.toFixed(1) + '</b></div><div><b>Kullanıcı Puanı</b><small>' + (1200 + t.year % 97 * 31) + ' oy</small></div></div><span class="sep"></span>' + tagList(t) + '</div>' +
      '<p class="desc">' + esc(t.desc) + '</p>' +
      '<div class="acts"><a class="btn lg" href="' + watchUrl(t) + '">' + IC.play + (isDizi ? '1. Bölümü İzle' : 'Şimdi İzle') + '</a><button class="btn lg ghost" type="button" data-trailer="' + t.id + '">' + IC.trailer + 'Fragman</button>' +
      '<button class="round-btn js-list" type="button" aria-label="İstek listesine ekle" title="İstek listesi">' + IC.bookmark + '</button><button class="round-btn js-fav" type="button" aria-label="Favorilere ekle" title="Favori">' + IC.heart + '</button><button class="round-btn js-share" type="button" aria-label="Paylaş" title="Paylaş">' + IC.share + '</button></div>' +
      '<div class="facts"><div><span>' + (isDizi ? 'Yaratıcı' : 'Yönetmen') + '</span>' + (isDizi ? 'Ryan Murphy' : 'Christopher Nolan') + '</div><div><span>Ülke</span>' + esc(t.country) + '</div><div><span>' + (isDizi ? 'Bölüm Süresi' : 'Süre') + '</span>' + t.duration + '</div><div><span>Tür</span>' + t.genres.map((g) => '<a href="kesfet.html?genre=' + encodeURIComponent(g) + '">' + g + '</a>').join(', ') + '</div>' + (t.platform ? '<div><span>Platform</span><a href="kesfet.html?platform=' + encodeURIComponent(t.platform) + '">' + t.platform + '</a></div>' : '') + '<div><span>Dil</span>' + (t.lang || []).map((l) => l === 'TR' ? 'Türkçe Dublaj' : 'Türkçe Altyazı').join(', ') + '</div></div></div>');
    const bind = (sel, key, on, off) => { const b = document.querySelector(sel); const upd = () => { const v = inList(key, t.id); b.classList.toggle('on', v); if (key === 'fav') b.innerHTML = v ? IC.heartFill : IC.heart; }; upd(); b.onclick = () => { const v = toggleList(key, t.id); upd(); toast(v ? on : off, v ? 'check' : 'close'); }; };
    bind('.js-list', 'liste', 'İstek listene eklendi', 'İstek listenden çıkarıldı');
    bind('.js-fav', 'fav', 'Favorilere eklendi', 'Favorilerden çıkarıldı');
    document.querySelector('.js-share').onclick = () => { const l = location.href; if (navigator.clipboard) navigator.clipboard.writeText(l).catch(() => {}); toast('Bağlantı kopyalandı', 'share'); };
    set('#cast', cast.map((p) => '<a href="kesfet.html?q=' + encodeURIComponent(p.name) + '"><img loading="lazy" src="' + p.img + '" alt=""><div class="n">' + esc(p.name) + '</div><div class="r">' + esc(p.role) + '</div></a>').join(''));
    // sezon/bölüm
    if (isDizi) {
      const seasons = Math.min(t.seasons || 1, 4); let cur = 1;
      const seen = store.get('seen', []);
      const draw = (s) => {
        cur = s; document.querySelectorAll('#seasons .chip').forEach((c, i) => c.classList.toggle('on', i + 1 === s));
        const eps = D.episodes[s] || D.episodes[1];
        set('#eps', eps.map((e, i) => { const k = t.id + ':' + s + ':' + (i + 1), w = seen.indexOf(k) > -1;
          return '<a class="ep-row" href="' + watchUrl(t, s, i + 1) + '"><div class="th"><img loading="lazy" src="' + D.I(e[1]) + '" alt=""><span class="n tag accent">' + (i + 1) + '. Bölüm</span></div><div><div class="t">' + esc(e[0]) + '</div><div class="m">' + s + '. Sezon · ' + e[2] + (w ? ' · <span class="watched">İzlendi</span>' : '') + '</div><div class="d">' + esc(t.title) + ' dizisinin ' + s + '. sezon ' + (i + 1) + '. bölümünde hikâye yeni bir boyut kazanıyor.</div></div><span class="round-btn">' + (w ? IC.check : IC.play) + '</span></a>'; }).join(''));
      };
      set('#seasons', Array.from({ length: seasons }, (_, i) => '<button type="button" class="chip">' + (i + 1) + '. Sezon</button>').join(''));
      document.querySelectorAll('#seasons .chip').forEach((c, i) => c.onclick = () => draw(i + 1));
      draw(1);
    }
    const similar = T.filter((x) => x.id !== t.id && x.genres.some((g) => t.genres.indexOf(g) > -1)).slice(0, 6);
    set('#similar', similar.map((x) => C.mini(x)).join(''));
    set('#more .track', T.filter((x) => x.type === t.type && x.id !== t.id).slice(0, 12).map((x) => C.poster(x, { boxed: true })).join(''));
    comments(document.getElementById('comments'), t.id);
  }
  P.film = detail; P.dizi = detail;

  /* ---------------- izle ---------------- */
  P.izle = function () {
    const { C, store, esc, qs, watchUrl, url, toast, modal, toggleList, inList } = U();
    const t = by[qs('id')] || by.dahmer;
    const isDizi = t.type === 'dizi';
    const s = Math.max(1, +qs('s') || 1), eps = D.episodes[s] || D.episodes[1], e = Math.min(Math.max(1, +qs('e') || 1), eps.length);
    const ep = isDizi ? eps[e - 1] : null;
    document.title = t.title + (isDizi ? ' ' + s + '. Sezon ' + e + '. Bölüm' : '') + ' izle — Cinevia';
    set('#crumb', '<a href="index.html">Anasayfa</a>' + IC.chevronR + '<a href="' + url(t) + '">' + esc(t.title) + '</a>' + (isDizi ? IC.chevronR + '<span>' + s + '. Sezon ' + e + '. Bölüm</span>' : ''));
    set('#wt', '<h1 style="font-size:24px;font-weight:800">' + esc(t.title) + (isDizi ? ' <span style="color:var(--muted);font-weight:600">· ' + s + '. Sezon ' + e + '. Bölüm</span>' : '') + '</h1><div class="meta" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">' + tagList(t) + '</div>' +
      '<p style="color:var(--text-2);margin-top:12px;line-height:1.7">' + esc(isDizi ? '“' + ep[0] + '” — ' + t.desc : t.desc) + '</p>');
    const pl = document.getElementById('player');
    set(pl, '<div class="poster-bg" style="background-image:url(' + (isDizi ? D.I(ep[1]) : t.wide) + ')"></div><button class="big-play" type="button" aria-label="Oynat">' + IC.play + '</button>' +
      '<div class="msg"><div><h3>Oynatıcı alanı</h3><p style="color:var(--muted);margin-top:6px;max-width:460px">Bu bir HTML şablonudur; gerçek video içermez. Kendi &lt;video&gt; etiketinizi veya lisanslı oynatıcı embed kodunuzu <code>#player</code> içine yerleştirin.</p></div></div>' +
      '<div class="note">' + esc(t.title) + (isDizi ? ' · S' + s + ' B' + e + ' · ' + ep[2] : ' · ' + t.duration) + '</div>');
    pl.querySelector('.big-play').onclick = () => { pl.classList.add('clicked'); if (isDizi) { const a = store.get('seen', []), k = t.id + ':' + s + ':' + e; if (a.indexOf(k) < 0) { a.push(k); store.set('seen', a); } } const h = store.get('history', []).filter((x) => x !== t.id); h.unshift(t.id); store.set('history', h.slice(0, 20)); };
    const srcs = [['Kaynak 1', '1080p'], ['Kaynak 2', '720p'], ['Yedek', '4K'], ['Altyazılı', 'HD'], ['Dublaj', 'HD']];
    set('#sources', srcs.map((x, i) => '<button type="button"' + (i ? '' : ' class="on"') + '>' + IC.hd + x[0] + '<span class="q">' + x[1] + '</span></button>').join(''));
    document.querySelectorAll('#sources button').forEach((b) => b.onclick = () => { document.querySelectorAll('#sources button').forEach((x) => x.classList.toggle('on', x === b)); pl.classList.remove('clicked'); toast(b.textContent.trim() + ' seçildi', 'hd'); });
    const prev = isDizi && e > 1 ? watchUrl(t, s, e - 1) : null, next = isDizi && e < eps.length ? watchUrl(t, s, e + 1) : null;
    set('#wbar', '<div class="grp">' + (isDizi ? '<a class="btn sm ghost' + (prev ? '' : '" aria-disabled="true" style="opacity:.4;pointer-events:none') + '" href="' + (prev || '#') + '">' + IC.chevronL + 'Önceki</a><a class="btn sm' + (next ? '' : '" aria-disabled="true" style="opacity:.4;pointer-events:none') + '" href="' + (next || '#') + '">Sonraki' + IC.chevronR + '</a>' : '<a class="btn sm ghost" href="' + url(t) + '">' + IC.info + 'Film Detayı</a>') + '</div>' +
      '<div class="grp"><button class="btn sm ghost js-list" type="button">' + IC.bookmark + '<span>Listeye Ekle</span></button><button class="btn sm ghost js-together" type="button">' + IC.users + 'Birlikte İzle</button><button class="btn sm ghost js-light" type="button">' + IC.eye + 'Işıkları Kapat</button><button class="btn sm ghost js-report" type="button">' + IC.flag + 'Sorun Bildir</button></div>');
    const lb = document.querySelector('.js-list'); const upd = () => { lb.querySelector('span').textContent = inList('liste', t.id) ? 'Listede' : 'Listeye Ekle'; }; upd();
    lb.onclick = () => { toast(toggleList('liste', t.id) ? 'İstek listene eklendi' : 'Listeden çıkarıldı'); upd(); };
    document.querySelector('.js-light').onclick = () => { const on = document.body.classList.toggle('lights-off'); toast(on ? 'Işıklar kapatıldı' : 'Işıklar açıldı', 'eye'); };
    document.querySelector('.js-together').onclick = () => modal({ title: 'Birlikte İzle', html: '<p style="color:var(--text-2)">Arkadaşlarınla aynı anda izlemek için oda bağlantısını paylaş. (Demo — gerçek senkronizasyon için bir WebSocket sunucusu gerekir.)</p><div style="display:flex;gap:8px;margin-top:14px"><input class="input" readonly value="cinevia.example/oda/' + t.id + '-' + (Date.now() % 100000) + '"><button class="btn" type="button" onclick="UI.toast(\'Oda bağlantısı kopyalandı\');UI.closeModal()">Kopyala</button></div>' });
    document.querySelector('.js-report').onclick = () => modal({ title: 'Sorun Bildir', html: '<form id="rf">' + ['Video açılmıyor', 'Ses / görüntü senkron sorunu', 'Altyazı hatalı', 'Yanlış bölüm', 'Diğer'].map((x, i) => '<label class="check" style="display:flex;margin-bottom:10px"><input type="radio" name="r"' + (i ? '' : ' checked') + '> ' + x + '</label>').join('') + '<textarea class="input" placeholder="Açıklama (isteğe bağlı)"></textarea><button class="btn block" style="margin-top:12px" type="submit">Gönder</button></form>',
      onOpen(m) { m.querySelector('form').onsubmit = (ev) => { ev.preventDefault(); U().closeModal(); toast('Bildirimin için teşekkürler', 'flag'); }; } });
    if (isDizi) {
      set('#side-h', s + '. Sezon Bölümleri');
      set('#side', eps.map((x, i) => '<a class="mini' + (i + 1 === e ? '" style="background:var(--accent-soft)' : '') + '" href="' + watchUrl(t, s, i + 1) + '"><img loading="lazy" src="' + D.I(x[1]) + '" alt="" style="width:92px;height:52px"><div><div class="t">' + (i + 1) + '. ' + esc(x[0]) + '</div><div class="m">' + x[2] + (i + 1 === e ? ' · <b style="color:var(--accent)">Şimdi izleniyor</b>' : '') + '</div></div></a>').join(''));
      document.querySelectorAll('#side .mini').forEach((m) => m.style.gridTemplateColumns = '92px minmax(0,1fr)');
    } else {
      set('#side-h', 'Benzer Filmler');
      set('#side', film.filter((x) => x.id !== t.id && x.genres.some((g) => t.genres.indexOf(g) > -1)).slice(0, 6).map((x) => C.mini(x)).join(''));
    }
    comments(document.getElementById('comments'), t.id + (isDizi ? '-s' + s + 'e' + e : ''));
  };

  /* ---------------- koleksiyonlar ---------------- */
  P.koleksiyonlar = function () {
    const { C, store, toast, modal, esc } = U();
    const draw = () => set('#colgrid', store.get('mycols', []).concat(D.collections).map(C.col).join(''));
    draw();
    const b = document.getElementById('newcol');
    if (b) b.onclick = () => modal({ title: 'Yeni Koleksiyon', html: '<form><div class="field"><label for="cn">Koleksiyon adı</label><input id="cn" class="input" name="n" maxlength="40" placeholder="Örn. Hafta sonu filmleri"><div class="err">En az 3 karakter girin.</div></div><div class="field"><label>Yapımlar</label><div class="genre-chips" style="max-height:160px;overflow:auto">' + T.slice(0, 18).map((t) => '<label class="chip"><input type="checkbox" value="' + t.id + '" style="accent-color:var(--accent)"> ' + esc(t.title) + '</label>').join('') + '</div></div><button class="btn block" type="submit">Oluştur</button></form>',
      onOpen(m) { const f = m.querySelector('form'); f.onsubmit = (e) => { e.preventDefault(); const n = f.n.value.trim(); f.n.parentNode.classList.toggle('bad', n.length < 3); if (n.length < 3) return; let items = Array.from(f.querySelectorAll('input:checked')).map((i) => i.value); if (items.length < 3) items = items.concat(['dune2', 'her', 'moon']).slice(0, Math.max(3, items.length)); const a = store.get('mycols', []); a.unshift({ id: 'u' + Date.now(), name: n, user: (U().user() || { name: 'misafir' }).name, items }); store.set('mycols', a); U().closeModal(); toast('Koleksiyon oluşturuldu'); draw(); }; } });
  };
  P.koleksiyon = function () {
    const { C, store, qs, esc } = U();
    const all = store.get('mycols', []).concat(D.collections);
    const c = all.find((x) => x.id === qs('id')) || D.collections[0];
    document.title = c.name + ' — Koleksiyon — Cinevia';
    set('#ch', '<div><div class="crumbs"><a href="index.html">Anasayfa</a>' + IC.chevronR + '<a href="koleksiyonlar.html">Koleksiyonlar</a>' + IC.chevronR + '<span>' + esc(c.name) + '</span></div><h1>' + esc(c.name) + '</h1><p>@' + esc(c.user) + ' tarafından oluşturuldu · ' + c.items.length + ' yapım</p></div><button class="btn ghost" type="button" onclick="UI.toast(\'Koleksiyon takip edildi\')">' + IC.plus + 'Takip Et</button>');
    set('#cgrid', c.items.map((id) => by[id]).filter(Boolean).map((t) => C.poster(t, { boxed: true })).join(''));
    set('#others', D.collections.filter((x) => x.id !== c.id).slice(0, 4).map(C.col).join(''));
  };

  /* ---------------- haberler ---------------- */
  P.haberler = function () {
    const { C } = U();
    const tags = ['Tümü'].concat(Array.from(new Set(D.news.map((n) => n.tag))));
    const draw = (tg) => {
      document.querySelectorAll('#ntags .chip').forEach((c) => c.classList.toggle('on', c.dataset.t === tg));
      const list = D.news.filter((n) => tg === 'Tümü' || n.tag === tg);
      set('#ngrid', list.map((n, i) => C.news(n, i === 0 && tg === 'Tümü')).join(''));
    };
    set('#ntags', tags.map((t) => '<button class="chip" type="button" data-t="' + t + '">' + t + '</button>').join(''));
    document.querySelectorAll('#ntags .chip').forEach((c) => c.onclick = () => draw(c.dataset.t));
    draw('Tümü');
  };
  P.haber = function () {
    const { C, qs, esc } = U();
    const n = D.news.find((x) => x.id === qs('id')) || D.news[0];
    document.title = n.title + ' — Cinevia Haber';
    set('#art', '<div class="crumbs"><a href="index.html">Anasayfa</a>' + IC.chevronR + '<a href="haberler.html">Haberler</a>' + IC.chevronR + '<span>' + esc(n.tag) + '</span></div>' +
      '<span class="tag accent">' + esc(n.tag) + '</span><h1 style="margin-top:10px">' + esc(n.title) + '</h1><div class="by"><img src="' + D.avatars[1] + '" alt=""><span><b style="color:#fff">Cinevia Editör</b> · ' + esc(n.date) + ' · ' + esc(n.read) + ' okuma</span></div>' +
      '<div class="cover"><img src="' + n.img + '" alt=""></div><div class="prose"><p><b style="color:#fff">' + esc(n.ex) + '</b></p>' +
      '<p>Bu alan, haber detay sayfası için örnek metin içerir. Gerçek projede içerik bir CMS veya API üzerinden yüklenir. Paragraflar, ara başlıklar, alıntılar ve görseller bu tipografi stilleriyle otomatik olarak biçimlenir.</p>' +
      '<h2>Neler biliyoruz?</h2><p>Yapım ekibinden gelen ilk açıklamalara göre proje, hem hikâye hem de görsel anlatım açısından iddialı bir noktaya taşınacak. Oyuncu kadrosuna ilişkin detayların önümüzdeki haftalarda paylaşılması bekleniyor.</p>' +
      '<blockquote>“İzleyicilerin beklentisini biliyoruz ve bu kez çıtayı daha da yükseltmek istiyoruz.”</blockquote>' +
      '<p>Gelişmeleri takip etmek için haberler sayfasını ve yayın takvimini düzenli olarak ziyaret edebilir, bildirimleri açarak yeni içeriklerden anında haberdar olabilirsiniz.</p></div>' +
      '<div style="display:flex;gap:8px;margin-top:24px;flex-wrap:wrap"><button class="btn sm ghost" type="button" onclick="UI.toast(\'Bağlantı kopyalandı\',\'share\')">' + IC.share + 'Paylaş</button><button class="btn sm ghost" type="button" onclick="UI.toast(\'Kaydedildi\',\'bookmark\')">' + IC.bookmark + 'Kaydet</button></div>');
    set('#related', D.news.filter((x) => x.id !== n.id).slice(0, 3).map((x) => C.news(x)).join(''));
    comments(document.getElementById('comments'), 'news-' + n.id);
  };

  /* ---------------- forum ---------------- */
  P.forum = function () {
    const { esc, user, modal, toast, store } = U();
    const fmt = (n) => n >= 1000 ? (n / 1000).toFixed(1).replace('.', ',') + 'B' : String(n);
    set('#fcats', D.forum.map((f, i) => '<a class="forum-cat" href="#"><span class="ico">' + IC[f.ic] + '</span><div><div class="t">' + esc(f.name) + '</div><div class="d">' + esc(f.d) + '</div></div><div class="c"><b>' + fmt(f.topics) + '</b><small>Konular</small></div><div class="c"><b>' + fmt(f.posts) + '</b><small>Mesajlar</small></div><div class="last"><img src="' + D.avatars[i] + '" alt=""><div><b>' + esc(f.last[0]) + '</b>@' + esc(f.last[1]) + ' · ' + esc(f.last[2]) + '</div></div></a>').join(''));
    document.querySelectorAll('.forum-cat').forEach((a) => a.onclick = (e) => { e.preventDefault(); toast('Kategori sayfası şablona eklenebilir (demo)', 'info'); });
    const topics = () => store.get('topics', []).concat([['Dark finali hakkında teoriler', 'gece_sinemasi', 42], ['2026’nın en iyi bilim kurgu filmi?', 'filmkurdu', 31], ['Dahmer 2. sezon beklentileri', 'dizimanyak', 27], ['Altyazı ekibine katılmak isteyenler', 'eleştirmen', 19], ['Hafta sonu için öneriler', 'seyirci_34', 14]]);
    const draw = () => set('#ftopics', topics().map((t, i) => '<a class="notif" href="#" style="align-items:center"><img src="' + D.avatars[i % D.avatars.length] + '" alt="" style="width:36px;height:36px;border-radius:50%"><div style="flex:1;min-width:0"><div class="t" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(t[0]) + '</div><div class="m">@' + esc(t[1]) + '</div></div><span class="tag">' + IC.msg.replace('class="ic"', 'class="ic" style="width:13px;height:13px;margin-right:4px"') + t[2] + '</span></a>').join(''));
    draw();
    const nb = document.getElementById('newtopic');
    if (nb) nb.onclick = () => {
      const u = user(); if (!u) { location.href = 'giris.html'; return; }
      modal({ title: 'Yeni Konu Aç', html: '<form><div class="field"><label>Kategori</label><select class="select" name="c">' + D.forum.map((f) => '<option>' + esc(f.name) + '</option>').join('') + '</select></div><div class="field"><label>Başlık</label><input class="input" name="t" maxlength="80"><div class="err">Başlık en az 5 karakter olmalı.</div></div><div class="field"><label>Mesaj</label><textarea class="input" name="m"></textarea></div><button class="btn block" type="submit">Konuyu Yayınla</button></form>',
        onOpen(m) { const f = m.querySelector('form'); f.onsubmit = (e) => { e.preventDefault(); const v = f.t.value.trim(); f.t.parentNode.classList.toggle('bad', v.length < 5); if (v.length < 5) return; const a = store.get('topics', []); a.unshift([v, u.name, 0]); store.set('topics', a); U().closeModal(); toast('Konu yayınlandı'); draw(); }; } });
    };
  };

  /* ---------------- iletişim ---------------- */
  P.iletisim = function () {
    const { toast } = U();
    const f = document.getElementById('cf'); if (!f) return;
    const rules = { ad: (v) => v.trim().length >= 2, eposta: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()), konu: (v) => !!v, mesaj: (v) => v.trim().length >= 10 };
    const check = (n) => { const ok = rules[n](f[n].value); f[n].closest('.field').classList.toggle('bad', !ok); return ok; };
    Object.keys(rules).forEach((n) => f[n].addEventListener('blur', () => check(n)));
    f.onsubmit = (e) => { e.preventDefault(); const ok = Object.keys(rules).map(check).every(Boolean); if (!ok) { toast('Lütfen işaretli alanları kontrol edin', 'info'); return; } f.reset(); toast('Mesajın iletildi, en kısa sürede dönüş yapacağız', 'mail'); };
  };

  /* ---------------- giriş / kayıt ---------------- */
  function authArt() { set('.auth-art .wall', T.concat(T).slice(0, 30).map((t) => '<img src="' + t.poster + '" alt="">').join('')); }
  function pwToggle() { document.querySelectorAll('.pw button').forEach((b) => { b.innerHTML = IC.eye; b.onclick = () => { const i = b.parentNode.querySelector('input'); const sh = i.type === 'password'; i.type = sh ? 'text' : 'password'; b.innerHTML = sh ? IC.eyeOff : IC.eye; b.setAttribute('aria-label', sh ? 'Şifreyi gizle' : 'Şifreyi göster'); }; }); }
  function socials() { document.querySelectorAll('.socials .btn').forEach((b) => b.onclick = () => U().toast(b.textContent.trim() + ' ile giriş için OAuth entegrasyonu gerekir (demo)', 'info')); }
  P.giris = function () {
    const { store, toast } = U(); authArt(); pwToggle(); socials();
    const f = document.getElementById('lf');
    f.onsubmit = (e) => {
      e.preventDefault();
      const u = f.u.value.trim(), p = f.p.value; let ok = true;
      f.u.closest('.field').classList.toggle('bad', u.length < 3); f.p.closest('.field').classList.toggle('bad', p.length < 6);
      if (u.length < 3 || p.length < 6) ok = false;
      if (!ok) return;
      store.set('user', { name: u.split('@')[0].replace(/[^\wçğıöşüÇĞİÖŞÜ.-]/g, '').slice(0, 20) || 'uye', av: 2, vip: false });
      toast('Hoş geldin! Yönlendiriliyorsun...'); setTimeout(() => { location.href = 'index.html'; }, 800);
    };
  };
  P.kayit = function () {
    const { store, toast, qs } = U(); authArt(); pwToggle(); socials();
    if (qs('vip')) { const n = document.getElementById('vipnote'); if (n) n.style.display = 'flex'; }
    const f = document.getElementById('rf'), bar = document.querySelector('.strength i'), lbl = document.getElementById('strl');
    const score = (p) => [/.{8,}/, /[A-ZÇĞİÖŞÜ]/, /[0-9]/, /[^A-Za-z0-9çğıöşüÇĞİÖŞÜ]/].reduce((a, r) => a + (r.test(p) ? 1 : 0), 0) - (p.length < 6 ? 1 : 0);
    f.p.addEventListener('input', () => { const s = Math.max(0, score(f.p.value)); const c = ['var(--danger)', 'var(--danger)', 'var(--warning)', 'var(--accent)', 'var(--success)'][s]; bar.style.width = (f.p.value ? 25 * Math.max(1, s) : 0) + '%'; bar.style.background = c; lbl.textContent = f.p.value ? ['Çok zayıf', 'Zayıf', 'Orta', 'İyi', 'Güçlü'][s] : ''; lbl.style.color = c; });
    f.onsubmit = (e) => {
      e.preventDefault();
      const rules = [[f.u, /^[\wçğıöşüÇĞİÖŞÜ.-]{3,20}$/.test(f.u.value.trim())], [f.e, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.e.value.trim())], [f.p, score(f.p.value) >= 2 && f.p.value.length >= 8], [f.p2, f.p2.value === f.p.value && f.p2.value !== ''], [f.ok, f.ok.checked]];
      rules.forEach((r) => r[0].closest('.field').classList.toggle('bad', !r[1]));
      if (!rules.every((r) => r[1])) return;
      store.set('user', { name: f.u.value.trim(), av: 3, vip: !!qs('vip') });
      toast('Hesabın oluşturuldu!'); setTimeout(() => { location.href = 'profil.html'; }, 800);
    };
  };

  /* ---------------- profil ---------------- */
  P.profil = function () {
    const { C, store, user, esc, toast, setTheme } = U();
    const u = user();
    const root = document.getElementById('prof');
    if (!u) { set(root, C.empty('Giriş yapmadın', 'Profilini görmek için giriş yapmalısın.', 'user') + '<div style="text-align:center"><a class="btn" href="giris.html">Giriş Yap</a></div>'); return; }
    const liste = store.get('liste', ['dune2', 'hotd', 'dark']).map((id) => by[id]).filter(Boolean);
    const fav = store.get('fav', []).map((id) => by[id]).filter(Boolean);
    const hist = store.get('history', []).map((id) => by[id]).filter(Boolean);
    if (!store.get('liste', null)) store.set('liste', liste.map((t) => t.id));
    set('#pname', '@' + esc(u.name) + (u.vip ? ' <span class="tag accent">' + IC.crown.replace('class="ic"', 'class="ic" style="width:13px;height:13px;margin-right:4px"') + 'VIP</span>' : ''));
    document.getElementById('pav').src = D.avatars[u.av || 0];
    set('#stats', [[liste.length, 'İstek listesi'], [fav.length, 'Favori'], [store.get('seen', []).length, 'İzlenen bölüm'], [Object.keys(localStorage).filter((k) => k.indexOf('cv_cm_') === 0 && k !== 'cv_cm_likes').reduce((a, k) => { try { return a + JSON.parse(localStorage.getItem(k)).length; } catch (e) { return a; } }, 0), 'Yorum']].map((s) => '<div class="stat"><b>' + s[0] + '</b><span>' + s[1] + '</span></div>').join(''));
    const g = (list, msg) => list.length ? '<div class="grid">' + list.map((t) => C.poster(t, { boxed: true })).join('') + '</div>' : C.empty('Henüz boş', msg, 'bookmark');
    set('#liste', g(liste, 'Beğendiğin yapımları detay sayfasındaki kaydet butonuyla buraya ekleyebilirsin.'));
    set('#favoriler', g(fav, 'Favori butonuna (kalp) basarak yapımları buraya ekleyebilirsin.'));
    set('#gecmis', g(hist, 'İzlediğin yapımlar burada listelenir.'));
    const f = document.getElementById('sf');
    if (f) {
      f.u.value = u.name; f.t.value = store.get('theme', '');
      f.onsubmit = (e) => { e.preventDefault(); const n = f.u.value.trim(); if (n.length < 3) { f.u.closest('.field').classList.add('bad'); return; } f.u.closest('.field').classList.remove('bad'); store.set('user', Object.assign({}, u, { name: n })); setTheme(f.t.value); toast('Ayarlar kaydedildi'); setTimeout(() => location.reload(), 700); };
      document.getElementById('clear').onclick = () => { Object.keys(localStorage).filter((k) => k.indexOf('cv_') === 0).forEach((k) => localStorage.removeItem(k)); toast('Tüm demo verileri sıfırlandı'); setTimeout(() => location.reload(), 700); };
    }
    const h = location.hash.replace('#', '');
    const btn = document.querySelector('[data-tab="' + (h || 'liste') + '"]'); if (btn && h) setTimeout(() => btn.click(), 0);
    window.addEventListener('hashchange', () => { const b = document.querySelector('[data-tab="' + location.hash.slice(1) + '"]'); if (b) b.click(); });
  };
})();
