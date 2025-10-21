import * as React from "react";
import {
  Avatar,
  Box,
  Chip,
  Link,
  Skeleton,
  Stack,
  Typography
} from "@mui/material";
import { useTransactionLogsSelection } from "./TransactionLogsSelectionContext";
import { DataTable } from "./DataTable";
export interface Customer {
  customers?: [] | any;
  id?: string;
  reason?: string;
  wallet?: object | any;
  amount?: number;
  type?: string;
  comment?: string;
  created?: string;
  onRowClick?: any;
  client?: object | any;
}
const getInitials = (firstName: string, lastName: string) => {
  const firstInitial = firstName.charAt(0).toUpperCase();
  const lastInitial = lastName.charAt(0).toUpperCase();
  return `${firstInitial}${lastInitial}`;
};

export interface TransactionLogsTableProps {
  rows: Customer;
}
export const TransactionLogsTable = ({ customers, onRowClick }: Customer) => {
  const {
    deselectAll,
    deselectOne,
    selectAll,
    selectOne,
    selected
  } = useTransactionLogsSelection();
  const columns = [
    {
      formatter: (row: Customer): React.JSX.Element => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          {/* <Avatar src={row.avatar} />{' '} */}
          <Avatar
            sx={{
              backgroundColor: "#DCDFE4",
              width: "32.44px",
              height: "32.44px",
              gap: "0px",
              borderRadius: "111.11px "
            }}
          >
            {row.wallet.user.firstName && row.wallet.user.lastName ? (
              <Typography
                variant="body1"
                sx={{
                  color: "#212636",
                  fontFamily: "Inter",
                  fontSize: "13.56px",
                  fontWeight: 600,
                  lineHeight: "22.22px",
                  textAlign: "center"
                }}
              >
                {getInitials(
                  row.wallet.user.firstName,
                  row.wallet.user.lastName
                )}
              </Typography>
            ) : (
              <Typography
                variant="body1"
                sx={{
                  color: "#212636",
                  fontFamily: "Inter",
                  fontSize: "13.56px",
                  fontWeight: 600,
                  lineHeight: "22.22px",
                  textAlign: "center"
                }}
              >
                NA
              </Typography>
            )}
          </Avatar>
          <Typography variant="body1">
            {row.wallet.user.firstName ? (
              <Link
                onClick={row ? onRowClick(row?.wallet?.user?.id) : undefined}
                color="#212636"
                underline="hover"
                sx={{ whiteSpace: "nowrap", cursor: "pointer",fontFamily:"inter" }}
                // variant="body1"
              >
                {row.wallet.user.firstName}&nbsp;
                {row.wallet.user.lastName}
              </Link>
            ) : (
              "N/A"
            )}
          </Typography>
        </Stack>
      ),
      name: "Name",
      width: "Fixed (256px)"
    },
    {
      formatter: (row: Customer): React.JSX.Element => (
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <Typography
            color="text.secondary"
            variant="body2"
            sx={{
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              width: "180px"
            }}
          >
            <Link
              onClick={row ? onRowClick(row?.wallet?.user?.id) : undefined}
              underline="always"
              color="text.secondary"
              sx={{
                fontFamily: "Inter",
                fontSize: "15.56px",
                fontWeight: 400,
                lineHeight: "24.42px",
                textAlign: "left",
                cursor: "pointer"
              }}
            >
              {row?.wallet?.user?.email}
            </Link>
          </Typography>
        </Stack>
      ),
      name: "Email",
      width: "256px"
    },
    {
      formatter: (row: Customer): React.JSX.Element => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center",paddingLeft:"4px" }}>
          <Typography variant="body1" color="#212636">
            {row.wallet.amount}
          </Typography>
        </Stack>
      ),
      name: "Current Balance",
      width: "auto"
    },
    {
      formatter: (row: Customer): React.JSX.Element => {
        return (
          <Chip
            label={row.amount}
            size="small"
            variant="outlined"
            sx={{
              color: row.type === "ADD" ? "#03C73A" : "#FF0000",
              width: "auto",
              height: 21.67,
              padding: "3.33px 1.44px",
              borderRadius: "7.89px",
              font: "inter",
              fontSize: "14.44px",
              alignItems: "center"
            }}
          />
        );
      },
      name: "Transaction Amount",
      width: "auto",
      align: "left"
    },
    {
      formatter: (row: Customer) => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body1"
            color="#212636"
            sx={{
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              width: "250px"
            }}
          >
            {row.reason}
          </Typography>
        </Stack>
      ),
      name: "Reason",
      width: "270px"
    }
  ];

  return (
    <React.Fragment>
      <DataTable<Customer>
        columns={columns}
        onDeselectAll={deselectAll}
        onDeselectOne={(_, row) => {
          deselectOne(row?.wallet?.user?.id);
        }}
        onSelectAll={selectAll}
        onSelectOne={(_, row) => {
          selectOne(row?.wallet?.user?.id);
        }}
        rows={customers}
        selectable
        selected={selected}
      />
      {/* {console.log("new customer",customers)} */}
      {!customers.length ? (
        <Box sx={{ p: 3 }}>
          <Typography
            color="text.secondary"
            sx={{ textAlign: "center" }}
            variant="body1"
          >
            <Box sx={{ width:"full" }}>
              <Skeleton animation="wave" height={40}/>
              <Skeleton animation="wave" height={40}/>
              <Skeleton animation="wave" height={40}/>
            </Box>
            {/* No Customer found */}
          </Typography>
        </Box>
      ) : null}
    </React.Fragment>
  );
};
