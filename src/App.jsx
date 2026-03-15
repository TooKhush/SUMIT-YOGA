import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Calendar, MapPin, Star, User, Home, 
  ArrowRight, Clock, CheckCircle2, Wifi, Coffee, Wind, BookOpen
} from 'lucide-react';

// --- MOCK DATA ---
const SCHEDULE = [
  { id: 1, time: '06:00 AM', class: 'Traditional Hatha', teacher: 'Master Somit', level: 'All Levels', type: 'Physical' },
  { id: 2, time: '08:00 AM', class: 'Ashtanga Vinyasa', teacher: 'Master Somit', level: 'Intermediate', type: 'Physical' },
  { id: 3, time: '10:30 AM', class: 'Philosophy & Anatomy', teacher: 'Master Somit', level: 'TTC Students', type: 'Theory' },
  { id: 4, time: '04:00 PM', class: 'Pranayama & Meditation', teacher: 'Master Somit', level: 'All Levels', type: 'Spiritual' },
  { id: 5, time: '06:30 PM', class: 'Ganga Aarti (Excursion)', teacher: 'Group', level: 'Open', type: 'Cultural' },
];

// 👇 📸 PASTE THE INSTRUCTOR'S DETAILS AND IMAGE URL HERE 👇
const INSTRUCTOR = {
  name: "Master Somit", 
  role: "Founder & Lead Master Teacher",
  bio: "With decades of experience deeply rooted in the traditions of Indian culture and spirituality, our lead instructor guides you through authentic Hatha, Ashtanga, and profound meditation practices right by the Ganges.",
  image: "https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&q=80&w=800&h=800", // <-- 📸 PASTE INSTRUCTOR IMAGE URL HERE
  cert: "E-RYT 500"
};

