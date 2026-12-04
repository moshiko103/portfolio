import { skillGroups } from '../data/site'
import { Reveal } from './Reveal'

const iconSlugs: Record<string, string> = {
  HTML5: 'html5',
  CSS3: 'css3',
  JavaScript: 'javascript',
  React: 'react',
  TypeScript: 'typescript',
  Bootstrap: 'bootstrap',

  Java: 'openjdk',
  Python: 'python',
  'C++': 'cplusplus',
  Swift: 'swift',

  SQL: 'mysql',
  MySQL: 'mysql',
  'Google Sheets': 'googlesheets',

  Git: 'git',
  GitHub: 'github',
  Vite: 'vite',
  'Google Apps Script': 'googleappsscript',
  'Microsoft Access': 'microsoftaccess',

  'Node.js': 'nodedotjs',
  'Express.js': 'express',
  EJS: 'ejs',
  bcryptjs: 'jsonwebtokens',
  'Express Session': 'express',
}


const fallbackMarks: Record<string, string> = {
  HTML5: '5',
  CSS3: '3',
  JavaScript: 'JS',
  React: '⚛',
  TypeScript: 'TS',
  Bootstrap: 'B',
  Java: '☕',
  Python: 'Py',
  'C++': 'C++',
  Swift: 'S',
  SQL: 'SQL',
  MySQL: 'DB',
  'Google Sheets': '▦',
  Git: '◆',
  GitHub: 'GH',
  Vite: 'V',
  'Google Apps Script': 'GAS',
  'Microsoft Access': 'A',
  'Node.js': 'N',
  'Express.js': 'Ex',
  EJS: 'EJS',
  bcryptjs: 'BC',
  'Express Session': 'ES',
}


export function Skills() {
  return (
    <section className="section skills-section" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <Reveal className="section-heading-centered">
          <p className="eyebrow">My toolkit</p>
          <h2 id="skills-title">Technologies & <span>Skills</span></h2>
          <p>The tools and technologies I've studied and used while building projects.</p>
        </Reveal>
        <div className="skill-groups">
          {skillGroups.map((group) => (
            <Reveal className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <div className="skill-logo-grid">
                {group.items.map((skill) => (
                  <div className="skill-logo-card" key={skill.name}>
                    <span className="skill-logo-wrap">
                      <img
                        src={`https://cdn.simpleicons.org/${iconSlugs[skill.name] ?? 'code'}`}
                        alt=""
                        loading="lazy"
                        onError={(event) => { event.currentTarget.style.display = 'none' }}
                      />
                      <span className="skill-fallback">{fallbackMarks[skill.name] ?? skill.name.slice(0, 2)}</span>
                    </span>
                    <span className="skill-name">{skill.name}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
