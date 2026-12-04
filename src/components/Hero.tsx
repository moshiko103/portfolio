import { ArrowUpRight, Code2, Sparkles } from 'lucide-react'
import { profile } from '../data/site'
import { GithubIcon } from './BrandIcons'
import { ExternalLink } from './ExternalLink'

const codeLines = [
  { number: '01', code: 'const developer = {', tone: 'purple' },
  { number: '02', code: `  name: 'Moshiko Frastai',`, tone: 'plain' },
  { number: '03', code: `  focus: 'Software Developer',`, tone: 'plain' },
  { number: '04', code: `  mindset: 'Always learning',`, tone: 'plain' },
  { number: '05', code: '  build: () => solutions', tone: 'green' },
  { number: '06', code: '}', tone: 'purple' },
]

export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> Available for opportunities</p>
          <h1 id="hero-title">Hi, I'm <span>Moshiko</span>.</h1>
          <p className="hero-role">{profile.title}</p>
          <p className="hero-lead">
            I build practical web applications that solve real-world problems, combining clean
            code, thoughtful design, and a user-focused approach.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              Explore My Work <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a className="btn btn-secondary" href="#contact">Get In Touch</a>
            <ExternalLink className="text-link hero-github" href={profile.github}>
              <GithubIcon /> GitHub
            </ExternalLink>
          </div>
          <div className="hero-note"><Sparkles size={15} /> Turning ideas into useful digital products</div>
        </div>

        <div className="hero-visual" aria-label="Decorative code editor illustration">
          <div className="code-window">
            <div className="code-topbar">
              <span className="window-dots"><i /><i /><i /></span>
              <span><Code2 size={14} /> developer.ts</span>
              <span className="code-live">●</span>
            </div>
            <div className="code-body">
              {codeLines.map((line) => (
                <div className="code-line" key={line.number}>
                  <span className="line-number">{line.number}</span>
                  <span className={`code-${line.tone}`}>{line.code}</span>
                </div>
              ))}
            </div>
            <div className="code-bottom"><span>TypeScript</span><span>UTF-8</span><span>Ready to build</span></div>
          </div>
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="floating-badge"><span className="badge-mark">{"</>"}</span><span>Building something<br />meaningful</span></div>
        </div>
      </div>
    </section>
  )
}
