import { Stack, Typography, Box, Grid } from "@mui/material";
import React from "react";
import CustomMonthPicker from "@saleor/components/CustomMonthPicker/CustomMonthPicker";
import moment from "moment-timezone";
import { makeStyles, useTheme } from "@material-ui/core";
import { Moment } from "moment";
import DataTable from "@saleor/components/DataTable/DataTable";
import TablePagination from "@mui/material/TablePagination";

const useStyles = makeStyles(
  () => ({
    statBox: {
      backgroundColor: "#fff6f2",
      borderRadius: "12px",
      padding: "5px 20px",
      textAlign: "start",
      width: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      border: "1px solid #FBE9E1"
    },
    number: {
      fontWeight: "bold",
      fontSize: "2rem",
      color: "#ff6a00"
    },
    label: {
      fontSize: "14px",
      color: "#666666",
      marginTop: "4px"
    }
  }),
  { name: "OrderDetailsContainerStyles" }
);
const CustomerAdvanceProfileDetails = () => {
  const [selectedMonth, setSelectedMonth] = React.useState<Moment | null>(
    moment()
  );
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [page, setPage] = React.useState(0);
  const classes = useStyles();

  const stats = [
    {
      label: "Advanced Received",
      value: "1000"
    },
    { label: "Advance Used", value: "100" },
    { label: "Total Balance", value: "100" }
  ];
  const customerAdvanceColumns = () => {
    const theme = useTheme();
    return [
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
                // fontSize: "0.9rem",
                // fontWeight: "900",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              T02131
            </Typography>
          </Stack>
        ),
        name: "Order No.",
        width: "100px",
        key: "dateField",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200],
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
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              T11
            </Typography>
          </Stack>
        ),
        name: "Store Name",
        width: "100px",
        // key: "id",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200],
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
                // fontSize: "0.8rem",
                // fontWeight: "900",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              100
            </Typography>
          </Stack>
        ),
        name: "Total Balance",
        width: "100px",
        // key: "id",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200],
          py: "1rem"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,

          // padding: "0 !important",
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
              {/* {row?.node?.slot?.date && moment(row?.node?.slot?.date).isValid()
                  ? moment(row?.node?.slot?.date).format("DD-MM-YYYY")
                  : "NA"} */}
              1000
            </Typography>
          </Stack>
        ),
        name: "Advance Received",
        width: "120px",
        border: "unset",
        // key: "date",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.8rem !important",

          fontWeight: "bold",

          border: `1px solid ${theme.palette.grey[200]}`,

          // paddingTop: "20px !important",
          // paddingBottom: "20px !important",

          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,

          // padding: "0 !important",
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
              sx={{ padding: "0 0.5rem" }}
              marginLeft="5px"
            >
              1000
            </Typography>
          </Stack>
        ),
        name: "Advance Used",
        width: "120px",
        border: "unset",
        // key: "date",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.8rem !important",

          fontWeight: "bold",

          border: `1px solid ${theme.palette.grey[200]}`,

          // paddingTop: "20px !important",
          // paddingBottom: "20px !important",

          background: theme.palette.grey[200]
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
                // fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {/* {row?.node?.slot?.date && moment(row?.node?.slot?.date).isValid()
                  ? moment(row?.node?.slot?.date).format("DD-MM-YYYY")
                  : "NA"} */}
              Test
            </Typography>
          </Stack>
        ),
        name: "Reason",
        width: "120px",
        border: "unset",
        // key: "date",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.8rem !important",

          fontWeight: "bold",

          border: `1px solid ${theme.palette.grey[200]}`,

          // paddingTop: "20px !important",
          // paddingBottom: "20px !important",

          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,

          // padding: "0 !important",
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
              sx={{ padding: "0 0.5rem" }}
              marginLeft="5px"
            >
              Cash
            </Typography>
          </Stack>
        ),
        name: "Mode",
        width: "120px",
        border: "unset",
        // key: "date",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.8rem !important",

          fontWeight: "bold",

          border: `1px solid ${theme.palette.grey[200]}`,

          // paddingTop: "20px !important",
          // paddingBottom: "20px !important",

          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,

          // padding: "0 !important",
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
              sx={{ padding: "0 0.5rem" }}
              marginLeft="5px"
            >
              21/04/25. 03:23pm
            </Typography>
          </Stack>
        ),
        name: "Transaction",
        width: "100px",
        border: "unset",
        // key: "date",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.8rem !important",

          fontWeight: "bold",

          border: `1px solid ${theme.palette.grey[200]}`,

          // paddingTop: "20px !important",
          // paddingBottom: "20px !important",

          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,

          // padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      }
    ];
  };

  const handleChangePage = (event: unknown, newPage: number) => {
    //   const currentPage = newPage + 1;
    //   const totalRows = currentPage * rowsPerPage;
    //   const pageInfo = ordersListData.orders?.pageInfo;
    //   if (
    //     totalRows > ordersListData.orders?.edges?.length &&
    //     pageInfo?.hasNextPage
    //   ) {
    //     ordersListLoadMoreData(
    //       (previousResults: any, fetchMoreResult: any) => ({
    //         orders: {
    //           ...fetchMoreResult?.orders,
    //           edges: [
    //             ...previousResults?.orders?.edges,
    //             ...fetchMoreResult?.orders?.edges
    //           ]
    //         }
    //       }),
    //       {
    //         first: rowsPerPage,
    //         after: pageInfo?.endCursor
    //       }
    //     );
    //   }
    setPage(newPage);
  };
  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const rowsPerPageNew = parseInt(event.target.value, 10);
    setRowsPerPage(rowsPerPageNew);
    setPage(0);
  };
  const rows = Array.from({ length: 20 }, (_, index) => index);
  const visibleRows = React.useMemo(
    () =>
      [...(rows || [])].slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
      ),
    [page, rowsPerPage, rows]
  );
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      <Grid container spacing={2}>
        <Grid item md={6} sm={12}>
          <Typography
            sx={{
              fontWeight: "bold",
              fontFamily: "Plus Jakarta Sans"
            }}
          >
            Customer Advance: Akash Pathak
          </Typography>
        </Grid>
        <Grid item md={6} sm={12} justifyContent="flex-end" display="flex">
          <CustomMonthPicker
            value={selectedMonth}
            onChange={newValue => setSelectedMonth(newValue)}
            inputFormat="DD-MM-YYYY"
          />
        </Grid>
      </Grid>
      <Grid container spacing={2} justifyContent={"space-between"}>
        {stats.map((stat, index) => (
          <Grid item md={4} key={index}>
            <Box className={classes.statBox} sx={{ height: "100%" }}>
              <Typography
                sx={{
                  fontWeight: "bolder",
                  fontSize: "1.5rem",
                  color: "#E77A51",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  fontFamily: "Poppins"
                  // lineHeight: 1
                }}
              >
                Rs {stat.value}
              </Typography>
              <Typography
                sx={{
                  color: "#666666",
                  mt: "-4px",
                  fontFamily: "Poppins",
                  fontWeight: "normal"
                }}
                variant="subtitle2"
              >
                {stat.label}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
      <DataTable
        sx={{ borderRadius: "18px" }}
        rows={visibleRows}
        columns={customerAdvanceColumns()}
        newTable
        // sorted
        // sortOrder={sortOrder}
        // sortOrderBy={sortOrderBy}
        // handleSortChange={handleListSortChange}
      />
      <TablePagination
        rowsPerPageOptions={[5, 10, 20, 50]}
        component="div"
        // className={classes.tablePagination}
        count={rows.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Box>
  );
};

export default CustomerAdvanceProfileDetails;
