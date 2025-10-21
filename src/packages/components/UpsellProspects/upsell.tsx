import { Box, Typography, Stack, Grid, Button } from "@mui/material";
import React, { useState } from "react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import SearchBarMui from "@saleor/components/SearchBarMui";
import FilterSelectMui from "@saleor/components/FilterSelect/CommonFilter";
import { makeStyles } from "@material-ui/core";
import DateRangeSelector from "@saleor/components/DateRangeSelector/DateRangeSelector";
import ExportButton from "@saleor/components/ExportButton/ExportButton";
import DataTable from "@saleor/components/DataTable";
import CustomPagination from "../CustomPagination";
import { globalFonts } from "@saleor/theme";
import useUser from "@saleor/hooks/useUser.ts";
import { isUserAdmin } from "@saleor/misc";
interface upsellProspectsType {
  storeName: string;
  code: string;
  name: string;
  mobile: string | number;
  email: string;
  orderNo: string;
  orderAmount: string;
  dueDate: string;
  lastOrder: string;
}

const rows: upsellProspectsType[] = Array(7).fill({
  storeName: "T11-Delhi",
  code: "Cust2611204",
  name: "Aryan Kumawat",
  mobile: 9689280405,
  email: "hisard41@gmail.com",
  orderNo: "T13720",
  orderAmount: "1000",
  dueDate: "18 May 2025",
  lastOrder: "03 Jun 2025"
});

