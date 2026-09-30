import { lazy, Suspense } from "react";
import Navbar from "../components/Navbar";
import Forestparallaxcard from "../components/Forestparallaxcard";
import ScrollFillText from "../components/ScrollFillText";
import HeroParallax from "../components/HeroParallax";
import PlantMascot from "../components/PlantMascot";
import PlantMascotUtama from "../components/PlantMascotUtama";
import { AnimatedFooter } from "../components/ui/AnimatedFooter";
import { CircularTestimonials } from "../components/ui/CircularTestimonials";
import SlideActionButton from "../components/ui/slide-action-button";
import { X, Globe, GitBranch, Mail } from "lucide-react";
import SEO from "@/components/SEO";
import { SEO_CONFIG } from "@/seo/seoConfig";

const CashMindSteps = lazy(() => import("../components/Cashmindsteps"));
const MissionFeed = lazy(() => import("../components/MissionFeed"));

export default function Index() {
  return (
    <>
      <SEO
        title={SEO_CONFIG.home.title}
        description={SEO_CONFIG.home.description}
        canonicalPath={SEO_CONFIG.home.canonicalPath}
      />
       <div className="light relative min-h-screen font-body text-text-primary overflow-x-hidden">
      <div className="hero">
        <div className="grain-overlay" />
        <PlantMascot
          size={160}
          margin={24}
          transitionMs={750}
          sections={[
            {
              sectionId: "#hero",
              dock: "bottom-right",
              messages: [
                "Hai! Aku Sprout 🌱 Coba geser kartu ke neraca buat timbang kebiasaanmu!",
                "Penasaran seberapa berat dosamu? Yuk timbang dulu di neraca!",
                "Setiap pilihan kecilmu punya bobot karma bagi bumi lho~",
              ],
            },
            {
              sectionId: "#tentang",
              dock: "bottom-left",
              messages: [
                "Tenang aja, di sini aman kok. Kami nggak bakal menghakimi dosamu 🌿",
                "Mengakui kesalahan ekologis itu awal yang baik buat memulihkan bumi!",
                "Bumi butuh kejujuran kita, bukan kesempurnaan semata 🌱",
              ],
            },
            {
              sectionId: "#mascot",
              dock: "middle-right",
              messages: [
                "Nah, ini dia aku! Sprout yang bakal jagain pohon virtualmu 🌿",
                "Ayo klik atau sapa aku! Aku bakal terus nemenin perjalananmu 🌱",
                "Kenalan juga sama tim hebat di balik Karma Bumi di bawah ini ya!",
              ],
            },
            {
              sectionId: "#cara-kerja",
              dock: "bottom-right",
              messages: [
                "Simpel banget kok: Akui dosamu, putar roda takdir, lalu selesaikan aksinya!",
                "Roda takdir bakal pilihin misi pemulihan yang paling pas buat kamu 🌱",
                "Setiap bukti aksi nyata bakal langsung bikin pohonmu makin subur!",
              ],
            },
            {
              sectionId: "#komunitas",
              dock: "bottom-left",
              messages: [
                "Keren banget! Ribuan teman pejuang bumi udah nebus dosanya hari ini 🔥",
                "Lihat deh aksi nyata mereka. Giliran kamu buat bikin dampak positif!",
                "Bersama-sama, aksi kecil kita jadi gerakan besar buat bumi 🌱",
              ],
            },
            {
              sectionId: "#cta",
              dock: "bottom-left",
              messages: [
                "Tunggu apa lagi? Geser tombolnya dan mulai pengakuan pertamamu! 🚀",
                "Satu geseran kecil untukmu, satu nafas segar untuk bumi 🌱",
                "Pohon virtualmu udah nggak sabar pengen tumbuh mekar bareng kamu!",
              ],
            },
            {
              sectionId: "#footer",
              dock: "bottom-left",
              messages: [
                "Sampai ketemu di portal pengakuan! Jangan lupa rawat bumi ya 🌱",
                "Terima kasih udah peduli sama bumi hari ini! Salam lestari 🌿",
                "Ingat selalu prinsip kita: Akui, Tebus, dan Rawat. Sampai jumpa!",
              ],
            },
          ]}
        />
        <Navbar />


        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        {/* z-10 membuat stacking context hero lebih rendah dari awan section 2 (z-20) */}
        <div className="relative z-10" id="hero">
          <HeroParallax />
        </div>

        {/* ── ZONE A: Warm Cream Sanctuary (ScrollFill + About Parallax) ────── */}
        <section
          id="tentang"
          aria-label="Tentang Karma Bumi"
          className="relative z-20 w-full scroll-mt-24"
        >
          {/* Top Cloud Transition from Hero (Sage -> Cream) */}
          <div className="w-full relative -mb-1 pointer-events-none z-20">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              id="Calque_2"
              viewBox="0 0 2732 464"
              fill="#f8f6ea"
              className="w-full block"
              style={{
                display: "block",
                width: "100%",
                height: "auto",
              }}
              aria-hidden="true"
            >
              <g id="Home">
                <path
                  className="cls-1"
                  d="M2731,0h1v464H0V114.75c14.31-2.61,29.28,1.72,40.46,11,2.82,2.34,8.91,10.75,10.54,11.43,5.08,2.13,17.78-.56,24.24.75,5.9,1.2,8.97,7.01,13.71,8.75.11-1.76.94-3.15,2.01-4.5,18.1-22.87,57.65-31.77,84.98-23.95,27.58,7.89,47.62,34.9,57.99,60.37l14.72-8.74c17.76-6.61,39.66-9.7,57.47-1.97,2.51,1.09,11.35,7.61,12.72,6.68,21.43-44.87,73.53-68.15,119.99-78.3,68.63-15,153.67-15.42,206.45,37.42l9.47,11.98c10.3-36.71,38.71-71.02,76.78-80.53,31.4-7.84,64.83-3.57,91.49,14.86,2.84,1.96,9.85,9.07,12.13,8.85,1.11-.11,7.27-5.29,9.53-6.56,3.97-2.22,9.58-4.98,13.97-6.02,7.08-1.68,19.59-.38,24.99-3,3.04-1.48,11.45-11.81,15.03-14.93,54.08-47.05,123.08-58.49,186.62-21.61,44.11,25.61,63.88,68.96,47.8,118.89,36.5-14.73,76.31,2.29,97.16,33.86,12.21-5.7,24.81-10.92,38.11-13.57,30.06-5.99,60.99-1.76,87.55,13.6,2.78-3.77,4.23-8.01,7.18-11.83,9.87-12.77,27.77-19.53,43.27-22.17-5.18-61.52,50.58-115.41,112.49-98.87,15.59-20.05,38.92-25.93,62.26-14.93,26.72,12.59,27.79,48.79,23.32,74,9.81,1.28,20.2,7.41,26.39,15.07,1.46,1.81,3.32,6.62,3.6,6.89,1.74,1.68,1.68-.63,2.08-1.41,3.72-7.33,5.75-14.06,10.49-21.45,27.78-43.36,74.35-47.01,119.89-30.04,56.91,21.21,63.39,72.64,40.47,123.75,15.28-4.54,39.15-1.78,44.47,15.96,17.69-18.27,40.45-18.11,62.82-9.08,23.92-36.06,63.76-34.37,96.94-11.69,30.42,20.8,36.08,52.8,20.68,85.62l13.31-7.16c26.06-10.74,53.75-7.07,79.33,2.99,33.74,13.27,60.05,39.02,68.3,75.02,6.08-8.5,11.08-17.74,17.17-26.26,29.36-41.1,71.49-73.46,121.76-84.01,49.47-10.38,109.21-2.6,153.97,20.94,4.98,2.62,19.61,13.46,22.71,14.25,2.54.65,5.23-.16,7.66.34,10.79,2.2,15.63,6.26,22.28,14.78,9.22-3.94,17.74-9.18,27.34-12.35,45.21-14.91,100.19.86,111.46,51.32,2.5,11.19,1.9,20.38,2.46,31.48.06,1.12-.65,2.74.99,2.47,8.29-19.64,31.62-21.24,49.99-16.96V0Z"
                />
              </g>
            </svg>
          </div>

          {/* Unified Cream Canvas */}
          <div className="w-full bg-[#f8f6ea]">
            <ScrollFillText
              height={100}
              scrollRoom={110}
              eyebrow="TENTANG KARMA BUMI"
              filledColor="#203028"
              emptyColor="#5c7d6c"
              lines={[
                "Karma Bumi adalah perjalanan digital",
                "untuk memahami, memperbaiki, dan",
                "menumbuhkan kembali hubungan",
                "manusia dengan bumi. Melalui refleksi, ",
                "penebusan, dan aksi nyata, Karma Bumi",
                "mengajak kita bersama menciptakan",
                "kebiasaan ramah lingkungan yang",
                "berkelanjutan",
              ]}
            />

            {/* About Section: We Don't Judge (Clean editorial showcase on Cream canvas) */}
            <div className="about-section py-8 sm:py-12 md:py-0 w-[92%] sm:w-[88%] md:w-[80%] mx-auto">
              <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8">
                <div className="col-span-1 min-w-0 md:col-span-6 flex justify-center">
                  <Forestparallaxcard />
                </div>
                <div className="col-span-1 flex min-w-0 items-center md:col-span-6 mt-4 md:mt-0">
                  <div className="max-w-2xl text-center md:text-left flex flex-col items-center md:items-start pt-2 md:pt-0">
                    <div className="inline-flex items-center rounded-full border-2 border-[#4e9b7c] bg-white/70 px-4 py-1.5 text-xs font-bold tracking-wider text-[#34735a] shadow-[0_3px_0_#34735a] mb-4 uppercase">
                      PRINSIP KARMA
                    </div>
                    <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#203028] leading-tight uppercase tracking-tight">
                      KAMI TIDAK MENGHAKIMI.
                      <br />
                      <span className="text-[#4e9b7c]">TIMBANGAN YANG MENILAI.</span>
                    </h2>
                    <p className="mt-4 text-[#385244] text-base md:text-lg leading-relaxed font-medium">
                      Kepedulian tanpa aksi nyata hanyalah rasa bersalah yang tertunda. Jangan tunggu sampai bumi tak lagi mampu menopang kita. Saatnya beraksi dan ubah pengakuanmu menjadi langkah pemulihan hari ini.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Cloud Transition to Mascot (Cream -> Sage) */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            id="Calque_2"
            viewBox="0 0 2732 464"
            fill="#f8f6ea"
            className="w-full my-[-5px] block pointer-events-none"
            style={{
              transform: "scaleY(-1)",
            }}
            aria-hidden="true"
          >
            <g id="Home">
              <path
                className="cls-1"
                d="M2731,0h1v464H0V114.75c14.31-2.61,29.28,1.72,40.46,11,2.82,2.34,8.91,10.75,10.54,11.43,5.08,2.13,17.78-.56,24.24.75,5.9,1.2,8.97,7.01,13.71,8.75.11-1.76.94-3.15,2.01-4.5,18.1-22.87,57.65-31.77,84.98-23.95,27.58,7.89,47.62,34.9,57.99,60.37l14.72-8.74c17.76-6.61,39.66-9.7,57.47-1.97,2.51,1.09,11.35,7.61,12.72,6.68,21.43-44.87,73.53-68.15,119.99-78.3,68.63-15,153.67-15.42,206.45,37.42l9.47,11.98c10.3-36.71,38.71-71.02,76.78-80.53,31.4-7.84,64.83-3.57,91.49,14.86,2.84,1.96,9.85,9.07,12.13,8.85,1.11-.11,7.27-5.29,9.53-6.56,3.97-2.22,9.58-4.98,13.97-6.02,7.08-1.68,19.59-.38,24.99-3,3.04-1.48,11.45-11.81,15.03-14.93,54.08-47.05,123.08-58.49,186.62-21.61,44.11,25.61,63.88,68.96,47.8,118.89,36.5-14.73,76.31,2.29,97.16,33.86,12.21-5.7,24.81-10.92,38.11-13.57,30.06-5.99,60.99-1.76,87.55,13.6,2.78-3.77,4.23-8.01,7.18-11.83,9.87-12.77,27.77-19.53,43.27-22.17-5.18-61.52,50.58-115.41,112.49-98.87,15.59-20.05,38.92-25.93,62.26-14.93,26.72,12.59,27.79,48.79,23.32,74,9.81,1.28,20.2,7.41,26.39,15.07,1.46,1.81,3.32,6.62,3.6,6.89,1.74,1.68,1.68-.63,2.08-1.41,3.72-7.33,5.75-14.06,10.49-21.45,27.78-43.36,74.35-47.01,119.89-30.04,56.91,21.21,63.39,72.64,40.47,123.75,15.28-4.54,39.15-1.78,44.47,15.96,17.69-18.27,40.45-18.11,62.82-9.08,23.92-36.06,63.76-34.37,96.94-11.69,30.42,20.8,36.08,52.8,20.68,85.62l13.31-7.16c26.06-10.74,53.75-7.07,79.33,2.99,33.74,13.27,60.05,39.02,68.3,75.02,6.08-8.5,11.08-17.74,17.17-26.26,29.36-41.1,71.49-73.46,121.76-84.01,49.47-10.38,109.21-2.6,153.97,20.94,4.98,2.62,19.61,13.46,22.71,14.25,2.54.65,5.23-.16,7.66.34,10.79,2.2,15.63,6.26,22.28,14.78,9.22-3.94,17.74-9.18,27.34-12.35,45.21-14.91,100.19.86,111.46,51.32,2.5,11.19,1.9,20.38,2.46,31.48.06,1.12-.65,2.74.99,2.47,8.29-19.64,31.62-21.24,49.99-16.96V0Z"
              />
            </g>
          </svg>
        </section>

        {/* ── ZONE B: Fresh Sage Nature (Mascot Sprout + Tim) ──────────────── */}
        <section
          id="mascot"
          aria-label="Penjaga Karma Bumi Sprout"
          className="w-full flex flex-col"
        >
          {/* ── Bagian atas: Sprout intro ── */}
          <div className="py-8 sm:py-12 md:py-20 flex items-center">
            <div className="w-[92%] sm:w-[88%] md:w-[80%] mx-auto grid grid-cols-1 md:grid-cols-12 items-center gap-6 md:gap-12">
              <div className="md:col-span-5 flex justify-center">
                <div className="w-[240px] sm:w-[320px] md:w-[400px] max-w-full">
                  <PlantMascotUtama spriteWidth={400} />
                </div>
              </div>
              <div className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left gap-4 md:gap-5">
                <div className="inline-flex items-center rounded-full border-2 border-[#4e9b7c] bg-[#f8f6ea] px-4 py-1.5 text-xs font-bold tracking-wider text-[#34735a] shadow-[0_3px_0_#34735a] uppercase">
                  PENJAGA KARMA BUMI
                </div>
                <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#203028] leading-tight uppercase tracking-tight">
                  KENALKAN, INI <span className="text-[#4e9b7c]">SPROUT.</span>
                </h2>
                <p className="text-base md:text-lg text-[#385244] leading-relaxed max-w-xl font-medium">
                  Sprout mengawasi keseimbangan karmamu. Arahkan kursor atau berinteraksi dengannya — ekspresi dan reaksinya akan berubah seiring komitmenmu merawat bumi.
                </p>
              </div>
            </div>
          </div>

          {/* ── Divider ── */}
          <div className="w-[92%] sm:w-[88%] md:w-[80%] mx-auto">
            <div className="h-px bg-[var(--green-glow)]/20 rounded-full" />
          </div>

          {/* ── Bagian bawah: Tim Karma Bumi ── */}
          <div className="py-8 sm:py-12 md:py-20 w-[92%] sm:w-[88%] md:w-[80%] mx-auto flex flex-col items-center">
            {/* Header */}
            <div className="text-center mb-10 md:mb-14">
              <div className="inline-flex items-center rounded-full border-2 border-[#4e9b7c] bg-[#f8f6ea] px-4 py-1.5 text-xs font-bold tracking-wider text-[#34735a] shadow-[0_3px_0_#34735a] mb-4 uppercase">
                TIM KARMA BUMI
              </div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#203028] leading-tight uppercase tracking-tight">
                ORANG-ORANG DI BALIK{" "}
                <span className="text-[#4e9b7c]">KARMA BUMI.</span>
              </h2>
              <p className="mt-4 text-base md:text-lg text-[#385244] leading-relaxed max-w-lg mx-auto font-medium">
                Kami percaya perubahan kecil yang konsisten bisa menyelamatkan bumi. Ini tim yang membuatnya nyata.
              </p>
            </div>

            <div className="w-full">
              <CircularTestimonials
                autoplay={true}
                testimonials={[
                  {
                    name: "Izanagi Faris Aslam",
                    designation: "Ketua Tim",
                    src: "/team/Izanagi.webp",
                    quote:
                      "Karma Bumi lahir dari dorongan untuk mengubah kepedulian lingkungan jadi aksi konkret. Kami ingin setiap orang bisa menyadari dampak ekologis hariannya dan terdorong menebusnya lewat kebiasaan nyata.",
                  },
                  {
                    name: "Dewi Septi Yunida",
                    designation: "Anggota Tim",
                    src: "/team/Dewi_Nida.webp",
                    quote:
                      "Desain yang interaktif dan ramah adalah kunci agar kesadaran lingkungan tidak terasa menggurui. Setiap elemen visual dan interaksi dirancang agar pengguna merasa terlibat langsung dalam merawat bumi.",
                  },
                  {
                    name: "Satria Sahrul Ramadhan",
                    designation: "Anggota Tim",
                    src: "/team/Satria_Sahrul_Ramadhan_Card.webp",
                    quote:
                      "Membangun platform yang responsif dan menyenangkan untuk pengalaman ekologis adalah tantangan seru. Kami memastikan platform ini cepat, intuitif, dan berdampak nyata bagi setiap pejuang bumi.",
                  },
                ]}
              />
            </div>
          </div>
        </section>

        {/* Section Tutor */}
        <section id="cara-kerja" aria-label="Cara Kerja Karma Bumi" className="w-full py-8 sm:py-12 md:py-[60px] scroll-mt-20 md:scroll-mt-24">
          <Suspense fallback={<div className="h-96 w-full flex items-center justify-center text-sm font-semibold text-[#385244]">Memuat Cara Kerja...</div>}>
            <CashMindSteps />
          </Suspense>
        </section>

        {/* Section Mission */}
        <section id="komunitas" aria-label="Pencapaian Komunitas" className="w-full py-8 sm:py-12 md:py-[60px] scroll-mt-20 md:scroll-mt-24">
          <Suspense fallback={<div className="h-96 w-full flex items-center justify-center text-sm font-semibold text-[#385244]">Memuat Aktivitas Komunitas...</div>}>
            <MissionFeed />
          </Suspense>
        </section>

        {/* ── Section CTA (Call to Action) ─────────────────────────────────── */}
        <section
          id="cta"
          aria-label="Mulai Pengakuan Dosa Ekologis"
          className="w-full py-10 sm:py-16 md:py-24 scroll-mt-20 md:scroll-mt-24"
        >
          <div className="w-[92%] sm:w-[88%] md:w-[80%] mx-auto">
            <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl md:rounded-[36px] border-2 sm:border-[3px] border-[#34735a] bg-gradient-to-br from-[#f8f6ea] via-[#eaf5ef] to-[#dcf2eb] p-6 sm:p-10 md:p-14 lg:p-16 shadow-[0_6px_0_#34735a] sm:shadow-[0_10px_0_#34735a] text-center flex flex-col items-center justify-center">
              {/* Background Glows */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/4 w-[320px] sm:w-[500px] h-[220px] sm:h-[300px] rounded-full bg-[#4e9b7c]/15 blur-[60px] sm:blur-[80px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 right-1/4 w-[280px] sm:w-[420px] h-[200px] sm:h-[260px] rounded-full bg-[#34735a]/10 blur-[50px] sm:blur-[70px]"
              />

              {/* Top Badge */}
              <div className="inline-flex items-center rounded-full border border-[#4e9b7c]/40 bg-white/90 px-4 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold tracking-wider text-[#34735a] uppercase mb-4 sm:mb-6 shadow-xs">
                <span>LANGKAH AWAL PEMULIHAN BUMI</span>
              </div>

              {/* Heading */}
              <h2 className="font-display text-[22px] sm:text-3xl md:text-4xl lg:text-5xl text-[#203028] max-w-3xl leading-[1.25] sm:leading-tight mb-3 sm:mb-4 px-1 uppercase tracking-tight">
                SIAP MENGAKUI DOSA &amp;<br className="hidden sm:inline" /> MEMULIHKAN ALAM?
              </h2>

              {/* Subheading */}
              <p className="max-w-2xl text-xs sm:text-sm md:text-base text-[#385244] font-medium leading-relaxed mb-6 sm:mb-8 px-1">
                Setiap kebiasaan kecil punya dampak besar bagi bumi. Geser tombol di bawah untuk memulai refleksi ekologismu, tebus dosamu, dan saksikan pohon virtualmu tumbuh mekar.
              </p>

              {/* Interactive Slide Action Button */}
              <div className="w-full flex flex-col items-center gap-3 sm:gap-4">
                <SlideActionButton
                  completeLabel="Membuka Pintu Pengakuan... 🌱"
                  threshold={0.75}
                  resetDelay={2000}
                  onComplete={() => {
                    setTimeout(() => {
                      window.location.assign("/login");
                    }, 500);
                  }}
                  className="w-full max-w-[310px] sm:max-w-md h-14 sm:h-16 bg-[#34735a]/10 border-2 border-[#34735a] shadow-[0_3px_0_#34735a] sm:shadow-[0_4px_0_#34735a] text-[#203028]"
                  fillClassName="bg-[#4e9b7c]"
                  thumbClassName="bg-[#34735a] text-[#f8f6ea] hover:bg-[#203028] shadow-[0_2px_6px_rgba(0,0,0,0.2)]"
                >
                  <span className="font-bold text-xs sm:text-sm tracking-wide text-[#203028]">
                    <span className="sm:hidden">Geser untuk Mulai →</span>
                    <span className="hidden sm:inline">Geser untuk Mulai Mengaku →</span>
                  </span>
                </SlideActionButton>

                {/* Sub-note Badges */}
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-[10.5px] sm:text-xs font-mono font-bold text-[#34735a] mt-1 sm:mt-2">
                  <span className="inline-flex items-center px-3 py-1 sm:py-1.5 rounded-full bg-white/85 border border-[#4e9b7c]/30 shadow-2xs">
                    100% Anonim
                  </span>
                  <span className="inline-flex items-center px-3 py-1 sm:py-1.5 rounded-full bg-white/85 border border-[#4e9b7c]/30 shadow-2xs">
                    <span className="hidden sm:inline">Berbasis </span>Aksi Nyata
                  </span>
                  <span className="inline-flex items-center px-3 py-1 sm:py-1.5 rounded-full bg-white/85 border border-[#4e9b7c]/30 shadow-2xs">
                    Pohon <span className="hidden sm:inline">Tumbuh </span>Nyata
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>

      <AnimatedFooter
        id="footer"
        brandName="KARMA BUMI"
        brandDescription="Sistem Pengakuan Dosa Ekologis. Mengubah refleksi kebiasaan lingkungan menjadi aksi nyata dan pertumbuhan pohon virtual."
        tagline="✦ KAMI TIDAK MENGHAKIMI — AKUI • TEBUS • RAWAT"
        socialLinks={[
          {
            icon: <X className="h-5 w-5" />,
            href: "https://twitter.com",
            label: "X (Twitter)",
          },
          {
            icon: <Globe className="h-5 w-5" />,
            href: "https://linkedin.com",
            label: "LinkedIn",
          },
          {
            icon: <GitBranch className="h-5 w-5" />,
            href: "https://github.com",
            label: "GitHub",
          },
          {
            icon: <Mail className="h-5 w-5" />,
            href: "mailto:hello@karmabumi.id",
            label: "Email",
          },
        ]}
        navLinks={[
          { label: "Cara Kerja", href: "/#cara-kerja" },
          { label: "Dinding Pengakuan", href: "/confession-wall" },
          { label: "Pohon Virtual", href: "/tree" },
          { label: "Misi Penebusan", href: "/redeem" },
          { label: "Tentang Kami", href: "/tentang" },
        ]}
        creatorName="Tim: Ketuanya ganti, Hokinya dah abis"
        creatorUrl="https://github.com"
      />
    </div>
    </>
   
  );
}
