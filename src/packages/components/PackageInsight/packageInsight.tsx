import { Box, Typography, Stack, Grid, Button } from "@mui/material";
import React, { useState } from "react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import DateRangeSelector from "@saleor/components/DateRangeSelector/DateRangeSelector";
import ExportButton from "@saleor/components/ExportButton/ExportButton";
import DataTable from "@saleor/components/DataTable";
import CustomPagination from "../CustomPagination";
import { SlidersHorizontal } from "@phosphor-icons/react";
import definedRanges from "../../utils";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import InputTextMui from "@saleor/components/InputTextMui";
import CustomSelectNew from "@saleor/components/CustomSelect/CustomSelectNew";
import { globalFonts } from "@saleor/theme";
import useUser from "@saleor/hooks/useUser.ts";
import { isUserAdmin } from "@saleor/misc";
interface PackageInsight {
  storeName: string;
  code: string;
  name: string;
  mobile: string | number;
  package: string;
  enrollment: string;
  expiry: string;
  staff: string;
  sale: string | number;
  recharge: string | number;
  saleRechargeOn: string;
  balance: string | number;
  lastOrder: string;
}

const rows: PackageInsight[] = Array(7).fill({
  storeName: "T11-Delhi",
  code: "Cust2611204",
  name: "Aryan Kumawat",
  mobile: 9689280405,
  package: "Tumbledry Rs 2,000 Pro PackageTest",
  enrollment: "04 Jun 2025",
  expiry: "Unlimited",
  staff: "John Doe",
  sale: 1000,
  recharge: 500,
  saleRechargeOn: "01 Jul 2025",
  balance: 200,
  lastOrder: "05 Jun 2025"
});
const headerStyles = {
  fontSize: "14px !important",
  fontWeight: 500,
  lineHeigh: "150%",
  letterSpacing: "0%",
  fontFamily: "Poppins",
  paddingTop: 2,
  paddingBottom: 2,
  color: "#000000",
  background: "#F6F6F6"
};

