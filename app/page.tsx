import Reveal from "@/components/Reveal";

const services = [
  {
    title: "Signature Experience",
    desc: "Rangkaian layanan yang dirancang sebagai ritual, bukan sekadar transaksi."
  },
  {
    title: "Personal Styling",
    desc: "Kurasi detail sesuai karakter pelanggan agar setiap kunjungan terasa personal."
  },
  {
    title: "Atmosphere Craft",
    desc: "Ruang, aroma, dan ritme pelayanan yang dibuat konsisten dengan cerita brand."
  }
];

const packages = [
  {
    name: "Essential Glow",
    price: "Mulai 490K",
    points: ["Sesi 60 menit", "Signature treatment", "Welcome ritual"]
  },
  {
    name: "Weekend Indulgence",
    price: "Mulai 980K",
    points: ["Sesi 120 menit", "Personal host", "Priority booking"]
  },
  {
    name: "All Access",
    price: "Mulai 1.850K",
    points: ["Sesi 180 menit", "Private lounge", "After-care kit"]
  }
];

const testimonials = [
  {
    name: "Nadia | Cafe Owner",
    quote:
      "Setiap detail terasa dirancang untuk membuat pelanggan betah. Rasanya seperti masuk ke dunia berbeda."
  },
  {
    name: "Reno | Wedding Client",
    quote:
      "Timnya menangkap cerita kami dengan elegan. Semua tamu ikut merasakan atmosfirnya."
  },
  {
    name: "Klara | Gym Member",
    quote:
      "Tempatnya membuat saya konsisten latihan. Vibenya nyaman, energinya positif."
  }
];

const gallery = [
  "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80"
];

