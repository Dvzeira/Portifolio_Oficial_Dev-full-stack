import { useState, useEffect } from 'react'

const FULL_TEXT = 'Desenvolvedor Full Stack'
const msgHero = '<> Apaixonado por tecnologia, desenvolvimento e resolução de problemas</>'

export default function Hero() {
  const [displayed, setDisplayed] = useState('')
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    let i = 0
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        if (i < FULL_TEXT.length) {
          setDisplayed(FULL_TEXT.slice(0, i + 1))
          i++
        } else {
          clearInterval(interval)
          setShowCursor(false)
        }
      }, 80)
      return () => clearInterval(interval)
    }, 800)

    return () => clearTimeout(timer)
  }, [])

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <h1 className="hero-title">
          <span>Olá, sou</span>
          <span className="gradient-text">{msgHero}</span>
        </h1>

        <h2 className="hero-subtitle">
          <span className="typewriter-text">{displayed}</span>
          {showCursor && <span className="cursor" />}
        </h2>

        <p className="hero-description">
          <></>
        </p>

        <div className="hero-buttons">
          <a
            href="https://www.linkedin.com/in/davi-andrade-da-silva-279884234/"
            className="btn btn-primary"
            target="_blank"
            rel="noreferrer"
          >
            <i className="fab fa-linkedin" /> LinkedIn
          </a>
          <a
            href="Currículo Davi Andrade da Silva.pdf"
            className="btn btn-primary"
            target="_blank"
            rel="noreferrer"
            download
          >
            <i className="fas fa-file-pdf" /> Currículo
          </a>
          <a
            href="https://wa.me/5531987438755"
            className="btn btn-primary"
            target="_blank"
            rel="noreferrer"
          >
            <i className="fab fa-whatsapp" /> WhatsApp
          </a>
          <a
            href="https://github.com/Dvzeira"
            className="btn btn-primary"
            target="_blank"
            rel="noreferrer"
          >
            <i className="fab fa-github" /> GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