const packageInsight = () => {
  const { user } = useUser();
  const isAdmin = isUserAdmin(user) || false;
  const [dateRange, setDateRange] = useState({});
  const [page, setPage] = useState(0);
  const totalPages = 10;
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [filterDialogOpen, setFilterDialogOpen] = useState(false);
  const handleChangePage = (event: unknown, newPage: number) => {
    console.log("page");
  };
  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    console.log("rows per page");
  };
  const handleDateRangeChange = range => setDateRange(range);
  const columns = [
    ...(isAdmin
      ? [
          {
            name: "Store Name",
            width: "120px",
            stylesHead: headerStyles,
            formatter: (row: PackageInsight) => (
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
      key: "code",
      width: "110px",
      stylesHead: headerStyles,
      formatter: (row: PackageInsight) => (
        <Typography
          variant="body2"
          fontSize={14}
          sx={{
            fontSize: "14px !important",
            fontWeight: 400,
            lineHeigh: "20px",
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
      name: "Customer Name",
      width: "140px",
      sortIconSpacing: "20px",
      stylesHead: headerStyles,
      formatter: (row: PackageInsight) => (
        <Typography
          variant="body2"
          fontSize={14}
          sx={{
            fontSize: "14px !important",
            fontWeight: 400,
            lineHeigh: "20px",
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
      stylesHead: headerStyles,
      formatter: (row: PackageInsight) => (
        <Typography
          variant="body2"
          fontSize={14}
          sx={{
            fontSize: "14px !important",
            fontWeight: 400,
            lineHeigh: "20px",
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
      name: "Package",
      width: "220px",
      stylesHead: headerStyles,
      formatter: (row: PackageInsight) => (
        <Typography
          variant="body2"
          fontSize={14}
          sx={{
            fontSize: "14px !important",
            fontWeight: 600,
            lineHeigh: "20px",
            letterSpacing: "1%",
            fontFamily: "Poppins",
            textDecoration: "underline",
            style: "solid",
            offset: "0%",
            thickness: "0%",
            cursor: "pointer",
            color: "#000000"
          }}
        >
          {row.package}
        </Typography>
      )
    },
    {
      name: "Enrollment",
      key: "enrollment",
      width: "120px",
      stylesHead: headerStyles,
      formatter: (row: PackageInsight) => (
        <Typography
          variant="body2"
          fontSize={14}
          sx={{
            fontSize: "14px !important",
            fontWeight: 400,
            lineHeigh: "20px",
            letterSpacing: "1%",
            fontFamily: "Poppins",
            color: "#000000"
          }}
        >
          {row.enrollment}
        </Typography>
      )
    },
    {
      name: "Expiry",
      width: "100px",
      stylesHead: headerStyles,
      formatter: (row: PackageInsight) => (
        <Typography
          variant="body2"
          fontSize={14}
          sx={{
            fontSize: "14px !important",
            fontWeight: 400,
            lineHeigh: "20px",
            letterSpacing: "1%",
            fontFamily: "Poppins",
            color: "#000000"
          }}
        >
          {row.expiry}
        </Typography>
      )
    },
    {
      name: "Staff",
      width: "100px",
      stylesHead: headerStyles,
      formatter: (row: PackageInsight) => (
        <Typography
          variant="body2"
          fontSize={14}
          sx={{
            fontSize: "14px !important",
            fontWeight: 400,
            lineHeigh: "20px",
            letterSpacing: "1%",
            fontFamily: "Poppins",
            color: "#000000"
          }}
        >
          {row.staff}
        </Typography>
      )
    },
    {
      name: "Sale",
      width: "100px",
      stylesHead: headerStyles,
      formatter: (row: PackageInsight) => (
        <Typography
          variant="body2"
          fontSize={14}
          sx={{
            fontSize: "14px !important",
            fontWeight: 400,
            lineHeigh: "20px",
            letterSpacing: "1%",
            fontFamily: "Poppins",
            color: "#000000"
          }}
        >
          {row.sale}
        </Typography>
      )
    },
    {
      name: "Recharge",
      width: "120px",
      stylesHead: headerStyles,
      formatter: (row: PackageInsight) => (
        <Typography
          variant="body2"
          fontSize={14}
          sx={{
            fontSize: "14px !important",
            fontWeight: 400,
            lineHeigh: "20px",
            letterSpacing: "1%",
            fontFamily: "Poppins",
            color: "#000000"
          }}
        >
          {row.recharge}
        </Typography>
      )
    },
    {
      name: "Sale Recharge On",
      key: "saleRechargeOn",
      width: "200px",
      stylesHead: headerStyles,
      formatter: (row: PackageInsight) => (
        <Typography
          variant="body2"
          fontSize={14}
          sx={{
            fontSize: "14px !important",
            fontWeight: 400,
            lineHeigh: "20px",
            letterSpacing: "1%",
            fontFamily: "Poppins",
            color: "#000000"
          }}
        >
          {row.saleRechargeOn}
        </Typography>
      )
    },
    {
      name: "Balance",
      width: "110px",
      stylesHead: headerStyles,
      formatter: (row: PackageInsight) => (
        <Typography
          variant="body2"
          fontSize={14}
          sx={{
            fontSize: "14px !important",
            fontWeight: 400,
            lineHeigh: "20px",
            letterSpacing: "1%",
            fontFamily: "Poppins",
            color: "#000000"
          }}
        >
          {row.balance}
        </Typography>
      )
    },
    {
      name: "Last Order",
      width: "120px",
      stylesHead: headerStyles,
      formatter: (row: PackageInsight) => (
        <Typography
          variant="body2"
          fontSize={14}
          sx={{
            fontSize: "14px !important",
            fontWeight: 400,
            lineHeigh: "20px",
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
  const [filter, setFilter] = useState({
    name: "Ali",
    activeExpired: "Active",
    package: "",
    staff: "All",
    expiringOn: "This Week",
    orderNotPlaced: "7 Days",
    saleRecharge: "",
    inLast: "",
    balanceLessThan: "l"
  });
  const handleChange = (field: string, value: any) => {
    setFilter(prev => ({
      ...prev,
      [field]: value
    }));
  };
  return (
    <Box gap={2} sx={{ display: "flex", flexDirection: "column" }}>
      <Stack
        direction="row"
        spacing={2}
        alignItems="center"
        justifyContent="end"
      >
        <Button
          sx={{
            border: "1px solid #000000",
            padding: "10px",
            borderRadius: "12px",
            alignItems: "center",
            display: "flex",
            height: "44px",
            color: "#444444",
            gap: "3px",
            cursor: "pointer",
            fontSize: "12px",
            fontFamily: "poppins",
            textTransform: "none"
          }}
          onClick={() => setFilterDialogOpen(true)}
        >
          <Typography
            fontSize={12}
            fontFamily="poppins"
            fontWeight={600}
            sx={{ lineHeight: "140%", letterSpacing: "0%" }}
          >
            Filters
          </Typography>
          <SlidersHorizontal size={24} />
        </Button>
        <DateRangeSelector
          sx={{
            height: "40px",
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
          dateRange={dateRange}
          handleDateChange={handleDateRangeChange}
          definedRanges={definedRanges}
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
      </Stack>
      <CustomDialogMui
        open={filterDialogOpen}
        handleClose={() => setFilterDialogOpen(false)}
        title={
          <Typography variant="h6" fontWeight={600}>
            Filters
          </Typography>
        }
        sx={{
          "& .MuiPaper-root": {
            borderRadius: "24px", // 👈 applies to dialog edges
            width: "800px",
            maxWidth: "90vw" // responsive cap
          },
          "& .MuiDialogContent-root": {
            maxHeight: "fit-content",
            overflowY: "auto"
          }
        }}
      >
        <Grid container spacing={2}>
          {/* Customer Name */}
          <Grid item xs={12} md={6}>
            <InputTextMui
              name="customerName"
              label="Customer Name"
              placeholder="--"
              fullWidth
              value={filter.name}
              onChange={e => handleChange("name", e.target.value)}
              labelProps={{
                color: "#323130",
                mb: "8px"
              }}
              sx={{
                color: "#000",
                border: "1px solid #D1D1D1"
              }}
              InputProps={{
                sx: {
                  "& .MuiOutlinedInput-notchedOutline": {
                    border: "1px solid #D1D1D1"
                  }
                }
              }}
            />
          </Grid>

          {/* Active vs Expired */}
          <Grid item xs={12} md={6}>
            <Typography mb={0.8} sx={{ fontWeight: 500 }}>
              Active vs Expired
            </Typography>
            <CustomSelectNew
              fullWidth
              isRadio
              value={filter.activeExpired}
              handleChange={e => handleChange("activeExpired", e.target.value)}
              options={[
                { key: "Active", value: "Active" },
                { key: "Expired", value: "Expired" }
              ]}
            />
          </Grid>

          {/* Package */}
          <Grid item xs={12} md={6}>
            <Typography mb={0.8} sx={{ fontWeight: 500 }}>
              Package
            </Typography>
            <CustomSelectNew
              fullWidth
              isRadio
              searchable
              inputLabel="All"
              value={
                filter.package
                  ? { key: filter.package, value: filter.package }
                  : null
              }
              handleChange={val => handleChange("package", val?.value ?? "")}
              options={[
                { key: "2000", value: "2000" },
                { key: "5000", value: "5000" },
                { key: "10000", value: "10000" }
              ]}
            />
          </Grid>

          {/* Staff */}
          <Grid item xs={12} md={6}>
            <Typography mb={0.8} sx={{ fontWeight: 500 }}>
              Staff
            </Typography>
            <CustomSelectNew
              searchable
              isRadio
              value={
                Array.isArray(filter.staff)
                  ? filter.staff.map(staff => ({ key: staff, value: staff }))
                  : [{ key: filter.staff, value: filter.staff }]
              }
              handleChange={e => handleChange("staff", e.target.value)}
              options={[
                { key: "All", value: "All" },
                { key: "Employee1", value: "Employee1" },
                { key: "Employee2", value: "Employee2" }
              ]}
            />
          </Grid>

          {/* Expiring On */}
          <Grid item xs={12} md={6}>
            <Typography mb={0.8} sx={{ fontWeight: 500 }}>
              Expiring on
            </Typography>
            <CustomSelectNew
              fullWidth
              isRadio
              value={filter.expiringOn}
              handleChange={e => handleChange("expiringOn", e.target.value)}
              options={[
                { key: "All", value: "All" },
                { key: "Today", value: "Today" },
                { key: "This Week", value: "This Week" },
                { key: "Next Week", value: "Next Week" },
                { key: "This Month", value: "This Month" },
                { key: "Next Month", value: "Next Month" }
              ]}
            />{" "}
          </Grid>

          {/* Order Not Placed */}
          <Grid item xs={12} md={6}>
            <Typography mb={0.8} sx={{ fontWeight: 500 }}>
              Order not placed in last
            </Typography>
            <CustomSelectNew
              fullWidth
              isRadio
              value={filter.orderNotPlaced}
              handleChange={e => handleChange("orderNotPlaced", e.target.value)}
              options={[
                { key: "7 Days", value: "7 Days" },
                { key: "15 Days", value: "15 Days" },
                { key: "30 Days", value: "30 Days" },
                { key: "60 Days", value: "60 Days" },
                { key: "90 Days", value: "90 Days" }
              ]}
            />{" "}
          </Grid>

          {/* Sale vs Recharge */}
          <Grid item xs={12} md={6}>
            <Typography mb={0.8} sx={{ fontWeight: 500 }}>
              Sale vs Recharge
            </Typography>
            <CustomSelectNew
              fullWidth
              isRadio
              inputLabel="All"
              value={filter.saleRecharge}
              handleChange={e => handleChange("saleRecharge", e.target.value)}
              options={[
                { key: "Today", value: "Today" },
                { key: "This Week", value: "This Week" },
                { key: "Next Week", value: "Next Week" },
                { key: "This Month", value: "This Month" },
                { key: "Next Month", value: "Next Month" }
              ]}
            />
          </Grid>

          {/* In Last */}
          <Grid item xs={12} md={6}>
            <Typography mb={0.8} sx={{ fontWeight: 500 }}>
              In Last
            </Typography>
            <CustomSelectNew
              fullWidth
              isRadio
              value={filter.inLast}
              handleChange={e => handleChange("inLast", e.target.value)}
              options={[
                { key: "7 Days", value: "7 Days" },
                { key: "15 Days", value: "15 Days" },
                { key: "30 Days", value: "30 Days" },
                { key: "60 Days", value: "60 Days" },
                { key: "90 Days", value: "90 Days" }
              ]}
            />
          </Grid>

          {/* Balance is less than */}
          <Grid item xs={12}>
            <InputTextMui
              name="balance"
              label="Balance is less than"
              placeholder="--"
              fullWidth
              valueType="number-positive-no-decimal"
              value={filter.balanceLessThan}
              onChange={e => handleChange("balanceLessThan", e.target.value)}
              labelProps={{
                color: "#323130",
                mb: "8px"
              }}
              sx={{
                color: "#000",
                border: "1px solid #D1D1D1"
              }}
              InputProps={{
                sx: {
                  "& .MuiOutlinedInput-notchedOutline": {
                    border: "1px solid #D1D1D1"
                  }
                }
              }}
            />
          </Grid>

          {/* Buttons */}
          <Grid item xs={12}>
            <Box display="flex" justifyContent="space-between" mt={2}>
              <ButtonMui
                variant="outlined"
                buttonType="secondary"
                sx={{
                  flex: 1,
                  mr: 1,
                  borderRadius: "12px",
                  height: "48px",
                  background: "white"
                }}
              >
                Clear
              </ButtonMui>
              <ButtonMui
                buttonType="primary"
                sx={{ flex: 1, ml: 1, borderRadius: "12px", height: "48px" }}
              >
                Apply
              </ButtonMui>
            </Box>
          </Grid>
        </Grid>
      </CustomDialogMui>

      <DataTable
        newTable
        rows={rows}
        columns={columns}
        sx={{
          border: theme => `1px solid ${theme.palette.grey[300]}`,
          borderRadius: "0px",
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

export default packageInsight;
