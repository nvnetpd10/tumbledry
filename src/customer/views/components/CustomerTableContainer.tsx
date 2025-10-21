import { makeStyles } from "@material-ui/core";
import { useTheme } from "@material-ui/core/styles";
import { Box, Chip, Grid, Stack, Tab, Tabs, Typography } from "@mui/material";
import Dialog from "@mui/material/Dialog";
import { styled } from "@mui/material/styles";
import TablePagination from "@mui/material/TablePagination";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader";
import NoResultsFoundBox from "@saleor/components/NoResultsFoundBox";
import TableSkeleton from "@saleor/components/TableSkeleton";
import { WindowTitle } from "@saleor/components/WindowTitle";
import { useCustomersListingQuery } from "@saleor/customer/views/queries.ts";
import useNotifier from "@saleor/hooks/useNotifier";
import useUser from "@saleor/hooks/useUser.ts";
import { sectionNames } from "@saleor/intl";
import { isUserAdmin } from "@saleor/misc";
import { DateRange } from "materialui-daterange-picker";
import React, { useState } from "react";
import { useIntl } from "react-intl";
import { useHistory } from "react-router";
import { globalFonts } from "@saleor/theme";
import CustomerSearchBar from "./CustomerSearchBar";
import CustomerTable from "./CustomerTable";
import ExportCustomers from "./ExportCustomers";
import FilterSelectMui from "@saleor/components/FilterSelect/CommonFilter";
import { OrderDirection } from "@saleor/types/globalTypes";

