export interface Course {
  id: string;
  title: string;
  category: 'academic' | 'skill';
  grades?: string;
  description: string;
  subjects?: string[];
  features: string[];
  iconName: string;
}

export interface DemoBooking {
  id: string;
  studentName: string;
  parentName: string;
  grade: string;
  subjects: string[];
  board: 'CBSE' | 'ICSE' | 'State Board';
  phone: string;
  email: string;
  date: string;
  timeSlot: string;
  status: 'Pending' | 'Confirmed' | 'Rescheduled' | 'Cancelled';
  createdAt: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  classesCount: number;
  price: number;
  frequency: string;
  features: string[];
  isPopular?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  grade: string;
  feedback: string;
  rating: number;
  avatarColor: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
}
