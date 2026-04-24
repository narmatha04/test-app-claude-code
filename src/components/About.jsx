const skills = ['React', 'JavaScript', 'TypeScript', 'Node.js', 'Python', 'CSS', 'Git', 'Figma']

export default function About() {
  return (
    <section className="about section" id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-grid">
          <div className="about-avatar">
            <div className="avatar-placeholder">NJ</div>
          </div>
          <div className="about-text">
            <p>
              I'm a passionate full-stack developer who loves turning ideas into elegant,
              user-friendly digital experiences. I thrive at the intersection of design and
              engineering — writing clean code that's as maintainable as it is performant.
            </p>
            <p>
              When I'm not coding, you'll find me exploring new technologies, contributing to
              open-source projects, or enjoying a good book.
            </p>
            <div className="skills">
              <h3>Skills</h3>
              <ul className="skills-list">
                {skills.map(skill => (
                  <li key={skill} className="skill-tag">{skill}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