const useStyles = makeStyles(
  theme => ({
    tablePagination: {
      "& .MuiTablePagination-selectLabel": {
        fontSize: "13.33px !important",
        color: "rgba(102, 112, 133, 1) !important"
      },
      "& .MuiTablePagination-toolbar": {
        width: "100%",
        display: "flex",
        justifyContent: "space-between",
        paddingLeft: "0px"
      },
      "& .MuiTablePagination-spacer": {
        display: "none"
      }
    },
    container: {
      border: "1.11px solid rgba(220, 223, 228, 1)",
      borderRadius: "22px",
      backgroundColor: "white",
      overflow: "hidden",
      marginTop: "1.5rem !important"
    },
    filterBox: {
      padding: "0.5rem 25px"
    },
    filterButton: {
      "& .MuiTypography-root": {
        color: "#454545 !important",
        fontSize: "12px !important",
        fontWeight: 600,
        marginTop: "2px !important",
        fontFamily: "poppins",
        width: "fit-content !important"
      },
      "& .MuiOutlinedInput-notchedOutline": {
        border: "1px solid #b0b0b0 !important",
        borderRadius: "0.7rem !important"
      },
      "& .MuiOutlinedInput-input": {
        padding: "8px 14px 8px 0px !important"
      }
    },
    dateRangePicker: {},
    datePickerOverlay: {
      position: "absolute",
      display: "flex",
      alignItems: "center",
      marginBottom: "10px",
      flexDirection: "column",
      zIndex: 3,
      "& .MuiPaper-elevation5": {
        border: "1px solid rgba(67, 74, 96, 0.5) !important",
        borderRadius: "8px !important"
      },

      "& .materialui-daterange-picker-MuiGrid-wrap-xs-nowrap-14": {
        flexDirection: "row-reverse !important"
      },
      "& .materialui-daterange-picker-makeStyles-filled-175": {
        backgroundColor: `${theme.palette.primary.main} !important`
      },
      "& .materialui-daterange-picker-makeStyles-highlighted-176": {
        backgroundColor: "rgba(238, 255, 166, 1) !'important"
      },
      "& .materialui-daterange-picker-MuiListItem-button-190:focus": {
        backgroundColor: theme.palette.primary.main
      },
      "& .materialui-daterange-picker-MuiListItem-root-182.materialui-daterange-picker-MuiListItem-selected-192": {
        backgroundColor: `${theme.palette.primary.main} !important`,
        color: "#FFF !important"
      },
      "& .materialui-daterange-picker-MuiListItem-button-190:hover": {
        backgroundColor: `${theme.palette.primary.main} !important`
      }
    }
  }),
  { name: "CustomerTableContainer" }
);

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2)
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1)
  },
  "& .MuiDialog-paper": {
    [theme.breakpoints.up("md")]: {
      minWidth: "30rem"
    }
  }
}));
const CustomerTableContainer = () => {
  const classes = useStyles();
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [page, setPage] = useState(0);
  const [open, setOpen] = React.useState(false);
  const [dateRange, setDateRange] = React.useState<DateRange>({});
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const intl = useIntl();
  const { user, store } = useUser();
  const isAdmin = isUserAdmin(user) || false;
  const [selectedStore, setSelectedStore] = useState<string>(
    user.client?.clientCode || ""
  );
  const [filterOption, setFilterOption] = useState("All");
  const [customerList, setCustomerList] = useState([]);
  const notify = useNotifier();
  const navigate = useHistory();
  const [sortOrder, setSortOrder] = React.useState<"asc" | "desc">("asc");
  const [sortOrderBy, setSortOrderBy] = React.useState<string | null>(null);
  const {
    data: customersListData,
    loading: customersListLoading,
    error: customersListError,
    loadMore: customersListLoadMoreData,
    refetch
  } = useCustomersListingQuery({
    displayLoader: true,
    variables: {
      first: rowsPerPage,
      filter: {
        ...(store?.id ? { store: [store?.id] } : {})
      },
      ...(sortOrder && sortOrderBy
        ? {
            sortBy: {
              direction:
                sortOrder === "asc" ? OrderDirection.ASC : OrderDirection.DESC,
              field: sortOrderBy
            }
          }
        : {
          sortBy: {
            direction: "DESC",
            field: "DATE_JOINED"
          }
        }),
      packageFirst: 10
    },
    skip: !store?.id
  });

  const handleListSortChange = (newSortOrder, newSortOrderBy) => {
    setSortOrder(newSortOrder);
    setSortOrderBy(newSortOrderBy);
    setPage(0);
  };

  const tabs = [
    {
      count: customersListData?.customers?.totalCount || 0,
      value: "",
      label: "All"
    }
  ];
  React.useEffect(() => {
    if (customersListLoading) {
      return;
    }
    if (customersListError) {
      const againRefetch = async () => {
        await refetch();
      };
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Customer Fetch Error",
          description: customersListError,
          id: "customers_list_fetch_fail"
        })
      });
      setTimeout(() => {
        againRefetch();
      }, 3000);
      return;
    }
  }, [customersListLoading]);

  // const handleClickOpen = () => {
  //   setOpen(true);
  // };
  // const handleClose = () => {
  //   setOpen(false);
  // };
  // const toggle = () => setOpen(!open);
  const theme = useTheme();
  // const handleChangePage = (event: unknown, newPage: number) => {
  //   setPage(newPage);
  // };
  React.useEffect(() => {
    setPage(0);
    setRowsPerPage(10);
  }, [selectedStore]);
  const handleChangePage = (event: unknown, newPage: number) => {
    const currentPage = newPage + 1;
    const totalRows = currentPage * rowsPerPage;
    const pageInfo = customersListData.customers?.pageInfo;
    if (
      totalRows > customersListData.customers?.edges?.length &&
      pageInfo?.hasNextPage
    ) {
      customersListLoadMoreData(
        (previousResults: any, fetchMoreResult: any) => ({
          customers: {
            ...fetchMoreResult?.customers,
            edges: [
              ...previousResults?.customers?.edges,
              ...fetchMoreResult?.customers?.edges
            ]
          }
        }),
        {
          first: rowsPerPage,
          after: pageInfo?.endCursor
        }
      );
    }
    setPage(newPage);
  };
  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const rowsPerPageNew = parseInt(event.target.value, 10);

    customersListLoadMoreData(
      (previousResults: any, fetchMoreResult: any) => ({
        customers: {
          ...fetchMoreResult?.customers
        }
      }),
      {
        first: rowsPerPageNew
      }
    );
    setRowsPerPage(rowsPerPageNew);
    setPage(0);
  };

  const visibleRows = React.useMemo(
    () =>
      [...(customersListData?.customers?.edges || [])].slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
      ),
    [page, rowsPerPage, customersListLoading]
  );

  return (
    <>
      <WindowTitle title={intl.formatMessage(sectionNames.customers)} />
      <Stack spacing={1}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 2
          }}
        ></Box>

        <Grid container rowGap={1}>
          <Grid item xs={12} md={6}>
            <CustomerSearchBar />
          </Grid>
          <Grid
            item
            xs={12}
            md={6}
            display={"flex"}
            flexDirection={{ xs: "column", sm: "row" }}
            justifyContent={{ xs: "flex-start", md: "flex-end" }}
            gap={1}
          >
            <FilterSelectMui
              value={filterOption}
              label="Customer "
              items={{
                All: "All",
                VIP: "VIP",
                Migrated: "MIGRATED"
              }}
              onChange={event => {
                const value: string = (event.target as HTMLInputElement).value;
                setFilterOption(value);
              }}
              searchable={false}
              className={classes.filterButton}
              width={"130px"}
            />
            <ExportCustomers selectedStore={selectedStore} />
            <ButtonMui
              buttonType="primary"
              onClick={() => navigate.push("/customers/add")}
              sx={{
                padding: "0.5rem 0.8rem !important",
                borderRadius: "0.9rem",
                display: "flex",
                gap: "0.5rem",
                fontFamily: `${globalFonts.poppins} !important`,
                fontSize: "12px",
                fontWeight: 600
              }}
            >
              Add Customer
            </ButtonMui>
          </Grid>
        </Grid>

        {/* {isAdmin ? (
          <Box sx={{ marginTop: "1rem" }}>
            <SelectStore
              selectedStore={selectedStore}
              setSelectedStore={setSelectedStore}
            />
          </Box>
        ) : (
          <></>
        )} */}
        {customersListLoading || !customersListData ? (
          <Box className={classes.container}>
            <TableSkeleton columns={6} rows={rowsPerPage} />
          </Box>
        ) : visibleRows.length === 0 ? (
          <NoResultsFoundBox onRetry={refetch}></NoResultsFoundBox>
        ) : (
          <>
            <Box className={classes.container}>
              <CustomerTable
                rows={visibleRows}
                loading={customersListLoading}
                sortOrder={sortOrder}
                sortOrderBy={sortOrderBy}
                handleListSortChange={handleListSortChange}
              />
            </Box>
            <TablePagination
              rowsPerPageOptions={[]}
              component="div"
              className={classes.tablePagination}
              count={customersListData?.customers?.totalCount || 0}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              labelDisplayedRows={({ from, to }) => (
                <span>
                  <span
                    style={{
                      color: "#E77A50",
                      fontWeight: 600,
                      fontSize: "14px",
                      fontFamily: "poppins"
                    }}
                  >
                    {from}
                  </span>
                  <span
                    style={{
                      color: "#737373",
                      fontWeight: 400,
                      fontSize: "14px",
                      fontFamily: "poppins"
                    }}
                  >
                    {" - "}
                    {to}
                  </span>
                </span>
              )}
              sx={{
                "& .MuiIconButton-root": {
                  border: "1px solid #B0B0B0 !important",
                  margin: "5px",
                  borderRadius: "10px",
                  padding: "2px"
                },
                "& .MuiSvgIcon-root": {
                  height: "27px",
                  width: "27px",
                  padding: "0px"
                }
              }}
            />
          </>
        )}

        {/* <BootstrapDialog
          onClose={handleClose}
          aria-labelledby="customized-dialog-title"
          open={open}
          onBackdropClick={({ onClose }) => {
            onClose(() => {});
          }}
        >
          <DialogTitle
            variant="h5"
            sx={{ m: 0, p: 2, fontWeight: "bold" }}
            id="customized-dialog-title"
          >
            Export Customer OTP Verification
          </DialogTitle>
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={theme => ({
              position: "absolute",
              right: 8,
              top: 8,
              color: theme.palette.grey[500]
            })}
          >
            <X size={20} />
          </IconButton>
          <DialogContent>
            <OtpVerificationModal otpLength={6} value={{ email: user.email }} />
          </DialogContent>
          <DialogActions></DialogActions>
        </BootstrapDialog> */}
      </Stack>
    </>
  );
};

export default CustomerTableContainer;
