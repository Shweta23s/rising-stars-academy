import { Course, PricingPlan, Testimonial } from './types';

export const COURSES: Course[] = [
  {
    id: 'acad-maths',
    title: 'Mathematics Foundations',
    category: 'academic',
    grades: 'Grades 1–10',
    description: 'Master analytical and problem-solving skills with customized learning paths tailored to school boards.',
    subjects: ['Algebra', 'Geometry', 'Arithmetic', 'Trigonometry', 'Mensuration'],
    features: ['Board specific prep (CBSE, ICSE, State)', 'Step-by-step visual proofs', 'Weekly practice worksheets'],
    iconName: 'Calculator'
  },
  {
    id: 'acad-science',
    title: 'Science & Inquiry',
    category: 'academic',
    grades: 'Grades 1–10',
    description: 'Immersive exploration of Physics, Chemistry, and Biology to foster logical understanding and experimental curiosity.',
    subjects: ['Physics', 'Chemistry', 'Biology', 'Environmental Science'],
    features: ['Interactive simulations', 'Conceptual doubt-solving sessions', 'Mind maps for fast revision'],
    iconName: 'Atom'
  },
  {
    id: 'acad-english',
    title: 'English Language & Lit',
    category: 'academic',
    grades: 'Grades 1–10',
    description: 'Build grammar fluency, reading comprehension, and creative literature analysis conforming to leading academic boards.',
    subjects: ['Grammar', 'Reading Comprehension', 'Creative Writing', 'Literature Prose & Poetry'],
    features: ['Interactive vocabulary builds', 'Grammarian practice sets', 'Expressive writeups coaching'],
    iconName: 'BookOpen'
  },
  {
    id: 'acad-social',
    title: 'Social Studies & History',
    category: 'academic',
    grades: 'Grades 1–10',
    description: 'A lively journey across History, Civics, Geography and Economics with timelines, map works and interactive trivia.',
    subjects: ['History', 'Civics & Political Science', 'Geography', 'Basic Economics'],
    features: ['Timeline mapping exercises', 'Interactive geography quizzes', 'Current events alignments'],
    iconName: 'Globe'
  },
  {
    id: 'acad-hindi',
    title: 'Hindi Language & Vyakaran',
    category: 'academic',
    grades: 'Grades 1–10',
    description: 'Hone primary and secondary grammar structures, vocabulary, literature, and essay composition skills.',
    subjects: ['Vyakaran (Grammar)', 'Literature Study', 'Essay & Letter Drafting', 'Pronunciation Guide'],
    features: ['Interactive poetry reading', 'Vyakaran simplified sheets', 'Spelling drills'],
    iconName: 'Languages'
  },
  {
    id: 'skill-spoken-english',
    title: 'Spoken English & Fluency',
    category: 'skill',
    description: 'Improve spoken English with a neutral, clear accent, rich vocabulary, and appropriate grammar, building confidence in real-world talks.',
    features: ['Active conversation triggers', 'Common errors refinement', 'Pronunciation coaching'],
    iconName: 'MessageSquareText'
  },
  {
    id: 'skill-public-speaking',
    title: 'Public Speaking Masterclass',
    category: 'skill',
    description: 'Empower students to present fearlessly, structure their speeches powerfully, control body language, and capture attention.',
    features: ['Virtual stage practice', 'Speech drafting framework', 'Debates & Extempore simulations'],
    iconName: 'Mic'
  },
  {
    id: 'skill-coding',
    title: 'Basic Coding & Logic',
    category: 'skill',
    description: 'Introduce fundamental programming logic, computational thinking, loops, variables, and creative game creation from the start.',
    features: ['Visual block coding models', 'Logical puzzle solving', 'Personal game builder tools'],
    iconName: 'Code'
  },
  {
    id: 'skill-personality',
    title: 'Personality Development',
    category: 'skill',
    description: 'Cultivate confidence, positive habits, organizational skills, dining etiquette, time scheduling, and leadership capacities.',
    features: ['Goal setting sheets', 'Etiquette & grooming labs', 'Emotional intelligence guides'],
    iconName: 'Sparkles'
  }
];

export const EXAM_PREPS = [
  {
    title: 'Unit Tests & Class Prep',
    description: 'Continuous evaluation alignments to make sure children ace weekly and bi-weekly exams.'
  },
  {
    title: 'Half-Yearly Exams Revision',
    description: 'Comprehensive mid-term crash courses with paper solving and key conceptual checkpoints.'
  },
  {
    title: 'Annual Final Exams Prep',
    description: 'Exhaustive syllabus revisions, previous years papers mock drills, and time-management guidelines.'
  },
  {
    title: 'Board Foundation Classes',
    description: 'Curriculum designed to ease students into the competitive patterns of CBSE and ICSE board standards early on.'
  }
];

