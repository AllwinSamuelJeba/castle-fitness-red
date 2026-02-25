import React, { useState, useEffect } from 'react';
import { 
  Dumbbell, 
  Users, 
  Salad, 
  Activity, 
  MapPin, 
  Phone, 
  Mail, 
  Menu, 
  X, 
  ChevronRight,
  CheckCircle2
} from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle navbar background on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const services = [
    {
      title: "Personal Training",
      icon: <Dumbbell className="w-10 h-10 text-red-500" />,
      description: "1-on-1 coaching tailored to your specific goals, fitness level, and lifestyle. Build strength, lose fat, and transform your life.",
    },
    {
      title: "Group Fitness",
      icon: <Users className="w-10 h-10 text-red-500" />,
      description: "High-energy, community-driven classes designed to push your limits in a supportive and motivating environment.",
    },
    {
      title: "Nutrition Coaching",
      icon: <Salad className="w-10 h-10 text-red-500" />,
      description: "Sustainable, science-backed nutrition plans to fuel your workouts and optimize your body composition and health.",
    },
    {
      title: "STYKU 3D Scanning",
      icon: <Activity className="w-10 h-10 text-red-500" />,
      description: "State-of-the-art 3D body scanning to track your progress with millimeter precision and in-depth health metrics.",
    }
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-50 font-sans selection:bg-red-500 selection:text-white">
      
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/90 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center cursor-pointer" onClick={() => scrollToSection('home')}>
              <Dumbbell className="w-8 h-8 text-red-500 mr-2" />
              <span className="text-2xl font-black tracking-tighter uppercase">Castle <span className="text-red-500">Fitness</span></span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
              <button onClick={() => scrollToSection('services')} className="cursor-pointer text-sm font-semibold hover:text-red-400 transition-colors uppercase tracking-wider">Services</button>
              <button onClick={() => scrollToSection('styku')} className="cursor-pointer text-sm font-semibold hover:text-red-400 transition-colors uppercase tracking-wider">STYKU 3D</button>
              <button onClick={() => scrollToSection('about')} className="cursor-pointer text-sm font-semibold hover:text-red-400 transition-colors uppercase tracking-wider">About</button>
              <button onClick={() => scrollToSection('contact')} className="cursor-pointer bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-full font-bold transition-all transform hover:scale-105 uppercase tracking-wide text-sm">
                Join Now
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="cursor-pointer text-slate-300 hover:text-white">
                {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Panel */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900 border-t border-slate-800 absolute w-full left-0 shadow-2xl">
            <div className="px-4 pt-2 pb-6 space-y-2">
              <button onClick={() => scrollToSection('services')} className="cursor-pointer block w-full text-left px-3 py-4 text-base font-medium hover:bg-slate-800 hover:text-red-400 rounded-md border-b border-slate-800">Services</button>
              <button onClick={() => scrollToSection('styku')} className="cursor-pointer block w-full text-left px-3 py-4 text-base font-medium hover:bg-slate-800 hover:text-red-400 rounded-md border-b border-slate-800">STYKU 3D Scans</button>
              <button onClick={() => scrollToSection('about')} className="cursor-pointer block w-full text-left px-3 py-4 text-base font-medium hover:bg-slate-800 hover:text-red-400 rounded-md border-b border-slate-800">About Us</button>
              <button onClick={() => scrollToSection('contact')} className="cursor-pointer block w-full text-left px-3 py-4 text-base font-bold text-red-500 hover:bg-slate-800 rounded-md">Contact / Join</button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
            alt="Gym interior" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-slate-900/40"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-left">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-2 bg-slate-800/80 backdrop-blur-sm border border-slate-700 rounded-full px-4 py-1.5 mb-6">
              <MapPin className="w-4 h-4 text-red-500" />
              <span className="text-sm font-medium tracking-wide">Premier Fitness Facility in Swords, Dublin</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[1.1] mb-6">
              Build Your <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">Castle.</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 mb-10 max-w-2xl font-light">
              Expert Personal Training, Group Fitness, Nutrition Coaching, and cutting-edge STYKU 3D Body Scanning to forge your best self.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button onClick={() => scrollToSection('contact')} className="cursor-pointer bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:-translate-y-1 shadow-[0_10px_40px_-10px_rgba(220,38,38,0.5)] flex items-center justify-center">
                Book a Consultation
                <ChevronRight className="w-5 h-5 ml-2" />
              </button>
              <button onClick={() => scrollToSection('services')} className="cursor-pointer bg-transparent border-2 border-slate-400 hover:border-white text-white px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center">
                Explore Services
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4">Our <span className="text-red-500">Expertise</span></h2>
            <div className="w-24 h-1 bg-red-600 mx-auto mb-6"></div>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">A comprehensive approach to your health and fitness journey under one roof in Swords.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="cursor-pointer bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-red-500/50 transition-colors group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full blur-3xl group-hover:bg-red-500/10 transition-colors"></div>
                <div className="mb-6 inline-block bg-slate-950 p-4 rounded-xl shadow-inner">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 uppercase tracking-wide">{service.title}</h3>
                <p className="text-slate-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STYKU Feature Section */}
      <section id="styku" className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute top-1/2 -left-64 w-96 h-96 bg-red-600/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center space-x-2 text-red-400 font-bold tracking-widest uppercase text-sm mb-4">
                <Activity className="w-5 h-5" />
                <span>Advanced Technology</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-6">
                See Your Progress with <br/>
                <span className="text-red-500">STYKU 3D Scanning</span>
              </h2>
              <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                Stop guessing and start tracking. As Swords' premier STYKU 3D body scanning consultants, we provide you with a comprehensive, millimeter-precise visual model of your body in seconds. 
              </p>
              
              <ul className="space-y-4 mb-10">
                {[
                  "Extract body circumferences instantly",
                  "Calculate exact body fat percentages",
                  "Track posture and biomechanics",
                  "Set personalized calorie and macro goals"
                ].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle2 className="w-6 h-6 text-red-500 mr-3 flex-shrink-0" />
                    <span className="text-slate-300">{item}</span>
                  </li>
                ))}
              </ul>

              <button onClick={() => scrollToSection('contact')} className="cursor-pointer bg-white text-slate-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-200 transition-colors shadow-lg">
                Book Your Scan Today
              </button>
            </div>
            
            <div className="lg:w-1/2 w-full">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-700 group">
                <div className="absolute inset-0 bg-red-600/20 mix-blend-overlay z-10 group-hover:bg-transparent transition-all duration-500"></div>
                <img 
                  src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop" 
                  alt="3D Body Scanning Tech" 
                  className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 order-2 lg:order-1 relative">
              <div className="absolute -inset-4 bg-red-600/20 rounded-3xl transform -rotate-3"></div>
              <img 
                src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop" 
                alt="Castle Fitness Gym" 
                className="relative rounded-2xl shadow-2xl w-full object-cover h-[500px]"
              />
              <div className="absolute -bottom-6 -right-6 bg-slate-900 border border-slate-700 p-6 rounded-xl shadow-xl">
                <div className="text-4xl font-black text-red-500 mb-1">10+</div>
                <div className="text-sm text-slate-400 font-bold uppercase tracking-wider">Years in Swords</div>
              </div>
            </div>
            
            <div className="lg:w-1/2 order-1 lg:order-2">
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-6">
                More Than Just A Gym.<br/>
                <span className="text-red-500">A Community.</span>
              </h2>
              <div className="w-24 h-1 bg-red-600 mb-8"></div>
              <p className="text-lg text-slate-300 mb-6 leading-relaxed">
                Located in the heart of Swords, Dublin, Castle Fitness was built on a simple philosophy: real results require real dedication, expert guidance, and a supportive environment.
              </p>
              <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                We aren't a big-box commercial gym where you're just a number. Our team of elite personal trainers and nutrition coaches are dedicated to knowing your name, understanding your goals, and giving you the exact blueprint to reach them.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="text-3xl font-black text-white mb-2">500+</div>
                  <div className="text-slate-400 text-sm font-bold uppercase tracking-wider">Transformations</div>
                </div>
                <div>
                  <div className="text-3xl font-black text-white mb-2">100%</div>
                  <div className="text-slate-400 text-sm font-bold uppercase tracking-wider">Commitment</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA / Contact Section */}
      <section id="contact" className="py-24 bg-red-600 relative">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop')] opacity-10 bg-cover bg-center mix-blend-multiply"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-700">
            <div className="flex flex-col lg:flex-row">
              
              {/* Contact Info */}
              <div className="lg:w-5/12 p-10 lg:p-16 bg-slate-950 flex flex-col justify-between">
                <div>
                  <h3 className="text-3xl font-black uppercase mb-2">Ready to Start?</h3>
                  <p className="text-slate-400 mb-10">Join Castle Fitness today. Drop us a message or visit our facility in Swords.</p>
                  
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-slate-900 p-3 rounded-full text-red-500">
                        <MapPin className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">Location</h4>
                        <p className="text-slate-400">123 Fitness Way,<br/>Swords, Co. Dublin</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="bg-slate-900 p-3 rounded-full text-red-500">
                        <Phone className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">Phone</h4>
                        <p className="text-slate-400">+353 (0) 1 234 5678</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="bg-slate-900 p-3 rounded-full text-red-500">
                        <Mail className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">Email</h4>
                        <p className="text-slate-400">info@castlefitness.ie</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form */}
              <div className="lg:w-7/12 p-10 lg:p-16">
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-300">First Name</label>
                      <input type="text" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors" placeholder="John" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-300">Last Name</label>
                      <input type="text" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors" placeholder="Doe" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-300">Email Address</label>
                    <input type="email" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors" placeholder="john@example.com" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-300">I'm interested in...</label>
                    <select className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors appearance-none">
                      <option>Personal Training</option>
                      <option>Group Fitness</option>
                      <option>Nutrition Coaching</option>
                      <option>STYKU 3D Scanning</option>
                      <option>General Membership</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-300">Message</label>
                    <textarea rows="4" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors" placeholder="Tell us about your goals..."></textarea>
                  </div>

                  <button className="cursor-pointer w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-lg transition-colors text-lg uppercase tracking-wide">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center mb-4 md:mb-0">
            <Dumbbell className="w-6 h-6 text-red-500 mr-2" />
            <span className="text-xl font-black tracking-tighter uppercase text-slate-300">Castle <span className="text-white">Fitness</span></span>
          </div>
          
          <div className="text-slate-500 text-sm text-center md:text-left mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Castle Fitness, Swords, Co. Dublin. All rights reserved.
          </div>
          
          <div className="flex space-x-6">
            <a href="#" className="cursor-pointer text-slate-500 hover:text-white transition-colors">Instagram</a>
            <a href="#" className="cursor-pointer text-slate-500 hover:text-white transition-colors">Facebook</a>
            <a href="#" className="cursor-pointer text-slate-500 hover:text-white transition-colors">Twitter</a>
          </div>
        </div>
      </footer>

    </div>
  );
}