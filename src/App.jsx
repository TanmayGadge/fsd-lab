import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { studentData } from './data';

const ProjectCard = ({ project }) => (
  <div className="project-card">
    <h3>{project.title}</h3>
    <p>{project.description}</p>
    <span className="tech-stack">{project.tech}</span>
  </div>
);

// Reusable Component: Section Wrapper
const Section = ({ title, children }) => (
  <section className="section">
    <h2 className="section-title">{title}</h2>
    <div className="section-content">{children}</div>
  </section>
);

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div className="portfolio-container">
      <header className="hero">
        <h1>{studentData.name}</h1>
        <p className="subtitle">{studentData.title}</p>
        <p className="bio">{studentData.bio}</p>
        <div className="skills-container">
          {studentData.skills.map(skill => (
            <span key={skill} className="skill-badge">{skill}</span>
          ))}
        </div>
      </header>

      <Section title="Featured Projects">
        <div className="projects-grid">
          {studentData.projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </Section>

      <footer>
        <p>© 2026 {studentData.name} | Future Research Engineer at Google DeepMind</p>
      </footer>
    </div>
    </>
  )
}

export default App
