import { makeStyles } from "@material-ui/core";
import { Height } from "@material-ui/icons";
import {
  Box,
  Grid,
  Skeleton,
  Stack,
  TablePagination,
  Typography,
  useTheme
} from "@mui/material";
import { Plus } from "@phosphor-icons/react";
import AutoCompleteSearchBar from "@saleor/components/AutoCompleteSearchBar/AutoCompleteSearchBar";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomDatePicker from "@saleor/components/CustomDatePicker/CustomDatePicker";
import DataTable from "@saleor/components/DataTable/DataTable";
import DialogMui from "@saleor/components/DialogMui/DialogMui";
import FilterSelectButton from "@saleor/components/FilterSelectButton/FilterSelectButton";
import NoResultsFoundBox from "@saleor/components/NoResultsFoundBox";
import TableSkeleton from "@saleor/components/TableSkeleton";
import useNotifier from "@saleor/hooks/useNotifier";
import useRunner from "@saleor/hooks/useRunner";
import useUser from "@saleor/hooks/useUser";
import React, { useMemo, useState } from "react";
import { useIntl } from "react-intl";
import { useLocation } from "react-router";

import AssignToRunnerDialog from "../components/AssignToRunnerDialog";
import { pickupsList_pickUps_pageInfo } from "../types/pickupsList";
import CustomerSearchBar from "./CustomerSearchBar";
import ExportPickupOrDropOffs from "./ExportPickupOrDropOffs";
import { useBulkAssignRunnerToPickup } from "./mutations";

const useStyles = makeStyles(
  theme => ({
    tablePagination: {
      "& .MuiTablePagination-selectLabel": {
        fontSize: "13.33px !important",
        color: "rgba(102, 112, 133, 1) !important"
      }
    }
  }),
  { name: "PickupTable" }
);

// const RunnerList = ({
//   handleClose,
//   selectedRows,
//   pickupListRefetch,
//   pickupMetricsRefetch,
//   setSelected,
//   setPage
// }) => {
//   const notify = useNotifier();
//   const intl = useIntl();
//   const { user, store } = useUser();
//   const { runnerListing } = useRunner();
//   const { data, loading, error } = runnerListing;
//   const theme = useTheme();

//   if (loading) {
//     return (
//       <Box sx={{ padding: "1rem", textAlign: "center" }}>
//         <Typography variant="body1">Loading...</Typography>
//       </Box>
//     );
//   }

//   if (error) {
//     return (
//       <Box sx={{ padding: "1rem", textAlign: "center" }}>
//         <Typography variant="body1" color="error">
//           Error loading runners.
//         </Typography>
//       </Box>
//     );
//   }

//   const [
//     bulkAssignRunner,
//     { count, loading: bulkAssignLoading }
//   ] = useBulkAssignRunnerToPickup({
//     onCompleted: async (data: any) => {
//       const errors = data?.bulkRunnerAssignToPickup?.PickUpErrors;
//       if (errors?.length) {
//         notify({
//           status: "error",
//           text: intl.formatMessage({
//             defaultMessage: "Error Assigning Runner",
//             description: errors[0].message,
//             id: "export_pickup_fail"
//           })
//         });
//       } else {
//         notify({
//           status: "success",
//           text: intl.formatMessage({
//             defaultMessage: "Assigned Runner",
//             description: "Runner was successfully assigned",
//             id: "export_pickup_success"
//           })
//         });
//         setSelected([]);
//         setPage(0);
//         pickupListRefetch();
//         pickupMetricsRefetch();
//       }
//       handleClose();
//     },
//     onError: (err: any) => {
//       notify({
//         status: "error",
//         text: intl.formatMessage({
//           defaultMessage: "Error Assigning Runner",
//           description: err.message || "An unknown error occurred",
//           id: "export_pickup_fail"
//         })
//       });
//       handleClose();
//     }
//   });

//   const [selectedRunner, setSelectedRunner] = React.useState(null);

//   const runners = data?.runners || [];

//   const handleRunnerAssign = runner => {
//     setSelectedRunner(runner.runnerId);
//     bulkAssignRunner({
//       variables: {
//         ids: selectedRows,
//         runner: runner.runnerId,
//         storeId: store?.id
//       }
//     });
//   };

//   return (
//     <Box
//       sx={{
//         padding: "0.5rem 1rem 1rem 1rem",
//         minWidth: "28rem",
//         display: "flex",
//         justifyContent: "center",
//         flexDirection: "column",
//         alignItems: "center",
//         [theme.breakpoints.down("sm")]: { minWidth: "18.75rem" }
//       }}
//     >
//       <Typography
//         variant="h2"
//         sx={{
//           color: "#FCBC0C",
//           fontSize: "1.375rem",
//           fontWeight: 800,
//           width: "100%",
//           textAlign: "start",
//           fontFamily: "Inter",
//           marginBottom: "1.5rem"
//         }}
//       >
//         Assign to Runner
//       </Typography>
//       <Box sx={{ width: "100%" }}>
//         {runners?.map(runner => (
//           <ButtonMui
//             key={runner.runnerId}
//             onClick={() => handleRunnerAssign(runner)}
//             fullWidth
//             buttonType={"primary"}
//             sx={{ fontSize: "1rem", fontWeight: 700, marginTop: "1rem" }}
//             disabled={bulkAssignLoading}
//           >
//             {bulkAssignLoading && selectedRunner === runner.runnerId
//               ? "Assigning..."
//               : runner.fullName}
//           </ButtonMui>
//         ))}
//       </Box>
//     </Box>
//   );
// };

