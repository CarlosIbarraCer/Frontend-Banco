import React, { useMemo, useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { useBanking } from '../contexts/BankingContext';
import { useLanguage } from '../contexts/LanguageContext';
import { formatCurrency } from '../utils/formatters';
import { lightTheme } from '../theme/palette';

const contacts = [
  { name: 'Mariana Flores', bank: 'Citibanamex', alias: 'Renta Loft' },
  { name: 'Konda Finance', bank: 'Open Finance · SPEI', alias: 'Wallet abierta' },
  { name: 'Andrea Luna', bank: 'BBVA', alias: 'Gastos viaje' },
];

type TransferStatus = 'idle' | 'success' | 'error';

export const TransfersScreen = () => {
  const { addTransaction } = useBanking();
  const { translate } = useLanguage();
  const [form, setForm] = useState({
    beneficiary: '',
    bank: '',
    amount: '',
    concept: '',
    reference: '',
  });
  const [status, setStatus] = useState<TransferStatus>('idle');
  const [feedback, setFeedback] = useState('Programa transferencias inmediatas o futuras.');

  const amountNumber = Number(form.amount.replace(',', '.'));
  const isValid = form.beneficiary.length > 2 && amountNumber > 0 && form.concept.length > 2;

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (status !== 'idle') {
      setStatus('idle');
      setFeedback('Programa transferencias inmediatas o futuras.');
    }
  };

  const handlePrefill = (contact: (typeof contacts)[number]) => {
    setForm((prev) => ({
      ...prev,
      beneficiary: contact.name,
      bank: contact.bank,
      concept: prev.concept || 'Transferencia mensual',
    }));
  };

  const handleSubmit = () => {
    if (!isValid) {
      setStatus('error');
      setFeedback('Completa los campos obligatorios para continuar.');
      return;
    }

    addTransaction({
      amount: amountNumber,
      type: 'outgoing',
      description: `Transferencia a ${form.beneficiary}`,
      concept: form.concept,
      counterparty: form.beneficiary,
      channel: form.bank.toLowerCase().includes('open finance') ? 'open-finance' : 'mobile',
      reference: form.reference || undefined,
      status: 'processing',
      origin: 'GreenBank App',
    });

    setStatus('success');
    setFeedback('Transferencia registrada. La verás reflejada en tu actividad.');
    setForm({ beneficiary: '', bank: '', amount: '', concept: '', reference: '' });
  };

  const summary = useMemo(() => {
    if (!amountNumber) return 'Sin monto asignado';
    return translate('Enviarás {{amount}} · cargo inmediato', {
      amount: formatCurrency(amountNumber),
    });
  }, [amountNumber]);

  return (
    <View className="flex-1" style={{ backgroundColor: lightTheme.background }}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 96, paddingTop: 12, paddingHorizontal: 20 }}
        showsVerticalScrollIndicator={false}>
        <View style={{ gap: 32 }}>
          <View style={{ gap: 8 }}>
            <Text className="text-xs uppercase tracking-[0.4em]" style={{ color: lightTheme.textSecondary }}>
              {translate('Transferencias')}
            </Text>
            <Text className="mt-1 text-3xl font-semibold" style={{ color: lightTheme.textPrimary }}>
              {translate('Orquesta tus envíos SPEI')}
            </Text>
            <Text className="mt-2 text-sm" style={{ color: lightTheme.textSecondary }}>
              {translate(
                'Conecta con contactos frecuentes o prepara transferencias para tus flujos en finanzas abiertas.'
              )}
            </Text>
          </View>

          <View
            className="rounded-[36px] bg-white p-6 shadow-sm"
            style={{ borderColor: lightTheme.borderSoft, borderWidth: 1 }}>
            <Text
              className="text-sm font-semibold uppercase tracking-[0.3em]"
              style={{ color: lightTheme.textSecondary }}>
              {translate('Beneficiario')}
            </Text>
            {(
              [
                { key: 'beneficiary', placeholder: translate('Nombre o razón social') },
                { key: 'bank', placeholder: translate('Banco o institución') },
                { key: 'concept', placeholder: translate('Concepto / motivo') },
                { key: 'reference', placeholder: translate('Referencia (opcional)') },
              ] as const
            ).map((field, index) => (
              <TextInput
                key={field.key}
                value={form[field.key]}
                onChangeText={(text) => handleChange(field.key, text)}
                placeholder={field.placeholder}
                placeholderTextColor="#94a3b8"
                className="rounded-2xl border px-4 py-3"
                style={{
                  borderColor: lightTheme.borderSoft,
                  backgroundColor: '#f8fafc',
                  color: lightTheme.textPrimary,
                  marginTop: index === 0 ? 12 : 16,
                }}
              />
            ))}
          </View>

          <View
            className="rounded-[36px] bg-white p-6 shadow-sm"
            style={{ borderColor: lightTheme.borderSoft, borderWidth: 1 }}>
            <Text
              className="text-sm font-semibold uppercase tracking-[0.3em]"
              style={{ color: lightTheme.textSecondary }}>
              {translate('Monto')}
            </Text>
            <TextInput
              value={form.amount}
              onChangeText={(text) => handleChange('amount', text)}
              placeholder="$0.00"
              keyboardType="decimal-pad"
              placeholderTextColor="#94a3b8"
              className="mt-3 rounded-2xl border px-4 py-3 text-2xl font-semibold"
              style={{
                borderColor: lightTheme.borderSoft,
                backgroundColor: '#f8fafc',
                color: lightTheme.textPrimary,
              }}
            />
            <Text className="mt-3 text-sm" style={{ color: lightTheme.textSecondary }}>
              {amountNumber ? summary : translate('Sin monto asignado')}
            </Text>
            <TouchableOpacity
              onPress={handleSubmit}
              disabled={!isValid}
              className={`mt-5 rounded-[28px] px-4 py-4 ${
                isValid ? 'bg-emerald-500' : 'bg-slate-200'
              }`}>
              <Text
                className={`text-center text-base font-semibold ${
                  isValid ? 'text-white' : 'text-slate-500'
                }`}>
                {translate('Programar transferencia')}
              </Text>
            </TouchableOpacity>
            <Text
              className={`mt-3 text-xs ${
                status === 'error' ? 'text-red-500' : status === 'success' ? 'text-emerald-600' : 'text-slate-500'
              }`}>
              {translate(feedback)}
            </Text>
          </View>

          <View
            className="rounded-[32px] bg-white p-5 shadow-sm mb-4"
            style={{ borderColor: lightTheme.borderSoft, borderWidth: 1 }}>
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-xs uppercase tracking-[0.3em] text-emerald-600">
                  {translate('Favoritos')}
                </Text>
                <Text className="text-lg font-semibold" style={{ color: lightTheme.textPrimary }}>
                  {translate('Plantillas recurrentes')}
                </Text>
              </View>
              <Text className="text-xs" style={{ color: lightTheme.textSecondary }}>
                {translate('Toca para precargar')}
              </Text>
            </View>
            <View className="mt-4" style={{ gap: 12 }}>
              {contacts.map((contact) => (
                <TouchableOpacity
                  key={contact.name}
                  onPress={() => handlePrefill(contact)}
                  className="rounded-2xl border p-4"
                  style={{ borderColor: lightTheme.borderSoft, backgroundColor: '#f8fafc' }}>
                  <Text className="text-base font-semibold" style={{ color: lightTheme.textPrimary }}>
                    {contact.name}
                  </Text>
                  <Text className="text-xs" style={{ color: lightTheme.textSecondary }}>
                    {contact.bank}
                  </Text>
                  <Text className="mt-1 text-xs uppercase tracking-[0.3em] text-emerald-600">
                    {contact.alias}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};
