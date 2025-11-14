import { useState } from 'react'
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Send,
  CheckCircle,
  AlertCircle,
  MessageSquare,
  AtSign,
  Download,
  FileText,
  Cpu,
} from 'lucide-react'
import ParticleBackground from './ParticleBackground'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    setSubmitStatus(null)

    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitStatus('success')
      setFormData({ name: '', email: '', message: '' })
      setErrors({})

      setTimeout(() => {
        setSubmitStatus(null)
      }, 5000)
    }, 1500)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleDownloadResume = () => {
    const resumeUrl = '/resume.pdf'
    const link = document.createElement('a')
    link.href = resumeUrl
    link.download = 'Madhan_B_Resume.pdf'
    link.target = '_blank'
    document.body.appendChild(link)
    link.click()
    setTimeout(() => {
      document.body.removeChild(link)
    }, 100)
  }

  return (
    <section
      id="contact"
      className="min-h-screen py-20 px-4 bg-gradient-to-b from-dark/95 to-dark relative overflow-hidden"
    >
      <ParticleBackground particleCount={55} speed={0.4} />
      
      {/* Resume Download Circuit Chip - Above Contact */}
      <div className="max-w-7xl mx-auto mb-12 relative z-10">
        <div className="max-w-md mx-auto animate-slide-up">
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
                  <span className="text-xs font-mono text-accent font-semibold">IC-RESUME-2024</span>
                </div>
              </div>
              
              {/* Chip Content */}
              <div className="text-center space-y-3 relative z-10">
                <div className="flex items-center justify-center gap-2">
                  <FileText className="w-6 h-6 text-accent animate-pulse" />
                  <h4 className="text-lg font-bold text-white">Resume Available</h4>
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
                  <linearGradient id="contactChipGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#5B4FFF" />
                    <stop offset="100%" stopColor="#00E5FF" />
                  </linearGradient>
                </defs>
                <rect x="10" y="10" width="calc(100% - 20)" height="calc(100% - 20)" 
                  stroke="url(#contactChipGradient)" strokeWidth="1" fill="none" rx="4" />
                <line x1="20%" y1="0" x2="20%" y2="10" stroke="url(#contactChipGradient)" strokeWidth="1" />
                <line x1="40%" y1="0" x2="40%" y2="10" stroke="url(#contactChipGradient)" strokeWidth="1" />
                <line x1="60%" y1="0" x2="60%" y2="10" stroke="url(#contactChipGradient)" strokeWidth="1" />
                <line x1="80%" y1="0" x2="80%" y2="10" stroke="url(#contactChipGradient)" strokeWidth="1" />
                <line x1="20%" y1="100%" x2="20%" y2="calc(100% - 10)" stroke="url(#contactChipGradient)" strokeWidth="1" />
                <line x1="40%" y1="100%" x2="40%" y2="calc(100% - 10)" stroke="url(#contactChipGradient)" strokeWidth="1" />
                <line x1="60%" y1="100%" x2="60%" y2="calc(100% - 10)" stroke="url(#contactChipGradient)" strokeWidth="1" />
                <line x1="80%" y1="100%" x2="80%" y2="calc(100% - 10)" stroke="url(#contactChipGradient)" strokeWidth="1" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      {/* Background Circuit Pattern */}
      <div className="absolute inset-0 opacity-5 z-0">
        <svg className="w-full h-full" viewBox="0 0 1200 800">
          <path
            d="M 200 100 L 400 100 L 400 300 L 600 300 L 600 100 L 800 100"
            stroke="#00E5FF"
            strokeWidth="2"
            fill="none"
            className="animate-circuit-pulse"
          />
          <path
            d="M 300 500 L 500 500 L 500 700 L 700 700"
            stroke="#5B4FFF"
            strokeWidth="2"
            fill="none"
            className="animate-circuit-pulse"
            style={{ animationDelay: '1s' }}
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex items-center justify-center gap-3 mb-4">
          <MessageSquare className="w-10 h-10 text-accent animate-pulse" />
          <h2 className="text-4xl md:text-5xl font-bold text-center gradient-text">
            Get In Touch
          </h2>
          <AtSign className="w-10 h-10 text-accent animate-pulse" style={{ animationDelay: '0.3s' }} />
        </div>
        <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
          Let's connect and discuss opportunities in embedded systems, automation, and engineering
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Information */}
          <div className="space-y-6 animate-slide-up">
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-lg p-6 border border-gray-800">
              <h3 className="text-2xl font-bold mb-6 text-accent">Contact Information</h3>
              <div className="space-y-4">
                <a
                  href="mailto:madhan231003@gmail.com"
                  className="flex items-center gap-4 p-4 rounded-lg bg-gray-800/50 hover:bg-gray-800 transition-colors group"
                >
                  <div className="p-2 rounded-lg gradient-primary group-hover:scale-110 transition-transform">
                    <Mail size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Email</p>
                    <p className="text-white group-hover:text-accent transition-colors">
                      madhan231003@gmail.com
                    </p>
                  </div>
                </a>

                <a
                  href="tel:+919025996705"
                  className="flex items-center gap-4 p-4 rounded-lg bg-gray-800/50 hover:bg-gray-800 transition-colors group"
                >
                  <div className="p-2 rounded-lg gradient-primary group-hover:scale-110 transition-transform">
                    <Phone size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Phone</p>
                    <p className="text-white group-hover:text-accent transition-colors">
                      +91 9025996705
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-lg bg-gray-800/50">
                  <div className="p-2 rounded-lg gradient-primary">
                    <MapPin size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Location</p>
                    <p className="text-white">Bangalore, Karnataka, India</p>
                  </div>
                </div>

                <a
                  href="https://www.linkedin.com/in/madhan23"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-lg bg-gray-800/50 hover:bg-gray-800 transition-colors group"
                >
                  <div className="p-2 rounded-lg gradient-primary group-hover:scale-110 transition-transform">
                    <Linkedin size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">LinkedIn</p>
                    <p className="text-white group-hover:text-accent transition-colors">
                      linkedin.com/in/madhan23
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <form
              onSubmit={handleSubmit}
              className="bg-gray-900/50 backdrop-blur-sm rounded-lg p-6 border border-gray-800 space-y-6"
            >
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg bg-gray-800 border ${
                    errors.name
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-gray-700 focus:border-primary-start'
                  } text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-start/50 transition-colors`}
                  placeholder="Your name"
                  aria-invalid={errors.name ? 'true' : 'false'}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && (
                  <p
                    id="name-error"
                    className="mt-1 text-sm text-red-400 flex items-center gap-1"
                    role="alert"
                  >
                    <AlertCircle size={14} />
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg bg-gray-800 border ${
                    errors.email
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-gray-700 focus:border-primary-start'
                  } text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-start/50 transition-colors`}
                  placeholder="your.email@example.com"
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && (
                  <p
                    id="email-error"
                    className="mt-1 text-sm text-red-400 flex items-center gap-1"
                    role="alert"
                  >
                    <AlertCircle size={14} />
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className={`w-full px-4 py-3 rounded-lg bg-gray-800 border ${
                    errors.message
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-gray-700 focus:border-primary-start'
                  } text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-start/50 transition-colors resize-none`}
                  placeholder="Your message..."
                  aria-invalid={errors.message ? 'true' : 'false'}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && (
                  <p
                    id="message-error"
                    className="mt-1 text-sm text-red-400 flex items-center gap-1"
                    role="alert"
                  >
                    <AlertCircle size={14} />
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-6 py-3 gradient-primary rounded-lg font-semibold text-white hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 hover:scale-105"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    Send Message
                  </>
                )}
              </button>

              {submitStatus === 'success' && (
                <div
                  className="p-4 rounded-lg bg-green-500/20 border border-green-500/50 flex items-center gap-2 text-green-400 animate-fade-in"
                  role="alert"
                >
                  <CheckCircle size={20} />
                  <p>Message sent successfully! I'll get back to you soon.</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact

