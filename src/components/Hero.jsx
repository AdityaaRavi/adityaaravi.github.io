import React, { useState } from 'react'
import { ArrowUpRight, Github, Linkedin, Mail, Sparkles, X } from 'lucide-react'

const dismissalKey = 'tinyseclm-dismissed'

const Hero = () => {
  const [showProject, setShowProject] = useState(() => {
    try {
      return localStorage.getItem(dismissalKey) !== 'true'
    } catch {
      return true
    }
  })

  const dismissProject = () => {
    setShowProject(false)
    try {
      localStorage.setItem(dismissalKey, 'true')
    } catch {
      // Dismiss for this visit even if browser storage is disabled.
    }
  }

  return (
    <section id="home">
      <div className="intro">
        <img src="/bay.svg" alt="" className="bay" />
        <div className="wrap">
          <div className="copy">
            <h1>Hi, I’m <span className="gradient-text">Adityaa Ravi</span></h1>
            <p className="role">Software Engineer at Zip <span>•</span> AI Researcher</p>
            <p className="summary">I build large-scale software systems and apply AI to solve real-world problems. My work is driven by curiosity, rigor, and ownership in fast-paced environments.</p>
            <div className="actions">
              <a href="#contact" className="primary"><Mail size={18}/> Get in touch</a>
              <a href="https://linkedin.com/in/adityaaravi6" aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin /></a>
              <a href="https://github.com/adityaaravi" aria-label="GitHub" target="_blank" rel="noreferrer"><Github /></a>
            </div>
          </div>
        </div>
      </div>
      {showProject && (
        <aside className="wrap">
          <Sparkles className="spark" size={21} />
          <p>Check out <a href="https://adityaaravi.com/TinySecLM/">TinySecLM <ArrowUpRight size={16}/></a>, a small on-device model I’m building for security tasks like detecting social engineering attacks.</p>
          <button aria-label="Dismiss TinySecLM announcement" onClick={dismissProject}><X size={18}/></button>
        </aside>
      )}
    </section>
  )
}

export default Hero
