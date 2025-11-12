import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { useBanking } from '../contexts/BankingContext';
import { lightTheme } from '../theme/palette';
import { formatCurrency, formatDateTime } from '../utils/formatters';

const flowTabs = [
  { key: 'login', label: 'Acceso seguro' },
  { key: 'sca', label: 'Autenticación SCA' },
  { key: 'consent-request', label: 'Solicitud' },
  { key: 'consent-confirmed', label: 'Confirmación' },
  { key: 'consent-rejected', label: 'Rechazo' },
  { key: 'dashboard', label: 'Panel' },
  { key: 'detail', label: 'Detalle' },
  { key: 'revocation', label: 'Revocar' },
  { key: 'reconfirmation', label: 'Reconfirmar' },
] as const;

type FlowKey = (typeof flowTabs)[number]['key'];

const DASHBOARD_FILTERS = [
  { key: 'all', label: 'Todos' },
  { key: 'active', label: 'Activos / Por expirar' },
  { key: 'expired', label: 'Expirados' },
] as const;

type DashboardFilter = (typeof DASHBOARD_FILTERS)[number]['key'];

type ConsentStatus = 'active' | 'expiring' | 'expired';

type ConsentRecord = {
  id: string;
  tppName: string;
  shortName: string;
  status: ConsentStatus;
  authorizedOn: string;
  expiresOn: string;
  lastAccess: string;
  lastReconfirmation: string;
  accounts: string[];
  permissions: string[];
};

type AccessLog = {
  id: string;
  timestamp: string;
  scope: string;
  channel: string;
  description: string;
};

const TPP_PROFILE = {
  name: 'Synapse Finance MX',
  legalName: 'Synapse Finance México S.A.P.I. de C.V.',
  shortName: 'Synapse',
  website: 'https://synapse.mx',
  color: '#e0ecff',
  initials: 'SF',
};

const PERMISSIONS = [
  { id: 'accounts', label: 'Información de cuentas', detail: 'Saldos, CLABE y transacciones' },
  { id: 'personal', label: 'Información personal', detail: 'Nombre, dirección fiscal y RFC' },
  { id: 'transactions', label: 'Detalle de transacciones', detail: 'Conceptos, montos y contrapartes' },
  { id: 'beneficiaries', label: 'Beneficiarios guardados', detail: 'Alias y cuentas asociadas' },
  { id: 'products', label: 'Productos contratados', detail: 'Tarjetas, préstamos y seguros' },
] as const;

const INFORMATIVE_LINKS = [
  { label: `Más información sobre ${TPP_PROFILE.name}`, icon: 'external-link' },
  { label: '¿Cómo funciona la banca abierta?', icon: 'help-circle' },
  { label: 'Términos y condiciones', icon: 'book-open' },
] as const;

const CONSENT_RECORDS: ConsentRecord[] = [
  {
    id: 'CN-98213',
    tppName: 'Synapse Finance MX',
    shortName: 'Synapse',
    status: 'active',
    authorizedOn: '2024-09-02T09:00:00Z',
    expiresOn: '2024-12-02T23:59:00Z',
    lastAccess: '2024-11-30T10:22:00Z',
    lastReconfirmation: '2024-10-30T15:10:00Z',
    accounts: ['Green Debit 2041', 'Fondo Green Vision'],
    permissions: PERMISSIONS.map((permission) => permission.id),
  },
  {
    id: 'CN-77104',
    tppName: 'Conta360 MX',
    shortName: 'Conta360',
    status: 'expiring',
    authorizedOn: '2024-08-14T13:20:00Z',
    expiresOn: '2024-11-30T23:59:00Z',
    lastAccess: '2024-11-29T18:55:00Z',
    lastReconfirmation: '2024-10-14T09:42:00Z',
    accounts: ['Green Debit 2041'],
    permissions: ['accounts', 'transactions', 'products'],
  },
  {
    id: 'CN-55980',
    tppName: 'PayFlow MX',
    shortName: 'PayFlow',
    status: 'expired',
    authorizedOn: '2024-05-10T09:00:00Z',
    expiresOn: '2024-08-10T23:59:00Z',
    lastAccess: '2024-08-10T18:00:00Z',
    lastReconfirmation: '2024-07-10T09:10:00Z',
    accounts: ['Fondo Green Vision'],
    permissions: ['accounts', 'transactions'],
  },
];

const ACCESS_HISTORY: AccessLog[] = [
  {
    id: 'log-01',
    timestamp: '2024-11-30T10:22:00Z',
    scope: 'Saldos y movimientos',
    channel: 'API PSD2',
    description: 'Consulta automática para actualizar tu panel',
  },
  {
    id: 'log-02',
    timestamp: '2024-11-29T21:04:00Z',
    scope: 'Datos personales',
    channel: 'API usuario',
    description: 'Verificación de dirección fiscal solicitada por ti',
  },
  {
    id: 'log-03',
    timestamp: '2024-11-29T18:55:00Z',
    scope: 'Beneficiarios',
    channel: 'API PSD2',
    description: 'Sincronización de contactos frecuentes',
  },
  {
    id: 'log-04',
    timestamp: '2024-11-29T14:33:00Z',
    scope: 'Productos',
    channel: 'API PSD2',
    description: 'Consulta de tarjetas activas para mostrar en la app',
  },
  {
    id: 'log-05',
    timestamp: '2024-11-28T08:15:00Z',
    scope: 'Transacciones',
    channel: 'API usuario',
    description: 'Detalle de pagos del último mes',
  },
  {
    id: 'log-06',
    timestamp: '2024-11-27T20:10:00Z',
    scope: 'Saldos y movimientos',
    channel: 'API PSD2',
    description: 'Actualización programada por Synapse',
  },
];

