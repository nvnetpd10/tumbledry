import { Typography, useMediaQuery, Grid } from "@mui/material";
import Avatar from "@mui/material/Avatar";
import Badge from "@mui/material/Badge";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import { keyframes } from "@mui/material/styles";
import Stack from "@mui/material/Stack";
import { useTheme } from "@mui/material/styles";
import { CaretDown } from "@phosphor-icons/react/dist/ssr";
import { List as ListIcon } from "@phosphor-icons/react/dist/ssr/List";
import { Warning as WarningIcon } from "@phosphor-icons/react/dist/ssr/Warning";
import SwipeableTemporaryDrawer from "@saleor/_NayePages/HomePage/Components/SideCards/SideCards";
import { STORE_KEY } from "@saleor/auth";
import FilterSelectMui from "@saleor/components/FilterSelect/CommonFilter";
import { useLocalState } from "@saleor/containers/LocalState/LocalState";
import { debounce } from "lodash";
import * as React from "react";
import { useCallback, useState, useEffect, useRef } from "react";
import useRouter from "use-react-router";
import FilterBox from "../../_NayePages/HomePage/Components/MobileFilters/filterBox";
import { UserPopover } from "./components/UserPopover";
import { ENABLE_ROUTES } from "./constant";
import { usePopover } from "./hooks/usePopover";
import { Link } from "react-router-dom";
import { useStoreListQuery } from "./queries";
import { BsChevronDown } from "react-icons/bs";
import useUser from "@saleor/hooks/useUser.ts";
import { isUserAdmin, parseJson } from "@saleor/misc";
import { useActionableInfo } from "../../_NayePages/HomePage/queries";

export interface NavItemConfig {
  key: string;
  title?: string;
  disabled?: boolean;
  external?: boolean;
  label?: string;
  icon?: string;
  href?: string;
  items?: NavItemConfig[];
  matcher?: { type: "startsWith" | "equals"; href: string };
}
export interface MainNavProps {
  items: NavItemConfig[];
}

const flicker = keyframes`
  0% { opacity: 1; }
  50% { opacity: 0.4; }
  100% { opacity: 1; }
`;

