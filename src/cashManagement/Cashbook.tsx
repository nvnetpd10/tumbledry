import { Typography, Stack, Box } from "@mui/material";
import * as React from "react";
import CashManagementTableContainer from "./components/CashManagementTableContainer";
import {
  cashManagementAdminRows,
  cashManagementRows
} from "./cashManagementJson";
import FilterMultiSelectButton from "../components/FilterMultiSelectButton/FilterMultiSelectButton";
import { Link } from "react-router-dom";
import { parse } from "qs";
import useUser from "@saleor/hooks/useUser.ts";
import { isUserAdmin } from "../misc";

export interface CashManagement {
  date: string;
  opening_balance: number;
  received: number;
  payment: number;
  closing_balance: number;
}

export interface CashManagementAdminType {
  store_name: string;
  opening_balance: number;
  received: number;
  payment: number;
  closing_balance: number;
}

const columns = [
  {
    formatter: (row: CashManagement): React.JSX.Element => (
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
    width: "210px"
  },
  {
    formatter: (row: CashManagement): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.opening_balance.toFixed(2)}
        </Typography>
      </Stack>
    ),
    name: "Opening Balance",
    width: "280px"
  },
  {
    formatter: (row: CashManagement): React.JSX.Element => (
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
    width: "230px"
  },
  {
    formatter: (row: CashManagement): React.JSX.Element => (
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
    width: "190px"
  },
  {
    formatter: (row: CashManagement): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.closing_balance.toFixed(2)}
        </Typography>
      </Stack>
    ),
    name: "Closing Balance",
    width: "200px"
  }
];

const adminColumns = [
  {
    formatter: (row: CashManagementAdminType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", cursor: "pointer" }}
      >
        <Link
          style={{ all: "unset" }}
          to={`/cash-management/detailed-cashbook?role=admin&filter=${row?.store_name}`}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "15.5px", textDecoration: "underline" }}
            marginLeft="5px"
          >
            {row?.store_name}
          </Typography>
        </Link>
      </Stack>
    ),
    name: "Store Name",
    width: "210px"
  },
  {
    formatter: (row: CashManagementAdminType): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.opening_balance.toFixed(2)}
        </Typography>
      </Stack>
    ),
    name: "Opening Balance",
    width: "280px"
  },
  {
    formatter: (row: CashManagementAdminType): React.JSX.Element => (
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
    width: "230px"
  },
  {
    formatter: (row: CashManagementAdminType): React.JSX.Element => (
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
    width: "190px"
  },
  {
    formatter: (row: CashManagementAdminType): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.closing_balance.toFixed(2)}
        </Typography>
      </Stack>
    ),
    name: "Closing Balance",
    width: "200px"
  }
];

const AdminFilter = () => {
  return (
    <Box display={"flex"} flexWrap={"wrap"} gap={"0.5rem"}>
      <FilterMultiSelectButton
        filterKey={"selectRSM"}
        label={"Select RSM"}
        menuItems={[
          "All",
          "RSM - North",
          "RSM - South",
          "RSM - East",
          "Package Online",
          "Advance - Cash",
          "Advance - Online",
          "Order - Package Balance"
        ]}
        setFilterObject={() => {}}
        handleApply={() => {}}
      />
      <FilterMultiSelectButton
        filterKey={"selectTSM"}
        label={"Select TSM"}
        menuItems={[
          "All",
          "RSM - North",
          "RSM - South",
          "RSM - East",
          "Package Online",
          "Advance - Cash",
          "Advance - Online",
          "Order - Package Balance"
        ]}
        setFilterObject={() => {}}
        handleApply={() => {}}
      />
      <FilterMultiSelectButton
        filterKey={"selectStore"}
        label={"Select Store"}
        menuItems={[
          "All",
          "Store A -TS0",
          "Store B -TS1",
          "Store C -TS2",
          "Store D -TS3",
          "Store E -TS4"
        ]}
        setFilterObject={() => {}}
        handleApply={() => {}}
      />
      <FilterMultiSelectButton
        filterKey={"paymentType"}
        label={"Payment Type"}
        menuItems={[
          "All",
          "Delivery - Cash",
          "Delivery - Online",
          "Package - Cash",
          "Package - Online",
          "Advance - Cash",
          "Advance - Online",
          "Order - Package Balance"
        ]}
        setFilterObject={() => {}}
        handleApply={() => {}}
      />
    </Box>
  );
};

const Cashbook = () => {
  const tabs = {
    count: cashManagementAdminRows.length,
    value: "",
    label: "All"
  };
  const { user } = useUser();
  const isAdmin = isUserAdmin(user) || false;
  return (
    <Box
      sx={{ display: "flex", justifyContent: "start", flexDirection: "column" }}
    >
      <Typography
        variant="h2"
        sx={{ fontSize: "32px", fontWeight: 700, marginBottom: 1 }}
      >
        Cash Book
      </Typography>
      {isAdmin ? ( // need to remove this during the role integration
        <CashManagementTableContainer
          rows={cashManagementAdminRows}
          columns={adminColumns}
          enablePrint
          extraFilters={<AdminFilter />}
          tabs={tabs}
        />
      ) : (
        <CashManagementTableContainer
          rows={cashManagementRows}
          columns={columns}
          enablePrint
          tabs={tabs}
        />
      )}
    </Box>
  );
};

export default Cashbook;
