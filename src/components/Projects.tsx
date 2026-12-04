import { projects } from '../data/site'
import { ProjectCard } from './ProjectCard'
import { Reveal } from './Reveal'

export function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <Reveal className="section-header">
          <p className="eyebrow">Projects</p>
          <h2 id="projects-title">Featured Projects</h2>
          <p>
          A collection of projects demonstrating my ability to identify specific needs, develop practical software solutions, and apply technical knowledge through hands-on academic and personal development. These projects reflect my experience in building web applications, exploring new technologies, and turning ideas and concepts into functional applications. Explore the projects and their source code on GitHub.
          </p>
        </Reveal>
        <div className="project-list">
          {projects.map((project, index) => (
            <Reveal key={project.id}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
