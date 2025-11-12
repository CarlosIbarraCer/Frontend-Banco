import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { lightTheme } from '../theme/palette';

export type TabKey = 'home' | 'transfers' | 'activity' | 'settings' | 'consents';

const tabs: {
  key: TabKey;
  label: string;
  icon: keyof typeof Feather.glyphMap;
  accessibilityLabel: string;
}[] = [
  { key: 'home', label: 'Inicio', icon: 'home', accessibilityLabel: 'Inicio' },
  { key: 'transfers', label: 'Transferencias', icon: 'repeat', accessibilityLabel: 'Transferencias' },
  { key: 'activity', label: 'Actividad', icon: 'bar-chart-2', accessibilityLabel: 'Actividad' },
  { key: 'settings', label: 'Ajustes', icon: 'user', accessibilityLabel: 'Ajustes' },
  { key: 'consents', label: 'Banca abierta', icon: 'shield', accessibilityLabel: 'Banca abierta' },
];

type BottomTabsProps = {
  activeTab: TabKey;
  onChange: (tab: TabKey) => void;
};

export const BottomTabs = ({ activeTab, onChange }: BottomTabsProps) => {
  return (
    <View
      className="flex-row items-center justify-between rounded-[32px] bg-white px-4 py-4 shadow-sm"
      style={{ borderColor: lightTheme.borderSoft, borderWidth: 1 }}>
      {tabs.map((tab) => {
        const isActive = tab.key === activeTab;
        return (
          <TouchableOpacity
            key={tab.key}
            onPress={() => onChange(tab.key)}
            className="flex-1 items-center gap-2"
            activeOpacity={0.85}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            accessibilityLabel={tab.accessibilityLabel}>
            <View
              className="h-12 w-12 items-center justify-center rounded-2xl"
              style={{ backgroundColor: isActive ? lightTheme.accent : '#f1f5f9' }}>
              <Feather
                name={tab.icon}
                size={20}
                color={isActive ? lightTheme.textPrimary : lightTheme.textSecondary}
              />
            </View>
            <Text
              className="text-[11px] font-semibold"
              style={{ color: isActive ? lightTheme.textPrimary : lightTheme.textSecondary }}>
              {tab.label}
            </Text>
            <View
              className="h-1 w-8 rounded-full"
              style={{ backgroundColor: isActive ? lightTheme.accent : 'transparent' }}
            />
          </TouchableOpacity>
        );
      })}
    </View>
  );
};
