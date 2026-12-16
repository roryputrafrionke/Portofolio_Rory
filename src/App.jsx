import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Phone,
  Sun,
  X,
} from 'lucide-react';
import { COMPETENCIES, PRINCIPLES, PROFILE, PROJECTS } from './data/portfolio';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('rpf_theme_v2');
      if (saved === 'light' || saved === 'dark') return saved;
      return 'light';
    } catch {
      return 'light';
    }
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [cardSlides, setCardSlides] = useState({});
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalSlide, setModalSlide] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const touchStartX = React.useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('rpf_theme_v2', theme);
    } catch {}
  }, [theme]);

  // Smooth scroll progress bar at bottom of sticky header
  useEffect(() => {
    let raf = 0;
    const updateProgress = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / max) * 100)));
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(updateProgress);
    };
    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Subtle staggered scroll reveal for editorial sections
  useEffect(() => {
    const nodes = document.querySelectorAll('.ed-reveal');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -10px 0px' }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [activeFilter]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedProject]);

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categoryKey === activeFilter);

  const getSlide = (projectId) => cardSlides[projectId] || 0;

  const setSlide = (projectId, nextIdx) => {
    setCardSlides((prev) => ({ ...prev, [projectId]: nextIdx }));
  };

  // Support natural finger swipe left/right on mobile galleries
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches?.[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e, onPrev, onNext) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches?.[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(diff) > 38) {
      if (diff > 0) onNext();
      else onPrev();
    }
  };

  const openModal = (project, idx = 0) => {
    setSelectedProject(project);
    setModalSlide(idx);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const navItems = [
    { href: '#proyek', label: 'Proyek' },
    { href: '#kompetensi', label: 'Kompetensi' },
    { href: '#pendekatan', label: 'Pendekatan' },
    { href: '#kontak', label: 'Kontak' },
  ];

  return (
    <div>
      {/* HEADER */}
      <header className="site-header">
        <div
          className="scroll-progress-bar"
          style={{ width: `${scrollProgress}%` }}
          aria-hidden="true"
        />
        <div className="wrap header-inner">
          <a href="#beranda" className="site-brand">
            {PROFILE.name}
          </a>

          <nav className="site-nav" aria-label="Navigasi Utama">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-tools">
            <button
              type="button"
              className="tool-btn"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              aria-label={theme === 'dark' ? 'Aktifkan Mode Krem Terang' : 'Aktifkan Mode Gelap'}
              title={theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <button
              type="button"
              className="tool-btn nav-toggle"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Menu Navigasi"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <nav className={`mobile-nav ${mobileMenuOpen ? 'is-open' : ''}`} aria-label="Navigasi Mobile">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMobileMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section id="beranda" className="hero-sec">
          <div className="wrap hero-intro-grid">
            <div className="hero-intro-text">
              <div className="hero-eyebrow hero-enter hero-enter-1">
                <span>{PROFILE.role}</span>
                <span className="hero-eyebrow-sep">/</span>
                <span>{PROFILE.location}</span>
              </div>

              <h1 className="hero-heading hero-enter hero-enter-2">{PROFILE.heroGreeting}</h1>

              <div className="hero-lead-group hero-enter hero-enter-3">
                {PROFILE.heroParagraphs.map((paragraph, i) => (
                  <p key={i} className="hero-lead">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="hero-links hero-enter hero-enter-3" style={{ marginTop: 26 }}>
                <a href="#proyek" className="cta-solid">
                  Jelajahi Proyek
                  <ArrowUpRight size={17} />
                </a>

                <div className="inline-socials">
                  <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                    <Linkedin size={15} />
                    LinkedIn
                  </a>
                  <a href={PROFILE.instagram} target="_blank" rel="noopener noreferrer">
                    <Instagram size={15} />
                    {PROFILE.instagramHandle}
                  </a>
                  <a href={PROFILE.phoneHref}>
                    <Phone size={15} />
                    {PROFILE.phone}
                  </a>
                  <a href="#kontak">
                    <Mail size={15} />
                    Email
                  </a>
                </div>
              </div>
            </div>

            <div className="hero-photo-col hero-enter hero-enter-2">
              <div className="hero-photo-frame">
                {!photoFailed ? (
                  <img
                    src={PROFILE.photo}
                    alt={`Foto profil ${PROFILE.name}`}
                    className="hero-photo-img"
                    onError={() => setPhotoFailed(true)}
                  />
                ) : (
                  <div className="hero-photo-placeholder">
                    <span className="hero-photo-initials">{PROFILE.initials}</span>
                    <span className="hero-photo-hint">Foto Profil {PROFILE.name}</span>
                    <span className="hero-photo-path mono">public/profile.jpg</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="proyek" className="ed-section">
          <div className="wrap">
            <div className="ed-sec-head">
              <div>
                <span className="ed-label">Portofolio Pilihan</span>
                <h2 className="ed-title">Proyek &amp; Dokumentasi Karya</h2>
              </div>

              <div className="text-tabs" role="tablist" aria-label="Filter kategori proyek">
                {[
                  { key: 'all', label: 'Semua' },
                  { key: 'web', label: 'Web Development' },
                  { key: 'qa', label: 'QA Automation' },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={activeFilter === tab.key}
                    className={`text-tab ${activeFilter === tab.key ? 'is-active' : ''}`}
                    onClick={() => setActiveFilter(tab.key)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="work-list">
              {filteredProjects.map((project, index) => {
                const currentIdx = getSlide(project.id);
                const total = project.gallery.length;
                const activeImg = project.gallery[currentIdx] || project.gallery[0];

                return (
                  <article
                    key={project.id}
                    className="work-row ed-reveal"
                    style={{ transitionDelay: `${index * 70}ms` }}
                  >
                    {/* Header & Details first so visitors read the title before the gallery */}
                    <div className="work-info">
                      <div className="work-index-line">
                        <span>{String(index + 1).padStart(2, '0')}</span>
                        <span>/</span>
                        <span>{project.category}</span>
                        <span>/</span>
                        <span>{project.year}</span>
                      </div>

                      <h3 className="work-title">{project.title}</h3>
                      <div className="work-org">{project.organization}</div>
                      <p className="work-desc">{project.shortDescription}</p>

                      <div className="work-stack-line">{project.stack.join(' · ')}</div>

                      <div className="work-actions">
                        <button
                          type="button"
                          className="btn-outline"
                          onClick={() => openModal(project, currentIdx)}
                        >
                          Baca Studi Kasus Lengkap
                          <ArrowUpRight size={15} />
                        </button>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link-action"
                          >
                            Kunjungi Situs
                            <ExternalLink size={14} />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Smooth Horizontal Sliding Multi-Image Carousel */}
                    <div className="work-media">
                      <div
                        className="work-stage"
                        onTouchStart={handleTouchStart}
                        onTouchEnd={(e) =>
                          handleTouchEnd(
                            e,
                            () => setSlide(project.id, currentIdx === 0 ? total - 1 : currentIdx - 1),
                            () => setSlide(project.id, currentIdx === total - 1 ? 0 : currentIdx + 1)
                          )
                        }
                      >
                        <div
                          className="work-slider-track"
                          style={{ transform: `translate3d(-${currentIdx * 100}%, 0, 0)` }}
                        >
                          {project.gallery.map((img, slideIdx) => (
                            <div key={img.src} className="work-slide">
                              <img
                                src={img.src}
                                alt={`${project.title} ${slideIdx + 1}`}
                                loading="lazy"
                              />
                            </div>
                          ))}
                        </div>
                        {total > 1 && (
                          <>
                            <button
                              type="button"
                              className="stage-arrow stage-arrow--prev"
                              aria-label={`Gambar sebelumnya untuk ${project.title}`}
                              onClick={() => setSlide(project.id, currentIdx === 0 ? total - 1 : currentIdx - 1)}
                            >
                              <ChevronLeft size={17} />
                            </button>
                            <button
                              type="button"
                              className="stage-arrow stage-arrow--next"
                              aria-label={`Gambar berikutnya untuk ${project.title}`}
                              onClick={() => setSlide(project.id, currentIdx === total - 1 ? 0 : currentIdx + 1)}
                            >
                              <ChevronRight size={17} />
                            </button>
                            <span className="stage-count">
                              {currentIdx + 1} / {total}
                            </span>
                          </>
                        )}
                      </div>

                      <div className="work-thumbs">
                        {project.gallery.map((img, imgIdx) => (
                          <button
                            key={img.src}
                            type="button"
                            className={`work-thumb-btn ${imgIdx === currentIdx ? 'is-active' : ''}`}
                            aria-label={`Tampilkan gambar ${imgIdx + 1} dari ${project.title}`}
                            onClick={() => setSlide(project.id, imgIdx)}
                          >
                            <img src={img.src} alt={`${project.title} ${imgIdx + 1}`} loading="lazy" />
                          </button>
                        ))}
                      </div>

                      <p className="work-caption">{activeImg.caption}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* COMPETENCIES */}
        <section id="kompetensi" className="ed-section">
          <div className="wrap">
            <div className="ed-sec-head">
              <div>
                <span className="ed-label">Kompetensi Teknis</span>
                <h2 className="ed-title">Bidang Keahlian</h2>
              </div>
            </div>

            <div className="index-list">
              {COMPETENCIES.map((item, idx) => (
                <article
                  key={item.id}
                  className="index-row ed-reveal"
                  style={{ transitionDelay: `${idx * 65}ms` }}
                >
                  <div>
                    <span className="index-left-kicker">{item.area}</span>
                    <h3 className="index-left-title">{item.title}</h3>
                  </div>
                  <div>
                    <p className="index-right-desc">{item.description}</p>
                    <div className="index-right-tools">{item.tools.join(' · ')}</div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* APPROACH */}
        <section id="pendekatan" className="ed-section">
          <div className="wrap">
            <div className="ed-sec-head">
              <div>
                <span className="ed-label">Standar Kerja</span>
                <h2 className="ed-title">Prinsip Rekayasa</h2>
              </div>
            </div>

            <div className="principles-row">
              {PRINCIPLES.map((p, idx) => (
                <article
                  key={p.code}
                  className="principle-item ed-reveal"
                  style={{ transitionDelay: `${idx * 80}ms` }}
                >
                  <span className="principle-num">{p.code}</span>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="kontak" className="ed-section">
          <div className="wrap contact-grid ed-reveal">
            <div>
              <span className="ed-label">Korespondensi</span>
              <h2 className="ed-title" style={{ marginBottom: 14 }}>
                Terbuka untuk Diskusi Proyek &amp; Peluang Profesional
              </h2>
              <p className="index-right-desc" style={{ maxWidth: '48ch' }}>
                Silakan hubungi saya melalui LinkedIn, Instagram, atau surat elektronik untuk berdiskusi mengenai pengembangan aplikasi web maupun implementasi automasi pengujian perangkat lunak.
              </p>
            </div>

            <div className="contact-list">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-row"
              >
                <span className="contact-row-main">
                  <Linkedin size={18} />
                  <span>
                    LinkedIn
                    <span className="contact-row-sub">linkedin.com/in/roryputrafrionke</span>
                  </span>
                </span>
                <ArrowUpRight size={17} />
              </a>

              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-row"
              >
                <span className="contact-row-main">
                  <Instagram size={18} />
                  <span>
                    Instagram
                    <span className="contact-row-sub">{PROFILE.instagramHandle}</span>
                  </span>
                </span>
                <ArrowUpRight size={17} />
              </a>

              <button type="button" className="contact-row" onClick={handleCopyEmail}>
                <span className="contact-row-main">
                  <Mail size={18} />
                  <span>
                    {copiedEmail ? 'Email Tersalin' : 'Email'}
                    <span className="contact-row-sub">{PROFILE.email}</span>
                  </span>
                </span>
                {copiedEmail ? <Check size={17} /> : <Copy size={17} />}
              </button>

              <a
                href={PROFILE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-row"
              >
                <span className="contact-row-main">
                  <Phone size={18} />
                  <span>
                    Telepon / WhatsApp
                    <span className="contact-row-sub">{PROFILE.phone}</span>
                  </span>
                </span>
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="wrap footer-row">
          <span>&copy; {new Date().getFullYear()} {PROFILE.name}</span>
          <span className="mono">{PROFILE.role}</span>
        </div>
      </footer>

      {/* CASE STUDY MODAL */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <button
            type="button"
            className="modal-dismiss-layer"
            aria-label="Tutup detail studi kasus"
            onClick={() => setSelectedProject(null)}
          />
          <section className="modal-panel">
            <div className="modal-head">
              <div>
                <div className="work-index-line" style={{ marginBottom: 6 }}>
                  <span>{selectedProject.category}</span>
                  <span>/</span>
                  <span>{selectedProject.year}</span>
                </div>
                <h3 id="modal-project-title" className="work-title">
                  {selectedProject.title}
                </h3>
                <div className="work-org" style={{ marginTop: 4 }}>
                  {selectedProject.organization} · {selectedProject.role}
                </div>
              </div>
              <button
                type="button"
                className="tool-btn"
                onClick={() => setSelectedProject(null)}
                aria-label="Tutup dialog"
              >
                <X size={18} />
              </button>
            </div>

            {selectedProject.gallery?.length > 0 && (
              <div className="work-media" style={{ marginBottom: 18 }}>
                <div
                  className="work-stage"
                  onTouchStart={handleTouchStart}
                  onTouchEnd={(e) =>
                    handleTouchEnd(
                      e,
                      () =>
                        setModalSlide((prev) =>
                          prev === 0 ? selectedProject.gallery.length - 1 : prev - 1
                        ),
                      () =>
                        setModalSlide((prev) =>
                          prev === selectedProject.gallery.length - 1 ? 0 : prev + 1
                        )
                    )
                  }
                >
                  <div
                    className="work-slider-track"
                    style={{ transform: `translate3d(-${modalSlide * 100}%, 0, 0)` }}
                  >
                    {selectedProject.gallery.map((img, idx) => (
                      <div key={img.src} className="work-slide">
                        <img src={img.src} alt={`${selectedProject.title} ${idx + 1}`} />
                      </div>
                    ))}
                  </div>
                  {selectedProject.gallery.length > 1 && (
                    <>
                      <button
                        type="button"
                        className="stage-arrow stage-arrow--prev"
                        aria-label="Gambar sebelumnya"
                        onClick={() =>
                          setModalSlide((prev) =>
                            prev === 0 ? selectedProject.gallery.length - 1 : prev - 1
                          )
                        }
                      >
                        <ChevronLeft size={17} />
                      </button>
                      <button
                        type="button"
                        className="stage-arrow stage-arrow--next"
                        aria-label="Gambar berikutnya"
                        onClick={() =>
                          setModalSlide((prev) =>
                            prev === selectedProject.gallery.length - 1 ? 0 : prev + 1
                          )
                        }
                      >
                        <ChevronRight size={17} />
                      </button>
                      <span className="stage-count">
                        {modalSlide + 1} / {selectedProject.gallery.length}
                      </span>
                    </>
                  )}
                </div>
                <div className="work-thumbs">
                  {selectedProject.gallery.map((img, idx) => (
                    <button
                      key={img.src}
                      type="button"
                      className={`work-thumb-btn ${idx === modalSlide ? 'is-active' : ''}`}
                      aria-label={`Pilih gambar ${idx + 1}`}
                      onClick={() => setModalSlide(idx)}
                    >
                      <img src={img.src} alt={`Pratinjau ${idx + 1}`} />
                    </button>
                  ))}
                </div>
                <p className="work-caption">{selectedProject.gallery[modalSlide]?.caption}</p>
              </div>
            )}

            <span className="modal-sec-label">Ringkasan</span>
            <p className="index-right-desc">{selectedProject.overview}</p>

            <span className="modal-sec-label">Kontribusi Teknis</span>
            <ul className="modal-ul">
              {selectedProject.contributions.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>

            <span className="modal-sec-label">Teknologi</span>
            <div className="work-stack-line">{selectedProject.stack.join(' · ')}</div>

            <div className="modal-impact">
              <strong>Dampak:</strong> {selectedProject.impact}
            </div>

            <div className="work-actions" style={{ justifyContent: 'flex-end', marginTop: 22 }}>
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-solid"
                >
                  Kunjungi Situs
                  <ExternalLink size={15} />
                </a>
              )}
              <button
                type="button"
                className="btn-outline"
                onClick={() => setSelectedProject(null)}
              >
                Tutup
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