export default function Home() {
  return (
    <div className="bg-stone text-ink">
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-dusk/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 text-sm text-white">
          <span className="font-display text-lg tracking-wide">Aurelia Studio</span>
          <nav className="hidden items-center gap-6 md:flex">
            <a href="#story" className="transition hover:text-ember">Cerita</a>
            <a href="#services" className="transition hover:text-ember">Layanan</a>
            <a href="#gallery" className="transition hover:text-ember">Galeri</a>
            <a href="#packages" className="transition hover:text-ember">Paket</a>
            <a href="#contact" className="rounded-full bg-ember px-4 py-2 text-white shadow-glow transition hover:opacity-90">
              Booking
            </a>
          </nav>
        </div>
      </header>

      <main className="pt-20">
        <section className="relative min-h-[95vh] bg-hero bg-cover bg-center text-white">
          <div className="absolute inset-0 grid-mask opacity-70" />
          <div className="relative mx-auto flex min-h-[95vh] max-w-6xl flex-col justify-center px-6 py-20">
            <Reveal>
              <span className="chip text-white/90">Visual Branding Studio</span>
            </Reveal>
            <Reveal delay={1}>
              <h1 className="mt-8 max-w-2xl font-display text-5xl leading-tight md:text-6xl">
                Biarkan visual berbicara. Hadirkan pengalaman yang membuat pelanggan jatuh cinta pada kunjungan pertama.
              </h1>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 max-w-xl text-lg text-white/80">
                Template company profile dengan storytelling ringan, foto besar, dan ritme konten yang membawa pengunjung
                merasakan atmosfer bisnis Anda sebelum memesan.
              </p>
            </Reveal>
            <Reveal delay={3}>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="rounded-full bg-ember px-6 py-3 text-sm font-semibold uppercase tracking-widest text-white shadow-glow"
                >
                  Booking Sekarang
                </a>
                <a
                  href="#story"
                  className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold uppercase tracking-widest text-white/90"
                >
                  Lihat Cerita Brand
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="story" className="relative bg-stone py-24">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
              <div>
                <span className="chip">Cerita Brand</span>
                <h2 className="section-title mt-6">
                  Dari ruang kecil menjadi tempat yang membuat orang merasa pulang.
                </h2>
                <p className="mt-6 text-lg text-ink/70">
                  Di Aurelia Studio, setiap layanan dimulai dari suasana. Kami percaya pelanggan datang karena ingin
                  merasa nyaman, disambut, dan dihargai. Itulah yang membentuk pengalaman dan membuat mereka kembali.
                </p>
                <p className="mt-4 text-ink/60">
                  Template ini menonjolkan ritme visual: foto fullscreen, copy singkat, dan storytelling yang mengalir
                  untuk bisnis B2C seperti cafe, salon, klinik, gym, atau wedding vendor.
                </p>
              </div>
            </Reveal>
            <Reveal delay={1}>
              <div className="card grid gap-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-ink/50">Nilai Utama</p>
                  <h3 className="mt-2 text-2xl font-display">Atmosfer, Perhatian, Konsistensi</h3>
                </div>
                <div className="grid gap-4 text-sm text-ink/70">
                  <div className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-ember" />
                    <p>Setiap sudut ruangan didesain untuk membangun rasa hangat dan elegan.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-ember" />
                    <p>Pelayanan dipersonalisasi agar pelanggan merasa spesial.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-ember" />
                    <p>Brand voice konsisten di setiap touchpoint.</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="services" className="bg-dusk py-24 text-white">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div>
                  <span className="chip text-white/90">Layanan Unggulan</span>
                  <h2 className="section-title mt-6 text-white">Layanan yang membuat pelanggan ingin kembali.</h2>
                </div>
                <a
                  href="#contact"
                  className="rounded-full border border-white/40 px-5 py-2 text-xs uppercase tracking-[0.2em] text-white/80"
                >
                  Konsultasi Singkat
                </a>
              </div>
            </Reveal>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {services.map((service, index) => (
                <Reveal key={service.title} delay={(index + 1) as 1 | 2 | 3}>
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-soft">
                    <h3 className="text-xl font-display">{service.title}</h3>
                    <p className="mt-4 text-sm text-white/70">{service.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="gallery" className="bg-stone py-24">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div>
                  <span className="chip">Galeri Aesthetic</span>
                  <h2 className="section-title mt-6">Visual yang langsung menceritakan rasa.</h2>
                </div>
                <p className="max-w-sm text-sm text-ink/60">
                  Gunakan foto besar, tone hangat, dan komposisi yang konsisten untuk membangun persepsi premium.
                </p>
              </div>
            </Reveal>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {gallery.map((image, index) => (
                <Reveal key={image} delay={(index % 3) as 0 | 1 | 2}>
                  <div className="group overflow-hidden rounded-3xl">
                    <img
                      src={image}
                      alt="Gallery"
                      className="h-64 w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="packages" className="bg-white py-24">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <span className="chip">Paket Layanan</span>
              <h2 className="section-title mt-6">Pilih pengalaman yang paling cocok.</h2>
            </Reveal>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {packages.map((pack, index) => (
                <Reveal key={pack.name} delay={(index + 1) as 1 | 2 | 3}>
                  <div className="card flex h-full flex-col gap-6">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-ink/50">{pack.name}</p>
                      <p className="mt-4 text-3xl font-display text-ink">{pack.price}</p>
                    </div>
                    <ul className="space-y-3 text-sm text-ink/70">
                      {pack.points.map((point) => (
                        <li key={point} className="flex items-center gap-3">
                          <span className="h-2 w-2 rounded-full bg-ember" />
                          {point}
                        </li>
                      ))}
                    </ul>
                    <a
                      href="#contact"
                      className="mt-auto rounded-full bg-ink px-5 py-3 text-xs uppercase tracking-[0.2em] text-white"
                    >
                      Pilih Paket
                    </a>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="testimonials" className="bg-moss py-24 text-white">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div>
                  <span className="chip text-white/90">Testimoni Emosional</span>
                  <h2 className="section-title mt-6 text-white">
                    Cerita pelanggan yang merasakan perbedaan.
                  </h2>
                </div>
                <a
                  href="#contact"
                  className="rounded-full border border-white/30 px-5 py-2 text-xs uppercase tracking-[0.2em] text-white/80"
                >
                  Dapatkan Slot
                </a>
              </div>
            </Reveal>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {testimonials.map((item, index) => (
                <Reveal key={item.name} delay={(index + 1) as 1 | 2 | 3}>
                  <div className="rounded-3xl border border-white/10 bg-white/10 p-6 shadow-soft">
                    <p className="text-sm text-white/80">“{item.quote}”</p>
                    <p className="mt-6 text-xs uppercase tracking-[0.2em] text-white/60">{item.name}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="relative bg-dusk py-24 text-white">
          <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=2000&q=80')", backgroundSize: "cover" }} />
          <div className="relative mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
              <div>
                <span className="chip text-white/90">Call To Action</span>
                <h2 className="section-title mt-6 text-white">Siap membawa pelanggan ke pengalaman yang berbeda?</h2>
                <p className="mt-6 text-lg text-white/80">
                  Tampilkan brand Anda dengan visual kuat dan cerita yang menyentuh. Mari kita mulai dengan konsultasi
                  singkat.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <button className="rounded-full bg-ember px-6 py-3 text-xs uppercase tracking-[0.2em] text-white shadow-glow">
                    Booking Sekarang
                  </button>
                  <button className="rounded-full border border-white/40 px-6 py-3 text-xs uppercase tracking-[0.2em] text-white/80">
                    Lihat Paket
                  </button>
                </div>
              </div>
            </Reveal>
            <Reveal delay={1}>
              <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-md">
                <p className="text-xs uppercase tracking-[0.2em] text-white/60">Detail Kontak</p>
                <div className="mt-6 space-y-4 text-sm text-white/80">
                  <div>
                    <p className="text-white/60">Alamat</p>
                    <p>Jl. Kembang No. 88, Bandung</p>
                  </div>
                  <div>
                    <p className="text-white/60">WhatsApp</p>
                    <p>+62 812 3456 7890</p>
                  </div>
                  <div>
                    <p className="text-white/60">Email</p>
                    <p>hello@aureliastudio.id</p>
                  </div>
                  <div>
                    <p className="text-white/60">Jam Operasional</p>
                    <p>Senin - Sabtu | 10.00 - 20.00</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-ink py-10 text-center text-xs uppercase tracking-[0.2em] text-white/60">
        Aurelia Studio © 2026. All Rights Reserved.
      </footer>
    </div>
  );
}
