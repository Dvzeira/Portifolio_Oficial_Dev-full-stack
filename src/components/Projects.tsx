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
    title: 'Sistema Judicial Full Stack',
    description:
      'Sistema completo de gestão judicial desenvolvido com Laravel no backend, React no front-end e Docker para conteinerização da aplicação, contendo autenticação de usuários, operações completas de CRUD e geração de relatórios avançados para gerenciamento eficiente de processos e informações judiciais.',
    demoUrl: 'https://github.com/Dvzeira/TWT-sistema-processos',
    repoUrl: 'https://github.com/Dvzeira/TWT-sistema-processos',
    icon: 'fab fa-laravel',
    colorClass: 'judicial',
  },
  {
    title: 'Consumindo API de Estoque',
    description:
      'Aplicação desenvolvida em React integrada a uma API externa de controle de estoque, contendo dashboard interativo, visualização dinâmica de dados e gráficos em tempo real para monitoramento eficiente de produtos, entradas, saídas e desempenho do estoque.',
    demoUrl: 'https://estoque-dvzeira.vercel.app/',
    repoUrl: 'https://github.com/Dvzeira/SistemaEstoque',
    icon: 'fab fa-react',
    colorClass: 'api-stock',
  },
  {
    title: 'Gestão de Funcionários',
    description:
      'Sistema de gestão de funcionários desenvolvido com Laravel e Docker, contendo autenticação de usuários, sistema de login e funcionalidades completas de CRUD para gerenciamento eficiente de colaboradores em um ambiente containerizado e escalável.',
    demoUrl: 'https://github.com/Dvzeira/gestao-funcionarios',
    repoUrl: 'https://github.com/Dvzeira/gestao-funcionarios',
    icon: 'fab fa-laravel',
    colorClass: 'bookstore',
  },
  {
    title: 'Página de Animes',
    description:
      'Catálogo de animes desenvolvido com integração a API externa, contendo sistema de busca, filtros avançados e interface moderna e responsiva, proporcionando uma navegação dinâmica e intuitiva para exploração de conteúdos.',
    demoUrl: 'https://anime-api-page.vercel.app/',
    repoUrl: 'https://github.com/Dvzeira/AnimeApiPage',
    icon: 'fab fa-react',
    colorClass: 'anime',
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
