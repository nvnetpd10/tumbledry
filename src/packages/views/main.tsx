import { makeStyles } from "@material-ui/core/styles";
import { Box, Stack, TablePagination, Typography } from "@mui/material";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import DateRangeSelector from "@saleor/components/DateRangeSelector/DateRangeSelector";
import { FormSpacer } from "@saleor/components/FormSpacer";
import NoResultsFoundBox from "@saleor/components/NoResultsFoundBox";
import SearchBarMui from "@saleor/components/SearchBarMui";
import TableSkeleton from "@saleor/components/TableSkeleton";
import useNavigator from "@saleor/hooks/useNavigator";
import useNotifier from "@saleor/hooks/useNotifier";
import useUser from "@saleor/hooks/useUser";
import { debounce } from "lodash";
import React, { useState } from "react";
import { useIntl } from "react-intl";

import CustomTable from "../components/CustomTable";
import SummaryCards from "../components/SummaryCards";
import { usePackageMetrics, usePackages } from "../queries";
interface DateRange {
  startDate?: Date;
  endDate?: Date;
}

const useStyles = makeStyles(
  theme => ({
    container: {
      backgroundColor: theme.palette.background.paper,
      height: "100%"
    },
    searchBarWrapper: {
      maxWidth: 300,
      marginRight: theme.spacing(2)
    },
    button: {
      color: "#fff",
      padding: "4px 12px",
      fontSize: "0.875rem"
    }
  }),
  {
    name: "Main"
  }
);

const Main = () => {
  const classes = useStyles();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const notify = useNotifier();
  const intl = useIntl();
  const [searchTerm, setSearchTerm] = useState(null);
  const [dateRange, setDateRange] = useState<DateRange>({});
  const { store } = useUser();
  const {
    data: packagesList,
    loading: packagesListLoading,
    error: packagesListError,
    loadMore: packagesListLoadMoreData,
    refetch
  } = usePackages({
    displayLoader: true,
    variables: {
      first: rowsPerPage,
      filter: {
        ...(store && { store: [store.id] }),
        ...(searchTerm && { search: searchTerm }),
        ...(Object.keys(dateRange).length > 0 && {
          date: {
            gte: moment(dateRange.startDate).format("YYYY-MM-DD"),
            lte: moment(dateRange.endDate).format("YYYY-MM-DD")
          }
        })
      },
      sortBy: {
        direction: "DESC",
        field: "CREATED"
      }
    }
  });
  const {
    data: packageMetrics,
    loading: packageMetricsLoading,
    error: packageMetricsError,
    refetch: packageMetricsRefetch
  } = usePackageMetrics({
    displayLoader: true,
    variables: {
      store: store.id
    }
  });

  React.useEffect(() => {
    if (packageMetricsLoading) {
      return;
    }
    if (packageMetricsError) {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Package Metric Fetch Error",
          description: packagesListError,
          id: "packages_metric_fetch_fail"
        })
      });
      return;
    }
  }, [packageMetricsLoading]);

  React.useEffect(() => {
    if (packagesListLoading) {
      return;
    }
    if (packagesListError) {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Packages Fetch Error",
          description: packagesListError,
          id: "packages_list_fetch_fail"
        })
      });
      return;
    }
  }, [packagesListLoading]);

  const handleChangePage = (event: unknown, newPage: number) => {
    const currentPage = newPage + 1;
    const totalRows = currentPage * rowsPerPage;
    const pageInfo = packagesList.packages?.pageInfo;

    if (
      totalRows > packagesList.packages?.edges?.length &&
      pageInfo?.hasNextPage
    ) {
      packagesListLoadMoreData(
        (previousResults: any, fetchMoreResult: any) => ({
          packages: {
            ...fetchMoreResult?.packages,
            edges: [
              ...previousResults?.packages?.edges,
              ...fetchMoreResult?.packages?.edges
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

  const handleDateChange = (range: DateRange) => {
    setDateRange(range);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const rowsPerPageNew = parseInt(event.target.value, 10);

    packagesListLoadMoreData(
      (previousResults: any, fetchMoreResult: any) => ({
        packages: {
          ...fetchMoreResult?.packages
        }
      }),
      {
        first: rowsPerPageNew
      }
    );
    setRowsPerPage(rowsPerPageNew);
    setPage(0);
  };

  const navigate = useNavigator();
  const handleNavigateAddPackage = () => {
    navigate("/packages/add-new-package");
  };

  const visibleRows = React.useMemo(
    () =>
      [...(packagesList?.packages?.edges || [])].slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
      ),
    [page, rowsPerPage, packagesListLoading]
  );

  const handleSearch = debounce(event => {
    if (event.target.value.length === 0) {
      return setSearchTerm(null);
    }
    setSearchTerm(event.target.value);
  }, 1000);
  // console.log(visibleRows);
  return (
    <div className={classes.container}>
      <Typography variant="h3" gutterBottom>
        Packages
      </Typography>

      {/* Stack containing Search Bar and Filters */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{
          flexDirection: {
            xs: "column", // Stacked layout for mobile
            sm: "row" // Inline layout for larger screens
          },
          gap: 2
        }}
      >
        {/* Search Bar */}
        <Box sx={{ width: { xs: "100%", md: "50%" } }}>
          <SearchBarMui
            placeholder="Search Package"
            handleOnChange={handleSearch}
            sx={{ flex: 1 }}
          />
        </Box>

        {/* Filters Section */}
        <Stack
          direction="row"
          justifyContent="flex-end"
          flexWrap="wrap"
          sx={{
            alignItems: "center",
            marginTop: { xs: "0", sm: "0.5rem" },
            width: "100%",
            gap: 2
          }}
        >
          {/* <FilterSelectButton
            filterKey="service_type"
            label="Filter"
            menuItems={["All", "RSM", "FSM", "Stores"]}
            setFilterObject={() => {}}
            handleApply={() => {}}
            sx={{
              width: { xs: "100%", sm: "auto" }
            }}
          /> */}
          <DateRangeSelector
            label={"Created Date"}
            dateRange={dateRange}
            handleDateChange={handleDateChange}
            sx={{
              width: { xs: "100%", sm: "auto" },
              "& .MuiTypography-root": {
                fontSize: "0.750rem"
              }
            }}
          />
          <ButtonMui
            className={classes.button}
            onClick={handleNavigateAddPackage}
            buttonType="primary"
            sx={{
              width: { xs: "47%", sm: "auto" }
            }}
          >
            Add Package
          </ButtonMui>
        </Stack>
      </Stack>

      <FormSpacer />

      <SummaryCards data={packageMetrics} loading={packageMetricsLoading} />
      <FormSpacer />
      {packagesListLoading || !packagesList ? (
        <Box className={classes.container}>
          <TableSkeleton columns={8} rows={rowsPerPage} />
        </Box>
      ) : visibleRows.length === 0 ? (
        <NoResultsFoundBox onRetry={refetch}></NoResultsFoundBox>
      ) : (
        <>
          <CustomTable rows={visibleRows} refetch={refetch} />
          {/* Pagination */}
          <TablePagination
            rowsPerPageOptions={[5, 10, 20, 50]}
            component="div"
            count={packagesList?.packages?.totalCount}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </>
      )}
    </div>
  );
};

export default Main;
