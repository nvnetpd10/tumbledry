import * as React from "react";
import { sectionNames } from "@saleor/intl";
import { useIntl } from "react-intl";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Plus as PlusIcon } from "@phosphor-icons/react/dist/ssr/Plus";
import FilterBar from "@saleor/components/FilterBar";

import { useLocation } from "react-router-dom";
import {
  TransactionLogsSelectionProvider,
  useTransactionLogsSelection
} from "./TransactionLogsSelectionContext";
import { Summary } from "../../../../home/components/Summary/Summary";
import { Grid } from "@mui/material";
import { ListChecks as ListChecksIcon } from "@phosphor-icons/react/dist/ssr/ListChecks";
import { Users as UsersIcon } from "@phosphor-icons/react/dist/ssr/Users";
import { Warning as WarningIcon } from "@phosphor-icons/react/dist/ssr/Warning";
import { TransactionLogsFilters } from "./TransactionLogsFilters";
import { Filters } from "./TransactionLogsFilters";
// import HeaderNewUi from '../../../../components/HeaderNewUi/HeaderNewUi';
import HeaderNewUi from "../../../../../components/HeaderNewUi/HeaderNewUi";
import { Tiles } from "../Tiles";
import { TransactionLogsTable } from "./TransactionLogsTable";
import { TransactionLogsPagination } from "./TransactionLogsPagination";
import { TransactionLogsNewUI } from "../../../types/StoreCreditWallet";
const metadata = { title: `List | TransactionLogs | Dashboard ` };
import { Customer } from "./TransactionLogsTable";
import TablePagination from "../../../../../components/TablePagination/TablePagination";

export const Page = ({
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
  isChecked
}: TransactionLogsNewUI) => {
  // {  console.log({pageData:customers})}
  const intl = useIntl();
  const {
    NoOfOrders,
    walletBalance,
    comment,
    sortDir,
    status
  } = useExtractSearchParams();
  // const [filterData,setFilterData]=React.useState<Customer[]>(customers);

  const sortedTransactionLogs = applySort(customers || [], sortDir);
  const filteredTransactionLogs = applyFilters(sortedTransactionLogs, {
    NoOfOrders,
    walletBalance,
    comment,
    status
  });

  const numberOfColumns = 7;

  return (
    <React.Fragment>
      <title>{metadata.title}</title>
      <Box>
        <Stack spacing={4}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={3}
            sx={{ alignItems: "flex-start" }}
          >
            <Box sx={{ flex: "1 1 auto" }}>
              <HeaderNewUi
                title={intl.formatMessage(sectionNames.storecredit)}
                description={"View Transaction Logs Details"}
                dropDown="no"
              />

              {/* <Tiles /> */}
            </Box>
          </Stack>
          <TransactionLogsSelectionProvider
            TransactionLogs={filteredTransactionLogs}
          >
            <Card style={{ marginTop: 25, borderRadius: "22.22px" }}>
              {/* <TransactionLogsFilters filters={{ email, comment, status }} sortDir={sortDir} /> */}
              <TransactionLogsFilters
                filters={{
                  NoOfOrders,
                  walletBalance,
                  comment,
                  status,
                  length: totalCount
                }}
                sortDir={sortDir}
              />
              <Divider />
              <Box sx={{ overflowX: "auto" }}>
                <TransactionLogsTable
                  customers={customers || []}
                  onRowClick={onRowClick}
                />
              </Box>
              <Divider />
              {/* <TransactionLogsPagination
                colSpan={numberOfColumns}
                settings={settings}
                hasNextPage={
                  pageInfo && !disabled ? pageInfo.hasNextPage : false
                }
                onNextPage={onNextPage}
                onUpdateListSettings={onUpdateListSettings}
                hasPreviousPage={
                  pageInfo && !disabled ? pageInfo.hasPreviousPage : false
                }
                onPreviousPage={onPreviousPage}
                totalCount={totalCount}
                countName={totalCount && "Total Customers"}
              /> */}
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
            </Card>
          </TransactionLogsSelectionProvider>
        </Stack>
      </Box>
    </React.Fragment>
  );
};

function useExtractSearchParams(): {
  NoOfOrders: string | undefined;
  walletBalance: string | undefined;
  comment: string | undefined;
  sortDir: "asc" | "desc" | undefined;
  status: string | undefined;
} {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);

  return {
    walletBalance: searchParams.get("walletBalance") || undefined,
    NoOfOrders: searchParams.get("NoOfOrders") || undefined,
    comment: searchParams.get("comment") || undefined,
    sortDir: (searchParams.get("sortDir") || undefined) as
      | "asc"
      | "desc"
      | undefined,
    status: searchParams.get("status") || undefined
  };
}

function applySort(
  row: Customer[],
  sortDir: "asc" | "desc" | undefined
): Customer[] {
  return row.sort((a, b) => {
    if (sortDir === "asc") {
      return new Date(a?.created).getTime() - new Date(b?.created).getTime();
    }

    return new Date(b?.created).getTime() - new Date(a?.created).getTime();
  });
}

function applyFilters(rows: Customer[], filters: Filters): Customer[] {
  return rows.filter(item => {
    let isValid = true;

    if (filters.NoOfOrders) {
      switch (filters.NoOfOrders) {
        case "1":
          isValid = isValid && item.amount === 1;
          break;
        case "0":
          isValid = isValid && item.amount === 0;
          break;
        default:
          isValid = isValid && item.amount >= parseInt(filters.NoOfOrders, 10);
      }
    }

    if (filters.walletBalance) {
      if (!item || item.amount <= 0) {
        isValid = false;
      } else if (item.amount) {
        switch (filters.walletBalance) {
          case "Between 50 and 100":
            const balance = item.amount;
            isValid = isValid && balance > 50 && balance < 100;
            break;
          default:
            isValid = isValid && item.amount > parseInt(filters.walletBalance, 10);
        }
      }
    }

    if (filters.comment) {
      isValid = isValid && item.reason?.toLowerCase().includes(filters.comment.toLowerCase());
    }

    // if (filters.status) {
    //   isValid = isValid && item.status === filters.status;
    // }

    return isValid 
  });
}