import { useEffect, useRef, useState } from 'react'
import {
  Cpu,
  Code,
  Settings,
  FileCode,
  Wrench,
  Zap,
  Brain,
} from 'lucide-react'
import ParticleBackground from './ParticleBackground'

function Skills() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const skillCategories = [
    {
      title: 'PLC Programming',
      icon: Settings,
      skills: [
        { name: 'Siemens PLC', level: 90 },
        { name: 'Mitsubishi PLC', level: 85 },
        { name: 'Ladder Logic', level: 92 },
        { name: 'TIA Portal', level: 88 },
      ],
    },
    {
      title: 'Embedded Systems',
      icon: Cpu,
      skills: [
        { name: 'STM32', level: 85 },
        { name: 'Arduino', level: 90 },
        { name: 'Embedded C', level: 88 },
        { name: 'C Programming', level: 85 },
      ],
    },
    {
      title: 'Design & Simulation',
      icon: FileCode,
      skills: [
        { name: 'AutoCAD', level: 80 },
        { name: 'MATLAB/Simulink', level: 82 },
        { name: 'Proteus', level: 85 },
        { name: 'PCB Design', level: 78 },
      ],
    },
    {
      title: 'Programming',
      icon: Code,
      skills: [
        { name: 'C/C++', level: 88 },
        { name: 'Embedded C', level: 90 },
        { name: 'Java (Basic)', level: 70 },
        { name: 'Assembly', level: 75 },
      ],
    },
    {
      title: 'Tools & Technologies',
      icon: Wrench,
      skills: [
        { name: 'CAN Bus', level: 80 },
        { name: 'IoT Protocols', level: 85 },
        { name: 'Version Control', level: 75 },
        { name: 'Debugging Tools', level: 88 },
      ],
    },
  ]

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="min-h-screen py-20 px-4 relative overflow-hidden"
    >
      <ParticleBackground particleCount={45} speed={0.35} />
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 z-0">
        <svg className="w-full h-full" viewBox="0 0 1200 800">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="#00E5FF"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Brain className="w-10 h-10 text-accent animate-pulse" />
          <h2 className="text-4xl md:text-5xl font-bold text-center gradient-text">
            Skills
          </h2>
          <Zap className="w-10 h-10 text-accent animate-pulse" style={{ animationDelay: '0.3s' }} />
        </div>
        <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
          Technical expertise across embedded systems, automation, and industrial control
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, catIndex) => {
            const Icon = category.icon
            return (
              <div
                key={category.title}
                className="bg-gray-900/50 backdrop-blur-sm rounded-lg p-6 border border-gray-800 hover:border-primary-start transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${catIndex * 0.1}s` }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg gradient-primary">
                    <Icon size={24} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold">{category.title}</h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-300">
                          {skill.name}
                        </span>
                        <span className="text-sm text-accent font-semibold">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className="h-full gradient-primary transition-all duration-1000 ease-out relative"
                          style={{
                            width: isVisible ? `${skill.level}%` : '0%',
                            transitionDelay: `${(catIndex * 0.1 + skillIndex * 0.1)}s`,
                          }}
                        >
                          <div className="absolute inset-0 bg-accent opacity-30 animate-pulse"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Additional Skills Tags */}
        <div className="mt-12 text-center">
          <h3 className="text-2xl font-bold mb-6 flex items-center justify-center gap-2">
            <Zap className="text-accent" size={24} />
            Additional Expertise
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Digital Electronics',
              'Analog Circuits',
              'Microcontrollers',
              'Sensor Integration',
              'Communication Protocols',
              'System Integration',
              'Troubleshooting',
              'Documentation',
            ].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-full bg-primary-start/20 text-primary-end border border-primary-start/30 hover:border-accent transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills

