import React, { useState, useEffect } from 'react';
import { Code2, Rocket, Users, Sparkles, ArrowRight, Menu, X, CheckCircle2, Github, Twitter, Linkedin, Zap, Terminal, Globe } from 'lucide-react';

export default function CodentiaLanding() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const testimonials = [
    { name: "Sarah Johnson", role: "Web Developer at TechCorp", text: "Codentia transformed my career. In just 3 months, I went from knowing nothing about coding to landing my first developer job.", avatar: "SJ" },
    { name: "Michael Chen", role: "Freelance Developer", text: "The hands-on approach and community support made all the difference. I'm now building websites for real clients.", avatar: "MC" },
    { name: "Aisha Okonkwo", role: "Junior Frontend Developer", text: "Best investment I've made in myself. The mentors genuinely care about your progress and success.", avatar: "AO" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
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

  const curriculum = [
    "HTML & CSS Fundamentals", "JavaScript & Modern ES6+", "React & Component Architecture", "Responsive Design & Tailwind CSS", "Git & Version Control", "API Integration & Fetch", "Portfolio Projects", "Deployment & Hosting"
  ];

  const handleMobileNavLinkClick = () => {
    setMobileMenuOpen(false);
  };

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
                <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">codentia</span>
                <span className="text-white">{'}'}</span>
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
              <a href="#features" className="hover:text-cyan-400 transition-colors">Features</a>
              <a href="#curriculum" className="hover:text-cyan-400 transition-colors">Curriculum</a>
              <a href="#testimonials" className="hover:text-cyan-400 transition-colors">Testimonials</a>
              <button className="bg-gradient-to-r from-purple-600 to-purple-800 px-6 py-2 rounded-full hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 font-semibold border border-purple-500/50">
                Enroll Now
              </button>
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
              <button className="w-full bg-gradient-to-r from-purple-600 to-purple-800 px-6 py-2 rounded-full mt-2 font-semibold border border-purple-500/50">
                Enroll Now
              </button>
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
          <div className="absolute inset-0 bg-grid-pattern bg-50 opacity-10"></div> 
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
                <button className="group bg-gradient-to-r from-purple-600 to-purple-800 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 flex items-center justify-center space-x-2 border border-purple-500/50">
                  <span>Start Your Journey</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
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
              <button className="bg-gradient-to-r from-purple-600 to-purple-800 px-8 py-3 rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 border border-purple-500/50">
                Download Syllabus
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {curriculum.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-slate-900/50 backdrop-blur-sm p-4 rounded-xl border border-purple-500/20 hover:border-cyan-400/50 transition-all duration-300 flex items-center space-x-3 hover:transform hover:scale-105"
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

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 via-cyan-400/10 to-purple-600/10"></div>
        <div className="absolute inset-0 bg-grid-pattern bg-50 opacity-5"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Ready to Start Your <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">Coding Journey?</span>
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Join hundreds of students who are already building their future with Codentia. Limited spots available for the next cohort.
          </p>
          <button className="bg-gradient-to-r from-purple-600 to-purple-800 px-12 py-4 rounded-full text-lg font-semibold hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105 border border-purple-500/50">
            Enroll Now - Start Learning
          </button>
          <p className="mt-4 text-slate-400">No credit card required • 7-day money-back guarantee</p>
        </div>
      </section>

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