// 👇 ADD OR EDIT REVIEWS FROM DIFFERENT SITES HERE 👇
const REVIEWS = [
  { name: "Sarah J.", platform: "Google Reviews", rating: 5, text: "The TTC here changed my life. The teachers possess deep knowledge, and practicing near the Ghats is magical." },
  { name: "Marco R.", platform: "TripAdvisor", rating: 5, text: "Authentic Gurukul experience. The accommodation was simple but clean, and the food was amazing." },
  { name: "Anita D.", platform: "Facebook", rating: 5, text: "Perfect place to disconnect and reconnect. The meditation sessions are incredibly powerful." },
  { name: "James W.", platform: "Yoga Alliance", rating: 5, text: "The single best yoga experience I've had in India. Highly personal and transformative." }
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle navbar styling on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-emerald-200">
      
      {/* --- NAVIGATION --- */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold tracking-tight">Somit<span className="font-light">Yoga</span></span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
            <a href="#home" className="hover:text-emerald-700 transition-colors">Home</a>
            <a href="#services" className="hover:text-emerald-700 transition-colors">About</a>
            <a href="#schedule" className="hover:text-emerald-700 transition-colors">Schedule</a>
            <a href="#teachers" className="hover:text-emerald-700 transition-colors">Teachers</a>
            <a href="#stay" className="hover:text-emerald-700 transition-colors">Ashram Stay</a>
            <button className="backdrop-blur-md bg-emerald-600/90 border border-white/20 shadow-[0_4px_16px_0_rgba(4,120,87,0.3)] hover:shadow-[0_8px_24px_0_rgba(4,120,87,0.4)] hover:-translate-y-0.5 text-white px-6 py-2.5 rounded-full transition-all duration-300 font-medium">
              Book a Session
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-slate-900" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl border-b border-white/20 shadow-lg py-4 px-4 flex flex-col gap-4">
            <a href="#home" onClick={() => setMobileMenuOpen(false)}>Home</a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)}>About</a>
            <a href="#schedule" onClick={() => setMobileMenuOpen(false)}>Schedule</a>
            <a href="#stay" onClick={() => setMobileMenuOpen(false)}>Stay</a>
            <button className="backdrop-blur-md bg-emerald-600/90 border border-white/20 shadow-lg text-white px-6 py-3 rounded-full w-full">Book Now</button>
          </div>
        )}
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-32">
        
        {/* 👇 📸 PASTE YOUR HERO BACKGROUND IMAGE URL BELOW IN THE 'backgroundImage' STYLE 👇 */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-50 mix-blend-overlay"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&q=80&w=2000')" }}
        ></div>

        <div className="absolute inset-0 z-0 bg-gradient-to-br from-indigo-100/80 via-blue-50/50 to-purple-100/60 backdrop-blur-[2px]"></div>
        <div className="absolute inset-0 z-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at center, #ffffff 0%, transparent 70%)' }}></div>
        
        {/* Background Large Text */}
        <div className="absolute bottom-0 w-full text-center z-0 overflow-hidden translate-y-1/4">
          <h1 className="text-[18vw] leading-none font-bold text-slate-800/5 select-none tracking-tighter">
            Somit Yoga
          </h1>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          
          <div className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-6 leading-[1.1]">
              Find Your Center<br/>
              <span className="text-slate-600 font-light">by the Ganges.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-700 mb-10 max-w-2xl mx-auto font-medium drop-shadow-sm">
              A traditional Gurukul experience in the historic Bengalitola area of Varanasi. Join us for authentic yoga, teacher training, and spiritual immersion.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="backdrop-blur-xl bg-emerald-600/80 border border-white/30 shadow-[0_8px_32px_0_rgba(4,120,87,0.3)] text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-emerald-500 hover:shadow-[0_8px_32px_0_rgba(4,120,87,0.5)] hover:-translate-y-1 transition-all duration-300 flex items-center gap-2 group">
                Start Your Journey
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Social Proof */}
            <div className="mt-12 flex items-center justify-center gap-4 backdrop-blur-xl bg-white/40 border border-white/50 shadow-[0_8px_32px_0_rgba(31,38,135,0.1)] py-2 px-6 rounded-full inline-flex">
              <div className="flex -space-x-3">
                <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" alt="Student" />
                <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100" alt="Student" />
                <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100" alt="Student" />
              </div>
              <div className="text-left text-sm leading-tight">
                <p className="font-bold text-slate-900">5,000+</p>
                <p className="text-slate-600">Students Certified</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SERVICES GRID --- */}
      <section className="py-24 bg-white relative z-10" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Offerings</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Deepen your practice with our comprehensive programs designed for all levels, rooted in Indian tradition.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Daily Drop-in Classes', desc: 'Hatha and Ashtanga sessions focusing on alignment and breath.', icon: <Clock className="w-6 h-6 text-emerald-600"/> },
              { title: 'Teacher Training (TTC)', desc: '200hr & 500hr Yoga Alliance certified intensive courses.', icon: <BookOpen className="w-6 h-6 text-emerald-600"/> },
              { title: 'Meditation Retreats', desc: 'Immersive silent retreats and guided spiritual practices.', icon: <Wind className="w-6 h-6 text-emerald-600"/> },
            ].map((service, idx) => (
              <div key={idx} className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:shadow-xl transition-shadow group">
                <div className="bg-white w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed mb-6">{service.desc}</p>
                <a href="#schedule" className="text-emerald-700 font-medium flex items-center gap-1 hover:gap-2 transition-all">
                  Learn more <ArrowRight size={16} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- DYNAMIC SCHEDULE --- */}
      <section id="schedule" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Class Schedule</h2>
              <p className="text-slate-600">Join our daily sessions. Booking in advance is recommended.</p>
            </div>
            <div className="mt-6 md:mt-0">
              <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-lg hover:bg-slate-50 transition-colors">
                <Calendar size={18} />
                <span>View Full Calendar</span>
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="py-4 px-6 font-semibold text-slate-700">Time</th>
                    <th className="py-4 px-6 font-semibold text-slate-700">Class</th>
                    <th className="py-4 px-6 font-semibold text-slate-700">Instructor</th>
                    <th className="py-4 px-6 font-semibold text-slate-700">Level</th>
                    <th className="py-4 px-6 font-semibold text-slate-700 text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {SCHEDULE.map((item) => (
                    <tr key={item.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                      <td className="py-4 px-6 font-medium whitespace-nowrap">{item.time}</td>
                      <td className="py-4 px-6">
                        <div className="font-semibold text-slate-900">{item.class}</div>
                        <span className="text-xs px-2 py-1 bg-slate-100 text-slate-600 rounded mt-1 inline-block">{item.type}</span>
                      </td>
                      <td className="py-4 px-6 text-slate-600 flex items-center gap-2">
                        <User size={16} className="text-slate-400"/> {item.teacher}
                      </td>
                      <td className="py-4 px-6 text-slate-600">{item.level}</td>
                      <td className="py-4 px-6 text-right">
                        <button className="backdrop-blur-md bg-white/60 border border-emerald-200 shadow-[0_4px_12px_0_rgba(4,120,87,0.1)] text-emerald-700 hover:text-emerald-800 font-medium px-4 py-2 rounded-lg hover:bg-white hover:shadow-[0_4px_16px_0_rgba(4,120,87,0.2)] hover:-translate-y-0.5 transition-all duration-300">
                          Book
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* --- INSTRUCTOR PROFILE --- */}
      <section id="teachers" className="py-24 bg-white relative">
        <div className="absolute top-0 left-0 w-64 h-64 bg-emerald-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 translate-x-1/2 translate-y-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 relative group">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.1)] transition-transform duration-500 group-hover:-translate-y-2">
                {/* 👇 IMAGE PULLS FROM THE 'INSTRUCTOR' VARIABLE AT THE TOP 👇 */}
                <img 
                  src={INSTRUCTOR.image} 
                  alt={INSTRUCTOR.name} 
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 backdrop-blur-xl bg-white/70 p-6 rounded-2xl shadow-[0_8px_32px_0_rgba(31,38,135,0.15)] border border-white/50 hidden sm:block">
                <p className="font-bold text-slate-900 text-xl">{INSTRUCTOR.cert}</p>
                <p className="text-sm text-emerald-700 font-medium">Certified Master</p>
              </div>
            </div>
            
            <div className="order-1 md:order-2">
              <span className="text-emerald-600 font-bold tracking-wider uppercase text-sm mb-4 block">Meet Your Guru</span>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">{INSTRUCTOR.name}</h2>
              <p className="text-xl text-emerald-700 font-medium mb-6 backdrop-blur-sm bg-emerald-50/50 inline-block px-4 py-2 rounded-lg border border-emerald-100">{INSTRUCTOR.role}</p>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                {INSTRUCTOR.bio}
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-slate-700">
                  <CheckCircle2 className="text-emerald-500" />
                  <span>Personalized attention in every class</span>
                </li>
                <li className="flex items-center gap-3 text-slate-700">
                  <CheckCircle2 className="text-emerald-500" />
                  <span>Deep knowledge of traditional texts</span>
                </li>
                <li className="flex items-center gap-3 text-slate-700">
                  <CheckCircle2 className="text-emerald-500" />
                  <span>Focus on spiritual and physical alignment</span>
                </li>
              </ul>
              <button className="backdrop-blur-xl bg-slate-900/90 border border-slate-700 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] text-white px-8 py-4 rounded-full hover:bg-slate-800 hover:shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] hover:-translate-y-1 transition-all duration-300">
                Read Full Biography
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* --- REVIEWS ACROSS THE WEB --- */}
      <section className="py-24 bg-slate-50 text-slate-900 border-t border-slate-200 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Loved by Students Worldwide</h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">Read what our community has to say across various platforms.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {REVIEWS.map((review, idx) => (
              <div key={idx} className="backdrop-blur-lg bg-white/60 p-6 rounded-3xl shadow-[0_8px_32px_0_rgba(31,38,135,0.05)] border border-white/60 hover:shadow-[0_8px_32px_0_rgba(31,38,135,0.1)] hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-white/80 backdrop-blur-md border border-emerald-100 px-3 py-1 rounded-full shadow-sm">
                    {review.platform}
                  </span>
                  <div className="flex gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={14} className="text-amber-400" fill="currentColor" />
                    ))}
                  </div>
                </div>
                <p className="text-slate-700 italic mb-6 text-sm leading-relaxed flex-grow">"{review.text}"</p>
                <div className="mt-auto">
                  <p className="font-semibold text-slate-900">{review.name}</p>
                  <p className="text-emerald-600 text-xs font-medium">Verified Student</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- ACCOMMODATION / ASHRAM STAY --- */}
      <section id="stay" className="py-24 bg-slate-900 text-white overflow-hidden relative">
        {/* Changed opacity to 50 and removed mix-blend-overlay temporarily so you can clearly see the image */}
        <div className="absolute inset-0 opacity-50">
            {/* Added className="w-full h-full object-cover" to make sure it fills the background */}
            <img src="/yogatr.jpg" alt="Varanasi Architecture" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/50"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="backdrop-blur-md bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-semibold tracking-wider uppercase text-xs px-3 py-1 rounded-full mb-6 inline-block">Ashram Stay</span>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white drop-shadow-md">Experience the Authentic Gurukul Life</h2>
              <p className="text-slate-200 text-lg mb-8 leading-relaxed">
                Stay at our peaceful guest house located near the Chousatthi Ghat. Immerse yourself fully in your practice with our comfortable accommodations, sattvic meals, and a supportive community environment.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-10">
                <div className="flex items-center gap-3">
                  <div className="p-3 backdrop-blur-lg bg-white/10 border border-white/10 rounded-xl shadow-[0_4px_16px_0_rgba(0,0,0,0.2)]"><Home className="text-emerald-400" /></div>
                  <span className="font-medium">Private & Shared Rooms</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-3 backdrop-blur-lg bg-white/10 border border-white/10 rounded-xl shadow-[0_4px_16px_0_rgba(0,0,0,0.2)]"><Wifi className="text-emerald-400" /></div>
                  <span className="font-medium">High-Speed WiFi</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-3 backdrop-blur-lg bg-white/10 border border-white/10 rounded-xl shadow-[0_4px_16px_0_rgba(0,0,0,0.2)]"><Coffee className="text-emerald-400" /></div>
                  <span className="font-medium">3 Sattvic Meals/Day</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-3 backdrop-blur-lg bg-white/10 border border-white/10 rounded-xl shadow-[0_4px_16px_0_rgba(0,0,0,0.2)]"><MapPin className="text-emerald-400" /></div>
                  <span className="font-medium">2 Mins to Ganges</span>
                </div>
              </div>

              <button className="backdrop-blur-xl bg-emerald-600/80 border border-emerald-400/50 shadow-[0_8px_32px_0_rgba(4,120,87,0.4)] hover:shadow-[0_8px_32px_0_rgba(4,120,87,0.6)] hover:-translate-y-1 text-white px-8 py-4 rounded-full font-medium transition-all duration-300 w-full sm:w-auto text-center">
                View Room Pricing
              </button>
            </div>
            
            <div className="relative group">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden border border-white/20 shadow-[0_20px_40px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:-translate-y-2">
                {/* 👇 📸 PASTE YOUR ROOM/GUEST HOUSE IMAGE URL IN THE 'src' BELOW 👇 */}
                <img src="https://images.unsplash.com/photo-1522771731470-8ee115d7102e?auto=format&fit=crop&q=80&w=1000" alt="Ashram Room" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-8 -left-8 backdrop-blur-xl bg-white/10 border border-white/20 text-white p-6 rounded-2xl shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] max-w-xs hidden md:block">
                <div className="flex gap-1 text-amber-400 mb-2">
                  <Star size={16} fill="currentColor"/>
                  <Star size={16} fill="currentColor"/>
                  <Star size={16} fill="currentColor"/>
                  <Star size={16} fill="currentColor"/>
                  <Star size={16} fill="currentColor"/>
                </div>
                <p className="text-sm font-medium italic mb-2 text-slate-100">"The perfect sanctuary in the bustling city of Varanasi."</p>
                <p className="text-xs text-emerald-300 font-medium">- Elena, Spain</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-white border-t border-slate-200 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-1">
              <span className="text-2xl font-bold tracking-tight mb-4 block">Somit<span className="font-light">Yoga</span></span>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">
                Somit Yoga Education Training Society.<br/>
                A multipurpose center serving as a yoga ashram, guest house, and hub for traditional teachings.
              </p>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-emerald-100 hover:text-emerald-700 transition-colors cursor-pointer">IG</div>
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-emerald-100 hover:text-emerald-700 transition-colors cursor-pointer">FB</div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Quick Links</h4>
              <ul className="space-y-3 text-sm text-slate-600">
                <li><a href="#schedule" className="hover:text-emerald-700">Class Schedule</a></li>
                <li><a href="#services" className="hover:text-emerald-700">Yoga Teacher Training</a></li>
                <li><a href="#stay" className="hover:text-emerald-700">Ashram Accommodation</a></li>
                <li><a href="#" className="hover:text-emerald-700">Volunteer Programs</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Contact & Location</h4>
              <ul className="space-y-3 text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <MapPin size={16} className="mt-0.5 text-emerald-700 flex-shrink-0" />
                  <span>Near Chousatthi Ghat, Bengalitola, Varanasi, Uttar Pradesh, India</span>
                </li>
                <li>info@somityoga.com</li>
                <li>+91 98765 43210</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Newsletter</h4>
              <p className="text-sm text-slate-600 mb-4">Stay updated with our upcoming retreats and courses.</p>
              <div className="flex">
                <input type="email" placeholder="Your email" className="bg-slate-50 border border-slate-200 px-4 py-2 rounded-l-lg w-full focus:outline-none focus:border-emerald-500 text-sm" />
                <button className="bg-emerald-700 text-white px-4 py-2 rounded-r-lg hover:bg-emerald-800 transition-colors">
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
            <p>&copy; {new Date().getFullYear()} Somit Yoga Education Training Society. All rights reserved.</p>
            <p className="sr-only">
              Best Yoga Teacher Training Varanasi, Yoga classes near Chousatthi Ghat, India yoga retreat, authentic Gurukul experience, Bengalitola yoga ashram.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-slate-900">Privacy Policy</a>
              <a href="#" className="hover:text-slate-900">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}