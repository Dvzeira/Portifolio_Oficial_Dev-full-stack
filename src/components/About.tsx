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
              Meu nome é <strong>Davi Andrade da Silva</strong> e sou{' '}
              <strong>Desenvolvedor Full Stack</strong>, com experiência prática em desenvolvimento e banco de dados.
            </p>
            <p>
              Atuei como <strong>desenvolvedor SQL</strong> na empresa{' '}
              <strong>Mentalistas Tecnologia</strong>, trabalhando com análise, manutenção e otimização de dados,
              além de garantir o bom funcionamento de sistemas.
            </p>
            <p>
              Nos últimos meses, também atuei como <strong>Desenvolvedor freelancer</strong>, desenvolvendo sites
              e páginas com foco em performance, responsividade e boa experiência do usuário.
            </p>
            <p>
              Possuo conhecimentos em{' '}
              <strong>HTML, CSS, JavaScript, PHP, React, Node JS, Laravel, MySQL, Firebird e Docker</strong>,
              atuando tanto no desenvolvimento front-end quanto no back-end. Sou um profissional em constante
              evolução, com facilidade de aprendizado e foco em entregar soluções eficientes e de qualidade.
            </p>
          </div>

          <div className="about-education fade-in">
            <h3>Formação</h3>
            <div className="education-list">
              <div className="education-item">
                <span>Análise e Desenvolvimento de Sistemas</span>
                <small>Uninter</small>
              </div>
              <div className="education-item">
                <span>Técnico em Programação</span>
                <small>Vital Brasil</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
