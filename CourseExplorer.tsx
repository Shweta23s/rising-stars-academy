import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ChevronRight, GraduationCap, CheckCircle } from 'lucide-react';
import { Course } from '../types';
import { COURSES } from '../data';
import LucideIcon from './LucideIcon';

interface CourseExplorerProps {
  onSelectCourseForDemo: (courseTitle: string) => void;
}

export default function CourseExplorer({ onSelectCourseForDemo }: CourseExplorerProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'academic' | 'skill'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCourses = COURSES.filter((course) => {
    // Tab filter
    const matchesTab = activeTab === 'all' || course.category === activeTab;
    // Search query filter
    const matchesSearch = 
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (course.subjects && course.subjects.some(sub => sub.toLowerCase().includes(searchQuery.toLowerCase())));

    return matchesTab && matchesSearch;
  });

  return (
    <div className="space-y-8" id="course-explorer-block">
      {/* Search and Filters Strip */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between" id="filter-controls-strip">
        <div className="flex bg-gray-100 p-1 rounded-xl w-full md:w-auto" id="category-filter-tabs">
          <button
            id="tab-all"
            onClick={() => setActiveTab('all')}
            className={`flex-1 md:flex-none px-5 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'all' 
                ? 'bg-white text-gray-900 shadow-sm' 
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            All Courses
          </button>
          <button
            id="tab-academic"
            onClick={() => setActiveTab('academic')}
            className={`flex-1 md:flex-none px-5 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'academic' 
                ? 'bg-white text-emerald-800 shadow-sm' 
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            📚 Academic Tutoring
          </button>
          <button
            id="tab-skill"
            onClick={() => setActiveTab('skill')}
            className={`flex-1 md:flex-none px-5 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'skill' 
                ? 'bg-white text-emerald-800 shadow-sm' 
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            💻 Skill Development
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-80" id="search-bar-container">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={17} />
          <input
            id="course-search-input"
            type="text"
            placeholder="Search subjects or logic skills..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm transition-all"
          />
        </div>
      </div>

      {/* Grid of Courses */}
      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="courses-bento-grid">
          <AnimatePresence mode="popLayout">
            {filteredCourses.map((course, idx) => (
              <motion.div
                key={course.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25, delay: idx * 0.05 }}
                className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Visual Top Decorative Corner */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/5 rounded-bl-full group-hover:scale-125 transition-transform duration-500 pointer-events-none" />

                <div className="space-y-4" id={`course-info-${course.id}`}>
                  {/* Icon & Title Row */}
                  <div className="flex items-center gap-3.5" id={`course-header-${course.id}`}>
                    <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600 font-bold shrink-0" id={`course-icon-${course.id}`}>
                      <LucideIcon name={course.iconName} size={22} />
                    </div>
                    <div>
                      {course.grades && (
                        <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full uppercase tracking-wider">
                          {course.grades}
                        </span>
                      )}
                      <h4 className="text-base font-bold text-gray-900 group-hover:text-emerald-700 transition-colors">
                        {course.title}
                      </h4>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-gray-600 leading-relaxed min-h-12" id={`course-desc-${course.id}`}>
                    {course.description}
                  </p>

                  {/* Inner Subjects (if list is present) */}
                  {course.subjects && course.subjects.length > 0 && (
                    <div className="flex flex-wrap gap-1" id={`course-subs-badges-${course.id}`}>
                      {course.subjects.map((sub) => (
                        <span key={sub} className="text-[10px] bg-gray-50 text-gray-600 px-2 py-1 rounded-md font-semibold border border-gray-100/60">
                          {sub}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Core Features/Takeaways */}
                  <div className="space-y-1.5 pt-3 border-t border-gray-50" id={`course-features-list-${course.id}`}>
                    {course.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2" id={`course-feat-${course.id}-${fIdx}`}>
                        <CheckCircle className="text-emerald-500 mt-0.5 shrink-0" size={13} />
                        <span className="text-[11px] text-gray-600 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Action */}
                <div className="pt-6" id={`course-card-actions-${course.id}`}>
                  <button
                    onClick={() => onSelectCourseForDemo(course.title)}
                    className="w-full py-2.5 bg-emerald-50 text-emerald-800 text-xs font-bold rounded-xl hover:bg-emerald-600 hover:text-white transition-all duration-300 flex items-center justify-center gap-1.5"
                  >
                    <span>Selected for Free Demo</span>
                    <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="text-center py-16 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-100" id="empty-courses-state">
          <GraduationCap className="mx-auto text-gray-400 mb-2" size={40} />
          <h4 className="text-gray-800 font-bold mb-1">No matching courses found</h4>
          <p className="text-xs text-gray-400">Try searching for other terms like 'Maths', 'Coding', or 'English'.</p>
        </div>
      )}
    </div>
  );
}
