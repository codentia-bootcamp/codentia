import React, { useState, useEffect } from 'react';
import { Code2, Rocket, Users, Sparkles, ArrowRight, Menu, X, CheckCircle2, Github, Twitter, Linkedin, Zap, Terminal, Globe } from 'lucide-react';

export default function CodentiaLanding() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [formStatus, setFormStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // --- Utility Data & Logic ---

  const whatsappNumber = '2348107655162';
  const whatsappMessage = encodeURIComponent('Hi! I want to enroll in Codentia bootcamp. Can you tell me more?');
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;
  
  const handleMobileNavLinkClick = () => setMobileMenuOpen(false);

  // Form Submission Logic
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormStatus({ type: '', message: '' });

    const form = e.target;
    const formData = new FormData(form);

    try {
      // NOTE: This URL ('https://formspree.io/f/xanyeled') must be a valid Formspree endpoint.
      const response = await fetch(form.action, { 
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setFormStatus({
          type: 'success',
          message: 'Thank you! We\'ll contact you within 24 hours. Check your email for confirmation.'
        });
        form.reset();
      } else {
        const data = await response.json();
        const errorMessage = data.errors ? data.errors.map(error => error.message).join(', ') : 'Form submission failed';
        throw new Error(errorMessage);
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setFormStatus({
        type: 'error',
        message: 'Oops! Something went wrong. Please try WhatsApp or email us directly.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Scroll Effect for Navigation
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Testimonial Auto-Rotate Effect
  useEffect(() => {
    const interval = setInterval(() => {
      // CORRECTED: Use testimonials.length for robustness
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length); 
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const features = [
    { icon: <Code2 className="w-6 h-6" />, title: "Hands-On Learning", description: "Build real projects from day one. No theory overload—just practical skills that employers want." },
    { icon: <Users className="w-6 h-6" />, title: "Expert Mentorship", description: "Get guidance from experienced developers who are invested in your success." },
    { icon: <Rocket className="w-6 h-6" />, title: "Career-Ready Skills", description: "From zero to deployment. Learn modern web development that gets you hired." },
    { icon: <Sparkles className="w-6 h-6" />, title: "Supportive Community", description: "Join a collaborative environment where everyone grows together." }
  ];

  const testimonials = [
    { name: "Sarah Johnson", role: "Web Developer at TechCorp", text: "Codentia transformed my career. In just 3 months, I went from knowing nothing about coding to landing my first developer job.", avatar: "SJ" },
    { name: "Michael Chen", role: "Freelance Developer", text: "The hands-on approach and community support made all the difference. I'm now building websites for real clients.", avatar: "MC" },
    { name: "Aisha Okonkwo", role: "Junior Frontend Developer", text: "Best investment I've made in myself. The mentors genuinely care about your progress and success.", avatar: "AO" }
  ];

  const curriculum = [
    "HTML & CSS Fundamentals", "JavaScript & Modern ES6+", "React & Component Architecture", "Responsive Design & Tailwind CSS", "Git & Version Control", "API Integration & Fetch", "Portfolio Projects", "Deployment & Hosting"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 text-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-950/95 backdrop-blur-lg shadow-lg shadow-purple-500/10' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="absolute inset-0 bg-purple-600 blur-lg opacity-50"></div>
                <div className="relative bg-gradient-to-br from-purple-600 to-purple-800 p-2 rounded-lg">
                  <Code2 className="w-6 h-6 text-cyan-400" />
                </div>
              </div>
              <span className="text-2xl font-bold tracking-tight">
                <span className="text-white">{'{'}</span>
                <span className="bg-gradient-to-r from-purple-500 via-cyan-400 to-purple-500 bg-clip-text text-transparent">codentia</span>
                <span className="text-white">{'}'}</span>
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
              <a href="#features" className="hover:text-cyan-400 transition-colors">Features</a>
              <a href="#curriculum" className="hover:text-cyan-400 transition-colors">Curriculum</a>
              <a href="#testimonials" className="hover:text-cyan-400 transition-colors">Testimonials</a>
              <a href="#enroll" className="bg-gradient-to-r from-purple-600 to-purple-800 px-6 py-2 rounded-full hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 font-semibold border border-purple-500/50 inline-block">
                Enroll Now
              </a>
            </div>

            <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-950/98 backdrop-blur-lg border-t border-purple-500/20">
            <div className="px-4 pt-2 pb-4 space-y-3" onClick={handleMobileNavLinkClick}>
              <a href="#about" className="block py-2 hover:text-cyan-400 transition-colors">About</a>
              <a href="#features" className="block py-2 hover:text-cyan-400 transition-colors">Features</a>
              <a href="#curriculum" className="block py-2 hover:text-cyan-400 transition-colors">Curriculum</a>
              <a href="#testimonials" className="block py-2 hover:text-cyan-400 transition-colors">Testimonials</a>
              <a href="#enroll" className="w-full bg-gradient-to-r from-purple-600 to-purple-800 px-6 py-2 rounded-full mt-2 font-semibold border border-purple-500/50 inline-block text-center">
                Enroll Now
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="about" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(124,58,237,0.15),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(34,211,238,0.15),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-float"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-cyan-400 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-float-delayed"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="animate-fade-in-up">
              <div className="inline-block mb-6">
                <span className="bg-purple-600/20 text-purple-400 px-4 py-2 rounded-full text-sm font-semibold border border-purple-500/30 backdrop-blur-sm">
                  <Zap className="w-4 h-4 inline mr-2" />
                  Transform Your Future
                </span>
              </div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                Build Your Future
                <span className="block bg-gradient-to-r from-purple-500 via-cyan-400 to-purple-600 bg-clip-text text-transparent animate-gradient">
                  Through Code
                </span>
              </h1>
              
              <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                Master web development from zero to hero. Join Codentia's hands-on bootcamp and learn the skills that tech companies are hiring for today.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <a href="#enroll" className="group bg-gradient-to-r from-purple-600 to-purple-800 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 flex items-center justify-center space-x-2 border border-purple-500/50">
                  <span>Start Your Journey</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <button className="px-8 py-4 rounded-full text-lg font-semibold border-2 border-cyan-400/50 hover:bg-cyan-400/10 transition-all duration-300">
                  Learn More
                </button>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: <Users className="w-5 h-5" />, label: "Students", value: "500+" },
                  { icon: <Rocket className="w-5 h-5" />, label: "Success Rate", value: "95%" },
                  { icon: <Globe className="w-5 h-5" />, label: "Placements", value: "200+" },
                  { icon: <Sparkles className="w-5 h-5" />, label: "Rating", value: "4.9/5" }
                ].map((stat, idx) => (
                  <div key={idx} className="bg-slate-900/50 backdrop-blur-sm p-4 rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition-colors">
                    <div className="flex items-center space-x-2 text-cyan-400 mb-2">
                      {stat.icon}
                      <span className="text-xs text-slate-400">{stat.label}</span>
                    </div>
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Image */}
            <div className="relative animate-fade-in-up-delayed">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-400 rounded-3xl blur-3xl opacity-30 animate-pulse-slow"></div>
              <div className="relative bg-gradient-to-br from-purple-900/50 to-slate-900/50 backdrop-blur-sm p-8 rounded-3xl border border-purple-500/30">
                <img 
                  src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80" 
                  alt="Coding workspace with laptop showing colorful code"
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
                
                {/* Floating Code Snippet */}
                <div className="absolute -bottom-6 -left-6 bg-slate-950/90 backdrop-blur-lg p-4 rounded-xl border border-cyan-400/50 shadow-xl shadow-cyan-400/20 max-w-xs hidden lg:block">
                  <div className="flex items-center space-x-2 mb-2">
                    <Terminal className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs text-slate-400 font-mono">index.jsx</span>
                  </div>
                  <code className="text-xs font-mono">
                    <span className="text-purple-400">const</span>{' '}
                    <span className="text-cyan-400">dream</span>{' '}
                    <span className="text-slate-300">=</span>{' '}
                    <span className="text-green-400">"developer"</span>
                  </code>
                </div>

                {/* Floating Badge */}
                <div className="absolute -top-6 -right-6 bg-gradient-to-br from-purple-600 to-purple-800 p-4 rounded-xl shadow-xl shadow-purple-500/30 border border-purple-500/50">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">12</div>
                    <div className="text-xs text-purple-200">Weeks</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-cyan-400/50 rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-cyan-400 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Why Choose <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">{'{'} codentia {'}'}</span>?
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              We're not just another coding bootcamp. We're your launchpad to a thriving tech career.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="group bg-gradient-to-br from-slate-900/50 to-purple-900/20 p-6 rounded-2xl border border-purple-500/20 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/20 hover:-translate-y-2"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg shadow-purple-500/50">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2 text-cyan-400">{feature.title}</h3>
                <p className="text-slate-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section id="curriculum" className="py-24 bg-gradient-to-br from-purple-900/20 to-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold mb-6">
                Master the <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">Skills</span> That Matter
              </h2>
              <p className="text-xl text-slate-300 mb-8">
                Our curriculum is designed to take you from complete beginner to job-ready developer. Learn by building real projects that belong in your portfolio.
              </p>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="bg-gradient-to-r from-purple-600 to-purple-800 px-8 py-3 rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 border border-purple-500/50 inline-flex items-center space-x-2">
                <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp Icon" className="w-5 h-5 bg-white rounded-full"/>
                <span>Chat to Get Syllabus</span>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {curriculum.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-slate-900/50 backdrop-blur-sm p-4 rounded-xl border border-purple-500/20 hover:border-cyan-400/50 transition-all duration-300 flex items-center space-x-3 hover:transform hover:scale-105"
                  // Removed inline style as it requires custom CSS setup
                >
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                  <span className="text-slate-200">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Success <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">Stories</span>
            </h2>
            <p className="text-xl text-slate-300">Hear from students who transformed their careers with Codentia</p>
          </div>

          <div className="relative max-w-4xl mx-auto">
             {testimonials.length > 0 && (
                <div className="bg-gradient-to-br from-slate-900/80 to-purple-900/30 p-8 sm:p-12 rounded-3xl border border-purple-500/30 shadow-2xl backdrop-blur-sm">
                    <div className="flex flex-col items-center text-center">
                        <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-800 rounded-full flex items-center justify-center text-2xl font-bold mb-6 shadow-lg shadow-purple-500/50">
                            {testimonials[activeTestimonial].avatar}
                        </div>
                        <p className="text-xl sm:text-2xl text-slate-200 mb-6 italic">
                            "{testimonials[activeTestimonial].text}"
                        </p>
                        <h4 className="text-lg font-bold text-cyan-400">{testimonials[activeTestimonial].name}</h4>
                        <p className="text-slate-400">{testimonials[activeTestimonial].role}</p>
                    </div>
                </div>
            )}

            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`h-3 rounded-full transition-all duration-300 ${
                    idx === activeTestimonial ? 'bg-cyan-400 w-8' : 'bg-purple-600/50 w-3'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enrollment/CTA Section: ADDED FORM IMPLEMENTATION */}
      <section id="enroll" className="py-24 relative overflow-hidden bg-gradient-to-br from-slate-900/50 to-purple-900/30">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-10">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Secure Your Spot <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">Today!</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Limited seats are available. Fill out the form below or chat with us on WhatsApp to enroll.
            </p>
          </div>

          <div className="bg-slate-950/80 p-6 sm:p-10 rounded-2xl border border-purple-500/30 shadow-2xl">
            <form onSubmit={handleFormSubmit} action="https://formspree.io/f/xanyeled" method="POST">
              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full p-3 bg-slate-800/50 border border-purple-500/30 rounded-lg text-white placeholder-slate-500 focus:ring-cyan-400 focus:border-cyan-400"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full p-3 bg-slate-800/50 border border-purple-500/30 rounded-lg text-white placeholder-slate-500 focus:ring-cyan-400 focus:border-cyan-400"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="mb-6">
                  <label htmlFor="whatsapp" className="block text-sm font-medium text-slate-300 mb-2">WhatsApp Number (e.g. 23480...)</label>
                  <input
                    type="tel"
                    id="whatsapp"
                    name="whatsapp"
                    required
                    className="w-full p-3 bg-slate-800/50 border border-purple-500/30 rounded-lg text-white placeholder-slate-500 focus:ring-cyan-400 focus:border-cyan-400"
                    placeholder="Your primary contact number"
                  />
              </div>

              {formStatus.message && (
                <div 
                  className={`p-4 rounded-lg mb-6 text-center font-semibold ${
                    formStatus.type === 'success' ? 'bg-green-600/20 text-green-400 border border-green-500' : 'bg-red-600/20 text-red-400 border border-red-500'
                  }`}
                >
                  {formStatus.message}
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4 items-center">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-1/2 bg-gradient-to-r from-purple-600 to-purple-800 px-8 py-3 rounded-full text-lg font-semibold hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed border border-purple-500/50 flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <>
                      <Zap className="w-5 h-5 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <span>Enroll Now</span>
                  )}
                </button>
                
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="w-full sm:w-1/2 px-8 py-3 rounded-full text-lg font-semibold border-2 border-cyan-400/50 hover:bg-cyan-400/10 transition-all duration-300 text-center inline-flex items-center justify-center space-x-2">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp Icon" className="w-5 h-5 bg-white rounded-full"/>
                    <span>Chat for Fast Enrollment</span>
                </a>
              </div>
              <p className="mt-4 text-center text-xs text-slate-500">By submitting, you agree to be contacted by Codentia via email or WhatsApp.</p>
            </form>
          </div>
        </div>
      </section>
      {/* End Enrollment/CTA Section */}


      {/* Footer */}
      <footer className="bg-slate-950/90 py-12 border-t border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-purple-600 blur-lg opacity-50"></div>
                  <div className="relative bg-gradient-to-br from-purple-600 to-purple-800 p-2 rounded-lg">
                    <Code2 className="w-6 h-6 text-cyan-400" />
                  </div>
                </div>
                <span className="text-xl font-bold">
                  <span className="text-white">{'{'}</span>
                  <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">codentia</span>
                  <span className="text-white">{'}'}</span>
                </span>
              </div>
              <p className="text-slate-400">Empowering the next generation of developers through practical, hands-on education.</p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4 text-cyan-400">Quick Links</h4>
              <div className="space-y-2">
                <a href="#about" className="block text-slate-400 hover:text-purple-400 transition-colors">About</a>
                <a href="#features" className="block text-slate-400 hover:text-purple-400 transition-colors">Features</a>
                <a href="#curriculum" className="block text-slate-400 hover:text-purple-400 transition-colors">Curriculum</a>
                <a href="#testimonials" className="block text-slate-400 hover:text-purple-400 transition-colors">Testimonials</a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-4 text-cyan-400">Resources</h4>
              <div className="space-y-2">
                <a href="#" className="block text-slate-400 hover:text-purple-400 transition-colors">Blog</a>
                <a href="#" className="block text-slate-400 hover:text-purple-400 transition-colors">Community</a>
                <a href="#" className="block text-slate-400 hover:text-purple-400 transition-colors">FAQ</a>
                <a href="#" className="block text-slate-400 hover:text-purple-400 transition-colors">Contact</a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-4 text-cyan-400">Connect</h4>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-purple-600/20 border border-purple-500/30 rounded-full flex items-center justify-center hover:bg-purple-600 transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-purple-600/20 border border-purple-500/30 rounded-full flex items-center justify-center hover:bg-purple-600 transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-purple-600/20 border border-purple-500/30 rounded-full flex items-center justify-center hover:bg-purple-600 transition-colors">
                  <Github className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-purple-500/20 pt-8 text-center text-slate-400">
            <p>&copy; 2025 <span className="text-purple-400">{'{codentia}'}</span>. All rights reserved. Building futures, one student at a time.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}