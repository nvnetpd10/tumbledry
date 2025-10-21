import React, { FC, useState } from "react";
import {
  Box,
  Typography,
  TablePagination,
  Tooltip,
  useTheme,
  Grid
} from "@mui/material";
import { makeStyles } from "@material-ui/core";
import DataTable from "@saleor/components/DataTable/DataTable";
import ExportButton from "@saleor/components/ExportButton/ExportButton";
import { tierRows } from "../constants";

interface TableRow {
  [key: string]: any;
}

interface Column {
  name: string | React.ReactNode;
  formatter: (row: TableRow, rowIndex?: number) => React.ReactNode;
  width: string;
  key?: string;
  align?: string;
  stylesHead: React.CSSProperties;
  stylesBody?: (rowIndex: number) => React.CSSProperties;
}

const useStyles = makeStyles(
  {
    truncateTwoLines: {
      display: "-webkit-box",
      WebkitLineClamp: 2,
      WebkitBoxOrient: "vertical",
      overflow: "hidden",
      textOverflow: "ellipsis",
      fontFamily: "Poppins, sans-serif"
    }
  },
  { name: "TierTableContainer" }
);

const Tier: FC = () => {
  const theme = useTheme();
  const classes = useStyles();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const rows: TableRow[] = tierRows;
  const getRowStyle = (rowIndex: number): React.CSSProperties => ({
    fontSize: "14px",
    fontWeight: 400,
    color: "rgba(0,0,0,1)",
    textAlign: "left",
    background: rowIndex % 2 === 1 ? "rgba(254, 247, 237, 1)" : "#fff",
    padding: "11px 0 11px 16px",
    fontFamily: "Poppins, sans-serif"
  });

  const columns: Column[] = [
    {
      name: "City",
      width: "20%",
      align: "left",
      formatter: row => (
        <Typography
          sx={{
            fontSize: "14px",
            fontWeight: 400,
            color: "rgba(0,0,0,1)",
            fontFamily: "Poppins, sans-serif"
          }}
        >
          {row?.node?.city}
        </Typography>
      ),
      stylesHead: {
        fontSize: "14px",
        fontWeight: 500,
        color: "rgba(0,0,0,1)",
        textAlign: "left",
        background: "rgba(231, 231, 231, 1)",
        padding: "11px 0 11px 16px",
        fontFamily: "Poppins, sans-serif"
      },
      stylesBody: getRowStyle
    },
    {
      name: "State",
      width: "20%",
      align: "left",
      formatter: row => (
        <Typography
          sx={{
            fontSize: "14px",
            fontWeight: 400,
            color: "rgba(0,0,0,1)",
            fontFamily: "Poppins, sans-serif"
          }}
        >
          {row?.node?.state}
        </Typography>
      ),
      stylesHead: {
        fontSize: "14px",
        fontWeight: 500,
        color: "rgba(0,0,0,1)",
        textAlign: "left",
        background: "rgba(231, 231, 231, 1)",
        padding: "11px 0 11px 16px",
        fontFamily: "Poppins, sans-serif"
      },
      stylesBody: getRowStyle
    },
    {
      name: "Population",
      key: "population",
      width: "20%",
      align: "left",
      formatter: row => (
        <Typography
          sx={{
            fontSize: "14px",
            fontWeight: 400,
            color: "rgba(0,0,0,1)",
            fontFamily: "Poppins, sans-serif"
          }}
        >
          {row?.node?.population}
        </Typography>
      ),
      stylesHead: {
        fontSize: "14px",
        fontWeight: 500,
        color: "rgba(0,0,0,1)",
        textAlign: "left",
        background: "rgba(231, 231, 231, 1)",
        padding: "11px 0 11px 16px",
        fontFamily: "Poppins, sans-serif"
      },
      stylesBody: getRowStyle
    },
    {
      name: "Tier Category",
      width: "20%",
      align: "left",
      formatter: row => (
        <Typography
          sx={{
            fontSize: "14px",
            fontWeight: 400,
            color: "rgba(0,0,0,1)",
            fontFamily: "Poppins, sans-serif"
          }}
        >
          {row?.node?.tierCategory}
        </Typography>
      ),
      stylesHead: {
        fontSize: "14px",
        fontWeight: 500,
        color: "rgba(0,0,0,1)",
        textAlign: "left",
        background: "rgba(231, 231, 231, 1)",
        padding: "11px 0 11px 16px",
        fontFamily: "Poppins, sans-serif"
      },
      stylesBody: getRowStyle
    },
    {
      name: "Per Capita Income",
      key: "perCapitaIncome",
      width: "20%",
      align: "left",
      formatter: row => (
        <Tooltip title={row?.node?.income} arrow placement="top">
          <Typography
            className={classes.truncateTwoLines}
            sx={{
              fontSize: "14px",
              fontWeight: 400,
              color: "rgba(0,0,0,1)",
              maxWidth: "150px",
              fontFamily: "Poppins, sans-serif"
            }}
          >
            {row?.node?.income}
          </Typography>
        </Tooltip>
      ),
      stylesHead: {
        fontSize: "14px",
        fontWeight: 500,
        color: "rgba(0,0,0,1)",
        textAlign: "left",
        background: "rgba(231, 231, 231, 1)",
        padding: "11px 0 11px 16px",
        fontFamily: "Poppins, sans-serif"
      },
      stylesBody: getRowStyle
    },
    {
      name: "Per Capita Income",
      key: "perCapitaIncome",
      width: "20%",
      align: "left",
      formatter: row => (
        <Tooltip title={row?.node?.income} arrow placement="top">
          <Typography
            className={classes.truncateTwoLines}
            sx={{
              fontSize: "14px",
              fontWeight: 400,
              color: "rgba(0,0,0,1)",
              maxWidth: "150px",
              fontFamily: "Poppins, sans-serif"
            }}
          >
            {row?.node?.income}
          </Typography>
        </Tooltip>
      ),
      stylesHead: {
        fontSize: "14px",
        fontWeight: 500,
        color: "rgba(0,0,0,1)",
        textAlign: "left",
        background: "rgba(231, 231, 231, 1)",
        padding: "11px 0 11px 16px",
        fontFamily: "Poppins, sans-serif"
      },
      stylesBody: getRowStyle
    },
    {
      name: "Per Capita Income",
      key: "perCapitaIncome",
      width: "20%",
      align: "left",
      formatter: row => (
        <Tooltip title={row?.node?.income} arrow placement="top">
          <Typography
            className={classes.truncateTwoLines}
            sx={{
              fontSize: "14px",
              fontWeight: 400,
              color: "rgba(0,0,0,1)",
              maxWidth: "150px",
              fontFamily: "Poppins, sans-serif"
            }}
          >
            {row?.node?.income}
          </Typography>
        </Tooltip>
      ),
      stylesHead: {
        fontSize: "14px",
        fontWeight: 500,
        color: "rgba(0,0,0,1)",
        textAlign: "left",
        background: "rgba(231, 231, 231, 1)",
        padding: "11px 0 11px 16px",
        fontFamily: "Poppins, sans-serif"
      },
      stylesBody: getRowStyle
    },
    {
      name: "Per Capita Income",
      key: "perCapitaIncome",
      width: "20%",
      align: "left",
      formatter: row => (
        <Tooltip title={row?.node?.income} arrow placement="top">
          <Typography
            className={classes.truncateTwoLines}
            sx={{
              fontSize: "14px",
              fontWeight: 400,
              color: "rgba(0,0,0,1)",
              maxWidth: "150px",
              fontFamily: "Poppins, sans-serif"
            }}
          >
            {row?.node?.income}
          </Typography>
        </Tooltip>
      ),
      stylesHead: {
        fontSize: "14px",
        fontWeight: 500,
        color: "rgba(0,0,0,1)",
        textAlign: "left",
        background: "rgba(231, 231, 231, 1)",
        padding: "11px 0 11px 16px",
        fontFamily: "Poppins, sans-serif"
      },
      stylesBody: getRowStyle
    },
    {
      name: "Per Capita Income",
      key: "perCapitaIncome",
      width: "20%",
      align: "left",
      formatter: row => (
        <Tooltip title={row?.node?.income} arrow placement="top">
          <Typography
            className={classes.truncateTwoLines}
            sx={{
              fontSize: "14px",
              fontWeight: 400,
              color: "rgba(0,0,0,1)",
              maxWidth: "150px",
              fontFamily: "Poppins, sans-serif"
            }}
          >
            {row?.node?.income}
          </Typography>
        </Tooltip>
      ),
      stylesHead: {
        fontSize: "14px",
        fontWeight: 500,
        color: "rgba(0,0,0,1)",
        textAlign: "left",
        background: "rgba(231, 231, 231, 1)",
        padding: "11px 0 11px 16px",
        fontFamily: "Poppins, sans-serif"
      },
      stylesBody: getRowStyle
    }
  ];

  const visibleRows = rows.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );
  const totalCount = rows.length;

  const handleExport = () => {
    console.log("Export Tier Data 🚀");
  };

  return (
    <Box>
      <Grid container justifyContent="flex-end" sx={{ mt: 2, mb: 2 }}>
        <Grid item>
          <ExportButton
            handleFunction={handleExport}
            buttonLabel="Export"
            isIcon={false}
            sx={{
              fontSize: "14px !important",
              fontWeight: 600,
              fontFamily: "poppins",
              height: "40px",
              width: "100px",
              background: "rgba(231,122,80,0.1)",
              border: "2px solid rgba(231, 122, 80, 1)",
              borderRadius: "0.7rem",
              color: "rgba(231, 122, 80, 1)",
              "&:hover": {
                backgroundColor: "rgba(231,122,80,0.15)",
                border: "2px solid rgba(231, 122, 80, 1)"
              },
              "& .MuiSvgIcon-root": {
                color: "rgba(231, 122, 80, 1)"
              }
            }}
          />
        </Grid>
      </Grid>

      {/* 🔥 Table */}
      <Box
        sx={{
          border: "1.5px solid rgba(231, 231, 231, 1)",
          borderRadius: "15px",
          marginTop: "1rem"
        }}
      >
        <DataTable
          rows={visibleRows}
          columns={columns}
          loading={false}
          sorted
          sx={{
            borderCollapse: "collapse !important", // ✅ collapse borders
            borderSpacing: "0px !important", // ✅ remove extra spacing
            "& .MuiTable-root": {
              borderCollapse: "collapse !important",
              borderSpacing: "0px !important"
            },
            "& .MuiTableCell-root": {
              padding: "11px 16px !important", // uniform padding (remove side gaps)
              borderBottom: "1px solid rgba(231,231,231,1)",
              fontFamily: "Poppins, sans-serif"
            },
            "& .MuiTableHead-root .MuiTableCell-root": {
              backgroundColor: "rgba(231, 231, 231, 1) !important",
              fontWeight: 500
            },
            "& .MuiTableBody-root .MuiTableRow-root:nth-of-type(odd)": {
              backgroundColor: "rgba(254, 247, 237, 1) !important"
            },
            "& .MuiTableBody-root .MuiTableRow-root:nth-of-type(even)": {
              backgroundColor: "#fff !important"
            },
            "&::-webkit-scrollbar": {
              height: 8
            }
          }}
        />
      </Box>

      {/* 🔥 Pagination */}
      <Box sx={{ mt: 2, display: "flex", justifyContent: "flex-end" }}>
        <TablePagination
          rowsPerPageOptions={[10, 20, 30]}
          component="div"
          count={totalCount}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={(e, newPage) => setPage(newPage)}
          onRowsPerPageChange={e => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          sx={{
            "& .MuiTablePagination-select": {
              border: "1px solid rgba(176, 176, 176, 1)",
              borderRadius: "6px", // updated border radius
              padding: "2px 8px",
              minWidth: "40px",
              fontWeight: 500,
              textAlign: "center",
              color: "#000"
            },
            "& .MuiTablePagination-actions .MuiIconButton-root": {
              border: "1px solid rgba(176, 176, 176, 1)",
              borderRadius: "6px", // updated border radius
              marginLeft: "4px",
              marginRight: "4px",
              padding: "2px",
              color: "#000",
              "&.Mui-disabled": {
                color: "rgba(176, 176, 176, 1)", // greyed out when disabled
                borderColor: "rgba(176, 176, 176, 1)"
              }
            },
            "& .MuiTablePagination-displayedRows": {
              margin: "0 8px"
            }
          }}
        />
      </Box>
    </Box>
  );
};

export default Tier;
