/**
 * Custom architectural / UI blueprint preview untuk setiap proyek.
 * Menggantikan placeholder huruf tunggal sehingga portofolio langsung tampil
 * informatif dan kredibel meski screenshot aplikasi belum ditambahkan.
 */
export function ProjectVisual({ project, variant = 'card' }) {
  const cover = project.cover;
  const cls = `pvisual pvisual-${variant}`;

  if (cover) {
    return (
      <div className={cls}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="pvisual-img" src={cover} alt={`Tampilan ${project.title}`} loading="lazy" />
      </div>
    );
  }

  switch (project.slug) {
    case 'avom-os':
      return (
        <div className={`${cls} pv-avom`}>
          <div className="pv-avom-top">
            <span className="pv-pill pv-pill-violet">APACHE-2.0 · AI-NATIVE OS</span>
            <span className="pv-pill pv-pill-emerald">● 7/7 SPRINT</span>
          </div>
          <div className="pv-avom-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/proyek/avom/avom-lockup.svg" alt="AVOM OS Logo" className="pv-avom-logo" />
          </div>
          <div className="pv-avom-layers">
            <div className="pv-layer">
              <b>AVOM GUARD</b>
              <span>Rust 0-dep · Landlock · Seccomp</span>
            </div>
            <div className="pv-layer">
              <b>MCP PROXY</b>
              <span>JSON-RPC 2.0 · Taint Monotonik</span>
            </div>
            <div className="pv-layer">
              <b>WAYLAND BROKER</b>
              <span>Focus Guard · L3 Hardware Gate</span>
            </div>
            <div className="pv-layer">
              <b>ATOMIC OTA</b>
              <span>Ed25519 · Secure Boot MOK · Btrfs</span>
            </div>
          </div>
        </div>
      );

    case 'nada-music':
      return (
        <div className={`${cls} pv-ui pv-nada`}>
          <div className="pv-ui-head">
            <span className="pv-mono">KOTLIN · MEDIA3 DSP</span>
            <span className="pv-pill pv-pill-cyan">● 0 IKLAN · 0 MIC</span>
          </div>
          <div className="pv-nada-body">
            <div className="pv-nada-eq" aria-hidden="true">
              {[38, 62, 82, 54, 70, 92, 66, 78, 52, 42].map((h, idx) => (
                <span key={idx} className="pv-nada-bar" style={{ height: `${h}%` }} />
              ))}
            </div>
            <div className="pv-nada-tags">
              <span>10-Band EQ</span>
              <span>Gema &amp; 3D</span>
              <span>Lirik Sinkron</span>
            </div>
          </div>
          <div className="pv-ui-foot">APK 3,26 MB · Biquad + Radix-2 FFT Internal</div>
        </div>
      );

    case 'zenq':
      return (
        <div className={`${cls} pv-ui pv-zenq`}>
          <div className="pv-ui-head">
            <span className="pv-mono">FLUTTER · RIVERPOD</span>
            <span className="pv-pill pv-pill-gold">● STUDIO MENYALA</span>
          </div>
          <div className="pv-zenq-desk">
            <div className="pv-zenq-glow" aria-hidden="true" />
            <div className="pv-zenq-head">
              <small>LIVING STUDY STUDIO</small>
              <strong>Vitalitas 92%</strong>
            </div>
            <div className="pv-zenq-meter" aria-hidden="true">
              <i style={{ width: '92%' }} />
            </div>
            <div className="pv-zenq-chips">
              <span>Jam Pasir</span>
              <span>Riset</span>
              <span>Globe</span>
            </div>
          </div>
          <div className="pv-ui-foot">Living Study Studio · Auto-Gap · Focus Lock</div>
        </div>
      );

    case 'ethicadvisor':
      return (
        <div className={`${cls} pv-ui pv-ethic`}>
          <div className="pv-ui-head">
            <span className="pv-mono">ESG · OJK · SDG</span>
            <span className="pv-badge-live">● LIVE DEMO</span>
          </div>
          <div className="pv-ethic-score">
            <div>
              <small>INDEKS KEPATUHAN</small>
              <strong>88,4%</strong>
            </div>
            <span className="pv-chip">MEMENUHI AMBANG OJK</span>
          </div>
          <div className="pv-bars">
            <div className="pv-bar-row"><span>Environmental</span><i style={{ width: '86%' }} /></div>
            <div className="pv-bar-row"><span>Social</span><i style={{ width: '91%' }} /></div>
            <div className="pv-bar-row"><span>Governance</span><i style={{ width: '88%' }} /></div>
          </div>
          <div className="pv-ui-foot">React SPA ↔ Laravel Sanctum API</div>
        </div>
      );

    case 'kateringkita':
      return (
        <div className={`${cls} pv-ui pv-katering`}>
          <div className="pv-ui-head">
            <span className="pv-mono">FLUTTER · MATERIAL 3</span>
            <span className="pv-pill pv-pill-amber">SISA 3 PORSI</span>
          </div>
          <div className="pv-katering-body">
            <div className="pv-k-card">
              <b>Paket Danus Hemat</b>
              <span>Standard / Jumbo · Harga Dinamis</span>
            </div>
            <div className="pv-k-row">
              <span className="pv-k-hold">⏱ Kuota Terkunci 04:59</span>
              <span className="pv-k-wa">WhatsApp Order ↗</span>
            </div>
          </div>
          <div className="pv-ui-foot">Danus AI Planner · Drift SQLite</div>
        </div>
      );

    case 'mas-tani-ai':
      return (
        <div className={`${cls} pv-ui pv-mastani`}>
          <div className="pv-ui-head">
            <span className="pv-mono">MULTIMODAL AGRITECH</span>
            <span className="pv-pill pv-pill-emerald">GEMINI API</span>
          </div>
          <div className="pv-pipeline">
            <div className="pv-node">
              <b>Input Lapangan</b>
              <span>Suara &amp; Kamera</span>
            </div>
            <span className="pv-arrow" aria-hidden="true">→</span>
            <div className="pv-node pv-node-accent">
              <b>Analisis AI</b>
              <span>Diagnosis Hama</span>
            </div>
            <span className="pv-arrow" aria-hidden="true">→</span>
            <div className="pv-node">
              <b>Rembuk Tani</b>
              <span>Forum &amp; WA</span>
            </div>
          </div>
          <div className="pv-ui-foot">Next.js 14 · Supabase · Upstash Redis</div>
        </div>
      );

    case 'warispro':
      return (
        <div className={`${cls} pv-ui pv-waris`}>
          <div className="pv-ui-head">
            <span className="pv-mono">MESIN FARAID</span>
            <span className="pv-pill pv-pill-violet">SYAFI&apos;I &amp; HANBALI</span>
          </div>
          <div className="pv-waris-bars">
            <div className="pv-ratio">
              <span style={{ width: '12.5%' }} className="r1" title="1/8" />
              <span style={{ width: '16.7%' }} className="r2" title="1/6" />
              <span style={{ width: '70.8%' }} className="r3" title="Ashabah" />
            </div>
            <div className="pv-ratio-legend">
              <span>1/8 Istri</span>
              <span>1/6 Ibu</span>
              <span>Sisa Ashabah</span>
            </div>
          </div>
          <div className="pv-ui-foot">4 Bahasa (ID · EN · ZH · RU) · Ekspor PDF</div>
        </div>
      );

    default:
      return (
        <div className={`${cls} pv-ui`}>
          <div className="pv-ui-head">
            <span className="pv-mono">{project.category || project.label}</span>
          </div>
          <div className="pv-fallback-title">{project.title}</div>
          <div className="pv-ui-foot">{project.stack?.slice(0, 3).join(' · ')}</div>
        </div>
      );
  }
}
