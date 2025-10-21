import { Box, Grid, Popper, Stack, Typography, useTheme } from "@mui/material";
import SearchBarMui from "@saleor/components/SearchBarMui";
import SelectStore from "@saleor/components/SelectStore";
import useNotifier from "@saleor/hooks/useNotifier";
import useUser from "@saleor/hooks/useUser.ts";
import { isUserAdmin } from "@saleor/misc";
import { OrderDirection, OrderSortField, OrderStatus } from "@saleor/types/globalTypes";
import { DropOffStatusFilter } from "@saleor/types/globalTypes";
import { drop } from "lodash";
import debounce from "lodash-es/debounce";
import { parse as parseQs } from "qs";
import React from "react";
import { useIntl } from "react-intl";
import useRouter from "use-react-router";

import RunnerFlowCards from "../components/RunnerFlowCards";
import RunnerProductivity from "../components/RunnerProductivity";
import RunnerRoutingCards from "../components/RunnerRoutingCards";
import { ALLPICKDROPOFFFILTERS } from "../constant";
import {
  allPickupDropOffFlowCards,
  pickupFlowCards
} from "../pickupNDropoffJson";
import { useRunnersData } from "../queries";
import { useAllCounts, useAllPickupDropOffList } from "../queries";
import { getDecodedPickupNumber } from "../utils";
import AllPickupDropOffTableContainer from "./AllPickupDropOffTableContainer";
import PickupTableContainer from "./PickupTableContainer";

