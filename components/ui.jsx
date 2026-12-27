import { Reveal } from './Fx';

export const ext = (url) => (url.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {});

export function Section({ id, kicker, title, subtitle, children }) {
  return (
    <section id={id} className="sec">
      <Reveal className="sec-head">
        {kicker && <span className="sec-kicker">{kicker}</span>}
        <h2 className="sec-title">{title}</h2>
        {subtitle && <p className="sec-sub">{subtitle}</p>}
      </Reveal>
      {children}
    </section>
  );
}

export function Footer({ name }) {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <span>© {new Date().getFullYear()} {name}. Dibangun dengan Next.js.</span>
        <a href="#top">Kembali ke atas ↑</a>
      </div>
    </footer>
  );
}
