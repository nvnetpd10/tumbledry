import * as React from 'react';
import { sectionNames,FormattedMessage } from "@saleor/intl";
import {useIntl } from "react-intl";
import { Box, Button, Card, Divider, Stack, Typography,Grid } from '@mui/material';
import { useLocation } from 'react-router-dom';
import { CustomersSelectionProvider, useCustomersSelection } from './CustomersSelectionContext';
import { CustomersFilters } from './CustomersFilters';
import { Filters } from './CustomersFilters';
import { CustomersTable } from './CustomersTable';
import { CustomersPagination } from './CustomersPagination';
import { CustomersNewUI } from '../../../types/CustomersNewUI';
const metadata = { title: `List | Customers | Dashboard ` };
import { Customer } from './CustomersTable';
import TopCards from './TopCards/TopCards';
import TablePagination from '../../../../components/TablePagination/TablePagination';


export const Page = ({ 
    customers,
    settings,
    disabled,
    totalCount,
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
    isChecked,
    initialSearch,
    searchPlaceholder,
    onSearchChange,
    placeholder
    
   }: CustomersNewUI) => {
    // console.log({customers:customers})
    
  const { cashbackExpiry, walletBalance,NoOfOrders,type, sortDir, status } = useExtractSearchParams();

  const sortedCustomers = applySort(customers, sortDir);  
  const filteredCustomers = applyFilters(sortedCustomers, { cashbackExpiry, walletBalance,NoOfOrders,type , status });
  
  const numberOfColumns = 7;


  return (
    <React.Fragment>
      <title>{metadata.title}</title>
      <Box
        sx={{
          maxWidth: 'var(--Content-maxWidth)',
          m: 'var(--Content-margin)',
          p: 'var(--Content-padding)',
          width: 'var(--Content-width)',
        }}
      >
        <Stack spacing={4}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} sx={{ alignItems: 'flex-start' }}>
            <Box sx={{ flex: '1 1 auto' }}>
              <TopCards/>
            </Box>
          </Stack>
          <CustomersSelectionProvider customers={filteredCustomers}>
            <Card style={{marginTop:0, borderRadius:"22.22px"}}>
              <CustomersFilters filters={{ cashbackExpiry, walletBalance,NoOfOrders,type, status,length:totalCount }} initialSearch={initialSearch}
              placeholder={placeholder}
              onSearchChange={onSearchChange}sortDir={sortDir}/>
              <Divider />
              <Box sx={{ overflowX: 'auto' }}>
                <CustomersTable customers={customers} onRowClick={onRowClick}/>
              </Box>
              <Divider />
              {/* <CustomersPagination 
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
              countName={totalCount && "Total logs"} /> */}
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
                {/* {console.log(onUpdateListSettings, "Setting ", settings)} */}
            </Card>
          </CustomersSelectionProvider>
        </Stack>
      </Box>
    </React.Fragment>
  );
}

function useExtractSearchParams(): {
  walletBalance: string | undefined;
  NoOfOrders: string | undefined;
  cashbackExpiry: string | undefined;
  type: string | undefined;
  sortDir: 'asc' | 'desc' | undefined;
  status: string | undefined;
} {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);

  return {
    walletBalance: searchParams.get('walletBalance') || undefined,
    NoOfOrders: searchParams.get('NoOfOrders') || undefined,
    cashbackExpiry: searchParams.get('cashbackExpiry') || undefined,
    type: searchParams.get('type') || undefined,
    sortDir: (searchParams.get('sortDir') || undefined) as 'asc' | 'desc' | undefined,
    status: searchParams.get('status') || undefined,
  };
}
function applySort(row: Customer[], sortDir: 'asc' | 'desc' | undefined): Customer[] {
  return row?.sort((a, b) => {
    if (sortDir === 'asc') {
      return new Date(a?.firstPlacedOrder?.edges[0]?.node?.created).getTime() - new Date(b?.firstPlacedOrder?.edges[0]?.node?.created).getTime();
    }

    return new Date(b?.firstPlacedOrder?.edges[0]?.node?.created).getTime() - new Date(a?.firstPlacedOrder?.edges[0]?.node?.created).getTime();
});
}

function applyFilters(rows: Customer[], filters: Filters): Customer[] {
  return rows?.filter((item) => {
    let isValid = true;

    if (filters.walletBalance) {
      if (typeof item.walletBalance === 'string' && item?.walletBalance) {
        switch (filters.walletBalance) {
          case "Between 50 and 100":
            const balance = parseInt(item?.walletBalance, 10);
            isValid = balance > 50 && balance < 100;
            break;
          default:
            isValid = parseInt(item?.walletBalance, 10) > parseInt(filters.walletBalance, 10);
        }
      } else {
        isValid = false;
      }
    }

    if (filters.NoOfOrders) {
      switch (filters.NoOfOrders) {
        case "1":
          isValid = isValid && item?.orders.totalCount === 1;
          break;
        case "0":
          isValid = isValid && item?.orders.totalCount === 0;
          break;
        default:
          isValid = isValid && item?.orders.totalCount >= parseInt(filters.NoOfOrders, 10);
      }
    }

    // if (filters.cashbackExpiry) {
    //   // Add logic for cashbackExpiry filter
    //   isValid = isValid && /* your condition here */;
    // }

    // if (filters.type) {
    //   // Add logic for type filter
    //   isValid = isValid && /* your condition here */;
    // }

    // if (filters.status) {
    //   isValid = isValid && item.status === filters.status;
    // }

    return isValid;
  });
}
