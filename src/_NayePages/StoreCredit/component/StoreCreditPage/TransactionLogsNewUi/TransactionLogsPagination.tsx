
import * as React from 'react';
import TablePagination from '../../../../../components/TablePagination/TablePagination';

function noop(): void {
  return undefined;
}

interface TransactionLogsPaginationProps {
  count: number;
  page: number;
  customers:[]|any
}

const numberOfColumns = 7;
export function TransactionLogsPagination({ colSpan,
  settings,
  disabled,
  credits,
  totalCount,
  customers,
  pageInfo,
  onNextPage,
  onPreviousPage,
  onUpdateListSettings,
  onRowClick,
  onSort,
  toolbar,
  toggle,
  toggleAll,
  selected,
  sort,
  isChecked }: TransactionLogsPaginationProps): React.JSX.Element {

  return (
  
    <TablePagination
    colSpan={numberOfColumns}
    settings={settings}
    hasNextPage={pageInfo && !disabled ? pageInfo.hasNextPage : false}
    onNextPage={onNextPage}
    onUpdateListSettings={onUpdateListSettings}
    hasPreviousPage={
      pageInfo && !disabled ? pageInfo.hasPreviousPage : false
    }
    onPreviousPage={onPreviousPage}
    totalCount={totalCount}
    countName={totalCount && "Total logs"}
  />
  
  );
}
