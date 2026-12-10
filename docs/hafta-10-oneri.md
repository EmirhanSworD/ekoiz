# Ekoİz — Hafta 10 Proje Önerisi

- **Proje Adı:** Ekoİz — Oyunlaştırılmış Sürdürülebilir Yaşam Platformu
- **Ders:** Web Programlama — Final Projesi (Hafta 10: Konu ve Oyunlaştırma Tasarımı)
- **Hazırlayan(lar):** `Emirhan KILIÇ`

---

## 1. Proje Amacı

Ekoİz, bireylerin günlük yaşamlarında gerçekleştirdikleri küçük ama etkili çevre dostu davranışları ölçülebilir **deneyim puanına (XP)**, **tahmini CO₂ tasarrufuna** ve **oyunlaştırılmış hedeflere** dönüştürerek sürdürülebilir yaşam alışkanlıklarını kalıcı hale getirmeyi amaçlar.

Güvenlik ve adil rekabet gereği puan, seviye, günlük seri ve rozet hesaplamalarının **tamamı sunucu tarafında** gerçekleştirilecektir. İstemci yalnızca kullanıcının hangi eylemi gerçekleştirdiği bilgisini iletir; günlük limit kontrolleri, XP/CO₂ hesabı, seviye güncellemesi ve rozet açma kuralları sunucu tarafından doğrulanıp veritabanına işlenir.

---

## 2. Hedef Kullanıcı ve Oyunlaştırılan Etkinlik

- **Hedef Kullanıcı:** Üniversite öğrencileri ve genç yetişkinler (18–30 yaş). Çevre duyarlılığına sahip olmasına rağmen yoğun kampüs ve şehir temposunda alışkanlıklarını düzenli sürdürmekte zorlanan, somut ilerleme ve arkadaş çevresiyle tatlı rekabet arayan kullanıcılar.
- **Oyunlaştırılan Etkinlik:** Günlük çevre dostu eylemler (sürdürülebilir ulaşım, tek kullanımlık atık azaltımı, geri dönüşüm, bitkisel beslenme, enerji ve su tasarrufu).

---

## 3. Oyunlaştırma Ögeleri (4 Zorunlu + 4 Seçmeli)

| Öge | Tür | Uygulama Tasarımı |
| --- | --- | --- |
| **Puan (XP)** | Zorunlu | Sunucuda tanımlı eylem kurallarına göre XP kazandırır; tüm puan geçmişi ve CO₂ katkısı veritabanında tutulur. |
| **Seviye** | Zorunlu | Toplam XP'ye göre 5 seviye bulunur; kullanıcı profilinde mevcut seviye ve bir sonraki seviyeye kalan puan gösterilir. |
| **Rozet / Başarım** | Zorunlu | 6 tanımlı rozet; her eylem kaydının ardından kazanma koşulları sunucu tarafından otomatik kontrol edilir. |
| **Liderlik Tablosu** | Zorunlu | Kullanıcıları XP'ye göre sıralayan **Haftalık** ve **Tüm Zamanlar** olmak üzere iki zaman aralıklı sıralama sunar. |
| **Günlük Seri (Streak)** | Seçmeli | Art arda en az 1 eylem kaydedilen gün sayısını takip eder; bir gün boş geçildiğinde seri sıfırlanır. |
| **Görevler / Meydan Okumalar** | Seçmeli | Yönetici tarafından tanımlanan, belirli başlangıç–bitiş tarihine ve bonus XP ödülüne sahip süreli görevler. |
| **İlerleme Çubuğu** | Seçmeli | Mevcut seviyeden bir sonraki seviyeye geçişi ve aktif görev hedeflerini görsel çubuklarla gösterir. |
| **Bildirim / Geri Bildirim** | Seçmeli | Eylem kaydı, rozet açılışı, görev tamamlanması ve seviye atlama anlarında anlık görsel geri bildirim (toast/kart) sunar. |

---

## 4. Başlangıç Eylem – Puan – CO₂ Tablosu

| Kategori | Eylem | Puan (XP) | Tahmini CO₂ Tasarrufu | Günlük Limit |
| --- | --- | :---: | :---: | :---: |
| Atık Azaltma | Matara / termos kullanmak | 15 XP | 0.20 kg | 2 |
| Atık Azaltma | Bez çanta ile alışveriş yapmak | 15 XP | 0.15 kg | 2 |
| Ulaşım | Yürüyerek veya bisikletle ulaşım | 40 XP | 1.50 kg | 1 |
| Ulaşım | Toplu taşıma tercih etmek | 25 XP | 1.00 kg | 2 |
| Beslenme | Bitkisel / etsiz öğün tercih etmek | 30 XP | 1.80 kg | 2 |
| Geri Dönüşüm | Geri dönüşüm ayrıştırması yapmak | 20 XP | 0.50 kg | 2 |
| Enerji | Gereksiz ışık ve prizdeki cihazları kapatmak | 15 XP | 0.40 kg | 1 |
| Su Tasarrufu | Kısa duş (<5 dk) ile su tasarrufu | 20 XP | 0.35 kg | 1 |

---

## 5. Seviye Eşikleri (5 Seviye)

| Seviye | Unvan | XP Aralığı |
| :---: | --- | --- |
| 1 | **Tohum** | 0 – 149 XP |
| 2 | **Filiz** | 150 – 399 XP |
| 3 | **Fidan** | 400 – 799 XP |
| 4 | **Orman Koruyucusu** | 800 – 1.499 XP |
| 5 | **Eko Elçi** | 1.500+ XP |

---

## 6. Rozet Koşulları (6 Rozet)

| Rozet | Otomatik Kontrol Edilen Sunucu Koşulu |
| --- | --- |
| **İlk Adım** | İlk çevre dostu eylemi kaydetmek (toplam eylem sayısı ≥ 1). |
| **Sıfır Atık Dostu** | Atık Azaltma veya Geri Dönüşüm kategorisinde toplam 10 eylem tamamlamak. |
| **Yeşil Yolcu** | Ulaşım kategorisinde toplam 7 eylem tamamlamak. |
| **7 Günlük Seri** | Art arda 7 gün boyunca her gün en az 1 eylem kaydetmek. |
| **Karbon Avcısı** | Kümülatif en az 25 kg tahmini CO₂ tasarrufuna ulaşmak. |
| **Görev Tamamlayıcı** | Yönetici tarafından tanımlanan süreli görevlerden en az 3 tanesini tamamlamak. |
