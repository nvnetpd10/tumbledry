import {
  Typography,
  Box,
  Divider,
  Grid,
  Stack,
  TextField,
  InputAdornment,
  Button
} from "@mui/material";
import React from "react";
import { useTheme } from "@material-ui/core";
import DataTable from "@saleor/components/DataTable/DataTable";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { CalendarBlank, Clock } from "@phosphor-icons/react";
import OrderDetailsSummarySkeleton from "./OrderDetailsSummarySkeleton";
import moment from "moment-timezone";

function formatTimeFromISO(isoString: string, offset?: string): string {
  if (!isoString || typeof isoString !== "string") return "";

  // Handle ISO strings with sub-milliseconds or without
  const parsed = moment(isoString, moment.ISO_8601, true);
  if (!parsed.isValid()) return "";

  // Apply timezone offset if provided
  const time = offset ? parsed.utcOffset(offset) : parsed.local();

  return time.format("h:mm A"); // Example: "7:30 PM"
}

function toTitleCase(str: string): string {
  return str
    .replace(/_/g, " ") // replace underscores with spaces
    .toLowerCase()
    .replace(/\b\w/g, char => char.toUpperCase()); // capitalize each word
}

const InfoBox = ({
  label,
  icon,
  value
}: {
  label: string;
  icon: React.ReactNode;
  value: string;
}) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        border: "1px solid #ccc",
        borderRadius: "10px",
        padding: "10px 16px",
        gap: 1.5,
        width: "100%"
      }}
    >
      <Typography sx={{ fontSize: "0.8rem", fontWeight: 700 }}>
        {label}
      </Typography>
      <Box
        sx={{
          minWidth: "1.3rem",
          display: "flex",
          alignItems: "center",
          minHeight: "1.3rem"
        }}
      >
        {icon}
      </Box>
      <Box
        sx={{
          width: "1px",
          height: "20px",
          backgroundColor: "#ccc"
        }}
      />
      <Typography
        fontWeight={500}
        sx={{ fontSize: "0.8rem" }}
        color="text.secondary"
      >
        {value}
      </Typography>
    </Box>
  );
};

