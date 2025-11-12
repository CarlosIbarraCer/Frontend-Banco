import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import './global.css';
import { BankingApp } from './components/BankingApp';
import { GreenBankSplash } from './components/GreenBankSplash';
import { LanguageProvider } from './contexts/LanguageContext';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 3100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaProvider>
      <LanguageProvider>
        <StatusBar style="dark" />
        {showSplash ? <GreenBankSplash /> : <BankingApp />}
      </LanguageProvider>
    </SafeAreaProvider>
  );
}
