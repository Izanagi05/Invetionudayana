import {
  Shield,
  Target,
  Lightbulb,
  MessageSquare,
  Calculator,
  Camera,
  TreePine,
  ArrowRight,
  ArrowLeft,
  Plus,
  Mail,
  MapPin,
  Clock,
  Quote,
  Share2
} from "lucide-react";
import { AnimatedFooter } from "../components/ui/AnimatedFooter";

export default function Tentang() {
  const teamMembers = [
    {
      name: "Izanagi Faris Aslam",
      role: "Team Leader & Lead Developer",
      desc: "Memimpin perancangan arsitektur platform, integrasi logika sistem, dan pengembangan alur kerja utama Karma Bumi.",
      skills: ["Fullstack", "System Design", "Web Dev"],
    },
    {
      name: "Dewi Septi Yunida",
      role: "UX Researcher & Content Strategist",
      desc: "Merancang narasi refleksi ekologis yang bebas stigma, riset pengalaman pengguna, serta visualisasi alur edukasi interaktif.",
      skills: ["Research", "Content Strategy", "UX Design"],
    },
    {
      name: "Satria Sahrul Ramadhan",
      role: "UI/UX & Visual Designer",
      desc: "Merancang interface interaktif, desain pengalaman pengguna (UX) bebas stigma, serta visualisasi aset digital.",
      skills: ["Figma", "UI/UX", "Prototyping"],
    },
  ];

  return (
    <main className="app-page" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="app-grain" aria-hidden="true" />

      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
          100% { transform: translateY(0px); }
        }
        @keyframes float-delayed {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
          100% { transform: translateY(0px); }
        }
        @keyframes pulse-border {
          0% { border-color: rgba(29, 255, 140, 0.1); box-shadow: 0 0 0 rgba(29, 255, 140, 0); }
          50% { border-color: var(--green-glow); box-shadow: 0 0 15px rgba(29, 255, 140, 0.2); }
          100% { border-color: rgba(29, 255, 140, 0.1); box-shadow: 0 0 0 rgba(29, 255, 140, 0); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 7s ease-in-out 3.5s infinite; }
        .hover-card { transition: all 0.3s ease; }
        .hover-card:hover { 
          transform: translateY(-8px); 
          border-color: var(--green-glow); 
          background: rgba(29, 255, 140, 0.05);
        }
        .pulse-card { animation: pulse-border 4s infinite; }
      `}</style>

      <div className="animate-float" style={{
        position: 'absolute', top: '10%', right: '5%', width: '300px', height: '300px',
        background: 'radial-gradient(circle, rgba(29,255,140,0.05) 0%, transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none'
      }} />

      <div className="animate-float-delayed" style={{
        position: 'absolute', bottom: '20%', left: '0%', width: '400px', height: '400px',
        background: 'radial-gradient(circle, rgba(245,166,35,0.03) 0%, transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none'
      }} />

      <div className="app-content w-[92%] sm:w-[88%] md:w-[80%] mx-auto max-w-7xl" style={{ paddingBottom: '6rem', paddingTop: '2.5rem', position: 'relative', zIndex: 1 }}>
        <a className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 hover:bg-white text-xs font-mono font-bold tracking-wider text-[#385244] hover:text-[#203028] border-2 border-[#4e9b7c]/30 shadow-[0_3px_0_#34735a] active:translate-y-0.5 active:shadow-[0_1px_0_#34735a] transition-all cursor-pointer mb-8" href="/">
          <ArrowLeft size={14} /> KEMBALI KE BERANDA
        </a>

        <section className="app-welcome" id="overview" aria-labelledby="tentang-title" style={{ padding: 0, border: 'none', background: 'transparent', marginBottom: '5rem', width: '100%' }}>
          <div style={{ width: '100%' }}>
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <div className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--green-glow)] bg-[#f8f6ea] px-4 py-1.5 text-xs font-black tracking-wider text-[var(--green-deep)] shadow-[0_3px_0_var(--green-deep)]">
                🌱 TENTANG KAMI / VISI EKOLOGIS
              </div>
              <span className="text-xs font-mono font-bold tracking-wider text-[#385244] uppercase">
                / KARMA BUMI: MESIN PENGAKUAN DOSA EKOLOGIS
              </span>
            </div>
            <h1 id="tentang-title" className="font-display text-4xl sm:text-5xl md:text-6xl text-[#203028] leading-[1.08] tracking-tight uppercase mb-4" style={{ width: '100%' }}>
              SIAPA KAMI &amp;<br />
              <span className="accent" style={{ color: 'var(--green-glow)' }}>MENGAPA KAMI ADA.</span>
            </h1>
            <p className="app-welcome-copy" style={{ maxWidth: '100%', width: '100%', fontSize: '1.125rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
              Karma Bumi hadir sebagai solusi digital cerdas untuk memfasilitasi pergerakan gaya hidup hijau (going green). Kami mentransformasi rasa bersalah ekologis menjadi aksi pemulihan lingkungan yang nyata, terukur, dan konsisten bagi generasi digital.
            </p>
          </div>
        </section>

        <section style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '3rem',
          alignItems: 'start'
        }}>

          <div className="animate-float">
            <div className="panel-kicker mb-3" style={{ color: 'var(--amber-sin)' }}>
              <span style={{ backgroundColor: 'var(--amber-sin)' }} /> VISI &amp; MISI
            </div>
            <h2 className="font-display text-2xl sm:text-3xl text-[#203028] tracking-tight uppercase mb-6">
              APA YANG KAMI <span className="accent" style={{ color: 'var(--green-glow)' }}>PERJUANGKAN</span>
            </h2>

            <div className="category-grid" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="category-option hover-card" style={{ cursor: 'default', alignItems: 'flex-start' }}>
                <span className="category-number" style={{ color: 'var(--green-glow)', borderColor: 'var(--green-glow)' }}><Target size={16} /></span>
                <span className="category-copy">
                  <strong className="accent" style={{ color: 'var(--green-glow)' }}>Visi</strong>
                  <small style={{ color: 'var(--text-secondary)' }}>Menjadi platform digital terdepan yang mentransformasi generasi muda urban dari sekadar peduli pasif menjadi agen pemulihan lingkungan yang aktif.</small>
                </span>
              </div>

              <div className="category-option hover-card" style={{ cursor: 'default', alignItems: 'flex-start' }}>
                <span className="category-number" style={{ color: 'var(--green-glow)', borderColor: 'var(--green-glow)' }}><Shield size={16} /></span>
                <span className="category-copy">
                  <strong className="accent" style={{ color: 'var(--green-glow)' }}>Misi</strong>
                  <small style={{ color: 'var(--text-secondary)' }}>Memberikan ruang refleksi yang aman, edukasi jejak karbon transparan, serta mendorong pembentukan kebiasaan ramah lingkungan berbasis aksi nyata.</small>
                </span>
              </div>

              <div className="category-option hover-card" style={{ cursor: 'default', alignItems: 'flex-start' }}>
                <span className="category-number" style={{ color: 'var(--green-glow)', borderColor: 'var(--green-glow)' }}><Lightbulb size={16} /></span>
                <span className="category-copy">
                  <strong className="accent" style={{ color: 'var(--green-glow)' }}>Pendekatan Inovatif</strong>
                  <small style={{ color: 'var(--text-secondary)' }}>Menghadirkan alternatif media edukasi yang adaptif, memicu efek penularan sosial, dan memvisualisasikan pemulihan melalui pohon digital.</small>
                </span>
              </div>

              <div className="category-option hover-card" style={{ cursor: 'default', alignItems: 'flex-start' }}>
                <span className="category-number" style={{ color: 'var(--green-glow)', borderColor: 'var(--green-glow)' }}><Lightbulb size={16} /></span>
                <span className="category-copy">
                  <strong className="accent" style={{ color: 'var(--green-glow)' }}>Aksi Nyata & Konsisten</strong>
                  <small style={{ color: 'var(--text-secondary)' }}>engarahkan kepedulian lingkungan yang pasif menjadi langkah nyata melalui misi pemulihan yang tervalidasi, guna menciptakan pola hidup ramah lingkungan.</small>
                </span>
              </div>

              <div className="category-option hover-card" style={{ cursor: 'default', alignItems: 'flex-start' }}>
                <span className="category-number" style={{ color: 'var(--green-glow)', borderColor: 'var(--green-glow)' }}><Lightbulb size={16} /></span>
                <span className="category-copy">
                  <strong className="accent" style={{ color: 'var(--green-glow)' }}>Pergerakan Sosial Bersama</strong>
                  <small style={{ color: 'var(--text-secondary)' }}>Membangun efek penularan sosial memanfaatkan media digital untuk menginspirasi dan menggerakkan jejaring sosial yang lebih luas agar berpartisipasi menjaga bumi.</small>
                </span>
              </div>
            </div>
          </div>

          <div className="summary-card pulse-card animate-float-delayed" aria-labelledby="summary-heading" style={{ margin: 0, height: '100%', background: 'rgba(15, 22, 18, 0.6)' }}>
            <div className="panel-heading-row">
              <div>
                <div className="panel-kicker" style={{ color: 'var(--green-glow)' }}>
                  <span style={{ backgroundColor: 'var(--green-glow)' }} /> EKOSISTEM
                </div>
                <h2 id="summary-heading" className="font-display text-2xl sm:text-3xl text-[#203028] tracking-tight uppercase">SOLUSI KAMI</h2>
              </div>
            </div>
            <div className="summary-list" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>

              <div className="category-option hover-card" style={{ cursor: 'default', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <span className="category-number" style={{ color: 'var(--amber-sin)' }}><MessageSquare size={16} /></span>
                <span className="category-copy">
                  <strong style={{ color: 'var(--text-primary)' }}>1. Ruang Refleksi</strong>
                  <small style={{ color: 'var(--text-muted)' }}>Input Dosa & Dinding Pengakuan</small>
                </span>
              </div>

              <div className="category-option hover-card" style={{ cursor: 'default', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <span className="category-number" style={{ color: 'var(--amber-sin)' }}><Calculator size={16} /></span>
                <span className="category-copy">
                  <strong style={{ color: 'var(--text-primary)' }}>2. Kalkulasi Beban Ekologis</strong>
                  <small style={{ color: 'var(--text-muted)' }}>Visualisasi Dampak Realistis</small>
                </span>
              </div>

              <div className="category-option hover-card" style={{ cursor: 'default', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <span className="category-number" style={{ color: 'var(--amber-sin)' }}><Camera size={16} /></span>
                <span className="category-copy">
                  <strong style={{ color: 'var(--text-primary)' }}>3. Validasi AI Proof</strong>
                  <small style={{ color: 'var(--text-muted)' }}>Alur Penebusan Aksi Nyata</small>
                </span>
              </div>

              <div className="category-option hover-card" style={{ cursor: 'default', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <span className="category-number" style={{ color: 'var(--amber-sin)' }}><TreePine size={16} /></span>
                <span className="category-copy">
                  <strong style={{ color: 'var(--text-primary)' }}>4. Pohon Digital Lencana</strong>
                  <small style={{ color: 'var(--text-muted)' }}>Visualisasi Pemulihan Ekosistem</small>
                </span>
              </div>

              <div className="category-option hover-card" style={{ cursor: 'default', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <span className="category-number" style={{ color: 'var(--amber-sin)' }}><Share2 size={16} /></span>
                <span className="category-copy">
                  <strong style={{ color: 'var(--text-primary)' }}>5. Kartu Impact Sosial</strong>
                  <small style={{ color: 'var(--text-muted)' }}>Pendorong Pergerakan Bersama</small>
                </span>
              </div>

            </div>
          </div>

        </section>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6rem', marginTop: '6rem' }}>

          <section>
            <div className="panel-heading-row animate-float" style={{ justifyContent: 'center', textAlign: 'center', marginBottom: '3rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div className="panel-kicker mb-2" style={{ color: 'var(--amber-sin)' }}>
                  <span style={{ backgroundColor: 'var(--amber-sin)' }} /> TIM INOVATOR
                </div>
                <h2 className="font-display text-3xl sm:text-4xl text-[#203028] tracking-tight uppercase">
                  ORANG DI BALIK <span className="accent" style={{ color: 'var(--green-glow)' }}>KARMA BUMI</span>
                </h2>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
              {teamMembers.map((member, idx) => (
                <div key={idx} className="hover-card" style={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  borderRadius: '16px',
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.5rem'
                }}>
                  <div style={{
                    width: '100%',
                    aspectRatio: '1 / 1',
                    background: 'rgba(255,255,255,0.03)',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px dashed rgba(29, 255, 140, 0.2)'
                  }}>
                    <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                      <Camera size={32} style={{ margin: '0 auto 0.5rem' }} />
                      <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>PHOTO AREA</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl text-[#203028] tracking-tight mb-1">{member.name}</h3>
                    <p className="accent" style={{ fontSize: '0.875rem', fontWeight: 600, letterSpacing: '0.05em', marginBottom: '1rem', color: 'var(--green-glow)' }}>
                      {member.role.toUpperCase()}
                    </p>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1.5rem' }}>
                      {member.desc}
                    </p>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {member.skills.map((skill, sIdx) => (
                        <span key={sIdx} style={{
                          fontSize: '0.75rem',
                          padding: '0.25rem 0.75rem',
                          background: 'rgba(29, 255, 140, 0.05)',
                          border: '1px solid rgba(29, 255, 140, 0.2)',
                          color: 'var(--green-glow)',
                          borderRadius: '20px'
                        }}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '4rem',
            alignItems: 'start'
          }}>

            <div className="animate-float">
              <div className="panel-kicker mb-3" style={{ color: 'var(--green-glow)' }}>
                <span style={{ backgroundColor: 'var(--green-glow)' }} /> HUBUNGI KAMI
              </div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#203028] leading-[1.1] tracking-tight uppercase mb-4">
                Punya<br />Pertanyaan<br /><span className="accent" style={{ color: 'var(--amber-sin)' }}>atau Saran?</span>
              </h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '2.5rem' }}>
                Kami senang mendengar dari kamu. Sampaikan laporan bug, saran fitur, atau sekadar menyapa kami. Kami akan merespons pesanmu dalam waktu 1×24 jam.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div className="category-option hover-card" style={{ cursor: 'default', background: 'transparent', border: 'none', padding: 0 }}>
                  <span className="category-number" style={{ background: 'rgba(29, 255, 140, 0.1)', color: 'var(--green-glow)' }}><Mail size={16} /></span>
                  <span className="category-copy">
                    <small style={{ color: 'var(--text-muted)' }}>EMAIL</small>
                    <strong className="accent" style={{ color: 'var(--green-glow)' }}>contact@karmabumi.id</strong>
                  </span>
                </div>
                <div className="category-option hover-card" style={{ cursor: 'default', background: 'transparent', border: 'none', padding: 0 }}>
                  <span className="category-number" style={{ background: 'rgba(29, 255, 140, 0.1)', color: 'var(--green-glow)' }}><MapPin size={16} /></span>
                  <span className="category-copy">
                    <small style={{ color: 'var(--text-muted)' }}>LOKASI</small>
                    <strong style={{ color: 'var(--text-primary)' }}>Indonesia ID</strong>
                  </span>
                </div>
                <div className="category-option hover-card" style={{ cursor: 'default', background: 'transparent', border: 'none', padding: 0 }}>
                  <span className="category-number" style={{ background: 'rgba(29, 255, 140, 0.1)', color: 'var(--green-glow)' }}><Clock size={16} /></span>
                  <span className="category-copy">
                    <small style={{ color: 'var(--text-muted)' }}>JAM RESPONS</small>
                    <strong style={{ color: 'var(--text-primary)' }}>Senin–Jumat, 08:00–17:00 WIB</strong>
                  </span>
                </div>
              </div>
            </div>

            <div className="pulse-card" style={{
              background: 'rgba(15, 22, 18, 0.6)',
              border: '1px solid rgba(29, 255, 140, 0.15)',
              borderRadius: '16px',
              padding: '2.5rem'
            }}>
              <form className="auth-form" onSubmit={(e) => e.preventDefault()} noValidate style={{ margin: 0 }}>
                <div className="auth-fields">

                  <div className="auth-field">
                    <label htmlFor="nama" style={{ color: 'var(--text-secondary)' }}>NAMA LENGKAP</label>
                    <div className="auth-input-wrap">
                      <input id="nama" type="text" style={{ color: 'var(--text-primary)' }} />
                    </div>
                  </div>

                  <div className="auth-field">
                    <label htmlFor="email" style={{ color: 'var(--text-secondary)' }}>EMAIL</label>
                    <div className="auth-input-wrap">
                      <input id="email" type="email" style={{ color: 'var(--text-primary)' }} />
                    </div>
                  </div>

                  <div className="auth-field">
                    <label htmlFor="topik" style={{ color: 'var(--text-secondary)' }}>TOPIK</label>
                    <div className="auth-input-wrap">
                      <input id="topik" type="topik" style={{ color: 'var(--text-primary)' }} />
                    </div>
                  </div>

                  <div className="auth-field">
                    <label htmlFor="pesan" style={{ color: 'var(--text-secondary)' }}>PESAN</label>
                    <div className="auth-input-wrap" style={{ height: 'auto', padding: '12px' }}>
                      <textarea id="pesan" rows={4} placeholder="Tulis pesan kamu di sini..." style={{
                        background: 'transparent',
                        color: 'var(--text-primary)',
                        border: 'none',
                        width: '100%',
                        outline: 'none',
                        resize: 'none',
                        fontFamily: 'inherit'
                      }} />
                    </div>
                  </div>

                </div>

                <button type="submit" className="auth-submit" style={{ marginTop: '2rem', width: '100%', background: 'rgba(29, 255, 140, 0.1)', color: 'var(--green-glow)', borderColor: 'var(--green-glow)' }}>
                  <span>KIRIM PESAN</span>
                  <ArrowRight size={17} />
                </button>
              </form>
            </div>

          </section>

          <section className="animate-float" style={{
            width: '100%',
            backgroundColor: 'rgba(15, 22, 18, 0.6)',
            borderRadius: '16px',
            padding: '3rem',
            position: 'relative',
            border: '1px solid rgba(29, 255, 140, 0.15)',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
          }}>
            <div className="accent" style={{
              position: 'absolute',
              left: 0,
              top: '2.5rem',
              bottom: '2.5rem',
              width: '4px',
              backgroundColor: 'var(--amber-sin)',
              borderTopRightRadius: '4px',
              borderBottomRightRadius: '4px',
              boxShadow: '0 0 10px var(--amber-sin)'
            }} />

            <div className="accent" style={{ marginBottom: '1.5rem', opacity: 0.5, color: 'var(--amber-sin)' }}>
              <Quote size={32} />
            </div>

            <h3 className="font-body text-base sm:text-xl md:text-2xl font-medium text-[#203028] leading-relaxed mb-8">
              Kepedulian tanpa aksi nyata hanyalah <span className="accent italic text-[#d4880a] font-semibold">rasa bersalah yang tertunda.</span> Jangan tunggu sampai bumi tak lagi mampu menopang kita. <span className="accent font-bold text-[#34735a]">Saatnya beraksi</span> dan ubah pengakuanmu menjadi langkah pemulihan hari ini.
            </h3>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '2rem'
            }}>
              <p className="text-xs sm:text-sm font-mono font-bold tracking-wider text-[#385244] uppercase">
                — TIM KARMA BUMI
              </p>

              <a className="app-primary-action btn-primary" href="/confess" style={{ margin: 0, textDecoration: 'none', background: 'rgba(29, 255, 140, 0.1)', color: 'var(--green-glow)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Plus size={16} /> MULAI PENGAKUAN</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </section>

        </div>
      </div>
      <AnimatedFooter />
    </main>
  );
}