const SCA_METHODS = [
  { key: 'sms', label: 'Código SMS', description: 'Enviado a tu número terminado en 42', icon: 'smartphone' },
  { key: 'app', label: 'App de autenticación', description: 'Aprueba desde tu app GreenBank', icon: 'shield' },
  { key: 'push', label: 'Push en app bancaria', description: 'Confirmación con biometría', icon: 'bell' },
] as const;

const statusPill = {
  active: { background: '#dcfce7', text: '#166534', label: 'Activo' },
  expiring: { background: '#fef3c7', text: '#92400e', label: 'Por expirar' },
  expired: { background: '#fee2e2', text: '#991b1b', label: 'Expirado' },
} as const;

const formatLongDate = (iso: string) => {
  const date = new Date(iso);
  return date.toLocaleDateString('es-MX', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
};

const formatTimer = (seconds: number) => {
  const minutes = Math.floor(seconds / 60)
    .toString()
    .padStart(2, '0');
  const remainder = (seconds % 60).toString().padStart(2, '0');
  return `${minutes}:${remainder}`;
};

type InputFieldProps = {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric';
  icon?: keyof typeof Feather.glyphMap;
};

const InputField = ({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
  keyboardType = 'default',
  icon,
}: InputFieldProps) => (
  <View>
    <Text className="text-xs uppercase tracking-[0.3em]" style={{ color: lightTheme.textSecondary }}>
      {label}
    </Text>
    <View
      className="mt-2 flex-row items-center rounded-[28px] border bg-[#f8fafc] px-4 py-3"
      style={{ borderColor: lightTheme.borderSoft }}>
      {icon && <Feather name={icon} size={18} color={lightTheme.textSecondary} />}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#94a3b8"
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        className="ml-3 flex-1 text-base text-[#0f172a]"
      />
    </View>
  </View>
);

const InfoLink = ({ label, icon }: { label: string; icon: keyof typeof Feather.glyphMap }) => (
  <TouchableOpacity
    className="flex-row items-center justify-between rounded-[24px] border bg-white px-4 py-3"
    style={{ borderColor: lightTheme.borderSoft }}
    activeOpacity={0.85}>
    <Text className="text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
      {label}
    </Text>
    <Feather name={icon} size={18} color={lightTheme.textSecondary} />
  </TouchableOpacity>
);

export const OpenBankingScreen = () => {
  const { accounts } = useBanking();
  const [activeView, setActiveView] = useState<FlowKey>('login');
  const [loginForm, setLoginForm] = useState({ username: '', password: '', otp: '' });
  const [scaCode, setScaCode] = useState('');
  const [scaMethod, setScaMethod] = useState<(typeof SCA_METHODS)[number]['key']>('sms');
  const [showOtherMethod, setShowOtherMethod] = useState(false);
  const [scaTimer, setScaTimer] = useState(90);
  const [redirectTimer, setRedirectTimer] = useState(8);
  const [dashboardFilter, setDashboardFilter] = useState<DashboardFilter>('all');
  const [revocationConfirmed, setRevocationConfirmed] = useState(false);
  const [selectedAccounts, setSelectedAccounts] = useState<string[]>(() => accounts.map((account) => account.id));

  useEffect(() => {
    setSelectedAccounts(accounts.map((account) => account.id));
  }, [accounts]);

  useEffect(() => {
    const timerId = setInterval(() => {
      setScaTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timerId);
  }, []);

  useEffect(() => {
    const timerId = setInterval(() => {
      setRedirectTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timerId);
  }, []);

  const consentSummary = CONSENT_RECORDS[0];

  const filteredConsents = useMemo(() => {
    if (dashboardFilter === 'all') {
      return CONSENT_RECORDS;
    }
    return CONSENT_RECORDS.filter((consent) =>
      dashboardFilter === 'active' ? consent.status !== 'expired' : consent.status === 'expired'
    );
  }, [dashboardFilter]);

  const activeConsents = CONSENT_RECORDS.filter((consent) => consent.status === 'active').length;

  const toggleAccountSelection = (accountId: string) => {
    setSelectedAccounts((prev) =>
      prev.includes(accountId) ? prev.filter((id) => id !== accountId) : [...prev, accountId]
    );
  };

  const renderLoginView = () => (
    <View
      className="rounded-[36px] border bg-white p-6 shadow-sm"
      style={{ borderColor: lightTheme.borderSoft }}>
      <View className="items-center">
        <View className="h-16 w-16 items-center justify-center rounded-2xl bg-[#fef3c7]">
          <Feather name="shield" size={28} color={lightTheme.accentContrast} />
        </View>
        <Text className="mt-4 text-base font-semibold" style={{ color: lightTheme.textPrimary }}>
          Identidad GreenBank
        </Text>
        <Text className="text-sm" style={{ color: lightTheme.textSecondary }}>
          Autentícate para continuar con la banca abierta
        </Text>
        <View className="mt-4 flex-row items-center rounded-full border px-4 py-2" style={{ borderColor: '#bbf7d0', backgroundColor: '#ecfccb' }}>
          <Feather name="lock" size={16} color="#166534" />
          <Text className="ml-2 text-xs font-semibold text-[#166534]">https://secure.greenbank.mx</Text>
        </View>
      </View>

      <View className="mt-6" style={{ gap: 20 }}>
        <InputField
          label="Usuario / Email / Número"
          placeholder="Ej. usuario@greenbank.mx"
          value={loginForm.username}
          onChangeText={(text) => setLoginForm((prev) => ({ ...prev, username: text }))}
          icon="user"
        />
        <InputField
          label="Contraseña"
          placeholder="Tu contraseña"
          value={loginForm.password}
          onChangeText={(text) => setLoginForm((prev) => ({ ...prev, password: text }))}
          secureTextEntry
          icon="lock"
        />
        <InputField
          label="Segundo factor (opcional)"
          placeholder="Token temporal si aplica"
          value={loginForm.otp}
          onChangeText={(text) => setLoginForm((prev) => ({ ...prev, otp: text }))}
          icon="key"
        />
      </View>

      <TouchableOpacity className="mt-4" activeOpacity={0.85}>
        <Text className="text-center text-sm font-semibold" style={{ color: lightTheme.accentContrast }}>
          ¿Olvidaste tu contraseña?
        </Text>
      </TouchableOpacity>

      <Text className="mt-4 text-xs text-center" style={{ color: lightTheme.textSecondary }}>
        Seguridad: nunca te pediremos tu contraseña por correo o teléfono. Confirma que estás en el dominio seguro del banco.
      </Text>

      <TouchableOpacity
        className="mt-6 rounded-[28px] px-4 py-4"
        style={{ backgroundColor: lightTheme.accent }}
        activeOpacity={0.85}>
        <Text className="text-center text-base font-semibold" style={{ color: lightTheme.textPrimary }}>
          Ingresar
        </Text>
      </TouchableOpacity>
    </View>
  );

  const renderSCAView = () => (
    <View
      className="rounded-[36px] border bg-white p-6 shadow-sm"
      style={{ borderColor: lightTheme.borderSoft }}>
      <Text className="text-xs uppercase tracking-[0.4em]" style={{ color: lightTheme.textSecondary }}>
        Autenticación fuerte
      </Text>
      <Text className="mt-2 text-2xl font-semibold" style={{ color: lightTheme.textPrimary }}>
        Confirma que eres tú
      </Text>
      <Text className="mt-2 text-sm" style={{ color: lightTheme.textSecondary }}>
        {TPP_PROFILE.name} solicita acceso seguro a tus datos. Utilizamos autenticación reforzada.
      </Text>

      <View className="mt-4 rounded-3xl border px-4 py-4" style={{ borderColor: lightTheme.borderSoft }}>
        <View className="flex-row items-center gap-3">
          <View className="h-12 w-12 items-center justify-center rounded-2xl" style={{ backgroundColor: TPP_PROFILE.color }}>
            <Text className="text-base font-semibold text-[#1e1b4b]">{TPP_PROFILE.initials}</Text>
          </View>
          <View className="flex-1">
            <Text className="text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
              {TPP_PROFILE.legalName}
            </Text>
            <Text className="text-xs" style={{ color: lightTheme.textSecondary }}>
              Método seleccionado: {SCA_METHODS.find((method) => method.key === scaMethod)?.label}
            </Text>
          </View>
          <View className="items-center rounded-full border px-3 py-1" style={{ borderColor: lightTheme.borderSoft }}>
            <Text className="text-xs font-semibold" style={{ color: lightTheme.accentContrast }}>
              {formatTimer(scaTimer)}
            </Text>
            <Text className="text-[10px]" style={{ color: lightTheme.textSecondary }}>
              expira
            </Text>
          </View>
        </View>
        <Text className="mt-4 text-xs uppercase tracking-[0.3em]" style={{ color: lightTheme.textSecondary }}>
          Código de verificación
        </Text>
        <TextInput
          value={scaCode}
          onChangeText={setScaCode}
          keyboardType="numeric"
          maxLength={6}
          placeholder="••••••"
          placeholderTextColor="#cbd5f5"
          className="mt-2 rounded-[32px] border bg-[#f8fafc] px-4 py-4 text-center text-3xl font-semibold tracking-[0.5em] text-[#1f2937]"
          style={{ borderColor: lightTheme.borderSoft }}
        />
        <Text className="mt-2 text-xs text-center" style={{ color: lightTheme.textSecondary }}>
          Ingresa el código enviado por SMS al número terminado en 42. Si recibiste una notificación push, confirma desde la app.
        </Text>
      </View>

      {showOtherMethod && (
        <View className="mt-4 rounded-3xl border px-4 py-3" style={{ borderColor: lightTheme.borderSoft }}>
          <Text className="text-xs uppercase tracking-[0.3em]" style={{ color: lightTheme.textSecondary }}>
            Elige otro método
          </Text>
          <View className="mt-3" style={{ gap: 12 }}>
            {SCA_METHODS.map((method) => (
              <TouchableOpacity
                key={method.key}
                onPress={() => {
                  setScaMethod(method.key);
                  setShowOtherMethod(false);
                }}
                className="flex-row items-center justify-between rounded-2xl border px-4 py-3"
                style={{
                  borderColor: scaMethod === method.key ? lightTheme.accent : lightTheme.borderSoft,
                  backgroundColor: scaMethod === method.key ? lightTheme.accentSoft : '#fff',
                }}>
                <View className="flex-row items-center gap-3">
                  <View className="h-10 w-10 items-center justify-center rounded-2xl bg-[#f8fafc]">
                    <Feather name={method.icon} size={18} color={lightTheme.textSecondary} />
                  </View>
                  <View>
                    <Text className="text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
                      {method.label}
                    </Text>
                    <Text className="text-xs" style={{ color: lightTheme.textSecondary }}>
                      {method.description}
                    </Text>
                  </View>
                </View>
                {scaMethod === method.key && <Feather name="check-circle" size={20} color={lightTheme.accentContrast} />}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      <TouchableOpacity className="mt-4" onPress={() => setShowOtherMethod((prev) => !prev)} activeOpacity={0.85}>
        <Text className="text-center text-sm font-semibold" style={{ color: lightTheme.accentContrast }}>
          Usar otro método
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        className="mt-5 rounded-[28px] px-4 py-4"
        style={{ backgroundColor: '#0f172a' }}
        activeOpacity={0.85}>
        <Text className="text-center text-base font-semibold text-white">Confirmar acceso</Text>
      </TouchableOpacity>
    </View>
  );

  const renderConsentRequestView = () => (
    <View
      className="rounded-[36px] border bg-white p-6 shadow-sm"
      style={{ borderColor: lightTheme.borderSoft }}>
      <Text className="text-xs uppercase tracking-[0.4em]" style={{ color: lightTheme.textSecondary }}>
        Solicitud de consentimiento
      </Text>
      <Text className="mt-2 text-2xl font-semibold" style={{ color: lightTheme.textPrimary }}>
        {TPP_PROFILE.name} solicita acceso a tu información
      </Text>
      <Text className="mt-2 text-sm" style={{ color: lightTheme.textSecondary }}>
        Revisa con detalle la información que compartiremos con {TPP_PROFILE.legalName}.
      </Text>

      <View className="mt-4 flex-row items-center gap-4 rounded-3xl border px-4 py-4" style={{ borderColor: lightTheme.borderSoft }}>
        <View className="h-14 w-14 items-center justify-center rounded-2xl" style={{ backgroundColor: TPP_PROFILE.color }}>
          <Text className="text-lg font-semibold text-[#1e1b4b]">{TPP_PROFILE.initials}</Text>
        </View>
        <View className="flex-1">
          <Text className="text-base font-semibold" style={{ color: lightTheme.textPrimary }}>
            {TPP_PROFILE.legalName}
          </Text>
          <Text className="text-xs" style={{ color: lightTheme.textSecondary }}>
            Registro FINTECH-1924 • Sitio: {TPP_PROFILE.website}
          </Text>
        </View>
      </View>

      <View className="mt-5 rounded-3xl border px-4 py-4" style={{ borderColor: lightTheme.borderSoft }}>
        <View className="flex-row items-center justify-between">
          <Text className="text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
            Período de acceso
          </Text>
          <Text className="text-xs" style={{ color: lightTheme.textSecondary }}>
            Necesitarás reconfirmar cada 90 días
          </Text>
        </View>
        <View className="mt-3" style={{ gap: 8 }}>
          <Text className="text-sm" style={{ color: lightTheme.textSecondary }}>
            Desde 30 de noviembre 2024 hasta 28 de febrero 2025
          </Text>
          <Text className="text-sm" style={{ color: lightTheme.textSecondary }}>
            Frecuencia: el servicio podrá acceder en cualquier momento durante el período autorizado.
          </Text>
          <Text className="text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
            Expira automáticamente el 28 de febrero 2025 a las 23:59 h.
          </Text>
        </View>
      </View>

      <View className="mt-6" style={{ gap: 12 }}>
        <Text className="text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
          Permisos solicitados
        </Text>
        {PERMISSIONS.map((permission) => (
          <View
            key={permission.id}
            className="flex-row items-center justify-between rounded-3xl border px-4 py-3"
            style={{ borderColor: lightTheme.borderSoft }}>
            <View>
              <Text className="text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
                {permission.label}
              </Text>
              <Text className="text-xs" style={{ color: lightTheme.textSecondary }}>
                {permission.detail}
              </Text>
            </View>
            <Feather name="check" size={18} color={lightTheme.accentContrast} />
          </View>
        ))}
      </View>

      <View className="mt-6" style={{ gap: 12 }}>
        <Text className="text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
          Selecciona las cuentas a compartir
        </Text>
        {accounts.map((account) => {
          const isSelected = selectedAccounts.includes(account.id);
          return (
            <TouchableOpacity
              key={account.id}
              onPress={() => toggleAccountSelection(account.id)}
              className="flex-row items-center justify-between rounded-3xl border px-4 py-3"
              style={{
                borderColor: isSelected ? lightTheme.accent : lightTheme.borderSoft,
                backgroundColor: isSelected ? lightTheme.accentSoft : '#fff',
              }}>
              <View>
                <Text className="text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
                  {account.alias}
                </Text>
                <Text className="text-xs" style={{ color: lightTheme.textSecondary }}>
                  Disponible: {formatCurrency(account.available, account.currency)}
                </Text>
              </View>
              <View
                className="h-6 w-6 items-center justify-center rounded-full border"
                style={{ borderColor: lightTheme.accentContrast, backgroundColor: isSelected ? lightTheme.accentContrast : '#fff' }}>
                {isSelected && <Feather name="check" size={14} color="#fff" />}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      <View className="mt-6 flex-row gap-3">
        <TouchableOpacity
          className="flex-1 rounded-[28px] px-4 py-4"
          style={{ backgroundColor: lightTheme.accent }}
          activeOpacity={0.85}>
          <Text className="text-center text-base font-semibold" style={{ color: lightTheme.textPrimary }}>
            Autorizar
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          className="flex-1 rounded-[28px] border px-4 py-4"
          style={{ borderColor: lightTheme.borderSoft }}
          activeOpacity={0.85}>
          <Text className="text-center text-base font-semibold" style={{ color: lightTheme.textPrimary }}>
            Cancelar
          </Text>
        </TouchableOpacity>
      </View>

      <View className="mt-6" style={{ gap: 12 }}>
        {INFORMATIVE_LINKS.map((link) => (
          <InfoLink key={link.label} label={link.label} icon={link.icon} />
        ))}
      </View>
    </View>
  );

  const renderConsentConfirmation = () => (
    <View
      className="rounded-[36px] border bg-white p-6 shadow-sm"
      style={{ borderColor: lightTheme.borderSoft }}>
      <View className="items-center">
        <View className="h-16 w-16 items-center justify-center rounded-full bg-[#ecfccb]">
          <Feather name="check" size={28} color="#15803d" />
        </View>
        <Text className="mt-4 text-2xl font-semibold" style={{ color: lightTheme.textPrimary }}>
          Consentimiento otorgado
        </Text>
        <Text className="mt-2 text-sm text-center" style={{ color: lightTheme.textSecondary }}>
          Compartiremos la información seleccionada con {consentSummary.tppName}.
        </Text>
      </View>

      <View className="mt-5 rounded-3xl border px-4 py-4" style={{ borderColor: lightTheme.borderSoft }}>
        <View className="flex-row items-center justify-between">
          <Text className="text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
            Nombre del TPP
          </Text>
          <Text className="text-sm" style={{ color: lightTheme.textSecondary }}>
            {consentSummary.tppName}
          </Text>
        </View>
        <View className="mt-3 flex-row items-center justify-between">
          <Text className="text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
            Cuentas compartidas
          </Text>
          <Text className="text-sm text-right" style={{ color: lightTheme.textSecondary }}>
            {consentSummary.accounts.join(', ')}
          </Text>
        </View>
        <View className="mt-3 flex-row items-center justify-between">
          <Text className="text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
            Vigencia
          </Text>
          <Text className="text-sm" style={{ color: lightTheme.textSecondary }}>
            {formatLongDate(consentSummary.authorizedOn)} → {formatLongDate(consentSummary.expiresOn)}
          </Text>
        </View>
      </View>

      <Text className="mt-4 text-center text-sm" style={{ color: lightTheme.textSecondary }}>
        Serás redirigido a {consentSummary.shortName ?? consentSummary.tppName} en {redirectTimer} segundos.
      </Text>

      <TouchableOpacity
        className="mt-4 rounded-[28px] border px-4 py-4"
        style={{ borderColor: lightTheme.borderSoft }}
        activeOpacity={0.85}>
        <Text className="text-center text-base font-semibold" style={{ color: lightTheme.textPrimary }}>
          Volver a {consentSummary.shortName ?? consentSummary.tppName}
        </Text>
      </TouchableOpacity>

      <Text className="mt-4 text-center text-xs" style={{ color: lightTheme.textSecondary }}>
        Puedes gestionar tus consentimientos en tu panel de seguridad.
      </Text>
    </View>
  );

  const renderConsentRejection = () => (
    <View
      className="rounded-[36px] border bg-white p-6 shadow-sm"
      style={{ borderColor: lightTheme.borderSoft }}>
      <View className="items-center">
        <View className="h-16 w-16 items-center justify-center rounded-full bg-[#e0f2fe]">
          <Feather name="info" size={28} color="#0369a1" />
        </View>
        <Text className="mt-4 text-2xl font-semibold" style={{ color: lightTheme.textPrimary }}>
          Consentimiento cancelado
        </Text>
        <Text className="mt-2 text-sm text-center" style={{ color: lightTheme.textSecondary }}>
          No se compartió ninguna información con {TPP_PROFILE.name}.
        </Text>
        <Text className="mt-2 text-xs text-center" style={{ color: lightTheme.textSecondary }}>
          Serás redirigido a {TPP_PROFILE.shortName} en {redirectTimer} segundos.
        </Text>
      </View>

      <TouchableOpacity
        className="mt-6 rounded-[28px] border px-4 py-4"
        style={{ borderColor: lightTheme.borderSoft }}
        activeOpacity={0.85}>
        <Text className="text-center text-base font-semibold" style={{ color: lightTheme.textPrimary }}>
          Volver a {TPP_PROFILE.shortName}
        </Text>
      </TouchableOpacity>
    </View>
  );

  const renderDashboard = () => (
    <View
      className="rounded-[36px] border bg-white p-6 shadow-sm"
      style={{ borderColor: lightTheme.borderSoft }}>
      <Text className="text-xs uppercase tracking-[0.4em]" style={{ color: lightTheme.textSecondary }}>
        Consentimientos activos
      </Text>
      <Text className="mt-2 text-2xl font-semibold" style={{ color: lightTheme.textPrimary }}>
        Control y revocación rápida
      </Text>
      <Text className="mt-2 text-sm" style={{ color: lightTheme.textSecondary }}>
        Consulta todos los accesos que has autorizado y controla su vigencia.
      </Text>

      <View className="mt-4 flex-row gap-3">
        {DASHBOARD_FILTERS.map((filter) => {
          const isActive = dashboardFilter === filter.key;
          return (
            <TouchableOpacity
              key={filter.key}
              onPress={() => setDashboardFilter(filter.key)}
              className="flex-1 rounded-[24px] border px-3 py-3"
              style={{
                borderColor: isActive ? lightTheme.accent : lightTheme.borderSoft,
                backgroundColor: isActive ? lightTheme.accentSoft : '#fff',
              }}
              activeOpacity={0.85}>
              <Text className="text-center text-xs font-semibold" style={{ color: lightTheme.textPrimary }}>
                {filter.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View className="mt-5" style={{ gap: 16 }}>
        {filteredConsents.map((consent) => {
          const status = statusPill[consent.status];
          return (
            <View
              key={consent.id}
              className="rounded-[32px] border px-4 py-4"
              style={{ borderColor: lightTheme.borderSoft }}>
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center gap-3">
                  <View className="h-12 w-12 items-center justify-center rounded-2xl bg-[#f8fafc]">
                    <Text className="text-base font-semibold" style={{ color: lightTheme.textPrimary }}>
                      {consent.shortName.slice(0, 2).toUpperCase()}
                    </Text>
                  </View>
                  <View>
                    <Text className="text-base font-semibold" style={{ color: lightTheme.textPrimary }}>
                      {consent.tppName}
                    </Text>
                    <Text className="text-xs" style={{ color: lightTheme.textSecondary }}>
                      ID {consent.id}
                    </Text>
                  </View>
                </View>
                <View
                  className="rounded-full px-3 py-1"
                  style={{ backgroundColor: status.background }}>
                  <Text className="text-xs font-semibold" style={{ color: status.text }}>
                    {status.label}
                  </Text>
                </View>
              </View>

              <View className="mt-4 flex-row justify-between">
                <View>
                  <Text className="text-[11px] uppercase tracking-[0.3em]" style={{ color: lightTheme.textSecondary }}>
                    Autorizado
                  </Text>
                  <Text className="text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
                    {formatLongDate(consent.authorizedOn)}
                  </Text>
                </View>
                <View>
                  <Text className="text-[11px] uppercase tracking-[0.3em]" style={{ color: lightTheme.textSecondary }}>
                    Expira
                  </Text>
                  <Text className="text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
                    {formatLongDate(consent.expiresOn)}
                  </Text>
                </View>
                <View>
                  <Text className="text-[11px] uppercase tracking-[0.3em]" style={{ color: lightTheme.textSecondary }}>
                    Último acceso
                  </Text>
                  <Text className="text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
                    {formatDateTime(consent.lastAccess)}
                  </Text>
                </View>
              </View>

              <View className="mt-4">
                <Text className="text-xs uppercase tracking-[0.3em]" style={{ color: lightTheme.textSecondary }}>
                  Cuentas compartidas
                </Text>
                <Text className="mt-1 text-sm" style={{ color: lightTheme.textPrimary }}>
                  {consent.accounts.join(', ')}
                </Text>
              </View>
              <View className="mt-3">
                <Text className="text-xs uppercase tracking-[0.3em]" style={{ color: lightTheme.textSecondary }}>
                  Permisos
                </Text>
                <Text className="mt-1 text-sm" style={{ color: lightTheme.textPrimary }}>
                  {PERMISSIONS.filter((permission) => consent.permissions.includes(permission.id))
                    .map((permission) => permission.label)
                    .join(', ')}
                </Text>
              </View>

              <View className="mt-4 flex-row gap-3">
                <TouchableOpacity
                  className="flex-1 rounded-[24px] border px-3 py-3"
                  style={{ borderColor: '#b91c1c' }}
                  activeOpacity={0.85}>
                  <Text className="text-center text-sm font-semibold" style={{ color: '#b91c1c' }}>
                    Revocar acceso
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  className="flex-1 rounded-[24px] border px-3 py-3"
                  style={{ borderColor: lightTheme.borderSoft }}
                  activeOpacity={0.85}>
                  <Text className="text-center text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
                    Ver detalles
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );

  const renderDetailView = () => (
    <View
      className="rounded-[36px] border bg-white p-6 shadow-sm"
      style={{ borderColor: lightTheme.borderSoft }}>
      <Text className="text-xs uppercase tracking-[0.4em]" style={{ color: lightTheme.textSecondary }}>
        Detalle del consentimiento
      </Text>
      <Text className="mt-2 text-2xl font-semibold" style={{ color: lightTheme.textPrimary }}>
        {consentSummary.tppName}
      </Text>
      <Text className="text-sm" style={{ color: lightTheme.textSecondary }}>
        ID {consentSummary.id} • Estado {statusPill[consentSummary.status].label}
      </Text>

      <View className="mt-4 flex-row justify-between">
        <View>
          <Text className="text-[11px] uppercase tracking-[0.3em]" style={{ color: lightTheme.textSecondary }}>
            Autorización
          </Text>
          <Text className="text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
            {formatLongDate(consentSummary.authorizedOn)}
          </Text>
        </View>
        <View>
          <Text className="text-[11px] uppercase tracking-[0.3em]" style={{ color: lightTheme.textSecondary }}>
            Expira
          </Text>
          <Text className="text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
            {formatLongDate(consentSummary.expiresOn)}
          </Text>
        </View>
        <View>
          <Text className="text-[11px] uppercase tracking-[0.3em]" style={{ color: lightTheme.textSecondary }}>
            Última reconfirmación
          </Text>
          <Text className="text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
            {formatLongDate(consentSummary.lastReconfirmation)}
          </Text>
        </View>
      </View>

      <View className="mt-5 rounded-3xl border px-4 py-4" style={{ borderColor: lightTheme.borderSoft }}>
        <Text className="text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
          Permisos otorgados
        </Text>
        <View className="mt-3" style={{ gap: 8 }}>
          {PERMISSIONS.filter((permission) => consentSummary.permissions.includes(permission.id)).map((permission) => (
            <View key={permission.id} className="flex-row items-center gap-3">
              <Feather name="check-circle" size={16} color={lightTheme.accentContrast} />
              <Text className="text-sm" style={{ color: lightTheme.textPrimary }}>
                {permission.label}
              </Text>
            </View>
          ))}
        </View>
        <View className="mt-4">
          <Text className="text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
            Cuentas compartidas
          </Text>
          <View className="mt-2" style={{ gap: 8 }}>
            {consentSummary.accounts.map((account) => (
              <View
                key={account}
                className="flex-row items-center justify-between rounded-2xl border px-3 py-3"
                style={{ borderColor: lightTheme.borderSoft }}>
                <Text className="text-sm" style={{ color: lightTheme.textPrimary }}>
                  {account}
                </Text>
                <Feather name="credit-card" size={16} color={lightTheme.textSecondary} />
              </View>
            ))}
          </View>
        </View>
      </View>

      <View className="mt-5 rounded-3xl border px-4 py-4" style={{ borderColor: lightTheme.borderSoft }}>
        <Text className="text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
          Historial de accesos recientes
        </Text>
        <View className="mt-3" style={{ gap: 12 }}>
          {ACCESS_HISTORY.map((log) => (
            <View
              key={log.id}
              className="flex-row items-start justify-between border-b pb-3"
              style={{ borderColor: lightTheme.borderSoft }}>
              <View className="flex-1 pr-3">
                <Text className="text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
                  {formatDateTime(log.timestamp)}
                </Text>
                <Text className="text-xs" style={{ color: lightTheme.textSecondary }}>
                  {log.channel}
                </Text>
              </View>
              <View className="flex-1">
                <Text className="text-sm" style={{ color: lightTheme.textPrimary }}>
                  {log.scope}
                </Text>
                <Text className="text-xs" style={{ color: lightTheme.textSecondary }}>
                  {log.description}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      <View className="mt-5 flex-row gap-3">
        <TouchableOpacity
          className="flex-1 rounded-[28px] border px-4 py-4"
          style={{ borderColor: '#b91c1c' }}
          activeOpacity={0.85}>
          <Text className="text-center text-base font-semibold" style={{ color: '#b91c1c' }}>
            Revocar acceso
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          className="flex-1 rounded-[28px] border px-4 py-4"
          style={{ borderColor: lightTheme.borderSoft }}
          activeOpacity={0.85}>
          <Text className="text-center text-base font-semibold" style={{ color: lightTheme.textPrimary }}>
            Volver al panel
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderRevocationView = () => (
    <View
      className="rounded-[36px] border bg-white p-6 shadow-sm"
      style={{ borderColor: lightTheme.borderSoft }}>
      <Text className="text-xs uppercase tracking-[0.4em]" style={{ color: lightTheme.textSecondary }}>
        Confirmar revocación
      </Text>
      <Text className="mt-2 text-2xl font-semibold" style={{ color: lightTheme.textPrimary }}>
        ¿Deseas revocar el acceso a {TPP_PROFILE.shortName}?
      </Text>
      <Text className="mt-2 text-sm" style={{ color: lightTheme.textSecondary }}>
        Esta acción detendrá inmediatamente el acceso del TPP a tu información. Puedes volver a autorizarlo cuando lo necesites.
      </Text>

      <TouchableOpacity
        onPress={() => setRevocationConfirmed((prev) => !prev)}
        className="mt-4 flex-row items-center gap-3 rounded-3xl border px-4 py-3"
        style={{ borderColor: lightTheme.borderSoft }}
        activeOpacity={0.85}>
        <View
          className="h-6 w-6 items-center justify-center rounded-lg border"
          style={{ borderColor: lightTheme.accentContrast, backgroundColor: revocationConfirmed ? lightTheme.accentContrast : '#fff' }}>
          {revocationConfirmed && <Feather name="check" size={16} color="#fff" />}
        </View>
        <Text className="text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
          Confirmo que deseo revocar el acceso a {TPP_PROFILE.shortName}
        </Text>
      </TouchableOpacity>

      <View className="mt-4 rounded-3xl border px-4 py-4" style={{ borderColor: lightTheme.borderSoft }}>
        <Text className="text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
          Esto significa que:
        </Text>
        <View className="mt-3" style={{ gap: 12 }}>
          {[
            'La aplicación ya no podrá acceder a tu información bancaria.',
            'Algunos servicios vinculados podrían dejar de funcionar.',
            'Podrás volver a autorizar este acceso en cualquier momento.',
          ].map((item) => (
            <View key={item} className="flex-row items-start gap-3">
              <Feather name="shield-off" size={16} color={lightTheme.textSecondary} />
              <Text className="flex-1 text-sm" style={{ color: lightTheme.textSecondary }}>
                {item}
              </Text>
            </View>
          ))}
        </View>
      </View>

      <View className="mt-5 flex-row gap-3">
        <TouchableOpacity
          disabled={!revocationConfirmed}
          className="flex-1 rounded-[28px] px-4 py-4"
          style={{ backgroundColor: revocationConfirmed ? '#b91c1c' : '#fca5a5' }}
          activeOpacity={0.85}>
          <Text className="text-center text-base font-semibold text-white">Sí, revocar acceso</Text>
        </TouchableOpacity>
        <TouchableOpacity
          className="flex-1 rounded-[28px] border px-4 py-4"
          style={{ borderColor: lightTheme.borderSoft }}
          activeOpacity={0.85}>
          <Text className="text-center text-base font-semibold" style={{ color: lightTheme.textPrimary }}>
            Cancelar
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderReconfirmationView = () => (
    <View
      className="rounded-[36px] border bg-white p-6 shadow-sm"
      style={{ borderColor: lightTheme.borderSoft }}>
      <Text className="text-xs uppercase tracking-[0.4em]" style={{ color: lightTheme.textSecondary }}>
        Reconfirmación 90 días
      </Text>
      <Text className="mt-2 text-2xl font-semibold" style={{ color: lightTheme.textPrimary }}>
        Tu consentimiento con {TPP_PROFILE.shortName} necesita renovación
      </Text>
      <Text className="mt-2 text-sm" style={{ color: lightTheme.textSecondary }}>
        Han pasado 90 días desde la última confirmación. Puedes renovarlo sin volver a autenticarte.
      </Text>

      <View className="mt-4 rounded-3xl border px-4 py-4" style={{ borderColor: lightTheme.borderSoft }}>
        <Text className="text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
          Resumen actual
        </Text>
        <View className="mt-3">
          <Text className="text-xs uppercase tracking-[0.3em]" style={{ color: lightTheme.textSecondary }}>
            Permisos otorgados
          </Text>
          <Text className="mt-1 text-sm" style={{ color: lightTheme.textPrimary }}>
            {PERMISSIONS.filter((permission) => consentSummary.permissions.includes(permission.id))
              .map((permission) => permission.label)
              .join(', ')}
          </Text>
        </View>
        <View className="mt-3">
          <Text className="text-xs uppercase tracking-[0.3em]" style={{ color: lightTheme.textSecondary }}>
            Cuentas compartidas
          </Text>
          <Text className="mt-1 text-sm" style={{ color: lightTheme.textPrimary }}>
            {consentSummary.accounts.join(', ')}
          </Text>
        </View>
      </View>

      <View className="mt-4 rounded-3xl border px-4 py-4 bg-[#f8fafc]" style={{ borderColor: lightTheme.borderSoft }}>
        <View className="flex-row items-center gap-3">
          <Feather name="info" size={18} color={lightTheme.textSecondary} />
          <Text className="text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
            No necesitas reautenticación para esta confirmación.
          </Text>
        </View>
        <Text className="mt-2 text-xs" style={{ color: lightTheme.textSecondary }}>
          Mantendremos el acceso vigente por 90 días más a partir de hoy.
        </Text>
      </View>

      <View className="mt-5 flex-row gap-3">
        <TouchableOpacity
          className="flex-1 rounded-[28px] px-4 py-4"
          style={{ backgroundColor: lightTheme.accent }}
          activeOpacity={0.85}>
          <Text className="text-center text-base font-semibold" style={{ color: lightTheme.textPrimary }}>
            Sí, renovar por 90 días más
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          className="flex-1 rounded-[28px] border px-4 py-4"
          style={{ borderColor: '#b91c1c' }}
          activeOpacity={0.85}>
          <Text className="text-center text-base font-semibold" style={{ color: '#b91c1c' }}>
            No, revocar acceso
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderActiveView = () => {
    switch (activeView) {
      case 'login':
        return renderLoginView();
      case 'sca':
        return renderSCAView();
      case 'consent-request':
        return renderConsentRequestView();
      case 'consent-confirmed':
        return renderConsentConfirmation();
      case 'consent-rejected':
        return renderConsentRejection();
      case 'dashboard':
        return renderDashboard();
      case 'detail':
        return renderDetailView();
      case 'revocation':
        return renderRevocationView();
      case 'reconfirmation':
        return renderReconfirmationView();
      default:
        return null;
    }
  };

  return (
    <View className="flex-1" style={{ backgroundColor: lightTheme.background }}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 140 }}
        showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={lightTheme.heroGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            paddingHorizontal: 24,
            paddingTop: 12,
            paddingBottom: 32,
            borderBottomLeftRadius: 36,
            borderBottomRightRadius: 36,
            marginBottom: 32,
          }}>
          <Text className="text-xs uppercase tracking-[0.4em]" style={{ color: lightTheme.textSecondary }}>
            Banca abierta
          </Text>
          <Text className="mt-2 text-4xl font-semibold" style={{ color: lightTheme.textPrimary }}>
            Centro de consentimiento
          </Text>
          <Text className="mt-2 text-sm" style={{ color: lightTheme.textSecondary }}>
            Gestiona el viaje completo del usuario cuando una fintech solicita acceso a tus datos bancarios.
          </Text>

          <View className="mt-6 flex-row gap-4">
            <View className="flex-1 rounded-[28px] border bg-white px-4 py-4" style={{ borderColor: lightTheme.borderSoft }}>
              <Text className="text-xs uppercase tracking-[0.3em]" style={{ color: lightTheme.textSecondary }}>
                Consentimientos activos
              </Text>
              <Text className="mt-2 text-3xl font-semibold" style={{ color: lightTheme.textPrimary }}>
                {activeConsents}
              </Text>
              <Text className="text-xs" style={{ color: lightTheme.textSecondary }}>
                {activeConsents === 1 ? 'servicio habilitado' : 'servicios habilitados'}
              </Text>
            </View>
            <View className="flex-1 rounded-[28px] border bg-white px-4 py-4" style={{ borderColor: lightTheme.borderSoft }}>
              <Text className="text-xs uppercase tracking-[0.3em]" style={{ color: lightTheme.textSecondary }}>
                Último acceso
              </Text>
              <Text className="mt-2 text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
                {formatDateTime(consentSummary.lastAccess)}
              </Text>
              <Text className="text-xs" style={{ color: lightTheme.textSecondary }}>
                Registrado por {consentSummary.tppName}
              </Text>
            </View>
          </View>
        </LinearGradient>

        <View style={{ paddingHorizontal: 20, gap: 20 }}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 2, columnGap: 12 }}>
            {flowTabs.map((tab) => {
              const isActive = tab.key === activeView;
              return (
                <TouchableOpacity
                  key={tab.key}
                  onPress={() => setActiveView(tab.key)}
                  className="rounded-[24px] border px-4 py-3"
                  style={{
                    borderColor: isActive ? lightTheme.accent : lightTheme.borderSoft,
                    backgroundColor: isActive ? lightTheme.accentSoft : '#fff',
                  }}
                  activeOpacity={0.85}>
                  <Text className="text-xs font-semibold" style={{ color: lightTheme.textPrimary }}>
                    {tab.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {renderActiveView()}
        </View>
      </ScrollView>
    </View>
  );
};
