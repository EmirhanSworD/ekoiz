import { ThemeToggle } from "@/components/ThemeToggle";

const HERO_METRICS = [
  { value: "8", label: "Başlangıç Eylemi", detail: "Günlük çevre dostu alışkanlık" },
  { value: "5", label: "Seviye", detail: "Tohum'dan Eko Elçi'ye" },
  { value: "6", label: "Rozet", detail: "Otomatik sunucu doğrulamalı" },
  { value: "2", label: "Liderlik Aralığı", detail: "Haftalık ve Tüm Zamanlar" },
] as const;

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Eylemini Kaydet",
    description:
      "Matara kullanma, toplu taşıma, yürüyüş/bisiklet veya bitkisel öğün gibi günlük çevre dostu eylemlerini tek dokunuşla bildir.",
  },
  {
    step: "02",
    title: "Sunucuda XP & CO₂ Hesaplansın",
    description:
      "Günlük limitler, kazanılan XP puanı ve tahmini CO₂ tasarrufu güvenlik gereği tamamen sunucu kurallarıyla hesaplanıp kaydedilir.",
  },
  {
    step: "03",
    title: "Rozet Aç & Liderlikte Yüksel",
    description:
      "Serini koru, süreli görevleri tamamla, otomatik açılan rozetleri topla ve haftalık sıralamada yerini al.",
  },
] as const;

const GAMIFICATION_FEATURES = [
  {
    name: "Puan (XP)",
    kind: "Zorunlu",
    description: "Her onaylı eylem tanımlı kurallara göre XP kazandırır ve geçmişte saklanır.",
  },
  {
    name: "5 Seviye Sistemi",
    kind: "Zorunlu",
    description: "Toplam puana göre seviye atlanır; bir sonraki seviyeye kalan puan izlenir.",
  },
  {
    name: "Rozet & Başarım",
    kind: "Zorunlu",
    description: "6 farklı rozet koşulu her kayıtta sunucu tarafından otomatik denetlenir.",
  },
  {
    name: "Liderlik Tablosu",
    kind: "Zorunlu",
    description: "Haftalık ve Tüm Zamanlar aralıklarında şeffaf puan sıralaması sunar.",
  },
  {
    name: "Günlük Seri (Streak)",
    kind: "Seçmeli",
    description: "Art arda aktif olunan günleri sayar; gün atlandığında seri sıfırlanır.",
  },
  {
    name: "Süreli Görevler",
    kind: "Seçmeli",
    description: "Yönetici tarafından tanımlanan tarihli hedeflerle ek XP ödülleri kazandırır.",
  },
  {
    name: "İlerleme Çubuğu",
    kind: "Seçmeli",
    description: "Seviye ve aktif görevlerdeki tamamlanma oranını görsel olarak yansıtır.",
  },
  {
    name: "Anlık Geri Bildirim",
    kind: "Seçmeli",
    description: "Eylem kaydı, seviye atlama ve rozet açılışında anında görsel bildirim verir.",
  },
] as const;

const SAMPLE_ACTIONS = [
  {
    category: "Ulaşım",
    action: "Yürüyerek veya bisikletle ulaşım",
    xp: "40 XP",
    co2: "1.50 kg CO₂",
    limit: "Günde 1 kez",
  },
  {
    category: "Beslenme",
    action: "Bitkisel / etsiz öğün tercih etmek",
    xp: "30 XP",
    co2: "1.80 kg CO₂",
    limit: "Günde 2 kez",
  },
  {
    category: "Ulaşım",
    action: "Toplu taşıma tercih etmek",
    xp: "25 XP",
    co2: "1.00 kg CO₂",
    limit: "Günde 2 kez",
  },
  {
    category: "Geri Dönüşüm",
    action: "Geri dönüşüm ayrıştırması yapmak",
    xp: "20 XP",
    co2: "0.50 kg CO₂",
    limit: "Günde 2 kez",
  },
  {
    category: "Su Tasarrufu",
    action: "Kısa duş (<5 dk) ile su tasarrufu",
    xp: "20 XP",
    co2: "0.35 kg CO₂",
    limit: "Günde 1 kez",
  },
  {
    category: "Atık Azaltma",
    action: "Matara / termos kullanmak",
    xp: "15 XP",
    co2: "0.20 kg CO₂",
    limit: "Günde 2 kez",
  },
] as const;

