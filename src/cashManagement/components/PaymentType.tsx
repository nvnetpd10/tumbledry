import React from "react";
import { makeStyles } from "@material-ui/core";
import {
  Box,
  Checkbox,
  FormControlLabel,
  Paper,
  Stack,
  styled,
  Typography
} from "@mui/material";
import ButtonMui from "@saleor/components/ButtonMui";
import {
  Plus,
  PlusCircle,
  MinusCircle,
  Printer,
  Money,
  Truck,
  Package
} from "@phosphor-icons/react";
import { DateRange } from "materialui-daterange-picker";
import { useTheme } from "@mui/material/styles";
import DateRangeSelector from "@saleor/components/DateRangeSelector/DateRangeSelector";

const useStyles = makeStyles(
  theme => ({
    tablePagination: {
      "& .MuiTablePagination-selectLabel": {
        fontSize: "13.33px !important",
        color: "rgba(102, 112, 133, 1) !important"
      }
    },
    container: {
      border: "1.11px solid rgba(220, 223, 228, 1)",
      borderRadius: "22px"
    },
    containerBox: {
      padding: "0.5rem 1rem",
      [theme.breakpoints.down("sm")]: {
        padding: "0.5rem"
      }
    },
    userLogs: {
      fontSize: "15.56px",
      color: "rgba(168, 200, 32, 1)",
      [theme.breakpoints.down("sm")]: {
        fontSize: "12px",
        textAlign: "end"
      }
    },
    paymentTypeContainer: {
      justifyContent: "center",
      alignItems: "start",
      gap: "3rem",
      padding: "2rem 0 8rem 0",
      [theme.breakpoints.down("sm")]: {
        flexDirection: "column !important",
        gap: "1rem",
        padding: "2rem 0 2rem 0"
      }
    },
    filterBox: {
      padding: "0.5rem 25px",
      borderTop: "1px solid rgba(220, 223, 228, 1)",
      [theme.breakpoints.down("sm")]: {
        padding: "0.5rem 10px"
      }
    },
    filterButton: {
      backgroundColor: "#FFF !important",
      border: "1px solid rgba(67, 74, 96, 0.5) !important",
      color: "rgba(67, 74, 96, 1) !important"
    },
    dateRangePicker: {},
    datePickerOverlay: {
      position: "absolute",
      display: "flex",
      alignItems: "center",
      marginBottom: "10px",
      flexDirection: "column",
      zIndex: 3,
      [theme.breakpoints.down("sm")]: {
        boxShadow: "5px 5px 2px rgba(67, 74, 96, 0.5)",
        maxHeight: "500px",
        overflowY: "scroll",
        "& [class*='materialui-daterange-picker-makeStyles-header']": {
          padding: "20px 15px"
        },
        "& [class*='materialui-daterange-picker-makeStyles-headerItem']": {
          padding: "0"
        }
      },

      // "& .materialui-daterange-picker-makeStyles-header-4":{
      //  padding:"20px 15px"
      // },

      "& .MuiPaper-elevation5": {
        border: "1px solid rgba(67, 74, 96, 0.5)",
        borderRadius: "8px"
      },

      // Target dynamic classes using attribute selectors
      "& [class*='MuiGrid-wrap-xs-nowrap']": {
        [theme.breakpoints.down("sm")]: {
          flexDirection: "column"
        }
      },
      "& [class*='makeStyles-filled']": {
        backgroundColor: theme.palette.primary.main
      },
      "& [class*='makeStyles-highlighted']": {
        backgroundColor: "rgba(238, 255, 166, 1)"
      },
      "& [class*='MuiListItem-button']:focus": {
        backgroundColor: theme.palette.primary.main
      },
      "& [class*='materialui-daterange-picker-MuiMenu-paper']": {
        maxHeight: "calc(100% - 200px)",
        top: "140px !important"
      },
      "& [class*='materialui-daterange-picker-MuiMenuItem-selected']": {
        backgroundColor: `${theme.palette.primary.main} !important`,
        color: "#FFF !important"
      },
      "& [class*='MuiListItem-root'][class*='MuiListItem-selected']": {
        backgroundColor: `${theme.palette.primary.main} !important`,
        color: "#FFF !important"
      },
      "& [class*='MuiListItem-button']:hover": {
        backgroundColor: `${theme.palette.primary.main} !important`
      }
    }
  }),
  { name: "CashmanagementTableContainer" }
);

const YellowCard = styled(Box)(({ theme }) => ({
  background:
    "linear-gradient(90deg, #fee4a0, #fce095, #f5d573, #f4d370, #debd59, #d6b551)",
  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
  borderRadius: "16px",
  padding: "30px 0 20px 36px",
  color: "#000",
  marginBottom: "20px",
  [theme.breakpoints.down("sm")]: {
    padding: "29px 0"
  }
}));

const PaymentItem = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  margin: "32px 0",
  [theme.breakpoints.down("sm")]: {
    justifyContent: "center"
  }
  //   marginBottom: "32px"
}));

