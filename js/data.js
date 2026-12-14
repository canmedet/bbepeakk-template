/* Cinevia — örnek içerik verisi (demo). Gerçek projede bir API ile değiştirilir. */
(function () {
  const I = (n) => 'assets/img/' + n + '.jpg';
  const T = (id, title, type, year, genres, rating, imdb, poster, wide, extra) => Object.assign({ id, title, type, year, genres, rating, imdb, poster: I(poster), wide: I(wide || poster) }, extra || {});
  const titles = [
    T('dahmer', 'Dahmer', 'dizi', 2022, ['Dram', 'Suç', 'Gerilim'], 7.9, 7.9, 'p-dahmer', 'hero-dahmer', { badge: 'Yeni Bölüm', lang: ['TR', 'ALT'], seasons: 2, platform: 'Netflix', country: 'ABD', duration: '50 dk', ribbon: 'TR' }),
    T('lastofus', 'The Last of Us', 'dizi', 2023, ['Aksiyon', 'Dram', 'Bilim Kurgu'], 8.7, 8.7, 'w-lastofus', 'w-lastofus', { badge: 'Yeni Sezon', lang: ['TR', 'ALT'], seasons: 2, platform: 'HBO', country: 'ABD', duration: '55 dk' }),
    T('chernobyl', 'Chernobyl', 'dizi', 2019, ['Dram', 'Tarih'], 9.3, 9.3, 'p-chernobyl', 'p-chernobyl', { lang: ['ALT'], seasons: 1, platform: 'HBO', country: 'ABD', duration: '60 dk' }),
    T('crown', 'The Crown', 'dizi', 2016, ['Dram', 'Tarih'], 8.6, 8.6, 'p-crown', 'p-crown', { badge: 'Yeni Dizi', lang: ['TR', 'ALT'], seasons: 6, platform: 'Netflix', country: 'İngiltere', duration: '58 dk', ribbon: 'TR' }),
    T('got', 'Game of Thrones', 'dizi', 2011, ['Fantastik', 'Dram', 'Aksiyon'], 9.2, 9.2, 'p-got', 'p-got', { lang: ['TR', 'ALT'], seasons: 8, platform: 'HBO', country: 'ABD', duration: '57 dk' }),
    T('hotd', 'House of the Dragon', 'dizi', 2022, ['Fantastik', 'Dram'], 8.3, 8.3, 'p-hotd', 'p-hotd', { badge: 'Yeni Bölüm', lang: ['TR', 'ALT'], seasons: 2, platform: 'HBO', country: 'ABD', duration: '62 dk' }),
    T('westworld', 'Westworld', 'dizi', 2016, ['Bilim Kurgu', 'Gizem'], 8.5, 8.5, 'p-westworld', 'p-westworld', { lang: ['ALT'], seasons: 4, platform: 'HBO', country: 'ABD', duration: '60 dk' }),
    T('ahs', 'American Horror Story', 'dizi', 2011, ['Korku', 'Dram'], 8.0, 8.0, 'p-ahs', 'p-ahs', { lang: ['ALT'], seasons: 12, platform: 'Disney+', country: 'ABD', duration: '45 dk' }),
    T('blackmirror', 'Black Mirror', 'dizi', 2011, ['Bilim Kurgu', 'Gerilim'], 8.7, 8.7, 'p-blackmirror', 'p-blackmirror', { badge: 'Yeni Sezon', lang: ['TR', 'ALT'], seasons: 7, platform: 'Netflix', country: 'İngiltere', duration: '60 dk', ribbon: 'TR' }),
    T('dark', 'Dark', 'dizi', 2017, ['Bilim Kurgu', 'Gizem', 'Dram'], 8.7, 8.7, 'p-dark', 'p-dark', { lang: ['TR', 'ALT'], seasons: 3, platform: 'Netflix', country: 'Almanya', duration: '55 dk' }),
    T('ozark', 'Ozark', 'dizi', 2017, ['Suç', 'Dram', 'Gerilim'], 8.5, 8.5, 'p-ozark', 'p-ozark', { lang: ['ALT'], seasons: 4, platform: 'Netflix', country: 'ABD', duration: '60 dk' }),
    T('1899', '1899', 'dizi', 2022, ['Gizem', 'Bilim Kurgu'], 7.3, 7.3, 'p-1899', 'p-1899', { lang: ['TR', 'ALT'], seasons: 1, platform: 'Netflix', country: 'Almanya', duration: '55 dk' }),
    T('presumed', 'Presumed Innocent', 'dizi', 2024, ['Suç', 'Dram'], 7.6, 7.6, 'p-presumed', 'p-presumed', { badge: 'Yeni Dizi', lang: ['ALT'], seasons: 1, platform: 'Apple TV+', country: 'ABD', duration: '50 dk' }),
    T('moneyheist', 'La Casa de Papel', 'dizi', 2017, ['Suç', 'Aksiyon', 'Gerilim'], 8.2, 8.2, 'w-moneyheist', 'w-moneyheist', { lang: ['TR', 'ALT'], seasons: 5, platform: 'Netflix', country: 'İspanya', duration: '50 dk', ribbon: 'TR' }),
    T('billions', 'Billions', 'dizi', 2016, ['Dram'], 8.4, 8.4, 'w-billions', 'w-billions', { lang: ['ALT'], seasons: 7, platform: 'BluTV', country: 'ABD', duration: '55 dk' }),
    T('stand', 'The Stand', 'dizi', 2020, ['Korku', 'Fantastik'], 6.0, 6.0, 'p-thestand', 'p-thestand', { lang: ['ALT'], seasons: 1, platform: 'Exxen', country: 'ABD', duration: '55 dk' }),
    T('oppenheimer', 'Oppenheimer', 'film', 2023, ['Dram', 'Tarih', 'Biyografi'], 8.3, 8.3, 'p-oppenheimer', 'cw-oppenheimer', { badge: 'Yeni Film', lang: ['TR', 'ALT'], country: 'ABD', duration: '180 dk', ribbon: '4K' }),
    T('dune2', 'Dune: Çöl Gezegeni Bölüm İki', 'film', 2024, ['Bilim Kurgu', 'Macera'], 8.5, 8.5, 'p-dune2', 'x-dune', { badge: 'Yeni Film', lang: ['TR', 'ALT'], country: 'ABD', duration: '166 dk', ribbon: '4K' }),
    T('dune1', 'Dune: Çöl Gezegeni', 'film', 2021, ['Bilim Kurgu', 'Macera'], 8.0, 8.0, 'p-dune1', 'cw-dune', { lang: ['TR', 'ALT'], country: 'ABD', duration: '155 dk' }),
    T('joker', 'Joker: İkili Delilik', 'film', 2024, ['Dram', 'Gerilim', 'Müzikal'], 5.2, 5.2, 'hero-joker', 'hero-joker', { lang: ['TR', 'ALT'], country: 'ABD', duration: '138 dk' }),
    T('alien', 'Alien: Covenant', 'film', 2017, ['Korku', 'Bilim Kurgu'], 6.4, 6.4, 'hero-alien', 'hero-alien', { lang: ['TR', 'ALT'], country: 'ABD', duration: '122 dk' }),
    T('romulus', 'Alien: Romulus', 'film', 2024, ['Korku', 'Bilim Kurgu'], 7.2, 7.2, 'p-romulus', 'p-romulus', { badge: 'Yeni Film', lang: ['TR', 'ALT'], country: 'ABD', duration: '119 dk' }),
    T('her', 'Her', 'film', 2013, ['Dram', 'Romantik', 'Bilim Kurgu'], 8.0, 8.0, 'p-her', 'p-her', { lang: ['ALT'], country: 'ABD', duration: '126 dk' }),
    T('moon', 'Moon', 'film', 2009, ['Bilim Kurgu', 'Dram'], 7.8, 7.8, 'p-moon', 'p-moon', { lang: ['ALT'], country: 'İngiltere', duration: '97 dk' }),
    T('enemy', 'Enemy', 'film', 2013, ['Gizem', 'Gerilim'], 6.9, 6.9, 'p-enemy', 'p-enemy', { lang: ['ALT'], country: 'Kanada', duration: '91 dk' }),
    T('oldboy', 'Oldboy', 'film', 2003, ['Aksiyon', 'Gizem', 'Dram'], 8.3, 8.3, 'p-oldboy', 'p-oldboy', { lang: ['TR', 'ALT'], country: 'Güney Kore', duration: '120 dk' }),
    T('killbill', 'Kill Bill: Vol. 1', 'film', 2003, ['Aksiyon', 'Suç'], 8.2, 8.2, 'p-killbill', 'p-killbill', { lang: ['TR', 'ALT'], country: 'ABD', duration: '111 dk' }),
    T('split', 'Split', 'film', 2016, ['Gerilim', 'Korku'], 7.3, 7.3, 'p-split', 'p-split', { lang: ['TR', 'ALT'], country: 'ABD', duration: '117 dk' }),
    T('thelma', 'Thelma', 'film', 2017, ['Dram', 'Gizem'], 7.0, 7.0, 'p-thelma', 'p-thelma', { lang: ['ALT'], country: 'Norveç', duration: '116 dk' }),
    T('it2', 'O: Bölüm 2', 'film', 2019, ['Korku', 'Fantastik'], 6.5, 6.5, 'p-it2', 'p-it2', { lang: ['TR', 'ALT'], country: 'ABD', duration: '169 dk' }),
    T('imitation', 'Enigma', 'film', 2014, ['Biyografi', 'Dram', 'Tarih'], 8.0, 8.0, 'p-imitation', 'p-imitation', { lang: ['TR', 'ALT'], country: 'İngiltere', duration: '114 dk' }),
    T('quietplace', 'Sessiz Bir Yer 2', 'film', 2020, ['Korku', 'Bilim Kurgu'], 7.2, 7.2, 'p-quietplace', 'p-quietplace', { lang: ['TR', 'ALT'], country: 'ABD', duration: '97 dk' }),
    T('abigail', 'Abigail', 'film', 2024, ['Korku', 'Komedi'], 6.5, 6.5, 'p-abigail', 'p-abigail', { badge: 'Yeni Film', lang: ['ALT'], country: 'ABD', duration: '109 dk' }),
    T('dunkirk', 'Dunkirk', 'film', 2017, ['Savaş', 'Dram', 'Tarih'], 7.8, 7.8, 'p-dunkirk', 'p-dunkirk', { lang: ['TR', 'ALT'], country: 'İngiltere', duration: '106 dk' }),
    T('master', 'The Master', 'film', 2012, ['Dram'], 7.1, 7.1, 'p-themaster', 'p-themaster', { lang: ['ALT'], country: 'ABD', duration: '138 dk' }),
    T('alice', 'Alice Harikalar Diyarında', 'film', 2010, ['Fantastik', 'Macera', 'Aile'], 6.4, 6.4, 'p-alice', 'p-alice', { lang: ['TR'], country: 'ABD', duration: '108 dk' }),
    T('pirates1', 'Karayip Korsanları: Gizemli Denizlerde', 'film', 2011, ['Macera', 'Aksiyon', 'Fantastik'], 6.6, 6.6, 'p-pirates1', 'p-pirates1', { lang: ['TR', 'ALT'], country: 'ABD', duration: '137 dk' }),
    T('pirates2', 'Karayip Korsanları: Salazar\'ın İntikamı', 'film', 2017, ['Macera', 'Aksiyon', 'Fantastik'], 6.5, 6.5, 'p-pirates2', 'p-pirates2', { lang: ['TR', 'ALT'], country: 'ABD', duration: '129 dk' }),
    T('elephant', 'Elephant Song', 'film', 2014, ['Dram', 'Gerilim'], 7.2, 7.2, 'p-elephant', 'p-elephant', { lang: ['ALT'], country: 'Kanada', duration: '100 dk' }),
    T('musaranas', 'Musarañas', 'film', 2014, ['Korku', 'Gerilim'], 6.2, 6.2, 'p-musaranas', 'p-musaranas', { lang: ['ALT'], country: 'İspanya', duration: '91 dk' }),
    T('lady', 'Lady ve Tramp', 'film', 1955, ['Animasyon', 'Aile', 'Romantik'], 7.3, 7.3, 'g-animation', 'g-animation', { lang: ['TR'], country: 'ABD', duration: '76 dk' })
  ];
  const byId = {}; titles.forEach((t) => { byId[t.id] = t; });
  const DESC = {
    dahmer: 'Bu dizi, Jeffrey Dahmer\'ın korkunç suçlarını ve onun on yıldan uzun süre yakalanmadan kalmasına neden olan sistemik başarısızlıkları ele alıyor.',
    lastofus: 'Küresel bir salgının uygarlığı yok etmesinin ardından sert bir hayatta kalan, insanlığın son umudu olabilecek 14 yaşındaki bir kızın sorumluluğunu üstlenir.',
    oppenheimer: 'Amerikalı bilim insanı J. Robert Oppenheimer\'ın ve İkinci Dünya Savaşı sırasında atom bombasının geliştirilmesindeki rolünün hikâyesi.',
    dune2: 'Paul Atreides, ailesini yok edenlere karşı intikam ararken Chani ve Fremenlerle güçlerini birleştirir.'
  };
  titles.forEach((t) => { t.desc = DESC[t.id] || (t.title + ', ' + t.genres.join(', ').toLowerCase() + ' türündeki beğenilen yapımlardan biri. Etkileyici hikâyesi, güçlü oyunculukları ve atmosferiyle izleyicilerden tam not alıyor.'); });

  const people = [
    ['Evan Peters', 'c-evanpeters', 'Jeffrey Dahmer'], ['Niecy Nash', 'c-niecynash', 'Glenda Cleveland'], ['Richard Jenkins', 'c-richardjenkins', 'Lionel Dahmer'],
    ['Molly Ringwald', 'c-mollyringwald', 'Shari Dahmer'], ['Dyllón Burns', 'c-dyllonburns', 'Tony Hughes'], ['Ryan Murphy', 'c-ryan', 'Yapımcı'],
    ['Bill Skarsgård', 'c-billskarsgard', 'Pennywise'], ['Finn Wolfhard', 'c-finnwolfhard', 'Richie'], ['Samuel L. Jackson', 'x-samuel', 'Konuk']
  ].map((p) => ({ name: p[0], img: I(p[1]), role: p[2] }));

  const episodes = {
    1: [['Birinci Bölüm', 'ep-s1e1', '49 dk'], ['Lütfen Gitme', 'ep-s1e2', '56 dk'], ['Doin\' A Dahmer', 'ep-s1e3', '53 dk'], ['İyi Çocuk Kutusu', 'e-l3', '45 dk'], ['Ellerindeki Kan', 'e-l5', '59 dk'], ['Susturulanlar', 'e-l6', '59 dk'], ['Cassandra', 't-dahmer1', '52 dk'], ['Lionel', 't-dahmer3', '51 dk']],
    2: [['Yeni Bir Sayfa', 't-dahmer2', '48 dk'], ['Ziyaretçi', 'e-l1', '51 dk'], ['Gölgeler', 'e-l2', '47 dk']]
  };

  const avatars = ['av-mark', 'av-sasha', 'av-will', 'av-sophia', 'a-marktargo', 'a-lizamiller', 'a-kate', 'a-alexd', 'a-time', 'av-james'].map(I);
  const comments = [
    { u: 'filmkurdu', av: 0, d: '2 saat önce', b: 'Evan Peters\'ın performansı inanılmaz. Uzun zamandır bu kadar etkileyici bir dizi izlememiştim.', l: 48, r: [{ u: 'seyirci_34', av: 2, d: '1 saat önce', b: 'Kesinlikle katılıyorum, özellikle 6. bölüm çok sarsıcıydı.', l: 12 }] },
    { u: 'gece_sinemasi', av: 1, d: '5 saat önce', b: 'Son bölümde babasıyla olan sahne beni bitirdi, finali tahmin etmek imkânsızdı.', l: 31, spoiler: true },
    { u: 'dizimanyak', av: 3, d: 'Dün', b: 'Altyazı senkronu çok iyi, emeği geçenlere teşekkürler. İkinci sezonu sabırsızlıkla bekliyorum!', l: 22 },
    { u: 'eleştirmen', av: 4, d: '3 gün önce', b: 'Gerçek olaylara dayandığını bilmek izlerken insanı daha da geriyor. Yönetmenlik ve atmosfer üst düzey.', l: 17 }
  ];

  const news = [
    { id: 'n1', title: 'Dune: Çöl Gezegeni Bölüm Üç için çekimler başladı', tag: 'Film', img: I('x-dune'), date: '12 Aralık 2026', read: '4 dk', ex: 'Denis Villeneuve\'ün serinin üçüncü filmi için hazırlıkları tamamlandı; oyuncu kadrosuna yeni isimler katılıyor.' },
    { id: 'n2', title: 'The Last of Us ikinci sezonundan yeni fragman yayınlandı', tag: 'Dizi', img: I('w-lastofus'), date: '10 Aralık 2026', read: '3 dk', ex: 'Merakla beklenen yeni sezonun fragmanı izleyicilerle buluştu, sezonun yayın tarihi de belli oldu.' },
    { id: 'n3', title: 'Yılın en çok izlenen 10 dizisi açıklandı', tag: 'Liste', img: I('p-crown'), date: '8 Aralık 2026', read: '6 dk', ex: 'Platform verilerine göre bu yıl en çok izlenen dizilerin listesi ortaya çıktı. Zirvede sürpriz bir isim var.' },
    { id: 'n4', title: 'Oppenheimer\'ın görüntü yönetmeninden yeni proje', tag: 'Röportaj', img: I('cw-oppenheimer'), date: '5 Aralık 2026', read: '5 dk', ex: 'Ödüllü görüntü yönetmeni yeni projesinde IMAX kameralarla çalışmaya devam edeceğini açıkladı.' },
    { id: 'n5', title: 'Korku türünde bu hafta izleyebileceğiniz 7 yapım', tag: 'Öneri', img: I('p-it2'), date: '3 Aralık 2026', read: '4 dk', ex: 'Hafta sonu için gerilim dozu yüksek bir izleme listesi hazırladık.' },
    { id: 'n6', title: 'House of the Dragon yeni sezon onayı aldı', tag: 'Dizi', img: I('p-hotd'), date: '1 Aralık 2026', read: '2 dk', ex: 'Fantastik dizinin yeni sezonu resmi olarak onaylandı, çekimlerin önümüzdeki yıl başlaması bekleniyor.' }
  ];

  const collections = [
    { id: 'k1', name: 'Efsane Bilim Kurgu', user: 'gece_sinemasi', items: ['dune2', 'moon', 'her', 'westworld', 'dark', 'alien'] },
    { id: 'k2', name: 'Gerilim Gecesi', user: 'filmkurdu', items: ['split', 'enemy', 'oldboy', 'musaranas', 'elephant'] },
    { id: 'k3', name: 'Tarihe Tanıklık', user: 'dizimanyak', items: ['chernobyl', 'oppenheimer', 'crown', 'dunkirk', 'imitation'] },
    { id: 'k4', name: 'Hafta Sonu Maratonu', user: 'seyirci_34', items: ['got', 'hotd', 'lastofus', 'moneyheist'] },
    { id: 'k5', name: 'Korku Klasikleri', user: 'eleştirmen', items: ['it2', 'ahs', 'quietplace', 'abigail', 'stand'] },
    { id: 'k6', name: 'Aile ile İzle', user: 'filmkurdu', items: ['alice', 'lady', 'pirates1', 'pirates2'] }
  ];

  const forum = [
    { name: 'Genel Sohbet', d: 'Film ve dizi dünyasına dair her şey', ic: 'msg', topics: 1284, posts: 18420, last: ['Yılın en iyi dizisi hangisi?', 'filmkurdu', '5 dk önce'] },
    { name: 'Dizi Tartışmaları', d: 'Bölüm analizleri, teoriler ve yorumlar', ic: 'tv', topics: 942, posts: 15230, last: ['Dark finali hakkında teoriler', 'gece_sinemasi', '18 dk önce'] },
    { name: 'Film Önerileri', d: 'Ne izlesem diyenler için', ic: 'film', topics: 611, posts: 7104, last: ['Hafta sonu için gerilim önerisi', 'dizimanyak', '1 saat önce'] },
    { name: 'Altyazı ve Çeviri', d: 'Çeviri talepleri ve ekip duyuruları', ic: 'globe', topics: 238, posts: 2190, last: ['Yeni çevirmen alımı', 'eleştirmen', '3 saat önce'] },
    { name: 'Teknik Destek', d: 'Oynatıcı ve hesap ile ilgili sorunlar', ic: 'settings', topics: 175, posts: 1320, last: ['Mobilde ses gelmiyor', 'seyirci_34', 'Dün'] }
  ];

  window.DB = { I, titles, byId, people, episodes, avatars, comments, news, collections, forum,
    genres: ['Aile', 'Aksiyon', 'Animasyon', 'Bilim Kurgu', 'Biyografi', 'Dram', 'Fantastik', 'Gerilim', 'Gizem', 'Komedi', 'Korku', 'Macera', 'Müzikal', 'Romantik', 'Savaş', 'Suç', 'Tarih'],
    platforms: [['Netflix', '#e50914', 'N'], ['Disney+', '#113ccf', 'D+'], ['BluTV', '#0074ff', 'B'], ['Exxen', '#f6b100', 'E'], ['HBO', '#5822b4', 'H'], ['Apple TV+', '#444', '']]
  };
})();
