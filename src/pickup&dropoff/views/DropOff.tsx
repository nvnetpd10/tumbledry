import { makeStyles } from "@material-ui/core";
import { Box, Grid, Popper, Stack, Typography, useTheme } from "@mui/material";
import { Plus } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import SearchBarMui from "@saleor/components/SearchBarMui";
import SelectStore from "@saleor/components/SelectStore";
import useUser from "@saleor/hooks/useUser.ts";
import { isUserAdmin } from "@saleor/misc";
import {
  DropOffStatusFilter,
  OrderDirection,
  PickupSorterField
} from "@saleor/types/globalTypes";
import debounce from "lodash-es/debounce";
import moment from "moment-timezone";
import { parse as parseQs } from "qs";
import React, { useCallback, useState } from "react";
import useRouter from "use-react-router";

import SearchBarCreateOrder from "../../CreateOrder/SearchBarCreateOrder";
import RunnerFlowCards from "../components/RunnerFlowCards";
import RunnerProductivity from "../components/RunnerProductivity";
import RunnerRoutingCards from "../components/RunnerRoutingCards";
import { DROPOFFFILTERS } from "../constant";
import { dropOffFlowCards } from "../pickupNDropoffJson";
import { useRunnersData } from "../queries";
import { useDropOffList } from "../queries";
import { useDropOffCounts } from "../queries";
import CreateDropOffForm from "./CreateDropOffForm";
import DropOffTableContainer from "./DropOffTableContainer";

const useStyles = makeStyles(
  theme => ({
    searchBar: {
      // maxWidth: 500,
      // marginBottom: 10,
      marginLeft: 0,
      "& input": {
        height: "0.3rem"
      }
    }
  }),
  { name: "PickupSearchbar" }
);

