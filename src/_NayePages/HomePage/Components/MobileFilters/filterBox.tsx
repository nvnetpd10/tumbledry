import {
  Box,
  Button,
  Divider,
  SwipeableDrawer,
  Typography
} from "@mui/material";
import { FadersHorizontal, Minus } from "@phosphor-icons/react";
import { useStoreListQuery } from "@saleor/_CommonComponents/NavbarNewUi/queries";
import MobileFilterSelectMui from "@saleor/components/CommonMobileFIlter/MobileFilter";
import useUser from "@saleor/hooks/useUser";
import { debounce } from "lodash";
import { globalFonts } from "@saleor/theme.ts";
import React, { useCallback, useState } from "react";
import { parseJson } from "@saleor/misc";
import { STORE_KEY } from "@saleor/auth";

const FilterBox = () => {
  const { user: currentUser, store, updateStore } = useUser();

  const [state, setState] = React.useState({
    bottom: false
  });
  const [filters, setFilters] = useState({
    city: null,
    state: null,
    revenue: null,
    store: null
  });
  const selectedStore = `${store?.clientCode} (${store?.clientName})`;
  const [searchStore, setSearchStore] = useState<string>("");

  const [tempFilters, setTempFilters] = useState(filters);
  const [viewStore, setViewStore] = useState<string | null>(selectedStore);

  const handleApplyFilters = () => {
    setFilters(tempFilters);
    setSearchStore("");

    const selectedStore = data?.clients?.edges?.find(
      item => item?.node?.clientCode === tempFilters.store
    );
    if (selectedStore?.node?.clientName) {
      updateStore(selectedStore.node);
    }
    setState({ bottom: false });
    setTempFilters({
      city: null,
      state: null,
      revenue: null,
      store: null
    });
  };

  const handleCancel = () => {
    setTempFilters({
      city: null,
      state: null,
      revenue: null,
      store: null
    });
    setViewStore(selectedStore || null);
    setState({ bottom: false });
  };

  const appliedFiltersCount = Object.values(tempFilters).filter(
    val => val !== null
  ).length;

  const toggleDrawer = (open: boolean) => (
    event: React.KeyboardEvent | React.MouseEvent
  ) => {
    if (
      event &&
      event.type === "keydown" &&
      ((event as React.KeyboardEvent).key === "Tab" ||
        (event as React.KeyboardEvent).key === "Shift")
    ) {
      return;
    }

    setState({ bottom: open });
  };

  // React.useEffect(() => {
  //   const handleResize = () => {
  //     if (window.innerWidth > 1350 && state.bottom) {
  //       setState({ bottom: false });
  //     }
  //   };

  //   window.addEventListener("resize", handleResize);
  //   handleResize();

  //   return () => window.removeEventListener("resize", handleResize);
  // }, [state.bottom]);

  React.useEffect(() => {
    setViewStore(selectedStore || null);
  }, [store?.clientName]);

  const { data: storeListing, loading, error, loadMore } = useStoreListQuery({
    displayLoader: true,
    variables: {
      first: 10,
      filter: {
        ...(searchStore && { search: searchStore })
      }
    },
    onCompleted: data => {
      const edges = data?.clients?.edges || [];
      const hasClients = edges.length > 0;
      const storeData = parseJson(localStorage.getItem(STORE_KEY));
      if (!hasClients || store?.id) return;

      const updateToFirstClient = () => {
        const client = edges[0]?.node;
        if (client) updateStore(client);
      };

      if (!storeData) {
        updateToFirstClient();
        return;
      }

      const storeId = storeData.id;
      const foundStore = edges.find(
        (item: { node: { id: string } }) => item.node.id === storeId
      )?.node;

      if (foundStore) {
        updateStore({ ...foundStore });
        return;
      }

      loadMore(
        (prev, next) => ({
          ...prev,
          clients: {
            ...prev.clients,
            edges: [...prev.clients.edges, ...next.clients.edges]
          }
        }),
        {
          first: 10,
          filter: { id: storeId }
        }
      ).then((refetchedData: any) => {
        const refetchedStore = refetchedData?.data?.clients?.edges?.find(
          (item: { node: { id: string } }) => item.node.id === storeId
        )?.node;
        if (refetchedStore) {
          updateStore({ ...refetchedStore });
        } else {
          updateToFirstClient();
        }
      });
    }
  });

  const data = React.useMemo(() => {
    let result = storeListing;
    if (store?.clientCode && storeListing?.clients?.edges) {
      const exists = storeListing.clients.edges.some(
        edge => edge?.node?.clientCode === store.clientCode
      );
      if (!exists) {
        result = {
          ...storeListing,
          clients: {
            ...storeListing.clients,
            edges: [{ node: store }, ...storeListing.clients.edges]
          }
        };
      }
    }
    return result;
  }, [storeListing, store]);

  // const storeList =
  //   data?.clients.edges.map(item => item?.node?.clientName) || [];
  const storeList = React.useMemo(() => {
    const baseList =
      data?.clients?.edges?.map(
        item => `${item?.node?.clientCode} (${item?.node?.clientName})`
      ) || [];
    const mergedList = [...baseList];
    // if (!mergedList.find(opt => opt === viewStore)) {
    //   if (viewStore) {
    //     mergedList.unshift(viewStore);
    //   }
    // }

    // if (!mergedList.find(opt => opt === store?.clientName)) {
    //   if (store?.clientName) {
    //     mergedList.unshift(store.clientName);
    //   }
    // }
    return mergedList;
  }, [data]);
  const debouncedFetch = useCallback(
    debounce((searchValue: string) => {
      setSearchStore(searchValue);
    }, 300),
    []
  );

  const handleSearchChange = (inputValue: string) => {
    debouncedFetch(inputValue);
  };

  React.useEffect(() => {
    if (!state.bottom) {
      setTempFilters({
        city: null,
        state: null,
        revenue: null,
        store: null
      });
      setViewStore(selectedStore || null);
    }
  }, [state.bottom]);

  return (
    <div>
      <React.Fragment>
        <div onClick={toggleDrawer(true)} style={{ cursor: "pointer" }}>
          {/* <UserButton 
                clientDetails={{}} 
                handleLogout={() => console.log("Logout clicked")} 
              /> */}
          <Box
            sx={{
              display: "flex",
              padding: "0.2rem 0.5rem",
              border: "2px solid #DCDFE4",
              borderRadius: "0.5rem",
              alignItems: "center",
              gap: "0.5rem"
            }}
          >
            <FadersHorizontal size={25} />
            <Typography
              variant="body2"
              sx={{
                fontFamily: `${globalFonts.poppins} !important`,
                color: "#667085"
              }}
            >
              Filter
            </Typography>
          </Box>
        </div>
        <SwipeableDrawer
          anchor="bottom"
          open={state.bottom}
          onClose={toggleDrawer(false)}
          onOpen={toggleDrawer(true)}
          PaperProps={{
            sx: {
              borderTopLeftRadius: "1rem",
              borderTopRightRadius: "1rem"
            }
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: "1rem",
              gap: "0.5rem"
            }}
          >
            <Minus size={45} weight="bold" color="#D9D9D9" />
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
                marginBottom: "1rem"
              }}
            >
              <Typography
                sx={{
                  fontSize: { xs: "0.9rem", sm: "1.2rem" },
                  fontWeight: 500,
                  fontFamily: `${globalFonts.geist} !important`
                }}
                color={"#555E67"}
              >
                Filter by:
              </Typography>
              <></>
            </Box>
            <MobileFilterSelectMui
              label="Select City"
              items={["City 1", "City 2", "City 3", "City 4", "City 5"]}
              tempValue={tempFilters.city}
              setTempValue={val =>
                setTempFilters(prev => ({ ...prev, city: val }))
              }
            />

            <Divider sx={{ width: "100%", margin: "0.5rem 0" }} />

            <MobileFilterSelectMui
              label="Select State"
              items={["State 1", "State 2", "State 3", "State 4", "State 5"]}
              tempValue={tempFilters.state}
              setTempValue={val =>
                setTempFilters(prev => ({ ...prev, state: val }))
              }
            />

            <Divider sx={{ width: "100%", margin: "0.5rem 0" }} />
            {store?.clientName ? (
              <MobileFilterSelectMui
                label="Select Store"
                items={storeList}
                tempValue={viewStore}
                // parentOnClose={() => setSearchStore("")}
                setTempValue={value => {
                  const storeCode = value?.split(" (")[0];
                  setTempFilters(prev => ({ ...prev, store: storeCode }));
                  setViewStore(value);
                }}
                onSearchChange={(value: string | null) =>
                  handleSearchChange(value || "")
                }
                loading={loading}
              />
            ) : (
              <></>
            )}
            <Divider sx={{ width: "100%", margin: "0.5rem 0" }} />

            <MobileFilterSelectMui
              label="Select Revenue"
              items={["Revenue 01", "Revenue 02", "Revenue 03", "Revenue 04"]}
              tempValue={tempFilters.revenue}
              setTempValue={val =>
                setTempFilters(prev => ({ ...prev, revenue: val }))
              }
            />

            {/* Buttons */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 1
              }}
            >
              <Button
                variant="outlined"
                sx={{
                  flex: 1,
                  marginRight: 1,
                  borderRadius: "0.8rem",
                  height: "50px",
                  padding: "0 2rem",
                  color: "#E5733F",
                  borderColor: "#F8D3C1",
                  backgroundColor: "#FFF6F2",
                  fontWeight: "bold",
                  fontSize: "0.8rem",
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: "#FFE8DE",
                    borderColor: "#E5733F"
                  }
                }}
                onClick={handleCancel}
              >
                Cancel
              </Button>

              <Button
                variant="contained"
                sx={{
                  flex: 1,
                  marginLeft: 1,
                  borderRadius: "0.8rem",
                  padding: "0 2rem",
                  height: "50px",
                  backgroundColor: "#E5733F",
                  fontSize: "0.8rem",
                  fontWeight: "bolder",
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: "#d85c29"
                  },
                  whiteSpace: "nowrap"
                }}
                onClick={handleApplyFilters}
              >
                Apply Filters
                {appliedFiltersCount > 0 ? `(${appliedFiltersCount})` : ""}
              </Button>
            </Box>
          </Box>
        </SwipeableDrawer>
      </React.Fragment>
    </div>
  );
};

export default FilterBox;
