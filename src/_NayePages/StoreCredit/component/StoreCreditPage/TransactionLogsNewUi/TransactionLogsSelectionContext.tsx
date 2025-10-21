import * as React from 'react';

import { useSelection } from './hooks/useSelection';
import { Selection } from './hooks/useSelection';

// import type { Customer } from './TransactionLogs-table';
import { Customer } from './TransactionLogsTable';

function noop(): void {
  return undefined;
}

export interface TransactionLogsSelectionContextValue extends Selection {}

export const TransactionLogsSelectionContext = React.createContext<TransactionLogsSelectionContextValue>({
  deselectAll: noop,
  deselectOne: noop,
  selectAll: noop,
  selectOne: noop,
  selected: new Set(),
  selectedAny: false,
  selectedAll: false,
});

interface TransactionLogsSelectionProviderProps {
  children: React.ReactNode;
  TransactionLogs: Customer[];
}

export function TransactionLogsSelectionProvider({
  children,
  TransactionLogs = [],
}: TransactionLogsSelectionProviderProps): React.ReactElement {
  const customerIds = React.useMemo(() => TransactionLogs.map((customer) => customer.id), [TransactionLogs]);
  const selection = useSelection(customerIds);

  return (
    <TransactionLogsSelectionContext.Provider value={{ ...selection }}>
      {children}
    </TransactionLogsSelectionContext.Provider>
  );
}

export function useTransactionLogsSelection(): TransactionLogsSelectionContextValue {
  return React.useContext(TransactionLogsSelectionContext);
}