export function Navbar({
  clientDetails,
  user,
  handleLogout,
  handleViewerProfile,
  handleTokenCreate
}): React.JSX.Element {
  const { handleOpenNav, openNav } = useLocalState(); //   clientDetails, //   handleTokenCreate // }): React.JSX.Element { //   const theme = useTheme(); //   const [isClientsMenuOpened, setClientsMenuState] = React.useState(false); //   const anchorEl = React.useRef<HTMLDivElement>(); //   const token = localStorage.getItem("auth"); //   let CLIENT_NAME = parseJwt(token)?.client_name //   return ( //     <> //       <div //         sx={{ //           position: "relative" //         }} //         ref={anchorEl} //       > //         <div> //           <Button //             onClick={() => setClientsMenuState(!isClientsMenuOpened)} //             data-test="clientMenu" //             sx={{ //               fontSize: "16.56px", //               fontWeight: 400, //               lineHeight: "26.67px", //               color: "black", //               textTransform: "capitalize" //             } //           > //             {CLIENT_NAME //             <CaretDown //               style={{ //                 marginLeft: 4, //                 transition: `${theme.transitions.duration.standard}ms`, //                 ...(isClientsMenuOpened && { transform: "rotate(180deg)" }) //               }} //               weight="bold" //             /> //           </Button> //         </div> //         <Popper //           sx={{ //             zIndex: 9 //           }} //           open={isClientsMenuOpened} //           anchorEl={anchorEl.current} //           transition //           placement="top-en" //           transformOrigin={{ //             vertical: "top", //             horizontal: "left" //           }} //         > //           {({ TransitionProps, placement }) => ( //             <Grow //               {...TransitionProps} //               style={{ //                 transformOrigin: //                   placement === "bottom" ? "right-top" : "right-bottom" //               }} //             > //               <Paper> //                 <ClickAwayListener //                   onClickAway={() => setClientsMenuState(false)} //                   mouseEvent="onClick" //                 > //                   <MenuList sx={{ fontSize: "16px" }}> //                     {/* {console.log({clientDetails:clientDetails})} */} //                     {clientDetails?.clientNames?.map((client, index) => ( //                       <MenuItem //                         sx={{ //                           textAlign: "right" //                         }} //                         onClick={() => //                           handleTokenCreate(clientDetails.clientId[index]) //                         } //                       > //                         {client} //                       </MenuItem> //                     ))} //                   </MenuList> //                 </ClickAwayListener> //               </Paper> //             </Grow> //           )} //         </Popper> //       </div> //     </> //   ); // }
  // function ClientSwitch({
  const { user: currentUser, store, updateStore } = useUser();
  const isAdmin = isUserAdmin(currentUser) || false;
  const [searchStore, setSearchStore] = useState<string>("");
  const [filters, setFilters] = useState({
    city: "City 01",
    state: "State 01",
    revenue: "Revenue 01"
  });
  const { location } = useRouter();
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const isScreenMedium = useMediaQuery(theme.breakpoints.down("1350"));
  const selectedStore = `${store?.clientCode} (${store?.clientName})`;
  const disableForRoutes = ENABLE_ROUTES.some(route =>
    new RegExp(route).test(location?.pathname || "")
  );

  const {
    data: actionableInfoData,
    refetch: actionableInfoDataRefetch
  } = useActionableInfo({
    variables: { clientId: store?.id }
  });

  const pendingPickup =
    actionableInfoData?.storeActionableInformation?.pendingPickup ?? 0;
  "";

  const [shouldFlicker, setShouldFlicker] = useState(false);
  const prevCount = useRef(pendingPickup);

  useEffect(() => {
    const storedCount = localStorage.getItem("lastPendingPickupCount");
    if (storedCount !== null) {
      prevCount.current = parseInt(storedCount, 10);
    }
  }, []);

  useEffect(() => {
    if (location?.pathname === "/") {
      actionableInfoDataRefetch();
    }
  }, [location?.pathname, actionableInfoDataRefetch]);

  useEffect(() => {
    const storedCount = localStorage.getItem("lastPendingPickupCount");
    const lastKnownCount = storedCount
      ? parseInt(storedCount, 10)
      : prevCount.current;

    if (pendingPickup > lastKnownCount) {
      setShouldFlicker(true);

      const timer = setTimeout(() => setShouldFlicker(false), 10000);

      localStorage.setItem("lastPendingPickupCount", pendingPickup.toString());
      prevCount.current = pendingPickup;

      return () => clearTimeout(timer);
    }

    if (pendingPickup !== lastKnownCount) {
      localStorage.setItem("lastPendingPickupCount", pendingPickup.toString());
      prevCount.current = pendingPickup;
    }
  }, [pendingPickup]);

  useEffect(() => {
    if (pendingPickup > prevCount.current) {
      setShouldFlicker(true);

      const timer = setTimeout(() => setShouldFlicker(false), 5000);
      prevCount.current = pendingPickup;

      return () => clearTimeout(timer);
    }
    prevCount.current = pendingPickup;
  }, [pendingPickup]);

  const { data: storeListing, loading, loadMore } = useStoreListQuery({
    displayLoader: true,
    variables: {
      first: 10,
      filter: searchStore ? { search: searchStore } : {}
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

  const storeList = React.useMemo(() => {
    const baseList =
      data?.clients?.edges?.map(
        item => `${item?.node?.clientCode} (${item?.node?.clientName})`
      ) || [];
    const mergedList = [...baseList];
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
  return (
    <>
      <Box
        component="header"
        sx={{
          "--MainNav-background": "var(--mui-palette-background-default)",
          "--MainNav-divider": "var(--mui-palette-divider)",
          bgcolor: "var(--MainNav-background)",
          position: "sticky",
          top: 0,
          width: "100%",
          zIndex: "var(--MainNav-zIndex)",
          backgroundColor: "#eeeeee"
        }}
      >
        <Box
          sx={{
            display: "flex",
            flex: "1 1 auto",
            minHeight: "var(--MainNav-height)",
            backgroundColor: "transparent",
            px: { xs: 0, md: 1 },
            py: 1,
            gap: "18px"
          }}
        >
          <Stack
            direction="row"
            spacing={2}
            sx={{
              alignItems: "center",
              flex: "1 1 auto",
              display: "none",
              [theme.breakpoints.down(1350)]: {
                marginLeft: "0",
                display: "block"
              }
            }}
          >
            <IconButton
              onClick={() => handleOpenNav(!openNav)}
              sx={{
                display: {
                  [theme.breakpoints.up(1350)]: {
                    display: "none"
                  }
                }
              }}
            >
              <ListIcon />
            </IconButton>
          </Stack>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "start",
              width: {
                lg: isAdmin ? "73.4%" : "73.3%",
                xs: "68%"
              },
              gap: { sm: 1, md: 2 }
            }}
          >
            {isAdmin && disableForRoutes ? (
              <>
                <Box
                  sx={{
                    display: { xs: "none", lg: "flex" },
                    alignItems: "center",
                    justifyContent: "flex-start",
                    gap: "0.5rem",
                    width: "99.6%"
                  }}
                >
                  <FilterSelectMui
                    value={filters.city}
                    label="Select City"
                    items={["City 01", "City 02", "City 03"]}
                    onChange={event => {
                      const value: string = (event.target as HTMLInputElement)
                        .value;
                      setFilters(prevFilters => ({
                        ...prevFilters,
                        city: value
                      }));
                    }}
                  />
                  <FilterSelectMui
                    value={filters.state}
                    label="Select State"
                    items={["State 01", "State 02", "State 03"]}
                    onChange={event => {
                      const value: string = (event.target as HTMLInputElement)
                        .value;
                      setFilters(prevFilters => ({
                        ...prevFilters,
                        state: value
                      }));
                    }}
                  />
                  {store?.clientCode ? (
                    <FilterSelectMui
                      label="Select Store"
                      items={storeList}
                      value={selectedStore}
                      onSearchChange={(value: string) =>
                        handleSearchChange(value)
                      }
                      onChange={e => {
                        const value: string = (e.target as HTMLInputElement)
                          .value;
                        const storeCode = value?.split(" (")[0];
                        const selectedStore =
                          data?.clients?.edges?.find(
                            item => item?.node?.clientCode === storeCode
                          ) || [];
                        if (selectedStore?.node?.clientCode) {
                          updateStore(selectedStore?.node);
                        }
                      }}
                      parentOnClose={() => {
                        setSearchStore("");
                      }}
                      loading={loading}
                      variant="outlined"
                    />
                  ) : (
                    <></>
                  )}
                  <FilterSelectMui
                    value={filters.revenue}
                    label="Select Revenue"
                    items={["Revenue 01", "Revenue 02", "Revenue 03"]}
                    onChange={event => {
                      const value: string = (event.target as HTMLInputElement)
                        .value;
                      setFilters(prevFilters => ({
                        ...prevFilters,
                        revenue: value
                      }));
                    }}
                  />
                </Box>
                {isScreenMedium && (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "flex-end",
                      width: "100%"
                    }}
                  >
                    <FilterBox />
                  </Box>
                )}
              </>
            ) : (
              <>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    backgroundColor: "#E77A50",
                    padding: "0.6rem 0.8rem",
                    flex: 10,
                    borderRadius: "8px",
                    boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
                    cursor: "pointer",
                    ...(shouldFlicker && {
                      animation: `${flicker} 0.5s ease-in-out infinite`
                    })
                  }}
                >
                  <Link
                    to="/runner?order-details=pickup&screen=pending-pickups"
                    style={{ textDecoration: "none" }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        marginLeft: "1rem"
                      }}
                    >
                      <WarningIcon size={22} color="white" weight="fill" />
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 700,
                          fontFamily: "Poppins",
                          fontSize: "16px",
                          lineHeight: "24px",
                          letterSpacing: "0.15px",
                          color: "white"
                        }}
                      >
                        {pendingPickup} Pending Pickup Requests
                      </Typography>
                    </Box>
                  </Link>
                </Box>
              </>
            )}
          </Box>
          <Stack
            direction="row"
            spacing={1.1}
            sx={{
              alignItems: "center",
              justifyContent: { xs: "flex-end", md: "start" },
              paddingRight: { xs: "0.5rem", sm: "0rem" },
              flex: "1 1 auto"
            }}
          >
            {isSmallScreen ? (
              <>
                <SwipeableTemporaryDrawer />
              </>
            ) : (
              <UserButton
                clientDetails={clientDetails}
                user={user}
                handleLogout={handleLogout}
                handleViewerProfile={handleViewerProfile}
              />
            )}
          </Stack>
        </Box>
      </Box>
    </>
  );
}

