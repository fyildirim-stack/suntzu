---
name: tasarim-dilleri
description: Web sayfası, arayüz, uygulama ekranı, yönetim paneli, gösterge tablosu veya bileşen tasarlanırken, kodlanırken ya da yeniden düzenlenirken kullan. Altı resmî tasarım sisteminden (Apple HIG, Material Design 3, Fluent 2, IBM Carbon, Atlassian, Ant Design) projeye uygun olanı seçer; boşluk, ızgara, yazı, renk, köşe ve ekran uyumu kurallarını uygular, sonucu tarayıcıda denetler. "Tasarım", "arayüz", "UI", "CSS", "sayfa yap", "güzelleştir", "responsive", "dashboard" isteklerinde ve bu sistemlerden birinin adı geçtiğinde devreye girer. Word, PDF ve basılı belgeler için kullanılmaz.
---

# Tasarım dilleri

Amaç: her sayfada boşluk, yazı ve bileşen ölçülerini yeniden icat etmek yerine tek bir resmî sisteme bağlı kalmak.

## Sıra

1. Projede `DESIGN.md` varsa oku. Oradaki kararlar bu becerinin önüne geçer.
2. Yoksa aşağıdaki tablodan **bir ana dil** seç. Seçimi ve gerekçesini kullanıcıya bir cümleyle söyle.
3. `sistemler.md` içinden yalnız seçilen dilin bölümünü oku.
4. `tokens.css` içinden o dilin bloğunu projeye al. Bileşenlerde sabit piksel ve renk yerine bu değişkenleri kullan.
5. Kararları projenin `DESIGN.md` dosyasına yaz ki sonraki sayfalar aynı kalsın.
6. Sayfayı tarayıcıda aç ve denetle (son bölüm). Sorunları raporlamakla yetinme, düzelt.

## Hangi dil

| Proje | Ana dil | Ne zaman diğeri |
|---|---|---|
| Kişisel site, tanıtım, içerik, okuma | Apple HIG | Android ağırlıklıysa Material 3 |
| Telefon, tablet ve bilgisayarda çalışan uygulama | Material 3 | Yalnız Apple cihazlarıysa Apple HIG |
| Yoğun veri, kurumsal uygulama, analiz ekranı | Carbon | Form ve tablo ağırlıklı yönetim paneliyse Ant Design |
| Yönetim paneli, SaaS arka yüzü | Ant Design | Grafik ve rapor ağırlıklıysa Carbon |
| Ofis yazılımı, Microsoft 365 eklentisi | Fluent 2 | |
| Ekip çalışması, çok sayfalı karmaşık ürün | Atlassian | Microsoft ortamındaysa Fluent 2 |

Kullanıcı bir dil adı verdiyse onu kullan. Projede zaten bir bileşen kütüphanesi varsa (ör. `antd`, `@mui/material`, `@fluentui/react-components`) onun dilini seç.

**Dilleri karıştırma.** Bir üründe tek boşluk ölçeği, tek yazı ölçeği, tek köşe ailesi bulunur. Başka bir dilden yalnız ana dilin cevaplamadığı bir yerleşim fikri alınabilir; ölçüler yine ana dilden gelir.

## Her dilde geçerli kurallar

- **Boşluk:** Yalnız ölçekteki değerler. İlişkili öğeler arasındaki boşluk, gruplar arasındakinden belirgin biçimde küçük olur.
- **Hiyerarşi:** En önemli bilgi üstte ve satır başında. Bir görünümde tek birincil düğme.
- **Hizalama:** Aynı düzeydeki öğeler ortak bir çizgiye oturur. Uzun metin sola yaslanır ve satır yaklaşık 45 ile 75 karakter arasında kalır.
- **Yazı:** En fazla iki yazı ailesi. Ölçek dışı punto yok. Boyutlar `rem` ile verilir.
- **Renk:** Bileşen, ham renk yerine anlam taşıyan değişken kullanır (`--c-text`, `--c-primary`). Durum yalnız renkle anlatılmaz; metin veya simge eklenir.
- **Karşıtlık:** Metinde en az 4,5:1, büyük metinde (24px veya kalın 18,66px üstü) ve denetim sınırlarında en az 3:1.
- **Dokunma alanı:** Dokunmatik ekranda 44×44px (Material ve Android: 48×48). Görünen öğe küçük kalabilir, tıklanan alan küçülemez.
- **Klavye:** Her etkileşimli öğede görünür `:focus-visible` halkası.
- **Hareket:** Süre ve eğri tokenlardan gelir. `prefers-reduced-motion` desteklenir.
- **Ekran uyumu:** 320px genişlikte yatay kaydırma olmaz. Kırılım noktaları seçilen dilden gelir.
- **Durumlar:** Boş, yükleniyor, hata, devre dışı durumları da tasarlanır.
- **Türkçe:** Yazı tipi ğ, ı, İ, ş harflerini içermeli. `text-transform: uppercase` kullanılacaksa sayfada `lang="tr"` bulunmalı.

Resmî sistem ölçüyü verir, kimliği vermez. Marka rengi, yazı tipi ve görsel karakter projeden gelir; sayfa Google veya IBM ürünü taklidine dönmemeli, logolar kopyalanmamalı.

## Denetim

Yerel sunucuyu aç, sonra:

```bash
node .claude/skills/tasarim-dilleri/scripts/denetle.cjs http://localhost:8000/ --cikti /tmp/denetim
```

Birden çok adres verilebilir. Betik 320, 768 ve 1440px genişlikte yatay taşma, metin karşıtlığı, dokunma alanı ve çok küçük yazı arar, ekran görüntüsü alır. `HATA` varsa çıkış kodu 1 olur. `UYARI` satırlarını tek tek değerlendir.

Betik estetiği ölçmez: ekran görüntülerini aç, hizalama, boşluk ritmi ve hiyerarşiye gözünle bak. Fotoğraf veya renk geçişi üstündeki metnin karşıtlığını da elle denetle.
