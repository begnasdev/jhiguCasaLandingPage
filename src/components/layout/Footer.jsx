import { brand, nav } from '../../content/site'
import { logo } from '../../content/scenes'
import { scrollToId } from '../../hooks/useSmoothScroll'
import './layout.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container container--wide">
        <div className="footer__top">
          <div className="footer__brand">
            <img className="footer__logo" src={logo} alt="Jhigu Casa" width="96" height="96" loading="lazy" />
            <p className="footer__meaning">
              Jhigu — our · Casa — home
            </p>
            <p className="footer__slogan serif-italic">“{brand.slogan}”</p>
          </div>

          <nav className="footer__nav" aria-label="Footer">
            <span className="footer__navHead">Explore</span>
            {nav.map((n) => (
              <button key={n.id} onClick={() => scrollToId(n.id)}>
                {n.label}
              </button>
            ))}
          </nav>

          <div className="footer__contact">
            <span className="footer__navHead">Find us</span>
            <p>{brand.place}</p>
            <a href={brand.mapsUrl} target="_blank" rel="noreferrer">
              Open in Google Maps →
            </a>
            <p className="footer__socials">
              {brand.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              ))}
            </p>
          </div>
        </div>

        <div className="footer__base">
          <span>© {new Date().getFullYear()} Jhigu Casa · Kirtipur, Kathmandu</span>
          <span className="footer__made">Made by hand, as a home — not a hotel.</span>
        </div>
      </div>
    </footer>
  )
}
