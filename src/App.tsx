import { useState, useEffect, lazy, Suspense } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import { useLanguage } from './contexts/LanguageContext'
import { Header } from './components/layout/Header/Header'
import { Footer } from './components/layout/Footer/Footer'
import { Hero } from './components/sections/Hero/Hero'
import { Projects } from './components/sections/Projects/Projects'
import { Experience } from './components/sections/Experience/Experience'
import { Skills } from './components/sections/Skills/Skills'
import { Publications } from './components/sections/Publications/Publications'
import { Contact } from './components/sections/Contact/Contact'
import { ChatWidget } from './components/chat/ChatWidget'
import { NeuralBackground } from './components/layout/NeuralBackground'

const ProjectDetail = lazy(() =>
  import('./pages/ProjectDetail/ProjectDetail').then((m) => ({ default: m.ProjectDetail }))
)
const AboutPage = lazy(() =>
  import('./pages/AboutPage/AboutPage').then((m) => ({ default: m.AboutPage }))
)

interface HomeProps {
  setActiveTab: (tab: string) => void
}

function HomePage({ setActiveTab }: HomeProps) {
  useEffect(() => {
    const sectionIds = [
      { id: 'hero', tab: 'home' },
      { id: 'projects', tab: 'projects' },
      { id: 'experience', tab: 'experience' },
      { id: 'skills', tab: 'skills' },
      { id: 'publications', tab: 'publications' },
      { id: 'contact', tab: 'contact' }
    ]

    const handleScroll = () => {
      if (window.scrollY < 120) {
        setActiveTab('home')
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const found = sectionIds.find((s) => s.id === entry.target.id)
            if (found) {
              setActiveTab(found.tab)
            }
          }
        })
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: 0.1
      }
    )

    sectionIds.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      observer.disconnect()
    }
  }, [setActiveTab])

  return (
    <div className="space-y-12 md:space-y-14">
      <Hero setActiveTab={setActiveTab} />
      <Projects />
      <Experience />
      <Skills />
      <Publications />
      <Contact />
    </div>
  )
}

function App() {
  const { language } = useLanguage()
  const [activeTab, setActiveTab] = useState('home')
  const location = useLocation()

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  useEffect(() => {
    // Update HTML lang attribute
    document.documentElement.lang = language

    if (location.pathname === '/') {
      document.title = language === 'pt'
        ? 'Elysson Alves | Engenheiro de Software · Backend & IA'
        : 'Elysson Alves | Software Engineer · Backend & AI'
    } else if (location.pathname === '/about') {
      setActiveTab('about')
      document.title = language === 'pt'
        ? 'Sobre mim | Elysson Alves'
        : 'About me | Elysson Alves'
    } else if (location.pathname.startsWith('/project/')) {
      setActiveTab('projects')
    }

    // Update meta description
    let metaDesc = document.querySelector('meta[name="description"]')
    if (!metaDesc) {
      metaDesc = document.createElement('meta')
      metaDesc.setAttribute('name', 'description')
      document.head.appendChild(metaDesc)
    }
    metaDesc.setAttribute(
      'content',
      language === 'pt'
        ? 'Bacharel em Sistemas de Informação pela UFC e Desenvolvedor Backend na SpeedMed. Especialista em APIs REST escaláveis, microsserviços, Docker, PostgreSQL e Agentes Autônomos de IA (LangGraph, MCP, RAG).'
        : 'Bachelor of Information Systems from UFC and Backend Developer at SpeedMed. Specialist in scalable REST APIs, microservices, Docker, PostgreSQL, and Autonomous AI Agents (LangGraph, MCP, RAG).'
    )

    // Update meta keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]')
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta')
      metaKeywords.setAttribute('name', 'keywords')
      document.head.appendChild(metaKeywords)
    }
    metaKeywords.setAttribute(
      'content',
      language === 'pt'
        ? 'Desenvolvedor Backend, Engenheiro de IA, Python, FastAPI, TypeScript, NestJS, LangGraph, MCP, PostgreSQL, Docker, Redis, Elysson Alves'
        : 'Backend Developer, AI Engineer, Python, FastAPI, TypeScript, NestJS, LangGraph, MCP, PostgreSQL, Docker, Redis, Elysson Alves'
    )
  }, [language, location.pathname])

  return (
    <div style={{ paddingTop: '56px', display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative' }}>
      <NeuralBackground />
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="container flex-grow py-6 md:py-10" style={{ position: 'relative', zIndex: 1 }}>
        <Suspense fallback={<div className="py-20 text-center font-mono text-xs text-[var(--text-muted)]">...</div>}>
          <Routes>
            <Route path="/" element={<HomePage setActiveTab={setActiveTab} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/project/:projectId" element={<ProjectDetail />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />

      {/* Assistente Profissional Factual com IA */}
      <ChatWidget />
    </div>
  )
}

export default App
