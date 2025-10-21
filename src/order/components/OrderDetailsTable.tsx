import { Typography, Stack, Box, Checkbox } from "@mui/material";
import React from "react";
import { useTheme } from "@material-ui/core";
import moment from "moment-timezone";
import DataTable from "@saleor/components/DataTable/DataTable";
import TablePagination from "@mui/material/TablePagination";
import NoResultsFoundBox from "@saleor/components/NoResultsFoundBox";
import { OrderStatus } from "@saleor/types/globalTypes";
import TableSkeleton from "@saleor/components/TableSkeleton";
import tempImage from "../temp/Frame 2147225781.png";

function toTitleCase(str: string): string {
  return str
    .replace(/_/g, " ") // replace underscores with spaces
    .toLowerCase()
    .replace(/\b\w/g, char => char.toUpperCase()); // capitalize each word
}

const OrderDetailsTable = ({
  orderData,
  orderDataLoading,
  selectedLines,
  setSelectedLines
}) => {
  const orderLines = orderData?.order[0]?.lines || [];

  const orderDetailsColumn = () => {
    const theme = useTheme();
    return [
      {
        formatter: (row): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Checkbox
              color="primary"
              checked={selectedLines.includes(row?.id)}
              onChange={event => {
                event.stopPropagation();
                if (event.target.checked) {
                  setSelectedLines(prev => [...prev, row?.id]);
                } else {
                  setSelectedLines(prev => prev?.filter(id => id !== row?.id));
                }
              }}
              sx={{
                "& .MuiSvgIcon-root": {
                  color: "rgba(102, 112, 133, 1)" // light gray
                },
                "&.Mui-checked .MuiSvgIcon-root": {
                  color: theme.palette.primary.main
                }
              }}
            />
          </Stack>
        ),
        name: (
          <Checkbox
            color="primary"
            checked={selectedLines.length === orderLines.length}
            onChange={event => {
              if (event.target.checked) {
                setSelectedLines(orderLines.map(line => line.id));
              } else {
                setSelectedLines([]);
              }
            }}
            sx={{
              "& .MuiSvgIcon-root": {
                // Unchecked state icon color (border)
                color: "rgba(102, 112, 133, 1)" // light gray
              },
              "&.Mui-checked .MuiSvgIcon-root": {
                // Checked state icon color (border and fill)
                color: theme.palette.primary.main
              }
            }}
          />
        ),
        width: "50px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          // border: "1.5px solid rgba(220, 223, 228, 1)",
          textAlign: "center !important",
          // fontSize: "0.688rem !important",
          padding: "0px !important",
          background: "#F6F6F6"
        },
        stylesBody: {
          // border: "1.5px solid rgba(220, 223, 228, 1)",
          background: "rgba(249, 250, 251, 1)",
          border: `1px solid ${theme.palette.grey[200]}`
        }
      },
      {
        formatter: (row): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                display: "flex",
                fontWeight: "bold",
                justifyContent: "center",
                alignItems: "center",
                gap: 1,
                // fontSize: "0.9rem",
                // fontWeight: "900",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              <Box
                sx={{
                  width: "2.2rem",
                  height: "2rem"
                }}
              >
                <img
                  src={row.thumbnail.url}
                  alt={row.thumbnail.alt}
                  width={"100%"}
                  height={"100%"}
                />
              </Box>
              {`T${atob(orderData?.order[0]?.id).replace("Order:", "")}`}
            </Typography>
          </Stack>
        ),
        name: "Order ID",
        width: "150px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: "#F6F6F6",
          py: "1rem"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,
          // padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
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
              {row?.productName || "NA"}
            </Typography>
          </Stack>
        ),
        name: "Garment",
        width: "100px",
        // key: "id",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: "#F6F6F6",
          py: "1rem"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                padding: "0 0.5rem",
                fontWeight: "bold"
              }}
              marginLeft="5px"
            >
              NA
            </Typography>
          </Stack>
        ),
        name: "Barcode",
        width: "100px",
        // key: "id",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: "#F6F6F6",
          py: "1rem"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row, index): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                // fontSize: "0.8rem",
                // fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {orderData?.order[0].service.name || "NA"}
            </Typography>
          </Stack>
        ),
        name: "Service",
        width: "120px",
        border: "unset",
        // key: "date",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.8rem !important",

          fontWeight: "bold",

          // border: `1px solid ${theme.palette.grey[200]}`,

          // paddingTop: "20px !important",
          // paddingBottom: "20px !important",

          background: "#F6F6F6"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,

          // padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row, index): React.ReactNode => {
          const STATUS_STYLES = {
            [OrderStatus.PARTIALLY_DELIVERED]: {
              border: "1px solid lightgreen",
              background: "#E0FAE2"
            },
            [OrderStatus.AT_WORKSHOP]: {
              border: "1px solid #CC8725",
              background: "#FEF7ED"
            },
            [OrderStatus.IN_PROCESS]: {
              border: "1px solid #CC8725",
              background: "#FEF7ED"
            },
            [OrderStatus.READY]: {
              border: "1px solid #2782C9",
              background: "#EFF8FF"
            },
            [OrderStatus.PARTIALLY_READY]: {
              border: "1px solid #2782C9",
              background: "#EFF8FF"
            },
            [OrderStatus.DELIVERED]: {
              border: "1px solid #23C15B",
              background: "#EFFDF4"
            },
            [OrderStatus.CANCELED]: {
              border: "1px solid #B93A1E",
              background: "#FEF0ED"
            }
          };
          const { border = "2px solid green", background = "transparent" } =
            STATUS_STYLES[row.status] || {};
          return (
            <Stack
              direction="row"
              minWidth={"7rem"}
              spacing={2}
              sx={{ alignItems: "center", justifyContent: "center", px: 2 }}
            >
              <Typography
                variant="body2"
                sx={{
                  fontSize: "0.8rem",
                  fontWeight: "600",
                  padding: "0 0.5rem",
                  fontFamily: "Poppins",
                  p: "5px 10px",
                  border,
                  width: "100%",
                  background,
                  borderRadius: "10px",
                  textAlign: "start",
                  textWrap: "nowrap"
                }}
                marginLeft="5px"
              >
                {toTitleCase(row.status)}
              </Typography>
            </Stack>
          );
        },
        name: "Status",
        width: "120px",
        border: "unset",
        // key: "date",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.8rem !important",

          fontWeight: "bold",

          // paddingTop: "20px !important",
          // paddingBottom: "20px !important",

          background: "#F6F6F6"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,

          // padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                padding: "0 0.5rem",
                marginLeft: "5px"
              }}
            >
              {row?.deliveryDate && moment(row.readyOn).isValid()
                ? moment(row.readyOn).format("DD/MM/YY")
                : "NA"}
            </Typography>
          </Stack>
        ),
        name: "Ready On",
        width: "120px",
        border: "unset",
        // key: "date",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.8rem !important",

          fontWeight: "bold",

          // paddingTop: "20px !important",
          // paddingBottom: "20px !important",

          background: "#F6F6F6"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,

          // padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      }
    ];
  };
  return (
    <>
      {orderDataLoading ? (
        <TableSkeleton rows={5} columns={6} />
      ) : orderLines.length === 0 ? (
        <NoResultsFoundBox message="No Data Found" noSubtitle />
      ) : (
        <DataTable
          sx={{ borderRadius: "20px" }}
          rows={orderLines}
          columns={orderDetailsColumn()}
          newTable
          //   sortOrder={sortOrder}
          //   sortOrderBy={sortOrderBy}
          //   handleSortChange={handleListSortChange}
        />
      )}
    </>
  );
};

export default OrderDetailsTable;
