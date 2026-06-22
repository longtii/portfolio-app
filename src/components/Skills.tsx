import { skills } from "../data/portfolioData";

function Skills() {
  return (
    <section id="skills" className="section">
      <h2>💼 Skills</h2>

      <div className="skill-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <div className="skill-icon">{skill.icon}</div>
            <h3>{skill.name}</h3>
            <p>{skill.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;