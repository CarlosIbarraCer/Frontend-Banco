import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BankingProvider } from '../contexts/BankingContext';
import { ActivityScreen } from '../screens/ActivityScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { OpenBankingScreen } from '../screens/OpenBankingScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { TransfersScreen } from '../screens/TransfersScreen';
import { lightTheme } from '../theme/palette';

import { BottomTabs, TabKey } from './BottomTabs';

const BankingLayout = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const insets = useSafeAreaInsets();
  const topOffset = Math.max(insets.top, 24);

  const ScreenComponent = useMemo(() => {
    switch (activeTab) {
      case 'home':
        return <HomeScreen onNavigate={setActiveTab} />;
      case 'transfers':
        return <TransfersScreen />;
      case 'activity':
        return <ActivityScreen />;
      case 'settings':
        return <SettingsScreen />;
      case 'consents':
        return <OpenBankingScreen />;
      default:
        return <HomeScreen onNavigate={setActiveTab} />;
    }
  }, [activeTab]);

  return (
    <View className="flex-1" style={{ paddingTop: topOffset, backgroundColor: lightTheme.background }}>
      {ScreenComponent}
      <View className="px-5 pb-5 pt-4">
        <BottomTabs activeTab={activeTab} onChange={setActiveTab} />
      </View>
    </View>
  );
};

export const BankingApp = () => {
  return (
    <BankingProvider>
      <BankingLayout />
    </BankingProvider>
  );
};
