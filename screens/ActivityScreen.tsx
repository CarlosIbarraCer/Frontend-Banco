import React, { useMemo, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

import {
  TransactionChannel,
  TransactionStatus,
  TransactionType,
  useBanking,
} from '../contexts/BankingContext';
import { useLanguage } from '../contexts/LanguageContext';
import { formatCurrency, formatDateTime, formatShortDate } from '../utils/formatters';
import { lightTheme } from '../theme/palette';

const filters = [
  { key: 'all', label: 'Todo' },
  { key: 'incoming', label: 'Entradas' },
  { key: 'outgoing', label: 'Salidas' },
  { key: 'open-finance', label: 'Finanzas abiertas' },
] as const;

type FilterKey = (typeof filters)[number]['key'];

const channelLabels: Record<TransactionChannel, string> = {
  'open-finance': 'Finanzas abiertas',
  mobile: 'App móvil',
  card: 'Tarjeta',
  internal: 'Movimiento interno',
};

const statusLabels: Record<TransactionStatus, string> = {
  completed: 'Completado',
  processing: 'Procesando',
  scheduled: 'Programado',
};

const typeBadges: Record<TransactionType, string> = {
  incoming: 'Entrada',
  outgoing: 'Salida',
};

export const ActivityScreen = () => {
  const { transactions } = useBanking();
  const { translate } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const filtered = useMemo(() => {
    if (activeFilter === 'all') return transactions;
    if (activeFilter === 'open-finance') {
      return transactions.filter((tx) => tx.channel === 'open-finance');
    }
    return transactions.filter((tx) => tx.type === activeFilter);
  }, [transactions, activeFilter]);

  return (
    <View className="flex-1" style={{ backgroundColor: lightTheme.background }}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 96, paddingTop: 12, paddingHorizontal: 20 }}
        showsVerticalScrollIndicator={false}>
        <View style={{ gap: 32 }}>
          <View style={{ gap: 8 }}>
            <Text className="text-xs uppercase tracking-[0.4em]" style={{ color: lightTheme.textSecondary }}>
              {translate('Actividad')}
            </Text>
            <Text className="mt-1 text-3xl font-semibold" style={{ color: lightTheme.textPrimary }}>
              {translate('Movimientos vinculados')}
            </Text>
            <Text className="mt-2 text-sm" style={{ color: lightTheme.textSecondary }}>
              {translate(
                'Visualiza lo que llega desde finanzas abiertas y mantiene tu saldo sincronizado.'
              )}
            </Text>
          </View>

          <View className="flex-row" style={{ gap: 8 }}>
            {filters.map((filter) => {
              const isActive = activeFilter === filter.key;
              return (
                <TouchableOpacity
                  key={filter.key}
                  onPress={() => setActiveFilter(filter.key)}
                  className="flex-1 rounded-2xl border px-4 py-3 shadow-sm"
                  style={{
                    borderColor: isActive ? lightTheme.accent : lightTheme.borderSoft,
                    backgroundColor: isActive ? lightTheme.accentSoft : lightTheme.surface,
                  }}>
                  <Text
                    className="text-center text-sm font-semibold"
                    style={{ color: isActive ? lightTheme.accentContrast : lightTheme.textSecondary }}>
                    {translate(filter.label)}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={{ gap: 16 }}>
            {filtered.map((tx) => (
              <View
                key={tx.id}
                className="rounded-[30px] border bg-white p-5 shadow-sm"
                style={{ borderColor: lightTheme.borderSoft }}>
                <View className="flex-row items-center justify-between">
                  <View>
                    <Text className="text-sm uppercase tracking-[0.3em]" style={{ color: lightTheme.textSecondary }}>
                      {translate(channelLabels[tx.channel])}
                    </Text>
                    <Text className="text-lg font-semibold mt-1" style={{ color: lightTheme.textPrimary }}>
                      {tx.counterparty}
                    </Text>
                  </View>
                  <View className="items-end">
                    <Text
                      className="text-2xl font-semibold"
                      style={{
                        color:
                          tx.type === 'incoming'
                            ? lightTheme.accentContrast
                            : lightTheme.textPrimary,
                      }}>
                      {tx.type === 'incoming' ? '+' : '-'}
                      {formatCurrency(tx.amount).replace('-', '')}
                    </Text>
                    <Text className="text-xs" style={{ color: lightTheme.textSecondary }}>
                      {translate(statusLabels[tx.status])}
                    </Text>
                  </View>
                </View>
                <View
                  className="mt-4 rounded-2xl border bg-[#f8fafc] p-4"
                  style={{ borderColor: lightTheme.borderSoft }}>
                  <Text className="text-sm" style={{ color: lightTheme.textSecondary }}>
                    {tx.description}
                  </Text>
                  <View className="mt-3 flex-row items-center justify-between">
                    <View>
                      <Text className="text-[11px] uppercase tracking-[0.3em]" style={{ color: lightTheme.textSecondary }}>
                        {translate('Concepto')}
                      </Text>
                      <Text className="text-sm font-semibold" style={{ color: lightTheme.textPrimary }}>
                        {tx.concept}
                      </Text>
                    </View>
                    <View className="items-end">
                      <Text className="text-[11px] uppercase tracking-[0.3em]" style={{ color: lightTheme.textSecondary }}>
                        {translate('Fecha')}
                      </Text>
                      <Text className="text-sm" style={{ color: lightTheme.textSecondary }}>
                        {formatDateTime(tx.date)}
                      </Text>
                    </View>
                  </View>
                  <View className="mt-3 flex-row items-center justify-between">
                    <Text className="text-xs" style={{ color: lightTheme.textSecondary }}>
                      {translate('Ref:')} {tx.reference}
                    </Text>
                    <Text className="text-xs" style={{ color: lightTheme.textSecondary }}>
                      {tx.origin}
                    </Text>
                  </View>
                </View>
              </View>
            ))}
          </View>

          <View
            className="rounded-[32px] border bg-white p-5 shadow-sm mb-4"
            style={{ borderColor: lightTheme.borderSoft }}>
            <Text
              className="text-xs uppercase tracking-[0.4em]"
              style={{ color: lightTheme.accentContrast }}>
              {translate('Resumen semanal')}
            </Text>
            <View className="mt-4 flex-row justify-between">
              <View>
                <Text className="text-3xl font-semibold" style={{ color: lightTheme.accentContrast }}>
                  {formatCurrency(
                    filtered
                      .filter((tx) => tx.type === 'incoming')
                      .reduce((acc, tx) => acc + tx.amount, 0)
                  )}
                </Text>
                <Text className="text-xs" style={{ color: lightTheme.textSecondary }}>
                  {translate('Entrante')}
                </Text>
              </View>
              <View className="items-end">
                <Text className="text-3xl font-semibold" style={{ color: lightTheme.textPrimary }}>
                  {formatCurrency(
                    filtered
                      .filter((tx) => tx.type === 'outgoing')
                      .reduce((acc, tx) => acc + tx.amount, 0)
                  )}
                </Text>
                <Text className="text-xs" style={{ color: lightTheme.textSecondary }}>
                  {translate('Enviado')}
                </Text>
              </View>
            </View>
            <View className="mt-6 flex-row justify-between" style={{ gap: 12 }}>
              {filtered.slice(0, 4).map((tx) => (
                <View
                  key={`${tx.id}-mini`}
                  className="flex-1 rounded-2xl border bg-[#f8fafc] p-3"
                  style={{ borderColor: lightTheme.borderSoft }}>
                  <Text className="text-[11px] uppercase tracking-[0.3em]" style={{ color: lightTheme.textSecondary }}>
                    {translate(typeBadges[tx.type])}
                  </Text>
                  <Text className="mt-2 text-sm font-semibold" numberOfLines={1} style={{ color: lightTheme.textPrimary }}>
                    {tx.counterparty}
                  </Text>
                  <Text className="text-xs" style={{ color: lightTheme.textSecondary }}>
                    {formatShortDate(tx.date)}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};