const useStyles = makeStyles(
  theme => ({
    container: {
      backgroundColor: theme.palette.background.paper,
      height: "100%"
    },
    searchBarWrapper: {
      maxWidth: 300,
      marginRight: theme.spacing(2)
    },
    button: {
      color: "#fff",
      padding: "4px 12px",
      fontSize: "0.875rem"
    }
  }),
  {
    name: "Main"
  }
);
const upsell = () => {
  const { user } = useUser();
  const isAdmin = isUserAdmin(user) || false;
  const [page, setPage] = useState(0);
  const totalPages = 10;
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const classes = useStyles();
  const columns = [
    ...(isAdmin
      ? [
          {
            name: "Store Name",
            width: "120px",
            stylesHead: {
              fontSize: "14px !important",
              fontWeight: 500,
              lineHeigh: "150%",
              letterSpacing: "0%",
              fontFamily: "Poppins",
              paddingTop: 2,
              paddingBottom: 2,
              color: "#000000",
              background: "#F6F6F6"
            },
            formatter: (row: upsellProspectsType) => (
              <Typography
                variant="body2"
                sx={{
                  fontSize: "14px !important",
                  fontWeight: 400,
                  lineHeight: "20px",
                  letterSpacing: "1%",
                  fontFamily: "Poppins",
                  color: "#000000"
                }}
              >
                {row.storeName}
              </Typography>
            )
          }
        ]
      : []),
    {
      name: "Code",
      width: "120px",
      stylesHead: {
        fontSize: "14px !important",
        fontWeight: 500,
        lineHeigh: "150%",
        letterSpacing: "0%",
        fontFamily: "Poppins",
        paddingTop: 2,
        paddingBottom: 2,
        color: "#000000",
        background: "#F6F6F6"
      },
      formatter: (row: upsellProspectsType) => (
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px !important",
            fontWeight: 400,
            lineHeight: "20px",
            letterSpacing: "1%",
            fontFamily: "Poppins",
            color: "#000000"
          }}
        >
          {row.code}
        </Typography>
      )
    },
    {
      name: "Name",
      width: "140px",
      stylesHead: {
        fontSize: "14px !important",
        fontWeight: 500,
        lineHeigh: "150%",
        letterSpacing: "0%",
        fontFamily: "Poppins",
        paddingTop: 2,
        paddingBottom: 2,
        color: "#000000",
        background: "#F6F6F6"
      },
      formatter: (row: upsellProspectsType) => (
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px !important",
            fontWeight: 400,
            lineHeight: "20px",
            letterSpacing: "1%",
            fontFamily: "Poppins",
            color: "#000000"
          }}
        >
          {row.name}
        </Typography>
      )
    },
    {
      name: "Mobile",
      width: "120px",
      stylesHead: {
        fontSize: "14px !important",
        fontWeight: 500,
        lineHeigh: "150%",
        letterSpacing: "0%",
        fontFamily: "Poppins",
        paddingTop: 2,
        paddingBottom: 2,
        color: "#000000",
        background: "#F6F6F6"
      },
      formatter: (row: upsellProspectsType) => (
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px !important",
            fontWeight: 400,
            lineHeight: "20px",
            letterSpacing: "1%",
            fontFamily: "Poppins",
            color: "#000000"
          }}
        >
          {row.mobile}
        </Typography>
      )
    },
    {
      name: "Email",
      width: "180px",
      stylesHead: {
        fontSize: "14px !important",
        fontWeight: 500,
        lineHeigh: "150%",
        letterSpacing: "0%",
        fontFamily: "Poppins",
        paddingTop: 2,
        paddingBottom: 2,
        color: "#000000",
        background: "#F6F6F6"
      },
      formatter: (row: upsellProspectsType) => (
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px !important",
            fontWeight: 400,
            lineHeight: "20px",
            letterSpacing: "1%",
            fontFamily: "Poppins",
            color: "#000000"
          }}
          noWrap
        >
          {row.email}
        </Typography>
      )
    },
    {
      name: "Order no",
      width: "120px",
      stylesHead: {
        fontSize: "14px !important",
        fontWeight: 500,
        lineHeigh: "150%",
        letterSpacing: "0%",
        fontFamily: "Poppins",
        paddingTop: 2,
        paddingBottom: 2,
        color: "#000000",
        background: "#F6F6F6"
      },
      formatter: (row: upsellProspectsType) => (
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px !important",
            fontWeight: 400,
            lineHeight: "20px",
            letterSpacing: "1%",
            fontFamily: "Poppins",
            color: "#000000"
          }}
        >
          {row.orderNo}
        </Typography>
      )
    },
    {
      name: "Order Amount (in ₹)",
      width: "135px",
      stylesHead: {
        fontSize: "14px !important",
        fontWeight: 500,
        lineHeigh: "150%",
        letterSpacing: "0%",
        fontFamily: "Poppins",
        paddingTop: 2,
        paddingBottom: 2,
        color: "#000000",
        background: "#F6F6F6"
      },
      formatter: (row: upsellProspectsType) => (
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px !important",
            fontWeight: 400,
            lineHeight: "20px",
            letterSpacing: "1%",
            fontFamily: "Poppins",
            color: "#000000"
          }}
        >
          {row.orderAmount}
        </Typography>
      )
    },
    {
      name: "Due Date",
      key: "dueDate",
      width: "150px",
      sortIconSpacing: "8px",
      stylesHead: {
        fontSize: "14px !important",
        fontWeight: 500,
        lineHeigh: "150%",
        letterSpacing: "0%",
        fontFamily: "Poppins",
        paddingTop: 2,
        paddingBottom: 2,
        color: "#000000",
        background: "#F6F6F6"
      },
      formatter: (row: upsellProspectsType) => (
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px !important",
            fontWeight: 400,
            lineHeight: "20px",
            letterSpacing: "1%",
            fontFamily: "Poppins",
            color: "#000000"
          }}
        >
          {row.dueDate}
        </Typography>
      )
    },
    {
      name: "Last Order",
      width: "130px",
      stylesHead: {
        fontSize: "14px !important",
        fontWeight: 500,
        lineHeigh: "150%",
        letterSpacing: "0%",
        fontFamily: "Poppins",
        paddingTop: 2,
        paddingBottom: 2,
        color: "#000000",
        background: "#F6F6F6"
      },
      formatter: (row: upsellProspectsType) => (
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px !important",
            fontWeight: 400,
            lineHeight: "20px",
            letterSpacing: "1%",
            fontFamily: "Poppins",
            color: "#000000"
          }}
        >
          {row.lastOrder}
        </Typography>
      )
    }
  ];
  const handleChangePage = (event: unknown, newPage: number) => {
    console.log("page");
  };
  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    console.log("rows per page");
  };
  const filterOptions = [
    { key: "Set Order Count", value: "Order_Count" },
    { key: "Set Order Amount", value: "Order_Amount" },
    { key: "All", value: "All" }
  ];
  const [filterObject, setFilterObject] = useState({
    revenueFilter: "Order_Count",
    customerCountFilter: "Order_Amount",
    inLastFilter: "All"
  });
  const filterItems = React.useMemo(
    () =>
      filterOptions.reduce<Record<string, string>>((acc, o) => {
        acc[o.key] = o.value;
        return acc;
      }, {}),
    [filterOptions]
  );

  const handleDateChange = (range: DateRange) => {
    console.log("Date Selected");
  };
  return (
    <Box gap={2} sx={{ display: "flex", flexDirection: "column" }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap", // ensures responsiveness
          gap: 3
        }}
      >
        {/* Search Bar on the left */}
        <Box sx={{ maxWidth: 420, flex: "1 1 auto" }}>
          <SearchBarMui
            placeholder="Search by name, address or mobile number"
            // handleOnChange={handleSearch}
          />
        </Box>

        {/* Filters on the right */}
        <Box
          sx={{
            display: "flex",
            gap: 1,
            flexWrap: "wrap",
            alignItems: "center"
          }}
        >
          <FilterSelectMui
            items={filterItems}
            value={filterObject.revenueFilter}
            onChange={e =>
              setFilterObject(prev => ({
                ...prev,
                revenueFilter: e.target.value as string
              }))
            }
            sx={{
              height: "44px", // same height
              "& .MuiTypography-root": {
                color: "#444444 !important",
                fontSize: "12px",
                fontWeight: 600,
                marginTop: "3px"
              },
              "& .MuiOutlinedInput-notchedOutline": {
                border: "1px solid #000000 !important",
                borderRadius: "0.7rem"
              },
              "& .MuiOutlinedInput-input": { padding: "8px 14px" }
            }}
          />
          <FilterSelectMui
            label="In last"
            items={filterItems}
            value={filterObject.inLastFilter}
            onChange={e =>
              setFilterObject(prev => ({
                ...prev,
                inLastFilter: e.target.value as string
              }))
            }
            sx={{
              height: "44px", // same height
              "& .MuiTypography-root": {
                color: "#444444 !important",
                fontSize: "12px",
                fontWeight: 600,
                marginTop: "3px"
              },
              "& .MuiOutlinedInput-notchedOutline": {
                border: "1px solid #000000 !important",
                borderRadius: "0.7rem"
              },
              "& .MuiOutlinedInput-input": { padding: "8px 14px" }
            }}
          />
          <FilterSelectMui
            items={filterItems}
            value={filterObject.customerCountFilter}
            onChange={e =>
              setFilterObject(prev => ({
                ...prev,
                customerCountFilter: e.target.value as string
              }))
            }
            sx={{
              height: "44px", // same height
              "& .MuiTypography-root": {
                color: "#444444 !important",
                fontSize: "12px",
                fontWeight: 600,
                marginTop: "3px"
              },
              "& .MuiOutlinedInput-notchedOutline": {
                border: "1px solid #000000 !important",
                borderRadius: "0.7rem"
              },
              "& .MuiOutlinedInput-input": { padding: "8px 14px" }
            }}
          />

          <DateRangeSelector
            sx={{
              height: "43px",
              padding: "6px",
              borderColor: "#000 !important",
              borderWidth: "1px !important",
              borderRadius: "0.8rem !important"
            }}
            customProps={{
              sx: {
                fontSize: "12px !important",
                color: "#000 !important",
                fontWeight: 700,
                fontFamily: `${globalFonts.poppins} !important`
              },
              labelAfterSelectionTextStyle: {
                fontSize: "12px !important",
                color: "#000 !important",
                fontWeight: 700,
                fontFamily: `${globalFonts.poppins} !important`
              },
              labelTextStyle: {
                fontSize: "12px !important",
                color: "#000 !important",
                fontWeight: 600,
                fontFamily: `${globalFonts.poppins} !important`
              },
              startDateFormat: "DD MMM YY",
              endDateFormat: "DD MMM YY"
            }}
            handleDateChange={handleDateChange}
          />

          <ExportButton
            isIcon={false}
            buttonLabel="Export to Excel"
            sx={{
              fontSize: "12px",
              height: "43px",
              fontWeight: 600,
              width: "125px",
              background: "rgba(231, 122, 80, 0.1)",
              border: "1px solid rgba(231, 122, 80, 1)",
              borderRadius: "0.7rem",
              color: "rgba(231, 122, 80, 1)",
              "&:hover": {
                background: "rgba(231, 122, 80, 0.1)",
                border: "1px solid rgba(231, 122, 80, 1)",
                borderRadius: "0.7rem",
                color: "rgba(231, 122, 80, 1)"
              }
            }}
          />
        </Box>
      </Box>
      <Typography fontFamily="Poppins" mt={1} fontWeight={600} color="black">
        Undelivered order greater than 800 values and not on package{" "}
      </Typography>
      <DataTable
        newTable
        rows={rows}
        columns={columns}
        sx={{
          border: theme => `1px solid ${theme.palette.grey[300]}`,
          borderRadius: "16px",
          "&::-webkit-scrollbar": {
            height: 8
          }
        }}
        sorted={true}
      />
      <CustomPagination
        count={totalPages}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Box>
  );
};
export default upsell;
