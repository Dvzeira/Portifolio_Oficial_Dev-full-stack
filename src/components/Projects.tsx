interface Project {
  title: string
  description: string
  demoUrl: string
  repoUrl: string
  icon: string
  colorClass: string
}

const projects: Project[] = [
  {
    title: 'Dev Food',
    description:
      'Sistema de delivery em tempo real desenvolvido com NestJS no backend e Next.js no frontend, utilizando Docker para conteinerização. Conta com pedidos em tempo real, painel administrativo e experiência de usuário moderna. Claude Code foi utilizado para melhorar o design, auxiliar no deploy e sugerir melhorias nos padrões de código.',
    demoUrl: 'https://dev-food-chi.vercel.app/',
    repoUrl: 'https://github.com/Dvzeira/Dev-food',
    icon: 'fas fa-utensils',
    colorClass: 'devfood',
  },
  {
    title: 'Gestão Financeira para Casais',
    description: 'Sistema de gestão financeira para casais, desenvolvido em React.js e Nest.js, com foco em boas práticas, conteinerização com docker, arquitetura limpa e utilização da inteligência artificial de forma responsável para aumento da produtividade',
    demoUrl: 'https://gestao-finaceira-casais.vercel.app/login',
    repoUrl: 'https://github.com/Dvzeira/gestao-finaceira-casais',
    icon: 'devicon-nestjs-original',
    colorClass: 'api-stock',
  },
  {
    title: 'Sistema Judicial Full Stack',
    description:
      'Sistema completo de gestão judicial desenvolvido com Laravel no backend, React no front-end e Docker para conteinerização da aplicação, contendo autenticação de usuários, operações completas de CRUD e geração de relatórios avançados para gerenciamento eficiente de processos e informações judiciais.',
    demoUrl: 'https://github.com/Dvzeira/ADV-PRO',
    repoUrl: 'https://github.com/Dvzeira/ADV-PRO',
    icon: 'fab fa-laravel',
    colorClass: 'judicial',
  },
  {
    title: 'Gestão de Funcionários',
    description:
      'Sistema de RH com ponto, folha de pagamento, férias e documentos, feito com NestJS, Next.js, PostgreSQL e Prisma. Desenvolvido com Spec Driven Development e TDD: a especificação veio antes do código, e cada regra é coberta por testes. Usa Clean Architecture na API e na web, Docker e CI/CD com GitHub Actions. Dá para testar sem criar conta.',
    demoUrl: 'https://github.com/Dvzeira/gestao-funcionarios',
    repoUrl: 'https://github.com/Dvzeira/gestao-funcionarios',
    icon: 'fas fa-user-clock',
    colorClass: 'bookstore',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <h2 className="section-title">Projetos</h2>
        <div className="projects-grid">
          {projects.map(project => (
            <div className="project-card fade-in" key={project.title}>
              <div className="project-image">
                <div className={`image-placeholder ${project.colorClass}`}>
                  <i className={project.icon} />
                </div>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-links">
                  <a href={project.demoUrl} className="btn btn-sm" target="_blank" rel="noreferrer">
                    Ver Projeto
                  </a>
                  <a href={project.repoUrl} className="btn btn-sm btn-outline" target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
