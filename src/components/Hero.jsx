import { useEffect, useState } from 'react'
import { MapPin, Phone, Mail, Linkedin, ArrowDown, Cpu, CircuitBoard, Zap, Gauge } from 'lucide-react'
import ParticleBackground from './ParticleBackground'

function Hero() {
  const [typedText, setTypedText] = useState('')
  const fullText = 'PLC & Embedded Systems | PCB & Automation'

  useEffect(() => {
    let index = 0
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setTypedText(fullText.slice(0, index + 1))
        index++
      } else {
        clearInterval(interval)
      }
    }, 100)

    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Particle Background */}
      <ParticleBackground particleCount={60} speed={0.5} />
      
      {/* Floating Electrical Icons */}
      <div className="absolute inset-0 pointer-events-none">
        <Cpu className="absolute top-32 left-20 w-16 h-16 text-primary-start opacity-20 animate-pulse" style={{ animationDelay: '0s' }} />
        <CircuitBoard className="absolute top-48 right-32 w-14 h-14 text-accent opacity-20 animate-pulse" style={{ animationDelay: '0.5s' }} />
        <Zap className="absolute bottom-40 left-40 w-12 h-12 text-primary-end opacity-20 animate-pulse" style={{ animationDelay: '1s' }} />
        <Gauge className="absolute bottom-32 right-24 w-14 h-14 text-accent opacity-20 animate-pulse" style={{ animationDelay: '1.5s' }} />
      </div>

      {/* Animated Background Circuit Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 1200 800">
          <defs>
            <linearGradient id="traceGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5B4FFF" />
              <stop offset="50%" stopColor="#00E5FF" />
              <stop offset="100%" stopColor="#8A6CFF" />
            </linearGradient>
          </defs>
          {/* Circuit traces */}
          <path
            d="M 100 200 L 300 200 L 300 400 L 500 400 L 500 200 L 700 200"
            stroke="url(#traceGradient)"
            strokeWidth="2"
            fill="none"
            className="animate-circuit-pulse"
          />
          <path
            d="M 800 600 L 1000 600 L 1000 400 L 1100 400"
            stroke="url(#traceGradient)"
            strokeWidth="2"
            fill="none"
            className="animate-circuit-pulse"
            style={{ animationDelay: '1s' }}
          />
          <circle cx="300" cy="200" r="4" fill="#00E5FF" className="animate-pulse" />
          <circle cx="500" cy="400" r="4" fill="#00E5FF" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
          <circle cx="1000" cy="600" r="4" fill="#00E5FF" className="animate-pulse" style={{ animationDelay: '1.5s' }} />
          
          {/* Additional Circuit Components */}
          <rect x="295" y="195" width="10" height="10" fill="none" stroke="#5B4FFF" strokeWidth="1" opacity="0.5" className="animate-pulse" />
          <rect x="495" y="395" width="10" height="10" fill="none" stroke="#5B4FFF" strokeWidth="1" opacity="0.5" className="animate-pulse" style={{ animationDelay: '0.3s' }} />
        </svg>
      </div>

      <div className="relative z-10 text-center px-4 animate-fade-in">
        <div className="mb-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Cpu className="w-10 h-10 md:w-12 md:h-12 text-accent animate-pulse" />
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold">
              <span className="gradient-text">Madhan B</span>
            </h1>
            <CircuitBoard className="w-10 h-10 md:w-12 md:h-12 text-accent animate-pulse" style={{ animationDelay: '0.3s' }} />
          </div>
          <h2 className="text-2xl md:text-4xl font-semibold mb-2 text-gray-200 flex items-center justify-center gap-2">
            <Zap className="w-6 h-6 md:w-8 md:h-8 text-primary-start" />
            Electrical & Electronics Engineer
            <Gauge className="w-6 h-6 md:w-8 md:h-8 text-primary-end" />
          </h2>
          <p className="text-lg md:text-2xl text-gray-400 min-h-[2rem] flex items-center justify-center gap-2">
            <span>{typedText}</span>
            <span className="animate-pulse">|</span>
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-8 text-sm md:text-base">
          <div className="flex items-center gap-2 text-gray-300">
            <MapPin size={18} className="text-accent" />
            <span>Bangalore, Karnataka</span>
          </div>
          <div className="flex items-center gap-2 text-gray-300">
            <Phone size={18} className="text-accent" />
            <a href="tel:+919025996705" className="hover:text-accent transition-colors">
              +91 9025996705
            </a>
          </div>
          <div className="flex items-center gap-2 text-gray-300">
            <Mail size={18} className="text-accent" />
            <a
              href="mailto:madhan231003@gmail.com"
              className="hover:text-accent transition-colors"
            >
              madhan231003@gmail.com
            </a>
          </div>
          <div className="flex items-center gap-2 text-gray-300">
            <Linkedin size={18} className="text-accent" />
            <a
              href="https://www.linkedin.com/in/madhan23"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <button
          onClick={() => {
            document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
          }}
          className="inline-flex items-center gap-2 px-6 py-3 gradient-primary rounded-full font-medium hover:opacity-90 transition-all hover:scale-105 animate-bounce"
          aria-label="Scroll to about section"
        >
          Explore
          <ArrowDown size={20} />
        </button>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown size={24} className="text-accent" />
      </div>
    </section>
  )
}

export default Hero

