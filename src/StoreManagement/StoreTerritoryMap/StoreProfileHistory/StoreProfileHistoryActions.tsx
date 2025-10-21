import { Box, Grid, Stack, SxProps, Theme, Typography } from "@mui/material";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader";
import React from "react";
import { useTerritoryEventCustomerLogs } from "../queries";
import MapButtonMui from "../components/MapButtonMui";
import { useTheme } from "@material-ui/core";
import DataTable from "@saleor/components/DataTable";
import TablePagination from "@mui/material/TablePagination";
import { makeStyles } from "@material-ui/core";
import useNotifier from "@saleor/hooks/useNotifier";
import { useIntl } from "react-intl";
import NoResultsFoundBox from "@saleor/components/NoResultsFoundBox";
import TableSkeleton from "@saleor/components/TableSkeleton";
import NotFound from "@saleor/NotFound";

interface StoreProfileHistoryActionsProps {
  [key: string]: any;
  openDialog: any;
  setOpenDialog: any;
  handleClose: () => void;
  refetch?: () => void;
  sx?: SxProps<Theme>;
}

const CustomerLogDialog = {
  title: null,
  content(openDialog) {
    const useStyles = () =>
      React.useMemo(
        () =>
          makeStyles(
            theme => ({
              tablePagination: {
                "& .MuiTablePagination-selectLabel": {
                  fontSize: "13.33px !important",
                  color: "rgba(102, 112, 133, 1) !important"
                }
              }
            }),
            { name: "CustomerDialog" }
          ),
        []
      )();
    const notify = useNotifier();
    const intl = useIntl();

    const [rowsPerPage, setRowsPerPage] = React.useState(10);
    const [page, setPage] = React.useState(0);
    const classes = useStyles();
    const theme = useTheme();
    const {
      data: territoryEventCustomerLogsData,
      loading: territoryEventCustomerLogsLoading,
      error: territoryEventCustomerLogsError,
      loadMore: territoryEventCustomerLogsLoadMoreData,
      refetch
    } = useTerritoryEventCustomerLogs({
      variables: { id: openDialog.props.eventId, first: rowsPerPage },
      skip: !openDialog.props.eventId,
      onError: err => {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "Logs Fetch Error",
            description: err,
            id: "logs_fetch_fail"
          })
        });
      }
    });

    const handleChangePage = (event: unknown, newPage: number) => {
      const currentPage = newPage + 1;
      const totalRows = currentPage * rowsPerPage;
      const pageInfo =
        territoryEventCustomerLogsData?.territoryEvent?.customerLogs.pageInfo;
      if (
        totalRows >
          territoryEventCustomerLogsData?.territoryEvent?.customerLogs.edges
            ?.length &&
        pageInfo?.hasNextPage
      ) {
        territoryEventCustomerLogsLoadMoreData(
          (previousResults: any, fetchMoreResult: any) => {
            return {
              territoryEvent: {
                ...fetchMoreResult?.territoryEvent,
                customerLogs: {
                  ...(fetchMoreResult?.territoryEvent?.customerLogs || {}),
                  edges: [
                    ...(previousResults?.territoryEvent.customerLogs.edges ||
                      []),
                    ...(fetchMoreResult?.territoryEvent.customerLogs.edges ||
                      [])
                  ]
                }
              }
            };
          },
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
      setRowsPerPage(rowsPerPageNew);
      setPage(0);
    };
    const visibleRows = React.useMemo(
      () =>
        [
          ...(territoryEventCustomerLogsData?.territoryEvent.customerLogs
            .edges || [])
        ].slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
      [page, rowsPerPage, territoryEventCustomerLogsLoading]
    );
    const customerListColumns = React.useMemo(() => {
      const theme = useTheme();

      const toTitleCase = (str: string = "") =>
        str
          .toLowerCase()
          .split(" ")
          .map(word => word.charAt(0).toUpperCase() + word.slice(1))
          .join(" ");

      const formatAddress = (address?: any) => {
        if (!address || typeof address !== "object") {
          return "No address available";
        }
        const parts = [
          address.streetAddress1,
          address.streetAddress2,
          address.companyName,
          address.cityArea,
          address.city,
          address.countryArea,
          address.postalCode
        ].filter(
          part => !!part && typeof part === "string" && part.trim() !== ""
        );
        return parts.length ? parts.join(", ") : "No address available";
      };

      return [
        {
          formatter: (row): React.ReactNode => {
            const gender =
              row?.node?.user?.extraData?.find(
                ({ key }: any) => key === "gender"
              )?.value ?? "";
            const prefix =
              gender === "MALE" ? "Mr." : gender === "FEMALE" ? "Ms." : "";
            const firstName = toTitleCase(row?.node?.user?.firstName || "");
            const lastName = toTitleCase(row?.node?.user?.lastName || "");

            return (
              <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography variant="body2">
                  {`${prefix} ${firstName} ${lastName}`.trim() || "NA"}
                </Typography>
              </Stack>
            );
          },
          name: "Name",
          border: "unset",
          width: "200px",
          // align: "center",
          stylesHead: {
            fontSize: "0.8rem !important",
            fontWeight: "bold",
            background: theme.palette.grey[200],
            py: "1rem",
            width: "200px"
          },
          stylesBody: {
            border: `1px solid ${theme.palette.grey[200]}`,
            background: "rgba(249, 250, 251, 1)",
            width: "200px"
          }
        },
        {
          formatter: (row): React.ReactNode => {
            const addressText = formatAddress(
              row?.node?.user?.defaultShippingAddress
            );
            return (
              <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography variant="body2">{addressText}</Typography>
              </Stack>
            );
          },
          name: "Address(Flat,Society)",
          border: "unset",
          // align: "center",
          stylesHead: {
            fontSize: "0.8rem !important",
            fontWeight: "bold",
            background: theme.palette.grey[200],
            py: "1rem",
            width: "250px"
          },
          stylesBody: {
            border: `1px solid ${theme.palette.grey[200]}`,
            background: "rgba(249, 250, 251, 1)",
            width: "250px"
          }
        },
        {
          formatter: (row): React.ReactNode => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
              <Typography variant="body2">
                {row?.node?.user?.phone || "NA"}
              </Typography>
            </Stack>
          ),
          name: "Mobile",
          border: "unset",
          align: "center",
          stylesHead: {
            fontSize: "0.8rem !important",
            fontWeight: "bold",
            background: theme.palette.grey[200],
            py: "1rem",
            width: "150px"
          },
          stylesBody: {
            border: `1px solid ${theme.palette.grey[200]}`,
            background: "rgba(249, 250, 251, 1)",
            width: "150px"
          }
        },
        {
          formatter: (row): React.ReactNode => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
              <Typography variant="body2">
                {row?.node?.user?.email || "NA"}
              </Typography>
            </Stack>
          ),
          name: "Email",
          border: "unset",
          // align: "center",
          stylesHead: {
            fontSize: "0.8rem !important",
            fontWeight: "bold",
            background: theme.palette.grey[200],
            py: "1rem",
            width: "150px"
          },
          stylesBody: {
            border: `1px solid ${theme.palette.grey[200]}`,
            background: "rgba(249, 250, 251, 1)",
            width: "150px"
          }
        },
        {
          formatter: (row): React.ReactNode => {
            const oldStore = row?.node?.oldStore;
            const storeAddress = oldStore?.storeAddress;

            const clientCode = oldStore?.clientCode?.trim();
            const clientName = oldStore?.clientName?.trim();
            const addressText = formatAddress(storeAddress);

            const hasClientDetails = !!clientCode || !!clientName;

            const displayText = hasClientDetails
              ? `${clientCode || ""}: ${clientName || ""} - ${addressText}`
              : "Unassigned";

            return (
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
                  {displayText}
                </Typography>
              </Stack>
            );
          },
          name: "Before Conflict",
          border: "unset",
          align: "center",
          stylesHead: {
            fontSize: "0.8rem !important",
            fontWeight: "bold",
            background: theme.palette.grey[200],
            py: "1rem",
            width: "250px"
          },
          stylesBody: {
            border: `1px solid ${theme.palette.grey[200]}`,
            background: "rgba(249, 250, 251, 1)",
            width: "250px"
          }
        },
        {
          formatter: (row): React.ReactNode => {
            const newStore = row?.node?.newStore;
            const storeAddress = newStore?.storeAddress;

            const clientCode = newStore?.clientCode?.trim();
            const clientName = newStore?.clientName?.trim();
            const addressText = formatAddress(storeAddress);

            const hasClientDetails = !!clientCode || !!clientName;

            const displayText = hasClientDetails
              ? `${clientCode || ""}: ${clientName || ""} - ${addressText}`
              : "Unassigned";

            return (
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
                  {displayText}
                </Typography>
              </Stack>
            );
          },
          name: "After Conflict",
          border: "unset",
          align: "center",
          stylesHead: {
            fontSize: "0.8rem !important",
            fontWeight: "bold",
            background: theme.palette.grey[200],
            py: "1rem",
            width: "250px"
          },
          stylesBody: {
            border: `1px solid ${theme.palette.grey[200]}`,
            background: "rgba(249, 250, 251, 1)",
            width: "250px"
          }
        }

        // {
        //   formatter: (row): React.ReactNode => {
        //     const { action, store, selectedStore } = customerDialog;
        //     const migrationType = customerDialog.migrationType;
        //     const isDelete = action === PolygonActionEnum.DELETE_POLYGON;

        //     const storeAddressText = formatAddress(store?.storeAddress);
        //     const selectedStoreAddressText = formatAddress(
        //       selectedStore?.storeAddress
        //     );
        //     const rowAddressText = formatAddress(row?.client?.storeAddress);
        //     const displayText =
        //       (migrationType === "migrationSummary" ||
        //         migrationType === "assignedCount") &&
        //       isDelete
        //         ? `${
        //             store?.clientCode
        //               ? `${store?.clientCode} - ${storeAddressText}`
        //               : "N/A"
        //           }`
        //         : (migrationType === "migrationSummary" ||
        //             migrationType === "assignedCount") &&
        //           !isDelete
        //         ? `${
        //             selectedStore?.clientCode
        //               ? `${selectedStore?.clientCode} - ${selectedStoreAddressText}`
        //               : "N/A"
        //           }`
        //         : migrationType === "migrationSummaryToOtherStores"
        //         ? `${
        //             row?.client?.clientCode
        //               ? `${row?.client?.clientCode} - ${rowAddressText}`
        //               : "N/A"
        //           }`
        //         : "N/A";

        //     return (
        //       <Stack
        //         direction="row"
        //         spacing={2}
        //         sx={{ alignItems: "center", justifyContent: "center" }}
        //       >
        //         <Typography
        //           variant="body2"
        //           sx={{ padding: "0 0.5rem" }}
        //           marginLeft="5px"
        //         >
        //           {displayText}
        //         </Typography>
        //       </Stack>
        //     );
        //   },
        //   name: "After Conflict",
        //   border: "unset",
        //   align: "center",
        //   stylesHead: {
        //     fontSize: "0.8rem !important",
        //     fontWeight: "bold",
        //     background: theme.palette.grey[200],
        //     py: "1rem",
        //     width: "250px"
        //   },
        //   stylesBody: {
        //     border: `1px solid ${theme.palette.grey[200]}`,
        //     background: "rgba(249, 250, 251, 1)",
        //     width: "250px"
        //   }
        // }
      ];
    }, [openDialog]);

    React.useEffect(() => {
      setPage(0);
      setRowsPerPage(10);
    }, [openDialog]);
    return (
      <Stack spacing={2} width={"70rem"}>
        {/* {JSON.stringify(customerDialog)} */}
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography
            variant="h6"
            sx={{ fontWeight: 600, fontFamily: "Inter" }}
          >
            Customers Logs
          </Typography>
          {/* <ExportCustomerConflictButton
              action={customerDialog?.action}
              polygonId={
                customerDialog?.action === PolygonActionEnum.DELETE_POLYGON ||
                customerDialog?.action === PolygonActionEnum.ASSIGN_POLYGON ||
                customerDialog?.action === PolygonActionEnum.EDIT_POLYGON
                  ? customerDialog.polygon?.id || null
                  : null
              }
              territoryId={
                customerDialog?.action === PolygonActionEnum.ASSIGN_POLYGON ||
                customerDialog?.action === PolygonActionEnum.ADD_NEW_POLYGON
                  ? customerDialog.territoryId || null
                  : null
              }
              coordinates={
                customerDialog?.action === PolygonActionEnum.ADD_NEW_POLYGON ||
                customerDialog?.action === PolygonActionEnum.EDIT_POLYGON
                  ? customerDialog.polygon?.coordinates || []
                  : []
              }
            /> */}
        </Box>
        {territoryEventCustomerLogsError ? (
          <></>
        ) : territoryEventCustomerLogsLoading ? (
          <TableSkeleton
            rows={rowsPerPage}
            columns={customerListColumns.length}
            sx={{ borderRadius: "8.8px" }}
          />
        ) : visibleRows.length === 0 ? (
          <NoResultsFoundBox noSubtitle message="No log found" />
        ) : (
          <>
            <DataTable
              sx={{ borderRadius: "0" }}
              rows={visibleRows}
              columns={customerListColumns}
              newTable
              // sorted={true}
            />
            <TablePagination
              rowsPerPageOptions={[5, 10, 20, 50]}
              component="div"
              className={classes.tablePagination}
              count={
                territoryEventCustomerLogsData?.territoryEvent?.customerLogs
                  .totalCount || 0
              }
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
            />
          </>
        )}
      </Stack>
    );
  },
  actions(openDialog) {
    return null;
  }

  //   actions(openDialog) {
  //     return (
  //       <Grid
  //         container
  //         alignItems="center"
  //         sx={{
  //           mt: 2,
  //           width: "100%",
  //           justifyContent: { xs: "center", sm: "end" }
  //         }}
  //         direction={{ xs: "column-reverse", sm: "row" }}
  //         gap={1}
  //       >
  //         <Grid
  //           item
  //           xs={11}
  //           sm={3}
  //           width={{ xs: "100%", sm: "auto" }}
  //           sx={{
  //             display: "flex",
  //             justifyContent: "end"
  //           }}
  //         >
  //           <MapButtonMui
  //             onClick={openDialog.closeDialog}
  //             fullWidth
  //             buttonType={"secondary"}
  //             disabled={openDialog?.props?.loading}
  //             sx={{ height: "3rem", width: "100%" }}
  //           >
  //             No
  //           </MapButtonMui>
  //         </Grid>
  //         <Grid
  //           item
  //           xs={11}
  //           width={{ xs: "100%", sm: "auto" }}
  //           sm={3}
  //           sx={{
  //             display: "flex",
  //             justifyContent: "end"
  //           }}
  //         >
  //           <MapButtonMui
  //             onClick={() => {
  //               openDialog.submit();
  //             }}
  //             fullWidth
  //             buttonType={openDialog?.props?.loading ? "secondary" : "primary"}
  //             disabled={openDialog?.props?.loading}
  //             sx={{
  //               height: "3rem",
  //               width: "100%"
  //             }}
  //           >
  //             {openDialog?.props?.loading ? <CustomLoader size={25} /> : "Yes"}
  //           </MapButtonMui>
  //         </Grid>
  //       </Grid>
  //     );
  //   }
};

