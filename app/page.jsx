import site from '../content/site.json';
import { Reveal, Spotlight } from '../components/Fx';
import { Footer, Section, ext } from '../components/ui';
import {
  CertificateGallery,
  CopyEmailButton,
  Navbar,
  ProjectsShowcase,
} from '../components/Interactive';
import {
  IconArrowRight,
  IconAward,
  IconDownload,
  IconExternal,
  IconGitHub,
  IconLinkedIn,
  IconMail,
  SkillIcon,
} from '../components/Icons';

function LinkIcon({ label }) {
  const lower = label.toLowerCase();
  if (lower.includes('github')) return <IconGitHub size={18} />;
  if (lower.includes('linkedin')) return <IconLinkedIn size={18} />;
  return <IconMail size={18} />;
}

export default function Home() {
  const aboutParagraphs = Array.isArray(site.about) ? site.about : [site.about];

  return (
    <>
      <div className="ambient-bg" aria-hidden="true" />
      <Navbar home={true} cvUrl={site.cv} />

      <main className="wrap">
        <section className="hero" id="beranda">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="hero-status-row">
                <span className="status-pill">
                  <span className="pulse-dot" aria-hidden="true" />
                  <span>{site.status}</span>
                </span>
                {site.location && <span className="loc-tag">{site.location}</span>}
              </div>

              <h1 className="hero-name">{site.name}</h1>
              <p className="hero-role">{site.role}</p>
              <p className="hero-lead">{site.tagline}</p>

              <div className="hero-cta">
                <a className="btn primary" href="#proyek">
                  <span>Lihat Proyek</span>
                  <IconArrowRight size={16} />
                </a>
                <a className="btn ghost" href={site.cv} download>
                  <IconDownload size={16} />
                  <span>Unduh CV</span>
                </a>
                <CopyEmailButton email={site.email} />
              </div>

              <div className="hero-socials" aria-label="Tautan profil profesional">
                {site.links.map((l) => (
                  <a key={l.url} href={l.url} className="social-pill" {...ext(l.url)}>
                    <LinkIcon label={l.label} />
                    <span>{l.label}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="hero-portrait-col">
              <Spotlight className="surface portrait-card">
                <div className="portrait-frame">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={site.photo} alt={`Foto profil ${site.name}`} />
                  <div className="portrait-overlay">
                    <div>
                      <span className="portrait-univ">Universitas Brawijaya</span>
                      <span className="portrait-prog">D3 Teknologi Informasi</span>
                    </div>
                    <span className="portrait-gpa">IPK 3,94</span>
                  </div>
                </div>
              </Spotlight>
            </div>
          </div>

          {site.metrics?.length > 0 && (
            <div className="metrics-bar surface">
              {site.metrics.map((m) => (
                <div key={m.label} className="metric-item">
                  <strong className="metric-val">{m.value}</strong>
                  <span className="metric-lbl">{m.label}</span>
                  <span className="metric-sub">{m.sub}</span>
                </div>
              ))}
            </div>
          )}
        </section>

        <Section
          id="proyek"
          kicker="01 / KARYA TERPILIH"
          title="Proyek & Studi Kasus"
          subtitle="Setiap proyek dilengkapi ringkasan masalah, arsitektur sistem, peran nyata, dan tautan repositori atau demo."
        >
          <ProjectsShowcase projects={site.projects} />
        </Section>

        <Section
          id="skill"
          kicker="02 / KAPABILITAS"
          title="Keahlian Teknis & Cara Kerja"
          subtitle="Kombinasi pengembangan full-stack, sistem keamanan AI berbasis Rust/Linux, dan kepemimpinan tim berbasis bukti."
        >
          <div className="skill-group-head">
            <h3 className="sub-heading">Hard Skill</h3>
          </div>
          <div className="hard-grid">
            {site.skills.hard.map((s, i) => (
              <Reveal key={s.group} delay={i * 50}>
                <Spotlight className="surface skill-card">
                  <div className="skill-card-head">
                    <span className="icon-box">
                      <SkillIcon name={s.icon} size={18} />
                    </span>
                    <h4>{s.group}</h4>
                  </div>
                  <div className="chips">
                    {s.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </Spotlight>
              </Reveal>
            ))}
          </div>

          <div className="skill-group-head">
            <h3 className="sub-heading">Soft Skill Berbasis Bukti</h3>
          </div>
          <div className="soft-grid">
            {site.skills.soft.map((s, i) => (
              <Reveal key={s.title} delay={i * 40}>
                <Spotlight className="surface soft-card">
                  <h4>{s.title}</h4>
                  <p className="muted">{s.proof}</p>
                </Spotlight>
              </Reveal>
            ))}
          </div>
        </Section>

        {site.certifications?.length > 0 && (
          <Section
            id="sertifikat"
            kicker="03 / KREDENSIAL"
            title="Sertifikat Aktif"
            subtitle="Klik gambar untuk memperbesar pratinjau sertifikat atau buka tautan verifikasi resmi."
          >
            <CertificateGallery items={site.certifications} />
          </Section>
        )}

        {site.achievements?.length > 0 && (
          <Section
            id="pencapaian"
            kicker="04 / REKAM JEJAK"
            title="Pencapaian Non-Sertifikat"
          >
            <div className="ach-grid">
              {site.achievements.map((a, i) => (
                <Reveal key={a.title} delay={i * 50}>
                  <Spotlight className="surface ach-card">
                    <div className="ach-top">
                      <span className="badge">{a.tag}</span>
                      <span className="ach-icon" aria-hidden="true">
                        <IconAward size={16} />
                      </span>
                    </div>
                    <h3>{a.title}</h3>
                    <p className="muted">{a.detail}</p>
                  </Spotlight>
                </Reveal>
              ))}
            </div>
          </Section>
        )}

        {site.education?.length > 0 && (
          <Section
            id="pendidikan"
            kicker="05 / AKADEMIK"
            title="Pendidikan & Progres Nilai"
          >
            <div className="edu-list">
              {site.education.map((e) => (
                <Reveal key={e.school + e.degree}>
                  <Spotlight className="surface edu-card">
                    <div className="edu-main">
                      <div className="edu-top">
                        <div>
                          <span className="badge badge-emerald">{e.period}</span>
                          <h3>{e.school}</h3>
                          <p className="edu-degree">{e.degree}</p>
                        </div>
                        {e.gpa && (
                          <div className="gpa-box">
                            <span className="gpa-label">IPK KUMULATIF</span>
                            <div className="gpa-val">
                              <strong>{e.gpa}</strong>
                              <span>/ {e.gpaScale || '4,00'}</span>
                            </div>
                          </div>
                        )}
                      </div>

                      {e.notes?.length > 0 && (
                        <ul className="bullet-list">
                          {e.notes.map((n) => (
                            <li key={n}>{n}</li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {e.semesters?.length > 0 && (
                      <div className="edu-semesters">
                        <span className="sem-heading">PROGRES IP PER SEMESTER</span>
                        {e.semesters.map((sem) => {
                          const pct = Math.min(100, Math.round((sem.ip / 4) * 100));
                          return (
                            <div key={sem.label} className="sem-row">
                              <div className="sem-meta">
                                <div>
                                  <b>{sem.label}</b>
                                  <span>{sem.period} · {sem.sks} SKS ({sem.courses})</span>
                                </div>
                                <strong>{sem.ip.toFixed(2).replace('.', ',')}</strong>
                              </div>
                              <div className="sem-track" aria-hidden="true">
                                <div className="sem-fill" style={{ width: `${pct}%` }} />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </Spotlight>
                </Reveal>
              ))}
            </div>
          </Section>
        )}

        <Section
          id="tentang"
          kicker="06 / PROFIL"
          title="Tentang & Prinsip Kerja"
        >
          <div className="about-grid">
            <Reveal className="surface about-card">
              <div className="about-prose">
                {aboutParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
              {site.facts?.length > 0 && (
                <ul className="facts-list">
                  {site.facts.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              )}
            </Reveal>

            <div className="principles-col">
              {site.principles?.map((pr, i) => (
                <Reveal key={pr.title} delay={i * 50}>
                  <Spotlight className="surface principle-card">
                    <span className="principle-num">0{i + 1}</span>
                    <div>
                      <h3>{pr.title}</h3>
                      <p className="muted">{pr.desc}</p>
                    </div>
                  </Spotlight>
                </Reveal>
              ))}
            </div>
          </div>
        </Section>

        <Section
          id="kontak"
          kicker="07 / HUBUNGI"
          title="Kontak & Ketersediaan"
        >
          <Reveal>
            <Spotlight className="surface contact-banner">
              <div className="contact-copy">
                <span className="status-pill">
                  <span className="pulse-dot" aria-hidden="true" />
                  <span>{site.status}</span>
                </span>
                <h3>Mari Berdiskusi Tentang Tim &amp; Produk Anda</h3>
                <p className="muted">{site.contactNote}</p>
                <div className="hero-cta">
                  <CopyEmailButton email={site.email} variant="primary" label="Salin Email" />
                  <a href={`mailto:${site.email}`} className="btn ghost">
                    <IconMail size={16} />
                    <span>Kirim Email</span>
                  </a>
                  <a href={site.cv} download className="btn ghost">
                    <IconDownload size={16} />
                    <span>Unduh CV</span>
                  </a>
                </div>
              </div>

              <div className="contact-cards">
                {site.links.map((l) => (
                  <a key={l.url} href={l.url} className="contact-item" {...ext(l.url)}>
                    <span className="icon-box">
                      <LinkIcon label={l.label} />
                    </span>
                    <div className="contact-item-text">
                      <b>{l.label}</b>
                      <span>{l.text || l.url.replace(/^https?:\/\//, '')}</span>
                    </div>
                    <IconExternal size={15} />
                  </a>
                ))}
              </div>
            </Spotlight>
          </Reveal>
        </Section>
      </main>

      <Footer name={site.name} />
    </>
  );
}
