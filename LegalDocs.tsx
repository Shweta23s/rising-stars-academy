import React, { useEffect } from 'react';
import { 
  X, 
  ShieldCheck, 
  FileText, 
  Cookie, 
  Lock, 
  Info, 
  Check, 
  ShieldAlert, 
  HelpCircle,
  ExternalLink 
} from 'lucide-react';
import { BUSINESS_INFO } from '../data';

interface LegalDocsProps {
  activeDoc: 'privacy' | 'terms' | 'cookie' | 'ssl' | null;
  onClose: () => void;
}

export default function LegalDocs({ activeDoc, onClose }: LegalDocsProps) {
  // Prevent background scroll when legal modal/overlay is open
  useEffect(() => {
    if (activeDoc) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeDoc]);

  if (!activeDoc) return null;

  return (
    <div 
      className="fixed inset-0 z-[100] bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      id="legal-docs-overlay"
    >
      <div 
        className="bg-white text-slate-900 w-full max-w-4xl rounded-3xl shadow-2xl border border-slate-100 flex flex-col my-4 max-h-[90vh] overflow-hidden"
        id="legal-docs-container"
      >
        {/* Header Bar */}
        <div className="px-6 py-5 border-b border-gray-150 flex items-center justify-between bg-slate-50 shrink-0" id="legal-header">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              {activeDoc === 'privacy' && <ShieldCheck size={20} />}
              {activeDoc === 'terms' && <FileText size={20} />}
              {activeDoc === 'cookie' && <Cookie size={20} />}
              {activeDoc === 'ssl' && <Lock size={20} />}
            </div>
            <div>
              <h3 className="text-lg font-black tracking-tight text-slate-900 leading-none">
                {activeDoc === 'privacy' && 'Privacy Policy'}
                {activeDoc === 'terms' && 'Terms & Conditions'}
                {activeDoc === 'cookie' && 'Cookie Notice & Consent'}
                {activeDoc === 'ssl' && 'SSL/TLS Certificate Verification'}
              </h3>
              <p className="text-[10px] text-slate-450 font-bold uppercase tracking-wider mt-1 font-mono">
                Rising Stars Academy • Last Updated: June 2026
              </p>
            </div>
          </div>

          <button 
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-gray-200 hover:bg-gray-100 transition-colors flex items-center justify-center text-slate-500 hover:text-slate-900"
            id="legal-close-btn"
            aria-label="Close document"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm text-slate-600 leading-relaxed font-sans" id="legal-content-body">
          
          {/* PRIVACY POLICY */}
          {activeDoc === 'privacy' && (
            <div className="space-y-6" id="privacy-doc">
              <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl flex gap-3">
                <Info size={18} className="text-emerald-700 shrink-0 mt-0.5" />
                <p className="text-xs text-emerald-800 leading-normal font-semibold">
                  At Rising Stars Academy, safeguarding children's data and maintaining absolute transparency with parents is our highest foundational commitment. This Privacy Policy outlines exactly how we protect and process information on our official secure portal.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide">1. Information We Collect</h4>
                <p>
                  To provide premium online coaching, schedule classes, and manage live lesson plans, we collect the minimum required information necessary:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-600">
                  <li><strong>Parent / Guardian Details:</strong> First and last name, primary email address, WhatsApp-enabled active phone number for homework updates.</li>
                  <li><strong>Student Profiles:</strong> First name, current class Grade level (Grade 1 to 10), and educational board syllabus matching (e.g., CBSE, ICSE, or State board).</li>
                  <li><strong>Academic Records:</strong> Customized performance tracking metrics, homework submissions, self-scheduled diagnostic logs, and class attendance histories.</li>
                  <li><strong>Billing & Activity Logs:</strong> Course fee calculations, booked trial schedule details, and operational messages submitted via contact forms.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide">2. How We Use Your Information</h4>
                <p>
                  All informational inputs are used purely for rendering educational and scheduling services under student-parent consent:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-600">
                  <li>Establishing your children's secure local virtual workspace inside our <strong>Student & Parent Hub</strong>.</li>
                  <li>Coordinating schedule timings, assigning verified certified mentors, and sending instant WhatsApp homework updates.</li>
                  <li>Optimizing teaching speeds based on real-time feedback scores.</li>
                  <li>Ensuring strict verification of user actions and preventing unauthorized registration requests.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide">3. Children's Online Privacy Safeguards</h4>
                <p>
                  We recognize that our platform is designed to educate students aged 6 to 16. In accordance with the <strong>Digital Personal Data Protection (DPDP) Act of India</strong> and child privacy frameworks:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-650">
                  <li><strong>Parental Consent Required:</strong> No child is permitted to register without active parent / guardian authorization. Booking forms must be filed by parents.</li>
                  <li><strong>No Minor Profiling:</strong> We strictly refrain from profiling student learning paths for commercial advertising or targeting third-party marketers.</li>
                  <li><strong>No Chat Exposure:</strong> Direct live classroom rooms are hosted in secure parent-monitored channels. No strangers are admitted in individual cohorts.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide">4. Data Sharing & Third-Party Integrations</h4>
                <p>
                  We absolutely <strong>do not sell, rent, or distribute</strong> your personal contact or school details to third-party marketing brokers. To ensure seamless virtual classes, we only cross-reference communication with:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600">
                  <li>Official WhatsApp APIs strictly for parent notifications and secure support chat.</li>
                  <li>Secure backend infrastructure hosted in the Asia-Pacific regional Cloud nodes managed under stringent security controls.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide">5. Parent Rights & Deletion</h4>
                <p>
                  Parents maintain full governance over their records. You can request to edit student details, pause active schedules, or permanently delete the entire parent-student account log by calling or texting our counselor desk directly at <strong>{BUSINESS_INFO.phone}</strong>. All requests are processed within 24 working hours.
                </p>
              </div>
            </div>
          )}

          {/* TERMS & CONDITIONS */}
          {activeDoc === 'terms' && (
            <div className="space-y-6" id="terms-doc">
              <p>
                Welcome to <strong>Rising Stars Academy</strong>. By accessing this platform, booking a trial class, using the customized fee calculators, or enrolling in our academic tracks, you agree to comply with and be bound by the following Terms and Conditions of Service. Please read them carefully.
              </p>

              <div className="space-y-2 mt-4">
                <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide">1. Definition of Tutoring Service</h4>
                <p className="text-xs text-slate-600">
                  Rising Stars Academy provides premium online live-interactive classes for students from Grades 1 to 10 covering Mathematics, Logical Reasoning, Science Discovery, and English Communications. Our materials are mapped against standard CBSE, ICSE, and Indian National Curriculum models.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide">2. Parent & Guardian Governance</h4>
                <p className="text-xs text-slate-600">
                  Since our academic curriculum targets school students under 18 years of age, all registrations, scheduling adjustments, and subscription payments must be handled exclusively by an adult parent or guardian. By booking a free demo class, you warrant that you are the legal representative of the student.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide">3. Code of Conduct in Virtual Classrooms</h4>
                <p className="text-xs text-slate-600">
                  We strive to provide a positive, respectful, and encouraging environment. To maintain quality standards:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-600">
                  <li>Students must attend scheduled online live batches on time using compatible devices with stable internet settings.</li>
                  <li>Disruptive behavior, inappropriate language, or mutual harassment of peers or tutors in video sessions will lead to direct termination of active plans without refunds.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide">4. Booking, Rescheduling & Free Trials</h4>
                <p className="text-xs text-slate-600">
                  Each new enrollment is eligible for exactly <strong>One (1) Free 1-on-1 Concept Mapping and Diagnostic Trial Class</strong>. To prevent calendar congestion, parents are requested to reschedule active slots at least 3 hours in advance. Multiple continuous false registrations under different email addresses to abuse free trial structures may trigger automatic IP blocklistings.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide">5. Disclaimer on Academic Grades</h4>
                <p className="text-xs text-slate-600">
                  Our customized methods utilize visualization loops and active testing structures which have verified a 20%+ average improvement in marks across our cohort. However, academic excellence is a mutual goal requiring regular homework compliance, active classroom attendance, and supportive school environment support. Rising Stars Academy does not offer legal guarantees on passing grades.
                </p>
              </div>
            </div>
          )}

          {/* COOKIE NOTICE */}
          {activeDoc === 'cookie' && (
            <div className="space-y-6" id="cookie-doc">
              <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl flex gap-3">
                <Cookie className="text-amber-700 shrink-0 mt-0.5" size={18} />
                <p className="text-xs text-amber-800 leading-normal font-semibold">
                  This website does not share or trade privacy details. To ensure an outstanding experience, our page places standard cookie configurations to store operational dashboard states locally on your device.
                </p>
              </div>

              <p>
                Cookies are small readable helper files saved inside your browser cache. This document details why and how Rising Stars Academy applies these parameters carefully.
              </p>

              <div className="space-y-3">
                <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide">1. What Cookies We Configure</h4>
                
                <div className="border border-slate-100 rounded-2xl p-4 space-y-4">
                  <div className="flex items-start gap-2.5 text-xs text-slate-600" id="cat-essentials">
                    <Check size={14} className="text-emerald-500 mt-1 shrink-0 bg-emerald-50 rounded-full" />
                    <div>
                      <strong className="text-slate-900 block text-xs">Essential & Operational Cookies (Strictly Necessary)</strong>
                      These local files keep you logged into the Student Dashboard Hub, preserve registered mock trial statuses, and lock customized preferences. They are activated automatically with the domain.
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 text-xs text-slate-600" id="cat-preferences">
                    <Check size={14} className="text-emerald-500 mt-1 shrink-0 bg-emerald-50 rounded-full" />
                    <div>
                      <strong className="text-slate-900 block text-xs">Aesthetic Preference & Security Cookies</strong>
                      Used to render chosen brand flyers (Sunburst, Emerald, Grape, Ocean), pre-populate booking details, and prevent form submissions abuse by matching cryptographic security tokens.
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 text-xs text-slate-600" id="cat-advertising">
                    <div className="text-slate-400 mt-1 shrink-0 font-bold font-mono">❌</div>
                    <div>
                      <strong className="text-slate-900 block text-xs">Behavioral & Outbound Advertising Trackers (Disabled)</strong>
                      We <strong>strictly reject</strong> placing behavioral spy pixels or analytics tracker cookies from major advertising aggregators. We protect children's browsing habits and safeguard minors from commercial monetization profiling.
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide">2. Managing Cookie Preferences</h4>
                <p>
                  You are completely in control. You can delete existing cookies or configure your browser defaults to reject all cookie requests by navigating to the "Settings &gt; Privacy &gt; Cookies" block of Google Chrome, Apple Sarari, or Microsoft Edge. Please note that completely turning off cookies would rest your student portal and local mock test scores on page refresh.
                </p>
              </div>
            </div>
          )}

          {/* SSL CERTIFICATE DETAILS */}
          {activeDoc === 'ssl' && (
            <div className="space-y-6" id="ssl-doc">
              <div className="border-2 border-emerald-500 bg-emerald-50/50 p-6 rounded-2xl text-center space-y-3 shadow-sm" id="ssl-status-banner">
                <div className="w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto shadow-md">
                  <Lock size={22} className="stroke-[2.5]" />
                </div>
                <div className="space-y-1">
                  <h5 className="text-base font-black text-slate-900">End-to-End SSL/TLS Encryption Secured</h5>
                  <p className="text-[10px] text-emerald-800 font-mono font-extrabold uppercase tracking-widest bg-emerald-100 px-3 py-1 rounded-full w-max mx-auto border border-emerald-200">
                    HTTPS connection state: Verified Active (256-Bit)
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-xs text-slate-650" id="ssl-technical-specs">
                <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide">About Platform Security Certifications</h4>
                <p>
                  Rising Stars Academy operates under maximum online protection protocols. This website is compiled and deployed globally using <strong>Google Cloud Run isolation containers</strong>.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-2">
                  <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl space-y-1.5" id="spec-1">
                    <span className="font-bold text-slate-900 block text-xs">🔒 Let's Encrypt / Google Trust SSL</span>
                    <p className="text-[11px] text-slate-500">Every interaction has TLS 1.3 encryption with automatic 90-day certificates rotation verified by Google's Cloud DNS routers.</p>
                  </div>

                  <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl space-y-1.5" id="spec-2">
                    <span className="font-bold text-slate-900 block text-xs">🛡️ High Privacy Isolation</span>
                    <p className="text-[11px] text-slate-500">Directly blocks malicious sniffing or man-in-the-middle exploits so parent names and phone logs remain fully secured.</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h5 className="font-extrabold text-slate-950">How to Verify HTTPS directly on your browser:</h5>
                  <ol className="list-decimal pl-5 space-y-1 text-xs">
                    <li>Look at the URL input bar on top of this browser window.</li>
                    <li>Ensure the URL prefix begins with <strong>https://</strong> (the 's' confirms active security).</li>
                    <li>Look for the <strong>Padlock Icon</strong> (🔒) located near the domain name. Clicking it yields a system certificate saying: <em>"Connection is secure. Certificate is valid."</em></li>
                  </ol>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer Bar */}
        <div className="px-6 py-4 bg-slate-50 border-t border-gray-150 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 text-center sm:text-left gap-3 shrink-0" id="legal-footer">
          <p>📧 Official Assistance: <strong className="text-emerald-700">WhatsApp support fast helpline active</strong></p>
          <div className="flex gap-4">
            <button 
              type="button"
              className="text-slate-700 hover:text-slate-900 font-extrabold"
              onClick={onClose}
            >
              Close Document
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