const PickupTable = ({
  rows = [],
  columns = [],
  title = "",
  date = null,
  loading,
  type,
  pagination,
  loadMore,
  totalCount,
  handleDateChange,
  handleRunnerFilter,
  pickupFilter,
  handleSearchPickup,
  exportFilters,
  searchValue,
  selectedRows,
  setSelected,
  setSelectedRows,
  pickupListRefetch,
  pickupMetricsRefetch,
  setAllSelected,
  getRowId,
  screen
}: {
  rows: any[];
  columns: any[];
  title: string;
  loading: boolean;
  type: string;
  pagination: pickupsList_pickUps_pageInfo;
  loadMore: any;
  totalCount: number;
  date: string | null;
  pickupListRefetch: () => void;
  pickupMetricsRefetch: () => void;
  screen: string;
  handleDateChange: (value: string) => void;
  handleRunnerFilter: (id: string) => void;
  pickupFilter;
  handleSearchPickup: () => void;
  exportFilters: object;
  searchValue: any;
  setSelected: (selectedRows: any[]) => void;
  setAllSelected?: (value: boolean) => void;
  selectedRows?: string[];
  setSelectedRows?: (selectedRows: any[]) => void; 
  getRowId?: any[];
}) => {
  const classes = useStyles();
  const theme = useTheme();
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [openDialog, setOpenDialog] = React.useState(false);
  const [page, setPage] = useState(0);
  const { runnerListing } = useRunner();
  const [assignToRunnerOpen, setAssignToRunnerOpen] = useState<boolean>(false);
  const { data: runnerList, loading: runnerLoading } = runnerListing;
  const isFilterasUnassigned = type === "unassigned";

  const handleChangePage = (event: unknown, newPage: number) => {
    const currentPage = newPage + 1;
    const totalRows = currentPage * rowsPerPage;
    if (totalRows > rows?.length && pagination?.hasNextPage) {
      loadMore(
        (previousResults: any, fetchMoreResult: any) => ({
          pickUps: {
            ...fetchMoreResult?.pickUps,
            edges: [
              ...previousResults?.pickUps?.edges,
              ...fetchMoreResult?.pickUps?.edges
            ]
          }
        }),
        {
          first: rowsPerPage,
          after: pagination?.endCursor
        }
      );
    }
    setPage(newPage);
  };

  const visibleRows = React.useMemo(
    () => [...rows].slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [page, rowsPerPage, rows]
  );

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const rowsPerPageNew = parseInt(event.target.value, 10);
    if (rows?.length < rowsPerPageNew && pagination?.hasNextPage) {
      const rowsDiff = rowsPerPageNew - rowsPerPage;
      loadMore(
        (previousResults: any, fetchMoreResult: any) => ({
          pickUps: {
            ...fetchMoreResult?.pickUps,
            edges: [
              ...previousResults?.pickUps?.edges,
              ...fetchMoreResult?.pickUps?.edges
            ]
          }
        }),
        {
          first: rowsDiff,
          after: pagination?.endCursor
        }
      );
    }
    setRowsPerPage(rowsPerPageNew);
    setPage(0);
  };

  const handleClose = () => {
    setOpenDialog(false);
  };

  const handleBulkAssignClick = () => {
    setOpenDialog(true);
  };

  const runnerItem = useMemo(() => {
    if (runnerLoading) {
      return [{ key: "All", value: "null" }];
    }
    return [
      { key: "All", value: null },
      ...(runnerList?.runners?.map(runner => ({
        key: runner?.fullName || "Unknown",
        value: runner?.runnerId || ""
      })) || [])
    ];
  }, [runnerLoading, runnerList]);

  const handleFilterApply = (value: string) => {
    handleRunnerFilter(value);
  };

  React.useEffect(() => {
    setPage(0);
    setRowsPerPage(10);
  }, [pickupFilter, searchValue]);

  return (
    <Box>
      <Grid
        container
        spacing={2}
        alignItems={{
          xs: "flex-start",
          md: "center"
        }}
        justifyContent="space-between"
        sx={{ mt: 2, py: 1 }}
      >
        {/* Title */}
        <Grid item xs={12} md={3}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: "bold",
              fontFamily: "Inter"
            }}
          >
            {title}
          </Typography>
        </Grid>

        {/* Filters and Button */}

        <Grid item xs={12} md={9}>
          <Grid
            container
            spacing={2}
            sx={{
              justifyContent: "flex-end"
            }}
          >
            {/* Select Runner */}
            <Grid
              item
              xs={12}
              md={4}
              sx={{
                display: isFilterasUnassigned ? "none" : "flex"
              }}
            >
              {runnerLoading ? (
                <Skeleton variant="rectangular" width="100%" height={"100%"} />
              ) : (
                <FilterSelectButton
                  filterKey="srnReason"
                  label="Select Runner"
                  menuItems={runnerItem}
                  setFilterObject={() => {}}
                  handleApply={handleFilterApply}
                  sx={{ width: "100%", height: "100%" }}
                />
              )}
            </Grid>

            {/* Customer Search */}
            <Grid item xs={12} md={4}>
              <CustomerSearchBar
                handleCustomerSearchFilter={handleSearchPickup}
                setPage={setPage}
                width={"100%"}
                sx={{ height: "100%" }}
              />
            </Grid>

            {/* Date Picker */}
            <Grid item xs={12} md={4}>
              <CustomDatePicker
                value={date}
                label={"Pickup Date"}
                onChange={handleDateChange}
                inputFormat="DD-MM-YYYY"
                clearable
              />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
      <Box
        sx={{
          border: "1px solid #DCDFE4",
          borderRadius: "8.8px"
        }}
      >
        {loading ? (
          <TableSkeleton
            rows={rowsPerPage}
            columns={columns.length}
            sx={{ borderRadius: "8.8px" }}
          />
        ) : visibleRows.length === 0 ? (
          <NoResultsFoundBox />
        ) : (
          <>
            <Stack
              direction={"row"}
              sx={{ width: "100%", padding: "0.5rem", gap: "10px" }}
              justifyContent={"end"}
            >
              {/* <DialogMui openDialog={openDialog} onClose={handleClose}>
                {DialogBox()}
              </DialogMui> */}
              {/* Assign Button */}
              {(screen === "unassigned" || screen === "assigned") && (
                <ButtonMui
                  buttonType={
                    selectedRows?.length > 0 &&
                    (screen === "unassigned" || screen === "assigned")
                      ? "primary"
                      : "secondary"
                  }
                  onClick={() => setAssignToRunnerOpen(true)}
                  disabled={
                    !(
                      selectedRows?.length > 0 &&
                      (screen === "unassigned" || screen === "assigned")
                    )
                  }
                >
                  {screen === "unassigned"
                    ? "Assign To Runner"
                    : "Reassign To Runner"}
                </ButtonMui>
              )}

              <ExportPickupOrDropOffs
                exportFilters={exportFilters}
                selectedRows={selectedRows}
                setSelected={setSelected}
                location={location}
              />
            </Stack>
            <DataTable
              loading={loading}
              rows={visibleRows}
              tableRefetch={pickupListRefetch}
              columns={columns}
              newTable
              selectedRows={selectedRows}
              setSelectedRows={setSelectedRows}
              sorted={true}
              sx={{
                // scrollbar gutter height
                "&::-webkit-scrollbar": {
                  height: 8
                },
                // push the thumb down by padding the track
                "&::-webkit-scrollbar-track": {
                  backgroundColor: "#D9D9D9",
                  borderRadius: 8,
                  padding: "8px 0"
                },
                "&::-webkit-scrollbar-thumb": {
                  backgroundColor: "#E87928",
                  borderRadius: 8,
                  paddingTop: "8px"
                }
              }}
            />
            <Box
              sx={{
                border: "1px solid #DCDFE4",
                borderRadius: "0 0 8.8px 8.8px"
              }}
            >
              <TablePagination
                rowsPerPageOptions={[5, 10, 20, 50]}
                component="div"
                className={classes.tablePagination}
                count={totalCount}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
              />
              {selectedRows?.length > 0 &&
  (screen === "unassigned" || screen === "assigned") && (
    <AssignToRunnerDialog
      open={assignToRunnerOpen}
      handleClose={() => setAssignToRunnerOpen(false)}
      selectedOrders={selectedRows}
      setSelectedOrders={setSelected}
      setPage={setPage}
      pickupListRefetch={pickupListRefetch}
      pickupMetricsRefetch={pickupMetricsRefetch}
      setAllSelected={setAllSelected}
      rows={visibleRows}
      screen={screen}
      // 👇 new prop to tell dialog which runner is already assigned
      alreadyAssignedRunnerId={
        screen === "assigned"
          ? visibleRows.find(r =>
              selectedRows.includes(r?.node?.id || r?.id)
            )?.node?.runner?.runnerId ||
            visibleRows.find(r =>
              selectedRows.includes(r?.node?.id || r?.id)
            )?.node?.assignedRunner?.runnerId ||
            null
          : null
      }
      crossIcon
    />
)}

            </Box>
          </>
        )}
      </Box>
    </Box>
  );
};

export default PickupTable;
