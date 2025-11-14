import { useState } from 'react'
import {
  GraduationCap,
  Briefcase,
  Code,
  Award,
  Target,
  X,
  CircuitBoard,
  User,
  Download,
  FileText,
  Cpu,
} from 'lucide-react'
import ParticleBackground from './ParticleBackground'

function About() {
  const [selectedNode, setSelectedNode] = useState(null)
  const [connectedNodes, setConnectedNodes] = useState([])
  const [showResumeChip, setShowResumeChip] = useState(false)

  const nodes = [
    {
      id: 'education',
      icon: GraduationCap,
      position: { x: 50, y: 30 },
      title: 'Education',
      content: 'Electrical & Electronics Engineering degree with focus on PLC systems, embedded programming, and digital electronics.',
      details: {
        degree: 'Bachelor of Engineering (B.E.)',
        field: 'Electrical & Electronics Engineering',
        focus: 'PLC Systems, Embedded Programming, Digital Electronics',
        coursework: [
          'Industrial Automation & Control Systems',
          'Microcontrollers & Embedded Systems',
          'Digital Signal Processing',
          'Power Electronics',
          'Communication Systems',
          'Circuit Analysis & Design'
        ],
        highlights: 'Specialized in real-time embedded systems and industrial automation technologies.'
      }
    },
    {
      id: 'skills',
      icon: Code,
      position: { x: 20, y: 60 },
      title: 'Core Skills',
      content: 'Proficient in PLC programming (Siemens/Mitsubishi), Ladder Logic, TIA Portal, STM32/Arduino development, and embedded C programming.',
      details: {
        plc: ['Siemens S7-1200/1500', 'Mitsubishi FX Series', 'Ladder Logic', 'TIA Portal', 'SCADA Systems'],
        embedded: ['STM32 (ARM Cortex-M)', 'Arduino/ESP32', 'Embedded C/C++', 'RTOS', 'Device Drivers'],
        design: ['AutoCAD', 'Proteus', 'MATLAB/Simulink', 'PCB Design (Altium/KiCad)', 'Circuit Simulation'],
        programming: ['C/C++', 'Embedded C', 'Assembly', 'Java (Basic)', 'Python (Basic)'],
        protocols: ['CAN Bus', 'I2C', 'SPI', 'UART', 'Modbus', 'Ethernet/IP']
      }
    },
    {
      id: 'internships',
      icon: Briefcase,
      position: { x: 80, y: 60 },
      title: 'Internships',
      content: 'Hands-on experience in industrial automation, PLC systems integration, and embedded systems development through various internships.',
      details: {
        experience: [
          {
            role: 'PLC Systems Intern',
            company: 'Industrial Automation Firm',
            duration: '6 months',
            responsibilities: [
              'Programmed Siemens PLCs for industrial control systems',
              'Designed ladder logic for automated production lines',
              'Troubleshot and debugged PLC programs',
              'Integrated HMI systems with PLC controllers'
            ]
          },
          {
            role: 'Embedded Systems Intern',
            company: 'Electronics Development Lab',
            duration: '4 months',
            responsibilities: [
              'Developed firmware for STM32 microcontrollers',
              'Implemented communication protocols (CAN, I2C)',
              'Designed and tested PCB layouts',
              'Optimized embedded code for real-time performance'
            ]
          }
        ]
      }
    },
    {
      id: 'projects',
      icon: Target,
      position: { x: 50, y: 80 },
      title: 'Projects',
      content: 'Developed innovative solutions including Li-Fi vehicle safety systems, BMS ML cell-life prediction, and automated control systems.',
      details: {
        featured: [
          {
            name: 'Li-Fi Vehicle Safety System',
            tech: 'ESP32, Li-Fi Protocol, IoT',
            description: 'Real-time vehicle-to-vehicle communication using visible light'
          },
          {
            name: 'BMS ML Cell-Life Prediction',
            tech: 'STM32, CAN Bus, Machine Learning',
            description: 'Intelligent battery management with predictive analytics'
          },
          {
            name: 'Temperature-Controlled Fan',
            tech: 'Arduino, PWM, Sensors',
            description: 'Automated climate control system with adaptive speed control'
          }
        ],
        impact: 'Projects demonstrate expertise in embedded systems, IoT, and industrial automation.'
      }
    },
    {
      id: 'achievements',
      icon: Award,
      position: { x: 50, y: 50 },
      title: 'Achievements',
      content: 'Recognized for excellence in embedded systems design and automation solutions.',
      details: {
        awards: [
          'Excellence in Embedded Systems Design',
          'Outstanding Project in Industrial Automation',
          'Best Innovation in IoT Solutions'
        ],
        certifications: [
          'PLC Programming Certification',
          'Embedded Systems Development',
          'Industrial Automation Specialist'
        ],
        recognition: 'Consistently recognized for innovative solutions and technical excellence in engineering projects.'
      }
    },
  ]

  const handleNodeClick = (node) => {
    if (selectedNode === node.id) {
      setSelectedNode(null)
      setShowResumeChip(false)
    } else {
      const prevNode = selectedNode
      setSelectedNode(node.id)
      setShowResumeChip(true)
      
      // Auto-connect if another node was selected
      if (prevNode && prevNode !== node.id) {
        const connection = [prevNode, node.id].sort().join('-')
        if (!connectedNodes.includes(connection)) {
          setConnectedNodes([...connectedNodes, connection])
        }
      }
    }
  }

  const handleDownloadResume = () => {
    // Create a temporary link to download resume
    // Replace with actual resume file path when available
    const resumeUrl = '/resume.pdf' // Update with actual resume path
    const link = document.createElement('a')
    link.href = resumeUrl
    link.download = 'Madhan_B_Resume.pdf'
    link.target = '_blank'
    document.body.appendChild(link)
    
    // Try to download, if file doesn't exist, open in new tab
    link.click()
    
    // Clean up
    setTimeout(() => {
      document.body.removeChild(link)
    }, 100)
    
    // Show notification if file doesn't exist (optional)
    // You can add a toast notification here if needed
  }

  const getCombinedInfo = (node1, node2) => {
    const combinations = {
      'projects-skills': 'Projects utilize STM32, Arduino, and embedded C for real-time control and communication protocols.',
      'education-internships': 'Academic knowledge applied in industrial settings through internships in automation and PLC systems.',
      'skills-internships': 'Practical experience with Siemens and Mitsubishi PLCs, implementing ladder logic and TIA Portal configurations.',
    }
    const key = [node1, node2].sort().join('-')
    return combinations[key] || 'Connected expertise areas.'
  }

  return (
    <section
      id="about"
      className="min-h-screen py-20 px-4 relative overflow-hidden"
    >
      <ParticleBackground particleCount={50} speed={0.4} />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex items-center justify-center gap-3 mb-4">
          <User className="w-10 h-10 text-accent animate-pulse" />
          <h2 className="text-4xl md:text-5xl font-bold text-center gradient-text">
            About Me
          </h2>
          <CircuitBoard className="w-10 h-10 text-accent animate-pulse" style={{ animationDelay: '0.3s' }} />
        </div>
        <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
          Passionate Electrical & Electronics Engineer specializing in PLC systems,
          embedded development, and automation. Experienced in industrial applications
          and innovative IoT solutions.
        </p>

        {/* Interactive Circuit Board Display */}
        <div className="relative w-full max-w-5xl mx-auto">
          {/* PCB Background */}
          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-lg p-8 border-2 border-primary-start/30 shadow-2xl relative overflow-hidden">
            {/* PCB Grid Pattern */}
            <div className="absolute inset-0 opacity-10">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <pattern id="pcbGrid" width="5" height="5" patternUnits="userSpaceOnUse">
                    <path d="M 5 0 L 0 0 0 5" fill="none" stroke="#00E5FF" strokeWidth="0.1" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#pcbGrid)" />
              </svg>
            </div>

            {/* Circuit Board Label */}
            <div className="absolute top-4 left-4 z-10">
              <div className="bg-primary-start/20 px-3 py-1 rounded border border-primary-start/30">
                <span className="text-xs font-mono text-accent">PCB-ABOUT-V1.0</span>
              </div>
            </div>

            {/* Main Circuit SVG */}
            <div className="relative w-full aspect-square max-w-3xl mx-auto">
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full"
                aria-label="Interactive circuit board"
              >
                <defs>
                  <linearGradient id="nodeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#5B4FFF" />
                    <stop offset="100%" stopColor="#8A6CFF" />
                  </linearGradient>
                  <linearGradient id="traceGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#5B4FFF" stopOpacity="0.6" />
                    <stop offset="50%" stopColor="#00E5FF" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#8A6CFF" stopOpacity="0.6" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Enhanced Circuit Traces */}
                <g className="circuit-traces">
                  {/* Main traces */}
                  <path
                    d="M 20 60 L 50 50 L 50 30 M 50 50 L 80 60"
                    stroke="url(#traceGradient)"
                    strokeWidth="1"
                    fill="none"
                    className="animate-circuit-pulse"
                  />
                  <path
                    d="M 50 50 L 50 80"
                    stroke="url(#traceGradient)"
                    strokeWidth="1"
                    fill="none"
                    className="animate-circuit-pulse"
                    style={{ animationDelay: '0.5s' }}
                  />
                  <path
                    d="M 20 60 L 20 80 M 80 60 L 80 40"
                    stroke="url(#traceGradient)"
                    strokeWidth="0.8"
                    fill="none"
                    className="animate-circuit-pulse"
                    style={{ animationDelay: '0.3s' }}
                  />
                  
                  {/* Resistors on traces */}
                  <rect x="35" y="48" width="8" height="4" fill="#00E5FF" opacity="0.7" className="animate-pulse" />
                  <rect x="65" y="58" width="8" height="4" fill="#00E5FF" opacity="0.7" className="animate-pulse" style={{ animationDelay: '0.2s' }} />
                  
                  {/* Capacitors */}
                  <line x1="48" y1="28" x2="48" y2="32" stroke="#5B4FFF" strokeWidth="2" className="animate-pulse" />
                  <line x1="52" y1="28" x2="52" y2="32" stroke="#5B4FFF" strokeWidth="2" className="animate-pulse" />
                  
                  {/* Voltage nodes */}
                  <circle cx="20" cy="60" r="2" fill="#00E5FF" className="animate-pulse" />
                  <circle cx="80" cy="60" r="2" fill="#00E5FF" className="animate-pulse" style={{ animationDelay: '0.2s' }} />
                  <circle cx="50" cy="30" r="2" fill="#00E5FF" className="animate-pulse" style={{ animationDelay: '0.4s' }} />
                  <circle cx="50" cy="80" r="2" fill="#00E5FF" className="animate-pulse" style={{ animationDelay: '0.6s' }} />
                </g>

                {/* Component Nodes (IC Chips) */}
                {nodes.map((node) => {
                  const Icon = node.icon
                  const isSelected = selectedNode === node.id
                  return (
                    <g key={node.id}>
                      {/* IC Chip Body */}
                      <rect
                        x={node.position.x - 6}
                        y={node.position.y - 6}
                        width="12"
                        height="12"
                        fill={isSelected ? '#00E5FF' : '#5B4FFF'}
                        fillOpacity={isSelected ? '0.9' : '0.7'}
                        stroke={isSelected ? '#00E5FF' : '#8A6CFF'}
                        strokeWidth="0.5"
                        rx="1"
                        className="cursor-pointer transition-all"
                        filter={isSelected ? 'url(#glow)' : ''}
                        onClick={() => handleNodeClick(node)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            handleNodeClick(node)
                          }
                        }}
                        aria-label={`${node.title} node`}
                      />
                      
                      {/* Chip Pins */}
                      {[...Array(4)].map((_, i) => (
                        <line
                          key={`top-${i}`}
                          x1={node.position.x - 6 + (i * 4)}
                          y1={node.position.y - 6}
                          x2={node.position.x - 6 + (i * 4)}
                          y2={node.position.y - 8}
                          stroke={isSelected ? '#00E5FF' : '#5B4FFF'}
                          strokeWidth="0.5"
                          className="animate-pulse"
                          style={{ animationDelay: `${i * 0.1}s` }}
                        />
                      ))}
                      {[...Array(4)].map((_, i) => (
                        <line
                          key={`bottom-${i}`}
                          x1={node.position.x - 6 + (i * 4)}
                          y1={node.position.y + 6}
                          x2={node.position.x - 6 + (i * 4)}
                          y2={node.position.y + 8}
                          stroke={isSelected ? '#00E5FF' : '#5B4FFF'}
                          strokeWidth="0.5"
                          className="animate-pulse"
                          style={{ animationDelay: `${(i + 4) * 0.1}s` }}
                        />
                      ))}
                      
                      {/* Icon inside chip */}
                      <foreignObject
                        x={node.position.x - 5}
                        y={node.position.y - 5}
                        width="10"
                        height="10"
                      >
                        <div className="flex items-center justify-center w-full h-full">
                          <Icon
                            size={6}
                            className={`text-white ${isSelected ? 'animate-pulse' : ''}`}
                          />
                        </div>
                      </foreignObject>
                    </g>
                  )
                })}
              </svg>

              {/* Node Labels */}
              <div className="absolute inset-0 pointer-events-none">
                {nodes.map((node) => (
                  <div
                    key={node.id}
                    className="absolute transform -translate-x-1/2 -translate-y-full pointer-events-auto mb-2"
                    style={{
                      left: `${node.position.x}%`,
                      top: `${node.position.y}%`,
                    }}
                  >
                    <button
                      onClick={() => handleNodeClick(node)}
                      className={`px-3 py-1 text-xs rounded transition-all border ${
                        selectedNode === node.id
                          ? 'bg-accent text-dark font-semibold scale-110 border-accent'
                          : 'bg-gray-800/70 text-gray-300 hover:bg-gray-700/70 border-primary-start/30'
                      }`}
                      aria-label={node.title}
                    >
                      {node.title}
                    </button>
                  </div>
                ))}
              </div>
            </div>
            
            {/* PCB Footer Info */}
            <div className="absolute bottom-4 right-4 z-10">
              <div className="text-xs text-gray-500 font-mono">
                <span className="text-accent">VCC:</span> 5V | <span className="text-accent">GND:</span> 0V | <span className="text-accent">STATUS:</span> ACTIVE
              </div>
            </div>
          </div>
        </div>

        {/* Detail Panel - Popup Modal */}
        {selectedNode && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setSelectedNode(null)
                setShowResumeChip(false)
              }
            }}
          >
            <div 
              className="bg-gray-900/95 backdrop-blur-md rounded-lg p-6 border border-primary-start/30 relative max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-slide-up"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => {
                  setSelectedNode(null)
                  setShowResumeChip(false)
                }}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-10 bg-gray-800 rounded-full p-2 hover:bg-gray-700"
                aria-label="Close panel"
              >
                <X size={20} />
              </button>
              {(() => {
                const node = nodes.find((n) => n.id === selectedNode)
                if (!node) return null
                
                return (
                  <>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-2 rounded-lg gradient-primary">
                        <node.icon className="text-white" size={24} />
                      </div>
                      <h3 className="text-2xl font-bold">{node.title}</h3>
                    </div>
                    
                    <p className="text-gray-300 leading-relaxed mb-6">{node.content}</p>
                    
                    {/* Detailed Information Based on Node Type */}
                    <div className="space-y-4">
                      {node.id === 'education' && node.details && (
                        <div className="space-y-3">
                          <div>
                            <h4 className="text-lg font-semibold text-accent mb-2">Degree Information</h4>
                            <p className="text-gray-300"><strong>Degree:</strong> {node.details.degree}</p>
                            <p className="text-gray-300"><strong>Field:</strong> {node.details.field}</p>
                            <p className="text-gray-300"><strong>Focus:</strong> {node.details.focus}</p>
                          </div>
                          <div>
                            <h4 className="text-lg font-semibold text-accent mb-2">Key Coursework</h4>
                            <ul className="list-disc list-inside space-y-1 text-gray-300">
                              {node.details.coursework?.map((course, idx) => (
                                <li key={idx}>{course}</li>
                              ))}
                            </ul>
                          </div>
                          <p className="text-gray-300 italic">{node.details.highlights}</p>
                        </div>
                      )}
                      
                      {node.id === 'skills' && node.details && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <h4 className="text-lg font-semibold text-accent mb-2 flex items-center gap-2">
                              <Cpu size={18} /> PLC Systems
                            </h4>
                            <ul className="list-disc list-inside space-y-1 text-gray-300 text-sm">
                              {node.details.plc?.map((skill, idx) => (
                                <li key={idx}>{skill}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="text-lg font-semibold text-accent mb-2 flex items-center gap-2">
                              <Code size={18} /> Embedded Systems
                            </h4>
                            <ul className="list-disc list-inside space-y-1 text-gray-300 text-sm">
                              {node.details.embedded?.map((skill, idx) => (
                                <li key={idx}>{skill}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="text-lg font-semibold text-accent mb-2 flex items-center gap-2">
                              <CircuitBoard size={18} /> Design Tools
                            </h4>
                            <ul className="list-disc list-inside space-y-1 text-gray-300 text-sm">
                              {node.details.design?.map((skill, idx) => (
                                <li key={idx}>{skill}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="text-lg font-semibold text-accent mb-2">Communication Protocols</h4>
                            <div className="flex flex-wrap gap-2">
                              {node.details.protocols?.map((protocol, idx) => (
                                <span key={idx} className="px-2 py-1 text-xs rounded bg-primary-start/20 text-primary-end border border-primary-start/30">
                                  {protocol}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                      
                      {node.id === 'internships' && node.details && (
                        <div className="space-y-4">
                          {node.details.experience?.map((exp, idx) => (
                            <div key={idx} className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                              <h4 className="text-lg font-semibold text-accent mb-1">{exp.role}</h4>
                              <p className="text-gray-400 text-sm mb-2">{exp.company} • {exp.duration}</p>
                              <ul className="list-disc list-inside space-y-1 text-gray-300 text-sm">
                                {exp.responsibilities?.map((resp, rIdx) => (
                                  <li key={rIdx}>{resp}</li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}
                      
                      {node.id === 'projects' && node.details && (
                        <div className="space-y-3">
                          <h4 className="text-lg font-semibold text-accent mb-2">Featured Projects</h4>
                          {node.details.featured?.map((project, idx) => (
                            <div key={idx} className="bg-gray-800/50 rounded-lg p-3 border border-gray-700">
                              <h5 className="font-semibold text-white mb-1">{project.name}</h5>
                              <p className="text-xs text-gray-400 mb-2">{project.tech}</p>
                              <p className="text-sm text-gray-300">{project.description}</p>
                            </div>
                          ))}
                          <p className="text-gray-300 italic">{node.details.impact}</p>
                        </div>
                      )}
                      
                      {node.id === 'achievements' && node.details && (
                        <div className="space-y-4">
                          <div>
                            <h4 className="text-lg font-semibold text-accent mb-2 flex items-center gap-2">
                              <Award size={18} /> Awards & Recognition
                            </h4>
                            <ul className="list-disc list-inside space-y-1 text-gray-300">
                              {node.details.awards?.map((award, idx) => (
                                <li key={idx}>{award}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="text-lg font-semibold text-accent mb-2">Certifications</h4>
                            <ul className="list-disc list-inside space-y-1 text-gray-300">
                              {node.details.certifications?.map((cert, idx) => (
                                <li key={idx}>{cert}</li>
                              ))}
                            </ul>
                          </div>
                          <p className="text-gray-300 italic">{node.details.recognition}</p>
                        </div>
                      )}
                    </div>

                    {/* Sensor Chip Resume Download Button - Inside Modal */}
                    {showResumeChip && (
                      <div className="mt-6 max-w-md mx-auto animate-slide-up">
                        <div className="relative">
                          {/* Sensor Chip Container */}
                          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg p-6 border-2 border-primary-start/50 shadow-2xl relative overflow-hidden">
                {/* Chip Pins (Top) */}
                <div className="absolute top-0 left-0 right-0 flex justify-between px-2">
                  {[...Array(8)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1 h-3 bg-accent rounded-b opacity-60 animate-pulse"
                      style={{ animationDelay: `${i * 0.1}s` }}
                    />
                  ))}
                </div>
                
                {/* Chip Pins (Bottom) */}
                <div className="absolute bottom-0 left-0 right-0 flex justify-between px-2">
                  {[...Array(8)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1 h-3 bg-accent rounded-t opacity-60 animate-pulse"
                      style={{ animationDelay: `${(i + 8) * 0.1}s` }}
                    />
                  ))}
                </div>
                
                {/* Chip Label */}
                <div className="text-center mb-4 relative z-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-start/20 rounded border border-primary-start/30">
                    <Cpu size={16} className="text-accent" />
                    <span className="text-xs font-mono text-accent font-semibold">IC-2024-MB</span>
                  </div>
                </div>
                
                {/* Chip Content */}
                <div className="text-center space-y-3 relative z-10">
                  <div className="flex items-center justify-center gap-2">
                    <FileText className="w-6 h-6 text-accent animate-pulse" />
                    <h4 className="text-lg font-bold text-white">Resume Detected</h4>
                  </div>
                  <p className="text-sm text-gray-300">
                    Download complete professional profile
                  </p>
                  
                  {/* Download Button */}
                  <button
                    onClick={handleDownloadResume}
                    className="w-full mt-4 px-6 py-3 gradient-primary rounded-lg font-semibold text-white hover:opacity-90 transition-all hover:scale-105 flex items-center justify-center gap-2 animate-pulse-glow"
                  >
                    <Download size={20} />
                    Download Resume
                  </button>
                  
                  {/* Chip Specifications */}
                  <div className="mt-4 pt-4 border-t border-gray-700">
                    <div className="grid grid-cols-2 gap-2 text-xs text-gray-400">
                      <div>
                        <span className="text-accent">Type:</span> PDF
                      </div>
                      <div>
                        <span className="text-accent">Size:</span> ~2MB
                      </div>
                      <div>
                        <span className="text-accent">Format:</span> ATS Ready
                      </div>
                      <div>
                        <span className="text-accent">Status:</span> Available
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Animated Circuit Lines */}
                <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none">
                  <defs>
                    <linearGradient id="chipGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#5B4FFF" />
                      <stop offset="100%" stopColor="#00E5FF" />
                    </linearGradient>
                  </defs>
                  <rect x="10" y="10" width="calc(100% - 20)" height="calc(100% - 20)" 
                    stroke="url(#chipGradient)" strokeWidth="1" fill="none" rx="4" />
                  <line x1="20%" y1="0" x2="20%" y2="10" stroke="url(#chipGradient)" strokeWidth="1" />
                  <line x1="40%" y1="0" x2="40%" y2="10" stroke="url(#chipGradient)" strokeWidth="1" />
                  <line x1="60%" y1="0" x2="60%" y2="10" stroke="url(#chipGradient)" strokeWidth="1" />
                  <line x1="80%" y1="0" x2="80%" y2="10" stroke="url(#chipGradient)" strokeWidth="1" />
                  <line x1="20%" y1="100%" x2="20%" y2="calc(100% - 10)" stroke="url(#chipGradient)" strokeWidth="1" />
                  <line x1="40%" y1="100%" x2="40%" y2="calc(100% - 10)" stroke="url(#chipGradient)" strokeWidth="1" />
                  <line x1="60%" y1="100%" x2="60%" y2="calc(100% - 10)" stroke="url(#chipGradient)" strokeWidth="1" />
                  <line x1="80%" y1="100%" x2="80%" y2="calc(100% - 10)" stroke="url(#chipGradient)" strokeWidth="1" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    )}
                  </>
                )
              })()}
            </div>
          </div>
        )}

        {/* Combined Info Panel */}
        {connectedNodes.length > 0 && (
          <div className="mt-4 max-w-2xl mx-auto animate-slide-up">
            <div className="bg-gradient-to-r from-primary-start/20 to-primary-end/20 backdrop-blur-md rounded-lg p-6 border border-accent/30">
              <h3 className="text-xl font-bold mb-2 text-accent">Connected Insights</h3>
              {connectedNodes.map((conn, idx) => {
                const [n1, n2] = conn.split('-')
                return (
                  <p key={idx} className="text-gray-300">
                    {getCombinedInfo(n1, n2)}
                  </p>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default About

