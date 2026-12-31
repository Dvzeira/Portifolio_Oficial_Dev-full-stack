export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about-content">
          <div className="about-main fade-in">
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '3rem' }}>
              Sobre Mim
            </h2>
            <p>
              <strong>Engenheiro de Software</strong> com experiência no desenvolvimento full stack de aplicações web
              e ERPs.
            </p>
            <p>
              Atualmente, trabalho na <strong>TWT Info</strong>, no desenvolvimento do Marketplace, aplicação que
              permite aos clientes contratar produtos e funcionalidades adicionais integrados ao Advwin+, ERP jurídico
              da empresa. Atuei na implementação de funcionalidades e módulos da loja, como trial, contratação,
              licenciamento, além de painéis para gestão de produtos, assinaturas, bilhetagem e auditoria. Também
              desenvolvi APIs de integração com os módulos financeiro, pasta e ficha tempo do Advwin+, além de produtos
              com workspaces customizados e microsserviços.
            </p>
            <p>
              No dia a dia, participo das decisões de arquitetura da loja e dos produtos, e atuo no desenvolvimento full
              stack junto com o time, utilizando <strong>Spec-Driven Development com IA e TDD</strong> para garantir que
              os comportamentos definidos nas especificações sejam implementados corretamente. Além disso, busco extrair
              o máximo potencial das LLMs, seguindo princípios de{' '}
              <strong>Clean Architecture e Domain-Driven Design</strong>, unindo qualidade e agilidade nas entregas.
            </p>
            <p>
              Anteriormente, na <strong>Strata Engenharia</strong>, desenvolvi o VDD (Validador de Despesas), sistema
              para validação de despesas e custos de pessoal, integrado ao TOTVS RM e a APIs de terceiros. Atuei desde a
              análise de requisitos e system design até o desenvolvimento full stack, testes automatizados, CI/CD e
              DevOps.
            </p>
            <p>
              <strong>Stack:</strong> React, Next.js, Node.js, NestJS, TypeScript, Laravel, PHP, C#, .NET, Docker e SQL.
            </p>
          </div>

          <div className="about-education fade-in">
            <h3>Formação</h3>
            <div className="education-list">
              <div className="education-item">
                <span>Análise e Desenvolvimento de Sistemas</span>
                <small>Centro Universitário Una, 2024 – 2027</small>
              </div>
              <div className="education-item">
                <span>Técnico em Informática</span>
                <small>Escola Politécnica de Minas Gerais (Polimig), 2022 – 2023</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
