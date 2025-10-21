import { Box, Stack, Typography } from "@mui/material";
import React from "react";
import FilterMultiSelectButton from "@saleor/components/FilterMultiSelectButton/FilterMultiSelectButton";
import CashManagementTableContainer from "./CashManagementTableContainer";
import { paymentManagementAdminRows } from "../cashManagementJson";


export interface paymentTypeInterface {
  store_name: string;
  payment_type: string;
  total: string;
}

const adminColumns = [
  {
    formatter: (row: paymentTypeInterface): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{
          alignItems: "center",
          cursor: "pointer",
          justifyContent: "center"
        }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.store_name}
        </Typography>
      </Stack>
    ),
    name: "Store Name",
    width: "auto",
    stylesHead: {
      textAlign: "center"
    }
  },
  {
    formatter: (row: paymentTypeInterface): React.ReactNode => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "center" }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px", textDecoration: "underline" }}
          marginLeft="5px"
        >
          {row?.payment_type}
        </Typography>
      </Stack>
    ),
    name: "Payment Type",
    width: "auto",
    stylesHead: {
      textAlign: "center"
    }
  },
  {
    formatter: (row: paymentTypeInterface): React.ReactNode => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "center" }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.total}
        </Typography>
      </Stack>
    ),
    name: "Total Amount",
    width: "auto",
    stylesHead: {
      textAlign: "center"
    }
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

const PaymentTypeAdmin = () => {

  return (
    <>
      <Typography
        sx={{
          fontSize: 32,
          fontWeight: 700,
          textAlign: "start",
          marginBottom: 1,
          marginLeft: 4
        }}
        variant="h2"
      >
        Payment Type
      </Typography>
      <CashManagementTableContainer
        rows={paymentManagementAdminRows}
        columns={adminColumns}
        extraFilters={<AdminFilter />}
        enablePrint
        tabs={null}
      />
    </>
  );
};

export default PaymentTypeAdmin;
