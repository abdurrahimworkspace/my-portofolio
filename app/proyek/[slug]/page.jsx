import { notFound } from 'next/navigation';
import Link from 'next/link';
import site from '../../../content/site.json';
import { Reveal, Spotlight } from '../../../components/Fx';
import { Footer, ext } from '../../../components/ui';
import { ImageGallery, Navbar } from '../../../components/Interactive';
import { ProjectVisual } from '../../../components/ProjectVisual';
import { IconArrowLeft, IconArrowRight, IconExternal } from '../../../components/Icons';

export const dynamicParams = false;

export function generateStaticParams() {
  return site.projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = site.projects.find((x) => x.slug === slug);
  if (!p) return {};
  const title = `${p.title} — ${site.name}`;
  return {
    title,
    description: p.summary,
    openGraph: { title, description: p.summary, type: 'article', locale: 'id_ID' },
  };
}

function CaseBlock({ title, items }) {
  if (!items?.length) return null;
  return (
    <Reveal className="surface case-block">
      <h2 className="case-title">{title}</h2>
      <ul className="bullet-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </Reveal>
  );
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const idx = site.projects.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();

  const p = site.projects[idx];
  const prev = site.projects[(idx - 1 + site.projects.length) % site.projects.length];
  const next = site.projects[(idx + 1) % site.projects.length];
  const meta = [
    ['Peran', p.role],
    ['Periode', p.period],
    ['Tim / Lisensi', p.team],
    ['Status', p.status],
  ].filter(([, v]) => v);

  return (
    <>
      <div className="ambient-bg" aria-hidden="true" />
      <Navbar home={false} cvUrl={site.cv} />

      <main className="wrap detail">
        <section className="detail-sec">
          <Reveal>
            <Link href="/#proyek" className="crumb">
              <IconArrowLeft size={15} />
              <span>Kembali ke semua proyek</span>
            </Link>

            <div className="card-badges">
              <span className="badge badge-violet">{p.label}</span>
              {p.status && <span className="badge badge-emerald">{p.status}</span>}
            </div>

            <h1 className="detail-title">{p.title}</h1>
            <p className="detail-lead">{p.summary}</p>

            {p.links?.length > 0 && (
              <div className="hero-cta">
                {p.links.map((l, i) => (
                  <a key={l.url} className={`btn ${i === 0 ? 'primary' : 'ghost'}`} href={l.url} {...ext(l.url)}>
                    <span>{l.label}</span>
                    <IconExternal size={15} />
                  </a>
                ))}
              </div>
            )}
          </Reveal>

          <Reveal className="detail-hero-visual">
            <div className="surface overflow-hidden">
              <ProjectVisual project={p} variant="hero" />
            </div>
          </Reveal>

          {p.metrics?.length > 0 && (
            <Reveal className="metrics-bar surface detail-metrics">
              {p.metrics.map((m) => (
                <div key={m.label} className="metric-item">
                  <strong className="metric-val">{m.value}</strong>
                  <span className="metric-lbl">{m.label}</span>
                </div>
              ))}
            </Reveal>
          )}

          <div className="dgrid">
            <div className="dmain">
              {p.problem && (
                <Reveal className="surface case-block">
                  <h2 className="case-title">Masalah &amp; Konteks</h2>
                  <p className="case-prose">{p.problem}</p>
                </Reveal>
              )}

              {p.overview && (
                <Reveal className="surface case-block">
                  <h2 className="case-title">Solusi &amp; Ringkasan</h2>
                  <p className="case-prose">{p.overview}</p>
                </Reveal>
              )}

              {p.architecture?.length > 0 && (
                <Reveal className="surface case-block">
                  <h2 className="case-title">Arsitektur Sistem</h2>
                  <ol className="arch-list">
                    {p.architecture.map((layer, i) => (
                      <li key={layer}>
                        <span className="arch-num">0{i + 1}</span>
                        <span>{layer}</span>
                      </li>
                    ))}
                  </ol>
                </Reveal>
              )}

              <CaseBlock title="Fitur Utama" items={p.features} />
              <CaseBlock title="Kontribusi & Pencapaian Teknis" items={p.highlights} />
              <CaseBlock title="Tantangan & Pembelajaran" items={p.challenges} />
            </div>

            <aside className="dside">
              <Spotlight className="surface case-block">
                {meta.map(([k, v]) => (
                  <div key={k} className="kv">
                    <b>{k}</b>
                    <span>{v}</span>
                  </div>
                ))}
                <div className="kv">
                  <b>Teknologi</b>
                </div>
                <div className="chips">
                  {p.stack.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
                {p.links?.length > 0 && (
                  <div className="side-links">
                    {p.links.map((l) => (
                      <a key={l.url} href={l.url} className="side-link-item" {...ext(l.url)}>
                        <span>{l.label}</span>
                        <IconExternal size={14} />
                      </a>
                    ))}
                  </div>
                )}
              </Spotlight>
            </aside>
          </div>

          {p.images?.length > 0 && (
            <div className="detail-gallery-wrap">
              <Reveal className="sec-head">
                <span className="sec-kicker">DOKUMENTASI VISUAL</span>
                <h2 className="sec-title">Galeri Proyek</h2>
              </Reveal>
              <ImageGallery images={p.images} title={p.title} />
            </div>
          )}

          {site.projects.length > 1 && (
            <Reveal className="detail-pager">
              <Link href={`/proyek/${prev.slug}`} className="surface pager-card">
                <span>
                  <IconArrowLeft size={14} /> Proyek Sebelumnya
                </span>
                <b>{prev.title}</b>
              </Link>
              <Link href={`/proyek/${next.slug}`} className="surface pager-card pager-next">
                <span>
                  Proyek Berikutnya <IconArrowRight size={14} />
                </span>
                <b>{next.title}</b>
              </Link>
            </Reveal>
          )}
        </section>
      </main>

      <Footer name={site.name} />
    </>
  );
}
