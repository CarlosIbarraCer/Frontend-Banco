import React from 'react';
import { ScrollView, Switch, Text, TouchableOpacity, View } from 'react-native';

import { useBanking } from '../contexts/BankingContext';
import { formatDateTime } from '../utils/formatters';
import { lightTheme } from '../theme/palette';

export const SettingsScreen = () => {
  const { settings, toggleSetting, openFinanceStatus } = useBanking();

  return (
    <View className="flex-1" style={{ backgroundColor: lightTheme.background }}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 96, paddingTop: 12, paddingHorizontal: 20 }}
        showsVerticalScrollIndicator={false}>
        <View style={{ gap: 32 }}>
          <View style={{ gap: 8 }}>
            <Text className="text-xs uppercase tracking-[0.4em]" style={{ color: lightTheme.textSecondary }}>
              Configuración
            </Text>
            <Text className="mt-1 text-3xl font-semibold" style={{ color: lightTheme.textPrimary }}>
              Centro de control
            </Text>
            <Text className="mt-2 text-sm" style={{ color: lightTheme.textSecondary }}>
              Administra las políticas de seguridad, alertas y la conexión con tu agregador de finanzas
              abiertas.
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
                      {setting.title}
                    </Text>
                    <Text className="text-xs" style={{ color: lightTheme.textSecondary }}>
                      {setting.description}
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
              Integración abierta
            </Text>
            <View className="mt-2 flex-row items-center justify-between">
              <View>
                <Text className="text-xl font-semibold" style={{ color: lightTheme.textPrimary }}>
                  {openFinanceStatus.connectedApp}
                </Text>
                <Text className="text-xs" style={{ color: lightTheme.textSecondary }}>
                  Última sync {formatDateTime(openFinanceStatus.lastSynced)}
                </Text>
              </View>
              <View className="items-end">
                <Text className="text-sm font-semibold" style={{ color: lightTheme.accentContrast }}>
                  {openFinanceStatus.status === 'synchronized'
                    ? 'Sincronizado'
                    : openFinanceStatus.status === 'syncing'
                      ? 'Sincronizando'
                      : 'Atención'}
                </Text>
                <Text className="text-xs" style={{ color: lightTheme.textSecondary }}>
                  {openFinanceStatus.institutions} instituciones
                </Text>
              </View>
            </View>
            <TouchableOpacity
              className="mt-5 rounded-2xl border px-4 py-3"
              style={{ borderColor: lightTheme.accent, backgroundColor: lightTheme.accentSoft }}>
              <Text className="text-center text-sm font-semibold" style={{ color: lightTheme.accentContrast }}>
                Ver permisos y alcances
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="mt-3 rounded-2xl border bg-white px-4 py-3 shadow-sm"
              style={{ borderColor: lightTheme.borderSoft }}>
              <Text className="text-center text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
                Refrescar sincronización
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};
