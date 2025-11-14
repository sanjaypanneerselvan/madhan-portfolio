import { useState, useEffect } from 'react'
import { Zap, Cpu, CircuitBoard, Gauge, Activity } from 'lucide-react'

function SplashScreen({ onComplete }) {
  const [loadLevel, setLoadLevel] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setLoadLevel((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => onComplete(), 500)
          return 100
        }
        return prev + 2
      })
    }, 30)

    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark overflow-hidden">
      {/* Enhanced Circuit Board Background */}
      <div className="absolute inset-0 opacity-25">
        <svg className="w-full h-full" viewBox="0 0 1200 800">
          <defs>
            <linearGradient id="splashGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5B4FFF" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#00E5FF" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#8A6CFF" stopOpacity="0.4" />
            </linearGradient>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#00E5FF" strokeWidth="0.5" opacity="0.3" />
            </pattern>
            <pattern id="pcbPattern" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="10" cy="10" r="0.5" fill="#00E5FF" opacity="0.2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          <rect width="100%" height="100%" fill="url(#pcbPattern)" />
          
          {/* Enhanced Circuit Traces */}
          <g className="circuit-traces">
            <path
              d="M 100 150 L 250 150 L 250 300 L 400 300 L 400 150 L 550 150"
              stroke="url(#splashGradient)"
              strokeWidth="2.5"
              fill="none"
              className="animate-circuit-pulse"
            />
            <path
              d="M 650 450 L 800 450 L 800 600 L 950 600 L 950 450 L 1100 450"
              stroke="url(#splashGradient)"
              strokeWidth="2.5"
              fill="none"
              className="animate-circuit-pulse"
              style={{ animationDelay: '0.5s' }}
            />
            <path
              d="M 200 500 L 350 500 L 350 650 L 500 650"
              stroke="url(#splashGradient)"
              strokeWidth="2.5"
              fill="none"
              className="animate-circuit-pulse"
              style={{ animationDelay: '1s' }}
            />
            {/* Additional traces */}
            <path
              d="M 50 200 L 150 200 L 150 400 L 300 400"
              stroke="url(#splashGradient)"
              strokeWidth="2"
              fill="none"
              className="animate-circuit-pulse"
              style={{ animationDelay: '0.3s' }}
            />
            <path
              d="M 900 200 L 1000 200 L 1000 350 L 1150 350"
              stroke="url(#splashGradient)"
              strokeWidth="2"
              fill="none"
              className="animate-circuit-pulse"
              style={{ animationDelay: '0.7s' }}
            />
          </g>

          {/* Circuit Components */}
          {/* Resistors */}
          <g>
            <rect x="250" y="145" width="30" height="10" fill="#00E5FF" opacity="0.6" className="animate-pulse" />
            <rect x="400" y="145" width="30" height="10" fill="#00E5FF" opacity="0.6" className="animate-pulse" style={{ animationDelay: '0.3s' }} />
            <rect x="800" y="445" width="30" height="10" fill="#00E5FF" opacity="0.6" className="animate-pulse" style={{ animationDelay: '0.6s' }} />
          </g>

          {/* Capacitors */}
          <g>
            <line x1="350" y1="295" x2="350" y2="305" stroke="#5B4FFF" strokeWidth="3" className="animate-pulse" />
            <line x1="360" y1="295" x2="360" y2="305" stroke="#5B4FFF" strokeWidth="3" className="animate-pulse" />
            <line x1="900" y1="595" x2="900" y2="605" stroke="#5B4FFF" strokeWidth="3" className="animate-pulse" style={{ animationDelay: '0.4s' }} />
            <line x1="910" y1="595" x2="910" y2="605" stroke="#5B4FFF" strokeWidth="3" className="animate-pulse" style={{ animationDelay: '0.4s' }} />
          </g>

          {/* Voltage Nodes */}
          <circle cx="250" cy="150" r="5" fill="#00E5FF" className="animate-pulse" />
          <circle cx="400" cy="300" r="5" fill="#00E5FF" className="animate-pulse" style={{ animationDelay: '0.2s' }} />
          <circle cx="800" cy="450" r="5" fill="#00E5FF" className="animate-pulse" style={{ animationDelay: '0.4s' }} />
          <circle cx="350" cy="500" r="5" fill="#00E5FF" className="animate-pulse" style={{ animationDelay: '0.6s' }} />
        </svg>
      </div>

      {/* Floating Icons */}
      <div className="absolute inset-0 pointer-events-none">
        <Cpu className="absolute top-20 left-20 w-12 h-12 text-primary-start opacity-30 animate-pulse" style={{ animationDelay: '0s' }} />
        <CircuitBoard className="absolute top-40 right-32 w-10 h-10 text-accent opacity-30 animate-pulse" style={{ animationDelay: '0.5s' }} />
        <Gauge className="absolute bottom-32 left-32 w-10 h-10 text-primary-end opacity-30 animate-pulse" style={{ animationDelay: '1s' }} />
        <Activity className="absolute bottom-20 right-20 w-12 h-12 text-accent opacity-30 animate-pulse" style={{ animationDelay: '1.5s' }} />
      </div>

      <div className="text-center animate-fade-in relative z-10">
        {/* Main Logo with Circuit Board */}
        <div className="relative mb-8">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-40 h-40 border-4 border-primary-start rounded-full animate-pulse-glow"></div>
            <div className="absolute w-32 h-32 border-2 border-accent rounded-full animate-ping opacity-30"></div>
          </div>
          
          {/* Central Icon */}
          <div className="relative z-10">
            <Zap className="w-20 h-20 mx-auto text-accent animate-pulse" fill="#00E5FF" />
          </div>
          
          {/* Circuit Board Pattern Around Logo */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 200">
            <defs>
              <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#5B4FFF" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#00E5FF" stopOpacity="1" />
                <stop offset="100%" stopColor="#8A6CFF" stopOpacity="0.8" />
              </linearGradient>
            </defs>
            
            {/* Outer Circuit Ring */}
            <circle cx="100" cy="100" r="80" stroke="url(#logoGradient)" strokeWidth="1" fill="none" opacity="0.5" className="animate-circuit-pulse" />
            <circle cx="100" cy="100" r="60" stroke="url(#logoGradient)" strokeWidth="1" fill="none" opacity="0.3" className="animate-circuit-pulse" style={{ animationDelay: '0.5s' }} />
            
            {/* Circuit Traces */}
            <path d="M 50 100 L 150 100 M 100 50 L 100 150 M 70 70 L 130 130 M 130 70 L 70 130" 
              stroke="url(#logoGradient)" 
              strokeWidth="1.5" 
              fill="none" 
              className="animate-circuit-pulse" 
            />
            
            {/* Component Nodes */}
            <circle cx="50" cy="100" r="3" fill="#00E5FF" className="animate-pulse" />
            <circle cx="150" cy="100" r="3" fill="#00E5FF" className="animate-pulse" style={{ animationDelay: '0.2s' }} />
            <circle cx="100" cy="50" r="3" fill="#00E5FF" className="animate-pulse" style={{ animationDelay: '0.4s' }} />
            <circle cx="100" cy="150" r="3" fill="#00E5FF" className="animate-pulse" style={{ animationDelay: '0.6s' }} />
          </svg>
        </div>

        {/* Enhanced Load Level with Voltage Indicator */}
        <div className="w-80 mx-auto mb-4">
          <div className="flex justify-between items-center text-sm text-gray-400 mb-2">
            <span className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-accent animate-pulse" />
              System Initializing
            </span>
            <span className="font-mono font-bold text-accent">{loadLevel}%</span>
          </div>
          <div className="h-3 bg-gray-800 rounded-full overflow-hidden relative">
            <div
              className="h-full gradient-primary transition-all duration-300 ease-out relative"
              style={{ width: `${loadLevel}%` }}
            >
              <div className="absolute inset-0 bg-accent opacity-50 animate-flow"></div>
              {/* Voltage Indicator */}
              <div className="absolute right-0 top-0 h-full w-2 bg-accent animate-pulse"></div>
            </div>
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0V</span>
            <span className="flex items-center gap-1">
              <Zap className="w-3 h-3" />
              {loadLevel * 3.3}V
            </span>
            <span>330V</span>
          </div>
        </div>

      </div>
    </div>
  )
}

export default SplashScreen
