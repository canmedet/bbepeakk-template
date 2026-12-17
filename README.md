<div align="center">

<img src="screenshots/tr/home.jpg" alt="Cinevia HTML Template" width="100%">

# Cinevia — HTML Template

Kenar menülü, karanlık temalı bir film ve dizi portalı için hazırlanmış, saf HTML, CSS ve JavaScript ile yazılmış responsive arayüz şablonu.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Template](https://img.shields.io/badge/t%C3%BCr-HTML%20template-111111?style=flat-square)
![Bağımlılık yok](https://img.shields.io/badge/ba%C4%9F%C4%B1ml%C4%B1l%C4%B1k-yok-111111?style=flat-square)
![Lisans](https://img.shields.io/badge/lisans-MIT-111111?style=flat-square)

**[Canlı önizleme](https://canmedet.github.io/bbepeakk-template/)**

**Türkçe** · [English](README.en.md)

</div>

---

> [!IMPORTANT]
> **Bu proje bir uygulama değil, bir arayüz şablonudur.**
> Backend, veritabanı, kullanıcı hesabı ya da gerçek video yayını içermez. Sayfalardaki tüm içerik örnek veridir ve etkileşimler yalnızca arayüzü göstermek amacıyla tarayıcı içinde taklit edilir. Oynatıcı alanı bir yer tutucudur. Kendi projeniz için bir başlangıç noktası olarak kullanılmak üzere hazırlanmıştır.

## Hakkında

Bu şablon, kenar menü ve üst menüden oluşan klasik portal düzenindeki bir film ve dizi sitesinin arayüzünü masaüstü ve mobil uyumlu statik sayfalar olarak sunar.

Şablonda neler var:

- Bir film ve dizi portalında ihtiyaç duyulan ekranları kapsayan **17 statik HTML sayfası**
- Ortak bir stil dosyası ve tekrar kullanılabilir arayüz bileşenleri
- Dört renk teması: mavi (varsayılan), kırmızı, yeşil ve mor
- İki dil: Türkçe (varsayılan) ve İngilizce — kullanıcı menüsü / footer'daki dil seçici veya `?lang=en` parametresi
- Masaüstü, tablet ve mobil uyumlu düzen (mobilde açılır kenar menü)
- Arayüzün nasıl çalışacağını gösteren örnek veri ve JavaScript etkileşimleri

Şablonda neler yok:

- Sunucu, API veya veritabanı
- Gerçek kayıt, giriş ve kimlik doğrulama
- Video oynatma (oynatıcı alanı yalnızca arayüzdür)
- Harici kaynak: ikonlar satır içi SVG, favicon data-URI, yazı tipleri sistem fontlarıdır

## Ekran görüntüleri

| Kırmızı tema | Yeşil tema | Mor tema |
|:---:|:---:|:---:|
| ![Kırmızı tema](screenshots/tr/home-red.jpg) | ![Yeşil tema](screenshots/tr/home-green.jpg) | ![Mor tema](screenshots/tr/home-purple.jpg) |

| Dizi detayı | Keşfet |
|:---:|:---:|
| ![Dizi detayı](screenshots/tr/detail.jpg) | ![Keşfet](screenshots/tr/explore.jpg) |
| **İzleme sayfası** | **Trendler** |
| ![İzleme sayfası](screenshots/tr/watch.jpg) | ![Trendler](screenshots/tr/trending.jpg) |
| **Yayın takvimi** | **Giriş** |
| ![Yayın takvimi](screenshots/tr/schedule.jpg) | ![Giriş](screenshots/tr/signin.jpg) |

<div align="center">
<img src="screenshots/tr/mobile.jpg" alt="Mobil görünüm" width="720">
</div>

## Sayfalar

| Sayfa | Dosya | İçerik |
|---|---|---|
| Anasayfa | `index.html` | Hero slayt, sekmeler, VIP duyurusu, fragman halkaları, izlemeye devam et, son eklenenler, koleksiyonlar, SEO metni |
| Keşfet | `kesfet.html` | Arama, filtreler, tür çipleri, ızgara / liste görünümü, sayfalama |
| Trendler | `trendler.html` | Günlük / haftalık / aylık sıralama listesi |
| Yayın takvimi | `takvim.html` | 7 günlük yayın takvimi, hatırlatıcı, canlı TV |
| Film detayı | `film.html` | Künye, puan, oyuncular, benzer yapımlar, yorumlar |
| Dizi detayı | `dizi.html` | Sezon / bölüm listesi, oyuncular, yorumlar |
| İzleme sayfası | `izle.html` | Oynatıcı alanı, kaynak seçimi, bölüm listesi, ışıkları kapat, sorun bildir |
| Koleksiyonlar | `koleksiyonlar.html`, `koleksiyon.html` | Koleksiyon listesi, oluşturma ve detay |
| Haberler | `haberler.html`, `haber.html` | Haber listesi, etiket filtresi, haber detayı |
| Forum | `forum.html` | Kategoriler, popüler konular, yeni konu |
| İletişim | `iletisim.html` | Form doğrulama, iletişim bilgileri, SSS |
| Giriş ve kayıt | `giris.html`, `kayit.html` | Form ekranları, şifre gücü göstergesi |
| Profil | `profil.html` | İstek listesi, favoriler, izleme geçmişi, ayarlar |
| Hata sayfası | `404.html` | Sayfa bulunamadı |

## Arayüz bileşenleri

Sayfalarda kullanılan bileşenler `css/style.css` ve `js/ui.js` içinde ortak olarak tanımlıdır:

- Kenar menü (canlı arama önerileri, platform bölümleri, günün en iyileri, geri sayımlı beklenen yapımlar), üst menü ve footer
- Hero slayt, yatay kaydırmalı satırlar, kurdeleli ve rozetli afiş kartları, geniş kartlar
- Sekmeler, çipler, etiketler, sayfalama, sıralama listesi
- Form alanları, açılır listeler, onay kutuları, şifre gücü göstergesi
- Bildirim paneli, kullanıcı menüsü, modal ve bildirim (toast)
- Yorumlar (spoiler gizleme, beğeni, yanıt) ve oynatıcı alanı

## Kullanım

Kurulum gerektirmez; `index.html` dosyası doğrudan tarayıcıda açılabilir.

```bash
git clone https://github.com/canmedet/bbepeakk-template.git
cd bbepeakk-template
```

Yerel sunucu ile çalıştırmak için:

```bash
python -m http.server 8080
```

Proje göreceli yollar kullandığı için GitHub Pages veya herhangi bir statik barındırma hizmetinde ek ayar olmadan yayınlanabilir.

## Kendi projenize uyarlama

| Ne değiştirilecek | Nerede |
|---|---|
| Örnek film, dizi, haber ve forum verileri | `js/data.js` |
| Marka adı ve logo | `js/ui.js` → `Cine<b>via</b>`, `js/icons.js` → `IC.logo` |
| Renkler ve ölçüler | `css/style.css` başındaki değişkenler (`--accent`, `--accent-2`, `--side-w`, `--top-h`) |
| Menü öğeleri | `js/ui.js` → `MENU`, `MENU2`, `PLATFORM_MENU`, `TOPNAV` |
| Header, kenar menü, footer ve ortak bileşenler | `js/ui.js` |
| Çeviriler | `js/lang-en.js` (birebir metinler + kalıp kuralları); yeni dil için aynı yapıda `lang-xx.js` ekleyin |
| Sayfaya özel davranışlar | `js/pages.js` |

Gerçek bir ürüne dönüştürmek için örnek verinin bir API ile, tarayıcı depolamasının bir backend ile, `izle.html` içindeki `#player` alanının da bir `<video>` elemanı veya lisanslı bir oynatıcıyla değiştirilmesi gerekir.

> Kullanıcı işlemleri (istek listesi, favoriler, yorumlar, tema, dil vb.) yalnızca `localStorage` üzerinde saklanır. Örnek veriler **Profil → Ayarlar → Demo verilerini sıfırla** ile sıfırlanabilir.

## Proje yapısı

```
bbepeakk-template/
├── *.html                 Şablon sayfaları
├── css/style.css          Tasarım değişkenleri, bileşenler, responsive kurallar
├── js/
│   ├── icons.js           SVG ikon seti
│   ├── data.js            Örnek içerik verisi
│   ├── i18n.js            Hafif çeviri katmanı (dil seçimi)
│   ├── lang-en.js         İngilizce sözlük
│   ├── pages.js           Sayfaya özel scriptler
│   └── ui.js              Ortak bileşenler, kenar menü, üst menü, footer
├── assets/img/            Örnek görseller
└── screenshots/           README görselleri
```

## Tarayıcı desteği

Chrome, Edge, Safari ve Firefox'un güncel sürümleri; mobilde iOS Safari ve Android Chrome.

## Lisans

Kod [MIT lisansı](LICENSE) ile dağıtılmaktadır.

## Yasal uyarı

Bu şablon eğitim ve portfolyo amaçlıdır. Örnek olarak kullanılan afiş, görsel ve içerik adları ilgili hak sahiplerine aittir. Şablon kendi projenizde kullanılacaksa bu görsellerin kendi içeriklerinizle değiştirilmesi ve yalnızca yayın hakkına sahip olduğunuz içeriklerin kullanılması gerekir.