const PaymentType = () => {
  const classes = useStyles();
  const [open, setOpen] = React.useState(false);
  const theme = useTheme();
  const [dateRange, setDateRange] = React.useState<DateRange>({});
  const toggle = () => setOpen(!open);

  const handleDateChange = range => {
    // errors.dateRange = null;
    setDateRange(range);
  };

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
      <Box className={classes.container}>
        <Stack
          direction="row"
          justifyContent={"end"}
          alignItems={"center"}
          className={classes.containerBox}
        >
          <Box>
            <ButtonMui
              buttonType="secondary"
              sx={{
                fontSize: "15.5px",
                height: "40px",
                width: "98px",
                color: "rgba(67, 74, 96, 1)",
                borderColor: "rgba(67, 74, 96, 0.5)",
                backgroundColor: "rgba(99, 91, 255, 0.08)",
                marginRight: 1
              }}
            >
              {" "}
              <Printer size={24} style={{ marginRight: "5px" }} /> Print
            </ButtonMui>
            <ButtonMui
              buttonType="primary"
              sx={{ fontSize: "15.5px", height: "40px", width: "112px" }}
            >
              {" "}
              <Plus size={18} style={{ marginRight: "5px" }} /> Export
            </ButtonMui>
          </Box>
        </Stack>
        <Stack
          className={classes.filterBox}
          direction={"row"}
          justifyContent={"space-between"}
          alignItems={"center"}
          sx={{ borderBottom: "1px solid rgba(220, 223, 228, 1)" }}
        >
          <Box>
            {/* <ButtonMui
              buttonType="secondary"
              className={classes.filterButton}
              onClick={toggle}
              sx={{ fontSize: "15.5px", height: "40px", minWidth: "100px" }}
            >
              {" "}
              {dateRange?.startDate && dateRange?.endDate ? (
                <>
                  <MinusCircle size={22} style={{ marginRight: "8px" }} /> Date:
                  <Typography
                    sx={{
                      fontSize: "15.56px",
                      color: "rgba(168, 200, 32, 1)",
                      marginLeft: "4px"
                    }}
                    variant="body1"
                  >
                    {moment(dateRange?.startDate).format("DD MMM YYYY")} -{" "}
                    {moment(dateRange?.endDate).format("DD MMM YYYY")}
                  </Typography>
                </>
              ) : (
                <>
                  <PlusCircle size={22} style={{ marginRight: "8px" }} /> Date
                </>
              )}
            </ButtonMui> */}
            <DateRangeSelector
              dateRange={dateRange}
              handleDateChange={handleDateChange}
            />
            {/* <Box className={classes.datePickerOverlay}>
               <DateRangePicker
                open={open}
                toggle={toggle}
                wrapperClassName={classes.dateRangePicker}
                onChange={range => setDateRange(range)}
                maxDate={new Date()}
              /> 
            </Box> */}
          </Box>
        </Stack>
        <Stack className={classes.paymentTypeContainer} direction={"row"}>
          <YellowCard
            sx={{
              minWidth: 435,
              [theme.breakpoints.down("sm")]: {
                minWidth: "95%",
                margin: "auto"
              }
            }}
          >
            <PaymentItem>
              <Money size={30} />
              <Typography sx={{ fontSize: 20 }}>
                ADVANCE-CASH: <span style={{ fontWeight: 800 }}>₹210</span>
              </Typography>
            </PaymentItem>
            <PaymentItem>
              <Truck size={30} />
              <Typography sx={{ fontSize: 20 }}>
                DELIVERY-PAYTM: <span style={{ fontWeight: 800 }}>₹210</span>
              </Typography>
            </PaymentItem>
            <PaymentItem>
              <Truck size={30} />
              <Typography sx={{ fontSize: 20 }}>
                DELIVERY-CASH: <span style={{ fontWeight: 800 }}>₹210</span>
              </Typography>
            </PaymentItem>
            <PaymentItem>
              <Package size={30} />
              <Typography sx={{ fontSize: 20 }}>
                PACKAGE-SALE: <span style={{ fontWeight: 800 }}>₹210</span>
              </Typography>
            </PaymentItem>
          </YellowCard>
          <Paper
            variant="outlined"
            sx={{
              borderRadius: "16px",
              maxWidth: 480,
              backgroundColor: "rgba(249, 250, 251, 1)",
              minWidth: 476,
              [theme.breakpoints.down("sm")]: {
                minWidth: "95%",
                margin: "auto"
              }
            }}
          >
            <Typography
              variant="h6"
              sx={{
                backgroundColor: "rgba(252, 188, 12, 0.54)",
                padding: "8px 12px",
                fontSize: "22px",
                fontWeight: 600,
                borderRadius: "16px 16px 0  0"
              }}
            >
              Select Process
            </Typography>
            <Typography
              variant="body2"
              sx={{
                padding: "12px 0 12px 4px",
                fontSize: "15.56px",
                fontWeight: 500,
                marginLeft: "14px"
              }}
            >
              Payment Type
            </Typography>
            <Box
              sx={{
                overflow: "hidden",
                "& .MuiFormControlLabel-root": {
                  paddingLeft: "1rem",
                  height: "50px"
                },
                "& .MuiTypography-body1": {
                  fontSize: "15.56px",
                  color: "rgba(33, 38, 54, 1)"
                }
              }}
            >
              {[
                "Advance-UPI",
                "Advance-Cash",
                "Advance-Cheque/Bank",
                "Advance - Credit Card/Debit Card",
                "Advance - Online Payment",
                "Package - Booking",
                "Advanced - Customer Advance",
                "Delivery-customer Service"
              ].map(label => (
                <FormControlLabel
                  key={label}
                  control={
                    <Checkbox
                      color="primary"
                      sx={{
                        color: "#000",
                        "&  svg": {
                          color: "rgba(102, 112, 133, 1)"
                        }
                      }}
                    />
                  }
                  label={label}
                  sx={{
                    display: "block",
                    borderTop: "1px solid rgba(220, 223, 228, 1)",
                    marginRight: 0
                  }}
                />
              ))}
            </Box>
          </Paper>
        </Stack>
      </Box>
    </>
  );
};

export default PaymentType;