// function NotificationsButton(): React.JSX.Element {
//   const ppover = usePopover<HTMLButtonElement>();
//   return (
//     <>
//       <Tooltip title="Notifications">
//         <Badg
//           colo="error"
//           sx={{
//             "& .MuiBadge-dot":
//               borderRadius: "50%",
//               height: "10px",
//               right: "6px",
//               top: "6px",
//               width: "10px"
//             }
//           }}
//           variant="dot"
//         >
//           <IconButton onClick={popover.handleOpen} ref={popover.anchorRef}>
//             <BellIcon size={20} />
//           </IconButton>
//         </Badge>
//       </Tooltip>
//       <NotificationsPopover
//         anchorEl={popover.anchorRef.current}
//         // onClose={popover.handleClose}
//         // open={popover.open}
//       />
//     </>
//   );
// }
// function PlayButton(): React.JSX.Element {
//   const popover = usePopover<HTMLButtonElement>();
//   return (
//     <>
//       <Tooltip title="Play">
//         {/* <Badge
//           color="error"
//           sx={{
//             "& .MuiBadge-dot": {
//               borderRadius: 50%",
//               height: "10px",
//               right: "6px",
//               top: "6px",
//               width: "10px"
//             }
//           }}
//           variant="dot"
//         > */}
//         <IconButton onClick={popover.handleOpen} ref={popover.anchorRef}>
//           <PlayCircleIcon size={20} />
//         </IconButton>
//         {/* </Badge> */}
//       </Tooltip>
//       <NotificationsPopover
//         anchorEl={popover.anchorRef.current}
//         // onClose={popover.handleClose}
//         // open={popover.open}
//       />
//     </>
//   );
// }
// function LocationButton(): React.JSX.Element {
//   const popover = usePopover<HTMLButtonElement>();
//   return (
//     <>
//       <Tooltip title="Locations">
//         {/* <Badge
//           color="error"
//           sx={{
//             "& .MuiBadge-dot": {
//               borderRadius: "50%",
//               height: "10px",
//               right: "6px",
//               top: "6px",
//              width: "10px"
//             }
//           }}
//           variant="dot"
//         > */}
//         <IconButton onClick={popover.handleOpen} ref={popover.anchorRef}>
//           <MapIcon size={20} />
//         </IconButton>
//         {/* </Badge> */}
//       </Tooltip>
//       <NotificationsPopover
//         anchorEl={popover.anchorRef.current}
//         // onClose={popover.handleClose}
//         // open={popover.open}
//       />
//     </>
//   );
// }

