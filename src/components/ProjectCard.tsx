import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { Project, ProjectImage } from '../data/site'
import { ExternalLink } from './ExternalLink'

type ProjectCardProps = {
  project: Project
  index: number
}

/**
 * Screenshot area for one project.
 * Add files under public/images/projects/, then list them in src/data/site.ts:
 * { src: "/images/projects/your-file.png", alt: "What the screen shows" }
 * An empty images array renders the placeholder below. Do not drop images
 * straight into this component.
 */
export function ProjectCard({ project, index }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, '0')

  return (
    <article className="project" aria-labelledby={`${project.id}-title`}>
      <div className="project-copy">
        <p className="project-index">{number}</p>
        <div className="project-heading">
        <h3 id={`${project.id}-title`}>{project.title}</h3>
        <span className="project-category">{project.category.charAt(0).toUpperCase() + project.category.slice(1)}</span>
        </div>
        <p className="project-summary">{project.summary}</p>
        <p className="project-story">{project.story}</p>

        <h4>The problem</h4>
        <p className="project-problem">{project.problem}</p>

        <h4>Main features</h4>
        <ul className="feature-list">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>

        <h4>Technologies</h4>
        <ul className="tags">
          {project.technologies.map((technology) => (
            <li
              key={technology.name}
              className={technology.emphasis ? 'tag tag-emphasis' : 'tag'}
            >
              {technology.name}
            </li>
          ))}
        </ul>

        <div className="project-actions">
          {project.links.map((link, linkIndex) => (
            <ExternalLink
              key={link.href}
              className={linkIndex === 0 ? 'btn btn-primary' : 'btn btn-secondary'}
              href={link.href}
            >
              {link.label}
              <ArrowUpRight size={16} aria-hidden="true" />
            </ExternalLink>
          ))}
        </div>
      </div>

      <div className="project-media">
        {project.images.length === 0 ? (
          <EmptyPreview />
        ) : (
          <div className={project.images.length > 1 ? 'gallery gallery-multi' : 'gallery'}>
            {project.images.map((image) => (
              <Shot key={image.src} image={image} />
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

function EmptyPreview() {
  return (
    <div className="shot shot-empty" role="img" aria-label="Empty screenshot frame">
      <p className="shot-label">Screenshot</p>
      <p>Preview images will appear here.</p>
    </div>
  )
}

function Shot({ image }: { image: ProjectImage }) {
  const [failed, setFailed] = useState(false)

  if (failed) return <EmptyPreview />

  return (
    <div className="shot">
      <img
        src={image.src}
        alt={image.alt}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
      />
    </div>
  )
}
