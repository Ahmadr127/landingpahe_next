import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-16 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-sm uppercase tracking-widest text-foreground/60">Portfolio · Teknik Informatika</p>
            <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight">
              Ahmad Rifai
            </h1>
            <p className="mt-4 text-foreground/80 leading-relaxed">
              Mahasiswa Teknik Informatika yang fokus pada pengembangan web modern. Tertarik pada frontend, UI/UX, dan performa aplikasi.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <Link href="#projects" className="rounded-full bg-foreground text-background px-5 py-2.5 text-sm font-medium hover:opacity-90">
                Lihat Proyek
              </Link>
              <a href="mailto:ahmad.rifai@example.com" className="rounded-full border border-black/[.08] dark:border-white/[.16] px-5 py-2.5 text-sm font-medium hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a]">
                Kontak
              </a>
            </div>
            <div className="mt-6 flex items-center gap-6 text-sm text-foreground/70">
              <span>Next.js</span>
              <span>TypeScript</span>
              <span>Tailwind</span>
            </div>
          </div>
          <div className="relative aspect-square md:aspect-[4/3]">
            <div className="absolute inset-0 rounded-2xl border border-black/[.08] dark:border-white/[.12] bg-gradient-to-br from-foreground/10 to-transparent" />
            <div className="relative z-10 h-full w-full flex items-center justify-center">
              <Image src="/next.svg" alt="Profile placeholder" width={160} height={160} className="dark:invert" />
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Proyek Pilihan</h2>
          <Link href="#" className="text-sm text-foreground/70 hover:text-foreground">Lihat semua</Link>
        </div>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Dashboard Akademik", desc: "Dashboard ringkas untuk memantau nilai dan kehadiran.", tag: "Next.js" },
            { title: "Landing Page UMKM", desc: "Situs promosi sederhana untuk brand lokal.", tag: "Tailwind" },
            { title: "Todo App", desc: "Aplikasi produktivitas dengan penyimpanan lokal.", tag: "TypeScript" },
          ].map((p) => (
            <article key={p.title} className="group rounded-xl border border-black/[.08] dark:border-white/[.12] p-5 hover:shadow-sm transition">
              <div className="h-36 rounded-lg bg-gradient-to-br from-foreground/10 to-transparent" />
              <h3 className="mt-4 font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-1 text-sm text-foreground/70">{p.desc}</p>
              <span className="mt-3 inline-block text-xs text-foreground/60 border border-black/[.08] dark:border-white/[.16] rounded-full px-2 py-1">{p.tag}</span>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Keahlian</h2>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-sm">
          {["HTML","CSS","JavaScript","TypeScript","React","Next.js","Tailwind","Git"].map((s) => (
            <div key={s} className="rounded-lg border border-black/[.08] dark:border-white/[.12] px-3 py-2 text-center">{s}</div>
          ))}
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Tentang</h2>
        <p className="mt-4 text-foreground/80 leading-relaxed max-w-3xl">
          Saya adalah Ahmad Rifai, mahasiswa Teknik Informatika yang antusias membangun antarmuka web yang rapi, responsif, dan berfokus pada pengalaman pengguna. Saya suka mengubah ide sederhana menjadi produk digital yang fungsional.
        </p>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="rounded-2xl border border-black/[.08] dark:border-white/[.12] p-6 sm:p-8">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Kontak</h2>
          <p className="mt-2 text-foreground/80">Terbuka untuk magang, freelance, atau kolaborasi.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a href="mailto:ahmdrifai80@gmail.com" className="rounded-md bg-foreground text-background px-4 py-2 text-sm font-medium w-full sm:w-auto text-center">Email</a>
            <a href="https://linkedin.com" target="_blank" className="rounded-md border border-black/[.08] dark:border-white/[.16] px-4 py-2 text-sm font-medium w-full sm:w-auto text-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a]">LinkedIn</a>
            <a href="https://github.com/Ahmadr127" target="_blank" className="rounded-md border border-black/[.08] dark:border-white/[.16] px-4 py-2 text-sm font-medium w-full sm:w-auto text-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a]">GitHub</a>
          </div>
        </div>
      </section>
    </main>
  );
}
