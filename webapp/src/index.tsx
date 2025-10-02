import { Hono } from 'hono'
import { renderer } from './renderer'
import { serveStatic } from 'hono/cloudflare-workers'
import { cors } from 'hono/cors'

const app = new Hono()

app.use(renderer)
app.use('/static/*', serveStatic({ root: './public' }))
app.use('/api/*', cors())

// Main homepage
app.get('/', (c) => {
  return c.render(
    <div>
      {/* Header/Navigation */}
      <header class="gradient-bg shadow-lg sticky top-0 z-50">
        <nav class="container mx-auto px-6 py-4">
          <div class="flex items-center justify-between">
            <div class="flex items-center">
              <i class="fas fa-shield-alt text-white text-2xl mr-3"></i>
              <h1 class="text-white text-xl font-bold">CyberSec Professional</h1>
            </div>
            <div class="hidden md:flex space-x-6">
              <a href="#home" class="text-white hover:text-blue-200 transition duration-300">Home</a>
              <a href="#services" class="text-white hover:text-blue-200 transition duration-300">Services</a>
              <a href="#about" class="text-white hover:text-blue-200 transition duration-300">About</a>
              <a href="#contact" class="text-white hover:text-blue-200 transition duration-300">Contact</a>
            </div>
            <button class="md:hidden text-white">
              <i class="fas fa-bars"></i>
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" class="gradient-bg text-white py-20">
        <div class="container mx-auto px-6 text-center">
          <div class="max-w-4xl mx-auto">
            <h1 class="text-5xl md:text-6xl font-bold mb-6">
              Expert Cybersecurity & 
              <span class="block">Technology Solutions</span>
            </h1>
            <p class="text-xl md:text-2xl mb-8 text-blue-100">
              Protecting your digital assets with comprehensive security auditing, compliance consulting, 
              and cutting-edge technology services
            </p>
            <div class="flex flex-col md:flex-row gap-4 justify-center">
              <a href="#services" class="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition duration-300">
                <i class="fas fa-shield-alt mr-2"></i>
                Explore Services
              </a>
              <a href="#contact" class="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition duration-300">
                <i class="fas fa-envelope mr-2"></i>
                Get Quote
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" class="py-20 bg-white">
        <div class="container mx-auto px-6">
          <div class="text-center mb-16">
            <h2 class="text-4xl font-bold mb-4 text-gradient">Professional Services</h2>
            <p class="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive cybersecurity and technology solutions tailored to protect and optimize your business operations
            </p>
          </div>

          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Cybersecurity Services */}
            <div class="bg-white p-8 rounded-xl shadow-lg border card-hover">
              <div class="w-16 h-16 bg-red-100 rounded-lg flex items-center justify-center mb-6">
                <i class="fas fa-security text-red-600 text-2xl"></i>
              </div>
              <h3 class="text-xl font-bold mb-4">Cybersecurity Awareness Training</h3>
              <p class="text-gray-600 mb-4">
                Comprehensive security awareness programs to educate your team on the latest threats, 
                phishing prevention, and security best practices.
              </p>
              <ul class="text-sm text-gray-500 space-y-2">
                <li><i class="fas fa-check text-green-500 mr-2"></i>Interactive training modules</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Phishing simulation tests</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Compliance certification</li>
              </ul>
            </div>

            <div class="bg-white p-8 rounded-xl shadow-lg border card-hover">
              <div class="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <i class="fas fa-search text-blue-600 text-2xl"></i>
              </div>
              <h3 class="text-xl font-bold mb-4">Cybersecurity Auditing Consultance</h3>
              <p class="text-gray-600 mb-4">
                Professional security audits and vulnerability assessments to identify and mitigate risks 
                in your IT infrastructure and processes.
              </p>
              <ul class="text-sm text-gray-500 space-y-2">
                <li><i class="fas fa-check text-green-500 mr-2"></i>Vulnerability assessments</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Penetration testing</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Detailed audit reports</li>
              </ul>
            </div>

            <div class="bg-white p-8 rounded-xl shadow-lg border card-hover">
              <div class="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                <i class="fas fa-clipboard-check text-purple-600 text-2xl"></i>
              </div>
              <h3 class="text-xl font-bold mb-4">Vendor Risk Assessment</h3>
              <p class="text-gray-600 mb-4">
                Comprehensive vendor risk assessment checklists and evaluation processes to ensure 
                third-party security compliance and risk mitigation.
              </p>
              <ul class="text-sm text-gray-500 space-y-2">
                <li><i class="fas fa-check text-green-500 mr-2"></i>Risk assessment frameworks</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Vendor security evaluation</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Compliance monitoring</li>
              </ul>
            </div>

            <div class="bg-white p-8 rounded-xl shadow-lg border card-hover">
              <div class="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                <i class="fas fa-file-shield text-green-600 text-2xl"></i>
              </div>
              <h3 class="text-xl font-bold mb-4">Compliance Evidence Collection</h3>
              <p class="text-gray-600 mb-4">
                Systematic collection and documentation of cybersecurity and compliance evidence 
                for regulatory requirements and audit preparation.
              </p>
              <ul class="text-sm text-gray-500 space-y-2">
                <li><i class="fas fa-check text-green-500 mr-2"></i>Regulatory compliance</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Audit documentation</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Evidence management</li>
              </ul>
            </div>

            <div class="bg-white p-8 rounded-xl shadow-lg border card-hover">
              <div class="w-16 h-16 bg-yellow-100 rounded-lg flex items-center justify-center mb-6">
                <i class="fas fa-inventory text-yellow-600 text-2xl"></i>
              </div>
              <h3 class="text-xl font-bold mb-4">Assets Inventory & Classification</h3>
              <p class="text-gray-600 mb-4">
                Complete asset inventory management and classification systems to track, categorize, 
                and secure all organizational assets effectively.
              </p>
              <ul class="text-sm text-gray-500 space-y-2">
                <li><i class="fas fa-check text-green-500 mr-2"></i>Asset discovery & mapping</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Classification frameworks</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Inventory management</li>
              </ul>
            </div>

            <div class="bg-white p-8 rounded-xl shadow-lg border card-hover">
              <div class="w-16 h-16 bg-indigo-100 rounded-lg flex items-center justify-center mb-6">
                <i class="fab fa-microsoft text-indigo-600 text-2xl"></i>
              </div>
              <h3 class="text-xl font-bold mb-4">Office 365 Services</h3>
              <p class="text-gray-600 mb-4">
                Complete Office 365 implementation, migration, security configuration, and data 
                classification services for optimal productivity and security.
              </p>
              <ul class="text-sm text-gray-500 space-y-2">
                <li><i class="fas fa-check text-green-500 mr-2"></i>O365 setup & migration</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Security configuration</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Data classification</li>
              </ul>
            </div>

            {/* Technology Services */}
            <div class="bg-white p-8 rounded-xl shadow-lg border card-hover">
              <div class="w-16 h-16 bg-pink-100 rounded-lg flex items-center justify-center mb-6">
                <i class="fas fa-robot text-pink-600 text-2xl"></i>
              </div>
              <h3 class="text-xl font-bold mb-4">Cybersecurity Virtual Assistant</h3>
              <p class="text-gray-600 mb-4">
                Dedicated virtual assistant specializing in cybersecurity tasks, compliance monitoring, 
                and security operations support.
              </p>
              <ul class="text-sm text-gray-500 space-y-2">
                <li><i class="fas fa-check text-green-500 mr-2"></i>Security monitoring</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Compliance tracking</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Administrative support</li>
              </ul>
            </div>

            <div class="bg-white p-8 rounded-xl shadow-lg border card-hover">
              <div class="w-16 h-16 bg-teal-100 rounded-lg flex items-center justify-center mb-6">
                <i class="fas fa-palette text-teal-600 text-2xl"></i>
              </div>
              <h3 class="text-xl font-bold mb-4">Virtual Graphic Design</h3>
              <p class="text-gray-600 mb-4">
                Professional graphic design services including branding, marketing materials, 
                web graphics, and visual identity development.
              </p>
              <ul class="text-sm text-gray-500 space-y-2">
                <li><i class="fas fa-check text-green-500 mr-2"></i>Brand identity design</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Marketing materials</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Web graphics & UI/UX</li>
              </ul>
            </div>

            <div class="bg-white p-8 rounded-xl shadow-lg border card-hover">
              <div class="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center mb-6">
                <i class="fas fa-cloud text-orange-600 text-2xl"></i>
              </div>
              <h3 class="text-xl font-bold mb-4">Virtual Cloud Hosting Services</h3>
              <p class="text-gray-600 mb-4">
                Secure cloud hosting solutions with managed services, scalable infrastructure, 
                and 24/7 monitoring for optimal performance and security.
              </p>
              <ul class="text-sm text-gray-500 space-y-2">
                <li><i class="fas fa-check text-green-500 mr-2"></i>Cloud infrastructure setup</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Managed hosting services</li>
                <li><i class="fas fa-check text-green-500 mr-2"></i>Security & monitoring</li>
              </ul>
            </div>
          </div>

          {/* Additional Services Banner */}
          <div class="mt-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-white text-center">
            <h3 class="text-2xl font-bold mb-4">
              <i class="fas fa-plus-circle mr-2"></i>
              Additional Services Available
            </h3>
            <p class="text-lg mb-6">
              We also provide freelancing services, custom security solutions, and specialized consulting 
              tailored to your specific business needs.
            </p>
            <a href="#contact" class="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition duration-300">
              Discuss Your Requirements
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" class="py-20 bg-gray-50">
        <div class="container mx-auto px-6">
          <div class="max-w-4xl mx-auto text-center">
            <h2 class="text-4xl font-bold mb-8 text-gradient">Why Choose Our Services?</h2>
            
            <div class="grid md:grid-cols-3 gap-8 mt-12">
              <div class="text-center">
                <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i class="fas fa-certificate text-blue-600 text-xl"></i>
                </div>
                <h3 class="text-xl font-bold mb-2">Expert Certified</h3>
                <p class="text-gray-600">Industry-certified professionals with extensive cybersecurity experience</p>
              </div>
              
              <div class="text-center">
                <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i class="fas fa-clock text-green-600 text-xl"></i>
                </div>
                <h3 class="text-xl font-bold mb-2">24/7 Support</h3>
                <p class="text-gray-600">Round-the-clock support and monitoring for critical security needs</p>
              </div>
              
              <div class="text-center">
                <div class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i class="fas fa-shield-alt text-purple-600 text-xl"></i>
                </div>
                <h3 class="text-xl font-bold mb-2">Proven Results</h3>
                <p class="text-gray-600">Track record of successful security implementations and compliance achievements</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" class="py-20 bg-white">
        <div class="container mx-auto px-6">
          <div class="max-w-4xl mx-auto">
            <div class="text-center mb-12">
              <h2 class="text-4xl font-bold mb-4 text-gradient">Get In Touch</h2>
              <p class="text-xl text-gray-600">Ready to secure your business? Let's discuss your cybersecurity needs.</p>
            </div>

            <div class="grid md:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div>
                <form class="space-y-6">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Name</label>
                    <input type="text" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Your Name" />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input type="email" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="your.email@company.com" />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Service Interest</label>
                    <select class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option>Select a service...</option>
                      <option>Cybersecurity Awareness Training</option>
                      <option>Security Auditing & Consulting</option>
                      <option>Vendor Risk Assessment</option>
                      <option>Compliance & Evidence Collection</option>
                      <option>Office 365 Services</option>
                      <option>Virtual Assistant Services</option>
                      <option>Cloud Hosting Services</option>
                      <option>Other/Custom Requirements</option>
                    </select>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Message</label>
                    <textarea class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" rows="4" placeholder="Tell us about your cybersecurity needs..."></textarea>
                  </div>
                  <button type="submit" class="w-full gradient-bg text-white py-3 rounded-lg font-semibold hover:opacity-90 transition duration-300">
                    <i class="fas fa-paper-plane mr-2"></i>
                    Send Message
                  </button>
                </form>
              </div>

              {/* Contact Information */}
              <div class="space-y-8">
                <div>
                  <h3 class="text-xl font-bold mb-4">Contact Information</h3>
                  <div class="space-y-4">
                    <div class="flex items-center">
                      <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                        <i class="fas fa-envelope text-blue-600"></i>
                      </div>
                      <div>
                        <p class="font-medium">Email</p>
                        <p class="text-gray-600">contact@cybersecpro.com</p>
                      </div>
                    </div>
                    <div class="flex items-center">
                      <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                        <i class="fas fa-phone text-green-600"></i>
                      </div>
                      <div>
                        <p class="font-medium">Phone</p>
                        <p class="text-gray-600">+1 (555) 123-4567</p>
                      </div>
                    </div>
                    <div class="flex items-center">
                      <div class="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                        <i class="fas fa-map-marker-alt text-purple-600"></i>
                      </div>
                      <div>
                        <p class="font-medium">Location</p>
                        <p class="text-gray-600">Remote Services Worldwide</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="bg-gray-50 p-6 rounded-lg">
                  <h4 class="font-bold mb-3">Quick Response</h4>
                  <p class="text-gray-600 text-sm mb-4">
                    We typically respond to all inquiries within 24 hours. For urgent security matters, 
                    please call our emergency response line.
                  </p>
                  <div class="flex space-x-4">
                    <a href="#" class="text-blue-600 hover:text-blue-800">
                      <i class="fab fa-linkedin text-xl"></i>
                    </a>
                    <a href="#" class="text-blue-400 hover:text-blue-600">
                      <i class="fab fa-twitter text-xl"></i>
                    </a>
                    <a href="#" class="text-gray-800 hover:text-gray-600">
                      <i class="fab fa-github text-xl"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer class="bg-gray-900 text-white py-12">
        <div class="container mx-auto px-6">
          <div class="grid md:grid-cols-4 gap-8">
            <div>
              <div class="flex items-center mb-4">
                <i class="fas fa-shield-alt text-blue-400 text-xl mr-2"></i>
                <span class="font-bold text-lg">CyberSec Professional</span>
              </div>
              <p class="text-gray-400">
                Protecting your digital assets with expert cybersecurity and technology solutions.
              </p>
            </div>
            
            <div>
              <h4 class="font-bold mb-4">Services</h4>
              <ul class="space-y-2 text-gray-400">
                <li><a href="#" class="hover:text-white">Security Training</a></li>
                <li><a href="#" class="hover:text-white">Auditing & Consulting</a></li>
                <li><a href="#" class="hover:text-white">Risk Assessment</a></li>
                <li><a href="#" class="hover:text-white">Office 365 Services</a></li>
              </ul>
            </div>
            
            <div>
              <h4 class="font-bold mb-4">Technology</h4>
              <ul class="space-y-2 text-gray-400">
                <li><a href="#" class="hover:text-white">Cloud Hosting</a></li>
                <li><a href="#" class="hover:text-white">Virtual Assistant</a></li>
                <li><a href="#" class="hover:text-white">Graphic Design</a></li>
                <li><a href="#" class="hover:text-white">Freelancing</a></li>
              </ul>
            </div>
            
            <div>
              <h4 class="font-bold mb-4">Contact</h4>
              <ul class="space-y-2 text-gray-400">
                <li>Email: contact@cybersecpro.com</li>
                <li>Phone: +1 (555) 123-4567</li>
                <li>Available 24/7</li>
              </ul>
            </div>
          </div>
          
          <div class="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 CyberSec Professional. All rights reserved. | Protecting your digital future.</p>
          </div>
        </div>
      </footer>

      {/* JavaScript for smooth scrolling and interactions */}
      <script>{`
        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
          anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
              target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
              });
            }
          });
        });

        // Mobile menu toggle
        const mobileMenuBtn = document.querySelector('.md\\:hidden button');
        const mobileMenu = document.querySelector('nav .hidden.md\\:flex');
        
        if (mobileMenuBtn && mobileMenu) {
          mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
          });
        }

        // Contact form handling
        const contactForm = document.querySelector('form');
        if (contactForm) {
          contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you within 24 hours.');
          });
        }

        // Add scroll effect to header
        window.addEventListener('scroll', function() {
          const header = document.querySelector('header');
          if (window.scrollY > 100) {
            header.classList.add('bg-opacity-95');
          } else {
            header.classList.remove('bg-opacity-95');
          }
        });
      `}</script>
    </div>,
    'Professional Cybersecurity & Technology Services - Portfolio'
  )
})