const StoreProfileHistoryActions = ({
  openDialog,
  setOpenDialog,
  handleClose,
  refetch,
  sx,
  ...props
}: StoreProfileHistoryActionsProps) => {
  const theme = useTheme();

  const renderDialogProps = () => {
    switch (openDialog?.dialog) {
      case "customerLog":
        return CustomerLogDialog;
      default:
        return {
          title: null,
          content(openDialog) {
            return null;
          },
          actions(openDialog) {
            return null;
          }
        };
    }
  };
  return (
    <>
      <CustomDialogMui
        open={openDialog?.enable}
        actions={renderDialogProps().actions(openDialog)}
        title={renderDialogProps().title}
        handleClose={handleClose}
        // closeIcon={false}
        backDropClick={false}
        disableEscapeKeyDown
        sx={{
          "& .MuiDialog-paper": {
            borderRadius: "20px",
            width: "auto", // allow growing based on content
            maxWidth: "unset", // remove MUI's default 600px max
            [theme.breakpoints.up("md")]: {
              minWidth: "30rem"
            }
          },
          "& .MuiDialogContent-root": {
            maxHeight: "60vh", // enable scrolling
            overflowY: "auto" // enable scrollbar
          },
          ...sx
        }}
        {...props}
      >
        {renderDialogProps().content(openDialog)}
      </CustomDialogMui>
    </>
  );
};

export default StoreProfileHistoryActions;
