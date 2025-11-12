import React, { createContext, useContext, useMemo, useState } from 'react';

export type Account = {
  id: string;
  alias: string;
  balance: number;
  available: number;
  currency: string;
  lastSync: string;
};

export type TransactionChannel = 'open-finance' | 'mobile' | 'card' | 'internal';

export type TransactionStatus = 'completed' | 'processing' | 'scheduled';

export type TransactionType = 'incoming' | 'outgoing';

export type Transaction = {
  id: string;
  description: string;
  concept: string;
  counterparty: string;
  amount: number;
  type: TransactionType;
  channel: TransactionChannel;
  reference: string;
  status: TransactionStatus;
  date: string;
  origin: string;
};

export type NewTransactionInput = {
  description: string;
  concept: string;
  counterparty: string;
  amount: number;
  type: TransactionType;
  channel: TransactionChannel;
  reference?: string;
  status?: TransactionStatus;
  origin?: string;
};

type SettingsState = {
  realtimeAlerts: boolean;
  biometricRequired: boolean;
  autoSync: boolean;
};

type OpenFinanceStatus = {
  connectedApp: string;
  status: 'synchronized' | 'syncing' | 'attention';
  lastSynced: string;
  institutions: number;
};

type BankingContextValue = {
  accounts: Account[];
  transactions: Transaction[];
  openFinanceStatus: OpenFinanceStatus;
  settings: SettingsState;
  addTransaction: (payload: NewTransactionInput) => void;
  toggleSetting: (key: keyof SettingsState) => void;
};

const BankingContext = createContext<BankingContextValue | undefined>(undefined);

const initialAccounts: Account[] = [
  {
    id: 'green-primary',
    alias: 'Green Debit 2041',
    balance: 28540.35,
    available: 26320.14,
    currency: 'MXN',
    lastSync: '2024-11-30T14:04:00Z',
  },
  {
    id: 'green-savings',
    alias: 'Fondo Green Vision',
    balance: 154320.0,
    available: 154320.0,
    currency: 'MXN',
    lastSync: '2024-11-29T09:10:00Z',
  },
];

const initialTransactions: Transaction[] = [
  {
    id: 'tx-001',
    description: 'Transacción SPEI entrante',
    concept: 'Pago nómina',
    counterparty: 'Avanzia Payroll',
    amount: 18200.0,
    type: 'incoming',
    channel: 'open-finance',
    reference: 'SPEI-09341',
    status: 'completed',
    origin: 'Synapse Open Finance',
    date: '2024-11-29T15:40:00Z',
  },
  {
    id: 'tx-002',
    description: 'Compra con tarjeta',
    concept: 'Cargo en comercio',
    counterparty: 'Green Market',
    amount: 560.5,
    type: 'outgoing',
    channel: 'card',
    reference: 'POS-88941',
    status: 'completed',
    origin: 'GreenBank',
    date: '2024-11-29T12:10:00Z',
  },
  {
    id: 'tx-003',
    description: 'Transferencia móvil enviada',
    concept: 'Pago renta',
    counterparty: 'Mariana Flores',
    amount: 8500,
    type: 'outgoing',
    channel: 'mobile',
    reference: 'GBK-44112',
    status: 'completed',
    origin: 'GreenBank',
    date: '2024-11-28T20:10:00Z',
  },
  {
    id: 'tx-004',
    description: 'Solicitud de fondeo',
    concept: 'Reembolso fintech',
    counterparty: 'Konda Finance',
    amount: 1320.55,
    type: 'incoming',
    channel: 'open-finance',
    reference: 'KONDA-2211',
    status: 'processing',
    origin: 'Synapse Open Finance',
    date: '2024-11-28T18:50:00Z',
  },
];

const initialSettings: SettingsState = {
  realtimeAlerts: true,
  biometricRequired: true,
  autoSync: true,
};

const initialOpenFinance: OpenFinanceStatus = {
  connectedApp: 'Synapse Finance MX',
  status: 'synchronized',
  lastSynced: '2024-11-30T14:20:00Z',
  institutions: 4,
};

export const BankingProvider = ({ children }: { children: React.ReactNode }) => {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [settings, setSettings] = useState(initialSettings);
  const [openFinanceStatus, setOpenFinanceStatus] = useState(initialOpenFinance);

  const addTransaction = (payload: NewTransactionInput) => {
    const timestamp = new Date().toISOString();
    const newTransaction: Transaction = {
      id: `tx-${timestamp}`,
      date: timestamp,
      status: payload.status ?? 'processing',
      origin: payload.origin ?? 'GreenBank',
      reference: payload.reference ?? `GBK-${Math.floor(Math.random() * 100000)}`,
      ...payload,
    };

    setTransactions((prev) => [newTransaction, ...prev]);
    setOpenFinanceStatus((prev) => ({
      ...prev,
      lastSynced: timestamp,
      status: payload.channel === 'open-finance' ? 'synchronized' : prev.status,
    }));
  };

  const toggleSetting = (key: keyof SettingsState) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const value = useMemo(
    () => ({
      accounts: initialAccounts,
      transactions,
      openFinanceStatus,
      settings,
      addTransaction,
      toggleSetting,
    }),
    [transactions, openFinanceStatus, settings]
  );

  return <BankingContext.Provider value={value}>{children}</BankingContext.Provider>;
};

export const useBanking = () => {
  const context = useContext(BankingContext);
  if (!context) {
    throw new Error('useBanking debe usarse dentro de BankingProvider');
  }
  return context;
};
