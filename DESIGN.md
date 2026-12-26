# Tasarım kararları: Savaş Sanatı

Bu site bir içerik ve öğrenme sitesidir. Ana dil **Apple HIG**: yerleşim, hiyerarşi, yazı ve dokunma kuralları oradan gelir (`.claude/skills/tasarim-dilleri/sistemler.md`). Görsel kimlik siteye özeldir ve korunur: koyu zemin, parşömen rengi metin, altın başlık, kırmızı vurgu.

Değerlerin tek kaynağı `assets/css/style.css` içindeki `:root` bloğudur. Yeni bileşende ham renk yazma, bu değişkenleri kullan.

## Renk

| Değişken | Değer | Kullanım |
|---|---|---|
| `--bg` | `#16130e` | Sayfa zemini, kart içindeki seçenekler |
| `--bg-soft` | `#1f1a13` | Kart ve alıntı zemini |
| `--parchment` | `#e8dcc3` | Ana metin |
| `--parchment-dim` | `#b8ab8d` | İkincil metin |
| `--gold` | `#c9a84c` | Başlık, etkin kart, ikincil düğme |
| `--accent` | `#c0392b` | Birincil düğme, alıntı çizgisi. Koyu zeminde metin rengi olarak kullanılmaz (3,2:1) |
| `--accent-soft` | `#e74c3c` | Küçük vurgu metni |
| `--line` | `#3a3226` | Kenarlık ve ayırıcı |
| `--ok`, `--warn` | `#5a9e6f`, `#c98a3d` | Cevap durumu. Yanında mutlaka metin bulunur |

## Yazı

- Başlık, alıntı ve bölüm numarası: `--font-serif`. Gövde ve denetimler: `--font-sans`.
- Gövde 1rem, satır yüksekliği 1,65. Yeni metin 0,75rem altına inmez.
- Ana başlık `clamp(2rem, 5vw, 3.2rem)`, bölüm başlığı 1,45–1,5rem, kart başlığı 1,1–1,15rem.

## Boşluk ve biçim

- Yeni kodda basamaklar: 0,25 · 0,5 · 0,75 · 1 · 1,5 · 2 · 3 · 4rem.
- İçerik genişliği en fazla 980px (`.wrap`), alıntı 640–660px.
- Kart köşesi `--radius` (10px). Düğme ve etiket tam yuvarlak.
- Derinlik gölgeyle değil zemin farkı ve 1px çizgiyle verilir.
- Dar ekran sınırı 600px.

## Etkileşim

- Dokunma alanı en az 44×44px.
- Bir bölümde tek `.btn.primary`; diğer eylemler `.btn.ghost`.
- Geçiş 0,15–0,3 sn. Süs hareketi yalnız modül girişinde.

## Bilinen eksikler

26 Aralık 2026 denetiminde bulundu, henüz düzeltilmedi. İlgili dosyaya dokunulduğunda gider:

- Kilitli bölüm kartları `opacity: 0.55` yüzünden 3,0–3,3:1 karşıtlıkta kalıyor (gereken 4,5:1).
- Üst çubuktaki bağlantının tıklanan yüksekliği 26px.
- `prefers-reduced-motion` ve özel `:focus-visible` stili yok.
- Mevcut boşlukların bir kısmı (ör. 0,9, 1,1, 1,4rem) yukarıdaki basamakların dışında.
