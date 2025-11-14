import { useState } from 'react'
import { ExternalLink, X, Code, Cpu, Thermometer, Radio, Battery, Zap, Wifi } from 'lucide-react'
import ParticleBackground from './ParticleBackground'

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)

  const projects = [
    {
      id: 'lifi',
      title: 'Li-Fi Vehicle Safety System',
      description: 'IoT-based vehicle-to-vehicle communication system using ESP32 for real-time safety alerts.',
      tech: ['ESP32', 'Li-Fi', 'IoT', 'C++', 'Arduino'],
      icon: Radio,
      details: {
        overview: 'Developed a Li-Fi (Light Fidelity) based communication system for vehicle-to-vehicle safety alerts using ESP32 microcontrollers.',
        features: [
          'Real-time data transmission using visible light communication',
          'ESP32-based receiver and transmitter modules',
          'Low-latency safety alert system',
          'Energy-efficient design',
        ],
        technologies: 'ESP32, Arduino IDE, C++, Li-Fi Protocol, LED Drivers',
      },
    },
    {
      id: 'bms',
      title: 'BMS ML Cell-Life Prediction',
      description: 'Battery Management System with machine learning for predicting cell life using STM32 and CAN bus.',
      tech: ['STM32', 'CAN Bus', 'Machine Learning', 'Embedded C', 'MATLAB'],
      icon: Battery,
      details: {
        overview: 'Implemented a Battery Management System with machine learning capabilities for predicting battery cell life using STM32 microcontrollers and CAN bus communication.',
        features: [
          'Real-time battery monitoring and data collection',
          'CAN bus communication protocol implementation',
          'ML-based cell life prediction algorithms',
          'STM32 firmware development',
        ],
        technologies: 'STM32, CAN Bus, Embedded C, MATLAB, Machine Learning Models',
      },
    },
    {
      id: 'fan',
      title: 'Automatic Temperature-Controlled Fan',
      description: 'Smart fan system with automatic speed control based on ambient temperature using Arduino.',
      tech: ['Arduino', 'Temperature Sensor', 'PWM', 'C++'],
      icon: Thermometer,
      details: {
        overview: 'Designed and implemented an automatic temperature-controlled fan system using Arduino with PWM-based speed control.',
        features: [
          'Temperature sensor integration (LM35/DHT22)',
          'PWM-based fan speed control',
          'Automatic threshold-based operation',
          'LCD display for temperature and fan status',
        ],
        technologies: 'Arduino Uno, Temperature Sensors, PWM, C++, LCD Display',
      },
    },
  ]

  return (
    <section
      id="projects"
      className="min-h-screen py-20 px-4 bg-gradient-to-b from-dark to-dark/95 relative overflow-hidden"
    >
      <ParticleBackground particleCount={40} speed={0.3} />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Code className="w-10 h-10 text-accent animate-pulse" />
          <h2 className="text-4xl md:text-5xl font-bold text-center gradient-text">
            Projects
          </h2>
          <Cpu className="w-10 h-10 text-accent animate-pulse" style={{ animationDelay: '0.3s' }} />
        </div>
        <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
          Innovative engineering solutions combining embedded systems, IoT, and automation
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const Icon = project.icon
            return (
              <div
                key={project.id}
                className="group bg-gray-900/50 backdrop-blur-sm rounded-lg p-6 border border-gray-800 hover:border-primary-start transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary-start/20 cursor-pointer animate-slide-up relative overflow-hidden"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => setSelectedProject(project)}
              >
                {/* Animated background glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-start/10 to-primary-end/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 rounded-lg gradient-primary group-hover:scale-110 transition-transform">
                      <Icon size={24} className="text-white" />
                    </div>
                    <ExternalLink
                      size={20}
                      className="text-gray-400 group-hover:text-accent transition-colors group-hover:scale-110"
                    />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-white group-hover:text-accent transition-colors flex items-center gap-2">
                    {project.id === 'lifi' && <Wifi className="w-5 h-5 text-accent" />}
                    {project.id === 'bms' && <Battery className="w-5 h-5 text-accent" />}
                    {project.id === 'fan' && <Zap className="w-5 h-5 text-accent" />}
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs rounded bg-primary-start/20 text-primary-end border border-primary-start/30 hover:border-accent transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-gray-900 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-primary-start/30 relative">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-10"
              aria-label="Close modal"
            >
              <X size={24} />
            </button>
            <div className="p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 rounded-lg gradient-primary">
                  <selectedProject.icon size={32} className="text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold mb-2">{selectedProject.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-sm rounded-full bg-primary-start/20 text-primary-end border border-primary-start/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-xl font-semibold mb-2 text-accent">Overview</h4>
                  <p className="text-gray-300 leading-relaxed">
                    {selectedProject.details.overview}
                  </p>
                </div>

                <div>
                  <h4 className="text-xl font-semibold mb-2 text-accent">Key Features</h4>
                  <ul className="list-disc list-inside space-y-2 text-gray-300">
                    {selectedProject.details.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xl font-semibold mb-2 text-accent">Technologies</h4>
                  <p className="text-gray-300">{selectedProject.details.technologies}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Projects