const OrderDetailsSummary = ({
  orderData,
  orderDataLoading,
  orderDataError
}) => {
  const theme = useTheme();
  const dueBalanceColumn = () => {
    const theme = useTheme();
    return [
      {
        formatter: (row): React.ReactNode => (
          <Typography
            variant="body2"
            sx={{
              // fontSize: "0.8rem",
              // fontWeight: "900",
              fontWeight: "bold",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {`${row.label}:`}
          </Typography>
        ),
        border: "unset",
        textAlign: "start",
        stylesHead: {
          display: "none !important"
        },
        stylesBody: {
          padding: "5px 2px !important"
        }
      },
      {
        formatter: (row): React.ReactNode => (
          <Typography
            variant="body2"
            sx={{
              padding: "0 0.5rem",
              fontWeight: "bold"
            }}
            marginLeft="5px"
          >
            {row.value}
          </Typography>
        ),
        // key: "id",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          display: "none !important"
        },
        stylesBody: {
          padding: "5px 2px !important",
          textAlign: "end"
        }
      }
    ];
  };
  const order = orderData?.order[0] || {};

  const summaryData = [
    { label: "Gross", value: order.total.gross.amount || "0" },
    { label: "Net", value: order.totalNetAmount || "0" },
    { label: "Paid", value: order.totalCaptured.amount || "0" },
    { label: "Balance Due", value: order.totalBalance.amount || "0" }
  ];

  return (
    <>
      {orderDataLoading || orderDataError ? (
        <OrderDetailsSummarySkeleton />
      ) : (
        <Stack
          spacing={1}
          sx={{
            background: "#F6F6F6",
            borderRadius: "20px",
            width: "100%",
            height: "100%",
            p: 1.5
          }}
        >
          {/* Heading */}
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography
              sx={{ fontSize: "1.3rem", color: "#E77A50", fontWeight: "bold" }}
            >
              {`#T${atob(order?.id).replace("Order:", "")}`}
            </Typography>
            <Typography
              sx={{ fontSize: "1.3rem", color: "#E77A50", fontWeight: "bold" }}
            >
              {order?.deliveryDate && moment(order?.deliveryDate).isValid()
                ? moment(order?.deliveryDate).format("DD/MM/YY")
                : "NA"}
            </Typography>
          </Box>
          <Divider sx={{ opacity: 0.6 }} />
          {/* User Details */}
          <Box sx={{ display: "flex", flexDirection: "column" }}>
            <Grid container justifyContent={"space-between"}>
              <Grid item xs={5}>
                <Typography
                  sx={{
                    fontFamily: "Poppins",
                    fontWeight: "bold",
                    wordBreak: "break-word"
                  }}
                >
                  {order?.user
                    ? `${order.user.firstName ?? ""} ${order.user.lastName ??
                        ""}`.trim() || "No Name Available"
                    : "No Name Available"}
                </Typography>
              </Grid>
              <Grid item xs={7} textAlign={"end"}>
                <Typography
                  sx={{
                    fontFamily: "Poppins",
                    wordBreak: "break-word"
                  }}
                >
                  {order?.user
                    ? `${order.user.phone ?? ""}`.trim() || "NA"
                    : "NA"}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: "Poppins"
                  }}
                >
                  {order?.user?.addresses
                    ? `${toTitleCase(order.user?.addresses[0].city) ??
                        ""},`.trim() || "No City Available"
                    : "No City Available"}
                </Typography>
              </Grid>
            </Grid>
          </Box>
          {/* Due Balance */}
          <Box>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap"
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontWeight: "bold",
                  fontSize: "1.1rem"
                }}
              >
                Due Balance
              </Typography>
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontWeight: "light",
                  color: "#666666"
                }}
              >
                {order?.deliveryDate && moment(order.created).isValid()
                  ? moment(order.created).format("DD MMMM YYYY")
                  : "No Date Available"}
              </Typography>
            </Box>

            <Box sx={{ background: "white", borderRadius: "10px" }}>
              <DataTable
                rows={summaryData}
                columns={dueBalanceColumn()}
                sorted
                //   sortOrder={sortOrder}
                //   sortOrderBy={sortOrderBy}
                //   handleSortChange={handleListSortChange}
              />
            </Box>
          </Box>
          {/* Extra Details */}
          <Box gap={1} sx={{ display: "flex", flexDirection: "column" }}>
            {/* <TextField
              multiline
              minRows={2}
              maxRows={2}
              placeholder="Add Note"
              InputProps={{
                disableUnderline: true,
                endAdornment: (
                  <InputAdornment position="end">
                    <ButtonMui buttonType="primary" sx={{ fontSize: "0.9rem" }}>
                      Add
                    </ButtonMui>
                  </InputAdornment>
                ),
                sx: {
                  paddingX: 1,
                  fontSize: "14px",
                  borderRadius: "10px",
                  minWidth: "200px",
                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: theme.palette.primary.main // Hover border color
                  },
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                    borderColor: theme.palette.primary.main // Focused border color
                  }
                }
              }}
              fullWidth
            /> */}
            <InfoBox
              label="Delivery Date"
              icon={
                <CalendarBlank
                  style={{ width: "100%", height: "100%" }}
                  size={20}
                />
              }
              value={
                order?.deliveryDate && moment(order?.deliveryDate).isValid()
                  ? moment(order?.deliveryDate).format("DD/MM/YY")
                  : "NA"
              }
            />
            <InfoBox
              label="Time"
              icon={
                <Clock size={20} style={{ width: "100%", height: "100%" }} />
              }
              value={formatTimeFromISO(order?.deliveryDate)}
            />
          </Box>
        </Stack>
      )}
    </>
  );
};

export default OrderDetailsSummary;