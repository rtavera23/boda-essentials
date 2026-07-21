import { SITE } from '../data/essentials'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__brand">
        <img
          className="site-footer__logo"
          src="/brand/logo-rd.png"
          alt=""
          width={72}
          height={72}
          decoding="async"
        />
        <p className="site-footer__couple">{SITE.couple}</p>
        <p className="site-footer__meta">
          {SITE.dateLong} · {SITE.city}
        </p>
      </div>
    </footer>
  )
}
