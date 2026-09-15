import { TreePine, ArrowUp } from "lucide-react";

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer
            style={{
                borderTop: "1px solid rgba(29, 255, 140, 0.15)",
                background: "rgba(10, 16, 13, 0.95)",
                backdropFilter: "blur(12px)",
                paddingTop: "3.5rem",
                paddingBottom: "2rem",
                position: "relative",
                zIndex: 2,
            }}
        >
            <div
                style={{
                    maxWidth: "1100px",
                    margin: "0 auto",
                    padding: "0 1.5rem",
                }}
            >
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                        gap: "2.5rem",
                        marginBottom: "3rem",
                    }}
                >
                    <div style={{ maxWidth: "360px" }}>
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                marginBottom: "1rem",
                            }}
                        >
                            <TreePine size={24} style={{ color: "var(--green-glow)" }} />
                            <span
                                style={{
                                    fontFamily: "var(--font-mono)",
                                    fontSize: "1.35rem",
                                    fontWeight: 700,
                                    color: "#ffffff",
                                    letterSpacing: "0.05em",
                                }}
                            >
                                KARMA<span style={{ color: "var(--green-glow)" }}>BUMI</span>
                            </span>
                        </div>
                        <p
                            style={{
                                fontSize: "0.875rem",
                                color: "var(--text-secondary)",
                                lineHeight: 1.6,
                                marginBottom: "1.25rem",
                            }}
                        >
                            Platform edukasi & aksi pemulihan lingkungan cerdas. Mentransformasi
                            rasa bersalah ekologis menjadi aksi nyata dan terukur.
                        </p>
                        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                            <span
                                style={{
                                    fontSize: "0.75rem",
                                    padding: "0.25rem 0.65rem",
                                    background: "rgba(29, 255, 140, 0.08)",
                                    border: "1px solid rgba(29, 255, 140, 0.25)",
                                    color: "var(--green-glow)",
                                    borderRadius: "20px",
                                }}
                            >
                                🌱 Eco-Action
                            </span>
                            <span
                                style={{
                                    fontSize: "0.75rem",
                                    padding: "0.25rem 0.65rem",
                                    background: "rgba(245, 166, 35, 0.08)",
                                    border: "1px solid rgba(245, 166, 35, 0.25)",
                                    color: "var(--amber-sin)",
                                    borderRadius: "20px",
                                }}
                            >
                                ⚡ AI Proof
                            </span>
                            <span
                                style={{
                                    fontSize: "0.75rem",
                                    padding: "0.25rem 0.65rem",
                                    background: "rgba(29, 255, 140, 0.08)",
                                    border: "1px solid rgba(29, 255, 140, 0.25)",
                                    color: "var(--green-glow)",
                                    borderRadius: "20px",
                                }}
                            >
                                🇮🇩 Indonesia
                            </span>
                        </div>
                    </div>

                    <div>
                        <div
                            style={{
                                fontFamily: "var(--font-mono)",
                                fontSize: "0.8rem",
                                fontWeight: 700,
                                color: "var(--green-glow)",
                                letterSpacing: "0.15em",
                                marginBottom: "1.25rem",
                            }}
                        >
                            NAVIGASI
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                            {[
                                { label: "Home", href: "/" },
                                { label: "Dinding Pengakuan", href: "/confess" },
                                { label: "Kalkulator Karbon", href: "/kalkulator" },
                                { label: "Pohon Digital", href: "/pohon" },
                                { label: "Tentang", href: "/tentang" },
                            ].map((item, i) => (
                                <a
                                    key={i}
                                    href={item.href}
                                    style={{
                                        fontSize: "0.875rem",
                                        color: "var(--text-secondary)",
                                        textDecoration: "none",
                                        transition: "color 0.2s ease",
                                    }}
                                    onMouseEnter={(e) =>
                                        (e.currentTarget.style.color = "var(--green-glow)")
                                    }
                                    onMouseLeave={(e) =>
                                        (e.currentTarget.style.color = "var(--text-secondary)")
                                    }
                                >
                                    {item.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Kolom 3: TENTANG */}
                    <div>
                        <div
                            style={{
                                fontFamily: "var(--font-mono)",
                                fontSize: "0.8rem",
                                fontWeight: 700,
                                color: "var(--green-glow)",
                                letterSpacing: "0.15em",
                                marginBottom: "1.25rem",
                            }}
                        >
                            TENTANG
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                            {[
                                { label: "Visi & Misi", href: "/tentang#visi" },
                                { label: "Tim Pengembang", href: "/tentang#tim" },
                                { label: "Tech Stack", href: "/tentang#tech" },
                                { label: "Fitur Lengkap", href: "/tentang#fitur" },
                            ].map((item, i) => (
                                <a
                                    key={i}
                                    href={item.href}
                                    style={{
                                        fontSize: "0.875rem",
                                        color: "var(--text-secondary)",
                                        textDecoration: "none",
                                        transition: "color 0.2s ease",
                                    }}
                                    onMouseEnter={(e) =>
                                        (e.currentTarget.style.color = "var(--green-glow)")
                                    }
                                    onMouseLeave={(e) =>
                                        (e.currentTarget.style.color = "var(--text-secondary)")
                                    }
                                >
                                    {item.label}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div
                    style={{
                        borderTop: "1px solid rgba(255, 255, 255, 0.06)",
                        paddingTop: "1.5rem",
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "1rem",
                        fontSize: "0.8rem",
                        color: "var(--text-muted)",
                        fontFamily: "var(--font-mono)",
                    }}
                >
                    <div>© 2026 KarmaBumi — Tim Inovator</div>
                    <div style={{ display: "flex", alignItems: "center", gap: "1.25rem" }}>
                        <span>
                            Tema: <strong style={{ color: "var(--green-glow)" }}>ECO-ACTION</strong> — Turn Guilt Into Green Impact.
                        </span>
                        <button
                            onClick={scrollToTop}
                            title="Kembali ke atas"
                            style={{
                                background: "var(--green-glow)",
                                border: "none",
                                borderRadius: "6px",
                                width: "32px",
                                height: "32px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "#0a100d",
                                cursor: "pointer",
                                transition: "opacity 0.2s ease",
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
                            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                        >
                            <ArrowUp size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
}