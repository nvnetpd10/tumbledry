'use client';
import * as React from 'react';
import TablePagination from '../../../../components/TablePagination/TablePagination';


function noop(): void {
  return undefined;
}

interface CustomersPaginationProps {
  count: number;
  page: number;
  customers:[]|any
}

const numberOfColumns = 7;
export function CustomersPagination({colSpan,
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
  isChecked }: CustomersPaginationProps): React.JSX.Element {
  // You should implement the pagination using a similar logic as the filters.
  // Note that when page change, you should keep the filter search params.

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
