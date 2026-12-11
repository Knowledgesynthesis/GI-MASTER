import { BookOpen, Calculator, GraduationCap, Layers, Library, Settings, Stethoscope, BookA, House } from 'lucide-react';

export const NAV = [
  { to: '/modules', label: 'Learn', icon: BookOpen },
  { to: '/tools', label: 'Tools', icon: Calculator },
  { to: '/cases', label: 'Cases', icon: Stethoscope },
  { to: '/assessment', label: 'Quiz', icon: GraduationCap },
  { to: '/flashcards', label: 'Flashcards', icon: Layers },
] as const;

export const SECONDARY_NAV = [
  { to: '/glossary', label: 'Glossary', icon: BookA },
  { to: '/references', label: 'References', icon: Library },
  { to: '/settings', label: 'Settings', icon: Settings },
] as const;

export const MOBILE_NAV = [
  { to: '/', label: 'Home', icon: House },
  { to: '/modules', label: 'Learn', icon: BookOpen },
  { to: '/tools', label: 'Tools', icon: Calculator },
  { to: '/cases', label: 'Cases', icon: Stethoscope },
  { to: '/assessment', label: 'Quiz', icon: GraduationCap },
] as const;
