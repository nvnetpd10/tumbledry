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
import AutoCompleteSearchBar from "@saleor/components/AutoCompleteSearchBar/AutoCompleteSearchBar";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomDatePicker from "@saleor/components/CustomDatePicker/CustomDatePicker";
import DataTable from "@saleor/components/DataTable/DataTable";
import FilterSelectButton from "@saleor/components/FilterSelectButton/FilterSelectButton";
import NoResultsFoundBox from "@saleor/components/NoResultsFoundBox";
import TableSkeleton from "@saleor/components/TableSkeleton";
import useRunner from "@saleor/hooks/useRunner";
import React, { useMemo, useState } from "react";
import { useLocation } from "react-router";

import AssignToRunnerDialog from "../components/AssignToRunnerDialog";
import { pickupsList_pickUps_pageInfo } from "../types/pickupsList";
import CustomerSearchBar from "./CustomerSearchBar";
import ExportPickupOrDropOffs from "./ExportPickupOrDropOffs";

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

const AllPickupTable = ({
  rows = [],
  columns = [],
  title = "",
  date = null,
  selectedRows = [],
  setSelectedRows,
  loading,
  type,
  pagination,
  loadMore,
  totalCount,
  handleDateChange,
  handleRunnerFilter,
  pickupFilter,
  handleSearchPickup,
  exportFilters
}: {
  rows: any[];
  columns: any[];
  title: string;
  loading: boolean;
  selectedRows: any[];
  setSelectedRows: (selectedRows: any[]) => void;
  type: string;
  pagination: pickupsList_pickUps_pageInfo;
  loadMore: any;
  totalCount: number;
  date: string | null;
  handleDateChange: (value: string) => void;
  handleRunnerFilter: (id: string) => void;
  pickupFilter;
  handleSearchPickup: () => void;
  exportFilters: object;
}) => {
  const classes = useStyles();
  const theme = useTheme();
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [page, setPage] = useState(0);
  const { runnerListing } = useRunner();
  const { data: runnerList, loading: runnerLoading } = runnerListing;
  const [assignToRunnerOpen, setAssignToRunnerOpen] = useState<boolean>(false);
  const isFilterasUnassigned = type === "unassigned";
  const route = useLocation();

  const handleChangePage = (event: unknown, newPage: number) => {
    const currentPage = newPage + 1;
    const totalRows = currentPage * rowsPerPage;
    if (totalRows > rows?.length && pagination?.hasNextPage) {
      loadMore(
        (previousResults: any, fetchMoreResult: any) => ({
          allPickupsOrders: {
            ...fetchMoreResult?.allPickupsOrders,
            edges: [
              ...previousResults?.allPickupsOrders?.edges,
              ...fetchMoreResult?.allPickupsOrders?.edges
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
    () =>
      (Array.isArray(rows) ? [...rows] : [])?.slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
      ),
    [page, rowsPerPage, rows]
  );

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const rowsPerPageNew = parseInt(event.target.value, 10);

    loadMore(
      (previousResults: any, fetchMoreResult: any) => ({
        allPickupsOrder: {
          ...fetchMoreResult?.allPickupsOrder
        }
      }),
      {
        first: rowsPerPageNew
      }
    );
    setRowsPerPage(rowsPerPageNew);
    setPage(0);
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
  }, [pickupFilter]);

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
          borderRadius: "8.8px 8.8px 0 0"
        }}
      >
        {loading ? (
          <TableSkeleton rows={rowsPerPage} columns={columns.length} />
        ) : visibleRows.length === 0 ? (
          <NoResultsFoundBox />
        ) : (
          <>
            <Stack
              direction={"row"}
              sx={{ width: "100%", padding: "0.5rem" }}
              justifyContent={"end"}
            >
              <ExportPickupOrDropOffs exportFilters={exportFilters} />
            </Stack>
            <DataTable
              loading={loading}
              newTable
              selectedRows={selectedRows}
              setSelectedRows={setSelectedRows}
              rows={visibleRows}
              columns={columns}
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
            </Box>
            <AssignToRunnerDialog
              open={assignToRunnerOpen}
              handleClose={() => setAssignToRunnerOpen(false)}
              selectedRows={[]}
              setSelectedRows={() => {}}
            />
          </>
        )}
      </Box>
    </Box>
  );
};

export default AllPickupTable;
