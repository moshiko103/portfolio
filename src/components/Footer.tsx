import { profile } from '../data/site'
import { GithubIcon } from './BrandIcons'
import { ExternalLink } from './ExternalLink'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-name">{profile.name}</p>
          <p className="footer-role">Junior Software Developer</p>
        </div>
        <ExternalLink className="text-link" href={profile.github}>
          <GithubIcon />
          GitHub
        </ExternalLink>
        <p className="copyright">© 2026 Moshiko Frastai. All rights reserved.</p>
      </div>
    </footer>
  )
}