function Stores(): React.JSX.Element {
  const popover = usePopover<HTMLButtonElement>();
  const theme = useTheme();
  return (
    <>
      <IconButton
        onClick={popover.handleOpen}
        ref={popover.anchorRef}
        sx={{
          width: 123,
          height: "40.5px",
          borderRadius: "10px",
          border: "2px solid",
          fontFamily: "Inter, sans-serif",
          fontSize: "15px",
          fontWeight: 500,
          lineHeight: "24px",
          textAlign: "center",
          color: "black",
          cursor: "pointer",
          textTransform: "capitalize",
          "&:hover": {},
          [theme.breakpoints.down("sm")]: { display: "none" }
        }}
      >
        All stores
        <CaretDown
          style={{
            cursor: "pointer",
            color: "black",
            marginLeft: "10px"
          }}
          weight="bold"
        />{" "}
      </IconButton>
    </>
  );
}

export interface User {
  id: string;
  name?: string;
  avatar?: string;
  email?: string;
  [key: string]: unknown;
}

export function UserButton({
  clientDetails,
  user,
  handleLogout,
  handleViewerProfile
}): React.JSX.Element {
  const popover = usePopover<HTMLButtonElement>();
  const getInitials = (firstName: string, lastName: string) => {
    const firstInitial = firstName.charAt(0).toUpperCase();
    const lastInitial = lastName.charAt(0).toUpperCase();
    return `${firstInitial}${lastInitial}`;
  };
  const isAdmin = isUserAdmin(user) || false;
  const address = `${user.client?.storeAddress?.city ?? ""}, ${user.client
    ?.storeAddress?.countryArea ?? ""}`;
  const pinCode = user.client?.storeAddress?.postalCode || "";
  const gst = user.client?.GSTNumber || "NA";
  const profilePicture = user.avatar?.url || "";
  const storeCode = user.client?.clientCode || "";
  const storeName = user.client?.clientName || "";
  return (
    <Box sx={{ display: "flex", gap: "0.5rem" }}>
      <Box
        component="button"
        onClick={popover.handleOpen}
        ref={popover.anchorRef}
        sx={{
          border: "none",
          background: "transparent",
          cursor: "pointer",
          p: 0,
          display: "flex",
          alignItems: "center",
          width: "100%",
          justifyContent: "space-between",
          gap: "2rem"
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <Badge>
            <Avatar
              sx={{
                backgroundColor: "#DCDFE4",
                width: "44.44px",
                height: "44.44px",
                borderRadius: "50%"
              }}
              src={profilePicture}
            />
          </Badge>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              lineHeight: 1,
              alignItems: "flex-start"
            }}
          >
            <Typography
              sx={{
                fontFamily: "Poppins",
                fontSize: "14px",
                fontWeight: 500,
                color: "#000000"
              }}
            >
              {user.firstName}&nbsp;{user.lastName}
            </Typography>
            {isAdmin ? (
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontSize: "12px",
                  fontWeight: 400,
                  color: "#212636"
                }}
              >
                Super Admin
              </Typography>
            ) : (
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontSize: "12px",
                  fontWeight: 400,
                  color: "#212636"
                }}
              >
                {storeCode}{" "}
                <Box component="span" sx={{ fontWeight: 700 }}>
                  |
                </Box>{" "}
                {storeName}
              </Typography>
            )}
          </Box>
        </Box>
        <BsChevronDown size={20} />
      </Box>
      <UserPopover
        anchorEl={popover.anchorRef.current}
        onClose={popover.handleClose}
        open={popover.open}
        user={user}
        handleLogout={handleLogout}
        handleViewerProfile={handleViewerProfile}
        isAdmin={isAdmin}
      />
    </Box>
  );
}