export const WHY_CHOOSE_US = [
  {
    title: 'Personalized Learning Plans',
    description: 'We map each childs strengths and learning curve. Pace is customized dynamically for confidence and performance.',
    iconName: 'Compass'
  },
  {
    title: 'Experienced Tutors',
    description: 'Educators who love teaching and are specialists in early childhood & secondary tutoring structures.',
    iconName: 'GraduationCap'
  },
  {
    title: 'Flexible Scheduling',
    description: 'Reschedule sessions or align classes easily around school schedules, sports, and family times.',
    iconName: 'CalendarDays'
  },
  {
    title: 'Live Interactive Classes',
    description: 'Two-way audio and interactive visual boards where questions are solved live. Far more effective than pre-recorded videos.',
    iconName: 'Tv2'
  },
  {
    title: 'Homework & Assignment Support',
    description: 'Daily query support so parents do not have to stress over homework matching, school worksheets, or lab files.',
    iconName: 'FileCheck'
  },
  {
    title: 'Monthly Progress Reports',
    description: 'Transparent visual evaluations and detailed tutor feedback sent directly to parents on the student portal.',
    iconName: 'TrendingUp'
  },
  {
    title: 'Affordable Fees',
    description: 'Top-tier academic coaching and personal mentors priced sensibly, making premium coaching accessible to every child across India.',
    iconName: 'IndianRupee'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'basic',
    name: 'Basic Plan',
    classesCount: 8,
    price: 2000,
    frequency: 'month',
    features: [
      '8 Live Personalized Classes / Month',
      'Dual Subject Selection',
      'Experienced Tutor Assignment',
      'Standard Homework Support',
      'Bi-weekly Academic Review',
      'Digital Worksheet Library access'
    ]
  },
  {
    id: 'standard',
    name: 'Standard Plan',
    classesCount: 12,
    price: 3000,
    frequency: 'month',
    features: [
      '12 Live Personalized Classes / Month',
      'Multi-Subject Selection (Up to 3)',
      'Experienced Tutor Assignment & Chat',
      'Advanced Homework & Test Support',
      'Monthly Progress Report for Parents',
      'Exam Prep & Revision Classes',
      'Digital Worksheets & Sample Papers'
    ],
    isPopular: true
  },
  {
    id: 'premium',
    name: 'Premium Plan',
    classesCount: 20,
    price: 5000,
    frequency: 'month',
    features: [
      '20 Live Personalized Classes / Month',
      'All Subjects Access (including Hindi & Skills)',
      'Senior Tutor Assignment',
      'Priority Homework & Assignment Support',
      'Customized Personalized Learning Path',
      'Weekly Progress Calls & Reports',
      'Board Foundation Classes integrated',
      'Free Access to Skill Dev workshops'
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Ananya',
    grade: 'Class 7 Student',
    feedback: 'After joining Rising Stars, my Maths marks improved from 70% to 92%. The visual patterns made understanding fractions and decimals so easy!',
    rating: 5,
    avatarColor: 'bg-emerald-500 text-white'
  },
  {
    id: 't-2',
    name: 'Rohan',
    grade: 'Class 5 Student',
    feedback: 'The classes are extremely interactive and easy to understand. My teacher uses fun online games to explain science, and I never feel bored.',
    rating: 5,
    avatarColor: 'bg-indigo-500 text-white'
  },
  {
    id: 't-3',
    name: 'Pooja Iyer',
    grade: 'Parent of Class 9 ICSE Student',
    feedback: 'Finding an experienced teacher for Class 9 Physics & Chemistry was hard. Rising Stars Academy has been an absolute blessing. Teachers are highly professional and follow up on school progress rigorously.',
    rating: 5,
    avatarColor: 'bg-amber-500 text-white'
  },
  {
    id: 't-4',
    name: 'Siddharth Sen',
    grade: 'Parent of Class 3 Student',
    feedback: 'The Spoken English & Public speaking module has completely transformed my son’s confidence. He used to hesitate while speaking, and now he is participating in school debate activities gracefully.',
    rating: 5,
    avatarColor: 'bg-rose-500 text-white'
  }
];

export const BUSINESS_INFO = {
  name: 'Rising Stars Academy',
  tagline: 'Nurturing Young Minds for a Brighter Future',
  phone: '+91 87557 90567',
  email: '',
  website: 'https://rising-stars-academy-63544901385.asia-southeast1.run.app/',
  location: 'Online Classes Across India',
  fullHeroCTA: 'Book a FREE Demo Class Today!',
  subHeroCTA: 'Join over 500+ students who have improved their academic performance with Rising Stars Academy.',
  bottomLine: 'Learn Better. Grow Faster. Succeed Together.'
};
