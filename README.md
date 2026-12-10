# Ekoİz — Oyunlaştırılmış Sürdürülebilir Yaşam Platformu

**Ekoİz**, üniversite öğrencileri ve genç yetişkinlerin günlük çevre dostu alışkanlıklarını (sürdürülebilir ulaşım, atık azaltma, geri dönüşüm, enerji/su tasarrufu ve bitkisel beslenme) **deneyim puanı (XP)**, **seviye**, **rozet** ve **tahmini CO₂ tasarrufu** ögeleriyle oyunlaştırarak kalıcı hale getiren bir web uygulamasıdır.

> **Durum:** Hafta 10 başlangıç iskeleti (Next.js App Router, TypeScript, sınıf tabanlı koyu/açık tema ve proje dokümantasyonu). Veritabanı, kimlik doğrulama ve sunucu tarafı oyunlaştırma mantığı sonraki haftalarda eklenecektir.

---

## Teknoloji Yığını

### Mevcut İskelet
- **Çatı:** Next.js (App Router)
- **Dil:** TypeScript
- **Stil:** Tailwind CSS (`@custom-variant dark` ile sınıf tabanlı `dark` tema desteği)
- **Kod Kalitesi:** ESLint (`eslint-config-next`)

### Sonraki Aşamalarda Eklenecekler
- **Veritabanı & ORM:** PostgreSQL + Prisma ORM *(Hafta 11)*
- **Kimlik Doğrulama:** Auth.js / NextAuth (oyuncu ve yönetici rolleri) *(Hafta 12–13)*
- **Dağıtım:** Vercel + yönetilen PostgreSQL (Neon / Supabase) *(Hafta 14)*

---

## Kurulum

> **Not:** Bu aşamada yalnızca başlangıç arayüzü kuruludur; veritabanı migration ve seed adımları Hafta 11'de eklenecektir.

1. Depoyu klonlayın ve proje dizinine geçin:
   ```bash
   git clone <depo-adresi>
   cd ekoiz
   ```
2. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```
3. Örnek ortam değişkenlerini kopyalayıp kendi yerel değerlerinizi girin:
   ```bash
   cp .env.example .env.local
   ```
4. Geliştirme sunucusunu başlatın:
   ```bash
   npm run dev
   ```
5. Tarayıcıda `http://localhost:3000` adresini açın.

*(Hafta 11'den sonra eklenecek: `npx prisma migrate dev` ve `npx prisma db seed` adımları.)*

---

## ER Diyagramı

*(Hafta 11'de Prisma şeması oluşturulduktan sonra Mermaid `erDiagram` diyagramı buraya eklenecektir.)*

```mermaid
erDiagram
    %% Hafta 11: Kullanici, Eylem, PuanKaydi, Rozet, KullaniciRozet, Gorev tablolari eklenecek
```

---

## Oyunlaştırma Kuralları

Detaylı Hafta 10 tasarım önerisi için [docs/hafta-10-oneri.md](./docs/hafta-10-oneri.md) dosyasına bakabilirsiniz. Puan, seviye ve rozet kontrollerinin tamamı sunucu tarafında uygulanacaktır.

*(Sonraki haftalarda kesinleşen eylem → XP, seviye eşikleri ve rozet → koşul tabloları bu bölümde tam referans olarak yer alacaktır.)*

---

## Ekran Görüntüleri

*(Hafta 14–15'te mobil ve masaüstü için açık ve koyu tema ekran görüntüleri buraya eklenecektir.)*

- [ ] Masaüstü — Açık Tema
- [ ] Masaüstü — Koyu Tema
- [ ] Mobil — Açık & Koyu Tema

---

## Demo Hesapları

*(Hafta 13–14'te seed verisiyle birlikte test amaçlı Oyuncu ve Yönetici demo giriş bilgileri buraya eklenecektir.)*

| Rol | E-posta | Şifre |
| --- | --- | --- |
| Oyuncu | *(Eklenecek)* | *(Eklenecek)* |
| Yönetici | *(Eklenecek)* | *(Eklenecek)* |

---

## Kullanılan Araçlar ve Kaynaklar

- Proje iskeleti `create-next-app` (Next.js App Router, TypeScript, Tailwind CSS, ESLint) ile oluşturuldu.
- *(Geliştirme sürecinde yararlanılan ek kütüphaneler ve yapay zekâ destekli araçlar ilerledikçe burada şeffaf biçimde belgelenecektir.)*
