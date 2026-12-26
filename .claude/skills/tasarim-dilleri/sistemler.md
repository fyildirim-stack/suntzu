# Altı sistemin kuralları

Ölçüler 26 Aralık 2026'da derlendi. Kaynak türü her bölümün sonunda yazar. "Paket" şirketin npm paketinden doğrudan okunan değerdir; "belge" resmî belge sitesinin arama özetinden alınan değerdir, kritik bir kararda bağlantıdan doğrulanmalıdır.

İçindekiler: [Apple HIG](#apple-hig) · [Material 3](#material-design-3) · [Fluent 2](#fluent-2) · [Carbon](#ibm-carbon) · [Atlassian](#atlassian) · [Ant Design](#ant-design)

## Apple HIG

**Karakter:** İçerik önde, denetimler geride. Bol boşluk, güçlü yazı hiyerarşisi, az çizgi.

- **Yerleşim:** Önemli öğeler üstte ve satır başında. Gruplar boşluk, zemin şekli veya ayırıcı çizgiyle ayrılır. Yerleşim ekran boyutuna, yöne ve çoklu görev penceresine uyar. İçerik güvenli alanda kalır (`env(safe-area-inset-*)`).
- **Yazı (iOS, punto/satır):** Large Title 34/41 · Title 1 28/34 · Title 2 22/28 · Title 3 20/25 · Headline 17/22 yarı kalın · Body 17/22 · Callout 16/21 · Subhead 15/20 · Footnote 13/18 · Caption 1 12/16 · Caption 2 11/13. En küçük 11.
- **Büyütme:** Metin en az %200 büyütülebilmeli.
- **Dokunma alanı:** 44×44 (visionOS 60×60).
- **Karşıtlık:** 17 puntoya kadar 4,5:1; 18 punto ve kalın metinde 3:1. Özel renklerde, özellikle küçük metinde 7:1 hedeflenir.
- **Kaçın:** Her grubu kutuya almak, dar ekranda yan yana sıkışan düğmeler, yalnız simgeyle anlatılan işlevler.
- **Dikkat:** HIG genel bir web boşluk ölçeği veya kırılım noktası vermez. `tokens.css` içindeki Apple boşluk, köşe ve renkleri bu becerinin seçimidir, Apple'ın yayımladığı değerler değildir.

Kaynak: belge. https://developer.apple.com/design/human-interface-guidelines/layout · /typography · /accessibility

## Material Design 3

**Karakter:** Tonlu yüzeyler, yuvarlak köşeler, belirgin durum katmanları, her ekran sınıfı için ayrı yerleşim.

- **Kırılım:** compact <600 · medium 600–839 · expanded 840–1199 · large 1200–1599 · extra-large ≥1600.
- **Kenar boşluğu:** compact 16; medium ve expanded 24. Bölmeler arası 24.
- **Bölme sayısı:** compact ve medium 1; expanded ve large 2. Expanded'da sabit bölme 360.
- **Hazır yerleşimler:** liste ve ayrıntı, destek bölmesi, akış. Tasarıma bunlardan biriyle başla.
- **Gezinme:** Dar ekranda alt çubuk, orta ekranda yan ray, geniş ekranda açık yan menü.
- **Boşluk:** 8 tabanlı; bileşen içinde 2, 4, 6 kullanılabilir.
- **Yazı (px):** Display 57/64, 45/52, 36/44 · Headline 32/40, 28/36, 24/32 · Title 22/28, 16/24, 14/20 · Body 16/24, 14/20, 12/16 · Label 14/20, 12/16, 11/16.
- **Köşe:** 4, 8, 12, 16, 28, tam yuvarlak.
- **Durum katmanı:** üzerine gelme %8, odak %12, basılı %12, sürükleme %16.
- **Dokunma alanı:** 48×48. Düğme yüksekliği 40.
- **Süre:** kısa 50–200ms, orta 250–400ms, uzun 450–600ms.
- **Kaçın:** Telefon yerleşimini masaüstünde germek, her yüzeye gölge vermek, birden çok FAB.

Kaynak: ölçek ve renkler paket (`@material/web` 2.5.0, token sürümü v0_192); kırılım, kenar boşluğu, bölme ve dokunma alanı belge; gezinme önerisi genel M3 bilgisi. https://m3.material.io/foundations/layout/layout-overview/overview

## Fluent 2

**Karakter:** Sakin, sıkı, işe odaklı. İnce çizgiler, küçük köşeler, 14px gövde.

- **Boşluk:** 4 tabanlı: 2, 4, 6, 8, 10, 12, 16, 20, 24, 32. 2, 6 ve 10 simge hizası içindir, genel yerleşimde kullanılmaz.
- **Izgara:** 12 sütun; oluk ve kenar boşluğu kırılıma göre değişebilir.
- **Kırılım:** small 320–479 · medium 480–639 · large 640–1023 · x-large 1024–1365 · xx-large 1366–1919 · xxx-large ≥1920.
- **Yazı (px):** 10/14, 12/16, **14/20 gövde**, 16/22, 20/28, 24/32, 28/36, 32/40, 40/52, 68/92. Ağırlık 400, 500, 600, 700.
- **Köşe:** 2, 4 (denetimler), 6, 8, 12, 16, tam yuvarlak. **Çizgi:** 1, 2, 3, 4.
- **Süre:** 50, 100, 150, 200, 250, 300, 400, 500ms.
- **Dokunma alanı:** iOS ve web 44×44, Android 48×48.
- **Yeniden akış:** %400 yakınlaştırmada yatay kaydırma olmaz; 320px'e kadar tasarla.
- **Kaçın:** Büyük süs başlıkları, marka rengini geniş zeminlerde kullanmak.

Kaynak: ölçekler paket (`@fluentui/tokens` 1.0.0-alpha.25); ızgara, kırılım, dokunma alanı belge. https://fluent2.microsoft.design/layout

## IBM Carbon

**Karakter:** Keskin köşe, kesin ızgara, yoğun ama okunur bilgi. Süs yok.

- **Izgara (2x):** 8px birim. Oluk 32, sıkışık 1.
- **Kırılım (px, sütun, kenar):** sm 320, 4, 0 · md 672, 8, 16 · lg 1056, 16, 16 · xlg 1312, 16, 16 · max 1584, 16, 24.
- **Boşluk:** 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 160 (`spacing-01` ile `spacing-13`).
- **Yazı ölçeği (px):** 12, 14, 16, 18, 20, 24, 28, 32, 36, 42, 48, 54, 60, 68, 76, 84, 92.
- **İki yazı takımı:** *Productive* (gövde 14/20, sabit başlık) uygulama ekranları için; *expressive* (gövde 16/24, akışkan başlık) tanıtım ve okuma sayfaları için. Bir ekranda birini baskın tut.
- **Ağırlık:** Küçük başlık yarı kalın (600), 20px ve üstü normal (400), 42px ve üstü ince (300).
- **Denetim yüksekliği:** 24, 32, 40, 48, 64, 80.
- **Süre:** 70, 110, 150, 240, 400, 700ms. İş ekranında productive, vurgu anında expressive eğri.
- **Renk:** Zemin beyaz, katman `#f4f4f4`, metin `#161616`, etkileşim `#0f62fe`. Derinlik gölgeyle değil katman rengiyle verilir.
- **Kaçın:** Yuvarlak kartlar, gölge yığmak, tabloda gereksiz dikey çizgi.

Kaynak: ölçüler paket (`@carbon/layout` 11.65.0, `@carbon/type` 11.73.0, `@carbon/grid` 11.68.0, `@carbon/motion` 11.59.0, `@carbon/themes`); 2x ilkesi ve takım ayrımı belge. https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview

## Atlassian

**Karakter:** Çok sayfalı üründe tutarlılık. Nötr zemin, tek vurgu mavisi, açık durum etiketleri.

- **Boşluk:** Taban 8 (`space.100`). 0, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80.
  - 0–8: simge ile metin arası, küçük bileşen içi.
  - 12–24: kart içi, form alanları, bileşenler arası.
  - 32–80: sayfa bölümleri ve yerleşim.
- **Izgara (belge):** 320–479 2 sütun · 480–1023 6 sütun · ≥1024 12 sütun. Oluk küçük ekranda 12, masaüstünde 16. Kenar 16, masaüstünde 32.
- **Kod kırılımları (paket):** 480, 768, 1024, 1440, 1768. Paketteki oluklar (16, 24, 32) belgedekinden farklıdır; `@atlaskit/primitives` kullanılıyorsa paketi, elle CSS yazılıyorsa belgeyi izle.
- **Yazı (px):** Başlık 32/36, 28/32, 24/28, 20/24, 16/20, 14/20, 12/16 · Gövde 16/24, **14/20**, 12/16 · Sayı göstergesi 28/32, 24/28, 16/20.
- **Köşe:** 2, 4, 6, 8, 12, 16, tam. **Çizgi:** 1; seçili ve odak 2.
- **Süre:** 50, 100, 150, 200, 250, 400, 600ms.
- **Kaçın:** Token yerine ham değer, aynı işlevin sayfadan sayfaya yer değiştirmesi.

Kaynak: ölçekler paket (`@atlaskit/tokens` 20.17.0, `@atlaskit/primitives` 23.2.3); taban birimi ve ızgara belge. https://atlassian.design/foundations/spacing · /foundations/grid

## Ant Design

**Karakter:** Form, tablo ve süzgeç ağırlıklı arka yüz. Sıkı, düzenli, tahmin edilebilir.

- **Izgara:** 24 sütun. Oluk sabit, sütun esner. Oluk için `16 + 8n`; ekrana göre 8, 16, 24, 32.
- **Örnek çerçeve:** 1440 tasarımda 1168 içerik. Zorunlu değil, başlangıç noktası.
- **Dikey boşluk:** küçük 8, orta 16, büyük 24 (`8 + 8n`).
- **Token boşlukları:** 4, 8, 12, 16, 20, 24, 32, 48.
- **Kırılım:** xs 480 · sm 576 · md 768 · lg 992 · xl 1200 · xxl 1600 · xxxl 1920.
- **Yazı (px):** 12/20, **14/22**, 16/24, 20/28, 24/32, 30/38, 38/46. Satır yüksekliği `punto + 8`.
- **Köşe:** 2, 4, 6 (varsayılan), 8. **Denetim yüksekliği:** 24, 32, 40.
- **Karşıtlık uyarısı:** Beyaz üstünde `#1677ff` 4,1:1, `#ff4d4f` 3,3:1, üçüncül metin (%45 siyah) 3,4:1 verir; küçük metinde 4,5:1 sınırının altındadır. `tokens.css` metin için daha koyu tonlar kullanır.
- **Dokunma:** 32px denetim fare içindir. Telefonda 44px'e çıkar.
- **Kaçın:** 24 sütunu telefonda korumak, aynı satırda üçten çok birincil eylem.

Kaynak: tokenlar paket (`antd` 6.7.5); ızgara ve dikey boşluk belge; karşıtlıklar hesaplandı. https://ant.design/docs/spec/layout/
