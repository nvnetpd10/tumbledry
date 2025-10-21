import React, { useState } from "react";
import { Box, Grid, Typography, Button } from "@mui/material";
import { DownloadSimple, Binoculars } from "@phosphor-icons/react";
import SearchBarMui from "@saleor/components/SearchBarMui";
import FilterSelectMui from "@saleor/components/FilterSelect/CommonFilter";
import DateRangeSelector from "@saleor/components/DateRangeSelector/DateRangeSelector";
import DataTable from "@saleor/components/DataTable";
import { useTheme } from "@mui/material/styles";
import ExportFile from "@assets/images/ExportFile.svg";
import ButtonMui from "@saleor/components/ButtonMui";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";

interface Row {
  orderDate: string;
  workshopNumber: string;
  createdBy: string;
}

const rows: Row[] = Array(7).fill({
  orderDate: "19/06/25",
  workshopNumber: "23-2102",
  createdBy: "TestingStore"
});

const WorkShopNote: React.FC = () => {
  const theme = useTheme();

  const [openDialog, setOpenDialog] = useState<null | {
    dialog: "preview";
    data: Row;
  }>();

  const handleClose = () => setOpenDialog(null);

  const renderDialogProps = () => {
    switch (openDialog?.dialog) {
      case "preview":
        return {
          title: (
            <Typography variant="h5" fontWeight={600}>
              Workshop Note Summary
            </Typography>
          ),
          content: () => (
            <Box sx={{ paddingTop: 1 }}>
              <Typography>
                <strong>Order Date:</strong> {openDialog.data.orderDate}
              </Typography>
              <Typography>
                <strong>Workshop No.:</strong> {openDialog.data.workshopNumber}
              </Typography>
              <Typography>
                <strong>Created By:</strong> {openDialog.data.createdBy}
              </Typography>
            </Box>
          ),
          actions: () => (
            <Box
              sx={{
                display: "flex",
                gap: 2,
                justifyContent: "flex-end",
                mt: 2
              }}
            >
              <ButtonMui
                variant="outlined"
                // startIcon={<DownloadSimple size={20} />}
                onClick={() => {
                  // Add download logic here
                }}
                buttonType={"primary"}
                sx={{ borderRadius: "12px", minWidth: "120px" }}
              >
                Download
              </ButtonMui>

              <ButtonMui
                variant="outlined"
                // startIcon={<Printer size={20} />}
                onClick={() => window.print()}
                buttonType={"primary"}
                sx={{ borderRadius: "12px", minWidth: "120px" }}
              >
                Print
              </ButtonMui>
            </Box>
          )
        };
      default:
        return {
          title: null,
          content: () => null,
          actions: () => null
        };
    }
  };

  const columns = [
    {
      name: "Order Date",
      key: "orderDate",
      width: "120px",
      stylesHead: {
        fontSize: "14px !important",
        fontWeight: "bold",
        background: "#F6F6F6",
        py: "1rem"
      },
      stylesBody: {
        border: `1px solid ${theme.palette.grey[200]}`,
        background: "rgba(249, 250, 251, 1)",
        borderRight: "none"
      },
      formatter: (row: Row) => (
        <Typography variant="body2" fontSize={14}>
          {row.orderDate}
        </Typography>
      )
    },
    {
      name: "Workshop No.",
      key: "workshopNumber",
      width: "120px",
      stylesHead: {
        fontSize: "14px !important",
        fontWeight: "bold",
        background: "#F6F6F6"
      },
      stylesBody: {
        border: `1px solid ${theme.palette.grey[200]}`,
        background: "rgba(249, 250, 251, 1)",
        borderLeft: "none",
        borderRight: "none"
      },
      formatter: (row: Row) => (
        <Typography variant="body2" fontSize={14}>
          {row.workshopNumber}
        </Typography>
      )
    },
    {
      name: "Created by",
      key: "createdBy",
      width: "150px",
      stylesHead: {
        fontSize: "14px !important",
        fontWeight: "bold",
        background: "#F6F6F6"
      },
      stylesBody: {
        border: `1px solid ${theme.palette.grey[200]}`,
        borderRight: "none",
        background: "rgba(249, 250, 251, 1)"
      },
      formatter: (row: Row) => (
        <Typography variant="body2" fontSize={14}>
          {row.createdBy}
        </Typography>
      )
    },
    {
      name: "Preview",
      key: "preview",
      width: "150px",
      stylesHead: {
        fontSize: "14px !important",
        fontWeight: "bold",
        background: "#F6F6F6"
      },
      stylesBody: {
        border: `1px solid ${theme.palette.grey[200]}`,
        borderRight: "none",
        borderLeft: "none",
        background: "rgba(249, 250, 251, 1)"
      },
      formatter: (row: Row) => (
        <Button
          onClick={() => setOpenDialog({ dialog: "preview", data: row })}
          variant="outlined"
          startIcon={<Binoculars size={20} weight="fill" />}
          sx={{
            textTransform: "none",
            borderRadius: "12px",
            background: "#fff",
            border: "1px solid #000",
            fontSize: "13px",
            color: "#000",
            fontWeight: 700,
            px: 2,
            "&:hover": {
              background: "#fff",
              border: "1px solid #000",
              color: "#000"
            }
          }}
        >
          Preview
        </Button>
      )
    },
    {
      name: "Export To Excel",
      key: "export",
      width: "170px",
      stylesHead: {
        fontSize: "14px !important",
        fontWeight: "bold",
        background: "#F6F6F6"
      },
      stylesBody: {
        border: `1px solid ${theme.palette.grey[200]}`,
        borderLeft: "none",
        background: "rgba(249, 250, 251, 1)"
      },
      formatter: () => (
        <Button
          variant="outlined"
          startIcon={
            <img
              src={ExportFile}
              alt="Export File"
              style={{ marginLeft: "5px", height: "20px" }}
            />
          }
          sx={{
            textTransform: "none",
            borderRadius: "12px",
            background: "#fff",
            border: "1px solid #000",
            fontSize: "13px",
            color: "#000",
            fontWeight: 700,
            px: 2,
            "&:hover": {
              background: "#fff",
              border: "1px solid #000",
              color: "#000"
            }
          }}
        >
          Export To Excel
        </Button>
      )
    }
  ];

  return (
    <>
      {/* Filter section */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { xs: "stretch", sm: "center" },
          justifyContent: "space-between",
          gap: 2,
          flexWrap: "wrap",
          mb: 2
        }}
      >
        {/* Search Bar */}
        <Box sx={{ width: { xs: "100%", sm: "453px" } }}>
          <SearchBarMui
            placeholder="Search orders by order no. or customer name"
            sx={{
              height: 36,
              "& .MuiInputBase-root": {
                height: 36,
                minHeight: 36
              },
              "& input": {
                padding: "8px 12px"
              }
            }}
          />
        </Box>

        {/* Filters */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            flexWrap: "wrap",
            gap: 2,
            justifyContent: { xs: "flex-start", sm: "flex-end" },
            width: { xs: "100%", sm: "auto" }
          }}
        >
          <FilterSelectMui
            label="Orders Status : in process"
            searchable={false}
            items={{
              All: "All",
              "Per Pieces": "PerPiece",
              "Per Weight": "PerWeight",
              "Per Panel": "PerPanel",
              "Length x Breadth": "LengthxBreadth"
            }}
          />
          <FilterSelectMui
            label="All Service"
            searchable={false}
            items={{
              All: "All",
              "Per Pieces": "PerPiece",
              "Per Weight": "PerWeight",
              "Per Panel": "PerPanel",
              "Length x Breadth": "LengthxBreadth"
            }}
          />
          <DateRangeSelector
            label="Due Date"
            sx={{
              width: { xs: "100%", sm: "auto" },
              "& .MuiTypography-root": {
                fontSize: "0.750rem"
              }
            }}
          />
        </Box>
      </Box>

      <Grid
        container
        sx={{ display: "flex", flexDirection: "row", gap: 2, mb: 2 }}
      >
        <Typography fontSize={14} fontWeight={700} color="black">
          Total Orders: 50
        </Typography>
      </Grid>

      <DataTable
        newTable
        rows={rows}
        columns={columns}
        sx={{
          border: `1px solid ${theme.palette.grey[300]}`,
          borderRadius: "16px"
        }}
      />

      <Box display="flex" justifyContent="space-between">
        <Typography sx={{ color: "#737373" }}>
          <span style={{ color: "#E77A50" }}>1</span>-10 of 50 Pages
        </Typography>
        <ButtonMui
          sx={{
            fontWeight: "bold",
            fontSize: "0.9rem",
            borderRadius: "12px",
            padding: "8px 12px",
            minWidth: "120px"
          }}
          buttonType={"primary"}
        >
          Load More
        </ButtonMui>
      </Box>

      {/* CustomDialogMui Integration */}
      <CustomDialogMui
        open={Boolean(openDialog)}
        handleClose={handleClose}
        title={renderDialogProps().title}
        actions={renderDialogProps().actions()}
        sx={{
          "& .MuiDialog-paper": {
            minWidth: "40%"
          }
        }}
      >
        {renderDialogProps().content()}
      </CustomDialogMui>
    </>
  );
};

export default WorkShopNote;