const AllPickupDropOff = ({ location }) => {
  const theme = useTheme();
  const { history } = useRouter();
  const { user, store } = useUser();
  const isAdmin = isUserAdmin(user) || false;
  const qs = parseQs(location.search.substr(1));
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const id = open ? "simple-popper" : undefined;
  const [screen, setScreen] = React.useState(qs?.screen || "");
  const [selectedStore, setSelectedStore] = React.useState<string>("");
  const [searchAllPickNDropOff, setSearchAllPickNDropOff] = React.useState<
    string
  >("");
  const [allPickUpNDropOffFilter, setPickUpNDropOffFilter] = React.useState(
    qs?.screen || ""
  );
  
  
  const [date, setDate] = React.useState(null);
  const [runnerId, setRunnerId] = React.useState<string | null>(null);
  const storeId: string = store?.id;

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const isFilterasUnassigned = allPickUpNDropOffFilter === "unassigned";

  const handleScreenChange = query => {
    setScreen(query);
    setPickUpNDropOffFilter(query);
    history.replace(`?screen=${query}`);
  };

  const handleDateChange = newDate => {
    setDate(newDate);
  };

  const handleRunnerFilter = (id: string) => {
    setRunnerId(id);
  };

  const dateObj = new Date(date);
  const formattedDate = dateObj.toLocaleDateString("en-CA");

  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  const formattedToday = today.toLocaleDateString("en-CA");
  const formattedYesterday = yesterday.toLocaleDateString("en-CA");

  const runnerData = useRunnersData({
    variables: {
      storeId,
      gte: formattedYesterday,
      lte: formattedToday
    }
  });

  const {
    data: allPickupDropOffList,
    refetch: allPickupDropOffListRefetch,
    loading: allPickupDropOffLoading,
    loadMore
  } = useAllPickupDropOffList({
    displayLoader: false,
    onError: error => {
      console.error("Error in AllPickupDropOffList", error);
    },
    variables: {
      first: 10,
      sortBy: {
        direction: OrderDirection.DESC,
        field: OrderSortField.DROPOFF_UPDATED_AT
      },
      filter: {
        ...(searchAllPickNDropOff && {
          search: searchAllPickNDropOff
        }),
        //   ...(searchAllPickNDropOff && { customerId: [searchAllPickNDropOff] }),
        ...(screen === ALLPICKDROPOFFFILTERS.ASSIGNED && {
          runnerAssigned: true
        }),
        ...(screen === ALLPICKDROPOFFFILTERS.UNASSIGNED && {
          runnerAssigned: false
        }),
        ...(screen === ALLPICKDROPOFFFILTERS.CANCELED && {
          status: [OrderStatus.CANCELED]
          // dropOffStatus: [DropOffStatusFilter.SCHEDULED, DropOffStatusFilter.PENDING]
        }),

        ...(date !== null && {
          slotDate: {
            gte: formattedDate,
            lte: formattedDate
          }
        }),
        ...(runnerId && !isFilterasUnassigned ? { runnerId } : undefined),
        ...( (storeId) &&  {
          store: storeId
        }),
      }
    }
  });

  const exportFilters = {
    ...(searchAllPickNDropOff && { search: searchAllPickNDropOff }),
    //   ...(searchAllPickNDropOff && { customerId: [searchAllPickNDropOff] }),
    ...(screen === ALLPICKDROPOFFFILTERS.ASSIGNED && {
      runnerAssigned: true
    }),
    ...(screen === ALLPICKDROPOFFFILTERS.UNASSIGNED && {
      runnerAssigned: false
    }),
    ...(screen === ALLPICKDROPOFFFILTERS.CANCELED && {
      status: [OrderStatus.CANCELED]
      // dropOffStatus: [DropOffStatusFilter.SCHEDULED, DropOffStatusFilter.PENDING]
    }),

    ...(date !== null && {
      slotDate: {
        gte: formattedDate,
        lte: formattedDate
      }
    }),
    ...(runnerId && !isFilterasUnassigned ? { runnerId } : undefined),
    ...( (storeId) &&  {
      store: storeId
    }),
  };
  const debouncedSearch = React.useCallback(
    debounce((searchValue: string) => {
      setSearchAllPickNDropOff(searchValue);
    }, 500),
    []
  );

  const handleSearchPickup = searchValue => {
    debouncedSearch(searchValue);
  };

  const intl = useIntl();
  const notify = useNotifier();
  const {
    data: allMetrics,
    refetch: allMetricsRefetch,
    error: allMetricsError,
    loading: allMetricsLoading
  } = useAllCounts({
    displayLoader: true,
    variables: {
      client: store?.id
    },
    onCompleted: () => {
      // Optional: you can do something after successful fetch
      // No need to notify for success unless you want to
    },
    onError: error => {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Metrics Fetch Error",
          description: error,
          id: "metrics_fetch_fail"
        })
      });
    }
  });

  return (
    <Box>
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
          All Pickups & Dropoffs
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
          />
        </Grid>
      </Grid>
      {/* <SearchBarCreateOrder
        handleOnChange={e => {
          const value = e.target.value;
          debouncedSearch(value);
        }}
        placeholder="Search By Customer Name, Phone Number, Address"
      /> */}

      <RunnerRoutingCards location={location} />
      <RunnerFlowCards
        cards={allPickupDropOffFlowCards(
          allMetrics,
          allMetricsRefetch,
          allMetricsError,
          allMetricsLoading
        )}
        location={location}
        handleChange={handleScreenChange}
      />
      <RunnerProductivity location={location} runnerQueryObject={runnerData} />
      <AllPickupDropOffTableContainer
        location={location}
        date={date}
        allPickupDropOffList={allPickupDropOffList}
        allPickupDropOffloading={allPickupDropOffLoading}
        loadMore={loadMore}
        handleDateChange={handleDateChange}
        handleRunnerFilter={handleRunnerFilter}
        handleSearchAllPickupDropOff={handleSearchPickup}
        refetch={allPickupDropOffListRefetch}
        allMetricsRefetch={allMetricsRefetch}
        runnersRefetch={runnerData.refetch}
        allPickupDropOffFilter={allPickUpNDropOffFilter}
        exportFilters={exportFilters}
      />
    </Box>
  );
};

export default AllPickupDropOff;
