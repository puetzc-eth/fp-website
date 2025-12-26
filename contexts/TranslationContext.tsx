'use client';

import { createContext, useContext, ReactNode } from 'react';

type TranslationContextType = {
  locale: string;
  t: (key: string) => string;
};

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

const translations = {
  de: {
    'nav.home': 'Startseite',
    'nav.projects': 'Projekte',
    'nav.cv': 'Lebenslauf',
    'home.title': 'Florian Pütz',
    'home.subtitle': 'Architekturstudent',
    'home.university': 'RWTH Aachen',
    'home.intro': 'Willkommen auf meiner Portfolio-Website. Ich studiere Architektur an der RWTH Aachen und präsentiere hier meine Projekte und meinen beruflichen Werdegang.',
    'projects.title': 'Projekte',
    'projects.description': 'Eine Auswahl meiner architektonischen Arbeiten und Studien.',
    'projects.comingSoon': 'Projekte werden in Kürze hinzugefügt.',
    'cv.title': 'Lebenslauf',
    'cv.education': 'Ausbildung',
    'cv.experience': 'Erfahrung',
    'cv.skills': 'Fähigkeiten',
    'cv.student': 'Architekturstudent an der RWTH Aachen',
    'footer.rights': 'Alle Rechte vorbehalten',
  },
  en: {
    'nav.home': 'Home',
    'nav.projects': 'Projects',
    'nav.cv': 'CV',
    'home.title': 'Florian Pütz',
    'home.subtitle': 'Architecture Student',
    'home.university': 'RWTH Aachen University',
    'home.intro': 'Welcome to my portfolio website. I study architecture at RWTH Aachen University and showcase my projects and professional journey here.',
    'projects.title': 'Projects',
    'projects.description': 'A selection of my architectural works and studies.',
    'projects.comingSoon': 'Projects will be added soon.',
    'cv.title': 'Curriculum Vitae',
    'cv.education': 'Education',
    'cv.experience': 'Experience',
    'cv.skills': 'Skills',
    'cv.student': 'Architecture Student at RWTH Aachen University',
    'footer.rights': 'All rights reserved',
  },
};

export function TranslationProvider({ locale, children }: { locale: string; children: ReactNode }) {
  const t = (key: string): string => {
    const lang = locale as 'de' | 'en';
    return translations[lang]?.[key as keyof typeof translations.de] || key;
  };

  return (
    <TranslationContext.Provider value={{ locale, t }}>
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslations() {
  const context = useContext(TranslationContext);
  if (context === undefined) {
    throw new Error('useTranslations must be used within a TranslationProvider');
  }
  return context;
}
