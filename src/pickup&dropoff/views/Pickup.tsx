import { makeStyles } from "@material-ui/core";
import { Box, Grid, Popper, Stack, Typography, useTheme } from "@mui/material";
import { Plus } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
// import SearchBarCreateOrder from "../../CreateOrder/SearchBarCreateOrder";
import SearchBarMui from "@saleor/components/SearchBarMui";
import SelectStore from "@saleor/components/SelectStore";
import useNotifier from "@saleor/hooks/useNotifier";
import useUser from "@saleor/hooks/useUser";
import { isUserAdmin } from "@saleor/misc";
import { useMemo } from "react";
import {
  OrderDirection,
  PickStatusFilter,
  PickupSorterField
} from "@saleor/types/globalTypes";
import debounce from "lodash-es/debounce";
import { title } from "process";
import { parse as parseQs } from "qs";
import React, { useCallback, useState } from "react";
import useRouter from "use-react-router";
import { useRunnersData } from "../queries";
import RunnerFlowCards from "../components/RunnerFlowCards";
import RunnerProductivity from "../components/RunnerProductivity";
import RunnerRoutingCards from "../components/RunnerRoutingCards";
import { PICKUPFILTERS } from "../constant";
import { pickupFlowCards } from "../pickupNDropoffJson";
import { usePickupsList } from "../queries";
import { usePickUpCounts } from "../queries";
import CreatePickupForm from "./CreatePickupForm";
import PickupTableContainer from "./PickupTableContainer";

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
const Pickup = ({ location }) => {
  const theme = useTheme();
  const classes = useStyles();
  const { history } = useRouter();
  const { user, store } = useUser();
  const isAdmin = isUserAdmin(user) || false;
  const qs = parseQs(location.search.substr(1));
  const [pickupFilter, setPickupFilter] = useState(qs?.screen || "");
  const [searchValue, setSearchValue] = React.useState<string>("");
  const [searchPickup, setSearchPickup] = useState<string>("");
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [date, setDate] = useState(null);
  const [runnerId, setRunnerId] = useState<string | null>(null);
  const [open, setOpen] = React.useState(false);
  const [isupdate, setIsUpdate] = React.useState(false);
  const id = open ? "simple-popper" : undefined;
  const storeId: string = store?.id;
  const notify = useNotifier();

  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  const formattedToday = today.toLocaleDateString("en-CA");
  const formattedYesterday = yesterday.toLocaleDateString("en-CA");

  const runnerData = useRunnersData({
    variables: {
      storeId: storeId,
      gte: formattedYesterday,
      lte: formattedToday
    }
  });

  const isFilterasUnassigned = pickupFilter === "unassigned";
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
    setOpen(true);
    setOpen(true);
  };

  const handleClose = (event, reason) => {
    if (reason != "backdropClick") {
      setAnchorEl(null);
      setOpen(false);
      setIsUpdate(false);
    }
  };

  const handleDateChange = newDate => {
    setDate(newDate);
  };

  const handleRunnerFilter = (id: string) => {
    setRunnerId(id);
  };

  const dateObj = new Date(date);
  const formattedDate = dateObj.toLocaleDateString("en-CA");

  const {
    data: pickupList,
    refetch: pickupListRefetch,
    loading,
    loadMore
  } = usePickupsList({
    displayLoader: false,
    variables: {
      first: 10,
      sortBy: {
        direction: OrderDirection.DESC,
        field: PickupSorterField.UPDDATED_AT
      },
      filter: {
        ...(searchPickup && { customerId: [searchPickup?.id] }),
        ...(pickupFilter === PICKUPFILTERS.ASSIGNED && {
          runnerAssigned: true,
          status: [PickStatusFilter.SCHEDULED, PickStatusFilter.RESCHEDULED]
        }),
        ...(pickupFilter === PICKUPFILTERS.TOTALRECEIVED && {
          status: [
            PickStatusFilter.SCHEDULED,
            PickStatusFilter.RESCHEDULED,
            PickStatusFilter.PICKED,
            PickStatusFilter.CANCELLED,
            PickStatusFilter.COMPLETED
          ]
        }),
        ...(pickupFilter === PICKUPFILTERS.UNASSIGNED && {
          runnerAssigned: false,
          status: [PickStatusFilter.RESCHEDULED, PickStatusFilter.SCHEDULED]
        }),
        ...(pickupFilter === PICKUPFILTERS.ASSIGNED && {
          status: [PickStatusFilter.RESCHEDULED, PickStatusFilter.SCHEDULED]
        }),
        ...(pickupFilter === PICKUPFILTERS.CANCELED && {
          status: [PickStatusFilter.CANCELLED]
        }),
        ...(pickupFilter === PICKUPFILTERS.BILLGENERATED && {
          status: [PickStatusFilter.COMPLETED, PickStatusFilter.BILL_GENERATED]
        }),
        ...(date !== null && {
          slotDate: {
            gte: formattedDate,
            lte: formattedDate
          }
        }),
        ...(runnerId && !isFilterasUnassigned ? { runnerId } : undefined),
        ...(storeId && {
          store: [storeId]
        }),
        ...((!pickupFilter ||
          pickupFilter === PICKUPFILTERS.PENDING_PICKUPS) && {
          status: [PickStatusFilter.SCHEDULED, PickStatusFilter.RESCHEDULED]
        }),
        ...(searchValue && { search: searchValue })
      }
    },
    onCompleted: data => {
      const error = data?.pickupList?.errors;

      if (error && error.length > 0) {
        notify({
          type: "error",
          message: error[0].message,
          title: "Error Fetching Pickup List",
          defaultMessage: "Error Fetching Pickup List"
        });
      }
    },

    onError: error => {
      console.error("Error fetching pickup list", error);
    }
  });

  const exportFilters = {
    ...(searchPickup && { customerId: [searchPickup?.id] }),
    ...(pickupFilter === PICKUPFILTERS.ASSIGNED && {
      runnerAssigned: true,
      status: [PickStatusFilter.SCHEDULED, PickStatusFilter.RESCHEDULED]
    }),
    ...(pickupFilter === PICKUPFILTERS.TOTALRECEIVED && {
      status: [
        PickStatusFilter.SCHEDULED,
        PickStatusFilter.RESCHEDULED,
        PickStatusFilter.PICKED,
        PickStatusFilter.CANCELLED,
        PickStatusFilter.COMPLETED
      ]
    }),
    ...(pickupFilter === PICKUPFILTERS.UNASSIGNED && {
      runnerAssigned: false,
      status: [PickStatusFilter.RESCHEDULED, PickStatusFilter.SCHEDULED]
    }),
    ...(pickupFilter === PICKUPFILTERS.ASSIGNED && {
      status: [PickStatusFilter.RESCHEDULED, PickStatusFilter.SCHEDULED]
    }),
    ...(pickupFilter === PICKUPFILTERS.CANCELED && {
      status: [PickStatusFilter.CANCELLED]
    }),
    ...(pickupFilter === PICKUPFILTERS.BILLGENERATED && {
      status: [PickStatusFilter.COMPLETED, PickStatusFilter.BILL_GENERATED]
    }),
    ...(date !== null && {
      slotDate: {
        gte: formattedDate,
        lte: formattedDate
      }
    }),
    ...(runnerId && !isFilterasUnassigned ? { runnerId } : undefined),
    ...(storeId && {
      store: [storeId]
    }),
    ...(!pickupFilter && {
      status: [PickStatusFilter.SCHEDULED, PickStatusFilter.RESCHEDULED]
    }),
    ...(searchValue && { search: searchValue })
  };

  const debouncedSearch = useCallback(
    debounce((searchValue: string) => {
      setSearchPickup(searchValue);
    }, 500),
    []
  );

  const debouncedSearch2 = useCallback(
    debounce((searchValue: string) => {
      setSearchValue(searchValue);
    }, 500),
    []
  );

  const handleScreenChange = query => {
    setPickupFilter(query);
    history.replace(`?order-details=${qs?.["order-details"]}&screen=${query}`);
  };

  const handleSearchPickup = searchValue => {
    debouncedSearch(searchValue);
  };

  const {
    data: pickUpMetrics,
    refetch: pickupMetricsRefetch,
    error: pickUpMetricsError,
    loading: pickUpMetricsLoading,
    loadMore: pickUpMetricsLoadMore
  } = usePickUpCounts({
    // skip: isAdmin
    displayLoader: true,
    variables: {
      client: store?.id ? store.id : ""
    }
  });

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
          All Pickups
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
              debouncedSearch2(value);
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
            Create Pick Up <Plus size={20} weight="bold" />
          </ButtonMui>
          {/* <Popper id={id} open={open} anchorEl={anchorEl}> */}
          <CreatePickupForm
            open={open}
            setOpen={setOpen}
            isUpdate={isupdate}
            setIsUpdate={setIsUpdate}
            close={handleClose}
            tableRefetch={pickupListRefetch}
            pickupMetricsRefetch={pickupMetricsRefetch}
          />
          {/* </Popper> */}
        </Grid>
      </Grid>

      <RunnerRoutingCards location={location} />
      <RunnerFlowCards
        cards={pickupFlowCards(
          pickUpMetrics,
          pickUpMetricsError,
          pickUpMetricsLoading,
          pickupFilter
        )}
        location={location}
        handleChange={handleScreenChange}
      />
      <RunnerProductivity location={location} runnerQueryObject={runnerData} />
      <PickupTableContainer
        location={location}
        date={date}
        pickupList={pickupList}
        loading={loading}
        loadMore={loadMore}
        handleDateChange={handleDateChange}
        handleRunnerFilter={handleRunnerFilter}
        handleSearchPickup={handleSearchPickup}
        refetch={pickupListRefetch}
        pickupFilter={pickupFilter}
        exportFilters={exportFilters}
        pickupMetricsRefetch={pickupMetricsRefetch}
        runnersRefetch={runnerData?.refetch}
        searchValue={searchValue}
      />
    </Box>
  );
};

export default Pickup;
