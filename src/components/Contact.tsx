import { Mail } from 'lucide-react'
import { profile } from '../data/site'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { ExternalLink } from './ExternalLink'
import { Reveal } from './Reveal'

export function Contact() {
  const email = profile.email.trim()
  const linkedin = profile.linkedin.trim()

  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <Reveal className="container">
        <div className="section-header">
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title">Let's Connect</h2>
          <p>
            I'm always interested in new opportunities, collaborations, and connecting with people
            in the community.
          </p>
        </div>

        <div className="contact-grid">
          <ExternalLink className="contact-card" href={profile.github}>
            <span className="contact-icon" aria-hidden="true">
              <GithubIcon />
            </span>
            <span>
              <span className="contact-label">GitHub</span>
              <span className="contact-value">github.com/moshiko103</span>
            </span>
          </ExternalLink>

          {email ? (
            <a className="contact-card" href={`mailto:${email}`}>
              <span className="contact-icon" aria-hidden="true">
                <Mail size={18} />
              </span>
              <span>
                <span className="contact-label">Email</span>
                <span className="contact-value">{email}</span>
              </span>
            </a>
          ) : (
            <div className="contact-card is-placeholder">
              <span className="contact-icon" aria-hidden="true">
                <Mail size={18} />
              </span>
              <span>
                <span className="contact-label">Email</span>
                <span className="contact-value">Placeholder</span>
                <span className="contact-note">Professional email will be added here.</span>
              </span>
            </div>
          )}

          {linkedin ? (
            <ExternalLink className="contact-card" href={linkedin}>
              <span className="contact-icon" aria-hidden="true">
                <LinkedinIcon />
              </span>
              <span>
                <span className="contact-label">LinkedIn</span>
                <span className="contact-value">View LinkedIn profile</span>
              </span>
            </ExternalLink>
          ) : (
            <div className="contact-card is-placeholder">
              <span className="contact-icon" aria-hidden="true">
                <LinkedinIcon />
              </span>
              <span>
                <span className="contact-label">LinkedIn</span>
                <span className="contact-value">Placeholder</span>
                <span className="contact-note">Profile URL will be added here.</span>
              </span>
            </div>
          )}
        </div>
      </Reveal>
    </section>
  )
}
