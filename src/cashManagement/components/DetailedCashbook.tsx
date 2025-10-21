import { Box, Typography } from "@mui/material";
import React from "react";
import CashManagementTableContainer from "./CashManagementTableContainer";
import { detailCashManagementRows } from "../cashManagementJson";
import { Stack } from "@mui/material";
import SearchBarCreateOrder from "../../CreateOrder/SearchBarCreateOrder";
import { makeStyles } from "@material-ui/core";
import useRouter from "use-react-router";
import { parse } from "qs";
import useUser from "@saleor/hooks/useUser.ts";
import { isUserAdmin } from "@saleor/misc";

export interface DetailCashManagement {
  date: string;
  address: string;
  balance: number;
  received: number;
  payment: number;
  user_id: string;
  time_stamp: string;
}

const useStyles = makeStyles(
  theme => ({
    searchBar: {
      maxWidth: 500,
      marginBottom: 10,
      marginLeft: 0,
      "& input": {
        height: "0.8rem"
      }
    }
  }),
  { name: "DetailedCashbook" }
);

const columns = [
  {
    formatter: (row: DetailCashManagement): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.date}
        </Typography>
      </Stack>
    ),
    name: "Date",
    width: "140px"
  },
  {
    formatter: (row: DetailCashManagement): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.address}
        </Typography>
      </Stack>
    ),
    name: "Description",
    width: "224px"
  },
  {
    formatter: (row: DetailCashManagement): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.received.toFixed(2)}
        </Typography>
      </Stack>
    ),
    name: "Received",
    width: "109px"
  },
  {
    formatter: (row: DetailCashManagement): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.payment.toFixed(2)}
        </Typography>
      </Stack>
    ),
    name: "Payment",
    width: "109px"
  },
  {
    formatter: (row: DetailCashManagement): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.balance.toFixed(2)}
        </Typography>
      </Stack>
    ),
    name: "Balance",
    width: "170px"
  },
  {
    formatter: (row: DetailCashManagement): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.user_id}
        </Typography>
      </Stack>
    ),
    name: "User ID",
    width: "140px"
  },
  {
    formatter: (row: DetailCashManagement): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.time_stamp}
        </Typography>
      </Stack>
    ),
    name: "Time Stamp",
    width: "230px"
  }
];
const DetailedCashbook = () => {
  const { location } = useRouter();
  const qs = parse(location.search.substr(1));
  const classes = useStyles();
  const { user } = useUser();
  const isAdmin = isUserAdmin(user) || false;
  const tabs = {
    count: detailCashManagementRows.length,
    value: "",
    label: "All"
  };

  const adminTabs = {
    count: detailCashManagementRows.length,
    value: "",
    label: qs?.filter || "Store A"
  };

  return (
    <Box>
      <Typography
        sx={{
          fontSize: 32,
          fontWeight: 700,
          textAlign: "start",
          marginBottom: 1
        }}
        variant="h2"
      >
        Detailed Cash Book
      </Typography>
      <SearchBarCreateOrder
        handleOnChange={() => {}}
        placeholder="Search here"
        className={classes.searchBar}
      />
      {isAdmin ? (
        <CashManagementTableContainer
          rows={detailCashManagementRows}
          columns={columns}
          enableLogs={true}
          enablePrint={true}
          tabs={adminTabs}
        />
      ) : (
        <CashManagementTableContainer
          rows={detailCashManagementRows}
          columns={columns}
          enableLogs={true}
          enablePrint={true}
          tabs={tabs}
        />
      )}
    </Box>
  );
};

export default DetailedCashbook;
