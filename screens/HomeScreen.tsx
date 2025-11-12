import React, { useMemo, useState } from 'react';
import { Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';

import { useBanking } from '../contexts/BankingContext';
import { useLanguage } from '../contexts/LanguageContext';
import { formatCurrency } from '../utils/formatters';
import { lightTheme } from '../theme/palette';
import { TabKey } from '../components/BottomTabs';

type CurrencyTicker = {
  label: string;
  subtitle: string;
  buy: number;
  sell: number;
};

const financeActions = [
  { label: 'Mis bonos', icon: 'gift', tint: '#f7b731', background: '#fff4da' },
  { label: 'Mi presupuesto', icon: 'pie-chart', tint: '#66c4ff', background: '#e3f4ff' },
  { label: 'Análisis financiero', icon: 'bar-chart-2', tint: '#a78bfa', background: '#f2eaff' },
] as const;

const currencyRows: CurrencyTicker[] = [
  { label: 'USD', subtitle: 'Dólar estadounidense', buy: 78.92, sell: 78.92 },
  { label: 'EUR', subtitle: 'Zona Euro', buy: 78.92, sell: 78.92 },
];

const metalRows: CurrencyTicker[] = [
  { label: 'Oro', subtitle: 'Lingote', buy: 78.92, sell: 78.92 },
  { label: 'Plata', subtitle: 'Lingote', buy: 78.92, sell: 78.92 },
];

const formatTickerValue = (value: number) => `$ ${value.toFixed(2).replace('.', ',')}`;

const maskLastDigits = (text: string) => {
  const match = text.match(/(\d{4})$/);
  return match ? match[1] : text.slice(-4).padStart(4, '0');
};

type HomeScreenProps = {
  onNavigate: (tab: TabKey) => void;
};

export const HomeScreen = ({ onNavigate }: HomeScreenProps) => {
  const { accounts } = useBanking();
  const { translate } = useLanguage();
  const primaryCurrency = accounts[0]?.currency ?? 'USD';
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showPromo, setShowPromo] = useState(true);

  const totalBalance = useMemo(
    () => accounts.reduce((acc, account) => acc + account.balance, 0),
    [accounts]
  );

  const highlightedAccounts = useMemo(() => {
    if (accounts.length === 0) {
      return [];
    }
    const baseColors = [
      ['#e1e9ff', '#c6f7f7'],
      ['#fff8d6', '#f8f5b6'],
    ] as const;

    return accounts.slice(0, 2).map((account, index) => ({
      account,
      colors: baseColors[index % baseColors.length],
      category: index === 0 ? 'Nómina' : 'Cuenta de ahorro',
    }));
  }, [accounts]);

  return (
    <View className="flex-1" style={{ backgroundColor: lightTheme.background }}>
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 140 }}>
        <LinearGradient
          colors={lightTheme.heroGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 0.8, y: 1 }}
          style={{
            paddingHorizontal: 24,
            paddingBottom: 32,
            paddingTop: 12,
            borderBottomLeftRadius: 36,
            borderBottomRightRadius: 36,
            marginHorizontal: -20,
            marginBottom: 32,
          }}>
          <View className="flex-row items-center justify-between">
            <TouchableOpacity
              activeOpacity={0.85}
              className="flex-row items-center gap-3"
              onPress={() => onNavigate('settings')}>
              <View className="h-12 w-12 rounded-full border border-black/5 bg-white items-center justify-center shadow">
                <Text className="text-base font-semibold text-[#1a1d2b]">LI</Text>
                <View className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full border border-white bg-emerald-400" />
              </View>
              <View>
                <Text className="text-[11px] uppercase tracking-[0.4em] text-slate-500">LouBank</Text>
                <Text className="text-2xl font-semibold text-[#d99627]">
                  {translate('Tu saldo')}
                </Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              className="h-11 w-11 items-center justify-center rounded-full bg-white shadow"
              onPress={() => setShowSearch((prev) => !prev)}>
              <Feather name="search" size={20} color="#111827" />
            </TouchableOpacity>
          </View>

          {showSearch && (
            <View className="mt-6 flex-row items-center rounded-2xl border border-white/40 bg-white/70 px-4 py-3">
              <Feather name="search" size={18} color="#64748b" />
              <TextInput
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder={translate('Buscar movimientos, tarjetas o acciones')}
                placeholderTextColor="#94a3b8"
                className="ml-3 flex-1 text-sm text-[#111827]"
              />
              {searchQuery.length > 0 && (
                <TouchableOpacity onPress={() => setSearchQuery('')}>
                  <Feather name="x-circle" size={18} color="#94a3b8" />
                </TouchableOpacity>
              )}
            </View>
          )}

          <Text className="mt-8 text-sm uppercase tracking-[0.4em] text-slate-500">
            {translate('Tu balance general')}
          </Text>
          <Text className="mt-1 text-5xl font-semibold text-[#111827]">
            {formatCurrency(totalBalance, primaryCurrency)}
          </Text>

          <View className="mt-8 flex-row gap-4">
            {highlightedAccounts.map(({ account, colors, category }) => (
              <LinearGradient
                key={account.id}
                colors={colors}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                  borderRadius: 28,
                  padding: 18,
                  flex: 1,
                  shadowColor: '#000',
                  shadowOpacity: 0.25,
                  shadowRadius: 12,
                  shadowOffset: { width: 0, height: 8 },
                }}>
                <Text className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Visa</Text>
                <Text className="mt-1 text-sm text-slate-600">{translate(category)}</Text>
                <Text className="mt-6 text-3xl font-semibold text-[#111827]">
                  {formatCurrency(account.balance, primaryCurrency)}
                </Text>
                <Text className="mt-6 text-sm text-slate-500">** {maskLastDigits(account.alias)}</Text>
              </LinearGradient>
            ))}
          </View>
        </LinearGradient>

        <View style={{ marginBottom: 32 }}>
          <Text className="text-xs uppercase tracking-[0.4em] text-slate-500">
            {translate('Finanzas')}
          </Text>
          <View className="mt-4 flex-row" style={{ columnGap: 12 }}>
              {financeActions.map((action) => (
                <TouchableOpacity
                  key={action.label}
                  className="flex-1 rounded-[26px] px-4 py-5"
                  style={{ backgroundColor: action.background }}
                  activeOpacity={0.85}
                  onPress={() =>
                    Alert.alert(
                      translate(action.label),
                      translate('Pronto podrás gestionar esta acción desde la app.')
                    )
                  }>
                  <View className="h-10 w-10 items-center justify-center rounded-2xl bg-white shadow-sm">
                    <Feather name={action.icon as keyof typeof Feather.glyphMap} size={20} color={action.tint} />
                  </View>
                  <Text className="mt-4 text-sm font-semibold text-[#111827]">
                    {translate(action.label)}
                  </Text>
                </TouchableOpacity>
              ))}
          </View>
        </View>

        <View style={{ marginBottom: 32 }}>
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-xs uppercase tracking-[0.4em] text-slate-500">
                {translate('Préstamos vigentes')}
              </Text>
              <Text className="mt-1 text-lg font-semibold text-[#111827]">
                {translate('Cuenta Nº {{number}}', { number: '3874825' })}
              </Text>
            </View>
            <View className="flex-row" style={{ columnGap: 12 }}>
              <TouchableOpacity className="h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white">
                <Feather name="chevron-down" size={18} color="#111827" />
              </TouchableOpacity>
              <TouchableOpacity
                className="h-9 w-9 items-center justify-center rounded-full border border-[#f7c948]/60 bg-[#fff7df]"
                onPress={() =>
                  Alert.alert(
                    translate('Nuevo préstamo'),
                    translate('Próximamente podrás crear uno desde aquí.')
                  )
                }>
                <Feather name="plus" size={18} color="#d99627" />
              </TouchableOpacity>
            </View>
          </View>

          <View className="mt-4 rounded-[28px] bg-white p-5 shadow-sm">
            <Text className="text-sm text-slate-500">
              {translate('Cuenta Nº {{number}}', { number: '3874825' })}
            </Text>
            <View className="mt-4 flex-row items-end justify-between">
              <Text className="text-3xl font-semibold text-[#111827]">$ 78,92</Text>
              <Text className="text-xs uppercase tracking-[0.3em] text-slate-400">
                {translate('Tasa {{rate}}', { rate: '3.5%' })}
              </Text>
            </View>
            <Text className="mt-2 text-xs text-slate-500">
              {translate('Vence {{date}}', { date: '22/12/2023' })}
            </Text>
          </View>

          {showPromo && (
            <LinearGradient
              colors={['#fff4e0', '#e0f3ff']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{ borderRadius: 28, padding: 20, marginTop: 16 }}>
              <View className="flex-row items-start justify-between">
                <View className="flex-row items-center gap-3">
                  <View className="h-10 w-10 rounded-2xl bg-white/60 items-center justify-center">
                    <Feather name="zap" size={20} color="#d97706" />
                  </View>
                  <View>
                    <Text className="text-base font-semibold text-[#111827]">
                      {translate('¡Empieza a invertir hoy!')}
                    </Text>
                    <Text className="text-sm text-slate-600">
                      {translate('Ahorros protegidos y planes de inversión')}
                    </Text>
                  </View>
                </View>
                <TouchableOpacity
                  className="h-9 w-9 items-center justify-center rounded-full bg-white/70"
                  onPress={() => setShowPromo(false)}>
                  <Feather name="x" size={16} color="#0f172a" />
                </TouchableOpacity>
              </View>
            </LinearGradient>
          )}
        </View>

        <View>
          <Text className="text-xs uppercase tracking-[0.4em] text-slate-500">
            {translate('Monedas y metales')}
          </Text>
          <View className="mt-4 rounded-[28px] bg-white p-5 shadow-sm" style={{ rowGap: 20 }}>
            <View>
              <View className="flex-row items-center">
                <Text className="flex-1 text-xs uppercase tracking-[0.3em] text-slate-400">
                  {translate('Moneda')}
                </Text>
                <Text className="w-20 text-right text-xs uppercase tracking-[0.3em] text-slate-400">
                  {translate('Compra')}
                </Text>
                <Text className="w-20 text-right text-xs uppercase tracking-[0.3em] text-slate-400">
                  {translate('Venta')}
                </Text>
              </View>
              <View className="mt-2 rounded-2xl border border-slate-100">
                {currencyRows.map((row, index) => (
                  <View
                    key={row.label}
                    className="flex-row items-center px-4 py-3"
                    style={
                      index !== currencyRows.length - 1
                        ? { borderBottomWidth: 1, borderBottomColor: 'rgba(15,23,42,0.08)' }
                        : undefined
                    }>
                    <View className="flex-1">
                      <Text className="text-base font-semibold text-[#111827]">{row.label}</Text>
                      <Text className="text-[11px] text-slate-500">{translate(row.subtitle)}</Text>
                    </View>
                    <Text className="w-20 text-right text-sm text-slate-500">{formatTickerValue(row.buy)}</Text>
                    <Text className="w-20 text-right text-sm text-[#0f172a]">{formatTickerValue(row.sell)}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View>
              <View className="flex-row items-center">
                <Text className="flex-1 text-xs uppercase tracking-[0.3em] text-slate-400">
                  {translate('Metales')}
                </Text>
                <Text className="w-20 text-right text-xs uppercase tracking-[0.3em] text-slate-400">
                  {translate('Compra')}
                </Text>
                <Text className="w-20 text-right text-xs uppercase tracking-[0.3em] text-slate-400">
                  {translate('Venta')}
                </Text>
              </View>
              <View className="mt-2 rounded-2xl border border-slate-100">
                {metalRows.map((row, index) => (
                  <View
                    key={row.label}
                    className="flex-row items-center px-4 py-3"
                    style={
                      index !== metalRows.length - 1
                        ? { borderBottomWidth: 1, borderBottomColor: 'rgba(15,23,42,0.08)' }
                        : undefined
                    }>
                    <View className="flex-1">
                      <Text className="text-base font-semibold text-[#111827]">
                        {translate(row.label)}
                      </Text>
                      <Text className="text-[11px] text-slate-500">{translate(row.subtitle)}</Text>
                    </View>
                    <Text className="w-20 text-right text-sm text-slate-500">{formatTickerValue(row.buy)}</Text>
                    <Text className="w-20 text-right text-sm text-[#0f172a]">{formatTickerValue(row.sell)}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};
