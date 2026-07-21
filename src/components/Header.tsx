import { SITE } from '../data/essentials'

export function Header() {
  return (
    <header className="site-header">
      <a className="site-header__brand" href="#top" aria-label={`${SITE.couple} — Essentials`}>
        <img
          className="site-header__logo"
          src="/brand/logo-rd.png"
          alt=""
          width={48}
          height={48}
          decoding="async"
        />
        <span className="site-header__name">{SITE.couple}</span>
      </a>
      <a className="site-header__home" href={SITE.links.main}>
        Web principal
      </a>
    </header>
  )
}
