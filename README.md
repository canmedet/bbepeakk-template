# Cinevia — Film & Dizi Portalı HTML Şablonu

Karanlık temalı, kenar menülü film/dizi portalları için hazırlanmış **açık kaynak, saf HTML / CSS / JavaScript** şablonu.
Hiçbir framework, derleme aracı veya sunucu gerektirmez — dosyaları indirip `index.html`'i açmanız yeterlidir.

> ⚠️ **Bu proje yalnızca bir arayüz şablonudur.** Backend, veritabanı veya gerçek video içermez. Oynatıcı alanı bir yer tutucudur;
> tüm başlıklar, afişler ve açıklamalar yalnızca tasarımı göstermek için örnek veri olarak kullanılmıştır.

![Anasayfa — Mavi tema (varsayılan)](screenshots/tr/home-blue.png)

### Renk temaları

| Kırmızı | Yeşil | Mor |
| :---: | :---: | :---: |
| ![Kırmızı](screenshots/tr/home-red.png) | ![Yeşil](screenshots/tr/home-green.png) | ![Mor](screenshots/tr/home-purple.png) |

Tema, kullanıcı menüsündeki renk noktalarından canlı değiştirilir ve tarayıcıda hatırlanır. Kendi renginiz için `css/style.css` içindeki `--accent` / `--accent-2` değişkenlerini düzenleyin ya da `body.theme-xxx` sınıfıyla yeni bir tema ekleyin.

### Diğer sayfalar

| Dizi detayı | İzleme sayfası |
| :---: | :---: |
| ![Dizi detayı](screenshots/tr/detail.png) | ![İzleme sayfası](screenshots/tr/watch.png) |
| **Keşfet** | **Mobil** |
| ![Keşfet](screenshots/tr/explore.png) | <img src="screenshots/tr/mobile.png" alt="Mobil" width="260"> |

## Özellikler

- **Portal düzeni:** sabit kenar menü (logo, canlı arama önerileri, menü, platform bölümleri, popüler türler, günün en iyileri, geri sayımlı beklenen yapımlar, çeviri durumu) + üst navigasyon
- **Anasayfa:** otomatik geçişli hero slayt (dokunmatik kaydırma destekli), *Genel Bakış / Alfabeye Göre / Kanallar* sekmeleri, köşe kurdeleli ve rozetli afiş kartları, VIP duyuru çubuğu, hikâye tarzı fragman halkaları, izlemeye devam et, sayfalamalı son eklenenler, koleksiyonlar, platform tanıtımları, açılır SEO metni
- **17 sayfa:** anasayfa, keşfet (filtre + ızgara/liste görünümü + sayfalama), trendler, yayın takvimi + canlı TV, film detayı, dizi detayı (sezon/bölüm), izleme sayfası, koleksiyonlar, koleksiyon detayı, haberler, haber detayı, forum, iletişim (form doğrulama), giriş, kayıt (şifre gücü), profil, 404
- **Etkileşimler:** bildirim paneli, kullanıcı menüsü, istek listesi / favoriler, yorumlar (spoiler gizleme, beğeni, yanıt), fragman modalı, “ışıkları kapat”, sorun bildir, birlikte izle modalı, toast bildirimleri
- **Tema rengi:** mavi (varsayılan), kırmızı, yeşil, mor — kullanıcı menüsünden canlı değiştirilebilir
- **İki dil:** Türkçe (varsayılan) ve İngilizce — kullanıcı menüsü / footer'daki dil seçici veya `?lang=en` parametresi
- **Durum** tarayıcının `localStorage`'ında tutulur (giriş/çıkış, listeler, yorumlar, tema, izlenen bölümler)
- **Duyarlı tasarım:** 1280 / 1080 / 760 px kırılımları, mobilde açılır kenar menü
- Harici kaynak yok: ikonlar satır içi SVG, favicon data-URI, sistem fontları

## Hızlı başlangıç

```bash
git clone https://github.com/mck44/cinevia-template.git
cd cinevia-template
# index.html dosyasını tarayıcıda açın — ya da basit bir sunucu ile:
npx serve .      # veya: python -m http.server
```

## Klasör yapısı

```
cinevia-template/
├── index.html, kesfet.html, trendler.html, takvim.html, film.html, dizi.html, izle.html,
│   koleksiyonlar.html, koleksiyon.html, haberler.html, haber.html, forum.html,
│   iletisim.html, giris.html, kayit.html, profil.html, 404.html
├── css/style.css      # tüm tasarım sistemi (CSS değişkenleri, bileşenler, responsive)
├── js/icons.js        # satır içi SVG ikon seti (window.IC)
├── js/data.js         # örnek veri (window.DB) — kendi API'nizle değiştirin
├── js/i18n.js         # hafif çeviri katmanı (dil seçimi, sözlük + kurallar)
├── js/lang-en.js      # İngilizce sözlük
├── js/pages.js        # sayfaya özel scriptler (body[data-page])
├── js/ui.js           # sidebar, topbar, footer, bileşenler, modal, toast, localStorage
├── assets/img/        # örnek görseller
└── screenshots/
```

## Özelleştirme

| Ne? | Nerede? |
| --- | --- |
| Marka adı / logo | `js/ui.js` içindeki `Cine<b>via</b>` ve `js/icons.js` → `IC.logo` |
| Vurgu rengi | `css/style.css` → `:root { --accent; --accent-2 }` (ör. `#ba0000`) |
| Menü öğeleri | `js/ui.js` → `MENU`, `MENU2`, `PLATFORM_MENU`, `TOPNAV` |
| İçerik | `js/data.js` → `titles`, `news`, `collections`, `forum` … |
| Çeviriler | `js/lang-en.js` → `I.dict` (birebir metinler) ve `I.rules` (kalıplar); yeni dil için aynı yapıda `lang-xx.js` ekleyin |
| Kenar menü genişliği / üst bar yüksekliği | `--side-w`, `--top-h`, `--maxw` |

### Gerçek veriye bağlamak
`window.DB` nesnesini bir `fetch()` çağrısıyla doldurup ardından `ui.js`'i yükleyebilir ya da sayfa scriptlerini kendi şablon motorunuza (PHP, Laravel Blade, Django, Next.js vb.) taşıyabilirsiniz. Oynatıcı için `izle.html` içindeki `#player` alanına kendi `<video>` etiketinizi veya lisanslı oynatıcı kodunuzu yerleştirin.

## Tarayıcı desteği
Chrome, Edge, Firefox ve Safari'nin güncel sürümleri.

## Lisans ve notlar
- Kod **MIT** lisanslıdır — bkz. [LICENSE](LICENSE).
- `assets/img` içindeki afiş ve görseller yalnızca demo amaçlıdır ve ilgili hak sahiplerine aittir; yayına almadan önce kendi görsellerinizle değiştirin.
- Şablonu yalnızca yayın hakkına sahip olduğunuz içerikler için kullanın.

[English README](README.en.md)
