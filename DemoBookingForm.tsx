import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Calendar, Clock, Sparkles, User, Mail, Phone, BookOpen, ChevronRight, Award } from 'lucide-react';
import { DemoBooking } from '../types';

interface DemoBookingFormProps {
  onBookingSuccess: (booking: DemoBooking) => void;
}

const GRADES = Array.from({ length: 10 }, (_, i) => `Class ${i + 1}`);
const BOARDS = ['CBSE', 'ICSE', 'State Board'] as const;
const SUBJECTS = ['Mathematics', 'Science', 'English', 'Social Studies', 'Hindi'];
const TIME_SLOTS = [
  '4:00 PM - 5:00 PM',
  '5:00 PM - 6:00 PM',
  '6:00 PM - 7:00 PM',
  '7:00 PM - 8:00 PM'
];

export default function DemoBookingForm({ onBookingSuccess }: DemoBookingFormProps) {
  // Step tracker
  const [step, setStep] = useState(1);
  
  // Form State
  const [studentName, setStudentName] = useState('');
  const [parentName, setParentName] = useState('');
  const [grade, setGrade] = useState('Class 5');
  const [board, setBoard] = useState<'CBSE' | 'ICSE' | 'State Board'>('CBSE');
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(['Mathematics']);
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  
  // Generating next 5 dates for the picker (excluding Sundays is a nice realistic touch)
  const getNextDates = () => {
    const dates = [];
    let current = new Date();
    // Use the metadata's provided baseline time: June 1, 2026
    current = new Date('2026-06-01T15:48:46Z');
    
    while (dates.length < 5) {
      current.setDate(current.getDate() + 1);
      if (current.getDay() !== 0) { // skip Sunday
        dates.push(new Date(current));
      }
    }
    return dates;
  };
  
  const dates = getNextDates();
  const [selectedDateStr, setSelectedDateStr] = useState(
    dates[0].toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })
  );

  // Error States
  const [errors, setErrors] = useState<Record<string, string>>({});

  const toggleSubject = (sub: string) => {
    if (selectedSubjects.includes(sub)) {
      if (selectedSubjects.length > 1) {
        setSelectedSubjects(selectedSubjects.filter(s => s !== sub));
      }
    } else {
      setSelectedSubjects([...selectedSubjects, sub]);
    }
  };

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!studentName.trim()) errs.studentName = 'Student name is required';
    if (!parentName.trim()) errs.parentName = 'Parent name is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs: Record<string, string> = {};
    // Indian Phone format: 10 digits
    const phoneRegex = /^[6-9]\d{9}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!phone.replace(/\D/g, '')) {
      errs.phone = 'Phone number is required';
    } else if (!phoneRegex.test(phone.replace(/\x20/g, ''))) {
      errs.phone = 'Please enter a valid 10-digit Indian mobile number';
    }
    
    if (!email.trim()) {
      errs.email = 'Email address is required';
    } else if (!emailRegex.test(email)) {
      errs.email = 'Invalid email structure (e.g. name@domain.com)';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep3 = () => {
    const errs: Record<string, string> = {};
    if (!selectedSlot) {
      errs.slot = 'Please select a preferred time slot';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      setStep(3);
    }
  };

  const handleBack = () => {
    setStep(prev => Math.max(1, prev - 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep3()) return;

    const newBooking: DemoBooking = {
      id: 'bk-' + Math.random().toString(36).substr(2, 9),
      studentName: studentName.trim(),
      parentName: parentName.trim(),
      grade,
      subjects: selectedSubjects,
      board,
      phone: '+91 ' + phone,
      email: email.trim(),
      date: selectedDateStr,
      timeSlot: selectedSlot,
      status: 'Confirmed',
      createdAt: new Date().toISOString()
    };

    // Save to localStorage
    const currentBookings = JSON.parse(localStorage.getItem('rsa_bookings') || '[]');
    localStorage.setItem('rsa_bookings', JSON.stringify([newBooking, ...currentBookings]));

    onBookingSuccess(newBooking);
    
    // Reset/Success state handled by callback. Let's do a reset form
    setStep(1);
    setStudentName('');
    setParentName('');
    setGrade('Class 5');
    setBoard('CBSE');
    setSelectedSubjects(['Mathematics']);
    setPhone('');
    setEmail('');
    setSelectedSlot('');
  };

  return (
    <div className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 shadow-xl max-w-xl mx-auto" id="demo-booking-panel">
      {/* Step Indicator Header */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100" id="step-headers">
        <div>
          <span className="text-xs uppercase font-semibold text-emerald-600 tracking-wider">Step {step} of 3</span>
          <h3 className="text-xl font-bold text-gray-900 mt-1">
            {step === 1 && 'Student Profile'}
            {step === 2 && 'Contact Credentials'}
            {step === 3 && 'Schedule Live Class'}
          </h3>
        </div>
        <div className="flex gap-1.5" id="step-dots">
          {[1, 2, 3].map((val) => (
            <div
              key={val}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                step === val 
                  ? 'w-8 bg-emerald-600' 
                  : step > val 
                    ? 'w-2.5 bg-emerald-500/50' 
                    : 'w-2.5 bg-gray-200'
              }`}
            />
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} id="demo-inner-form">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-5"
              id="booking-step-1"
            >
              {/* Student Name */}
              <div className="space-y-1.5" id="field-stud-name">
                <label className="block text-sm font-medium text-gray-700">Student's Full Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    id="stud-name-input"
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Enter student's name"
                    className={`w-full pl-10 pr-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all ${
                      errors.studentName ? 'border-red-400 focus:border-red-400' : 'border-gray-200 focus:border-emerald-500'
                    }`}
                  />
                </div>
                {errors.studentName && (
                  <p className="text-xs text-red-500 flex items-center gap-1">
                    <span>⚠️</span> {errors.studentName}
                  </p>
                )}
              </div>

              {/* Parent Name */}
              <div className="space-y-1.5" id="field-parent-name">
                <label className="block text-sm font-medium text-gray-700">Parent's Full Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    id="parent-name-input"
                    type="text"
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder="Enter parent or guardian's name"
                    className={`w-full pl-10 pr-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all ${
                      errors.parentName ? 'border-red-400 focus:border-red-400' : 'border-gray-200 focus:border-emerald-500'
                    }`}
                  />
                </div>
                {errors.parentName && (
                  <p className="text-xs text-red-500 flex items-center gap-1">
                    <span>⚠️</span> {errors.parentName}
                  </p>
                )}
              </div>

              {/* Grade Selection Row */}
              <div className="grid grid-cols-2 gap-4" id="tier-grid">
                <div className="space-y-1.5" id="col-grade">
                  <label className="block text-sm font-medium text-gray-700">Grade / Standard</label>
                  <select
                    id="grade-select"
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all bg-white text-gray-800"
                  >
                    {GRADES.map((g) => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5" id="col-board">
                  <label className="block text-sm font-medium text-gray-700">Academic Board</label>
                  <div className="flex border border-gray-200 rounded-xl overflow-hidden" id="board-toggles">
                    {BOARDS.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setBoard(b)}
                        className={`flex-1 py-2.5 text-xs font-semibold select-none transition-colors ${
                          board === b 
                            ? 'bg-emerald-600 text-white font-bold' 
                            : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        {b.split(' ')[0]} {/* CBSE, ICSE, State */}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Subject Tags Selection */}
              <div className="space-y-2 mt-2" id="section-tags">
                <label className="block text-sm font-medium text-gray-700">
                  Target Subjects <span className="text-gray-400 text-xs font-normal">(Select multiple)</span>
                </label>
                <div className="flex flex-wrap gap-2" id="subjects-chips">
                  {SUBJECTS.map((sub) => {
                    const isSelected = selectedSubjects.includes(sub);
                    return (
                      <button
                        key={sub}
                        type="button"
                        onClick={() => toggleSubject(sub)}
                        className={`px-3.5 py-2 text-xs rounded-full font-medium transition-all ${
                          isSelected 
                            ? 'bg-emerald-50 text-emerald-700 border-2 border-emerald-500 shadow-sm' 
                            : 'bg-gray-50 text-gray-600 border border-transparent hover:bg-gray-100'
                        }`}
                      >
                        {sub}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-5"
              id="booking-step-2"
            >
              {/* Alert Tip Box */}
              <div className="flex gap-3 bg-emerald-50/70 border border-emerald-100 p-4 rounded-2xl items-start" id="tip-info">
                <Award className="text-emerald-600 mt-0.5 shrink-0" size={18} />
                <p className="text-xs text-emerald-800 leading-relaxed font-medium">
                  We will send the live Zoom/Google Meet links and free digital worksheets to your registered WhatsApp phone number and email prior to the demo session.
                </p>
              </div>

              {/* Phone Field */}
              <div className="space-y-1.5" id="field-phone">
                <label className="block text-sm font-medium text-gray-700">WhatsApp Mobile Number</label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center border-r border-gray-100 pr-2">
                    <span className="text-sm font-bold text-gray-500">+91</span>
                  </div>
                  <input
                    id="phone-input"
                    type="tel"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    placeholder="Enter 10-digit mobile number"
                    className={`w-full pl-16 pr-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all ${
                      errors.phone ? 'border-red-400 focus:border-red-400' : 'border-gray-200 focus:border-emerald-500'
                    }`}
                  />
                </div>
                {errors.phone ? (
                  <p className="text-xs text-red-500 flex items-center gap-1">
                    <span>⚠️</span> {errors.phone}
                  </p>
                ) : (
                  <p className="text-[10px] text-gray-400">Classes are coordinated via official WhatsApp support.</p>
                )}
              </div>

              {/* Email Field */}
              <div className="space-y-1.5" id="field-email">
                <label className="block text-sm font-medium text-gray-700">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    id="email-input"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className={`w-full pl-10 pr-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all ${
                      errors.email ? 'border-red-400 focus:border-red-400' : 'border-gray-200 focus:border-emerald-500'
                    }`}
                  />
                </div>
                {errors.email && (
                  <p className="text-xs text-red-500 flex items-center gap-1">
                    <span>⚠️</span> {errors.email}
                  </p>
                )}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-5"
              id="booking-step-3"
            >
              {/* Date selection */}
              <div className="space-y-2" id="slot-dates">
                <label className="block text-sm font-semibold text-gray-700">
                  Select a Date
                </label>
                <div className="grid grid-cols-5 gap-1.5" id="dates-selection-row">
                  {dates.map((dateObj) => {
                    const str = dateObj.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
                    const isSelected = selectedDateStr === str;
                    const dateNum = dateObj.getDate();
                    const dayName = dateObj.toLocaleDateString('en-IN', { weekday: 'short' });
                    return (
                      <button
                        key={str}
                        type="button"
                        onClick={() => setSelectedDateStr(str)}
                        className={`flex flex-col items-center py-2.5 rounded-xl border transition-all ${
                          isSelected 
                            ? 'bg-emerald-600 border-emerald-600 text-white font-bold shadow-sm shadow-emerald-600/35' 
                            : 'bg-gray-50 border-gray-100 text-gray-700 hover:bg-gray-100 hover:border-gray-250'
                        }`}
                      >
                        <span className="text-[10px] uppercase font-bold tracking-wider opacity-90">{dayName}</span>
                        <span className="text-lg font-extrabold mt-0.5 leading-none">{dateNum}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Slots Selector */}
              <div className="space-y-2" id="slot-hours">
                <label className="block text-sm font-semibold text-gray-700 flex items-center gap-1">
                  <span>Choose Convenient Hour (IST)</span>
                  <Clock size={14} className="text-gray-400" />
                </label>
                <div className="grid grid-cols-2 gap-2" id="hour-slots-selection">
                  {TIME_SLOTS.map((slot) => {
                    const isSelected = selectedSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => {
                          setSelectedSlot(slot);
                          if (errors.slot) {
                            const newErrs = { ...errors };
                            delete newErrs.slot;
                            setErrors(newErrs);
                          }
                        }}
                        className={`p-3 text-xs rounded-xl border text-center transition-all flex items-center justify-center gap-1.5 ${
                          isSelected 
                            ? 'bg-emerald-50 border-2 border-emerald-500 text-emerald-800 font-bold' 
                            : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <Clock size={12} className={isSelected ? 'text-emerald-600' : 'text-gray-400'} />
                        {slot}
                      </button>
                    );
                  })}
                </div>
                {errors.slot && (
                  <p className="text-xs text-red-500 flex items-center gap-1 mt-1.5">
                    <span>⚠️</span> {errors.slot}
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer Navigation Buttons */}
        <div className="flex gap-4 mt-8 pt-5 border-t border-gray-100" id="form-footers">
          {step > 1 && (
            <button
              id="back-btn"
              type="button"
              onClick={handleBack}
              className="px-5 py-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
            >
              Back
            </button>
          )}
          
          {step < 3 ? (
            <button
              id="next-btn"
              type="button"
              onClick={handleNext}
              className="flex-1 py-3 bg-emerald-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-emerald-500/25 hover:bg-emerald-700 transition-colors flex items-center justify-center gap-1.5"
            >
              <span>Continue</span>
              <ChevronRight size={16} />
            </button>
          ) : (
            <button
              id="submit-booking-btn"
              type="submit"
              className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white leading-none rounded-xl text-sm font-extrabold shadow-lg shadow-emerald-600/30 transition-all flex items-center justify-center gap-2"
            >
              <Sparkles size={16} className="text-emerald-200" />
              <span>Confirm & Book Free Session</span>
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
