import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, 
  GraduationCap, 
  CalendarDays, 
  Tv2, 
  FileCheck, 
  TrendingUp, 
  Phone, 
  Mail, 
  MapPin, 
  Globe, 
  Sparkles, 
  CheckCircle, 
  Star, 
  ArrowRight, 
  User, 
  Menu, 
  X, 
  BookOpen, 
  Lock, 
  Award, 
  Smile, 
  Clock, 
  AlertCircle,
  MessageSquare,
  BookmarkCheck,
  Send
} from 'lucide-react';

// Data and Types
import { COURSES, WHY_CHOOSE_US, PRICING_PLANS, TESTIMONIALS, EXAM_PREPS, BUSINESS_INFO } from './data';
import { DemoBooking, ContactMessage } from './types';

// Subcomponents
import CourseExplorer from './components/CourseExplorer';
import FeeCalculator from './components/FeeCalculator';
import DemoBookingForm from './components/DemoBookingForm';
import StudentDashboard from './components/StudentDashboard';
import LucideIcon from './components/LucideIcon';
import LegalDocs from './components/LegalDocs';

export default function App() {
  // Mobile menu toggle
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Legal Docs Views state
  const [activeLegalTab, setActiveLegalTab] = useState<'privacy' | 'terms' | 'cookie' | 'ssl' | null>(null);

  // Cookie notice banner dismissal trigger
  const [showCookieNotice, setShowCookieNotice] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('rsa_cookie_consent_june_2026');
    if (!consent) {
      const timer = setTimeout(() => {
        setShowCookieNotice(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  // App state listener to trigger subcomponent updates (dashboard sync)
  const [dashboardTick, setDashboardTick] = useState<number>(Date.now());
  
  // Successful booking notice modal
  const [latestBooking, setLatestBooking] = useState<DemoBooking | null>(null);
  const [showBookingSuccessModal, setShowBookingSuccessModal] = useState(false);

  // Quick stats counter helper
  const [liveStudentsCount, setLiveStudentsCount] = useState(1992);
  useEffect(() => {
    // Elegant tiny increment to simulate live student signups in India
    const interval = setInterval(() => {
      setLiveStudentsCount(prev => (prev < 2050 ? prev + 1 : prev));
    }, 20000);
    return () => clearInterval(interval);
  }, []);

  // Contact form input states
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactSubject, setContactSubject] = useState('General Admission Inquiry');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);

  // Booking Auto-focus triggers
  const handleSelectCourseForDemo = (courseTitle: string) => {
    // Smooth scroll to demo booking section
    const element = document.getElementById('free-demo-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Attempt to fill student interest or trigger quick visual feedback
    const message = `Excellent! You selected "${courseTitle}". Please fill in your basic details below to lock your trial slot.`;
    
    // We can show a temporary notification on top
    const banner = document.getElementById('demo-target-notification');
    if (banner) {
      banner.innerText = message;
      banner.style.display = 'block';
      setTimeout(() => {
        banner.style.display = 'none';
      }, 6000);
    }
  };

  const handleSelectPlanDemo = (planName: string) => {
    const element = document.getElementById('free-demo-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }

    const message = `Perfect! You chose the "${planName}". Complete the details below to initialize this custom plan trial.`;
    const banner = document.getElementById('demo-target-notification');
    if (banner) {
      banner.innerText = message;
      banner.style.display = 'block';
      setTimeout(() => {
        banner.style.display = 'none';
      }, 6000);
    }
  };

  // Callback when booking completes successfully
  const handleBookingComplete = (booking: DemoBooking) => {
    setLatestBooking(booking);
    setShowBookingSuccessModal(true);
    // Tick dashboard key to trigger refreshing listings inside StudentDashboard
    setDashboardTick(Date.now());
  };

  // Submit contact message inquiry
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      alert('Please fill out all mandatory inquiry fields.');
      return;
    }

    const msg: ContactMessage = {
      id: 'msg-' + Math.random().toString(36).substr(2, 9),
      name: contactName.trim(),
      email: contactEmail.trim(),
      phone: contactPhone.trim(),
      subject: contactSubject,
      message: contactMessage.trim(),
      createdAt: new Date().toISOString()
    };

    // Save message to localStorage so it populates live in parent portal logs
    const existing = JSON.parse(localStorage.getItem('rsa_messages') || '[]');
    localStorage.setItem('rsa_messages', JSON.stringify([msg, ...existing]));

    setContactSuccess(true);
    setDashboardTick(Date.now());

    // Reset fields
    setContactName('');
    setContactEmail('');
    setContactPhone('');
    setContactMessage('');

    setTimeout(() => {
      setContactSuccess(false);
    }, 5000);
  };

  // Build real-time URL to message WhatsApp support with filled form query
  const getWhatsappContactUrl = () => {
    const cleanPhone = BUSINESS_INFO.phone.replace(/\D/g, '');
    const textFormat = `Hello Rising Stars Academy! I would like to submit a query:\n\n• *Name*: ${contactName.trim() || '[Unspecified Name]'}\n• *Email*: ${contactEmail.trim() || '[Unspecified Email]'}\n• *Phone*: ${contactPhone.trim() || '[Not Provided]'}\n• *Query Category*: ${contactSubject}\n• *Message Details*:\n"${contactMessage.trim() || '[No Message]'}"\n\nPlease confirm availability and counselor callback schedule!`;
    return `https://wa.me/${cleanPhone}/?text=${encodeURIComponent(textFormat)}`;
  };

  // Direct visual page navigator helper
  const navigateToBooking = () => {
    const element = document.getElementById('free-demo-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col font-sans relative antialiased text-gray-800" id="applet-primary-container">
      
      {/* Dynamic pre-selected Course Notification alert banner */}
      <div 
        id="demo-target-notification" 
        className="hidden fixed top-20 left-1/2 -translate-x-1/2 bg-emerald-700 text-white text-xs font-bold px-6 py-3.5 rounded-full z-50 shadow-2xl border border-emerald-500 animate-bounce tracking-wide transition-all"
      />

      {/* 1. Header/Navigation bar */}
      <header className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-gray-100 z-40 transition-all shadow-xs" id="site-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between" id="header-inner">
          
          {/* Logo & title brand */}
          <a href="#hero-section" className="flex items-center gap-2.5 group" id="logo-anchor">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-700 flex items-center justify-center text-white shadow-md shadow-emerald-600/30 group-hover:scale-105 transition-transform">
              <GraduationCap size={22} className="stroke-[2.5]" />
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tight text-gray-950 leading-none flex items-center gap-1.5">
                <span>Rising Stars Academy</span>
              </h1>
              <p className="text-[10px] text-emerald-600 font-bold tracking-widest uppercase mt-0.5">Nurturing Young Minds</p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-[13px] font-bold text-gray-600" id="desktop-nav-menu">
            <a href="#about-section" className="hover:text-emerald-600 transition-colors uppercase tracking-wider text-[11px]">About Us</a>
            <a href="#courses-section" className="hover:text-emerald-600 transition-colors uppercase tracking-wider text-[11px]">Courses</a>
            <a href="#why-choose-section" className="hover:text-emerald-600 transition-colors uppercase tracking-wider text-[11px]">Why Us?</a>
            <a href="#pricing-section" className="hover:text-emerald-600 transition-colors uppercase tracking-wider text-[11px]">Pricing Plans</a>
            <a href="#student-portal-section" className="hover:text-emerald-650 transition-colors uppercase tracking-wider text-[11px]">Live Portal</a>
            <a href="#testimonials-section" className="hover:text-emerald-600 transition-colors uppercase tracking-wider text-[11px]">Reviews</a>
            <a href="#contact-section" className="hover:text-emerald-600 transition-colors uppercase tracking-wider text-[11px]">Contact</a>
          </nav>

          {/* Right Header Action Button */}
          <div className="hidden lg:flex items-center gap-4" id="header-ctas">
            <a
              href="#free-demo-section"
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black rounded-xl shadow-md shadow-emerald-500/20 transition-all flex items-center gap-1.5 group select-none"
            >
              <Sparkles size={13} className="text-emerald-200" />
              <span>Book FREE Trial</span>
              <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

          {/* Mobile responsive toggle button */}
          <button
            id="mobile-nav-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-gray-500 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 rounded-xl"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile slide-out drawer menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden bg-white border-b border-gray-100 overflow-hidden"
            >
              <nav className="flex flex-col px-4 pt-2 pb-6 space-y-3.5 text-xs font-bold text-gray-600" id="mobile-nav-links">
                <a 
                  href="#about-section" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 hover:bg-gray-50 hover:text-emerald-600 rounded-lg transition-all"
                >About Us</a>
                <a 
                  href="#courses-section" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 hover:bg-gray-50 hover:text-emerald-600 rounded-lg transition-all"
                >Courses</a>
                <a 
                  href="#why-choose-section" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 hover:bg-gray-50 hover:text-emerald-600 rounded-lg transition-all"
                >Why Choose Us?</a>
                <a 
                  href="#pricing-section" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 hover:bg-gray-50 hover:text-emerald-600 rounded-lg transition-all"
                >Pricing Plans</a>
                <a 
                  href="#student-portal-section" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 hover:bg-gray-50 hover:text-emerald-600 rounded-lg transition-all"
                >Live Portal</a>
                <a 
                  href="#testimonials-section" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 hover:bg-gray-50 hover:text-emerald-600 rounded-lg transition-all"
                >Reviews</a>
                <a 
                  href="#contact-section" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 hover:bg-gray-50 hover:text-emerald-600 rounded-lg transition-all"
                >Contact Us</a>

                <div className="pt-2 border-t border-gray-100 block" id="mobile-cta-btn-block">
                  <a
                    href="#free-demo-section"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-center font-bold text-xs shadow-md flex items-center justify-center gap-1.5"
                  >
                    <Sparkles size={13} className="text-emerald-200" />
                    <span>Book FREE Demo Class</span>
                  </a>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. Hero Section */}
      <section className="relative overflow-hidden bg-white pt-10 pb-16 md:py-24" id="hero-section">
        {/* Subtle grid background pattern placeholder */}
        <div className="absolute inset-0 bg-[radial-gradient(#10b981_0.08%,transparent_0.08%)] [background-size:24px_24px] opacity-[0.25]" />
        
        {/* Radial lights effect */}
        <div className="absolute -top-40 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-0 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="hero-grid-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center" id="hero-row">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left" id="hero-copy-col">
              {/* Trust Badge overlay */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-800 text-[11px] font-semibold" id="hero-trust-badge">
                <Smile size={13} className="text-emerald-600" />
                <span className="font-extrabold">{liveStudentsCount}+ Active Learners</span>
                <span className="text-emerald-400 font-normal">|</span>
                <span>Grades 1–10 CBSE, ICSE & State Boards</span>
              </div>

              {/* Business Name and Tagline */}
              <div className="space-y-3" id="hero-brand-block">
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-950 tracking-tight leading-none">
                  Rising Stars Academy
                </h2>
                <p className="text-xl sm:text-2xl font-semibold text-emerald-700 tracking-tight leading-relaxed font-display">
                  {BUSINESS_INFO.tagline}
                </p>
              </div>

              {/* Sub description */}
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium" id="hero-pitch">
                {BUSINESS_INFO.subHeroCTA} We offer Live 1-on-1 and engaging interactive group coaching in Mathematics, Science, English, Hindi, and Spoken Communication. We simplify learning so your child builds lifelong academic excellence.
              </p>

              {/* Quick Key Highlights Bullet Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-lg mx-auto lg:mx-0 pt-2 text-[11px]" id="hero-bullets">
                <div className="bg-slate-50 border border-gray-100 p-2.5 rounded-xl text-center flex flex-col justify-center">
                  <span className="text-lg font-bold text-gray-900 leading-none">1-on-1</span>
                  <span className="text-gray-400 font-semibold mt-1">Personal Focus</span>
                </div>
                <div className="bg-slate-50 border border-gray-100 p-2.5 rounded-xl text-center flex flex-col justify-center">
                  <span className="text-lg font-bold text-gray-900 leading-none">CBSE/ICSE</span>
                  <span className="text-gray-400 font-semibold mt-1">Syllabus Grid</span>
                </div>
                <div className="bg-slate-50 border border-gray-100 p-2.5 rounded-xl text-center flex flex-col justify-center">
                  <span className="text-lg font-bold text-gray-900 leading-none">&lt;₹250</span>
                  <span className="text-gray-400 font-semibold mt-1">Class/Rate</span>
                </div>
                <div className="bg-slate-50 border border-gray-100 p-2.5 rounded-xl text-center flex flex-col justify-center">
                  <span className="text-lg font-bold text-emerald-600 leading-none">Free Trial</span>
                  <span className="text-gray-400 font-semibold mt-1">First Session</span>
                </div>
              </div>

              {/* Call to Actions buttons */}
              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start pt-4" id="hero-ctas-panel">
                <button
                  onClick={navigateToBooking}
                  className="px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl text-xs font-black shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center gap-2 group"
                >
                  <Sparkles size={15} fill="currentColor" />
                  <span>{BUSINESS_INFO.fullHeroCTA}</span>
                  <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
                </button>
                <a
                  href="#courses-section"
                  className="px-6 py-4 border border-gray-200 bg-slate-50/50 text-gray-700 font-extrabold rounded-2xl text-xs hover:bg-slate-100/70 text-center transition-colors scroll-smooth"
                >
                  Explore Academic Subjects
                </a>
              </div>

              {/* Bottom Credibility Anchor */}
              <p className="text-[11px] text-gray-400 font-semibold" id="hero-bottom-tagline">
                ✨ {BUSINESS_INFO.bottomLine} Only certified, background-verified educators across India.
              </p>
            </div>

            {/* Right Graphics/Interactions Column */}
            <div className="lg:col-span-5 relative" id="hero-visual-card-col">
              <div className="relative mx-auto max-w-md" id="hero-graphic-card">
                {/* Simulated Tutor Class Live preview card */}
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-2xl relative overflow-hidden" id="hero-stage">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-bl-full pointer-events-none" />

                  {/* Header metadata */}
                  <div className="flex items-center justify-between pb-3 border-b border-white/5" id="hero-stage-head">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                      <span className="text-[10px] font-bold text-gray-400 tracking-wider">LIVESTREAM SIMULATOR</span>
                    </div>
                    <span className="text-[10px] bg-red-950 text-red-400 font-extrabold px-2 py-0.5 rounded-full border border-red-900/30">
                      CBSE Grade 7 Math
                    </span>
                  </div>

                  {/* Video avatar grid placeholder */}
                  <div className="my-6 bg-slate-950 p-6 rounded-2xl border border-slate-800 text-center space-y-4" id="hero-stage-center">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-xl font-bold mx-auto border-2 border-emerald-500/30">
                      JS
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">Join Interactive whiteboard Lesson</p>
                      <p className="text-[10px] text-emerald-400 mt-1 font-semibold">Tutor: Jyoti Sharma (M.Sc B.Ed)</p>
                    </div>

                    <p className="text-[11px] text-gray-500 italic max-w-xs mx-auto">
                      "I break down algebraic equations using interactive visual bar-models so abstract variables make perfect logic."
                    </p>
                  </div>

                  {/* Dynamic interactive quick quiz preview - students can test directly */}
                  <div className="bg-white/5 p-3 rounded-xl border border-white/5 space-y-2 text-left" id="hero-stage-quiz">
                    <span className="text-[9px] uppercase font-black text-emerald-400 tracking-wider">Try quick trial challenge</span>
                    <p className="text-[11px] text-slate-300 font-semibold">What is the next number in sequence: 3, 6, 12, 24, __?</p>
                    <div className="flex gap-2" id="hero-quiz-choices">
                      <button onClick={() => alert("Incorrect sequence choice. Try multiplying by 2!")} className="flex-1 py-1.5 bg-slate-800 hover:bg-slate-700 text-[10px] rounded-lg text-gray-400 transition">
                        36
                      </button>
                      <button onClick={() => alert("Correct! 24 * 2 is 48. Brilliant!")} className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-[10px] rounded-lg text-white font-bold transition">
                        48
                      </button>
                    </div>
                  </div>
                </div>

                {/* Overlap floating stat bubble 1 */}
                <div className="absolute -bottom-5 -left-5 bg-white border border-gray-100 p-4 rounded-xl shadow-lg flex items-center gap-3 animate-bounce" style={{ animationDuration: '4s' }} id="stat-overlay-1">
                  <div className="w-9 h-9 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                    <Tv2 size={18} />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-gray-900 block leading-none">Interactive Slides</span>
                    <span className="text-[10px] text-gray-400">100% Visual Material</span>
                  </div>
                </div>

                {/* Overlap floating stat bubble 2 */}
                <div className="absolute -top-5 -right-5 bg-white border border-gray-100 p-4 rounded-xl shadow-lg flex items-center gap-3 animate-bounce" style={{ animationDuration: '5.5s' }} id="stat-overlay-2">
                  <div className="w-9 h-9 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                    <Smile size={18} />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-gray-900 block leading-none">Highly Rated</span>
                    <span className="text-[10px] text-gray-400">4.9/5 ⭐ Parent Score</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. About Us & Mission/Vision Section */}
      <section className="py-16 bg-slate-50 border-t border-b border-gray-100" id="about-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12" id="about-container">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-2.5" id="about-headers">
            <span className="text-xs uppercase font-extrabold text-emerald-600 tracking-widest block">About Rising Stars Academy</span>
            <h3 className="text-3xl font-black text-gray-900 tracking-tight leading-none">Educators Devoted to Inspiring Clarity</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              We focus on building strong conceptual foundations so students of Grades 1–10 grow into self-reliant, curious, and stellar learners who don't just clear exams, but enjoy discovery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch" id="about-mission-grid">
            {/* Main story description */}
            <div className="md:col-span-6 bg-white p-6 md:p-8 rounded-3xl border border-gray-100 flex flex-col justify-between" id="story-block">
              <div className="space-y-4" id="story-content">
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full uppercase tracking-wider block w-max">
                  Who We Are
                </span>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-semibold">
                  Rising Stars Academy is an online tutoring platform dedicated to helping students from Grades 1–10 build strong academic foundations and achieve outstanding results. Our experienced educators provide personalized one-on-one and small-group sessions tailored to each student's learning needs.
                </p>
                <p className="text-xs text-gray-500 leading-relaxed">
                  We customize class pace dynamically to eliminate study stress. We specialize in Mathematics, Science, English, Social Studies, and exam preparation for CBSE, ICSE, and State Board curriculum tracks across secondary schools of India.
                </p>
              </div>

              {/* Micro specs bullet cards */}
              <div className="grid grid-cols-3 gap-3 pt-6 border-t border-gray-50 mt-6" id="story-specs">
                <div id="spec-educators">
                  <span className="text-lg font-black text-emerald-700 block">10+</span>
                  <span className="text-[10px] text-gray-400 font-semibold uppercase">Expert Tutors</span>
                </div>
                <div id="spec-boards">
                  <span className="text-lg font-black text-emerald-700 block">CBSE & ICSE</span>
                  <span className="text-[10px] text-gray-400 font-semibold uppercase">Curriculum Matches</span>
                </div>
                <div id="spec-ratings">
                  <span className="text-lg font-black text-emerald-700 block">1K+</span>
                  <span className="text-[10px] text-gray-400 font-semibold uppercase">Classes Taken</span>
                </div>
              </div>
            </div>

            {/* Mission & Vision cards */}
            <div className="md:col-span-6 flex flex-col gap-6" id="mission-cards-col">
              {/* Mission Card */}
              <div className="bg-emerald-800 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden flex-1 flex flex-col justify-between" id="card-mission">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-full pointer-events-none" />
                <div className="space-y-3" id="mission-copy-block">
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-300">Our Strategic Aim</span>
                  <h4 className="text-2xl font-bold font-display">Our Mission</h4>
                  <p className="text-xs text-emerald-100/90 leading-relaxed font-semibold">
                    To make quality education accessible, engaging, and affordable for every student through personalized online learning.
                  </p>
                </div>
                <div className="flex gap-2 items-center text-[10px] font-bold text-emerald-200 mt-6 pt-4 border-t border-emerald-700" id="mission-footer-text">
                  <CheckCircle size={10} fill="currentColor" className="text-emerald-300" />
                  <span>Accessible visual digital study boards</span>
                </div>
              </div>

              {/* Vision Card */}
              <div className="bg-white border border-gray-150 rounded-3xl p-6 md:p-8 flex-1 flex flex-col justify-between" id="card-vision">
                <div className="space-y-3" id="vision-copy-block">
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-600 block">Our Future Vision</span>
                  <h4 className="text-2xl font-bold text-gray-900 leading-none">Our Vision</h4>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium">
                    To become a trusted learning partner for students and parents by fostering academic excellence and lifelong learning.
                  </p>
                </div>
                <div className="flex gap-2 items-center text-[10px] font-semibold text-gray-400 mt-6 pt-4 border-t border-gray-100" id="vision-footer-text">
                  <CheckCircle size={10} className="text-emerald-500" />
                  <span>Trusted companion over 150 school networks</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Course Syllabus Explorer Section */}
      <section className="py-16 md:py-20 bg-white" id="courses-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12" id="courses-wrapper">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-2.5" id="courses-headers">
            <span className="text-xs uppercase font-extrabold text-emerald-600 tracking-widest block">Curriculums & Subjects</span>
            <h3 className="text-3xl font-black text-gray-900 tracking-tight leading-none">Explore Our Integrated Courses</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              From grade school standards to critical competitive board foundation drillings, select from our focused modules below. Click a module to link interest to your free scheduled trial.
            </p>
          </div>

          {/* Subcomponent Explorer block */}
          <CourseExplorer onSelectCourseForDemo={handleSelectCourseForDemo} />

          {/* Core Board & Revision classes cards */}
          <div className="pt-8 border-t border-gray-100 space-y-6" id="exam-preps-block">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3" id="exam-header-strip">
              <div>
                <h4 className="text-lg font-black text-gray-900">📑 Exam Revision & Custom Board Prep</h4>
                <p className="text-xs text-gray-400">Targeted diagnostic revisions prior to important school timelines.</p>
              </div>
              <span className="text-[10px] bg-indigo-50 text-indigo-700 border border-indigo-100 font-extrabold px-3 py-1 rounded-full uppercase tracking-wider block">
                No Extra Charges
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" id="exampreps-grid">
              {EXAM_PREPS.map((prep, pIdx) => (
                <div key={pIdx} className="bg-slate-50 border border-gray-100 p-5 rounded-2xl space-y-2" id={`examprep-card-${pIdx}`}>
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 font-bold flex items-center justify-center text-xs">
                    {pIdx + 1}
                  </div>
                  <h5 className="text-[13px] font-black text-gray-900">{prep.title}</h5>
                  <p className="text-[11px] text-gray-500 leading-relaxed">{prep.description}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 5. Why Choose Us Section */}
      <section className="py-16 md:py-20 bg-slate-50 border-t border-b border-gray-100" id="why-choose-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12" id="why-choose-wrapper">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-2.5" id="why-choose-header-block">
            <span className="text-xs uppercase font-extrabold text-emerald-600 tracking-widest block">Pedagogical Edge</span>
            <h3 className="text-3xl font-black text-gray-900 tracking-tight leading-none">Why Choose Rising Stars Method?</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              We look past memorization. Our tutoring framework is structured to cultivate genuine interest, adaptive reasoning, and independent studies in young minds.
            </p>
          </div>

          {/* Features Bento list */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" id="whychoose-bento-grid">
            {WHY_CHOOSE_US.map((item, idx) => (
              <div 
                key={idx} 
                className={`bg-white border border-gray-100 p-6 rounded-2xl hover:shadow-lg transition-all flex flex-col justify-between ${
                  idx === 0 ? 'lg:col-span-2 bg-gradient-to-br from-emerald-50 to-white/90 border-emerald-200/50' : ''
                }`}
                id={`whychoose-card-${idx}`}
              >
                <div className="space-y-4" id={`whychoose-card-top-${idx}`}>
                  <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 font-bold flex items-center justify-center shadow-xs" id={`whychoose-card-icon-${idx}`}>
                    <LucideIcon name={item.iconName} size={20} />
                  </div>
                  
                  <div className="space-y-1.5" id={`whychoose-card-labels-${idx}`}>
                    <h4 className="text-sm font-black text-gray-900">
                      {item.title}
                    </h4>
                    <p className="text-xs text-gray-600 leading-relaxed font-semibold">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-50 mt-4 flex items-center gap-1.5 text-[10px] text-emerald-600 font-bold" id={`whychoose-card-foot-${idx}`}>
                  <CheckCircle size={11} fill="currentColor" className="text-emerald-500 text-white" />
                  <span>Verified Standard benefit</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. Pricing & Interactive Fee Calculator Section */}
      <section className="py-16 md:py-20 bg-white" id="pricing-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12" id="pricing-wrapper">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-2.5" id="pricing-headers">
            <span className="text-xs uppercase font-extrabold text-emerald-600 tracking-widest block">Affordable Fee Plans</span>
            <h3 className="text-3xl font-black text-gray-900 tracking-tight leading-none">Transparent, Accessible Fees</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Choose an affordable personalized learning plan below that matches school homework support or intensive revision objectives. No concealed registration costs or exit fees.
            </p>
          </div>

          {/* Subcomponent Fee Calculator block */}
          <FeeCalculator onSelectPlanDemo={handleSelectPlanDemo} />

        </div>
      </section>

      {/* 7. Live Trial Booking form block */}
      <section className="py-16 bg-slate-50 border-t border-b border-gray-100" id="free-demo-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="free-demo-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center" id="demo-row">
            
            {/* Left Copy Panel */}
            <div className="lg:col-span-5 space-y-6 text-center lg:text-left" id="demo-guide-text">
              <span className="text-xs uppercase font-extrabold text-emerald-600 tracking-widest block">No obligations trial</span>
              <h3 className="text-3xl font-black text-gray-950 tracking-tight leading-none">Book Your 100% FREE Live Demo Class</h3>
              
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Join over <span className="font-extrabold text-emerald-700">500+ students</span> who have improved their academic confidence and scored stellar results with Rising Stars Academy.
              </p>

              {/* Three step description */}
              <div className="space-y-4" id="demo-steps">
                <div className="flex gap-3 text-left" id="demo-step-1">
                  <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-xs flex items-center justify-center shrink-0">
                    1
                  </div>
                  <div>
                    <h5 className="text-[13px] font-black text-gray-900">Define Student Needs</h5>
                    <p className="text-[11px] text-gray-500">Pick the grade, targeted boards (CBSE/ICSE) and subjects of immediate worry.</p>
                  </div>
                </div>

                <div className="flex gap-3 text-left" id="demo-step-2">
                  <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-xs flex items-center justify-center shrink-0">
                    2
                  </div>
                  <div>
                    <h5 className="text-[13px] font-black text-gray-900">Choose Slots & Schedule</h5>
                    <p className="text-[11px] text-gray-500">Pick preferred date hours matching standard school timings.</p>
                  </div>
                </div>

                <div className="flex gap-3 text-left" id="demo-step-3">
                  <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-xs flex items-center justify-center shrink-0">
                    3
                  </div>
                  <div>
                    <h5 className="text-[13px] font-black text-gray-900">Attend One-on-One Live Session</h5>
                    <p className="text-[11px] text-gray-500">Log in securely with our sent portal link to learn live and solve worksheets.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Booking slot form */}
            <div className="lg:col-span-7" id="demo-form-slot-col">
              <DemoBookingForm onBookingSuccess={handleBookingComplete} />
            </div>

          </div>
        </div>
      </section>

      {/* 8. Live Student & Parent Portal dashboard Section */}
      <section className="py-16 bg-white" id="student-portal-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10" id="portal-wrapper">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-2.5" id="portal-headers">
            <span className="text-xs uppercase font-extrabold text-emerald-600 tracking-widest block">Interactive Parent & Student Hub</span>
            <h3 className="text-3xl font-black text-gray-900 tracking-tight leading-none">Your Live Classroom Gateway</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Track your scheduled demo trials, launch live sessions, solve whiteboard revision assignments, or verify submitted query updates live in one single hub.
            </p>
          </div>

          {/* Student Hub dashboard loaded dynamically */}
          <StudentDashboard 
            lastUpdated={dashboardTick} 
            onNavigateToBooking={navigateToBooking} 
          />

        </div>
      </section>

      {/* 9. Testimonials Block */}
      <section className="py-16 bg-slate-50 border-t border-b border-gray-100" id="testimonials-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12" id="testimonials-wrapper">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-2.5" id="testi-headers">
            <span className="text-xs uppercase font-extrabold text-emerald-600 tracking-widest block">Success Stories</span>
            <h3 className="text-3xl font-black text-gray-900 tracking-tight leading-none">Loved by Students, Approved by Parents</h3>
          </div>

          {/* Grid block */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" id="testimonials-grid">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-white border border-gray-100 p-6 rounded-2xl flex flex-col justify-between shadow-xs transition-transform hover:-translate-y-1 block" id={`testimonial-card-${t.id}`}>
                <div className="space-y-4" id={`testimonial-card-body-${t.id}`}>
                  {/* Rating Stars row */}
                  <div className="flex gap-1 text-amber-500" id={`testi-stars-${t.id}`}>
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} size={14} fill="currentColor" className="stroke-0" />
                    ))}
                  </div>

                  {/* Feedback quotation */}
                  <p className="text-xs italic text-gray-600 leading-relaxed">
                    "{t.feedback}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-gray-50 mt-6" id={`testimonial-card-author-${t.id}`}>
                  <div className={`w-8 h-8 rounded-full font-bold flex items-center justify-center text-xs shrink-0 ${t.avatarColor}`} id={`testi-avatar-${t.id}`}>
                    {t.name.split(' ')[0][0]}
                  </div>
                  <div>
                    <h5 className="text-xs font-black text-gray-900 leading-none">{t.name}</h5>
                    <span className="text-[10px] text-gray-400 font-semibold mt-0.5 block">{t.grade}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 10. Contact Us Section & Message Form */}
      <section className="py-16 bg-white" id="contact-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12" id="contact-container">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="contact-row">
            
            {/* Left card: info details matching precise contact us dataset */}
            <div className="lg:col-span-5 bg-emerald-950 text-white rounded-3xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden" id="contact-details-col">
              {/* background layout ornaments */}
              <div className="absolute top-0 right-0 w-44 h-44 bg-emerald-900/40 rounded-full blur-3xl pointer-events-none" />

              <div className="space-y-6" id="contact-labels-block">
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400 block bg-white/5 py-1.5 px-3 rounded-md w-max border border-white/5">
                  General Contact & Desk
                </span>
                <h3 className="text-3xl font-bold font-display">Get in Touch with Rising Stars Team</h3>
                <p className="text-xs text-emerald-100/70 leading-relaxed max-w-sm">
                  Whether you have questions about CBSE vs ICSE tracks, plan customization, tutor scheduling or batch timings, our academic counselors are here 24/7 to support.
                </p>

                {/* Details list matching dataset contact information */}
                <div className="space-y-4 pt-4" id="dataset-contact-list">
                  <div className="flex items-center gap-3.5" id="c-phone">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-emerald-400">
                      <Phone size={18} />
                    </div>
                    <div>
                      <span className="text-[10px] text-emerald-300 font-medium block">Phone hotline</span>
                      <span className="text-sm font-bold text-white">{BUSINESS_INFO.phone}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5" id="c-web">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-emerald-400">
                      <Globe size={18} />
                    </div>
                    <div>
                      <span className="text-[10px] text-emerald-300 font-medium block">Official Website</span>
                      <span className="text-sm font-bold text-white">{BUSINESS_INFO.website}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5" id="c-geo">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-emerald-400">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <span className="text-[10px] text-emerald-300 font-medium block">Locations</span>
                      <span className="text-xs font-bold text-white font-medium">{BUSINESS_INFO.location}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom tag line */}
              <div className="pt-6 border-t border-emerald-900 text-[10px] text-emerald-400/90 font-bold" id="contact-bottom-line">
                💡 {BUSINESS_INFO.bottomLine} Response within 3 hours.
              </div>
            </div>

            {/* Right card: working communication form */}
            <div className="lg:col-span-7 bg-slate-50 border border-gray-150 rounded-3xl p-6 md:p-8 flex flex-col justify-between" id="contact-form-col">
              <div className="space-y-4" id="form-header-labels">
                <h4 className="text-lg font-black text-gray-900 leading-none">📬 Send Us a Message</h4>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Have query requirements? Submit an instant dashboard request and our expert team will initiate details counselor follow up.
                </p>
              </div>

              <form onSubmit={handleContactSubmit} className="space-y-4 pt-4" id="contact-form-inward">
                {contactSuccess && (
                  <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold p-4 rounded-xl flex items-center gap-2" id="msg-form-success-alert">
                    <CheckCircle size={16} className="text-emerald-600" />
                    <span>Inquiry submitted! Counselor callback assigned. Review updates under "Live Portal" updates queue.</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="personal-inputs">
                  <div className="space-y-1" id="c-fname">
                    <label className="text-[11px] font-semibold text-gray-600 block">Your Name *</label>
                    <input
                      id="c-name-input"
                      type="text"
                      required
                      placeholder="e.g., Ramesh Kumar"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="w-full bg-white border border-gray-200 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div className="space-y-1" id="c-femail">
                    <label className="text-[11px] font-semibold text-gray-600 block">Your Email Address *</label>
                    <input
                      id="c-email-input"
                      type="email"
                      required
                      placeholder="ramesh@company.com"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="w-full bg-white border border-gray-200 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="subject-inputs">
                  <div className="space-y-1" id="c-fphone">
                    <label className="text-[11px] font-semibold text-gray-600 block">Phone Number <span className="text-gray-400 font-normal">(Optional)</span></label>
                    <input
                      id="c-phone-input"
                      type="tel"
                      placeholder="e.g. 9812345678"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value.replace(/\D/g, ''))}
                      className="w-full bg-white border border-gray-200 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div className="space-y-1" id="c-fsubject">
                    <label className="text-[11px] font-semibold text-gray-600 block">Query Category</label>
                    <select
                      id="c-subject-select"
                      value={contactSubject}
                      onChange={(e) => setContactSubject(e.target.value)}
                      className="w-full bg-white border border-gray-200 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-emerald-500 text-gray-700"
                    >
                      <option value="General Admission Inquiry">General Admission Inquiry</option>
                      <option value="Custom Fee Questions">Custom Fee Questions</option>
                      <option value="Tutor Application">Tutor Credentials Verification</option>
                      <option value="Syllabus Doubt">CBSE/ICSE Syllabus doubt</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1 text-left" id="c-fmessage">
                  <label className="text-[11px] font-semibold text-gray-600 block font-sans">Message Inquiry Details *</label>
                  <textarea
                    id="c-msg-textarea"
                    required
                    rows={4}
                    placeholder="Describe child class background or specific math topics..."
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    className="w-full bg-white border border-gray-200 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-emerald-500 font-sans"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="contact-buttons-wrapper">
                  <button
                    id="c-submit"
                    type="submit"
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-md transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Send size={13} />
                    <span>Inquire Online</span>
                  </button>

                  <a
                    id="c-whatsapp-direct"
                    href={getWhatsappContactUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      // Save message to localStorage so it populates live in parent portal logs too!
                      const msg: ContactMessage = {
                        id: 'msg-wa-' + Math.random().toString(36).substr(2, 9),
                        name: contactName.trim() || 'Parent / Student Web',
                        email: contactEmail.trim() || 'Inquired on WhatsApp',
                        phone: contactPhone.trim() || 'WhatsApp Launch',
                        subject: contactSubject,
                        message: contactMessage.trim() || 'Initiated Direct Live Chat query via official website button.',
                        createdAt: new Date().toISOString()
                      };
                      const existing = JSON.parse(localStorage.getItem('rsa_messages') || '[]');
                      localStorage.setItem('rsa_messages', JSON.stringify([msg, ...existing]));
                      setDashboardTick(Date.now());
                      setContactSuccess(true);
                      setTimeout(() => setContactSuccess(false), 5000);
                      
                      // Clean fields for the user
                      setContactName('');
                      setContactEmail('');
                      setContactPhone('');
                      setContactMessage('');
                    }}
                    className="w-full py-3 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center justify-center gap-1.5"
                  >
                    <MessageSquare size={13} className="text-white" />
                    <span>Inquire on WhatsApp</span>
                  </a>
                </div>
              </form>
            </div>

          </div>

        </div>
      </section>

      {/* 11. Footer Section */}
      <footer className="bg-slate-900 text-white border-t border-slate-800" id="site-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" id="footer-inner">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start" id="footer-row-top">
            
            {/* Logo details */}
            <div className="md:col-span-5 space-y-4" id="footer-col-1">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-sm font-bold text-white shadow-md">
                  ⭐
                </div>
                <div>
                  <h4 className="text-base font-black tracking-tight font-display">{BUSINESS_INFO.name}</h4>
                  <p className="text-[10px] text-emerald-400 tracking-wider font-extrabold uppercase">Rising Stars Partnership</p>
                </div>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
                Providing standard and premium, personalized visual science, maths, languages and public communication skill coaching to student cohorts across India under Grades 1–10.
              </p>
            </div>

            {/* Quick shortcuts */}
            <div className="md:col-span-3 space-y-4 text-xs" id="footer-col-2">
              <h5 className="font-extrabold text-white text-xs tracking-wider uppercase">Academy Tracks</h5>
              <div className="flex flex-col gap-2 text-gray-400" id="footer-links-1">
                <a href="#courses-section" className="hover:text-emerald-400 transition-colors">📚 Math Foundations</a>
                <a href="#courses-section" className="hover:text-emerald-400 transition-colors">🔬 Science & Inquiry</a>
                <a href="#courses-section" className="hover:text-emerald-400 transition-colors">🇬🇧 English Fluency</a>
                <a href="#courses-section" className="hover:text-emerald-400 transition-colors">💻 Computational Logic</a>
              </div>
            </div>

            {/* Quality declarations */}
            <div className="md:col-span-4 space-y-4 text-xs text-gray-400 leading-relaxed" id="footer-col-3">
              <h5 className="font-extrabold text-white text-xs tracking-wider uppercase">Academic Declarations</h5>
              <p>
                All classroom material is cross-referenced with standard NCERT, CBSE, and ICSE academic curriculum. Rising Stars coordinates scheduling with parents via verified WhatsApp credentials.
              </p>
              <p className="text-[10px] text-emerald-500 font-extrabold">
                📞 Help desk: {BUSINESS_INFO.phone}
              </p>
            </div>

          </div>

          <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-500 gap-4" id="footer-row-bottom">
            <div className="space-y-2 text-center sm:text-left">
              <p>© 2026 {BUSINESS_INFO.name}. All Rights Reserved. Online Classes Across India.</p>
              <div className="flex flex-wrap justify-center sm:justify-start gap-x-4 gap-y-1.5 text-gray-400">
                <button 
                  type="button"
                  onClick={() => setActiveLegalTab('privacy')} 
                  className="hover:text-emerald-400 transition-colors cursor-pointer bg-transparent border-none p-0 outline-none text-[11px]"
                >
                  Privacy Policy
                </button>
                <span className="text-gray-700 hidden sm:inline">•</span>
                <button 
                  type="button"
                  onClick={() => setActiveLegalTab('terms')} 
                  className="hover:text-emerald-400 transition-colors cursor-pointer bg-transparent border-none p-0 outline-none text-[11px]"
                >
                  Terms & Conditions
                </button>
                <span className="text-gray-700 hidden sm:inline">•</span>
                <button 
                  type="button"
                  onClick={() => setActiveLegalTab('cookie')} 
                  className="hover:text-emerald-400 transition-colors cursor-pointer bg-transparent border-none p-0 outline-none text-[11px]"
                >
                  Cookie Notice
                </button>
              </div>
            </div>
            
            <div className="flex flex-col items-center sm:items-end gap-1.5">
              <button
                type="button"
                onClick={() => setActiveLegalTab('ssl')}
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-950/40 hover:bg-emerald-950/60 text-emerald-400 border border-emerald-900/40 rounded-full font-bold select-none cursor-pointer text-[10px] uppercase tracking-wider transition-all"
                title="Strict 256-Bit SSL/TLS certificate is fully active and verified"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>🔒 SSL SECURED (HTTPS)</span>
              </button>
              <p className="font-mono text-gray-600 font-bold">Created with Google AI Studio</p>
            </div>
          </div>
        </div>
      </footer>

      {/* 12. Modal on Success Booking (Rich portal interface) */}
      <AnimatePresence>
        {showBookingSuccessModal && latestBooking && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in" id="success-dialog-modal">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl space-y-5"
            >
              <div className="text-center space-y-2" id="success-modal-top">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-700 font-bold flex items-center justify-center rounded-full mx-auto text-xl animate-bounce">
                  ✨
                </div>
                <h4 className="text-xl font-black text-gray-900 leading-none">FREE Demo Session Booked!</h4>
                <p className="text-xs text-gray-400">Your registration ID is: {latestBooking.id}</p>
              </div>

              {/* Booking details table card */}
              <div className="bg-gray-50/70 border border-gray-150 p-4 rounded-2xl text-xs space-y-3.5" id="success-modal-details">
                <div className="flex justify-between" id="det-sname">
                  <span className="text-gray-400 font-semibold">Student:</span>
                  <span className="font-extrabold text-gray-800">{latestBooking.studentName} ({latestBooking.grade})</span>
                </div>
                <div className="flex justify-between" id="det-board">
                  <span className="text-gray-400 font-semibold">Syllabus Board:</span>
                  <span className="font-extrabold text-gray-800">{latestBooking.board} Track</span>
                </div>
                <div className="flex justify-between" id="det-subjects">
                  <span className="text-gray-400 font-semibold">Subject focus:</span>
                  <span className="font-extrabold text-emerald-800">{latestBooking.subjects.join(', ')}</span>
                </div>
                <div className="flex justify-between" id="det-dt">
                  <span className="text-gray-400 font-semibold">Date / Time:</span>
                  <span className="font-extrabold text-gray-800">{latestBooking.date} at {latestBooking.timeSlot}</span>
                </div>
              </div>

              {/* Interactive prompt */}
              <div className="flex gap-3 bg-emerald-50 border border-emerald-100 p-4.5 rounded-xl align-top" id="success-modal-instruction">
                <AlertCircle className="text-emerald-700 shrink-0 mt-0.5" size={16} />
                <p className="text-[11px] text-emerald-800 leading-relaxed font-semibold">
                  We have added this session to your official dashboard portal below! You can test launch the simulated live classroom video call and chat channel right now under the **Student & Parent Hub Portal**!
                </p>
              </div>

              <div id="success-modal-actions" className="space-y-2.5">
                <a
                  href={`https://wa.me/${BUSINESS_INFO.phone.replace(/\D/g, '')}?text=${encodeURIComponent(
                    `Hello Rising Stars Academy! I would like to confirm my slot for the Free Demo Class.\n\n` +
                    `📋 *Registration ID*: ${latestBooking.id}\n` +
                    `• *Student*: ${latestBooking.studentName} (${latestBooking.grade})\n` +
                    `• *Board*: ${latestBooking.board}\n` +
                    `• *Subjects*: ${latestBooking.subjects.join(', ')}\n` +
                    `• *Schedule*: ${latestBooking.date} at ${latestBooking.timeSlot}\n\n` +
                    `Please share the live classroom links at your earliest priority. Thank you!`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-xl text-xs font-black shadow-md flex items-center justify-center gap-2 transition-all"
                >
                  <MessageSquare size={14} className="text-white" />
                  <span>Confirm on WhatsApp (Fast Setup)</span>
                </a>

                <button
                  onClick={() => {
                    setShowBookingSuccessModal(false);
                    // Scroll to Student Portal to immediately preview
                    const element = document.getElementById('student-portal-section');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="w-full py-2.5 border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-xl text-xs font-bold transition-colors"
                >
                  Verify on Portal Dashboard
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Chat Button */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 group" id="whatsapp-floating-bubble">
        {/* Tooltip Label */}
        <div className="bg-white text-gray-900 border border-gray-150 text-xs font-black px-3.5 py-2 rounded-2xl shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-300 select-none flex items-center gap-1.5" id="whatsapp-floating-tooltip">
          <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
          <span>Chat on WhatsApp</span>
        </div>

        {/* Action Link Button */}
        <a
          href="https://wa.me/918755790567?text=Hello%2C%20I%20would%20like%20information%20about%20your%20tutoring%20services."
          target="_blank"
          rel="noopener noreferrer"
          className="relative w-14 h-14 bg-[#25D366] hover:bg-[#128C7E] rounded-full flex items-center justify-center text-white shadow-xl hover:shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300"
          id="whatsapp-floating-btn"
          aria-label="Contact us on WhatsApp"
        >
          {/* Glow / Pulse ring effect */}
          <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping pointer-events-none" style={{ animationDuration: '2.5s' }} />
          
          {/* Custom vector SVG for high quality crisp WhatsApp icon representation */}
          <svg className="w-7 h-7 fill-current relative z-10" viewBox="0 0 24 24" id="whatsapp-icon-svg">
            <path d="M12.03 21.3a8.9 8.9 0 0 1-4.7-1.34l-.34-.2-3.5 1 .98-3.4-.21-.34a8.9 8.9 0 1 1 7.78 4.28zm5.07-7.39c-.27-.14-1.62-.8-1.87-.9-.25-.08-.43-.13-.61.14-.19.27-.72.9-.88 1.08-.17.19-.34.21-.61.08a7.71 7.71 0 0 1-2.81-1.73 8.5 8.5 0 0 1-1.95-2.42c-.16-.27-.02-.42.12-.55.12-.13.27-.3.41-.45.14-.15.19-.25.28-.42.09-.17.05-.33-.02-.47-.08-.14-.61-1.48-.84-2.03-.23-.54-.46-.47-.63-.47-.16 0-.35-.02-.54-.02-.19 0-.5.07-.76.35a2.31 2.31 0 0 0-.72 1.72c0 1.01.73 1.99.83 2.13.1.14 1.44 2.2 3.49 3.08.5.21.87.34 1.18.44.5.16.96.14 1.32.08.4-.06 1.24-.5 1.42-.99.18-.48.18-.9.13-.99-.05-.1-.19-.15-.46-.29z" />
          </svg>
        </a>
      </div>

      {/* Interactive Immersive Legal Documents Overlay Sheet */}
      <LegalDocs 
        activeDoc={activeLegalTab} 
        onClose={() => setActiveLegalTab(null)} 
      />

      {/* Custom Animated Cookie Notice Consent Banner */}
      <AnimatePresence>
        {showCookieNotice && (
          <motion.div 
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="fixed bottom-6 left-6 right-6 md:left-6 md:right-auto md:max-w-md z-45 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-5 space-y-3.5 text-left"
            id="cookie-consent-bar"
          >
            <div className="flex items-start gap-3">
              <span className="text-xl">🍪</span>
              <div className="space-y-1">
                <h5 className="font-extrabold text-xs tracking-wider uppercase text-amber-400">Cookie Consent Choice</h5>
                <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
                  We use secure operational cookie memory to run the Student Dashboard and lock brand preferences. Outbound tracking and advertising spy pixels are entirely disabled!
                </p>
              </div>
            </div>
            
            <div className="flex items-center justify-between gap-3 pt-0.5">
              <button 
                type="button"
                onClick={() => setActiveLegalTab('cookie')}
                className="text-[11px] font-bold text-slate-400 underline hover:text-slate-200 cursor-pointer bg-transparent border-none p-0 outline-none"
              >
                Detailed disclosures
              </button>
              
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    localStorage.setItem('rsa_cookie_consent_june_2026', 'rejected');
                    setShowCookieNotice(false);
                  }}
                  className="px-3 py-1.5 border border-slate-800 hover:bg-slate-850 hover:text-slate-200 text-slate-400 font-bold text-[10px] rounded-lg transition-colors cursor-pointer"
                >
                  Essential Only
                </button>
                <button
                  type="button"
                  onClick={() => {
                    localStorage.setItem('rsa_cookie_consent_june_2026', 'accepted');
                    setShowCookieNotice(false);
                  }}
                  className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-[10px] rounded-lg transition-colors cursor-pointer"
                >
                  Agree & Close
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
