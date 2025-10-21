import { makeStyles } from "@material-ui/core";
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
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomDatePicker from "@saleor/components/CustomDatePicker/CustomDatePicker";
import DataTable from "@saleor/components/DataTable/DataTable";
import DialogMui from "@saleor/components/DialogMui/DialogMui";
import FilterSelectButton from "@saleor/components/FilterSelectButton/FilterSelectButton";
import NoResultsFoundBox from "@saleor/components/NoResultsFoundBox";
import TableSkeleton from "@saleor/components/TableSkeleton";
import useNotifier from "@saleor/hooks/useNotifier";
import useRunner from "@saleor/hooks/useRunner";
import useUser from "@saleor/hooks/useUser.ts";
import { drop } from "lodash";
import moment from "moment-timezone";
import React, { useState } from "react";
import { useIntl } from "react-intl";

import AssignToRunnerDialog from "../components/AssignToRunnerDialog";
import { dropOffList_dropOffs_pageInfo } from "../types/dropoffList";
import ExportPickupOrDropOffs from "./ExportPickupOrDropOffs";
import { useBulkAssignRunnerToDropOff } from "./mutations";

const useStyles = makeStyles(
  theme => ({
    tablePagination: {
      "& .MuiTablePagination-selectLabel": {
        fontSize: "13.33px !important",
        color: "rgba(102, 112, 133, 1) !important"
      }
    }
  }),
  { name: "DropOffTable" }
);



const DropOffTable = ({
  rows = [],
  columns = [],
  title = "",
  loading,
  pagination,
  totalCount,
  loadMore,
  date = null,
  handleDateChange,
  dropOffFilter,
  handleRunnerFilter,
  isFilterasUnassigned,
  searchDropoff,
  selectedRows,
  dropOffRefetch,
  dropOffMetricsRefetch,
  setSelectedRows,
  setAllSelected,
  setSelected,
  exportFilters,
  screen,
  dropOffCountRefetch, // Add this for dropoff count API
  dropOffAssignedRefetch, // Add this for assigned dropoffs panel
  dropOffPendingRefetch // Add this for pending delivery panel
}: {
  rows: any[];
  columns: any[];
  title: string;
  pagination: dropOffList_dropOffs_pageInfo; 
  totalCount: number;
  loading: any;
  loadMore: any;
  date: string | null;
  handleDateChange: (value: string) => void;
  dropOffFilter: string | null;
  handleRunnerFilter: (value: string) => void;
  isFilterasUnassigned: boolean;
  searchDropoff: any;
  selectedRows: string[];
  dropOffRefetch?: any;
  dropOffMetricsRefetch?: any;
  setAllSelected?: (value: boolean) => void;
  exportFilters?: any;
  screen?: string;
  setSelected: (selectedRows: any[]) => void;
  dropOffCountRefetch?: any; // Add this
  dropOffAssignedRefetch?: any; // Add this  
  dropOffPendingRefetch?: any; // Add this
}) => {
  const classes = useStyles();
  const theme = useTheme();
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [page, setPage] = useState(0);
  const { runnerListing } = useRunner();
  const [assignToRunnerOpen, setAssignToRunnerOpen] = useState<boolean>(false);
  const { data: runnerList, loading: runnerLoading } = runnerListing;
  const [openDialog, setOpenDialog] = React.useState(false);

  const handleChangePage = (event: unknown, newPage: number) => {
    const currentPage = newPage + 1;
    const totalRows = currentPage * rowsPerPage;
    if (totalRows > rows?.length && pagination?.hasNextPage) {
      loadMore(
        (previousResults: any, fetchMoreResult: any) => ({
          dropOffs: {
            ...fetchMoreResult?.dropOffs,
            edges: [
              ...previousResults?.dropOffs?.edges,
              ...fetchMoreResult?.dropOffs?.edges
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
          dropOffs: {
            ...fetchMoreResult?.dropOffs,
            edges: [
              ...previousResults?.dropOffs?.edges,
              ...fetchMoreResult?.dropOffs?.edges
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
  
  const runnerItem = React.useMemo(() => {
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
  
  React.useEffect(() => {
    setPage(0);
    setRowsPerPage(10);
  }, [dropOffFilter, searchDropoff]);
  
  const handleFilterApply = (value: string) => {
    handleRunnerFilter(value);
  };
  
  return (
    <Box>
      <Grid
        container
        spacing={2}
        alignItems={{ xs: "flex-start", md: "center" }}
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

            {/* Date Picker */}
            <Grid item xs={12} md={4}>
              <CustomDatePicker
                value={date}
                label={"Drop off Date"}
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
              selectedRows={selectedRows}
              setSelectedRows={setSelectedRows}
              columns={columns}
              newTable
              sorted={true}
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
                    setAllSelected={setAllSelected}
                    setPage={setPage}
                    dropOffListRefetch={dropOffRefetch}
                    dropOffMetricsRefetch={dropOffMetricsRefetch}
                    rows={visibleRows}
                    screen={screen}
                    pickupCountRefetch={dropOffCountRefetch} 
                    dropOffAssignedRefetch={dropOffAssignedRefetch} 
                    dropOffPendingRefetch={dropOffPendingRefetch} 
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

export default DropOffTable;