// API Routes
app.post('/api/contact', async (c) => {
  try {
    const formData = await c.req.json()
    
    // Here you would integrate with email service
    // For now, we'll just return a success response
    console.log('Contact form submission:', formData)
    
    return c.json({ 
      success: true, 
      message: 'Thank you for your message! We will contact you within 24 hours.' 
    })
  } catch (error) {
    return c.json({ 
      success: false, 
      message: 'Sorry, there was an error sending your message. Please try again.' 
    }, 400)
  }
})

app.get('/api/services', (c) => {
  return c.json({
    services: [
      {
        id: 'cybersecurity-training',
        name: 'Cybersecurity Awareness Training',
        category: 'Security',
        description: 'Comprehensive security awareness programs for your team',
        features: ['Interactive training modules', 'Phishing simulation tests', 'Compliance certification']
      },
      {
        id: 'security-auditing',
        name: 'Cybersecurity Auditing Consultance',
        category: 'Security',
        description: 'Professional security audits and vulnerability assessments',
        features: ['Vulnerability assessments', 'Penetration testing', 'Detailed audit reports']
      },
      {
        id: 'vendor-risk',
        name: 'Vendor Risk Assessment',
        category: 'Risk Management',
        description: 'Comprehensive vendor risk assessment and evaluation',
        features: ['Risk assessment frameworks', 'Vendor security evaluation', 'Compliance monitoring']
      },
      {
        id: 'compliance-evidence',
        name: 'Compliance Evidence Collection',
        category: 'Compliance',
        description: 'Systematic collection of cybersecurity compliance evidence',
        features: ['Regulatory compliance', 'Audit documentation', 'Evidence management']
      },
      {
        id: 'asset-inventory',
        name: 'Assets Inventory & Classification',
        category: 'Asset Management',
        description: 'Complete asset inventory and classification systems',
        features: ['Asset discovery & mapping', 'Classification frameworks', 'Inventory management']
      },
      {
        id: 'office365',
        name: 'Office 365 Services',
        category: 'Cloud Services',
        description: 'Complete Office 365 implementation and security',
        features: ['O365 setup & migration', 'Security configuration', 'Data classification']
      },
      {
        id: 'virtual-assistant',
        name: 'Cybersecurity Virtual Assistant',
        category: 'Virtual Services',
        description: 'Dedicated cybersecurity virtual assistant services',
        features: ['Security monitoring', 'Compliance tracking', 'Administrative support']
      },
      {
        id: 'graphic-design',
        name: 'Virtual Graphic Design',
        category: 'Creative Services',
        description: 'Professional graphic design and branding services',
        features: ['Brand identity design', 'Marketing materials', 'Web graphics & UI/UX']
      },
      {
        id: 'cloud-hosting',
        name: 'Virtual Cloud Hosting Services',
        category: 'Infrastructure',
        description: 'Secure cloud hosting with managed services',
        features: ['Cloud infrastructure setup', 'Managed hosting services', 'Security & monitoring']
      }
    ]
  })
})

export default app
