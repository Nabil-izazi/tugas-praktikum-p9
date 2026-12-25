import { Code2, Database, Layers, Paintbrush, Route, Sparkles } from 'lucide-react'

const TECH_STACK = [
  { icon: Layers, name: 'Vite', role: 'Build Tool' },
  { icon: Code2, name: 'React', role: 'Antarmuka UI' },
  { icon: Route, name: 'React Router', role: 'Navigasi SPA' },
  { icon: Paintbrush, name: 'Tailwind CSS', role: 'Design Tokens' },
  { icon: Sparkles, name: 'Lucide Icons', role: 'Ikon Vektor' },
  { icon: Database, name: 'CheapShark API', role: 'Data Harga Game' },
]

const PROFILE = [
  { label: 'NAMA', value: 'Muhammad Nabil Izazi' },
  { label: 'NIM', value: '2500016067', mono: true },
  { label: 'KELAS', value: 'B' },
  { label: 'MATA KULIAH', value: 'Praktikum Teknologi Web — Pertemuan 9' },
]

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="grid items-start gap-8 lg:grid-cols-12">
        {/* Editorial Description */}
        <section className="lg:col-span-7">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-primary">
            01 // TENTANG PLAYVAULT
          </p>
          <h1 className="mt-1 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Tentang PlayVault
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted">
            PlayVault adalah etalase perbandingan harga game PC yang menghimpun diskon terbaru dari
            berbagai toko digital resmi. Setiap judul ditampilkan bersama potongan harga, skor
            Metacritic, ulasan Steam, dan perbandingan harga lintas toko agar pencarian penawaran
            terbaik lebih cepat dan akurat.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            Data penawaran diambil secara langsung dari{' '}
            <span className="font-medium text-ink">CheapShark API</span> dan dilengkapi dengan 12
            data cadangan lokal sehingga katalog tetap dapat diakses saat koneksi jaringan terbatas.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            Secara arsitektur, proyek ini menerapkan konsep React Router secara menyeluruh: tata
            letak bersama (<code className="font-mono text-primary">MainLayout</code> &amp;{' '}
            <code className="font-mono text-primary">Outlet</code>), rute dinamis (
            <code className="font-mono text-primary">/games/:id</code>), sinkronisasi filter dan
            pengurutan melalui query parameter URL, navigasi programatik, serta halaman 404 khusus.
          </p>
        </section>

        {/* Tactile Paper Author Profile Card */}
        <section className="lg:col-span-5">
          <div className="rounded bg-paper p-6 text-paper-ink shadow-xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-primary">
              02 // PROFIL PEMBUAT
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-paper-ink">
              Muhammad Nabil Izazi
            </h2>
            <p className="text-sm font-medium text-paper-muted">Pengembang PlayVault</p>

            <dl className="mt-5 space-y-3 border-t border-paper-line pt-5 text-sm">
              {PROFILE.map(({ label, value, mono }) => (
                <div
                  key={label}
                  className="flex items-baseline justify-between gap-4 border-b border-paper-line pb-3 last:border-0 last:pb-0"
                >
                  <dt className="font-mono text-xs font-bold tracking-wider text-paper-muted">
                    {label}
                  </dt>
                  <dd
                    className={`text-right font-semibold text-paper-ink ${
                      mono ? 'font-mono tabular-nums' : ''
                    }`}
                  >
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </div>

      {/* Compact Horizontal Tech Stack Spec Strip */}
      <section className="mt-10 border-t border-line pt-8">
        <h2 className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-muted">
          TEKNOLOGI YANG DIGUNAKAN //
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2.5">
          {TECH_STACK.map(({ icon: Icon, name, role }) => (
            <li
              key={name}
              className="inline-flex items-center gap-2 rounded-[2px] border border-line bg-surface px-3.5 py-2 text-sm"
            >
              <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
              <span className="font-heading font-semibold text-ink">{name}</span>
              <span className="text-xs text-muted">· {role}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
