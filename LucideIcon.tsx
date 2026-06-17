import React from 'react';
import {
  Calculator,
  Atom,
  BookOpen,
  Globe,
  Languages,
  MessageSquareText,
  Mic,
  Code,
  Sparkles,
  Compass,
  GraduationCap,
  CalendarDays,
  Tv2,
  FileCheck,
  TrendingUp,
  MapPin,
  Phone,
  Mail,
  Smartphone,
  Check,
  Star,
  ChevronRight,
  ArrowRight,
  Clock,
  User,
  Activity,
  Award,
  AlertCircle
} from 'lucide-react';

const iconMap: Record<string, React.ComponentType<any>> = {
  Calculator,
  Atom,
  BookOpen,
  Globe,
  Languages,
  MessageSquareText,
  Mic,
  Code,
  Sparkles,
  Compass,
  GraduationCap,
  CalendarDays,
  Tv2,
  FileCheck,
  TrendingUp,
  IndianRupee: Award, // Use Award or map to another beautiful icon as placeholder for IndianRupee if IndianRupee doesn't exist
  MapPin,
  Phone,
  Mail,
  Smartphone,
  Check,
  Star,
  ChevronRight,
  ArrowRight,
  Clock,
  User,
  Activity,
  Award,
  AlertCircle
};

interface LucideIconProps {
  name: string;
  className?: string;
  size?: number;
}

export default function LucideIcon({ name, className = '', size = 20 }: LucideIconProps) {
  const IconComponent = iconMap[name] || GraduationCap;
  return <IconComponent className={className} size={size} />;
}
