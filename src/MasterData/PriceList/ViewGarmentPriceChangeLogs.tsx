import { Box, Stack, TablePagination, Typography } from "@mui/material";
import React, { useState } from "react";
import DataTable from "../../components/DataTable/DataTable";
import { viewLogDetails, viewLogs } from "../masterDataJson";
import { makeStyles } from "@material-ui/core";

interface logProtoType {
  price_change_date: string;
  price_change_source: string;
}

interface logDetailsProtoType {
  garment_list: string;
  old_price: number;
  new_price: number;
}

const useStyles = makeStyles(
  theme => ({
    tablePagination: {
      "& .MuiTablePagination-selectLabel": {
        fontSize: "13.33px !important",
        color: "rgba(102, 112, 133, 1) !important"
      }
    }
  }),
  { name: "CashmanagementTableContainer" }
);

const columnDetails = [
  {
    formatter: (row: logDetailsProtoType): React.ReactElement => (
      <Stack
        direction="row"
        spacing={2}
        justifyContent={"center"}
        sx={{ alignItems: "center" }}
      >
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontWeight: 600,
            textDecoration: "underline",
            cursor: "pointer"
          }}
          marginLeft="0px !important"
        >
          {row?.garment_list}
        </Typography>
      </Stack>
    ),
    name: "Garment List",
    width: "auto",
    textAlign: "center",
    borderRadius: "none",
    stylesHead: {
      backgroundColor: "rgb(246, 247, 249)",
      textAlign: "center",
      borderRadius: "none"
    }
  },
  {
    formatter: (row: logDetailsProtoType): React.ReactElement => (
      <Stack
        direction="row"
        spacing={2}
        justifyContent={"center"}
        sx={{ alignItems: "center" }}
      >
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontWeight: 600,
            textDecoration: "underline"
          }}
          marginLeft="0px !important"
        >
          {row?.old_price}
        </Typography>
      </Stack>
    ),
    name: "Old price",
    textAlign: "center",
    borderRadius: "none",
    width: "auto",
    stylesHead: {
      textAlign: "center",
      backgroundColor: "rgb(246, 247, 249)",
      borderRadius: "none"
    }
  },
  {
    formatter: (row: logDetailsProtoType): React.ReactElement => (
      <Stack
        direction="row"
        spacing={2}
        justifyContent={"center"}
        sx={{ alignItems: "center" }}
      >
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontWeight: 600,
            textDecoration: "underline"
          }}
          marginLeft="0px !important"
        >
          {row?.new_price}
        </Typography>
      </Stack>
    ),
    name: "New price",
    textAlign: "center",
    borderRadius: "none",
    width: "auto",
    stylesHead: {
      textAlign: "center",
      backgroundColor: "rgb(246, 247, 249)",
      borderRadius: "none"
    }
  }
];

const ViewGarmentPriceChangeLogs = ({ store }) => {
  const classes = useStyles();
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [page, setPage] = useState(0);
  const [viewDetails, setViewDetails] = useState(false);

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const visibleRows = React.useMemo(
    () =>
      [...viewLogs].slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [page, rowsPerPage]
  );

  const columns = [
    {
      formatter: (row: logProtoType): React.ReactElement => (
        <Stack
          direction="row"
          spacing={2}
          justifyContent={"center"}
          sx={{ alignItems: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontWeight: 600,
              textDecoration: "underline",
              cursor: "pointer"
            }}
            onClick={() => {
              setViewDetails(true);
            }}
            marginLeft="0px !important"
          >
            {row?.price_change_date}
          </Typography>
        </Stack>
      ),
      name: "Price Change Date",
      width: "auto",
      textAlign: "center",
      borderRadius: "none",
      stylesHead: {
        backgroundColor: "rgb(246, 247, 249)",
        textAlign: "center",
        borderRadius: "none"
      }
    },
    {
      formatter: (row: logProtoType): React.ReactElement => (
        <Stack
          direction="row"
          spacing={2}
          justifyContent={"center"}
          sx={{ alignItems: "center" }}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "14px", fontWeight: 600 }}
            marginLeft="0px !important"
          >
            {row?.price_change_source}
          </Typography>
        </Stack>
      ),
      name: "Change Source",
      textAlign: "center",
      borderRadius: "none",
      width: "auto",
      stylesHead: {
        textAlign: "center",
        backgroundColor: "rgb(246, 247, 249)",
        borderRadius: "none"
      }
    }
  ];

  return (
    <Box sx={{ marginTop: "1rem" }}>
      {viewDetails ? (
        <DataTable
          columns={columnDetails}
          rows={viewLogDetails}
          sx={{ borderRadius: "unset !important" }}
        />
      ) : (
        <>
          <DataTable
            columns={columns}
            rows={visibleRows}
            sx={{ borderRadius: "unset !important" }}
          />
          <TablePagination
            rowsPerPageOptions={[5, 10, 20, 50]}
            component="div"
            className={classes.tablePagination}
            count={viewLogs.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </>
      )}
    </Box>
  );
};

export default ViewGarmentPriceChangeLogs;
