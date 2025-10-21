import { makeStyles } from "@material-ui/core";
import { Box, Stack, Typography, useTheme } from "@mui/material";
import TablePagination from "@mui/material/TablePagination";
import DataTable from "@saleor/components/DataTable/DataTable";
import NoResultsFoundBox from "@saleor/components/NoResultsFoundBox";
import TableSkeleton from "@saleor/components/TableSkeleton";
import React, { FC, useState } from "react";
interface SummaryContainerProps {
  summaryHeading: string;
  listHeading: string;
  summaryRows: DiscountSummaryTypes[];
  summaryColumns: any[];
  listRows: DiscountListTypes[];
  listColumns: any[];
  loading?: boolean;
  summaryActionButtons?: React.ReactNode;
  listActionButtons?: React.ReactNode;
  rowsPerPage: number;
  page: number;
  handleChangePage: (event: unknown, newPage: number) => void;
  handleChangeRowsPerPage: (event: React.ChangeEvent<HTMLInputElement>) => void;
  listLoading?: boolean;
  listTotalCount?: number;
  listRefetch?: () => void;
  handleListSortChange?: (order: "asc" | "desc", orderBy: string) => void;
  sortOrder?: string;
  sortOrderBy?: string;
}
const useStyles = makeStyles(
  theme => ({
    searchHeaders: {
      alignItems: "center",
      [theme.breakpoints.down("sm")]: {
        flexDirection: "column !important",
        marginBottom: "0.5rem"
      }
    },
    tablePagination: {
      "& .MuiTablePagination-selectLabel": {
        fontSize: "13.33px !important",
        color: "rgba(102, 112, 133, 1) !important"
      }
    },
    searchBar: {
      maxWidth: 500,
      marginBottom: 10,
      marginLeft: 0,
      "& input": {
        height: "0.8rem"
      }
    },
    Buttons: {
      [theme.breakpoints.down("sm")]: {
        display: "flex"
      }
    },
    filterBox: {
      padding: "0.5rem 0rem",
      // borderBottom: "1px solid rgba(220, 223, 228, 1)",
      [theme.breakpoints.down("sm")]: {
        padding: "0.5rem 10px"
      }
    },
    containerBox: {
      border: "1px solid rgba(67, 74, 96, 0.5)",
      padding: "0 1rem",
      [theme.breakpoints.down("sm")]: {
        padding: "0 0.5rem"
      }
    },
    filterButtonContainer: {
      display: "flex",
      flexWrap: "wrap",
      gap: "0.5rem",
      [theme.breakpoints.down("sm")]: {
        position: "relative",
        flexDirection: "row",
        alignItems: "center"
      }
    },
    filterButton: {
      backgroundColor: "#FFF !important",
      border: "1px solid rgba(67, 74, 96, 0.5) !important",
      color: "rgba(67, 74, 96, 1) !important"
    }
  }),
  { name: "SummaryContainer" }
);
const SummaryContainer: FC<SummaryContainerProps> = ({
  summaryHeading,
  summaryRows,
  summaryColumns,
  summaryActionButtons,
  loading,
  rowsPerPage = 10,
  page = 0,
  handleChangePage,
  handleChangeRowsPerPage,
  listHeading,
  listRows,
  listColumns,
  listLoading,
  listActionButtons,
  listTotalCount,
  listRefetch,
  handleListSortChange,
  sortOrder,
  sortOrderBy
}) => {
  const classes = useStyles();
  const theme = useTheme();

  return (
    <Stack spacing={3} mt={2}>
      <Box>
        <Stack
          className={classes.filterBox}
          direction={"row"}
          justifyContent={"space-between"}
          gap={1}
          alignItems={"center"}
          sx={{
            [theme.breakpoints.down("sm")]: {
              flexDirection: "column",
              alignItems: "start"
            }
          }}
        >
          <Typography
            sx={{
              fontWeight: "bold",
              fontFamily: "Inter",
              fontSize: "1rem"
            }}
          >
            {summaryHeading}
          </Typography>

          {loading ? (
            <></>
          ) : (
            <Box className={classes.filterButtonContainer}>
              {summaryActionButtons}
            </Box>
          )}
        </Stack>
        {loading ? (
          <TableSkeleton rows={rowsPerPage} columns={summaryColumns.length} />
        ) : summaryRows.length === 0 ? (
          <NoResultsFoundBox message="No Summary Data Found" noSubtitle />
        ) : (
          <DataTable
            sx={{ borderRadius: "0" }}
            rows={summaryRows}
            columns={summaryColumns}
            newTable
            sorted={true}
          />
        )}
      </Box>
      <Box>
        <Stack
          className={classes.filterBox}
          direction={"row"}
          gap={1}
          justifyContent={"space-between"}
          alignItems={"center"}
          sx={{
            [theme.breakpoints.down("sm")]: {
              flexDirection: "column",
              alignItems: "start"
            }
          }}
        >
          <Typography
            sx={{
              fontWeight: "bold",
              fontFamily: "Inter",
              fontSize: "1rem"
            }}
          >
            {listHeading}
          </Typography>
          {listLoading || listRows.length === 0 ? (
            <></>
          ) : (
            <Box className={classes.filterButtonContainer}>
              {listActionButtons}
            </Box>
          )}
        </Stack>
        {listLoading ? (
          <TableSkeleton rows={rowsPerPage} columns={listColumns.length} />
        ) : listRows.length === 0 ? (
          <NoResultsFoundBox message="No Data Found" noSubtitle />
        ) : (
          <>
            <DataTable
              sx={{ borderRadius: "0" }}
              rows={listRows}
              columns={listColumns}
              newTable
              sorted={true}
              sortOrder={sortOrder}
              sortOrderBy={sortOrderBy}
              handleSortChange={handleListSortChange}
            />
            <TablePagination
              rowsPerPageOptions={[5, 10, 20, 50]}
              component="div"
              className={classes.tablePagination}
              count={listTotalCount || 0}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
            />
          </>
        )}
      </Box>
    </Stack>
  );
};
export default SummaryContainer;
