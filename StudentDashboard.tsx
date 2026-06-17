import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Star, Tv, Trash2, Edit2, AlertCircle, Sparkles, Check, Play, Award, HelpCircle } from 'lucide-react';
import { DemoBooking, ContactMessage } from '../types';

interface StudentDashboardProps {
  lastUpdated: number;
  onNavigateToBooking: () => void;
}

export default function StudentDashboard({ lastUpdated, onNavigateToBooking }: StudentDashboardProps) {
  const [bookings, setBookings] = useState<DemoBooking[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [showClassroom, setShowClassroom] = useState(false);
  const [activeClassroomBooking, setActiveClassroomBooking] = useState<DemoBooking | null>(null);

  // Classroom dynamic simulator states
  const [classroomTab, setClassroomTab] = useState<'board' | 'chat'>('board');
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<{ sender: 'Tutor' | 'You'; text: string; time: string }[]>([
    { sender: 'Tutor', text: 'Namaste! Welcome to your Free Demo Session with Rising Stars Academy! What subjects shall we look at today?', time: '4:01 PM' }
  ]);
  const [isClassLive, setIsClassLive] = useState(true);

  // Load bookings and messages
  useEffect(() => {
    const loadedBookings = JSON.parse(localStorage.getItem('rsa_bookings') || '[]');
    const loadedMessages = JSON.parse(localStorage.getItem('rsa_messages') || '[]');
    setBookings(loadedBookings);
    setMessages(loadedMessages);
  }, [lastUpdated]);

  const handleCancelBooking = (id: string) => {
    if (confirm('Are you sure you want to cancel this free demo session?')) {
      const updated = bookings.map(b => b.id === id ? { ...b, status: 'Cancelled' as const } : b);
      localStorage.setItem('rsa_bookings', JSON.stringify(updated));
      setBookings(updated);
    }
  };

  const handleLaunchClassroom = (booking: DemoBooking) => {
    setActiveClassroomBooking(booking);
    setShowClassroom(true);
    // Populate some custom message based on student selection
    setChatMessages([
      { sender: 'Tutor', text: `Hello ${booking.studentName}! Welcome to your live demo. I see you selected ${booking.subjects.join(' & ')} for ${booking.board} syllabus. Ready to make learning fun?`, time: 'Now' }
    ]);
  };

  const handleSendChatMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const newMsg = { sender: 'You' as const, text: chatInput.trim(), time: 'Now' };
    setChatMessages(prev => [...prev, newMsg]);
    setChatInput('');

    // Tutor auto responder is standard high fidelity interaction
    setTimeout(() => {
      setChatMessages(prev => [
        ...prev,
        { sender: 'Tutor', text: `That's great! Let's solve a practice math problem together on the whiteboard.`, time: 'Now' }
      ]);
    }, 1500);
  };

  return (
    <div className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 shadow-sm space-y-8" id="dashboard-hub">
      {showClassroom && activeClassroomBooking ? (
        // Live Classroom simulated experience
        <div className="space-y-6" id="classroom-simulator">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-gray-100 pb-4 gap-4" id="class-room-header">
            <div>
              <div className="flex items-center gap-2">
                <span className="inline-block w-2.5 h-2.5 bg-red-600 rounded-full animate-ping" />
                <span className="text-[10px] bg-red-50 text-red-700 font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">LIVE CLASS DEMO</span>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mt-1">
                Virtual Classroom with Prof. Sharma
              </h4>
              <p className="text-xs text-gray-400">Student: {activeClassroomBooking.studentName} | Grade: {activeClassroomBooking.grade} ({activeClassroomBooking.board})</p>
            </div>
            <button
              onClick={() => setShowClassroom(false)}
              className="px-4 py-2 border border-gray-200 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-50 transition-all"
            >
              Exit Classroom
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="classroom-split-view">
            {/* Whiteboard / Video simulator */}
            <div className="lg:col-span-2 bg-slate-900 rounded-2xl p-6 min-h-96 flex flex-col justify-between text-white relative overflow-hidden shadow-inner" id="classroom-video-stage">
              
              {/* Top status overlays */}
              <div className="flex justify-between items-center z-10" id="classroom-status-strip">
                <span className="bg-black/50 text-[10px] font-mono px-2.5 py-1 rounded-md text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5 backdrop-blur-xs">
                  <span className="block w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                  Latency: 12ms (HQ)
                </span>
                <span className="bg-black/50 text-[10px] font-semibold px-2.5 py-1 rounded-md text-gray-300">
                  Sharing Screen
                </span>
              </div>

              {/* Center Board contents */}
              <div className="flex flex-col items-center justify-center py-10 space-y-6 text-center select-none" id="classroom-whiteboard-grid">
                <div className="bg-emerald-950/40 p-4 rounded-xl border border-emerald-500/20 max-w-md" id="whiteboard-problem">
                  <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Active Problem on Live Slate</span>
                  <p className="text-lg font-mono font-bold mt-2 text-white">Find the area of triangle whose base is 10cm and height is 8cm.</p>
                  <p className="text-xs text-gray-400 mt-2 font-mono">Area = 1/2 × Base × Height</p>
                  <div className="flex justify-center gap-3 mt-4" id="answer-choices">
                    <button 
                      onClick={() => alert("Correct! Great work!")} 
                      className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-xs font-bold rounded-lg transition-colors"
                    >
                      40 cm²
                    </button>
                    <button 
                      onClick={() => alert("Try again! Remember it's base times height divided by 2.")} 
                      className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-bold rounded-lg transition-colors"
                    >
                      80 cm²
                    </button>
                  </div>
                </div>
              </div>

              {/* Screen/video controls footer */}
              <div className="flex items-center justify-between border-t border-slate-800 pt-4 z-10" id="classroom-video-controlbar">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-xs font-bold text-white">
                    T
                  </div>
                  <div>
                    <p className="text-xs font-bold leading-none">Tutor: Prof. Sharma</p>
                    <p className="text-[10px] text-gray-400">Class 1-10 Maths Lead</p>
                  </div>
                </div>
                <div className="flex gap-2" id="call-buttons">
                  <div className="bg-gray-800 text-[11px] px-3 py-1.5 rounded-lg text-emerald-400 font-bold">
                    🎙️ Microphone On
                  </div>
                  <div className="bg-gray-800 text-[11px] px-3 py-1.5 rounded-lg text-emerald-400 font-bold">
                    📹 Webcam On
                  </div>
                </div>
              </div>
            </div>

            {/* Chat list channel sidebar */}
            <div className="bg-gray-50 border border-gray-150 rounded-2xl flex flex-col justify-between h-96 overflow-hidden" id="classroom-chat-sidebar">
              <div className="p-3 border-b border-gray-150 bg-gray-100 flex justify-between items-center" id="chat-header">
                <span className="text-xs font-bold text-gray-700">Tutor Session Chat</span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-extrabold px-1.5 py-0.5 rounded-md">Tutor online</span>
              </div>

              {/* Chat Scroll container */}
              <div className="flex-1 p-3 space-y-3 overflow-y-auto text-xs" id="chat-scroll-items">
                {chatMessages.map((cm, cmIdx) => {
                  const isMe = cm.sender === 'You';
                  return (
                    <div key={cmIdx} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`} id={`chat-bubble-${cmIdx}`}>
                      <div className={`p-2.5 rounded-xl max-w-4/5 leading-relaxed ${
                        isMe 
                          ? 'bg-emerald-600 text-white rounded-br-none' 
                          : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none'
                      }`}>
                        <p className="font-medium">{cm.text}</p>
                      </div>
                      <span className="text-[9px] text-gray-400 mt-0.5 px-0.5">{cm.sender} • {cm.time}</span>
                    </div>
                  );
                })}
              </div>

              {/* Input section */}
              <form onSubmit={handleSendChatMessage} className="p-2 border-t border-gray-150 bg-white flex gap-1.5" id="chat-composer">
                <input
                  id="chat-text-input"
                  type="text"
                  placeholder="Ask a doubt..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:border-emerald-500"
                />
                <button
                  id="send-chat-submit-btn"
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold"
                >
                  Send
                </button>
              </form>
            </div>
          </div>
        </div>
      ) : (
        // Standard listings pane
        <div className="space-y-6" id="dashboard-normal-tab">
          <div>
            <h4 className="text-lg font-bold text-gray-950">Booked Demo Sessions & Queries</h4>
            <p className="text-xs text-gray-400 mt-1">Manage booked classes, check counselor query status, and launch live classes cleanly.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="dashboard-core-grids">
            
            {/* Bookings Side */}
            <div className="lg:col-span-7 space-y-4" id="dashboard-bookings-col">
              <div className="flex justify-between items-center" id="session-counter-strip">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Your Trial Sessions ({bookings.length})</span>
                {bookings.length > 0 && (
                  <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-md">
                    Active Account
                  </span>
                )}
              </div>

              {bookings.length > 0 ? (
                <div className="space-y-3.5 max-h-[420px] overflow-y-auto pr-1" id="bookings-scroller">
                  {bookings.map((booking) => (
                    <div
                      key={booking.id}
                      className={`p-5 rounded-2xl border transition-all ${
                        booking.status === 'Cancelled'
                          ? 'bg-gray-50/50 border-gray-100 opacity-60'
                          : 'bg-white border-gray-200 shadow-xs hover:border-emerald-250'
                      }`}
                      id={`booking-card-${booking.id}`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3" id={`booking-top-${booking.id}`}>
                        <div id={`booking-subject-col-${booking.id}`}>
                          <div className="flex flex-wrap gap-1 items-center" id={`booking-header-tags-${booking.id}`}>
                            <span className="text-[10px] bg-emerald-50 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                              ⭐ Demo Class
                            </span>
                            <span className="text-[10px] bg-gray-100 text-gray-700 px-2 py-0.5 rounded-md font-semibold">
                              {booking.grade} ({booking.board})
                            </span>
                            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                              booking.status === 'Confirmed' 
                                ? 'bg-emerald-100 text-emerald-800' 
                                : 'bg-red-100 text-red-800'
                            }`}>
                              {booking.status}
                            </span>
                          </div>
                          
                          <p className="text-sm font-black text-gray-900 mt-2" id={`booking-label-${booking.id}`}>
                            {booking.subjects.join(', ')} Class
                          </p>
                          <p className="text-xs text-gray-500 mt-0.5 font-medium">Student: {booking.studentName} | Parent: {booking.parentName}</p>
                        </div>

                        {booking.status === 'Confirmed' && (
                          <button
                            onClick={() => handleLaunchClassroom(booking)}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[11px] px-3.5 py-2.5 rounded-xl shadow-md flex items-center justify-center gap-1.5 self-start sm:self-center shrink-0 transition-transform hover:scale-103"
                          >
                            <Play size={10} fill="currentColor" />
                            <span>Launch Live Room</span>
                          </button>
                        )}
                      </div>

                      <div className="flex items-center justify-between border-t border-gray-100 mt-4 pt-3 text-[11px] text-gray-400 font-medium" id={`booking-bottom-${booking.id}`}>
                        <div className="flex items-center gap-4 text-gray-600 font-semibold" id={`booking-datetime-${booking.id}`}>
                          <span className="flex items-center gap-1">
                            <Calendar size={12} className="text-emerald-600" />
                            {booking.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock size={12} className="text-emerald-600" />
                            {booking.timeSlot}
                          </span>
                        </div>

                        {booking.status === 'Confirmed' && (
                          <button
                            onClick={() => handleCancelBooking(booking.id)}
                            className="p-1.5 hover:bg-red-50 text-red-600 rounded-lg hover:text-red-700 transition-colors flex items-center gap-0.5 group"
                            title="Cancel Class"
                          >
                            <Trash2 size={13} />
                            <span className="text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">Cancel</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-gray-50 border-2 border-dashed border-gray-150 p-12 text-center rounded-2xl" id="empty-bookings-block">
                  <Calendar className="mx-auto text-gray-400 mb-2" size={32} />
                  <p className="text-sm font-bold text-gray-700">No scheduled trial classes yet</p>
                  <p className="text-xs text-gray-400 mt-1">Book a free trial class on our scheduler card above to get commenced!</p>
                  <button
                    onClick={onNavigateToBooking}
                    className="mt-4 px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl hover:bg-emerald-700 transition"
                  >
                    Select Slot Now
                  </button>
                </div>
              )}
            </div>

            {/* Queries side */}
            <div className="lg:col-span-5 space-y-4 border-t lg:border-t-0 lg:border-l border-gray-100 pt-6 lg:pt-0 lg:pl-6" id="dashboard-queries-col">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Submitted Inquiries ({messages.length})</span>

              {messages.length > 0 ? (
                <div className="space-y-3.5 max-h-[420px] overflow-y-auto pr-1" id="messages-scroller">
                  {messages.map((msg) => (
                    <div key={msg.id} className="p-4 bg-gray-50 border border-gray-150 rounded-xl space-y-2.5 text-xs" id={`query-card-${msg.id}`}>
                      <div className="flex items-center justify-between" id={`query-header-${msg.id}`}>
                        <span className="font-extrabold text-gray-800">{msg.subject}</span>
                        <span className="text-[9px] text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded-md font-bold">Counselor Assigned</span>
                      </div>
                      <p className="text-gray-600 leading-relaxed italic">"{msg.message}"</p>
                      <div className="flex items-center justify-between border-t border-gray-200/50 pt-2 text-[10px] text-gray-400 font-medium" id={`query-footer-${msg.id}`}>
                        <span>From: {msg.name}</span>
                        <span>Status: Pending Callback</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-gray-50/50 border border-gray-150 p-8 text-center rounded-2xl py-12" id="empty-queries-block">
                  <HelpCircle className="mx-auto text-gray-400 mb-2" size={26} />
                  <p className="text-xs font-bold text-gray-700">No query logs submitted yet</p>
                  <p className="text-[11px] text-gray-400 mt-1">If you have specific syllabus doubts, submit a note under our Contact Section.</p>
                </div>
              )}
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
