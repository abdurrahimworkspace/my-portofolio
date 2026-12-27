'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Spotlight } from './Fx';
import { ProjectVisual } from './ProjectVisual';
import {
  IconArrowLeft,
  IconArrowRight,
  IconCheck,
  IconClose,
  IconCopy,
  IconDownload,
  IconExternal,
  IconMenu,
  IconZoom,
} from './Icons';

const NAV_ITEMS = [
  ['proyek', 'Proyek'],
  ['skill', 'Keahlian'],
  ['sertifikat', 'Sertifikat'],
  ['pendidikan', 'Pendidikan'],
  ['tentang', 'Tentang'],
];

const extProps = (url) => (url.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {});

export function Navbar({ home = true, cvUrl = '/CV_Abdurrahim.pdf' }) {
  const [active, setActive] = useState('proyek');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!home) return;
    const ids = ['proyek', 'skill', 'sertifikat', 'pencapaian', 'pendidikan', 'tentang', 'kontak'];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === 'undefined') return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.4] }
    );

    sections.forEach((sec) => io.observe(sec));
    return () => io.disconnect();
  }, [home]);

  const base = home ? '' : '/';

  return (
    <header className="site-header">
      <div className="nav-inner">
        <div className="nav-left">
          <Link href="/" className="brand" aria-label="Beranda Abdurrahim">
            <span className="brand-dot" aria-hidden="true" />
            <span>abdurrahim<span className="brand-accent">.</span></span>
          </Link>
          {!home && (
            <Link href="/#proyek" className="nav-back">
              <IconArrowLeft size={14} />
              <span>Semua Proyek</span>
            </Link>
          )}
        </div>

        <nav className="nav-links" aria-label="Navigasi utama">
          {NAV_ITEMS.map(([id, label]) => (
            <a
              key={id}
              href={`${base}#${id}`}
              className={home && active === id ? 'active' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="btn-sm ghost" href={cvUrl} download>
            <IconDownload size={14} />
            <span>CV</span>
          </a>
          <a className="btn-sm primary" href={`${base}#kontak`}>
            Kontak
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <IconClose size={18} /> : <IconMenu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="nav-drawer" role="dialog" aria-label="Menu navigasi">
          {NAV_ITEMS.map(([id, label]) => (
            <a key={id} href={`${base}#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a href={`${base}#pencapaian`} onClick={() => setOpen(false)}>
            Pencapaian
          </a>
          <a href={`${base}#kontak`} onClick={() => setOpen(false)}>
            Kontak
          </a>
          <a href={cvUrl} download onClick={() => setOpen(false)}>
            Unduh CV (PDF)
          </a>
        </div>
      )}
    </header>
  );
}

export function CopyEmailButton({ email, variant = 'ghost', className = '', label = 'Salin Email' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const area = document.createElement('textarea');
        area.value = email;
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        document.body.removeChild(area);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`btn ${variant} ${copied ? 'copied' : ''} ${className}`.trim()}
      aria-live="polite"
    >
      {copied ? <IconCheck size={16} /> : <IconCopy size={16} />}
      <span>{copied ? 'Email Tersalin' : label}</span>
    </button>
  );
}

export function ProjectsShowcase({ projects }) {
  const [filter, setFilter] = useState('Semua');
  const featured = projects.find((p) => p.featured);
  const others = projects.filter((p) => !p.featured);
  const categories = ['Semua', ...Array.from(new Set(others.map((p) => p.category).filter(Boolean)))];
  const visible = filter === 'Semua' ? others : others.filter((p) => p.category === filter);

  return (
    <div className="showcase">
      {featured && (
        <Spotlight className="surface flagship">
          <div className="flagship-info">
            <div className="card-badges">
              <span className="badge badge-violet">{featured.label}</span>
              {featured.status && <span className="badge badge-emerald">{featured.status}</span>}
            </div>
            <h3 className="flagship-title">{featured.title}</h3>
            <p className="flagship-summary">{featured.summary}</p>
            {featured.highlights?.length > 0 && (
              <ul className="flagship-list">
                {featured.highlights.slice(0, 3).map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            )}
            {featured.metrics?.length > 0 && (
              <div className="flagship-metrics">
                {featured.metrics.map((m) => (
                  <div key={m.label}>
                    <b>{m.value}</b>
                    <span>{m.label}</span>
                  </div>
                ))}
              </div>
            )}
            <div className="chips">
              {featured.stack.slice(0, 6).map((s) => (
                <span key={s}>{s}</span>
              ))}
              {featured.stack.length > 6 && <span>+{featured.stack.length - 6}</span>}
            </div>
            <div className="flagship-actions">
              <Link href={`/proyek/${featured.slug}`} className="btn primary">
                <span>Baca Studi Kasus</span>
                <IconArrowRight size={16} />
              </Link>
              {featured.links?.map((l) => (
                <a key={l.url} href={l.url} className="btn ghost" {...extProps(l.url)}>
                  <span>{l.label}</span>
                  <IconExternal size={15} />
                </a>
              ))}
            </div>
          </div>

          <Link href={`/proyek/${featured.slug}`} className="flagship-visual" aria-label={`Lihat studi kasus ${featured.title}`}>
            <ProjectVisual project={featured} variant="featured" />
          </Link>
        </Spotlight>
      )}

      <div className="filter-bar" role="tablist" aria-label="Filter kategori proyek">
        {categories.map((cat) => {
          const count = cat === 'Semua' ? others.length : others.filter((p) => p.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={filter === cat}
              className={`filter-pill ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              <span>{cat}</span>
              <span className="filter-count">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="proj-grid">
        {visible.map((p) => {
          const hasLive = p.links?.some((l) => l.label.toLowerCase().includes('demo') || l.label.toLowerCase().includes('live'));
          return (
            <Spotlight key={p.slug} className="surface pcard">
              <Link href={`/proyek/${p.slug}`} className="pcard-link" aria-label={`Baca studi kasus ${p.title}`}>
                <ProjectVisual project={p} variant="card" />
                <div className="pcard-body">
                  <div className="card-badges">
                    <span className="badge">{p.label}</span>
                    {hasLive && <span className="badge badge-emerald">● Live</span>}
                  </div>
                  <h3>{p.title}</h3>
                  <p className="muted">{p.summary}</p>
                  {p.highlights?.[0] && <p className="pcard-proof">{p.highlights[0]}</p>}
                  <div className="chips">
                    {p.stack.slice(0, 4).map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                    {p.stack.length > 4 && <span>+{p.stack.length - 4}</span>}
                  </div>
                  <span className="pcard-more">
                    <span>Baca studi kasus</span>
                    <IconArrowRight size={15} />
                  </span>
                </div>
              </Link>
            </Spotlight>
          );
        })}
      </div>
    </div>
  );
}

function LightboxModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.title} onClick={onClose}>
      <div className="lightbox-panel" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-head">
          <div>
            {(item.issuer || item.date) && (
              <span className="lightbox-meta">{[item.issuer, item.date].filter(Boolean).join(' · ')}</span>
            )}
            <h3>{item.title}</h3>
          </div>
          <button type="button" className="lightbox-close" onClick={onClose} aria-label="Tutup pratinjau">
            <IconClose size={18} />
          </button>
        </div>

        <div className="lightbox-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={item.image} alt={item.title} />
        </div>

        <div className="lightbox-foot">
          {item.detail && <p className="muted">{item.detail}</p>}
          <div className="lightbox-actions">
            {item.url && (
              <a href={item.url} className="btn primary" {...extProps(item.url)}>
                <span>Verifikasi Kredensial</span>
                <IconExternal size={15} />
              </a>
            )}
            <a href={item.image} target="_blank" rel="noopener noreferrer" className="btn ghost">
              <span>Buka Gambar Penuh</span>
              <IconExternal size={15} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CertificateGallery({ items }) {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <div className="cert-grid">
        {items.map((c) => (
          <Spotlight key={c.title} className="surface ccard">
            <button
              type="button"
              className="ccard-thumb"
              onClick={() => setSelected(c)}
              aria-label={`Perbesar sertifikat ${c.title}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.image} alt={`Sertifikat ${c.title}`} loading="lazy" />
              <span className="ccard-zoom">
                <IconZoom size={14} />
                <span>Perbesar</span>
              </span>
            </button>

            <div className="ccard-body">
              <div className="card-badges">
                {c.badge && (
                  <span className={`badge ${c.url ? 'badge-emerald' : ''}`}>
                    {c.url ? `✓ ${c.badge}` : c.badge}
                  </span>
                )}
                <span className="cert-date">{c.date}</span>
              </div>
              <h3>{c.title}</h3>
              <p className="cert-issuer">{c.issuer}</p>
              <p className="muted">{c.detail}</p>

              <div className="ccard-actions">
                <button type="button" className="text-btn" onClick={() => setSelected(c)}>
                  <IconZoom size={14} />
                  <span>Lihat Sertifikat</span>
                </button>
                {c.url && (
                  <a href={c.url} className="text-link" {...extProps(c.url)}>
                    <span>Verifikasi</span>
                    <IconExternal size={14} />
                  </a>
                )}
              </div>
            </div>
          </Spotlight>
        ))}
      </div>

      <LightboxModal item={selected} onClose={() => setSelected(null)} />
    </>
  );
}

export function ImageGallery({ images, title }) {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <div className="gallery">
        {images.map((img) => (
          <figure key={img.src} className="surface gitem">
            <button
              type="button"
              className="gitem-btn"
              onClick={() =>
                setSelected({
                  title: img.caption || title,
                  image: img.src,
                  detail: `Tampilan visual proyek ${title}`,
                })
              }
              aria-label={`Perbesar ${img.caption || title}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.src} alt={img.caption || `Tampilan ${title}`} loading="lazy" />
              <span className="ccard-zoom">
                <IconZoom size={14} />
                <span>Perbesar</span>
              </span>
            </button>
            {img.caption && <figcaption className="muted">{img.caption}</figcaption>}
          </figure>
        ))}
      </div>

      <LightboxModal item={selected} onClose={() => setSelected(null)} />
    </>
  );
}