const DropOff = ({ location }) => {
  const theme = useTheme();
  const classes = useStyles();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const qs = parseQs(location.search.substr(1));
  const [screen, setScreen] = React.useState(qs?.screen || "");
  const open = Boolean(anchorEl);
  const id = open ? "simple-popper" : undefined;
  const { history } = useRouter();
  const { user, store } = useUser();
  const isAdmin = isUserAdmin(user) || false;
  const [runnerId, setRunnerId] = useState(null);
  const [dropoffFilter, setDropoffFilter] = useState(qs?.screen || "");
  const [searchDropoff, setSearchDropoff] = useState<string>("");
  const [selectedStore, setSelectedStore] = useState<string>("");
  const [date, setDate] = useState(null);
  const storeId: string = store?.id;
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const isFilterasUnassigned = dropoffFilter === "unassigned";

  const dateObj = new Date(date);
  const formattedDate = dateObj.toLocaleDateString("en-CA");

  const today = new Date();
  const yesterday = new Date();
  const tommorow = new Date();
  yesterday.setDate(today.getDate() - 1);
  tommorow.setDate(today.getDate() + 1);

  const formattedToday = today.toLocaleDateString("en-CA");
  const formattedYesterday = yesterday.toLocaleDateString("en-CA");
  const formattedTommorow = tommorow.toLocaleDateString("en-CA");

  const runnerData = useRunnersData({
    variables: {
      storeId,
      gte: formattedYesterday,
      lte: formattedToday
    }
  });
  const {
    data: dropOffList,
    refetch: refetchDropOffs,
    loading,
    loadMore
  } = useDropOffList({
    displayLoader: true,
    variables: {
      first: 10,
      sortBy: {
        direction: OrderDirection.DESC,
        field: PickupSorterField.UPDDATED_AT
      },
      filter: {
        ...(searchDropoff && { search: searchDropoff }),
        ...(dropoffFilter === DROPOFFFILTERS.ASSIGNED && {
          runnerAssigned: true,
          status: [DropOffStatusFilter.SCHEDULED],
          excludePending: true
        }),
        ...(dropoffFilter === DROPOFFFILTERS.ASSIGNED && {
          runnerAssigned: true,
          status: [DropOffStatusFilter.SCHEDULED],
          excludePending: true
        }),
        ...(dropoffFilter === DROPOFFFILTERS.DUE_DELIVERIES_TILL_DATE && {
          status: [DropOffStatusFilter.SCHEDULED],
          dropOffDate: {
            lte: date ? formattedDate : moment().format("YYYY-MM-DD")
          }
        }),
        ...(dropoffFilter === DROPOFFFILTERS.EXPRESS && {
          status: [DropOffStatusFilter.SCHEDULED],
          isExpress: true,
          dropOffDate: {
            gte: moment()
              .startOf("day")
              .format("YYYY-MM-DD"),
            lte: moment()
              .add(1, "day")
              .startOf("day")
              .format("YYYY-MM-DD")
          }
        }),
        ...(dropoffFilter === DROPOFFFILTERS.UNASSIGNED && {
          runnerAssigned: false
        }),
        ...(date &&
          screen !== DROPOFFFILTERS.DUE_DELIVERIES_TILL_DATE && {
            dropOffDate: {
              gte: formattedDate,
              lte: formattedDate
            }
          }),
        ...(runnerId &&
          !isFilterasUnassigned && {
            runnerId
          }),
        ...(dropoffFilter === DROPOFFFILTERS.PENDINGDELIVERY && {
          runnerAssigned: true,
          status: [DropOffStatusFilter.SCHEDULED],
          dropOffDate: {
            gte: formattedToday,
            lte: formattedTommorow
          }
        }),
        ...(dropoffFilter === DROPOFFFILTERS.DELIVERED && {
          status: [DropOffStatusFilter.COMPLETED]
        }),
        ...(!dropoffFilter && {
          status: [DropOffStatusFilter.SCHEDULED, DropOffStatusFilter.PENDING]
        }),
        ...(storeId && {
          store: [storeId]
        })
      }
    },
    onError(error) {
      console.error("Error fetching drop off list:", error);
    }
  });

  const exportFilters = {
    ...(searchDropoff && { search: searchDropoff }),
    ...(dropoffFilter === DROPOFFFILTERS.ASSIGNED && {
      runnerAssigned: true,
      status: [DropOffStatusFilter.SCHEDULED],
      excludePending: true
    }),
    ...(dropoffFilter === DROPOFFFILTERS.UNASSIGNED && {
      runnerAssigned: false
    }),
    ...(date && {
      dropOffDate: {
        gte: formattedDate,
        lte: formattedDate
      }
    }),
    ...(runnerId &&
      !isFilterasUnassigned && {
        runnerId
      }),
    ...(dropoffFilter === DROPOFFFILTERS.DUE_DELIVERIES_TILL_DATE && {
      status: [DropOffStatusFilter.SCHEDULED],
      dropOffDate: {
        lte: moment().format("YYYY-MM-DD")
      }
    }),
    ...(dropoffFilter === DROPOFFFILTERS.EXPRESS && {
      status: [DropOffStatusFilter.PENDING],
      isExpress: true
    }),
    ...(dropoffFilter === DROPOFFFILTERS.PENDINGDELIVERY && {
      status: [DropOffStatusFilter.PENDING],
      dropOffDate: {
        gte: formattedToday,
        lte: formattedYesterday
      }
    }),
    ...(dropoffFilter === DROPOFFFILTERS.DELIVERED && {
      status: [DropOffStatusFilter.COMPLETED]
    }),
    ...(!dropoffFilter && {
      status: [DropOffStatusFilter.SCHEDULED, DropOffStatusFilter.PENDING]
    }),
    ...(storeId && {
      store: [storeId]
    })
  };

  const {
    data: dropOffMetrics,
    refetch: dropOffMetricsRefetch,
    error: dropOffMetricsError,
    loading: dropOffLoading,
    loadMore: dropOffLoadMore
  } = useDropOffCounts({
    // skip: isAdmin
    displayLoader: true,
    variables: {
      client: store?.id ? store.id : ""
    }
  });

  const debouncedSearch = useCallback(
    debounce((searchValue: string) => {
      setSearchDropoff(searchValue);
    }, 500),
    []
  );

  const handleScreenChange = query => {
    setScreen(query);
    setDropoffFilter(query);
    history.replace(`?order-details=${qs?.["order-details"]}&screen=${query}`);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleDateChange = newDate => {
    setDate(newDate);
  };
  const handleRunnerFilter = (id: string) => {
    setRunnerId(id);
  };
  return (
    <Box
      sx={{
        backgroundColor: "white",
        padding: "1rem",
        paddingBottom: "0px !important",
        borderRadius: "24px"
      }}
    >
      <Stack
        direction={"row"}
        justifyContent={"space-between"}
        alignItems={"center"}
      >
        <Typography
          sx={{
            fontWeight: "bold",
            fontFamily: "Inter"
          }}
        >
          All Drop Offs
        </Typography>
      </Stack>
      <Grid container sx={{ mt: 2 }} gap={2} justifyContent={"space-between"}>
        <Grid
          item
          xs={12}
          md={6}
          sx={{
            display: "flex",
            alignItems: "center"
          }}
        >
          <SearchBarMui
            placeholder="Search By Customer Name, Phone Number, Address"
            handleOnChange={e => {
              const value = e.target.value;
              debouncedSearch(value);
            }}
            className={classes.searchBar}
          />
        </Grid>
        <Grid
          item
          xs={12}
          md={4}
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center"
          }}
        >
          <ButtonMui
            buttonType="primary"
            onClick={handleClick}
            sx={{
              width: "12rem",
              gap: 1,
              fontWeight: 500,
              fontFamily: "Poppins"
            }}
          >
            Create Drop Off <Plus size={20} weight="bold" />
          </ButtonMui>
          <Popper id={id} open={open} anchorEl={anchorEl}>
            <CreateDropOffForm
              close={handleClose}
              refetch={refetchDropOffs}
              dropOffRefetch={dropOffMetricsRefetch}
            />
          </Popper>
        </Grid>
      </Grid>
      <RunnerRoutingCards location={location} />
      <RunnerFlowCards
        cards={dropOffFlowCards(
          dropOffMetrics,
          dropOffMetricsError,
          dropOffLoading,
          dropoffFilter
        )}
        location={location}
        handleChange={handleScreenChange}
      />
      <RunnerProductivity location={location} runnerQueryObject={runnerData} />
      <DropOffTableContainer
        location={location}
        dropoffList={dropOffList}
        refetchDropOffs={refetchDropOffs}
        loading={loading}
        loadMore={loadMore}
        date={date}
        handleDateChange={handleDateChange}
        dropOffFilter={dropoffFilter}
        handleRunnerFilter={handleRunnerFilter}
        isFilterasUnassigned={isFilterasUnassigned}
        dropOffMetricsRefetch={dropOffMetricsRefetch}
        runnersRefetch={runnerData?.refetch}
        searchDropoff={searchDropoff}
        exportFilters={exportFilters}
      />
    </Box>
  );
};

export default DropOff;
