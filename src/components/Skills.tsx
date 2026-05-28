const ClaudeIcon = () => (
  <svg
    viewBox="0 0 100 100"
    xmlns="http://www.w3.org/2000/svg"
    className="claude-icon-wrapper"
    style={{ width: '3.5rem', height: '3.5rem' }}
    aria-label="Claude"
  >
    <circle cx="50" cy="50" r="46" fill="#CC785C" />
    <path
      d="M50 22 L76 76 M50 22 L24 76 M33 57 L67 57"
      stroke="white"
      strokeWidth="9"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
)

interface Skill {
  name: string
  icon: string
  custom?: true
}

/* 3 rows × 5 columns
   Row 1 – Frontend:         HTML5, CSS3, JavaScript, TypeScript, React
   Row 2 – Backend:          Node.js, NestJS, PHP, Laravel, Docker
   Row 3 – Databases/Tools:  MySQL, PostgreSQL, Firebird, Git, Claude   */
const skills: Skill[] = [
  { name: 'HTML5',      icon: 'devicon-html5-plain colored' },
  { name: 'CSS3',       icon: 'devicon-css3-plain colored' },
  { name: 'JavaScript', icon: 'devicon-javascript-plain colored' },
  { name: 'TypeScript', icon: 'devicon-typescript-plain colored' },
  { name: 'React',      icon: 'devicon-react-original colored' },

  { name: 'Node.js',    icon: 'devicon-nodejs-plain colored' },
  { name: 'NestJS',     icon: 'devicon-nestjs-original colored' },
  { name: 'PHP',        icon: 'devicon-php-plain colored' },
  { name: 'Laravel',    icon: 'devicon-laravel-plain colored' },
  { name: 'Docker',     icon: 'devicon-docker-plain colored' },

  { name: 'MySQL',      icon: 'devicon-mysql-plain colored' },
  { name: 'PostgreSQL', icon: 'devicon-postgresql-plain colored' },
  { name: 'Firebird',   icon: 'devicon-firebird-plain colored' },
  { name: 'Git',        icon: 'devicon-git-plain colored' },
  { name: 'Claude',     icon: '', custom: true },
]

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <div className="skills-grid">
          {skills.map(skill => (
            <div className="skill-item fade-in" key={skill.name}>
              {skill.custom ? (
                <ClaudeIcon />
              ) : (
                <i className={skill.icon} />
              )}
              <span>{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
