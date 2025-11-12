import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import * as LocalAuthentication from 'expo-local-authentication';

import { lightTheme } from '../theme/palette';
import { useLanguage } from '../contexts/LanguageContext';

type AuthStatus = 'idle' | 'success' | 'error';

const badgeCopy: Record<AuthStatus, { label: string; color: string }> = {
  idle: { label: 'Listo para autenticar', color: '#059669' },
  success: { label: 'Sesión verificada', color: '#059669' },
  error: { label: 'Intervención requerida', color: '#dc2626' },
};

const getBiometricLabel = (types: LocalAuthentication.AuthenticationType[]) => {
  if (types.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION)) {
    return 'Face ID';
  }
  if (types.includes(LocalAuthentication.AuthenticationType.FINGERPRINT)) {
    return 'Huella';
  }
  if (types.includes(LocalAuthentication.AuthenticationType.IRIS)) {
    return 'Iris ID';
  }
  return 'Biométrico';
};

export const SecurityAccessCard = () => {
  const { translate } = useLanguage();
  const [biometricAvailable, setBiometricAvailable] = useState(false);
  const [status, setStatus] = useState<AuthStatus>('idle');
  const defaultMessage = 'Protegemos todas tus operaciones sensibles con autenticación biométrica.';
  const [messageKey, setMessageKey] = useState(defaultMessage);
  const [biometricLabel, setBiometricLabel] = useState('Biométrico');
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  useEffect(() => {
    const verifyBiometrics = async () => {
      try {
        const [hasHardware, enrolled, supportedTypes] = await Promise.all([
          LocalAuthentication.hasHardwareAsync(),
          LocalAuthentication.isEnrolledAsync(),
          LocalAuthentication.supportedAuthenticationTypesAsync(),
        ]);

        const available = hasHardware && enrolled && supportedTypes.length > 0;
        setBiometricAvailable(available);
        setBiometricLabel(getBiometricLabel(supportedTypes));

        if (!available) {
          setMessageKey('Activa tu lector biométrico en el dispositivo para accesos instantáneos.');
        } else {
          setMessageKey(defaultMessage);
        }
      } catch (error) {
        console.warn('LocalAuthentication availability check failed', error);
        setBiometricAvailable(false);
        setStatus('error');
        setMessageKey('No pudimos validar los sensores biométricos de tu dispositivo.');
      }
    };

    verifyBiometrics();
  }, []);

  const handleAuthenticate = useCallback(async () => {
    setIsAuthenticating(true);
    setMessageKey('Validando tu identidad…');
    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: translate('Confirma tu identidad'),
        fallbackLabel: translate('Ingresar código'),
        cancelLabel: translate('Cancelar'),
        disableDeviceFallback: false,
        requireConfirmation: true,
      });

      if (result.success) {
        setStatus('success');
        setMessageKey('Tus accesos están activos. Puedes continuar con las operaciones.');
      } else {
        setStatus('error');
        setMessageKey(result.warning ?? 'No se pudo completar la autenticación.');
      }
    } catch (error) {
      console.warn('LocalAuthentication authenticateAsync failed', error);
      setStatus('error');
      setMessageKey('Ha ocurrido un problema con la autenticación biométrica.');
    } finally {
      setIsAuthenticating(false);
    }
  }, [translate]);

  const badgeStyle = useMemo(() => {
    const copy = badgeCopy[status];
    return {
      color: copy.color,
      label: translate(copy.label),
    };
  }, [status, translate]);

  return (
    <View
      className="rounded-[32px] bg-white p-5 shadow-sm"
      style={{ borderColor: lightTheme.borderSoft, borderWidth: 1 }}>
      <View className="flex-row items-center justify-between">
        <View>
          <Text
            className="text-sm uppercase tracking-[0.3em]"
            style={{ color: lightTheme.textSecondary }}>
            {translate('Seguridad')}
          </Text>
          <Text className="text-xl font-semibold mt-1" style={{ color: lightTheme.textPrimary }}>
            {translate('Control biométrico')}
          </Text>
        </View>
        <View className="rounded-full bg-emerald-50 px-3 py-1">
          <Text className="text-xs font-semibold" style={{ color: badgeStyle.color }}>
            {badgeStyle.label}
          </Text>
        </View>
      </View>

      <View className="mt-5 items-center justify-center space-y-3 rounded-3xl border border-emerald-100 bg-emerald-50/80 p-5">
        <View className="h-16 w-16 items-center justify-center rounded-3xl border border-emerald-200 bg-white">
          <Text className="text-3xl text-emerald-500">◔_◔</Text>
        </View>
        <View className="items-center space-y-1 px-6">
          <Text className="text-base font-semibold" style={{ color: lightTheme.textPrimary }}>
            {biometricAvailable
              ? translate('Acceder con {{method}}', { method: translate(biometricLabel) })
              : translate('Biometría no disponible')}
          </Text>
          <Text className="text-center text-xs" style={{ color: lightTheme.textSecondary }}>
            {isAuthenticating
              ? translate('Esperando confirmación…')
              : translate('Confirma tu identidad antes de operar.')}
          </Text>
        </View>
        <TouchableOpacity
          disabled={!biometricAvailable || isAuthenticating}
          onPress={handleAuthenticate}
          className="w-full rounded-2xl border px-4 py-3"
          style={{
            borderColor: biometricAvailable ? '#bbf7d0' : lightTheme.borderSoft,
            backgroundColor: biometricAvailable ? '#f0fdf4' : '#f8fafc',
          }}>
          <Text
            className="text-center text-sm font-semibold"
            style={{ color: biometricAvailable ? lightTheme.success : lightTheme.textSecondary }}>
            {biometricAvailable
              ? translate('Verificar biometría')
              : translate('Revisar configuración del dispositivo')}
          </Text>
        </TouchableOpacity>
      </View>

      <Text className="mt-4 text-xs" style={{ color: lightTheme.textSecondary }}>
        {translate(messageKey)}
      </Text>
    </View>
  );
};
