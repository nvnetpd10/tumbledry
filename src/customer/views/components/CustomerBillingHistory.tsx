import React, { useState } from "react";
import { Box, Card, Typography, Stack, Tooltip } from "@mui/material";
import ExportButton from "@saleor/components/ExportButton/ExportButton";
import CustomerBillingHistoryActions from "./CustomerBillingHistoryActions";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import FilterSelectMui from "@saleor/components/FilterSelect/CommonFilter";
import { useServiceList } from "../queries";
import DataTable from "@saleor/components/DataTable/DataTable";
import { tableData } from "../../constants";
import CustomPagination from "./CustomPagination";
import { Info } from "@phosphor-icons/react";

interface CustomerBillingHistoryTableTypes {
  orderNo: string;
  service: string;
  orderDate: string;
  dueDate: string;
  statement: string;
  paymentStatus: string;
  orderAmount: string;
  balanceAmount: string;
  source: string;
  netBalance: string;
  mode: string;
  garmentStatus: string;
}

const CustomerBillingHistory = () => {
  const [serviceFilter, setServiceFilter] = useState<string>("All");
  const { data: serviceList } = useServiceList({
    displayLoader: true,
    variables: {
      first: 50
    }
  });

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleChangePage = (
    event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number
  ) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const services: string[] =
    serviceList?.serviceUnits?.edges?.map(item => item?.node?.name) || [];

  const stats = [
    { value: "22", label: "Pending Order : 22" },
    { value: "Rs 5496.00", label: "Amount Due" },
    { value: "0", label: "Pcs Under Process" },
    { value: "64", label: "Pcs Ready" }
  ];

  const getColumns = (isAdmin: boolean) => {
    const columns = [
      {
        formatter: (
          row: CustomerBillingHistoryTableTypes
        ): React.JSX.Element => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{
                cursor: "pointer",
                fontSize: "15.5px",
                fontWeight: 600,
                textDecoration: "underline",
              }}
              marginLeft="5px"
            >
              {row?.orderNo}
            </Typography>
          </Stack>
        ),
        name: "Order No.",
        key: "orderNo",
        width: "130px",
        stylesHead: {
          backgroundColor: "rgb(246, 247, 249)",
          textAlign: "left",
          paddingLeft: 1.5,
          whiteSpace: "nowrap",
          color: "#000000"
        }
      },
      {
        formatter: (
          row: CustomerBillingHistoryTableTypes
        ): React.JSX.Element => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{ fontSize: "15.5px" }}
              marginLeft="5px"
            >
              {row?.service}
            </Typography>
          </Stack>
        ),
        name: "Service",
        key: "service",
        width: "130px",
        stylesHead: {
          backgroundColor: "rgb(246, 247, 249)",
          textAlign: "left",
          paddingLeft: 1.5,
          whiteSpace: "nowrap",
          color: "#000000"
        }
      },
      {
        formatter: (
          row: CustomerBillingHistoryTableTypes
        ): React.JSX.Element => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{ fontSize: "15.5px" }}
              marginLeft="5px"
            >
              {row?.orderDate}
            </Typography>
          </Stack>
        ),
        name: "Order Date",
        width: "130px",
        stylesHead: {
          backgroundColor: "rgb(246, 247, 249)",
          textAlign: "left",
          paddingLeft: 1.5,
          whiteSpace: "nowrap",
          color: "#000000"
        }
      },
      {
        formatter: (
          row: CustomerBillingHistoryTableTypes
        ): React.JSX.Element => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{ fontSize: "15.5px" }}
              marginLeft="5px"
            >
              {row?.dueDate}
            </Typography>
          </Stack>
        ),
        name: "Due Date",
        width: "130px",
        stylesHead: {
          backgroundColor: "rgb(246, 247, 249)",
          textAlign: "left",
          paddingLeft: 1.5,
          whiteSpace: "nowrap",
          color: "#000000"
        }
      },
      {
        formatter: (
          row: CustomerBillingHistoryTableTypes
        ): React.JSX.Element => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{
                fontWeight: 600,
                fontSize: "15.5px",
                color: row?.statement?.startsWith("+") ? "green" : "red"
              }}
              marginLeft="5px"
            >
              {row?.statement}
            </Typography>
          </Stack>
        ),
        name: "Statement",
        width: "130px",
        stylesHead: {
          backgroundColor: "rgb(246, 247, 249)",
          textAlign: "left",
          paddingLeft: 1.5,
          whiteSpace: "nowrap",
          color: "#000000"
        }
      },
      {
        formatter: (
          row: CustomerBillingHistoryTableTypes
        ): React.JSX.Element => {
          let styles: any = {
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            color: "black",
            border: "1.5px solid",
            borderColor: "grey",
            backgroundColor: "transparent",
            borderRadius: "10px",
            padding: "6px 12px",
            fontWeight: 600,
            width: "100%",
            boxSizing: "border-box"
          };

          if (row?.paymentStatus === "Success") {
            styles = {
              ...styles,
              borderColor: "rgb(34,197,94)", // green
              backgroundColor: "rgb(240,253,244)" // light green
            };
          }
          if (row?.paymentStatus === "Failed") {
            styles = {
              ...styles,
              borderColor: "rgb(220,38,38)", // red
              backgroundColor: "rgb(254,242,242)" // light red
            };
          }
          if (row?.paymentStatus === "Pending") {
            styles = {
              ...styles,
              borderColor: "rgb(234,179,8)", // orange
              backgroundColor: "rgb(255,251,235)" // light yellow
            };
          }

          return (
            <Box sx={{ width: "90%" }}>
              <Typography variant="body2" sx={styles}>
                {row?.paymentStatus}
              </Typography>
            </Box>
          );
        },
        name: "Payment Status",
        width: "140px",
        stylesHead: {
          backgroundColor: "rgb(246, 247, 249)",
          textAlign: "right",
          paddingLeft: 0,
          paddingRight: "0.625rem",
          whiteSpace: "nowrap",
          color: "#000000"
        }
      },
      {
        formatter: (
          row: CustomerBillingHistoryTableTypes
        ): React.JSX.Element => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{ fontSize: "15.5px" }}
              marginLeft="5px"
            >
              {row?.orderAmount}
            </Typography>
          </Stack>
        ),
        name: "Order Amount",
        width: "140px",
        stylesHead: {
          backgroundColor: "rgb(246, 247, 249)",
          textAlign: "left",
          paddingLeft: 1,
          whiteSpace: "nowrap",
          color: "#000000"
        }
      },
      {
        formatter: (
          row: CustomerBillingHistoryTableTypes
        ): React.JSX.Element => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{ fontSize: "15.5px" }}
              marginLeft="5px"
            >
              {row?.balanceAmount}
            </Typography>
          </Stack>
        ),
        name: "Balance Amount",
        width: "140px",
        stylesHead: {
          backgroundColor: "rgb(246, 247, 249)",
          textAlign: "left",
          paddingLeft: 1,
          whiteSpace: "nowrap",
          color: "#000000"
        }
      },
      {
        formatter: (
          row: CustomerBillingHistoryTableTypes
        ): React.JSX.Element => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{ fontSize: "15.5px" }}
              marginLeft="5px"
            >
              {row?.source}
            </Typography>
          </Stack>
        ),
        name: "Source",
        width: "140px",
        stylesHead: {
          backgroundColor: "rgb(246, 247, 249)",
          textAlign: "left",
          paddingLeft: 1,
          whiteSpace: "nowrap",
          color: "#000000"
        }
      },
      {
        formatter: (
          row: CustomerBillingHistoryTableTypes
        ): React.JSX.Element => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{ fontSize: "15.5px", fontWeight: 600 }}
              marginLeft="5px"
            >
              {row?.netBalance}
            </Typography>
          </Stack>
        ),
        name: "Net Balance",
        width: "140px",
        stylesHead: {
          backgroundColor: "rgb(246, 247, 249)",
          textAlign: "left",
          paddingLeft: 1,
          whiteSpace: "nowrap",
          color: "#000000"
        }
      },
      {
        formatter: (
          row: CustomerBillingHistoryTableTypes
        ): React.JSX.Element => {
          return (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
              <Typography
                variant="body2"
                sx={{
                  fontSize: "15.5px",
                  fontWeight: 600,
                  backgroundColor: "#fff",
                  border: "1.5px solid #bfbfbf",
                  borderRadius: "10px",
                  padding: "4px 14px",
                  display: "inline-block"
                }}
                marginLeft="5px"
              >
                {row?.mode}
              </Typography>
            </Stack>
          );
        },
        name: (
          <Stack direction="row" spacing={1} alignItems="center">
            <Box>Mode</Box>
            <Tooltip
              title="The mode of payment used for the transaction."
              placement="left"
              arrow
              componentsProps={{
                tooltip: {
                  sx: {
                    backgroundColor: "#ffffff",
                    color: "#000000",
                    border: "1px solid #c2bebeff",
                    padding: "1rem 1rem 0.5rem 1rem",
                    "& .MuiTooltip-arrow": {
                      color: "#0b0b0bff"
                      // border: "1px solid #c2bebeff"
                    }
                  }
                }
              }}
            >
              <Info size={20} />
            </Tooltip>
          </Stack>
        ),
        width: "140px",
        stylesHead: {
          backgroundColor: "rgb(246, 247, 249)",
          textAlign: "left",
          paddingLeft: 1,
          whiteSpace: "nowrap",
          color: "#000000"
        }
      },
      {
        formatter: (
          row: CustomerBillingHistoryTableTypes
        ): React.JSX.Element => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{ fontSize: "15.5px" }}
              marginLeft="5px"
            >
              {row?.garmentStatus}
            </Typography>
          </Stack>
        ),
        name: "Garment Status",
        width: "140px",
        stylesHead: {
          backgroundColor: "rgb(246, 247, 249)",
          textAlign: "left",
          paddingLeft: 1,
          whiteSpace: "nowrap",
          color: "#000000"
        }
      }
    ];
    if (isAdmin) {
      columns.push({
        formatter: (
          row: CustomerBillingHistoryTableTypes
        ): React.JSX.Element => (
          <CustomerBillingHistoryActions
            // setPage={setPage}
            row={row}
            // garmentListRefetch={garmentListRefetch}
          />
        ),
        name: (
          <Stack direction="row" spacing={1} alignItems="center">
            <Box>Action</Box>
            <Tooltip
              title="Actions you can take on this order."
              placement="left"
              arrow
              componentsProps={{
                tooltip: {
                  sx: {
                    backgroundColor: "#ffffff",
                    color: "#000000",
                    border: "1px solid #c2bebeff",
                    padding: "1rem 1rem 0.5rem 1rem",
                    "& .MuiTooltip-arrow": {
                      color: "#0b0b0bff"
                      // border: "1px solid #c2bebeff"
                    }
                  }
                }
              }}
            >
              <Info size={20} />
            </Tooltip>
          </Stack>
        ),
        width: "140px",
        stylesHead: {
          backgroundColor: "rgb(246, 247, 249)",
          textAlign: "left",
          paddingLeft: 3,
          whiteSpace: "nowrap",
          color: "#000000"
        }
      });
    }
    return columns;
  };

  return (
    <Stack spacing={2}>
      <Box
        display="flex"
        justifyContent="flex-end"
        alignItems="center"
        gap={2}
        mb={3}
        flexWrap="wrap"
      >
        <ExportButton
          // exportId={exportId}
          // handleFunction={handleCustomerCountExport}
          buttonLabel="Export to Excel"
          isIcon={false}
          sx={{
            fontSize: "15.5px",
            height: "40px",
            width: "160px",
            background: "#fff",
            border: "2px solid #8A8A8A",
            borderRadius: "0.7rem",
            color: "#8A8A8A",
            "&:hover": {
              backgroundColor: "#f0f0f0",
              border: "1px solid #8A8A8A"
            }
          }}
        />
        <ButtonMui buttonType="secondary">Create Order</ButtonMui>
      </Box>

      <Box display="flex" flexWrap="wrap" gap={2} width="100%">
        {stats.map((stat, index) => (
          <Card
            key={index}
            sx={{
              flex: "1 1 calc(25% - 16px)",
              minWidth: 200,
              bgcolor: "#fff6f4",
              p: 2,
              borderRadius: 2,
              boxShadow: "none"
            }}
          >
            <Typography
              variant="h6"
              fontWeight="bold"
              color="orangered"
              gutterBottom
            >
              {stat.value}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {stat.label}
            </Typography>
          </Card>
        ))}
      </Box>

      <Box>
        <FilterSelectMui
          label="Filter"
          items={["All", ...services]}
          value={serviceFilter}
          onChange={e => setServiceFilter(e.target.value as string)}
          sx={{
            "& .MuiTypography-root": {
              color: "#8A8A8A !important",
              fontSize: " 0.917rem",
              fontWeight: 500,
              marginTop: "2px"
            },
            "& .MuiOutlinedInput-notchedOutline": {
              border: "2px solid #8A8A8A !important",
              borderRadius: "0.7rem"
            },
            "& .MuiOutlinedInput-input": { padding: "8px 14px 8px 14px" }
          }}
        />
      </Box>

      {/* Data Table */}
      <Box
        sx={{
          border: "1.5px solid #E7E7E7 !important",
          overflow: "hidden"
        }}
      >
        <DataTable
          rows={tableData}
          columns={getColumns(true)}
          sx={{ borderRadius: "0" }}
          loading={false}
          sorted={true}
          newTable={true}
        />
      </Box>

      {/* Buttons */}
      <Box display="flex" flexWrap="wrap" gap={2}>
        <ButtonMui buttonType="primary">SMS Pending Balance</ButtonMui>
        <ButtonMui buttonType="primary">Send Email</ButtonMui>
        <ButtonMui buttonType="primary">WhatsApp Pending Balance</ButtonMui>
      </Box>

      <CustomPagination
        count={10}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Stack>
  );
};

export default CustomerBillingHistory;
