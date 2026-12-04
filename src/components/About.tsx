import { Reveal } from './Reveal'

const facts = [
  {
    label: 'Education',
    value: 'B.Sc. in Information Systems, graduated with honors. Specialization in Cybersecurity.',
  },
  {
    label: 'Professional Experience',
    value: 'Technical Support at Beecomm – Troubleshooting, technical assistance, and problem-solving.',
  },
  {
    label: 'Interests',
    value: 'Technology, software development, problem-solving, and continuous learning.',
  },
]

export function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <Reveal className="container about-grid">
        <div className="about-copy">
          <p className="eyebrow">About me</p>
          <h2 id="about-title">Learning by solving real problems</h2>
          <p>
          I'm an Information Systems graduate with honors, specializing in Cybersecurity,
          and a strong passion for technology, innovation, and continuous learning.
          </p>
          <p>
            My background combines technical troubleshooting, problem-solving, and hands-on
            development. At Beecomm, I worked in technical support, helping people resolve
            technical issues and paying close attention to what was actually blocking them.
          </p>
          <p>
            I enjoy turning ideas into practical applications that make everyday tasks easier. I
            believe the best projects start with understanding a real problem and building a
            simple, effective solution.
          </p>
        </div>
        <dl className="facts">
          {facts.map((fact) => (
            <div className="fact" key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  )
}
