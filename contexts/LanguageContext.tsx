import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

import { languageOptions, translations, type Language } from '../locales/translations';

type ReplacementValues = Record<string, string | number>;

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  translate: (text: string, replacements?: ReplacementValues) => string;
  options: typeof languageOptions;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const applyReplacements = (text: string, replacements?: ReplacementValues) => {
  if (!replacements) return text;
  return Object.keys(replacements).reduce((acc, key) => {
    const value = String(replacements[key]);
    return acc.replace(new RegExp(`{{\\s*${key}\\s*}}`, 'g'), value);
  }, text);
};

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguage] = useState<Language>('es');

  const translate = useCallback(
    (text: string, replacements?: ReplacementValues) => {
      const dictionary = translations[language] ?? translations.es;
      const fallbackDictionary = translations.es;
      const template = dictionary[text] ?? fallbackDictionary[text] ?? text;
      return applyReplacements(template, replacements);
    },
    [language]
  );

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      translate,
      options: languageOptions,
    }),
    [language, translate]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage debe usarse dentro de LanguageProvider');
  }
  return context;
};
