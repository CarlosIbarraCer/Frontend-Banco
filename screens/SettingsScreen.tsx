import React from 'react';
import { ScrollView, Switch, Text, TouchableOpacity, View } from 'react-native';

import { useBanking } from '../contexts/BankingContext';
import { useLanguage } from '../contexts/LanguageContext';
import { formatDateTime } from '../utils/formatters';
import { lightTheme } from '../theme/palette';

export const SettingsScreen = () => {
  const { settings, toggleSetting, openFinanceStatus } = useBanking();
  const { translate, language, setLanguage, options } = useLanguage();

  return (
    <View className="flex-1" style={{ backgroundColor: lightTheme.background }}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 96, paddingTop: 12, paddingHorizontal: 20 }}
        showsVerticalScrollIndicator={false}>
        <View style={{ gap: 32 }}>
          <View style={{ gap: 8 }}>
            <Text className="text-xs uppercase tracking-[0.4em]" style={{ color: lightTheme.textSecondary }}>
              {translate('Configuración')}
            </Text>
            <Text className="mt-1 text-3xl font-semibold" style={{ color: lightTheme.textPrimary }}>
              {translate('Centro de control')}
            </Text>
            <Text className="mt-2 text-sm" style={{ color: lightTheme.textSecondary }}>
              {translate(
                'Administra las políticas de seguridad, alertas y la conexión con tu agregador de finanzas abiertas.'
              )}
            </Text>
          </View>

          <View
            className="rounded-[36px] bg-white p-6 shadow-sm"
            style={{ borderColor: lightTheme.borderSoft, borderWidth: 1, gap: 20 }}>
            {(
              [
                {
                  key: 'realtimeAlerts',
                  title: 'Alertas en tiempo real',
                  description: 'Recibe notificaciones cuando detectemos nuevos cargos o abonos.',
                },
                {
                  key: 'biometricRequired',
                  title: 'Requerir biometría',
                  description: 'Solicita Face ID o Huella para aprobar cada movimiento sensible.',
                },
                {
                  key: 'autoSync',
                  title: 'Sincronización automática',
                  description: 'Mantén tus cuentas abiertas actualizadas sin intervención manual.',
                },
              ] as const
            ).map((setting, index) => (
              <React.Fragment key={setting.key}>
                {index > 0 && <View className="h-[1px]" style={{ backgroundColor: lightTheme.borderSoft }} />}
                <View className="flex-row items-center justify-between">
                  <View className="flex-1 pr-4">
                    <Text className="text-base font-semibold" style={{ color: lightTheme.textPrimary }}>
                      {translate(setting.title)}
                    </Text>
                    <Text className="text-xs" style={{ color: lightTheme.textSecondary }}>
                      {translate(setting.description)}
                    </Text>
                  </View>
                  <Switch
                    value={settings[setting.key]}
                    onValueChange={() => toggleSetting(setting.key)}
                    trackColor={{ false: '#cbd5f5', true: '#34d399' }}
                    thumbColor="#ffffff"
                  />
                </View>
              </React.Fragment>
            ))}
          </View>

          <View
            className="rounded-[32px] border bg-white p-5 shadow-sm mb-4"
            style={{ borderColor: lightTheme.borderSoft }}>
            <Text
              className="text-xs uppercase tracking-[0.4em]"
              style={{ color: lightTheme.accentContrast }}>
              {translate('Integración abierta')}
            </Text>
            <View className="mt-2 flex-row items-center justify-between">
              <View>
                <Text className="text-xl font-semibold" style={{ color: lightTheme.textPrimary }}>
                  {openFinanceStatus.connectedApp}
                </Text>
                <Text className="text-xs" style={{ color: lightTheme.textSecondary }}>
                  {translate('Última sync {{date}}', {
                    date: formatDateTime(openFinanceStatus.lastSynced),
                  })}
                </Text>
              </View>
              <View className="items-end">
                <Text className="text-sm font-semibold" style={{ color: lightTheme.accentContrast }}>
                  {openFinanceStatus.status === 'synchronized'
                    ? translate('Sincronizado')
                    : openFinanceStatus.status === 'syncing'
                      ? translate('Sincronizando')
                      : translate('Atención')}
                </Text>
                <Text className="text-xs" style={{ color: lightTheme.textSecondary }}>
                  {translate('{{count}} instituciones', {
                    count: openFinanceStatus.institutions,
                  })}
                </Text>
              </View>
            </View>
            <TouchableOpacity
              className="mt-5 rounded-2xl border px-4 py-3"
              style={{ borderColor: lightTheme.accent, backgroundColor: lightTheme.accentSoft }}>
              <Text className="text-center text-sm font-semibold" style={{ color: lightTheme.accentContrast }}>
                {translate('Ver permisos y alcances')}
              </Text>
            </TouchableOpacity>
          <TouchableOpacity
            className="mt-3 rounded-2xl border bg-white px-4 py-3 shadow-sm"
            style={{ borderColor: lightTheme.borderSoft }}>
            <Text className="text-center text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
              {translate('Refrescar sincronización')}
            </Text>
          </TouchableOpacity>
        </View>

        <View
          className="rounded-[32px] border bg-white p-5 shadow-sm mb-4"
          style={{ borderColor: lightTheme.borderSoft }}>
          <Text
            className="text-xs uppercase tracking-[0.4em]"
            style={{ color: lightTheme.accentContrast }}>
            {translate('Idioma de la app')}
          </Text>
          <Text className="mt-2 text-sm" style={{ color: lightTheme.textSecondary }}>
            {translate('Selecciona uno de los idiomas disponibles')}
          </Text>
          <View className="mt-4" style={{ gap: 12 }}>
            {options.map((option) => {
              const isActive = option.value === language;
              return (
                <TouchableOpacity
                  key={option.value}
                  onPress={() => setLanguage(option.value)}
                  className="flex-row items-center justify-between rounded-2xl border px-4 py-3"
                  style={{
                    borderColor: isActive ? lightTheme.accent : lightTheme.borderSoft,
                    backgroundColor: isActive ? lightTheme.accentSoft : '#fff',
                  }}>
                  <View>
                    <Text className="text-base font-semibold" style={{ color: lightTheme.textPrimary }}>
                      {option.label}
                    </Text>
                    <Text className="text-xs" style={{ color: lightTheme.textSecondary }}>
                      {translate(option.helper)}
                    </Text>
                  </View>
                  <View
                    className="h-5 w-5 rounded-full border"
                    style={{
                      borderColor: isActive ? lightTheme.accentContrast : lightTheme.borderSoft,
                      backgroundColor: isActive ? lightTheme.accentContrast : 'transparent',
                    }}
                  />
                </TouchableOpacity>
              );
            })}
          </View>
          <Text className="mt-3 text-xs" style={{ color: lightTheme.textSecondary }}>
            {translate('Vista previa instantánea')}
          </Text>
        </View>
        </View>
      </ScrollView>
    </View>
  );
};
