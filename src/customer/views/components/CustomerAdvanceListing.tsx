import { Stack, Typography, Grid, Box } from "@mui/material";
import React from "react";
import { makeStyles, useTheme } from "@material-ui/core";
import AutoCompleteSearchBar from "@saleor/components/AutoCompleteSearchBar/AutoCompleteSearchBar";
import TablePagination from "@mui/material/TablePagination";
import DataTable from "@saleor/components/DataTable/DataTable";
import { useHistory } from "react-router";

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

const CustomerAdvanceListing = () => {
  const classes = useStyles();
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [page, setPage] = React.useState(0);
  const navigate = useHistory();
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
                padding: "0 0.5rem",
                fontWeight: "bold",
                textDecoration: "underline",
                cursor: "pointer"
              }}
              onClick={() => {
                navigate.push("/customers/customer-advances/ajsldkjasjdl");
              }}
              marginLeft="5px"
            >
              Akash Pathak
            </Typography>
          </Stack>
        ),
        name: "Name",
        width: "150px",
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
              Noida sec - 40, near mandir
            </Typography>
          </Stack>
        ),
        name: "Address",
        width: "150px",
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
              xxxxxx3456
            </Typography>
          </Stack>
        ),
        name: "Mobile",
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
              hg116agi@gmail.com
            </Typography>
          </Stack>
        ),
        name: "Email",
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
              100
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
              100
            </Typography>
          </Stack>
        ),
        name: "Total Balance",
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
      }
    ];
  };
  const stats = [
    {
      label: "Advanced Received",
      value: "1000"
    },
    { label: "Advance Used", value: "100" },
    { label: "Total Balance", value: "100" }
  ];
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
    <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <Grid container>
        <Grid item md={6} xs={12}>
          <AutoCompleteSearchBar
            label="Search order by order no. or customer name"
            //   options={stores}
            //   getOptionLabel={option =>
            //     `${option.clientCode || ""} ${option.clientName || ""}`.trim()
            //   }
            //   inputValue={searchInputValue}
            //   noOptionsText={
            //     searchValue.length > 0 && !storeListLoading ? (
            //       "No results found"
            //     ) : (
            //       <LoaderComponent />
            //     )
            //   }
            //   onFocus={() => {
            //     setAddressSearchInputValue("");
            //     setAddressSearchValue("");
            //     setStoresByAddress([]);
            //   }}
            //   handleOnChange={(_, newValue, reason) => {
            //     if (reason === "clear") {
            //       setSearchInputValue("");
            //       // handleStoreChange(null);
            //     } else {
            //       handleStoreChange(newValue);
            //       setSearchInputValue(`${newValue.clientCode || ""}`.trim());
            //     }
            //   }}
            componentsProps={{
              paper: {
                sx: {
                  display: "none"
                }
              }, // Directly control Paper elevation
              popupIndicator: { style: { display: "none" } }
              // clearIndicator: {
              //   style: {
              //     display: searchInputValue.length > 0 ? "block" : "none"
              //   }
              // }
            }}
            //   onInputChange={(_, inputValue, reason) => {
            //     if (reason === "input") {
            //       setSearchInputValue(inputValue);
            //       handleSearch(inputValue, "code");
            //     }
            //   }}
            //   label="Search store by store name or store code."
            //   renderOption={(props, option) => {
            //     const addressParts = [
            //       option?.storeAddress?.streetAddress1,
            //       option?.storeAddress?.streetAddress2,
            //       option?.storeAddress?.cityArea,
            //       // option?.storeAddress?.postalCode,
            //       option?.storeAddress?.city,
            //       option?.storeAddress?.countryArea
            //       // option?.storeAddress?.country
            //     ]
            //       .filter(Boolean)
            //       .join(", ");
            //     return (
            //       <li {...props} key={option.id}>
            //         <Box sx={{ width: "100%" }}>
            //           <Box
            //             sx={{
            //               display: "flex",
            //               justifyContent: "space-between"
            //             }}
            //           >
            //             <Typography sx={{ fontWeight: "bold" }}>
            //               {option.clientName}
            //             </Typography>
            //             <Typography sx={{ fontWeight: "bold" }}>
            //               {option.clientCode}
            //             </Typography>
            //           </Box>
            //           <Typography>
            //             {addressParts || "No Address Available"}
            //           </Typography>
            //         </Box>
            //       </li>
            //     );
            //   }}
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
      {/* Customer Advance Table */}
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

export default CustomerAdvanceListing;