const LEVELS = [
  { level: 1, title: "Tohum", range: "0 – 149 XP", badge: "Başlangıç" },
  { level: 2, title: "Filiz", range: "150 – 399 XP", badge: "Alışkanlık" },
  { level: 3, title: "Fidan", range: "400 – 799 XP", badge: "İstikrar" },
  { level: 4, title: "Orman Koruyucusu", range: "800 – 1.499 XP", badge: "Liderlik" },
  { level: 5, title: "Eko Elçi", range: "1.500+ XP", badge: "Ustalık" },
] as const;

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/85">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <a
            href="#"
            className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900 dark:text-white"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm dark:bg-emerald-500 dark:text-slate-950">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
              </svg>
            </span>
            <span>Ekoİz</span>
          </a>

          <nav
            aria-label="Ana gezinme"
            className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex dark:text-slate-300"
          >
            <a
              href="#nasil-calisir"
              className="transition hover:text-emerald-700 dark:hover:text-emerald-400"
            >
              Nasıl Çalışır?
            </a>
            <a
              href="#oyunlastirma"
              className="transition hover:text-emerald-700 dark:hover:text-emerald-400"
            >
              Oyunlaştırma
            </a>
            <a
              href="#eylemler"
              className="transition hover:text-emerald-700 dark:hover:text-emerald-400"
            >
              Eylemler
            </a>
            <a
              href="#seviyeler"
              className="transition hover:text-emerald-700 dark:hover:text-emerald-400"
            >
              Seviyeler
            </a>
          </nav>

          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-emerald-50/70 via-slate-50 to-slate-50 py-16 sm:py-24 dark:border-slate-800/80 dark:from-emerald-950/30 dark:via-slate-950 dark:to-slate-950">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-800 dark:border-emerald-800/80 dark:bg-emerald-950/70 dark:text-emerald-300">
                Hafta 10 Başlangıç İskeleti • Sürdürülebilir Yaşam Platformu
              </span>

              <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
                Günlük çevre dostu adımlarını{" "}
                <span className="text-emerald-600 dark:text-emerald-400">
                  ölçülebilir etkiye
                </span>{" "}
                dönüştür.
              </h1>

              <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                Ekoİz; üniversite öğrencileri ve genç yetişkinler için matara kullanımından
                sürdürülebilir ulaşıma kadar günlük alışkanlıkları{" "}
                <strong className="font-semibold text-slate-900 dark:text-slate-100">
                  XP, seviye, rozet ve tahmini CO₂ tasarrufu
                </strong>{" "}
                ile oyunlaştıran web platformudur.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href="#oyunlastirma"
                  className="inline-flex w-full items-center justify-center rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 sm:w-auto dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                >
                  Oyunlaştırma Sistemini İncele
                </a>
                <a
                  href="#eylemler"
                  className="inline-flex w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50/50 sm:w-auto dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-700 dark:hover:bg-slate-800"
                >
                  Örnek Eylem Puanları
                </a>
                <span className="inline-flex w-full items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-100/80 px-4 py-3 text-xs font-medium text-slate-600 sm:w-auto dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-400">
                  Kayıt &amp; Oyuncu Paneli Yakında
                </span>
              </div>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {HERO_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/80"
                >
                  <p className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                    {metric.label}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {metric.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="nasil-calisir" className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                Nasıl Çalışır?
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-400">
                İstemci yalnızca yapılan eylemi bildirir; puan, günlük limit, seviye ve rozet
                hesaplamalarının tamamı sunucu tarafında doğrulanır.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {WORKFLOW_STEPS.map((item) => (
                <article
                  key={item.step}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-emerald-300 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-emerald-800"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 font-mono text-sm font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="oyunlastirma"
          className="border-y border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-slate-900/40"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                Oyunlaştırma Ögeleri
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-400">
                4 zorunlu ve 4 seçmeli mekanik ile sürdürülebilir alışkanlıkları düzenli takibe
                dönüştüren dengeli bir ilerleme döngüsü.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {GAMIFICATION_FEATURES.map((feature) => {
                const isRequired = feature.kind === "Zorunlu";
                return (
                  <article
                    key={feature.name}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-950/70"
                  >
                    <div>
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          isRequired
                            ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                            : "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300"
                        }`}
                      >
                        {feature.kind}
                      </span>
                      <h3 className="mt-3 text-base font-semibold text-slate-900 dark:text-white">
                        {feature.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {feature.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="eylemler" className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                Örnek Çevre Dostu Eylemler
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-400">
                Başlangıç kataloğundaki eylemler kategoriye göre dengeli XP ve tahmini CO₂ tasarrufu
                sağlar.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SAMPLE_ACTIONS.map((item) => (
                <article
                  key={item.action}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {item.category}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {item.limit}
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-slate-900 dark:text-white">
                    {item.action}
                  </h3>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-sm dark:border-slate-800">
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      +{item.xp}
                    </span>
                    <span className="font-mono text-xs text-slate-600 dark:text-slate-300">
                      {item.co2}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="seviyeler"
          className="border-t border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-slate-900/40"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                5 Seviye Yolculuğu
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-400">
                Toplanan XP arttıkça profildeki seviye ilerleme çubuğu dolar ve yeni unvanlar açılır.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {LEVELS.map((lvl) => (
                <div
                  key={lvl.level}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-950/70"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      Seviye {lvl.level}
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      {lvl.badge}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                    {lvl.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-slate-600 dark:text-slate-300">
                    {lvl.range}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-slate-100/70 py-8 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-slate-600 sm:flex-row sm:items-center sm:px-6 dark:text-slate-400">
          <p>
            <strong className="font-semibold text-slate-900 dark:text-slate-200">Ekoİz</strong> —
            Web Programlama Final Projesi (Hafta 10 Başlangıç İskeleti)
          </p>
          <p>Next.js App Router • TypeScript • Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}
