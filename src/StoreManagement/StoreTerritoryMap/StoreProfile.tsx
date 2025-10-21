import NotFoundIcon from "@assets/images/state-notfound.svg";
import { makeStyles, Tooltip } from "@material-ui/core";
import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import { useTheme } from "@material-ui/core/styles";
import NotFound from "@saleor/NotFound";
import { Drawer } from "@mui/material";
import { parse as parseQs } from "qs";
import {
  Alert,
  Box,
  Button,
  Divider,
  Fade,
  FormControlLabel,
  Grid,
  IconButton,
  Snackbar,
  TextField,
  Typography
} from "@mui/material";
import { CircularProgress } from "@mui/material";
import {
  ArrowClockwise,
  ArrowCounterClockwise,
  ArrowFatDown,
  CaretRight,
  FloppyDiskBack,
  GitBranch,
  HouseLine,
  MapPin,
  MapPinLine,
  Plus,
  Prohibit,
  SpinnerGap,
  Trash,
  X
} from "@phosphor-icons/react";
import {
  DrawingManager,
  GoogleMap,
  Marker,
  Polygon
} from "@react-google-maps/api";
import {
  AdjoinAreaSvg,
  DragAreaSvg,
  DrawShapeSvg
} from "@saleor/_assets/svgIcons/TerritoryMapSvgs";
import AntSwitch from "@saleor/components/AntSwitch/AntSwitchMui";
import AutoCompleteSearchBar from "@saleor/components/AutoCompleteSearchBar/AutoCompleteSearchBar";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader";
import { useGoogleMaps } from "@saleor/components/GoogleMapsProvider/GoogleMapsProvider";
import useNotifier from "@saleor/hooks/useNotifier";
import useUser from "@saleor/hooks/useUser.ts";
import {
  PolygonActionEnum,
  TerritoryStatus,
  PermissionEnum,
  ApprovalStatusEnum
} from "@saleor/types/globalTypes";
import * as turf from "@turf/turf";
import _, { cloneDeep, debounce, omit } from "lodash";
import * as React from "react";
import { useApolloClient, useLazyQuery } from "react-apollo";
import { useIntl } from "react-intl";
import { useHistory, useLocation } from "react-router";

import CustomerMarker from "./components/CustomerMarker";
import MapButtonMui from "./components/MapButtonMui";
import MapLoadingPlaceholder from "./components/MapLoadingPlaceholder";
import PolygonInfoWindow from "./components/PolygonInfoWindow";
import PolyLineInfoWindow from "./components/PolyLineInfoWindow";
import StoreProfileActions from "./components/StoreProfileActions";
import StoreProfileContainerActions from "./components/StoreProfileContainerActions";
import {
  useAddPolygon,
  useAssignCustomerToTerritory,
  useCreateDraftStoreTerritory,
  useCreateStoreTerritory,
  useDeletePolygon,
  useDeleteTerritory,
  useEditPolygon,
  useUpdateStoreTerritory,
  useUnassignCustomerTerritory,
  useApproveDraftTerritory,
  useDividePolygon
} from "./mutations";
import polygonSlice from "./polygonSlice";
import {
  territoryList,
  useStoreSearchQuery,
  useTerritoryListingQuery,
  useUnassignedCustomerListQuery
} from "./queries";
export const usePolygonStyles = makeStyles(
  theme => ({
    buttonContainer: {
      display: "flex",
      gap: "0.5rem",
      justifyContent: "center",
      padding: 10,
      flexWrap: "wrap",
      [theme.breakpoints.up("sm")]: {
        justifyContent: "flex-end"
      }
    },
    // icon: {
    //   "& path": {
    //     color: theme.palette.primary.main
    //   },
    //   "&:not(:hover)": {
    //     backgroundColor: theme.palette.background.paper
    //   },
    //   border: `1px solid ${theme.palette.primary.main}`,
    //   height: "2rem",
    //   padding: 6,
    //   width: "2rem"
    // },
    saveBtn: {
      minWidth: "140px"
    }
  }),
  { name: "TerritoryMapPolygon" }
);

const containerStyle = {
  height: "35rem"
};

function LoaderComponent() {
  const theme = useTheme();
  return (
    <Box sx={{ display: "flex" }}>
      <CircularProgress
        size={25}
        sx={{
          color: theme.palette.primary.main,
          "& svg": { margin: "0 !important" }
        }}
      />
    </Box>
  );
}

const getAlertStyle = (type: string) => {
  const baseStyle = {
    padding: "6px 12px",
    display: "flex",
    alignItems: "center",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
    minWidth: "300px"
  };

  switch (type) {
    case "error":
      return {
        severity: "error",
        sx: {
          ...baseStyle,
          backgroundColor: "#fbe9e7",
          border: "1px solid #d32f2f",
          color: "#b71c1c"
        },
        label: "Permission Denied :",
        labelColor: "#d32f2f"
      };
    case "warning":
      return {
        severity: "warning",
        sx: {
          ...baseStyle,
          backgroundColor: "#fffde7",
          border: "1px solid #fbc02d",
          color: "#795548"
        },
        label: "Warning :",
        labelColor: "#f57c00"
      };
    case "note":
    default:
      return {
        severity: "info",
        sx: {
          ...baseStyle,
          backgroundColor: "#fff8f1",
          border: "1px solid #f57c00",
          color: "#333"
        },
        label: "Note :",
        labelColor: "#f57c00"
      };
  }
};
// export const stores = [...new Set(polygons.map(store => store.warehouse.id))];

const StoreProfile = () => {
  const navigate = useHistory();
  const client = useApolloClient();
  const route = useLocation();
  const [center, setCenter] = React.useState({ lat: 20, lng: 70 });
  const mapRef = React.useRef(null);
  const polylineRefs = React.useRef<google.maps.Polyline[]>([]);
  const polygonRefs = React.useRef<google.maps.Polygon[]>([]);
  const intl = useIntl();
  const { user } = useUser();
  const [stores, setStores] = React.useState<any>([]);
  const [storesByAddress, setStoresByAddress] = React.useState<any>([]);
  const [enableCustomerHeatMap, setEnableCustomerHeatMap] = React.useState<
    boolean
  >(false);
  const [
    searchMarkerPosition,
    setSearchMarkerPostion
  ] = React.useState<google.maps.LatLngLiteral | null>(null);
  const [searchLocationValue, setSearchLocationValue] = React.useState("");
  const [searchLocationOptions, setSearchLocationOptions] = React.useState<
    google.maps.places.AutocompletePrediction[]
  >([]);
  const controlDivRef = React.useRef();
  const [ownPolygonsList, setOwnPolygonsList] = React.useState<any>([]);
  const [firstRender, setFirstRender] = React.useState<boolean>(true);
  const [restPolygonsList, setRestPolygonsList] = React.useState<any>([]);
  const [draftPolygonsList, setDraftPolygonsList] = React.useState<any>([]);
  const [selectedArea, setSelectedArea] = React.useState<number | null>(null);
  const [isDraftLoading, setIsDraftLoading] = React.useState<boolean>(false);
  const [edited, setEdited] = React.useState(false);
  const [enableDragPolygon, setEnableDragPolygon] = React.useState(false);
  const [zoomLevel, setZoomLevel] = React.useState(10);
  const [
    polygonInfoWindowPosition,
    setPolygonInfoWindowPosition
  ] = React.useState<google.maps.LatLngLiteral | null>(null);
  const [checkDraftLoading, setCheckDraftLoading] = React.useState<boolean>(
    false
  );
  const [
    divideAreaInfoWindowPosition,
    setDivideAreaInfoWindowPosition
  ] = React.useState<google.maps.LatLngLiteral | null>(null);
  const [infoWindowPolygon, setInfoWindowPolygon] = React.useState(null);
  const [undoStack, setUndoStack] = React.useState([]);
  const [redoStack, setRedoStack] = React.useState([]);
  const [searchValue, setSearchValue] = React.useState("");
  const [addressSearchValue, setAddressSearchValue] = React.useState("");
  const [searchInputValue, setSearchInputValue] = React.useState("");
  const [addressSearchInputValue, setAddressSearchInputValue] = React.useState(
    ""
  );
  const [draftApprovalStatus, setDraftApprovalStatus] = React.useState<
    string | null
  >(null);
  const snackbarRef = React.useRef<HTMLDivElement>(null);
  const [snackbarOpen, setSnackbarOpen] = React.useState({
    enable: false,
    notification: "",
    type: ""
  });
  const mapContainerRef = React.useRef(null);
  const mapContainerParentRef = React.useRef(null);
  const notify = useNotifier();
  const { isLoaded } = useGoogleMaps();
  const [storeId, setStoreId] = React.useState<any>("");
  const [state, setState] = React.useState({
    drawingMode: null
  });

  const [isDraftNotFound, setIsDraftNotFound] = React.useState(false);
  const [dividingLine, setDividingLine] = React.useState(null);
  // const [isConflictDrawerOpen, setIsConflictDrawerOpen] = React.useState(false);
  const [conflictMessages, setConflictMessages] = React.useState([]);
  // const [unassignedCustomersList, setUnassignedCustomerList] = React.useState(
  //   []
  // );
  const { client_id } = parseQs(location.search.substr(1));
  const { draft_client_id } = parseQs(location.search.substr(1));

  function getRolesFromPermissions(permissions) {
    const codes = permissions.map(p => p.code);
    const hasManageTerritory = codes.includes(PermissionEnum.MANAGE_TERRITORY);
    const hasManageActiveTerritory = codes.includes(
      PermissionEnum.MANAGE_ACTIVE_TERRITORY
    );

    const isHeadSales = hasManageTerritory && hasManageActiveTerritory;
    const isTSM = hasManageTerritory && !isHeadSales;

    return { isTSM, isHeadSales };
  }

  const { isTSM, isHeadSales } = getRolesFromPermissions(user.userPermissions);

  const noDraw = () => {
    setState(prevState => ({
      ...prevState,
      drawingMode: null // Reset drawing mode when no drawing is active
    }));
  };
  const [openDialog, setOpenDialog] = React.useState({
    enable: false,
    dialog: "",
    submit: () => {},
    closeDialog: () => {},
    message: null,
    props: {}
  });

  const [openMapContainerDialog, setOpenMapContainerDialog] = React.useState({
    enable: false,
    dialog: "",
    submit: () => {},
    closeDialog: () => {},
    message: null,
    props: {}
  });

  const {
    data: territoryListData,
    loading,
    error: territoryListError,
    loadMore: territoryListLoadMoreData,
    refetch
  } = useTerritoryListingQuery({
    displayLoader: true,
    variables: {
      first: 100,
      filter: {
        status: TerritoryStatus.ACTIVE
      }
    }
  });

  const [
    updateStoreTerritory,
    { loading: updateStoreTerritoryLoading }
  ] = useUpdateStoreTerritory({
    onCompleted: (data: any) => {
      if (data) {
        handleDraftCreation(true);
        handleContainerDialogClose();
        setCenter({
          lat: draft_client_id
            ? draftPolygonsList[0]?.coordinates[0]?.lat || 20
            : ownPolygonsList[0]?.coordinates[0]?.lat || 20,
          lng: draft_client_id
            ? draftPolygonsList[0]?.coordinates[0]?.lng || 78
            : ownPolygonsList[0]?.coordinates[0]?.lng || 78
        });
      }
    },
    onError: (err: any) => {
      console.error("Updating Territory Failed: ", err);
      window.history.replaceState(null, "", `?client_id=${storeId.id}`);
      refetch();
      setDraftPolygonsList([]);
      handleContainerDialogClose();
    }
  });

  React.useEffect(() => {
    if (loading) {
      return;
    }
    if (territoryListError) {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Map Fetch Error",
          description: territoryListError,
          id: "territory_list_fetch_fail"
        })
      });
      setTimeout(() => {
        refetch();
      }, 3000);
      return;
    }
    // const reInitializedStoreId = cloneDeep(storeId); // rerender own Polygons on every territoryListData update
    // setStoreId(reInitializedStoreId);
    const pageInfo = territoryListData.territories.pageInfo;
    if (pageInfo?.hasNextPage) {
      const endCursor = pageInfo.endCursor;

      territoryListLoadMoreData(
        (prevData, newData) => ({
          territories: {
            ...newData.territories,
            edges: [...prevData.territories.edges, ...newData.territories.edges]
          }
        }),
        { after: endCursor }
      );
    }
  }, [loading]);

  const {
    data: unassignedCustomerListData,
    loading: unassignedCustomerListLoading,
    error: unassignedCustomerListError,
    loadMore: unassignedCustomerListLoadMoreData,
    refetch: unassignedCustomerListRefetch
  } = useUnassignedCustomerListQuery({
    displayLoader: true,
    variables: { first: 100 },
    skip: !enableCustomerHeatMap
  });

  React.useEffect(() => {
    if (unassignedCustomerListLoading) {
      return;
    }

    if (unassignedCustomerListError) {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Customers Fetch Error",
          description: unassignedCustomerListError,
          id: "customer_list_fetch_fail"
        })
      });

      // Retry fetching after a short delay
      setTimeout(() => {
        unassignedCustomerListRefetch();
      }, 3000); // Retry after 3 seconds
      return;
    }
    const pageInfo =
      unassignedCustomerListData?.customersUnassignedStore?.pageInfo;
    if (pageInfo?.hasNextPage) {
      const endCursor = pageInfo.endCursor;
      unassignedCustomerListLoadMoreData(
        (prevData, newData) => {
          if (!prevData || !newData) {
            return prevData || newData;
          }

          return {
            customersUnassignedStore: {
              ...newData.customersUnassignedStore,
              edges: [
                ...(prevData.customersUnassignedStore?.edges || []),
                ...(newData.customersUnassignedStore?.edges || [])
              ]
            }
          };
        },
        { after: endCursor }
      );
    }
  }, [unassignedCustomerListLoading]);

  const {
    data: storeListData,
    loading: storeListLoading,
    error: storeListError
  } = useStoreSearchQuery({
    displayLoader: true,
    variables: {
      filter: {
        excludeNonTerritory: true,
        ...(searchValue.length > 0 ? { search: searchValue } : {}),
        ...(addressSearchValue.length > 0
          ? { address: addressSearchValue }
          : {}),
        ...((client_id || draft_client_id) &&
        !(searchValue.length > 0) &&
        !(addressSearchValue.length > 0)
          ? { id: client_id || draft_client_id }
          : {})
      },
      first: 100
    },
    onCompleted: data => {
      if (
        (client_id || draft_client_id) &&
        !(searchValue.length > 0) &&
        !(addressSearchValue.length > 0) &&
        data.clients.edges[0]?.node
      ) {
        setStoreId(data.clients.edges[0].node);
      }
    },
    onError: error => {
      setIsDraftNotFound(true);
    }
  });

  React.useEffect(() => {
    if (storeListError) {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Store Fetch Error",
          description: storeListError,
          id: "store_search_fail"
        })
      });
      return;
    }
    if (
      !storeListLoading &&
      storeListData?.clients?.edges &&
      (searchValue.length > 0 || addressSearchValue.length > 0)
    ) {
      if (searchValue.length > 0) {
        setStores(storeListData.clients.edges.map(store => store.node));
      } else if (addressSearchValue.length > 0) {
        setStoresByAddress(
          storeListData.clients.edges.map(store => store.node)
        );
      }
    }
  }, [storeListLoading]);
  const [createStoreTerritory] = useCreateStoreTerritory({
    onCompleted: async (data: any) => {
      const errors = data?.createStoreTerritory?.territoryErrors;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "Something went wrong.",
            description: errors[0].message,
            id: "update_territory_fail"
          })
        });
        refetch();
      }
      // else {
      //   notify({
      //     status: "success",
      //     text: intl.formatMessage({
      //       defaultMessage: "Map draft sent successfully.",
      //       description: "Map draft submitted",
      //       id: "update_territory_success"
      //     })
      //   });
      // }
    },
    onError: (err: any) => {
      console.error("Create Territory: ", err);
    }
  });

  const [
    createDraftStoreTerritory,
    {
      data: createDraftStoreTerritoryData,
      loading: createDraftStoreTerritoryLoading
    }
  ] = useCreateDraftStoreTerritory({
    onCompleted: async (data: any) => {
      const errors = data?.createDraftStoreTerritory?.territoryErrors;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "Error Creating Draft",
            description: errors[0].message,
            id: "create_draft_fail"
          })
        });
        refetch();
      } else {
        // notify({
        //   status: "success",
        //   text: intl.formatMessage({
        //     defaultMessage: "Map draft sent successfully.",
        //     description: "Map draft submitted",
        //     id: "update_territory_success"
        //   })
        // });
        // {
        //             id: polygon.node?.id,
        //             name: polygon.node?.name,
        //             customers: polygon.node.customers,
        //             store: polygon.node.store,
        //             isDeleted: false,
        //             territory: polygon.node.territory,
        //             description: polygon.node?.description,
        //             coordinates: polygon.node.coordinates.map(coord => ({
        //               lat: coord.lat,
        //               lng: coord.lng
        //             }))
        //           }
      }
    },
    onError: (err: any) => {
      console.error("Create Territory: ", err);
      refetch();
    }
  });

  const [
    deleteTerritory,
    { loading: deleteTerritoryLoading }
  ] = useDeleteTerritory({
    onError: (err: any) => {
      console.error("Deleting Territory Failed: ", err);
      refetch();
    }
  });

  // const [addPolygon] = useAddPolygon({
  //   onCompleted: async (data: any) => {
  //     const errors = data?.addPolygon?.polygonErrors;
  //     if (errors?.length) {
  //       notify({
  //         status: "error",
  //         text: intl.formatMessage({
  //           defaultMessage: "Add Polygon Failed.",
  //           description: errors[0].message,
  //           id: "add_polygon_fail"
  //         })
  //       });
  //       return setOpenDialog({
  //         enable: true,
  //         dialog: "warning",
  //         submit: () => {
  //           deleteSelectedPolygon();
  //           refetch();
  //           handleClose();
  //         },
  //         closeDialog: handleClose,
  //         message: "Something Went Wrong."
  //       });
  //     }
  //     if (selectedArea !== null) {
  //       const updatedOwnPolygon = cloneDeep(ownPolygonsList[selectedArea]);
  //       updatedOwnPolygon.id = data.addPolygon?.polygon?.id;
  //       updatePolygon(updatedOwnPolygon);
  //       setSelectedArea(null);
  //     }
  //     // if (!dividingLine) {
  //     //   console.log(data);
  //     //   await setOpenDialog({
  //     //     enable: true,
  //     //     dialog: "exportCustomer",
  //     //     submit: handleClose,
  //     //     closeDialog: handleClose,
  //     //     message: "Area created successfully."
  //     //   });
  //     //   return setOpenDialog({
  //     //     enable: true,
  //     //     dialog: "success",
  //     //     submit: handleClose,
  //     //     closeDialog: handleClose,
  //     //     message: "Area created successfully."
  //     //   });
  //     // }
  //     if (!dividingLine) {
  //       const { addPolygon } = data;

  //       const formatClientMessages = (users, type) => {
  //         const clientMap = new Map();

  //         users.forEach(({ client, id }) => {
  //           const key = `${client.id}-${client.clientCode}`;
  //           if (!clientMap.has(key)) {
  //             clientMap.set(key, {
  //               count: 0,
  //               clientCode: client.clientCode,
  //               customerIds: []
  //             });
  //           }
  //           const entry = clientMap.get(key);
  //           entry.count += 1;
  //           entry.customerIds.push(id);
  //         });

  //         const result = [];

  //         for (const { count, clientCode, customerIds } of clientMap.values()) {
  //           const message =
  //             type === "assigned"
  //               ? `${count} new customer${
  //                   count > 1 ? "s" : ""
  //                 } are coming into your area`
  //               : `${count} customer${
  //                   count > 1 ? "s" : ""
  //                 } are getting removed from your area ("${clientCode}")`;
  //           result.push({ message, customerIds });
  //         }

  //         return result;
  //       };

  //       const assignedMessages = addPolygon?.assignedCount?.users?.length
  //         ? formatClientMessages(addPolygon.assignedCount.users, "assigned")
  //         : [];

  //       const unassignedMessages = addPolygon?.unassignedCount?.users?.length
  //         ? formatClientMessages(addPolygon.unassignedCount.users, "unassigned")
  //         : [];

  //       const allMessages = [...assignedMessages, ...unassignedMessages];
  //       if (allMessages.length > 0) {
  //         await new Promise((resolve, reject) => {
  //           setOpenDialog({
  //             enable: true,
  //             dialog: "exportCustomer",
  //             submit: () => {
  //               handleClose();
  //               resolve(true);
  //             },
  //             closeDialog: handleClose,
  //             props: {
  //               customers: allMessages // array of { message, customerIds }
  //             }
  //           });
  //         });
  //       }
  //       return setOpenDialog({
  //         enable: true,
  //         dialog: "success",
  //         submit: handleClose,
  //         closeDialog: handleClose,
  //         message: "Area created successfully."
  //       });
  //     }

  //     // await refetch();
  //   },
  //   onError: (err: any) => {
  //     console.error(err);
  //     deleteSelectedPolygon();
  //   }
  // });

  // const [editPolygon] = useEditPolygon({
  //   onCompleted: async (data: any) => {
  //     const errors = data?.editPolygon?.polygonErrors;
  //     if (errors?.length) {
  //       notify({
  //         status: "error",
  //         text: intl.formatMessage({
  //           defaultMessage: "Edit Polygon Failed",
  //           description: errors[0].message,
  //           id: "edit_polygon_fail"
  //         })
  //       });
  //       return setOpenDialog({
  //         enable: true,
  //         dialog: "warning",
  //         submit: () => {
  //           resetPolygon();
  //           refetch();
  //           handleClose();
  //         },
  //         closeDialog: handleClose,
  //         message: "Something Went Wrong."
  //       });
  //     }
  //     // if (!dividingLine) {
  //     //   return setOpenDialog({
  //     //     enable: true,
  //     //     dialog: "success",
  //     //     submit: handleClose,
  //     //     closeDialog: handleClose,
  //     //     message: "Area updated successfully."
  //     //   });
  //     // }
  //     if (!dividingLine) {
  //       const { editPolygon } = data;

  //       const formatClientMessages = (users, type) => {
  //         const clientMap = new Map();
  //         users.forEach(({ client, id }) => {
  //           const key = `${client.id}-${client.clientCode}`;
  //           if (!clientMap.has(key)) {
  //             clientMap.set(key, {
  //               count: 0,
  //               clientCode: client.clientCode,
  //               customerIds: []
  //             });
  //           }
  //           const entry = clientMap.get(key);
  //           entry.count += 1;
  //           entry.customerIds.push(id);
  //         });

  //         const result = [];

  //         for (const { count, clientCode, customerIds } of clientMap.values()) {
  //           const message =
  //             type === "assigned"
  //               ? `${count} new customer${
  //                   count > 1 ? "s" : ""
  //                 } are coming into your area`
  //               : `${count} customer${
  //                   count > 1 ? "s" : ""
  //                 } are getting removed from your area ("${clientCode}")`;
  //           result.push({ message, customerIds });
  //         }

  //         return result;
  //       };

  //       const assignedMessages = editPolygon?.assignedCount?.users?.length
  //         ? formatClientMessages(editPolygon.assignedCount.users, "assigned")
  //         : [];

  //       const unassignedMessages = editPolygon?.unassignedCount?.users?.length
  //         ? formatClientMessages(
  //             editPolygon.unassignedCount.users,
  //             "unassigned"
  //           )
  //         : [];

  //       const allMessages = [...assignedMessages, ...unassignedMessages];
  //       if (allMessages.length > 0) {
  //         await new Promise((resolve, reject) => {
  //           setOpenDialog({
  //             enable: true,
  //             dialog: "exportCustomer",
  //             submit: () => {
  //               handleClose();
  //               resolve(true);
  //             },
  //             closeDialog: handleClose,
  //             props: {
  //               customers: allMessages // array of { message, customerIds }
  //             }
  //           });
  //         });
  //       }

  //       return setOpenDialog({
  //         enable: true,
  //         dialog: "success",
  //         submit: handleClose,
  //         closeDialog: handleClose,
  //         message: "Area updated successfully."
  //       });
  //     }
  //     // else {
  //     //   notify({
  //     //     status: "success",
  //     //     text: intl.formatMessage({
  //     //       defaultMessage: "Map draft sent successfully.",
  //     //       description: "Map draft submitted",
  //     //       id: "edit_polygon_success"
  //     //     })
  //     //   });
  //     // }
  //   },
  //   onError: (err: any) => {
  //     console.error(err);
  //     resetPolygon();
  //   }
  // });

  const [addPolygon, { loading: addPolygonLoading }] = useAddPolygon({
    // onCompleted: async (data: any) => {
    //   const errors = data?.addPolygon?.polygonErrors;
    //   if (errors?.length) {
    //     notify({
    //       status: "error",
    //       text: intl.formatMessage({
    //         defaultMessage: "Add Polygon Failed.",
    //         description: errors[0].message,
    //         id: "add_polygon_fail"
    //       })
    //     });
    //     return setOpenDialog({
    //       enable: true,
    //       dialog: "warning",
    //       submit: () => {
    //         deleteSelectedPolygon();
    //         refetch();
    //         handleClose();
    //       },
    //       closeDialog: handleClose,
    //       message: "Something Went Wrong."
    //     });
    //   }

    //   if (selectedArea !== null) {
    //     const updatedOwnPolygon = cloneDeep(ownPolygonsList[selectedArea]);
    //     updatedOwnPolygon.id = data.addPolygon?.polygon?.id;
    //     updatePolygon(updatedOwnPolygon);
    //     setSelectedArea(null);
    //   }

    //   if (!dividingLine) {
    //     const { addPolygon } = data;

    //     const formatClientMessages = (users, type) => {
    //       const clientMap = new Map();

    //       users.forEach(({ client, id }) => {
    //         const key = client
    //           ? `${client.id}-${client.clientCode}`
    //           : `unassigned`;

    //         if (!clientMap.has(key)) {
    //           clientMap.set(key, {
    //             count: 0,
    //             clientCode: client?.clientCode || "Unassigned",
    //             customerIds: []
    //           });
    //         }

    //         const entry = clientMap.get(key);
    //         entry.count += 1;
    //         entry.customerIds.push(id);
    //       });

    //       const result = [];

    //       for (const { count, clientCode, customerIds } of clientMap.values()) {
    //         const message =
    //           type === "assigned"
    //             ? `${count} new customer${
    //                 count > 1 ? "s" : ""
    //               } are coming into your area.`
    //             : `${count} customer${
    //                 count > 1 ? "s" : ""
    //               } are getting removed from your area.`;
    //         result.push({ message, customerIds });
    //       }

    //       return result;
    //     };

    //     const assignedMessages = addPolygon?.assignedCount?.users?.length
    //       ? formatClientMessages(addPolygon.assignedCount.users, "assigned")
    //       : [];

    //     const unassignedMessages = addPolygon?.unassignedCount?.users?.length
    //       ? formatClientMessages(addPolygon.unassignedCount.users, "unassigned")
    //       : [];

    //     const allMessages = [...assignedMessages, ...unassignedMessages];

    //     if (allMessages.length > 0) {
    //       await new Promise((resolve, reject) => {
    //         setOpenDialog({
    //           enable: true,
    //           dialog: "exportCustomer",
    //           submit: () => {
    //             handleClose();
    //             resolve(true);
    //           },
    //           closeDialog: handleClose,
    //           props: {
    //             customers: allMessages
    //           }
    //         });
    //       });
    //     }

    //     return setOpenDialog({
    //       enable: true,
    //       dialog: "success",
    //       submit: handleClose,
    //       closeDialog: handleClose,
    //       message: "Area created successfully."
    //     });
    //   }
    // },
    onError: (err: any) => {
      console.error(err);
      deleteSelectedPolygon();
    }
  });

  const [editPolygon, { loading: editPolygonLoading }] = useEditPolygon({
    // onCompleted: async (data: any) => {
    //   const errors = data?.editPolygon?.polygonErrors;
    //   if (errors?.length) {
    //     notify({
    //       status: "error",
    //       text: intl.formatMessage({
    //         defaultMessage: "Edit Polygon Failed",
    //         description: errors[0].message,
    //         id: "edit_polygon_fail"
    //       })
    //     });
    //     return setOpenDialog({
    //       enable: true,
    //       dialog: "warning",
    //       submit: () => {
    //         resetPolygon();
    //         refetch();
    //         handleClose();
    //       },
    //       closeDialog: handleClose,
    //       message: "Something Went Wrong."
    //     });
    //   }

    //   if (!dividingLine) {
    //     const { editPolygon } = data;

    //     const formatClientMessages = (users, type) => {
    //       const clientMap = new Map();
    //       users.forEach(({ client, id }) => {
    //         const key = client
    //           ? `${client.id}-${client.clientCode}`
    //           : `unassigned`;

    //         if (!clientMap.has(key)) {
    //           clientMap.set(key, {
    //             count: 0,
    //             clientCode: client?.clientCode || "Unassigned",
    //             customerIds: []
    //           });
    //         }

    //         const entry = clientMap.get(key);
    //         entry.count += 1;
    //         entry.customerIds.push(id);
    //       });

    //       const result = [];

    //       for (const { count, clientCode, customerIds } of clientMap.values()) {
    //         const message =
    //           type === "assigned"
    //             ? `${count} new customer${
    //                 count > 1 ? "s" : ""
    //               } are coming into your area.`
    //             : `${count} customer${
    //                 count > 1 ? "s" : ""
    //               } are getting removed from your area.`;
    //         result.push({ message, customerIds });
    //       }

    //       return result;
    //     };

    //     const assignedMessages = editPolygon?.assignedCount?.users?.length
    //       ? formatClientMessages(editPolygon.assignedCount.users, "assigned")
    //       : [];

    //     const unassignedMessages = editPolygon?.unassignedCount?.users?.length
    //       ? formatClientMessages(
    //           editPolygon.unassignedCount.users,
    //           "unassigned"
    //         )
    //       : [];

    //     const allMessages = [...assignedMessages, ...unassignedMessages];

    //     if (allMessages.length > 0) {
    //       await new Promise((resolve, reject) => {
    //         setOpenDialog({
    //           enable: true,
    //           dialog: "exportCustomer",
    //           submit: () => {
    //             handleClose();
    //             resolve(true);
    //           },
    //           closeDialog: handleClose,
    //           props: {
    //             customers: allMessages
    //           }
    //         });
    //       });
    //     }

    //     return setOpenDialog({
    //       enable: true,
    //       dialog: "success",
    //       submit: handleClose,
    //       closeDialog: handleClose,
    //       message: "Area updated successfully."
    //     });
    //   }
    // },
    onError: (err: any) => {
      console.error(err);
      resetPolygon();
    }
  });

  const [
    dividePolygonMutation,
    { loading: dividePolygonLoading }
  ] = useDividePolygon({
    // onCompleted: async (data: any) => {
    //   const errors = data?.addPolygon?.polygonErrors;
    //   if (errors?.length) {
    //     notify({
    //       status: "error",
    //       text: intl.formatMessage({
    //         defaultMessage: "Add Polygon Failed.",
    //         description: errors[0].message,
    //         id: "add_polygon_fail"
    //       })
    //     });
    //     return setOpenDialog({
    //       enable: true,
    //       dialog: "warning",
    //       submit: () => {
    //         deleteSelectedPolygon();
    //         refetch();
    //         handleClose();
    //       },
    //       closeDialog: handleClose,
    //       message: "Something Went Wrong."
    //     });
    //   }

    //   if (selectedArea !== null) {
    //     const updatedOwnPolygon = cloneDeep(ownPolygonsList[selectedArea]);
    //     updatedOwnPolygon.id = data.addPolygon?.polygon?.id;
    //     updatePolygon(updatedOwnPolygon);
    //     setSelectedArea(null);
    //   }

    //   if (!dividingLine) {
    //     const { addPolygon } = data;

    //     const formatClientMessages = (users, type) => {
    //       const clientMap = new Map();

    //       users.forEach(({ client, id }) => {
    //         const key = client
    //           ? `${client.id}-${client.clientCode}`
    //           : `unassigned`;

    //         if (!clientMap.has(key)) {
    //           clientMap.set(key, {
    //             count: 0,
    //             clientCode: client?.clientCode || "Unassigned",
    //             customerIds: []
    //           });
    //         }

    //         const entry = clientMap.get(key);
    //         entry.count += 1;
    //         entry.customerIds.push(id);
    //       });

    //       const result = [];

    //       for (const { count, clientCode, customerIds } of clientMap.values()) {
    //         const message =
    //           type === "assigned"
    //             ? `${count} new customer${
    //                 count > 1 ? "s" : ""
    //               } are coming into your area.`
    //             : `${count} customer${
    //                 count > 1 ? "s" : ""
    //               } are getting removed from your area.`;
    //         result.push({ message, customerIds });
    //       }

    //       return result;
    //     };

    //     const assignedMessages = addPolygon?.assignedCount?.users?.length
    //       ? formatClientMessages(addPolygon.assignedCount.users, "assigned")
    //       : [];

    //     const unassignedMessages = addPolygon?.unassignedCount?.users?.length
    //       ? formatClientMessages(addPolygon.unassignedCount.users, "unassigned")
    //       : [];

    //     const allMessages = [...assignedMessages, ...unassignedMessages];

    //     if (allMessages.length > 0) {
    //       await new Promise((resolve, reject) => {
    //         setOpenDialog({
    //           enable: true,
    //           dialog: "exportCustomer",
    //           submit: () => {
    //             handleClose();
    //             resolve(true);
    //           },
    //           closeDialog: handleClose,
    //           props: {
    //             customers: allMessages
    //           }
    //         });
    //       });
    //     }

    //     return setOpenDialog({
    //       enable: true,
    //       dialog: "success",
    //       submit: handleClose,
    //       closeDialog: handleClose,
    //       message: "Area created successfully."
    //     });
    //   }
    // },
    onError: (err: any) => {
      console.error(err);
      deleteSelectedPolygon();
    }
  });

  const [
    approveDraftTerritory,
    { loading: approveDraftTerritoryLoading }
  ] = useApproveDraftTerritory({
    // onCompleted: async (data: any) => {
    //   const errors = data?.editPolygon?.polygonErrors;
    //   if (errors?.length) {
    //     notify({
    //       status: "error",
    //       text: intl.formatMessage({
    //         defaultMessage: "Edit Polygon Failed",
    //         description: errors[0].message,
    //         id: "edit_polygon_fail"
    //       })
    //     });
    //     return setOpenDialog({
    //       enable: true,
    //       dialog: "warning",
    //       submit: () => {
    //         resetPolygon();
    //         refetch();
    //         handleClose();
    //       },
    //       closeDialog: handleClose,
    //       message: "Something Went Wrong."
    //     });
    //   }

    //   if (!dividingLine) {
    //     const { editPolygon } = data;

    //     const formatClientMessages = (users, type) => {
    //       const clientMap = new Map();
    //       users.forEach(({ client, id }) => {
    //         const key = client
    //           ? `${client.id}-${client.clientCode}`
    //           : `unassigned`;

    //         if (!clientMap.has(key)) {
    //           clientMap.set(key, {
    //             count: 0,
    //             clientCode: client?.clientCode || "Unassigned",
    //             customerIds: []
    //           });
    //         }

    //         const entry = clientMap.get(key);
    //         entry.count += 1;
    //         entry.customerIds.push(id);
    //       });

    //       const result = [];

    //       for (const { count, clientCode, customerIds } of clientMap.values()) {
    //         const message =
    //           type === "assigned"
    //             ? `${count} new customer${
    //                 count > 1 ? "s" : ""
    //               } are coming into your area.`
    //             : `${count} customer${
    //                 count > 1 ? "s" : ""
    //               } are getting removed from your area.`;
    //         result.push({ message, customerIds });
    //       }

    //       return result;
    //     };

    //     const assignedMessages = editPolygon?.assignedCount?.users?.length
    //       ? formatClientMessages(editPolygon.assignedCount.users, "assigned")
    //       : [];

    //     const unassignedMessages = editPolygon?.unassignedCount?.users?.length
    //       ? formatClientMessages(
    //           editPolygon.unassignedCount.users,
    //           "unassigned"
    //         )
    //       : [];

    //     const allMessages = [...assignedMessages, ...unassignedMessages];

    //     if (allMessages.length > 0) {
    //       await new Promise((resolve, reject) => {
    //         setOpenDialog({
    //           enable: true,
    //           dialog: "exportCustomer",
    //           submit: () => {
    //             handleClose();
    //             resolve(true);
    //           },
    //           closeDialog: handleClose,
    //           props: {
    //             customers: allMessages
    //           }
    //         });
    //       });
    //     }

    //     return setOpenDialog({
    //       enable: true,
    //       dialog: "success",
    //       submit: handleClose,
    //       closeDialog: handleClose,
    //       message: "Area updated successfully."
    //     });
    //   }
    // },
    onError: (err: any) => {
      console.error(err);
      resetPolygon();
    }
  });
  // const [deletePolygon] = useDeletePolygon({
  //   onCompleted: async (data: any) => {
  //     const errors = data?.deletePolygon?.polygonErrors;
  //     if (errors?.length) {
  //       notify({
  //         status: "error",
  //         text: intl.formatMessage({
  //           defaultMessage: "Delete Polygon Failed.",
  //           description: errors[0].message,
  //           id: "delete_polygon_fail"
  //         })
  //       });
  //       return setOpenDialog({
  //         enable: true,
  //         dialog: "warning",
  //         submit: () => {
  //           refetch();
  //         },
  //         closeDialog: handleClose,
  //         message: "Something Went Wrong."
  //       });
  //       // await refetch();
  //     }
  //     if (!dividingLine) {
  //       const { deletePolygon } = data;

  //       const formatUnassignedMessages = users => {
  //         const clientMap = new Map();

  //         users.forEach(({ client, id }) => {
  //           const key = `${client.id}-${client.clientCode}`;
  //           if (!clientMap.has(key)) {
  //             clientMap.set(key, {
  //               count: 0,
  //               clientCode: client.clientCode,
  //               customerIds: []
  //             });
  //           }
  //           const entry = clientMap.get(key);
  //           entry.count += 1;
  //           entry.customerIds.push(id);
  //         });

  //         const result = [];

  //         for (const { count, clientCode, customerIds } of clientMap.values()) {
  //           const message = `${count} customer${
  //             count > 1 ? "s" : ""
  //           } are getting removed from your area ("${clientCode}")`;
  //           result.push({ message, customerIds });
  //         }

  //         return result;
  //       };

  //       const unassignedUsers = deletePolygon?.unassignedCount?.users || [];
  //       const unassignedMessages = formatUnassignedMessages(unassignedUsers);
  //       if (unassignedMessages.length > 0) {
  //         await new Promise((resolve, reject) => {
  //           setOpenDialog({
  //             enable: true,
  //             dialog: "exportCustomer",
  //             submit: () => {
  //               handleClose();
  //               resolve(true);
  //             },
  //             closeDialog: handleClose,
  //             props: {
  //               customers: unassignedMessages // array of { message, customerIds }
  //             }
  //           });
  //         });
  //       }
  //       return setOpenDialog({
  //         enable: true,
  //         dialog: "success",
  //         submit: () => {
  //           refetch();
  //           handleClose();
  //         },
  //         closeDialog: handleClose,
  //         message: "Area deleted successfully."
  //       });
  //     }
  //   },
  //   onError: (err: any) => {
  //     console.error(err);
  //   }
  // });

  // old function
  // const handleTerritoryUpdate = async (
  //   storeId,
  //   forceUpdateAll: boolean = false,
  //   customOwnPolygonsList: [] | null = null
  // ) => {
  //   try {
  //     setOpenDialog({
  //       enable: true,
  //       dialog: "saving",
  //       submit: () => {},
  //       closeDialog: () => {},
  //       message: "Saving"
  //     });
  //     // Fetch territory data
  //     const { data } = await createStoreTerritory({ variables: { storeId } });

  //     // if (
  //     //   !data?.createStoreTerritory ||
  //     //   data.createStoreTerritory.territoryErrors.length > 0
  //     // ) {
  //     //   console.error("CreateStoreTerritory fetch failed");
  //     //   return;
  //     // }

  //     const territoryId = data.createStoreTerritory.territory.id;
  //     const polygonsList = customOwnPolygonsList || ownPolygonsList;

  //     const processPolygon = async polygon => {
  //       if (polygon.isSubmitted) {
  //         return;
  //       }

  //       polygon.isSubmitted = true;

  //       if (polygon.isDeleted && polygon.id) {
  //         return deletePolygon({ variables: { polygonId: polygon.id } });
  //       }

  //       const mutation = polygon.id ? editPolygon : addPolygon;
  //       const variables = {
  //         coordinates: polygon.coordinates,
  //         customers: polygon.customers,
  //         description: polygon.description,
  //         name: polygon.name,
  //         ...(polygon.id ? { polygonId: polygon.id } : { territoryId })
  //       };

  //       return mutation({ variables });
  //     };

  //     if (selectedArea !== null && !forceUpdateAll) {
  //       for (const polygon of polygonsList) {
  //         await processPolygon(polygon);
  //       }
  //     } else {
  //       await Promise.all(polygonsList.map(processPolygon));
  //     }
  //     setOpenDialog({
  //       enable: true,
  //       dialog: "success",
  //       submit: async () => {
  //         if (!ownPolygonsList[selectedArea]?.id) {
  //           await refetch();
  //         }
  //         handleClose();
  //       },
  //       closeDialog: handleClose,
  //       message: "Area saved successfully."
  //     });
  //   } catch (error) {
  //     console.error("Error updating territory:", error);

  //     notify({
  //       status: "error",
  //       text: intl.formatMessage({
  //         defaultMessage: error.message || "Error occurred",
  //         description: "Error Updating Territory",
  //         id: "error_updating_territory"
  //       })
  //     });

  //     await refetch();
  //   }
  // };

  const [deletePolygon, { loading: deletePolygonLoading }] = useDeletePolygon({
    // onCompleted: async (data: any) => {
    //   const errors = data?.deletePolygon?.polygonErrors;
    //   if (errors?.length) {
    //     notify({
    //       status: "error",
    //       text: intl.formatMessage({
    //         defaultMessage: "Delete Polygon Failed.",
    //         description: errors[0].message,
    //         id: "delete_polygon_fail"
    //       })
    //     });
    //     return setOpenDialog({
    //       enable: true,
    //       dialog: "warning",
    //       submit: () => {
    //         refetch();
    //       },
    //       closeDialog: handleClose,
    //       message: "Something Went Wrong."
    //     });
    //   }

    //   if (!dividingLine) {
    //     const { deletePolygon } = data;

    //     const formatUnassignedMessages = users => {
    //       const clientMap = new Map();

    //       users.forEach(({ client, id }) => {
    //         const key = client
    //           ? `${client.id}-${client.clientCode}`
    //           : `unassigned`;

    //         if (!clientMap.has(key)) {
    //           clientMap.set(key, {
    //             count: 0,
    //             clientCode: client?.clientCode || "Unassigned",
    //             customerIds: []
    //           });
    //         }

    //         const entry = clientMap.get(key);
    //         entry.count += 1;
    //         entry.customerIds.push(id);
    //       });

    //       const result = [];

    //       for (const { count, clientCode, customerIds } of clientMap.values()) {
    //         const message = `${count} customer${
    //           count > 1 ? "s" : ""
    //         } are getting removed from your area.`;
    //         result.push({ message, customerIds });
    //       }

    //       return result;
    //     };

    //     const unassignedUsers = deletePolygon?.unassignedCount?.users || [];
    //     const unassignedMessages = formatUnassignedMessages(unassignedUsers);

    //     if (unassignedMessages.length > 0) {
    //       await new Promise((resolve, reject) => {
    //         setOpenDialog({
    //           enable: true,
    //           dialog: "exportCustomer",
    //           submit: () => {
    //             handleClose();
    //             resolve(true);
    //           },
    //           closeDialog: handleClose,
    //           props: {
    //             customers: unassignedMessages
    //           }
    //         });
    //       });
    //     }

    //     return setOpenDialog({
    //       enable: true,
    //       dialog: "success",
    //       submit: () => {
    //         refetch();
    //         handleClose();
    //       },
    //       closeDialog: handleClose,
    //       message: "Area deleted successfully."
    //     });
    //   }
    // },
    onError: (err: any) => {
      console.error(err);
      refetch();
    }
  });

  // const handleTerritoryUpdate = async (
  //   storeIdOnly: string,
  //   forceUpdateAll: boolean = false,
  //   customOwnPolygonsList: any[] | null = null
  // ) => {
  //   try {
  //     setOpenDialog({
  //       enable: true,
  //       dialog: "saving",
  //       submit: () => {},
  //       closeDialog: () => {},
  //       message: "Saving"
  //     });
  //     const { data } = await createStoreTerritory({
  //       variables: { storeId: storeIdOnly }
  //     });
  //     const territoryId = data?.createStoreTerritory?.territory?.id;

  //     if (!territoryId) {
  //       throw new Error("Territory creation failed.");
  //     }

  //     let polygonsToProcess: any[] = [];

  //     if (forceUpdateAll || (!customOwnPolygonsList && selectedArea === null)) {
  //       polygonsToProcess = ownPolygonsList;
  //     } else if (customOwnPolygonsList) {
  //       polygonsToProcess = customOwnPolygonsList;
  //     } else {
  //       polygonsToProcess = [ownPolygonsList[selectedArea]];
  //     }

  //     for (const polygon of polygonsToProcess) {
  //       function formatClientMessages(
  //         unassignedUsers = [],
  //         migrationSummary = [],
  //         selectedStoreCode = null,
  //         migrationSummaryToOtherStores = [],
  //         isDeleteMutation = false
  //       ) {
  //         const messages = [];

  //         // Unassigned users
  //         if (unassignedUsers.length > 0) {
  //           const clientMap = new Map();

  //           for (const { id, client } of unassignedUsers) {
  //             const key = client?.clientCode || "Unassigned";

  //             if (!clientMap.has(key)) {
  //               clientMap.set(key, {
  //                 clientCode: key,
  //                 customerIds: []
  //               });
  //             }

  //             clientMap.get(key).customerIds.push(id);
  //           }

  //           for (const { clientCode, customerIds } of clientMap.values()) {
  //             const count = customerIds.length;
  //             messages.push({
  //               message: `${count} customer${
  //                 count > 1 ? "s" : ""
  //               } are getting removed from your ${selectedStoreCode} store.`,
  //               customerIds
  //             });
  //           }
  //         }

  //         // Incoming users (from other stores or new)
  //         for (const { storeCode, users } of migrationSummary) {
  //           if (
  //             !users ||
  //             users.length === 0 ||
  //             storeCode === selectedStoreCode
  //           ) {
  //             continue;
  //           }

  //           const customerIds = users.map(user => user.id);
  //           const count = customerIds.length;

  //           const message =
  //             storeCode === "new_user"
  //               ? `${count} new customer${
  //                   count > 1 ? "s" : ""
  //                 } are coming into your ${selectedStoreCode} store.`
  //               : `${count} customer${count > 1 ? "s" : ""} are ${
  //                   isDeleteMutation
  //                     ? `getting removed from your ${selectedStoreCode} store.`
  //                     : `coming from store ${storeCode} to your ${selectedStoreCode} store.`
  //                 }`;

  //           messages.push({ message, customerIds });
  //         }

  //         // Outgoing users (leaving current store to other stores)
  //         for (const {
  //           storeCode: targetStoreCode,
  //           users
  //         } of migrationSummaryToOtherStores) {
  //           if (
  //             !users ||
  //             users.length === 0 ||
  //             !targetStoreCode ||
  //             targetStoreCode === selectedStoreCode
  //           ) {
  //             continue;
  //           }

  //           const customerIds = users.map(user => user.id);
  //           const count = customerIds.length;

  //           const message = `${count} customer${
  //             count > 1 ? "s" : ""
  //           } are getting transferred from your ${selectedStoreCode} store to store ${targetStoreCode}.`;

  //           messages.push({ message, customerIds });
  //         }

  //         return messages;
  //       }

  //       if (polygon.isDeleted && polygon.id) {
  //         await deletePolygon({
  //           variables: { polygonId: polygon.id, execute: false }
  //         }).then(async res => {
  //           const unassigned =
  //             res.data.deletePolygon?.unassignedCount?.users || [];
  //           const migrationSummary =
  //             res.data.deletePolygon?.migrationSummary || [];
  //           const migrationSummaryToOtherStores =
  //             res.data.deletePolygon?.migrationSummaryToOtherStores || [];
  //           const allMessages = formatClientMessages(
  //             unassigned,
  //             migrationSummary,
  //             storeId?.clientCode,
  //             migrationSummaryToOtherStores,
  //             true
  //           );
  //           if (allMessages.length > 0) {
  //             await new Promise(resolve => {
  //               setOpenDialog({
  //                 enable: true,
  //                 dialog: "exportCustomer",
  //                 submit: async () => {
  //                   const newVariables = {
  //                     polygonId: polygon.id,
  //                     execute: true
  //                   };
  //                   await deletePolygon({ variables: newVariables });
  //                   handleClose();
  //                   resolve(true);
  //                 },
  //                 closeDialog: handleClose,
  //                 props: {
  //                   customers: allMessages
  //                 }
  //               });
  //             });
  //           } else {
  //             const newVariables = { polygonId: polygon.id, execute: true };
  //             await deletePolygon({ variables: newVariables }).then(res => {
  //               handleClose();
  //             });
  //           }
  //         });
  //       } else {
  //         const mutation = polygon.id ? editPolygon : addPolygon;
  //         const variables = {
  //           coordinates: polygon.coordinates,
  //           description: polygon.description,
  //           execute: false,
  //           name: polygon.name,
  //           ...(polygon.id ? { polygonId: polygon.id } : { territoryId })
  //         };
  //         await mutation({ variables }).then(async res => {
  //           const [operationKey] = Object.keys(res.data);
  //           const payload = res.data[operationKey];
  //           const unassigned = payload?.unassignedCount?.users || [];
  //           const migrationSummary = payload?.migrationSummary || [];
  //           const migrationSummaryToOtherStores =
  //             payload?.migrationSummaryToOtherStores || [];
  //           const allMessages = formatClientMessages(
  //             unassigned,
  //             migrationSummary,
  //             storeId?.clientCode,
  //             migrationSummaryToOtherStores,
  //             false
  //           );
  //           if (allMessages.length > 0) {
  //             await new Promise(resolve => {
  //               setOpenDialog({
  //                 enable: true,
  //                 dialog: "exportCustomer",
  //                 submit: async () => {
  //                   const newVariables = { ...variables, execute: true };
  //                   await mutation({ variables: newVariables }).then(res => {
  //                     if (operationKey === "addPolygon") {
  //                       if (selectedArea !== null) {
  //                         const updatedOwnPolygon = cloneDeep(
  //                           ownPolygonsList[selectedArea]
  //                         );
  //                         updatedOwnPolygon.id =
  //                           res.data.addPolygon?.polygon?.id;
  //                         updatePolygon(updatedOwnPolygon);
  //                         setSelectedArea(null);
  //                       }
  //                     }
  //                   });
  //                   handleClose();
  //                   resolve(true);
  //                 },
  //                 closeDialog: () => {
  //                   if (operationKey === "addPolygon") {
  //                     deleteSelectedPolygon();
  //                   } else if (operationKey === "editPolygon") {
  //                     resetPolygon();
  //                   }
  //                   handleClose();
  //                 },
  //                 props: {
  //                   customers: allMessages
  //                 }
  //               });
  //             });
  //           } else {
  //             const newVariables = { ...variables, execute: true };
  //             await mutation({ variables: newVariables }).then(res => {
  //               if (operationKey === "addPolygon") {
  //                 if (selectedArea !== null) {
  //                   const updatedOwnPolygon = cloneDeep(
  //                     ownPolygonsList[selectedArea]
  //                   );
  //                   updatedOwnPolygon.id = res.data.addPolygon?.polygon?.id;
  //                   updatePolygon(updatedOwnPolygon);
  //                   setSelectedArea(null);
  //                 }
  //               }
  //               handleClose();
  //             });
  //           }
  //         });
  //       }
  //     }
  //   } catch (error) {
  //     console.error("Error updating territory:", error);

  //     notify({
  //       status: "error",
  //       text: intl.formatMessage({
  //         defaultMessage: error.message || "Error occurred",
  //         description: "Error Updating Territory",
  //         id: "error_updating_territory"
  //       })
  //     });

  //     await refetch();
  //   }
  // };
  // const handleTerritoryUpdate = async (
  //   storeIdOnly,
  //   forceUpdateAll = false,
  //   customOwnPolygonsList = null
  // ) => {
  //   try {
  //     setOpenDialog({
  //       enable: true,
  //       dialog: "saving",
  //       submit: () => {},
  //       closeDialog: () => {},
  //       message: "Saving"
  //     });

  //     const { data } = await createStoreTerritory({
  //       variables: { storeId: storeIdOnly }
  //     });
  //     const territoryId = data?.createStoreTerritory?.territory?.id;
  //     if (!territoryId) {
  //       throw new Error("Territory creation failed.");
  //     }

  //     const polygonsToProcess =
  //       forceUpdateAll || (!customOwnPolygonsList && selectedArea === null)
  //         ? ownPolygonsList
  //         : customOwnPolygonsList
  //         ? customOwnPolygonsList
  //         : [ownPolygonsList[selectedArea]];

  //     const formatClientMessages = (
  //       unassignedUsers = [],
  //       migrationSummary = [],
  //       selectedStore = null,
  //       migrationSummaryToOtherStores = [],
  //       action = null,
  //       polygon = null,
  //       territoryId = null
  //     ) => {
  //       const messages = [];
  //       if (unassignedUsers.length) {
  //         const count = unassignedUsers.length;
  //         messages.push({
  //           message: `${count} customer${count > 1 ? "s" : ""} ${
  //             count > 1 ? "are" : "is"
  //           } getting removed from your ${selectedStore.clientCode} store.`,
  //           customerIds: unassignedUsers,
  //           selectedStore,
  //           migrationType: "unassignedCount",
  //           action,
  //           polygon,
  //           territoryId
  //         });
  //         // const clientMap = new Map();
  //         // unassignedUsers.forEach(({ id, client }) => {
  //         //   const key = client?.clientCode || "Unassigned";
  //         //   if (!clientMap.has(key)) {
  //         //     clientMap.set(key, { clientCode: key, customerIds: [] });
  //         //   }
  //         //   clientMap.get(key).customerIds.push(id);
  //         // });

  //         // clientMap.forEach(({ clientCode, customerIds }) => {
  //         //   const count = customerIds.length;
  //         //   messages.push({
  //         //     message: `${count} customer${count > 1 ? "s" : ""} ${
  //         //       count > 1 ? "are" : "is"
  //         //     } getting removed from your ${selectedStore.clientCode} store.`,
  //         //     customerIds
  //         //   });
  //         // });
  //       }

  //       migrationSummary.forEach(({ storeCode, users, store }) => {
  //         if (!users?.length || storeCode === selectedStore.clientCode) {
  //           return;
  //         }

  //         const customerIds = users || [];
  //         const count = customerIds.length;

  //         const message =
  //           storeCode === "new_user"
  //             ? `${count} new customer${
  //                 count > 1 ? "s" : ""
  //               } are coming into your ${selectedStore.clientCode} store.`
  //             : `${count} customer${count > 1 ? "s" : ""} are ${
  //                 action === PolygonActionEnum.DELETE_POLYGON
  //                   ? `getting removed from your ${selectedStore.clientCode} store and will get transfer to ${storeCode} store.`
  //                   : `coming from store ${storeCode} to your ${selectedStore.clientCode} store.`
  //               }`;

  //         messages.push({
  //           message,
  //           customerIds,
  //           store,
  //           selectedStore,
  //           migrationType: "migrationSummary",
  //           action,
  //           polygon,
  //           territoryId
  //         });
  //       });

  //       migrationSummaryToOtherStores.forEach(
  //         ({ storeCode: targetCode, users, store }) => {
  //           if (!users?.length || targetCode === selectedStore.clientCode) {
  //             return;
  //           }

  //           const customerIds = users;
  //           const count = customerIds.length;
  //           messages.push({
  //             message: `${count} customer${count > 1 ? "s" : ""} ${
  //               count > 1 ? "are" : "is"
  //             } getting transferred from your ${selectedStoreCode} store to store ${targetCode}.`,
  //             customerIds,
  //             selectedStore,
  //             store,
  //             migrationType: "migrationSummaryToOtherStores",
  //             action,
  //             polygon,
  //             territoryId
  //           });
  //         }
  //       );

  //       setConflictMessages(messages);

  //       return messages;
  //     };

  //     for (const polygon of polygonsToProcess) {
  //       const selectedStore = storeId;

  //       const handleCustomerExportDialog = async ({
  //         polygonId,
  //         mutationFn,
  //         mutationVars,
  //         operationKey
  //       }) => {
  //         const res = await mutationFn({ variables: mutationVars });
  //         if (operationKey === "addPolygon" && selectedArea !== null) {
  //           const updated = cloneDeep(ownPolygonsList[selectedArea]);
  //           updated.id = res.data?.[operationKey]?.polygon?.id;
  //           updatePolygon(updated);
  //           setSelectedArea(null);
  //         }
  //         // handleClose();
  //       };

  //       if (polygon.isDeleted && polygon.id) {
  //         const { data } = await deletePolygon({
  //           variables: { polygonId: polygon.id, execute: false }
  //         });
  //         const payload = data?.deletePolygon || {};
  //         const allMessages = formatClientMessages(
  //           payload.unassignedCount?.users || [],
  //           payload.migrationSummary || [],
  //           selectedStore,
  //           payload.migrationSummaryToOtherStores || [],
  //           PolygonActionEnum.DELETE_POLYGON,
  //           polygon
  //         );

  //         if (allMessages.length > 0 && !dividingLine) {
  //           await new Promise(resolve => {
  //             setOpenDialog({
  //               enable: true,
  //               dialog: "exportCustomer",
  //               submit: async () => {
  //                 await deletePolygon({
  //                   variables: { polygonId: polygon.id, execute: true }
  //                 });
  //                 // refetch();
  //                 // handleClose();
  //                 resolve(true);
  //               },
  //               closeDialog: () => {
  //                 // refetch();
  //                 // resetPolygon();
  //                 resolve(true);
  //                 // handleClose();
  //               },
  //               props: { customers: allMessages }
  //             });
  //           });
  //         } else {
  //           await deletePolygon({
  //             variables: { polygonId: polygon.id, execute: true }
  //           });
  //           // refetch();
  //           // handleClose();
  //         }
  //       } else {
  //         const mutation = polygon.id ? editPolygon : addPolygon;
  //         const variables = {
  //           coordinates: polygon.coordinates,
  //           description: polygon.description,
  //           execute: false,
  //           name: polygon.name,
  //           ...(polygon.id ? { polygonId: polygon.id } : { territoryId })
  //         };

  //         const { data } = await mutation({ variables });
  //         const [operationKey] = Object.keys(data);
  //         const payload = data?.[operationKey] || {};
  //         if (payload.overlap && !dividingLine) {
  //           await new Promise(rslv => {
  //             setOpenDialog({
  //               enable: true,
  //               dialog: "overlap",
  //               submit: async () => {
  //                 const allMessages = formatClientMessages(
  //                   payload.unassignedCount?.users || [],
  //                   payload.migrationSummary || [],
  //                   selectedStore,
  //                   payload.migrationSummaryToOtherStores || [],
  //                   polygon.id
  //                     ? PolygonActionEnum.EDIT_POLYGON
  //                     : PolygonActionEnum.ADD_NEW_POLYGON,
  //                   polygon,
  //                   !polygon.id && territoryId
  //                 );

  //                 if (allMessages.length > 0 && !dividingLine) {
  //                   await new Promise(resolve => {
  //                     setOpenDialog({
  //                       enable: true,
  //                       dialog: "exportCustomer",
  //                       submit: async () => {
  //                         await handleCustomerExportDialog({
  //                           polygonId: polygon.id,
  //                           mutationFn: mutation,
  //                           mutationVars: { ...variables, execute: true },
  //                           operationKey
  //                         });
  //                         resolve(true);
  //                       },
  //                       closeDialog: () => {
  //                         if (operationKey === "addPolygon") {
  //                           deleteSelectedPolygon();
  //                           resolve(true);
  //                         } else if (operationKey === "editPolygon") {
  //                           resetPolygon();
  //                           resolve(true);
  //                         }
  //                         // handleClose();
  //                       },
  //                       props: { customers: allMessages }
  //                     });
  //                   });
  //                   rslv(true);
  //                 } else {
  //                   const res = await mutation({
  //                     variables: { ...variables, execute: true }
  //                   });
  //                   if (
  //                     operationKey === "addPolygon" &&
  //                     selectedArea !== null
  //                   ) {
  //                     const updated = cloneDeep(ownPolygonsList[selectedArea]);
  //                     updated.id = res.data?.addPolygon?.polygon?.id;
  //                     updatePolygon(updated);
  //                     setSelectedArea(null);
  //                   }
  //                   handleClose();
  //                   rslv(true);
  //                 }
  //               },
  //               closeDialog: () => {
  //                 setEdited(true);
  //                 rslv(true);
  //                 // handleClose();
  //               },
  //               // props: {
  //               //   loading: false
  //               // },
  //               message: `Kindly note that there is a conflict with the store(s) ${payload.overlappingStores.join(
  //                 ", "
  //               )}, kindly resolve it or proceed ahead`
  //             });
  //           });
  //         } else {
  //           const allMessages = formatClientMessages(
  //             payload.unassignedCount?.users || [],
  //             payload.migrationSummary || [],
  //             selectedStore,
  //             payload.migrationSummaryToOtherStores || [],
  //             polygon.id
  //               ? PolygonActionEnum.EDIT_POLYGON
  //               : PolygonActionEnum.ADD_NEW_POLYGON,
  //             polygon,
  //             !polygon.id && territoryId
  //           );

  //           if (allMessages.length > 0 && !dividingLine) {
  //             await new Promise(resolve => {
  //               setOpenDialog({
  //                 enable: true,
  //                 dialog: "exportCustomer",
  //                 submit: async () => {
  //                   await handleCustomerExportDialog({
  //                     polygonId: polygon.id,
  //                     mutationFn: mutation,
  //                     mutationVars: { ...variables, execute: true },
  //                     operationKey
  //                   });
  //                   setEdited(false);
  //                   resolve(true);
  //                 },
  //                 closeDialog: () => {
  //                   if (operationKey === "addPolygon") {
  //                     deleteSelectedPolygon();
  //                     resolve(true);
  //                   } else if (operationKey === "editPolygon") {
  //                     resetPolygon();
  //                     resolve(true);
  //                   }
  //                   // handleClose();
  //                 },
  //                 props: { customers: allMessages }
  //               });
  //             });
  //           } else {
  //             const res = await mutation({
  //               variables: { ...variables, execute: true }
  //             });
  //             if (operationKey === "addPolygon" && selectedArea !== null) {
  //               const updated = cloneDeep(ownPolygonsList[selectedArea]);
  //               updated.id = res.data?.addPolygon?.polygon?.id;
  //               updatePolygon(updated);
  //               setSelectedArea(null);
  //             }
  //             setEdited(false);
  //             // handleClose();
  //           }
  //         }
  //       }
  //     }
  //   } catch (error) {
  //     console.error("Error updating territory:", error);
  //     notify({
  //       status: "error",
  //       text: intl.formatMessage({
  //         defaultMessage: error.message || "Error occurred",
  //         description: "Error Updating Territory",
  //         id: "error_updating_territory"
  //       })
  //     });
  //     refetch();
  //   }
  // };
  const handleTerritoryUpdate = async (
    storeIdOnly,
    forceUpdateAll = false,
    customOwnPolygonsList = null
  ) => {
    try {
      setOpenDialog({
        enable: true,
        dialog: "saving",
        submit: () => {},
        closeDialog: () => {},
        message: "Saving..."
      });

      const { data: territoryData } =
        isTSM || draft_client_id
          ? await createDraftStoreTerritory({
              variables: { storeId: storeIdOnly }
            })
          : await createStoreTerritory({ variables: { storeId: storeIdOnly } });

      const territoryId =
        isTSM || draft_client_id
          ? territoryData?.createDraftStoreTerritory?.territory?.id
          : territoryData?.createStoreTerritory?.territory?.id;
      if (!territoryId) {
        throw new Error("Territory creation failed.");
      }

      const polygonsToProcess = customOwnPolygonsList
        ? customOwnPolygonsList
        : forceUpdateAll
        ? isTSM || draft_client_id
          ? draftPolygonsList
          : ownPolygonsList
        : selectedArea !== null
        ? [
            isTSM || draft_client_id
              ? draftPolygonsList[selectedArea]
              : ownPolygonsList[selectedArea]
          ]
        : isTSM || draft_client_id
        ? draftPolygonsList
        : ownPolygonsList;

      const shouldSkipDialogs = isTSM || draft_client_id;

      const formatClientMessages = (
        unassignedUsers = [],
        migrationSummary = [],
        selectedStore = null,
        migrationSummaryToOtherStores = [],
        action = null,
        polygon = null,
        territoryId = null,
        majorAction = null
      ) => {
        if (shouldSkipDialogs) {
          return [];
        }

        const messages = [];

        if (unassignedUsers.length) {
          const count = unassignedUsers.length;
          messages.push({
            message: `${count} customer${count > 1 ? "s" : ""} ${
              count > 1 ? "are" : "is"
            } getting removed from your ${selectedStore.clientCode} store.`,
            customerIds: unassignedUsers,
            selectedStore,
            migrationType: "unassignedCount",
            action,
            polygon,
            territoryId,
            majorAction
          });
        }

        migrationSummary.forEach(({ storeCode, users, store }) => {
          if (!users?.length || storeCode === selectedStore.clientCode) {
            return;
          }

          const count = users.length;
          const message =
            storeCode === "new_user"
              ? `${count} new customer${
                  count > 1 ? "s" : ""
                } are coming into your ${selectedStore.clientCode} store.`
              : `${count} customer${count > 1 ? "s" : ""} are ${
                  action === PolygonActionEnum.DELETE_POLYGON
                    ? `getting removed from your ${selectedStore.clientCode} store and will get transfer to ${storeCode} store.`
                    : `coming from store ${storeCode} to your ${selectedStore.clientCode} store.`
                }`;

          messages.push({
            message,
            customerIds: users,
            store,
            selectedStore,
            migrationType: "migrationSummary",
            action,
            polygon,
            territoryId,
            majorAction
          });
        });

        migrationSummaryToOtherStores.forEach(
          ({ storeCode: targetCode, users, store }) => {
            if (!users?.length || targetCode === selectedStore.clientCode) {
              return;
            }

            const count = users.length;
            messages.push({
              message: `${count} customer${count > 1 ? "s" : ""} ${
                count > 1 ? "are" : "is"
              } getting transferred from your ${
                selectedStore.clientCode
              } store to store ${targetCode}.`,
              customerIds: users,
              selectedStore,
              store,
              migrationType: "migrationSummaryToOtherStores",
              action,
              polygon,
              territoryId,
              majorAction
            });
          }
        );

        setConflictMessages(messages);
        return messages;
      };

      for (const polygon of polygonsToProcess) {
        const selectedStore = storeId;

        const handleCustomerExportDialog = async ({
          polygonId,
          mutationFn,
          mutationVars,
          operationKey
        }) => {
          const res = await mutationFn({ variables: mutationVars });
          if (operationKey === "addPolygon" && selectedArea !== null) {
            const updated = cloneDeep(
              isTSM || draft_client_id
                ? draftPolygonsList[selectedArea]
                : ownPolygonsList[selectedArea]
            );
            updated.id = res.data?.[operationKey]?.polygon?.id;
            updatePolygon(updated);
            setSelectedArea(null);
          }
        };

        if (polygon?.isDeleted && polygon?.id) {
          const { data } = await deletePolygon({
            variables: {
              polygonId: polygon.id,
              execute: Boolean(draft_client_id) || false
            }
          });
          if (isTSM || draft_client_id) {
            const updatedDraftPolygonsList = cloneDeep(draftPolygonsList);
            updatedDraftPolygonsList.splice(selectedArea, 1);
            setDraftPolygonsList(updatedDraftPolygonsList);
            setEdited(false);
          }
          const payload = data?.deletePolygon || {};

          const allMessages = formatClientMessages(
            payload.unassignedCount?.users || [],
            payload.migrationSummary || [],
            selectedStore,
            payload.migrationSummaryToOtherStores || [],
            PolygonActionEnum.DELETE_POLYGON,
            polygon,
            null,
            PolygonActionEnum.DELETE_POLYGON
          );

          if (allMessages.length > 0 && !dividingLine && !draft_client_id) {
            await new Promise(resolve => {
              setOpenDialog({
                enable: true,
                dialog: "exportCustomer",
                submit: async () => {
                  await deletePolygon({
                    variables: { polygonId: polygon.id, execute: true }
                  });
                  resolve(true);
                },
                closeDialog: () => resolve(false),
                props: { customers: allMessages }
              });
            });
          } else {
            if (!draft_client_id) {
              await deletePolygon({
                variables: { polygonId: polygon.id, execute: true }
              });
            }
          }
        } else {
          const mutation = polygon.id ? editPolygon : addPolygon;
          const variables = {
            coordinates: polygon.coordinates,
            description: polygon.description,
            name: polygon.name,
            ...(polygon.id ? { polygonId: polygon.id } : { territoryId }),
            execute: false
          };

          const { data } = await mutation({ variables });

          const [operationKey] = Object.keys(data);
          const payload = data?.[operationKey] || {};
          if (isTSM || draft_client_id) {
            if (operationKey === "addPolygon" && selectedArea !== null) {
              const updated = cloneDeep(
                isTSM || draft_client_id
                  ? draftPolygonsList[selectedArea]
                  : ownPolygonsList[selectedArea]
              );
              updated.id = payload.polygon?.id;
              updatePolygon(updated);
              setSelectedArea(null);
            }
            setEdited(false);
            // return;
          }

          const actionType = polygon.id
            ? PolygonActionEnum.EDIT_POLYGON
            : PolygonActionEnum.ADD_NEW_POLYGON;

          if (payload.overlap) {
            await new Promise(rslv => {
              setOpenDialog({
                enable: true,
                dialog: "overlap",
                submit: async () => {
                  const allMessages = formatClientMessages(
                    payload.unassignedCount?.users || [],
                    payload.migrationSummary || [],
                    selectedStore,
                    payload.migrationSummaryToOtherStores || [],
                    actionType,
                    polygon,
                    !polygon.id && territoryId,
                    actionType === PolygonActionEnum.ADD_NEW_POLYGON &&
                      PolygonActionEnum.ADD_NEW_POLYGON
                  );

                  if (
                    allMessages.length > 0 &&
                    !dividingLine &&
                    !draft_client_id
                  ) {
                    await new Promise(resolve => {
                      setOpenDialog({
                        enable: true,
                        dialog: "exportCustomer",
                        submit: async () => {
                          await handleCustomerExportDialog({
                            polygonId: polygon.id,
                            mutationFn: mutation,
                            mutationVars: { ...variables, execute: true },
                            operationKey
                          });
                          resolve(true);
                        },
                        closeDialog: () => {
                          if (operationKey === "addPolygon") {
                            // deleteSelectedPolygon();
                            // return;
                          } else {
                            resetPolygon();
                          }
                          resolve(true);
                        },
                        props: { customers: allMessages }
                      });
                    });
                    rslv(true);
                  } else {
                    const res = await mutation({
                      variables: { ...variables, execute: true }
                    });
                    if (
                      operationKey === "addPolygon" &&
                      selectedArea !== null
                    ) {
                      const updated = cloneDeep(
                        isTSM
                          ? draftPolygonsList[selectedArea]
                          : ownPolygonsList[selectedArea]
                      );
                      updated.id = res.data?.addPolygon?.polygon?.id;
                      updatePolygon(updated);
                      setSelectedArea(null);
                    }
                    handleClose();
                    rslv(true);
                  }
                  setEdited(false);
                },
                closeDialog: () => {
                  setEdited(true);
                  rslv(true);
                },
                message: `Kindly note that there is a conflict with the store(s) ${payload.overlappingStores.join(
                  ", "
                )}, kindly resolve it or proceed ahead`
              });
            });
          } else {
            const allMessages = formatClientMessages(
              payload.unassignedCount?.users || [],
              payload.migrationSummary || [],
              selectedStore,
              payload.migrationSummaryToOtherStores || [],
              actionType,
              polygon,
              !polygon.id && territoryId,
              actionType === PolygonActionEnum.ADD_NEW_POLYGON &&
                PolygonActionEnum.ADD_NEW_POLYGON
            );

            if (allMessages.length > 0 && !dividingLine && !draft_client_id) {
              await new Promise(resolve => {
                setOpenDialog({
                  enable: true,
                  dialog: "exportCustomer",
                  submit: async () => {
                    await handleCustomerExportDialog({
                      polygonId: polygon.id,
                      mutationFn: mutation,
                      mutationVars: { ...variables, execute: true },
                      operationKey
                    });
                    setEdited(false);
                    resolve(true);
                  },
                  closeDialog: () => {
                    if (operationKey === "addPolygon") {
                      // deleteSelectedPolygon();
                      // handleClose();
                    } else {
                      resetPolygon();
                    }
                    resolve(true);
                  },
                  props: { customers: allMessages }
                });
              });
            } else {
              const res = await mutation({
                variables: { ...variables, execute: true }
              });
              if (operationKey === "addPolygon" && selectedArea !== null) {
                const updated = cloneDeep(
                  draft_client_id
                    ? draftPolygonsList[selectedArea]
                    : ownPolygonsList[selectedArea]
                );
                updated.id = res.data?.addPolygon?.polygon?.id;
                updatePolygon(updated);
                setSelectedArea(null);
              }
              setEdited(false);
            }
          }
        }
      }
    } catch (error) {
      console.error("Error updating territory:", error);
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: error.message || "Error occurred",
          description: "Error Updating Territory",
          id: "error_updating_territory"
        })
      });
      refetch();
    }
  };

  const handleApproveDraftTerritory = async () => {
    try {
      const territoryId = storeId.draftTerritory?.id;
      handleContainerDialogClose();
      if (!territoryId) {
        throw new Error("Missing draft territory ID.");
      }

      setOpenDialog({
        enable: true,
        dialog: "saving",
        submit: () => {},
        closeDialog: () => {},
        message: "Preparing Approval Summary..."
      });

      // Step 1: Preview approval impact (dry-run)
      const { data: previewData } = await approveDraftTerritory({
        variables: { territoryId, execute: false }
      });

      const preview = previewData?.approveDraftTerritory;
      if (!preview) {
        throw new Error("Failed to preview draft territory approval.");
      }

      const formatClientMessages = (
        unassignedUsers = [],
        migrationSummary = [],
        migrationSummaryToOtherStores = [],
        territoryId = null,
        action = null,
        polygon = null
      ) => {
        const messages = [];

        if (unassignedUsers.length) {
          const count = unassignedUsers.length;
          messages.push({
            message: `${count} customer${count > 1 ? "s" : ""} ${
              count > 1 ? "are" : "is"
            } getting removed from your ${storeId.clientCode} store.`,
            customerIds: unassignedUsers,
            selectedStore: storeId,
            migrationType: "unassignedCount",
            action,
            polygon,
            territoryId
          });
        }

        migrationSummary.forEach(({ storeCode, users, store }) => {
          if (!users?.length || storeCode === storeId.clientCode) {
            return;
          }

          const count = users.length;
          const message =
            storeCode === "new_user"
              ? `${count} new customer${
                  count > 1 ? "s" : ""
                } are coming into your ${storeId.clientCode} store.`
              : `${count} customer${
                  count > 1 ? "s" : ""
                } are coming from store ${storeCode} to your ${
                  storeId.clientCode
                } store.`;

          messages.push({
            message,
            customerIds: users,
            store,
            selectedStore: storeId,
            migrationType: "migrationSummary",
            action,
            polygon,
            territoryId
          });
        });

        migrationSummaryToOtherStores?.forEach(
          ({ storeCode: targetCode, users, store }) => {
            if (!users?.length || targetCode === storeId.clientCode) {
              return;
            }

            const count = users.length;
            messages.push({
              message: `${count} customer${count > 1 ? "s" : ""} ${
                count > 1 ? "are" : "is"
              } getting transferred from your ${
                storeId.clientCode
              } store to store ${targetCode}.`,
              customerIds: users,
              selectedStore: storeId,
              store,
              migrationType: "migrationSummaryToOtherStores",
              action,
              polygon,
              territoryId
            });
          }
        );
        setConflictMessages(messages);
        return messages;
      };

      if (preview.overlap) {
        await new Promise(rslv => {
          setOpenDialog({
            enable: true,
            dialog: "overlap",
            submit: async () => {
              const allMessages = formatClientMessages(
                preview.unassignedCount?.users || [],
                preview.migrationSummary || [],
                preview.migrationSummaryToOtherStores || [],
                territoryId
              );

              if (allMessages.length > 0) {
                await new Promise(resolve => {
                  setOpenDialog({
                    enable: true,
                    dialog: "exportCustomer",
                    props: { customers: allMessages },
                    submit: async () => {
                      await approveFinal(territoryId);
                      resolve(true);
                    },
                    closeDialog: () => {
                      handleClose();
                      resolve(true);
                    }
                  });
                });
                rslv(true);
              } else {
                // Proceed directly if no customer movement
                await approveFinal(territoryId);
                rslv(true);
              }
              setEdited(false);
            },
            closeDialog: () => {
              setEdited(true);
              rslv(true);
            },
            message: `Kindly note that there is a conflict with the store(s) ${preview.overlappingStores.join(
              ", "
            )}, kindly resolve it or proceed ahead`
          });
        });
      } else {
        const formattedMessages = formatClientMessages(
          preview.unassignedCount?.users || [],
          preview.migrationSummary || [],
          preview?.migrationSummaryToOtherStores || [],
          territoryId
        );

        // Step 2: Show migration summary dialog (if applicable)
        if (formattedMessages.length > 0) {
          await new Promise(resolve => {
            setOpenDialog({
              enable: true,
              dialog: "exportCustomer",
              props: { customers: formattedMessages },
              submit: async () => {
                await approveFinal(territoryId);
                resolve(true);
              },
              closeDialog: () => {
                handleClose();
                resolve(true);
              }
            });
          });
        } else {
          // Proceed directly if no customer movement
          await approveFinal(territoryId);
        }
      }
    } catch (error) {
      console.error("Approval Error:", error);
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: error.message || "Failed to approve territory",
          description: "Territory approval failure",
          id: "territory_approval_error"
        })
      });
      refetch();
    }

    // Step 3: Final approval execution
    async function approveFinal(territoryId) {
      setOpenDialog({
        enable: true,
        dialog: "saving",
        message: "Approving draft territory...",
        submit: () => {},
        closeDialog: () => {}
      });

      await approveDraftTerritory({
        variables: { territoryId, execute: true }
      });
      window.history.replaceState(null, "", `?client_id=${storeId.id}`);

      handleClose();

      notify({
        status: "success",
        text: intl.formatMessage({
          defaultMessage: "Draft approved successfully",
          description: "Approval success",
          id: "draft_approval_success"
        })
      });

      refetch(); // Optional: re-fetch territories
    }
  };

  const handleDivideUpdate = async (
    storeIdOnly,
    deletePolygonId,
    newPolygons,
    updatedPolygons
  ) => {
    try {
      setOpenDialog({
        enable: true,
        dialog: "saving",
        submit: () => {},
        closeDialog: () => {},
        message: "Saving..."
      });

      const { data: territoryData } =
        isTSM || draft_client_id
          ? await createDraftStoreTerritory({
              variables: { storeId: storeIdOnly }
            })
          : await createStoreTerritory({ variables: { storeId: storeIdOnly } });

      const territoryId =
        isTSM || draft_client_id
          ? territoryData?.createDraftStoreTerritory?.territory?.id
          : territoryData?.createStoreTerritory?.territory?.id;
      if (!territoryId) {
        throw new Error("Territory creation failed.");
      }

      const shouldSkipDialogs = isTSM || draft_client_id;

      const formatClientMessages = (
        unassignedUsers = [],
        migrationSummary = [],
        selectedStore = null,
        migrationSummaryToOtherStores = [],
        action = null,
        polygon = null,
        territoryId = null
      ) => {
        if (shouldSkipDialogs) {
          return [];
        }

        const messages = [];

        if (unassignedUsers.length) {
          const count = unassignedUsers.length;
          messages.push({
            message: `${count} customer${count > 1 ? "s" : ""} ${
              count > 1 ? "are" : "is"
            } getting removed from your ${selectedStore.clientCode} store.`,
            customerIds: unassignedUsers,
            selectedStore,
            migrationType: "unassignedCount",
            action,
            polygon,
            territoryId
          });
        }

        migrationSummary.forEach(({ storeCode, users, store }) => {
          if (!users?.length || storeCode === selectedStore.clientCode) {
            return;
          }

          const count = users.length;
          const message =
            storeCode === "new_user"
              ? `${count} new customer${
                  count > 1 ? "s" : ""
                } are coming into your ${selectedStore.clientCode} store.`
              : `${count} customer${count > 1 ? "s" : ""} are ${
                  action === PolygonActionEnum.DELETE_POLYGON
                    ? `getting removed from your ${selectedStore.clientCode} store and will get transfer to ${storeCode} store.`
                    : `coming from store ${storeCode} to your ${selectedStore.clientCode} store.`
                }`;

          messages.push({
            message,
            customerIds: users,
            store,
            selectedStore,
            migrationType: "migrationSummary",
            action,
            polygon,
            territoryId
          });
        });

        migrationSummaryToOtherStores.forEach(
          ({ storeCode: targetCode, users, store }) => {
            if (!users?.length || targetCode === selectedStore.clientCode) {
              return;
            }

            const count = users.length;
            messages.push({
              message: `${count} customer${count > 1 ? "s" : ""} ${
                count > 1 ? "are" : "is"
              } getting transferred from your ${
                selectedStore.clientCode
              } store to store ${targetCode}.`,
              customerIds: users,
              selectedStore,
              store,
              migrationType: "migrationSummaryToOtherStores",
              action,
              polygon,
              territoryId
            });
          }
        );

        setConflictMessages(messages);
        return messages;
      };

      const mutation = dividePolygonMutation;
      const variables = {
        polygonId: deletePolygonId,
        territoryId,
        newPolygons,
        execute: false
      };

      const { data } = await mutation({ variables });

      const [operationKey] = Object.keys(data);
      const payload = data?.[operationKey] || {};
      // if (isTSM || draft_client_id) {
      //   if (operationKey === "addPolygon" && selectedArea !== null) {
      //     const updated = cloneDeep(
      //       isTSM || draft_client_id
      //         ? draftPolygonsList[selectedArea]
      //         : ownPolygonsList[selectedArea]
      //     );
      //     updated.id = payload.polygon?.id;
      //     updatePolygon(updated);
      //     setSelectedArea(null);
      //   }
      //   setEdited(false);
      //   // return;
      // }

      // const actionType = polygon.id
      //   ? PolygonActionEnum.EDIT_POLYGON
      //   : PolygonActionEnum.ADD_NEW_POLYGON;

      if (payload.overlap) {
        await new Promise(rslv => {
          setOpenDialog({
            enable: true,
            dialog: "overlap",
            message: `Kindly note that there is a conflict with the store(s) ${payload.overlappingStores.join(
              ", "
            )}, kindly resolve it or proceed ahead`,
            submit: async () => {
              const allMessages = formatClientMessages(
                payload.unassignedCount?.users || [],
                payload.migrationSummary || [],
                storeId,
                payload.migrationSummaryToOtherStores || []
              );

              if (allMessages.length > 0) {
                await new Promise(resolve => {
                  setOpenDialog({
                    enable: true,
                    dialog: "exportCustomer",
                    submit: async () => {
                      const variables = {
                        polygonId: deletePolygonId,
                        territoryId,
                        newPolygons,
                        execute: true
                      };

                      await mutation({ variables }).then(res => {
                        if (
                          res.data.divideAndMergePolygons?.territoryErrors
                            ?.length
                        ) {
                          setOpenDialog({
                            enable: true,
                            dialog: "success",
                            submit: async () => {
                              refetch();

                              if (draft_client_id) {
                                await handleDraftCreation(true);
                              }
                              setDividingLine(null);
                              setSelectedArea(null);
                              handleClose();
                            },
                            closeDialog: handleClose,
                            message: "Something went wrong"
                          });
                        } else {
                          if (isTSM || draft_client_id) {
                            setDraftPolygonsList(updatedPolygons);
                          } else {
                            setOwnPolygonsList(updatedPolygons);
                          }
                          setOpenDialog({
                            enable: true,
                            dialog: "success",
                            submit: async () => {
                              refetch();

                              if (draft_client_id) {
                                await handleDraftCreation(true);
                              }
                              setDividingLine(null);
                              setSelectedArea(null);
                              handleClose();
                            },
                            closeDialog: handleClose,
                            message: "Area divided successfully."
                          });
                        }
                      });

                      setEdited(false);
                      resolve(true);
                    },
                    closeDialog: () => {
                      // if (operationKey === "addPolygon") {
                      //   deleteSelectedPolygon();
                      // } else {
                      //   resetPolygon();
                      // }
                      setEdited(true);
                      handleClose();
                      resolve(true);
                    },
                    props: { customers: allMessages }
                  });
                });
                rslv(true);
              } else {
                const res = await mutation({
                  variables: { ...variables, execute: true }
                }).then(async res => {
                  if (
                    res.data.divideAndMergePolygons?.territoryErrors?.length
                  ) {
                    setOpenDialog({
                      enable: true,
                      dialog: "success",
                      submit: async () => {
                        refetch();

                        if (draft_client_id) {
                          await handleDraftCreation(true);
                        }
                        setDividingLine(null);
                        setSelectedArea(null);
                        handleClose();
                      },
                      closeDialog: () => {
                        handleClose();
                      },
                      message: "Something went wrong"
                    });
                  } else {
                    if (isTSM || draft_client_id) {
                      setDraftPolygonsList(updatedPolygons);
                    } else {
                      setOwnPolygonsList(updatedPolygons);
                    }
                    setOpenDialog({
                      enable: true,
                      dialog: "success",
                      submit: async () => {
                        refetch();

                        if (draft_client_id) {
                          await handleDraftCreation(true);
                        }
                        setDividingLine(null);
                        setSelectedArea(null);
                        handleClose();
                      },
                      closeDialog: () => {
                        handleClose();
                      },
                      message: "Area divided successfully."
                    });
                  }
                });
                // if (
                //   operationKey === "addPolygon" &&
                //   selectedArea !== null
                // ) {
                //   const updated = cloneDeep(
                //     isTSM
                //       ? draftPolygonsList[selectedArea]
                //       : ownPolygonsList[selectedArea]
                //   );
                //   updated.id = res.data?.addPolygon?.polygon?.id;
                //   updatePolygon(updated);
                //   setSelectedArea(null);
                // }
                rslv(true);
              }
              setEdited(false);
            },
            closeDialog: () => {
              handleClose();
              setEdited(true);
              rslv(true);
            }
          });
        });
      } else {
        const allMessages = formatClientMessages(
          payload.unassignedCount?.users || [],
          payload.migrationSummary || [],
          storeId,
          payload.migrationSummaryToOtherStores || []
        );

        if (allMessages.length > 0) {
          await new Promise(resolve => {
            setOpenDialog({
              enable: true,
              dialog: "exportCustomer",
              submit: async () => {
                const variables = {
                  polygonId: deletePolygonId,
                  territoryId,
                  newPolygons,
                  execute: true
                };

                await mutation({ variables }).then(res => {
                  if (isTSM || draft_client_id) {
                    setDraftPolygonsList(updatedPolygons);
                  } else {
                    setOwnPolygonsList(updatedPolygons);
                  }
                  setOpenDialog({
                    enable: true,
                    dialog: "success",
                    submit: async () => {
                      refetch();
                      if (draft_client_id) {
                        await handleDraftCreation(true);
                      }
                      setSelectedArea(null);
                      setDividingLine(null);
                      handleClose();
                    },
                    closeDialog: handleClose,
                    message: "Area divided successfully."
                  });
                });
                setEdited(false);
                resolve(true);
              },
              closeDialog: () => {
                handleClose();
                resolve(true);
              },
              props: { customers: allMessages }
            });
          });
        } else {
          const res = await mutation({
            variables: { ...variables, execute: true }
          }).then(res => {
            if (isTSM || draft_client_id) {
              setDraftPolygonsList(updatedPolygons);
            } else {
              setOwnPolygonsList(updatedPolygons);
            }
            setOpenDialog({
              enable: true,
              dialog: "success",
              submit: async () => {
                refetch();

                if (draft_client_id) {
                  await handleDraftCreation(true);
                }
                setDividingLine(null);
                setSelectedArea(null);
                handleClose();
              },
              closeDialog: handleClose,
              message: "Area divided successfully."
            });
          });
          // if (operationKey === "addPolygon" && selectedArea !== null) {
          //   const updated = cloneDeep(
          //     draft_client_id
          //       ? draftPolygonsList[selectedArea]
          //       : ownPolygonsList[selectedArea]
          //   );
          //   updated.id = res.data?.addPolygon?.polygon?.id;
          //   updatePolygon(updated);
          //   setSelectedArea(null);
          // }
          setEdited(false);
        }
      }
    } catch (error) {
      console.error("Error updating territory:", error);
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: error.message || "Error occurred",
          description: "Error Updating Territory",
          id: "error_updating_territory"
        })
      });
      refetch();
    }
  };

  const handleZoomChanged = () => {
    if (mapRef.current) {
      setZoomLevel(mapRef.current.getZoom());
    }
  };
  const classes = usePolygonStyles();

  const handleClose = () => {
    setOpenDialog({
      enable: false,
      dialog: "",
      submit: () => {},
      closeDialog: () => {},
      message: null,
      props: {}
    });
  };

  const handleContainerDialogClose = () => {
    setOpenMapContainerDialog({
      enable: false,
      dialog: "",
      submit: () => {},
      closeDialog: () => {},
      message: null,
      props: {}
    });
  };

  // const onMapClick = e => {
  //   setPolygonInfoWindowPosition(null);
  //   setDivideAreaInfoWindowPosition(null);
  //   const lat = e.latLng.toJSON()?.lat;
  //   const lng = e.latLng.toJSON()?.lng;
  //   if (selectedArea !== null) {
  //     if (!ownPolygonsList[selectedArea]?.id) {
  //       const updatedPolygons = cloneDeep(ownPolygonsList);
  //       updatedPolygons[selectedArea].coordinates.push({ lat, lng });
  //       updatePolygon(updatedPolygons[selectedArea]);
  //     } else {
  //       const newPoint = { lat, lng };
  //       const polygon = cloneDeep({ ...ownPolygonsList[selectedArea] });

  //       if (polygon.coordinates.length < 2) {
  //         polygon.coordinates.push(newPoint);
  //       } else {
  //         let bestIndex = -1;
  //         let minDistance = Infinity;

  //         for (let i = 0; i < polygon.coordinates.length; i++) {
  //           const point1 = polygon.coordinates[i];
  //           const point2 =
  //             polygon.coordinates[(i + 1) % polygon.coordinates.length];

  //           const projectedPoint = getProjectedPointOnSegment(
  //             point1,
  //             point2,
  //             newPoint
  //           );
  //           const distance = getDistance(newPoint, projectedPoint);

  //           if (distance < minDistance) {
  //             minDistance = distance;
  //             bestIndex = i + 1;
  //           }
  //         }

  //         polygon.coordinates.splice(bestIndex, 0, newPoint);
  //       }

  //       updatePolygon(polygon);
  //     }

  //     setEdited(true);
  //   } else {
  //     // setOpenDialog({
  //     //   enable: true,
  //     //   dialog: "warning",
  //     //   submit: handleClose,
  //     //   closeDialog: handleClose,
  //     //   message: "Please select the area to do the changes."
  //     // });
  //     setSnackbarOpen({
  //       enable: true,
  //       notification: "Please select the area to do the changes.",
  //       type: "note"
  //     });
  //   }

  //   function getProjectedPointOnSegment(a, b, p) {
  //     const ax = a.lng;
  //     const ay = a.lat;
  //     const bx = b.lng;
  //     const by = b.lat;
  //     const px = p.lng;
  //     const py = p.lat;

  //     const abSquared = (bx - ax) ** 2 + (by - ay) ** 2;
  //     if (abSquared === 0) {
  //       return a;
  //     }

  //     let t = ((px - ax) * (bx - ax) + (py - ay) * (by - ay)) / abSquared;
  //     t = Math.max(0, Math.min(1, t));

  //     return {
  //       lng: ax + t * (bx - ax),
  //       lat: ay + t * (by - ay)
  //     };
  //   }

  //   function getDistance(p1, p2) {
  //     return Math.sqrt((p1.lng - p2.lng) ** 2 + (p1.lat - p2.lat) ** 2);
  //   }
  // };
  const onMapClick = e => {
    setPolygonInfoWindowPosition(null);
    setDivideAreaInfoWindowPosition(null);

    const lat = e.latLng.toJSON()?.lat;
    const lng = e.latLng.toJSON()?.lng;

    if (selectedArea !== null) {
      const targetPolygonsList =
        isTSM || draft_client_id ? draftPolygonsList : ownPolygonsList;
      const selectedPolygon = targetPolygonsList[selectedArea];

      if (!selectedPolygon?.id) {
        const updatedPolygons = cloneDeep(targetPolygonsList);
        updatedPolygons[selectedArea]?.coordinates.push({ lat, lng });
        updatePolygon(updatedPolygons[selectedArea]);
      } else {
        const newPoint = { lat, lng };
        const polygon = cloneDeep({ ...selectedPolygon });

        if (polygon.coordinates.length < 2) {
          polygon.coordinates.push(newPoint);
        } else {
          let bestIndex = -1;
          let minDistance = Infinity;

          for (let i = 0; i < polygon.coordinates.length; i++) {
            const point1 = polygon.coordinates[i];
            const point2 =
              polygon.coordinates[(i + 1) % polygon.coordinates.length];

            const projectedPoint = getProjectedPointOnSegment(
              point1,
              point2,
              newPoint
            );
            const distance = getDistance(newPoint, projectedPoint);

            if (distance < minDistance) {
              minDistance = distance;
              bestIndex = i + 1;
            }
          }

          polygon.coordinates.splice(bestIndex, 0, newPoint);
        }

        updatePolygon(polygon);
      }

      setEdited(true);
    } else {
      if (
        isTSM &&
        draft_client_id &&
        draftApprovalStatus !== ApprovalStatusEnum.SENT_FOR_APPROVAL
      ) {
        setSnackbarOpen({
          enable: true,
          notification: "Please select the area to do the changes.",
          type: "note"
        });
      } else if (isHeadSales && draft_client_id) {
        setSnackbarOpen({
          enable: true,
          notification: "Please select the area to do the changes.",
          type: "note"
        });
      } else if (isHeadSales) {
        setSnackbarOpen({
          enable: true,
          notification: "Please select the area to do the changes.",
          type: "note"
        });
      } else {
        setSnackbarOpen({
          enable: true,
          notification: "Something went Wrong",
          type: "error"
        });
      }
    }

    function getProjectedPointOnSegment(a, b, p) {
      const ax = a.lng;
      const ay = a.lat;
      const bx = b.lng;
      const by = b.lat;
      const px = p.lng;
      const py = p.lat;

      const abSquared = (bx - ax) ** 2 + (by - ay) ** 2;
      if (abSquared === 0) {
        return a;
      }

      let t = ((px - ax) * (bx - ax) + (py - ay) * (by - ay)) / abSquared;
      t = Math.max(0, Math.min(1, t));

      return {
        lng: ax + t * (bx - ax),
        lat: ay + t * (by - ay)
      };
    }

    function getDistance(p1, p2) {
      return Math.sqrt((p1.lng - p2.lng) ** 2 + (p1.lat - p2.lat) ** 2);
    }
  };

  const savePolygon = async () => {
    if (selectedArea === null) {
      return setOpenDialog({
        enable: true,
        dialog: "warning",
        submit: handleClose,
        closeDialog: handleClose,
        message: "Please select an area to save."
      });
    }

    const currentPolygon = cloneDeep(
      isTSM || draft_client_id
        ? draftPolygonsList[selectedArea]
        : ownPolygonsList[selectedArea]
    );

    if (!currentPolygon || currentPolygon.coordinates.length < 3) {
      return setOpenDialog({
        enable: true,
        dialog: "warning",
        submit: handleClose,
        closeDialog: handleClose,
        message: "An area must have at least 3 vertices."
      });
    }

    const newPolygon = currentPolygon.coordinates.map(({ lng, lat }) => [
      lng,
      lat
    ]);

    // Ensure polygon is closed
    const [firstLng, firstLat] = newPolygon[0];
    const [lastLng, lastLat] = newPolygon[newPolygon.length - 1];

    if (firstLng !== lastLng || firstLat !== lastLat) {
      newPolygon.push(newPolygon[0]);
    }

    const turfPolygon = turf.polygon([newPolygon]);

    const saveTerritory = async () => {
      try {
        await handleTerritoryUpdate(storeId.id);
        handleClose();
        setUndoStack([]);
        setRedoStack([]);
      } catch (error) {
        console.error("Error saving area:", error);
      }
    };

    // Uncomment if overlap confirmation logic is enabled again
    // if (isPolygonOverlapping(turfPolygon)) {
    //   return setOpenDialog({
    //     enable: true,
    //     dialog: "confirmation",
    //     submit: async () => {
    //       if (unassignedCustomerListData) {
    //         await customerOverlapCheck(turfPolygon);
    //       }
    //       await saveTerritory();
    //     },
    //     closeDialog: handleClose,
    //     message:
    //       "This area overlaps with an existing one. Do you still want to add it?"
    //   });
    // }

    // if (unassignedCustomerListData) {
    //   await customerOverlapCheck(turfPolygon);
    // }

    return saveTerritory();
  };

  // const isPolygonOverlapping = newPolygon => {
  //   const ownOverlap = cloneDeep(ownPolygonsList).some(
  //     (existingPolygon, index) => {
  //       if (index !== selectedArea) {
  //         if (existingPolygon.coordinates.length < 3) {
  //           return false;
  //         }
  //         if (
  //           existingPolygon.coordinates[0].lat !==
  //             existingPolygon.coordinates[
  //               existingPolygon.coordinates.length - 1
  //             ].lat ||
  //           existingPolygon.coordinates[0].lng !==
  //             existingPolygon.coordinates[
  //               existingPolygon.coordinates.length - 1
  //             ].lng
  //         ) {
  //           existingPolygon.coordinates.push(existingPolygon.coordinates[0]);
  //         }
  //         const existingTurfPolygon = turf.polygon([
  //           existingPolygon.coordinates.map(point => [point.lng, point.lat])
  //         ]);

  //         return turf.booleanOverlap(newPolygon, existingTurfPolygon);
  //       }
  //     }
  //   );

  //   const restOverlap = cloneDeep(restPolygonsList).some(existingPolygon => {
  //     if (existingPolygon.coordinates.length < 3) {
  //       return false;
  //     }
  //     if (
  //       existingPolygon.coordinates[0].lat !==
  //         existingPolygon.coordinates[existingPolygon.coordinates.length - 1]
  //           .lat ||
  //       existingPolygon.coordinates[0].lng !==
  //         existingPolygon.coordinates[existingPolygon.coordinates.length - 1]
  //           .lng
  //     ) {
  //       existingPolygon.coordinates.push(existingPolygon.coordinates[0]);
  //     }
  //     const existingTurfPolygon = turf.polygon([
  //       existingPolygon.coordinates.map(point => [point.lng, point.lat])
  //     ]);

  //     return turf.booleanOverlap(newPolygon, existingTurfPolygon);
  //   });

  //   return ownOverlap || restOverlap;
  // };

  // const customerOverlapCheck = async newPolygon => {
  //   const customersToTransfer = new Map();

  //   [...ownPolygonsList, ...restPolygonsList].forEach(existingPolygon => {
  //     if (
  //       existingPolygon.id !== ownPolygonsList[selectedArea]?.id ||
  //       existingPolygon !== ownPolygonsList[selectedArea]
  //     ) {
  //       existingPolygon.customers.forEach(customer => {
  //         const customerPoint = turf.point([
  //           customer.coordinates.lng,
  //           customer.coordinates.lat
  //         ]);

  //         if (turf.booleanPointInPolygon(customerPoint, newPolygon)) {
  //           if (!customersToTransfer.has(existingPolygon.id)) {
  //             customersToTransfer.set(existingPolygon.id, {
  //               polygon: existingPolygon,
  //               customers: []
  //             });
  //           }
  //           customersToTransfer
  //             .get(existingPolygon.id)
  //             .customers.push(customer);
  //         }
  //       });
  //     }
  //   });
  //   if (customersToTransfer.size > 0) {
  //     const totalCustomers = [...customersToTransfer.values()].reduce(
  //       (sum, { customers }) => sum + customers.length,
  //       0
  //     );
  //     const polygonNames = [...customersToTransfer.values()]
  //       .map(({ polygon }) => polygon.store.clientCode)
  //       .join(", ");

  //     await new Promise(resolve => {
  //       setOpenDialog({
  //         enable: true,
  //         dialog: "confirmation",
  //         submit: async () => {
  //           const { data } = await createStoreTerritory({
  //             variables: { storeId: storeId.id }
  //           });
  //           const territoryId = data.createStoreTerritory.territory.id;
  //           for (const { polygon, customers } of customersToTransfer.values()) {
  //             await new Promise(resolve => {
  //               setOpenDialog({
  //                 enable: true,
  //                 dialog: "exportCustomer",
  //                 submit: async () => {
  //                   const customerIds = customers.map(c => c.id);
  //                   const variables = {
  //                     customerIds,
  //                     territoryId:
  //                       ownPolygonsList[selectedArea].territory?.id ||
  //                       territoryId
  //                   };
  //                   await assignCustomerToTerritory({ variables });
  //                   ownPolygonsList[selectedArea].customers.push(...customers);
  //                   polygon.customers = polygon.customers.filter(
  //                     existingCustomer =>
  //                       !customers.some(c => c.id === existingCustomer.id)
  //                   );
  //                   resolve(true);
  //                 },
  //                 closeDialog: () => {
  //                   handleClose();
  //                   resolve(true);
  //                 },
  //                 message: `Do you want to transfer ${customers.length} customers from ${polygon.store.clientCode} to the ${storeId.clientCode}?`,
  //                 props: {
  //                   customers: customers.map(c => c.id)
  //                 }
  //               });
  //             });
  //           }
  //           resolve(true);
  //         },
  //         closeDialog: () => {
  //           handleClose();
  //           resolve(true);
  //         },
  //         message: `Customer conflict detected in ${storeId.clientCode}.\nDo you want to transfer ${totalCustomers} customer(s) from ${polygonNames} to ${storeId.clientCode}`
  //       });
  //     });
  //   }

  //   const unassignedCustomersToAdd = [];
  //   unassignedCustomerListData?.customersUnassignedStore?.edges.forEach(
  //     customer => {
  //       const coord = omit(customer.node.coordinates, "__typename");
  //       const normalizedCustomer = omit(customer.node, "__typename");
  //       if (coord.lat && coord.lng) {
  //         if (turf.booleanPointInPolygon([coord.lng, coord.lat], newPolygon)) {
  //           unassignedCustomersToAdd.push(normalizedCustomer);
  //         }
  //       }
  //     }
  //   );
  //   if (unassignedCustomersToAdd.length > 0) {
  //     await new Promise(resolve => {
  //       setOpenDialog({
  //         enable: true,
  //         dialog: "exportCustomer",
  //         submit: async () => {
  //           const { data } = await createStoreTerritory({
  //             variables: { storeId: storeId.id }
  //           });
  //           const territoryId = data.createStoreTerritory.territory.id;

  //           const unassignedCustomerIds = unassignedCustomersToAdd.map(
  //             c => c.id
  //           );
  //           const variables = {
  //             customerIds: unassignedCustomerIds,
  //             territoryId:
  //               ownPolygonsList[selectedArea].territory?.id || territoryId
  //           };
  //           await assignCustomerToTerritory({
  //             variables
  //           });
  //           ownPolygonsList[selectedArea].customers.push(
  //             ...unassignedCustomersToAdd
  //           );
  //           resolve(true);
  //         },
  //         closeDialog: () => {
  //           handleClose();
  //           resolve(true);
  //         },
  //         props: {
  //           customers: unassignedCustomersToAdd.map(c => c.id)
  //         },
  //         message: `${unassignedCustomersToAdd.length} customer(s) are about to come into your territory. Do you want to proceed?`
  //       });
  //     });
  //   }

  //   const customersOutside = ownPolygonsList[selectedArea].customers.filter(
  //     customer =>
  //       !turf.booleanPointInPolygon(
  //         turf.point([customer.coordinates.lng, customer.coordinates.lat]),
  //         newPolygon
  //       )
  //   );

  //   if (customersOutside.length > 0) {
  //     new Promise(resolve => {
  //       setOpenDialog({
  //         enable: true,
  //         dialog: "exportCustomer",
  //         submit: async () => {
  //           const customerOutsideIds = customersOutside.map(c => c.id);
  //           const variables = {
  //             customerIds: customerOutsideIds
  //           };
  //           await unassignCustomerTerritory({ variables });
  //           ownPolygonsList[selectedArea].customers = ownPolygonsList[
  //             selectedArea
  //           ].customers.filter(customer =>
  //             turf.booleanPointInPolygon(
  //               turf.point([
  //                 customer.coordinates.lng,
  //                 customer.coordinates.lat
  //               ]),
  //               newPolygon
  //             )
  //           );
  //           resolve(true);
  //         },
  //         props: { customers: customersOutside.map(c => c.id) },
  //         closeDialog: () => {
  //           resetPolygon();
  //           handleClose();
  //           resolve(true);
  //         },
  //         message: `You are removing ${customersOutside.length} customers from your territory. Do you want to proceed?`
  //       });
  //     });
  //   }
  // };

  // const onMarkerDragEnd = async (
  //   vertexIndex: number,
  //   lat: number,
  //   lng: number
  // ) => {
  //   let isOverlapping = false;

  //   if (selectedArea === null) {
  //     return;
  //   }

  //   const currentPolygon = cloneDeep({ ...ownPolygonsList[selectedArea] });
  //   if (!currentPolygon) {
  //     return;
  //   }
  //   setEdited(true);
  //   currentPolygon.coordinates[vertexIndex] = { lat, lng };

  //   const draggedPolygon = currentPolygon.coordinates.map(({ lat, lng }) => [
  //     lng,
  //     lat
  //   ]);

  //   if (draggedPolygon.length > 2) {
  //     if (
  //       draggedPolygon[0][0] !== draggedPolygon[draggedPolygon.length - 1][0] &&
  //       draggedPolygon[0][1] !== draggedPolygon[draggedPolygon.length - 1][1]
  //     ) {
  //       draggedPolygon.push(draggedPolygon[0]);
  //     }
  //     const draggedTurfPolygon = turf.polygon([draggedPolygon]);
  //     if (isPolygonOverlapping(draggedTurfPolygon)) {
  //       isOverlapping = true;
  //     }

  //     if (isOverlapping) {
  //       setOpenDialog({
  //         enable: true,
  //         dialog: "warning",
  //         submit: handleClose,
  //         closeDialog: handleClose,
  //         message: "Overlapping between areas detected."
  //       });
  //     }
  //   }
  //   updatePolygon(currentPolygon);
  // };

  // const deleteSelectedPolygon = () => {
  //   if (selectedArea !== null) {
  //     if (ownPolygonsList[selectedArea]?.id) {
  //       ownPolygonsList[selectedArea].isDeleted = true;
  //       setOwnPolygonsList(cloneDeep(ownPolygonsList));
  //       setSelectedArea(null);
  //       setEdited(true);
  //       setUndoStack([]);
  //       setRedoStack([]);
  //     } else {
  //       ownPolygonsList.splice(selectedArea, 1);
  //       setOwnPolygonsList(cloneDeep(ownPolygonsList));
  //       setSelectedArea(null);
  //       setUndoStack([]);
  //       setRedoStack([]);
  //     }
  //   }
  // };

  const deleteSelectedPolygon = () => {
    if (selectedArea !== null) {
      const polygonList =
        isTSM || draft_client_id ? draftPolygonsList : ownPolygonsList;
      const setPolygonList =
        isTSM || draft_client_id ? setDraftPolygonsList : setOwnPolygonsList;

      if (polygonList[selectedArea]?.id) {
        polygonList[selectedArea].isDeleted = true;
        setPolygonList(cloneDeep(polygonList));
      } else {
        polygonList.splice(selectedArea, 1);
        setPolygonList(cloneDeep(polygonList));
      }

      setSelectedArea(null);
      setEdited(true);
      setUndoStack([]);
      setRedoStack([]);
    }
  };

  const scrollMapToCenter = () => {
    mapContainerRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  };
  const createNewPolygon = () => {
    if (selectedArea !== null) {
      setSnackbarOpen({
        enable: true,
        notification: "Unselect the area first to create new area.",
        type: "note"
      });
      return;
    }

    const newPolygon = {
      name: "new",
      description: "new polygon",
      coordinates: [],
      customers: [],
      store: storeId
    };

    if (isTSM || draft_client_id) {
      setDraftPolygonsList(prev => [...prev, newPolygon]);
      setSelectedArea(draftPolygonsList?.length || 0);
    } else {
      setOwnPolygonsList(prev => [...prev, newPolygon]);
      setSelectedArea(ownPolygonsList?.length || 0);
    }

    setSnackbarOpen({
      enable: true,
      notification: "Now you can create a new area.",
      type: "note"
    });

    scrollMapToCenter();
  };

  // React.useEffect(() => {
  //   const updateCenter = index => {
  //     const selectedPolygon = cloneDeep(ownPolygonsList[index]);
  //     if (
  //       selectedPolygon.coordinates[0].lat !==
  //         selectedPolygon.coordinates[selectedPolygon.coordinates.length - 1]
  //           .lat ||
  //       selectedPolygon.coordinates[0].lng !==
  //         selectedPolygon.coordinates[selectedPolygon.coordinates.length - 1]
  //           .lng
  //     ) {
  //       selectedPolygon.coordinates.push(selectedPolygon.coordinates[0]);
  //     }
  //     const turfPolygon = turf.polygon([
  //       selectedPolygon.coordinates.map(point => [point.lng, point.lat])
  //     ]);
  //     const centroid = turf.centroid(turfPolygon).geometry.coordinates;
  //     setCenter({
  //       lat: centroid[1] || 20,
  //       lng: centroid[0] || 78
  //     });
  //   };
  //   if (selectedArea !== null) {
  //     if (
  //       selectedArea !== ownPolygonsList?.length - 1 &&
  //       ownPolygonsList[ownPolygonsList?.length - 1].coordinates?.length === 0
  //     ) {
  //       const updatedOwnPolygonList = cloneDeep([...ownPolygonsList]);
  //       updatedOwnPolygonList.pop();
  //       setOwnPolygonsList(updatedOwnPolygonList);
  //     }
  //     setEnableDragPolygon(false);
  //     scrollMapToCenter();
  //     if (ownPolygonsList[selectedArea]?.coordinates.length > 2) {
  //       updateCenter(selectedArea);
  //     }
  //   }
  //   setEdited(false);
  //   setUndoStack([]);
  //   setRedoStack([]);
  // }, [selectedArea]);
  React.useEffect(() => {
    const sourcePolygons =
      isTSM || draft_client_id ? draftPolygonsList : ownPolygonsList;
    const setSourcePolygons =
      isTSM || draft_client_id ? setDraftPolygonsList : setOwnPolygonsList;

    const updateCenter = index => {
      const selectedPolygon = cloneDeep(sourcePolygons[index]);
      if (!selectedPolygon?.coordinates?.length) {
        return;
      }

      const first = selectedPolygon.coordinates[0];
      const last =
        selectedPolygon.coordinates[selectedPolygon.coordinates.length - 1];

      if (first.lat !== last.lat || first.lng !== last.lng) {
        selectedPolygon.coordinates.push(first);
      }

      const turfPolygon = turf.polygon([
        selectedPolygon.coordinates.map(point => [point.lng, point.lat])
      ]);
      const centroid = turf.centroid(turfPolygon).geometry.coordinates;

      setCenter({
        lat: centroid[1] || 20,
        lng: centroid[0] || 78
      });
    };

    if (selectedArea !== null) {
      // ✅ Clean up trailing empty polygon for both lists
      if (
        selectedArea !== sourcePolygons?.length - 1 &&
        sourcePolygons[sourcePolygons?.length - 1]?.coordinates?.length === 0
      ) {
        const updated = cloneDeep(sourcePolygons);
        updated.pop();
        setSourcePolygons(updated);
      }

      setEnableDragPolygon(false);
      scrollMapToCenter();

      if (sourcePolygons[selectedArea]?.coordinates?.length > 2) {
        updateCenter(selectedArea);
      }
    }

    setEdited(false);
    setUndoStack([]);
    setRedoStack([]);
  }, [selectedArea, isTSM, draft_client_id]);

  const updatePolygon = newPolygon => {
    if (selectedArea !== null) {
      setUndoStack(prev => [
        ...prev,
        draft_client_id
          ? draftPolygonsList[selectedArea]
          : ownPolygonsList[selectedArea]
      ]); // Save current polygon state
      setRedoStack([]);

      const updatedPolygons = cloneDeep(
        draft_client_id ? [...draftPolygonsList] : [...ownPolygonsList]
      );
      updatedPolygons[selectedArea] = newPolygon;
      if (draft_client_id) {
        setDraftPolygonsList(updatedPolygons);
      } else {
        setOwnPolygonsList(updatedPolygons);
      }
      setEdited(true);
    }
  };

  const undo = () => {
    if (undoStack.length > 0 && selectedArea !== null) {
      const lastState = undoStack[undoStack.length - 1];
      setRedoStack(prev => [
        draft_client_id
          ? draftPolygonsList[selectedArea]
          : ownPolygonsList[selectedArea],
        ...prev
      ]); // Save current state to redo
      setUndoStack(prev => prev.slice(0, -1)); // Remove last state

      const updatedPolygons = cloneDeep(
        draft_client_id ? [...draftPolygonsList] : [...ownPolygonsList]
      );
      updatedPolygons[selectedArea] = lastState;
      if (draft_client_id) {
        setDraftPolygonsList(updatedPolygons);
      } else {
        setOwnPolygonsList(updatedPolygons);
      }
      setEdited(true);
      if (undoStack.length === 1) {
        setEdited(false);
      }
    }
  };

  const redo = () => {
    if (redoStack.length > 0 && selectedArea !== null) {
      setEdited(true);
      const nextState = redoStack[0];
      setUndoStack(prev => [
        ...prev,
        draft_client_id
          ? draftPolygonsList[selectedArea]
          : ownPolygonsList[selectedArea]
      ]); // Save current state to undo
      setRedoStack(prev => prev.slice(1)); // Remove from redo stack

      const updatedPolygons = cloneDeep(
        draft_client_id ? [...draftPolygonsList] : [...ownPolygonsList]
      );
      updatedPolygons[selectedArea] = nextState;
      if (draft_client_id) {
        setDraftPolygonsList(updatedPolygons);
      } else {
        setOwnPolygonsList(updatedPolygons);
      }
    }
  };
  const deleteAllPolygons = () => {
    const deletedPolygons = ownPolygonsList.map(polygon => {
      polygon.isDeleted = true;
      return polygon;
    });
    setOwnPolygonsList(deletedPolygons);
    setUndoStack([]);
    setRedoStack([]);
    setSelectedArea(null);
  };

  const onLoad = React.useCallback(
    function callback(map) {
      mapRef.current = map;
      // const bounds = new window.google.maps.LatLngBounds(center);
      map.setZoom(zoomLevel);
      // Clear old controls first
      mapRef.current.controls[
        google.maps.ControlPosition.BOTTOM_CENTER
      ].clear();

      // Add new control
      mapRef.current.controls[google.maps.ControlPosition.BOTTOM_CENTER].push(
        controlDivRef.current
      );

      if (snackbarRef.current) {
        mapRef.current.controls[google.maps.ControlPosition.TOP_CENTER].push(
          snackbarRef.current
        );
      }

      // const autocomplete = new google.maps.places.Autocomplete(
      //   inputRef.current!,
      //   {
      //     fields: ["geometry", "name"]
      //   }
      // );

      // autocomplete.addListener("place_changed", () => {
      //   const place = autocomplete.getPlace();
      //   if (!place.geometry || !place.geometry.location) {
      //     return;
      //   }

      //   const location = {
      //     lat: place.geometry.location.lat(),
      //     lng: place.geometry.location.lng()
      //   };
      //   setSearchMarkerPostion(location);
      //   mapRef.current?.panTo(location);
      //   mapRef.current?.setZoom(10);
      // });

      // map.fitBounds(bounds);
    },
    [center]
  );

  React.useEffect(() => {
    if (
      !isLoaded ||
      searchLocationValue === "" ||
      searchLocationValue === null
    ) {
      return;
    }

    const autocompleteService = new google.maps.places.AutocompleteService();
    autocompleteService.getPlacePredictions(
      { input: searchLocationValue },
      predictions => {
        if (predictions) {
          setSearchLocationOptions(predictions);
        }
      }
    );
  }, [searchLocationValue]);

  // const handlePlaceSelect = (
  //   option: google.maps.places.AutocompletePrediction | null
  // ) => {
  //   if (!option) {
  //     return;
  //   }

  //   const placesService = new google.maps.places.PlacesService(
  //     document.createElement("div")
  //   );
  //   placesService.getDetails({ placeId: option.place_id }, (place, status) => {
  //     if (
  //       status === google.maps.places.PlacesServiceStatus.OK &&
  //       place?.geometry?.location
  //     ) {
  //       const location = {
  //         lat: place.geometry.location.lat(),
  //         lng: place.geometry.location.lng()
  //       };
  //       setSearchMarkerPostion(location);
  //       mapInstance?.panTo(location);
  //       mapInstance?.setZoom(14);
  //     }
  //   });
  // };
  const handlePlaceSelect = (
    option: google.maps.places.AutocompletePrediction | null
  ) => {
    if (!option || !mapRef.current) {
      return;
    }

    const placesService = new google.maps.places.PlacesService(
      document.createElement("div")
    );

    placesService.getDetails({ placeId: option.place_id }, (place, status) => {
      if (
        status !== google.maps.places.PlacesServiceStatus.OK ||
        !place ||
        !place.geometry
      ) {
        console.error("Failed to get place details");
        return;
      }

      // If the place has a viewport, use it for smart zoom and bounds
      if (place.geometry.viewport) {
        mapRef.current.fitBounds(place.geometry.viewport);
      } else if (place.geometry.location) {
        // Fallback: center and zoom manually
        const location = {
          lat: place.geometry.location.lat(),
          lng: place.geometry.location.lng()
        };
        mapRef.current.panTo(location);
        mapRef.current.setZoom(14); // you can tweak this fallback zoom level
      }

      // Place the marker at the selected location
      if (place.geometry.location) {
        setSearchMarkerPostion({
          lat: place.geometry.location.lat(),
          lng: place.geometry.location.lng()
        });
      }
    });
  };
  const onUnmount = React.useCallback(function callback(map) {
    mapRef.current = null;
  }, []);

  // React.useEffect(() => {
  //   if (storeId && !loading) {
  //     setPolygonInfoWindowPosition(null);
  //     setInfoWindowPolygon(null);
  //     setRestPolygonsList([]);
  //     setOwnPolygonsList([]);
  //     setSelectedArea(null);
  //     if (Array.isArray(territoryListData.territories?.edges)) {
  //       territoryListData.territories.edges.forEach(territory => {
  //         if (territory.node.store[0]?.clientCode === storeId.clientCode) {
  //           territory.node.polygons.edges.forEach((polygon, index) => {
  //             if (polygon.node.coordinates.length > 2) {
  //               setOwnPolygonsList(prevPolygons => [
  //                 ...prevPolygons,
  //                 {
  //                   id: polygon.node?.id,
  //                   name: polygon.node?.name,
  //                   customers: polygon.node.customers,
  //                   store: polygon.node.store,
  //                   isDeleted: false,
  //                   territory: polygon.node.territory,
  //                   description: polygon.node?.description,
  //                   coordinates: polygon.node.coordinates.map(coord => ({
  //                     lat: coord.lat,
  //                     lng: coord.lng
  //                   }))
  //                 }
  //               ]);
  //             }
  //           });
  //         } else {
  //           territory.node.polygons.edges.forEach(polygon => {
  //             if (polygon.node.coordinates.length > 2) {
  //               setRestPolygonsList(prevPolygons => [
  //                 ...prevPolygons,
  //                 {
  //                   id: polygon.node?.id,
  //                   name: polygon.node?.name,
  //                   description: polygon.node?.description,
  //                   territory: polygon.node.territory,
  //                   store: polygon.node.store,
  //                   customers: polygon.node.customers,
  //                   coordinates: polygon.node.coordinates.map(coord => ({
  //                     lat: coord.lat,
  //                     lng: coord.lng
  //                   }))
  //                 }
  //               ]);
  //             }
  //           });
  //         }
  //       });
  //       setCenter({
  //         lat: draft_client_id
  //           ? draftPolygonsList[0]?.coordinates[0]?.lat || 20
  //           : ownPolygonsList[0]?.coordinates[0]?.lat || 20,
  //         lng: draft_client_id
  //           ? draftPolygonsList[0]?.coordinates[0]?.lng || 78
  //           : ownPolygonsList[0]?.coordinates[0]?.lng || 78
  //       });

  //       // navigate.replace(`?client_name=${storeId.clientName}`);
  //       if (!draft_client_id) {
  //         window.history.replaceState(null, "", `?client_id=${storeId.id}`);
  //       }
  //     }
  //     // if (!firstRender) {
  //     //   refetch();
  //     // }
  //     // if (firstRender) {
  //     //   setFirstRender(false);
  //     // }
  //   }
  // }, [storeId, loading]);
  React.useEffect(() => {
    if (!storeId || loading) return;

    setPolygonInfoWindowPosition(null);
    setInfoWindowPolygon(null);
    setRestPolygonsList([]);
    setOwnPolygonsList([]);
    setSelectedArea(null);

    const ownPolygons: any[] = [];
    const restPolygons: any[] = [];

    const territories = territoryListData.territories?.edges ?? [];

    for (const territoryEdge of territories) {
      const { node: territoryNode } = territoryEdge;
      const isOwnStore =
        territoryNode.store?.[0]?.clientCode === storeId.clientCode;

      for (const polygonEdge of territoryNode.polygons.edges ?? []) {
        const polygon = polygonEdge.node;
        if (!polygon || polygon.coordinates.length <= 2) continue;

        const polygonData = {
          id: polygon.id,
          name: polygon.name,
          description: polygon.description,
          customers: polygon.customers,
          territory: polygon.territory,
          store: polygon.store,
          coordinates: polygon.coordinates.map(coord => ({
            lat: coord.lat,
            lng: coord.lng
          })),
          isDeleted: false
        };

        if (isOwnStore) {
          ownPolygons.push(polygonData);
        } else {
          restPolygons.push(polygonData);
        }
      }
    }

    setOwnPolygonsList(ownPolygons);
    setRestPolygonsList(restPolygons);

    const centerSource = draft_client_id ? draftPolygonsList : ownPolygons;
    const fallbackCenter = { lat: 20, lng: 78 };
    const center = centerSource?.[0]?.coordinates?.[0] ?? fallbackCenter;

    setCenter({ lat: center.lat, lng: center.lng });

    if (!draft_client_id) {
      window.history.replaceState(null, "", `?client_id=${storeId.id}`);
    }
  }, [storeId, loading]);

  const handleSearch = React.useMemo(
    () =>
      debounce((newValue, type) => {
        const isCode = type === "code";
        const isAddress = type === "address";

        if (!newValue) {
          if (isCode) {
            setSearchValue("");
            setStores([]);
          } else if (isAddress) {
            setAddressSearchValue("");
            setStoresByAddress([]);
          }
          return;
        }

        if (isCode) {
          setSearchValue(newValue);
        } else if (isAddress) {
          setAddressSearchValue(newValue);
        }
      }, 1000),
    []
  );

  React.useEffect(() => {
    if (selectedArea === null) {
      if (ownPolygonsList.length > 0) {
        setCenter({
          lat: ownPolygonsList[0]?.coordinates[0]?.lat || 20,
          lng: ownPolygonsList[0]?.coordinates[0]?.lng || 78
        });
      }
    }
  }, [ownPolygonsList]);

  const selectArea = areaIndex => {
    const isSameArea = selectedArea === areaIndex;

    const handleSelection = (newIndex = null) => {
      setDivideAreaInfoWindowPosition(null);
      clearPolylines();
      if (ownPolygonsList[selectedArea]?.id) {
        resetPolygon();
      } else {
        deleteSelectedPolygon();
      }
      setSelectedArea(newIndex);
      handleClose();
    };

    if (edited) {
      setOpenDialog({
        enable: true,
        dialog: "confirmation",
        submit: () => handleSelection(isSameArea ? null : areaIndex),
        closeDialog: handleClose,
        message:
          "You haven't saved the area, the changes will be lost. Do you want to proceed?"
      });
    } else {
      if (
        !isSameArea &&
        ((draft_client_id &&
          isTSM &&
          draftApprovalStatus !== ApprovalStatusEnum.SENT_FOR_APPROVAL) ||
          isHeadSales)
      ) {
        setSnackbarOpen({
          enable: true,
          notification: "Now you can update the area boundaries.",
          type: "note"
        });
      }

      setSelectedArea(isSameArea ? null : areaIndex);
    }
  };

  const onLineComplete = line => {
    clearPolylines();
    polylineRefs.current.push(line);
    line.setOptions({
      editable: true,
      draggable: true
    });
    const lineCoordinates = line
      .getPath()
      .getArray()
      .map(path => [path.lng(), path.lat()]);
    try {
      setDividingLine(turf.lineString(lineCoordinates));
      setDivideAreaInfoWindowPosition({
        lat: lineCoordinates.at(-1)[1],
        lng: lineCoordinates.at(-1)[0]
      });
    } catch {
      return setOpenDialog({
        enable: true,
        dialog: "warning",
        submit: handleClose,
        closeDialog: handleClose,
        message: "Please create a valid line."
      });
    }
    noDraw();
    google.maps.event.addListener(line.getPath(), "set_at", () =>
      updatePolyline(line)
    );
    google.maps.event.addListener(line.getPath(), "insert_at", () =>
      updatePolyline(line)
    );
    const updatePolyline = (line: google.maps.Polyline) => {
      const index = polylineRefs.current.findIndex(p => p === line);
      if (index !== -1) {
        polylineRefs.current[index] = line;
        onLineComplete(line);
      }
    };
  };

  const clearPolygons = () => {
    polygonRefs.current.forEach(polygon => {
      if (polygon) {
        polygon.setMap(null);
      }
    });
    polygonRefs.current = [];
  };

  // const onPolygonComplete = polygon => {
  //   polygonRefs.current.push(polygon);
  //   const path = polygon.getPath();
  //   const coordinates = path.getArray().map(latLng => ({
  //     lat: latLng.lat(),
  //     lng: latLng.lng()
  //   }));
  //   if (coordinates.length > 2) {
  //     const newPolygon = {
  //       name: "Unknown",
  //       description: "Unknown",
  //       ...(ownPolygonsList[selectedArea].id
  //         ? { id: ownPolygonsList[selectedArea].id }
  //         : {}),
  //       isDeleted: false,
  //       customers: [],
  //       coordinates
  //     };
  //     updatePolygon(newPolygon);
  //   } else {
  //     setOpenDialog({
  //       enable: true,
  //       dialog: "warning",
  //       submit: handleClose,
  //       closeDialog: handleClose,
  //       message: "An area must have at least 3 vertices."
  //     });
  //   }
  //   clearPolygons();
  // };
  const onPolygonComplete = (polygon: google.maps.Polygon) => {
    polygonRefs.current.push(polygon);

    const path = polygon.getPath();
    const coordinates = path.getArray().map(latLng => ({
      lat: latLng.lat(),
      lng: latLng.lng()
    }));

    if (coordinates.length > 2) {
      const sourcePolygons = isTSM ? draftPolygonsList : ownPolygonsList;
      const basePolygon = sourcePolygons[selectedArea];

      const newPolygon = {
        name: "Unknown",
        description: "Unknown",
        ...(basePolygon?.id ? { id: basePolygon.id } : {}),
        isDeleted: false,
        customers: [],
        coordinates
      };

      updatePolygon(newPolygon);
    } else {
      setOpenDialog({
        enable: true,
        dialog: "warning",
        submit: handleClose,
        closeDialog: handleClose,
        message: "An area must have at least 3 vertices."
      });
    }

    clearPolygons();
  };

  const clearPolylines = () => {
    polylineRefs.current.forEach(polyline => {
      if (polyline) {
        polyline.setMap(null);
      }
    });
    polylineRefs.current = [];
  };

  // const dividePolygon = () => {
  //   if (selectedArea === null || dividingLine === null) {
  //     return setOpenDialog({
  //       enable: true,
  //       dialog: "warning",
  //       submit: handleClose,
  //       closeDialog: handleClose,
  //       message:
  //         "Please select an area and draw an intersecting line through the area to divide."
  //     });
  //   }

  //   setOpenDialog({
  //     enable: true,
  //     dialog: "confirmation",
  //     submit: () => {
  //       const selectedPolygon = cloneDeep(ownPolygonsList[selectedArea]);

  //       if (!selectedPolygon || !dividingLine) {
  //         setOpenDialog({
  //           enable: true,
  //           dialog: "warning",
  //           submit: handleClose,
  //           closeDialog: handleClose,
  //           message: "Invalid slicing line"
  //         });
  //         clearPolylines();
  //         return;
  //       }

  //       const coords = selectedPolygon.coordinates;
  //       if (
  //         coords[0].lat !== coords[coords.length - 1].lat ||
  //         coords[0].lng !== coords[coords.length - 1].lng
  //       ) {
  //         coords.push({ ...coords[0] });
  //       }

  //       const turfSelectedPolygon = turf.polygon([
  //         coords.map(coord => [coord.lng, coord.lat])
  //       ]);

  //       const handleDividingAreasSaving = async (customPolygonsList: any[]) => {
  //         if (storeId.id) {
  //           await handleTerritoryUpdate(storeId.id, false, customPolygonsList);
  //           setOpenDialog({
  //             enable: true,
  //             dialog: "success",
  //             submit: () => {
  //               refetch();
  //               setDividingLine(null);
  //               handleClose();
  //             },
  //             closeDialog: handleClose,
  //             message: "Area divided successfully."
  //           });
  //         }
  //       };

  //       const handleActualDivision = (turfSelectedPolygon: any) => {
  //         const intersectsCount = dividingLine.geometry.coordinates.reduce(
  //           (count, coord, index) => {
  //             if (index > 0) {
  //               const segment = turf.lineString([
  //                 dividingLine.geometry.coordinates[index - 1],
  //                 coord
  //               ]);
  //               const intersect = turf.lineIntersect(
  //                 segment,
  //                 turfSelectedPolygon
  //               );
  //               count += intersect.features.length;
  //             }
  //             return count;
  //           },
  //           0
  //         );

  //         if (intersectsCount < 2) {
  //           // setOpenDialog({
  //           //   enable: true,
  //           //   dialog: "warning",
  //           //   submit: handleClose,
  //           //   closeDialog: handleClose,
  //           //   message: "The dividing line does not properly intersect the area."
  //           // });
  //           setSnackbarOpen({
  //             enable: true,
  //             notification:
  //               "The dividing line does not properly intersect the area.",
  //             note: "note"
  //           });
  //           clearPolylines();
  //           return;
  //         }

  //         let dividedPolygons = polygonSlice(turfSelectedPolygon, dividingLine);

  //         if (dividedPolygons.length < 2) {
  //           setOpenDialog({
  //             enable: true,
  //             dialog: "warning",
  //             submit: handleClose,
  //             closeDialog: handleClose,
  //             message: "The area could not be divided. Try a different line."
  //           });
  //           clearPolylines();
  //           return;
  //         }

  //         // Apply near-zero gap buffering
  //         const gap = 0.00000035;
  //         const innerBuffer = gap * 0.8;

  //         dividedPolygons = dividedPolygons.map(poly => {
  //           const buffered = turf.buffer(poly, -innerBuffer, {
  //             units: "degrees"
  //           });
  //           return buffered && buffered.geometry?.coordinates?.length
  //             ? buffered
  //             : poly;
  //         });

  //         // Build new polygons
  //         const newPolygons = dividedPolygons.map(feature => {
  //           const flatCoords = turf
  //             .getCoords(feature)[0]
  //             .slice(0, -1)
  //             .map(coord => ({ lat: coord[1], lng: coord[0] }));

  //           // flatCoords.push({ ...flatCoords[0] }); // Close polygon

  //           return {
  //             name: "Unknown",
  //             description: "Unknown",
  //             isDeleted: false,
  //             customers: [],
  //             coordinates: flatCoords
  //           };
  //         });

  //         // Remove the original polygon from the list and add the new ones
  //         const updatedPolygons = [
  //           ...ownPolygonsList.filter((_, index) => index !== selectedArea),
  //           ...newPolygons
  //         ];
  //         if (ownPolygonsList[selectedArea].id) {
  //           const mainDividedPolygon = {
  //             ...ownPolygonsList[selectedArea],
  //             isDeleted: true
  //           };
  //           newPolygons.unshift(mainDividedPolygon);
  //         }
  //         setSelectedArea(null);
  //         setOwnPolygonsList(updatedPolygons);
  //         setEdited(false);
  //         clearPolylines();
  //         // handleClose();
  //         setDivideAreaInfoWindowPosition(null);

  //         // Only pass the divided ones to saving
  //         handleDividingAreasSaving(newPolygons);
  //       };

  //       // Check for overlap before proceeding
  //       // if (isPolygonOverlapping(turfSelectedPolygon)) {
  //       //   return setOpenDialog({
  //       //     enable: true,
  //       //     dialog: "confirmation",
  //       //     submit: () => handleActualDivision(turfSelectedPolygon),
  //       //     closeDialog: handleClose,
  //       //     message:
  //       //       "This area overlaps with an existing one. Do you still want to divide it?"
  //       //   });
  //       // }

  //       handleActualDivision(turfSelectedPolygon);
  //     },
  //     closeDialog: () => {
  //       handleClose();
  //       clearPolylines();
  //     },
  //     message: "Do you want to divide the area?"
  //   });
  // };

  const dividePolygon = () => {
    if (selectedArea === null || dividingLine === null) {
      return setOpenDialog({
        enable: true,
        dialog: "warning",
        submit: handleClose,
        closeDialog: handleClose,
        message:
          "Please select an area and draw an intersecting line through the area to divide."
      });
    }

    setOpenDialog({
      enable: true,
      dialog: "confirmation",
      message: "Do you want to divide the area?",
      submit: () => {
        const sourcePolygons =
          isTSM || draft_client_id ? draftPolygonsList : ownPolygonsList;
        const selectedPolygon = cloneDeep(sourcePolygons[selectedArea]);

        if (!selectedPolygon || !dividingLine) {
          setOpenDialog({
            enable: true,
            dialog: "warning",
            submit: handleClose,
            closeDialog: handleClose,
            message: "Invalid slicing line"
          });
          clearPolylines();
          return;
        }

        const coords = selectedPolygon.coordinates;
        if (
          coords[0].lat !== coords[coords.length - 1].lat ||
          coords[0].lng !== coords[coords.length - 1].lng
        ) {
          coords.push({ ...coords[0] });
        }

        const turfSelectedPolygon = turf.polygon([
          coords.map(coord => [coord.lng, coord.lat])
        ]);

        const handleDividingAreasSaving = async (
          customPolygonsList: any[],
          updatedPolygons: any[]
        ) => {
          if (storeId.id) {
            await handleDivideUpdate(
              storeId.id,
              customPolygonsList?.[0].id,
              customPolygonsList.filter((_, index) => index !== 0),
              updatedPolygons
            ).catch(err => {
              refetch();
              handleClose();
            });
          }
        };

        const handleActualDivision = (turfSelectedPolygon: any) => {
          const intersectsCount = dividingLine.geometry.coordinates.reduce(
            (count, coord, index) => {
              if (index > 0) {
                const segment = turf.lineString([
                  dividingLine.geometry.coordinates[index - 1],
                  coord
                ]);
                const intersect = turf.lineIntersect(
                  segment,
                  turfSelectedPolygon
                );
                count += intersect.features.length;
              }
              return count;
            },
            0
          );

          if (intersectsCount < 2) {
            setSnackbarOpen({
              enable: true,
              notification:
                "The dividing line does not properly intersect the area.",
              note: "note"
            });
            clearPolylines();
            return;
          }

          let dividedPolygons = polygonSlice(turfSelectedPolygon, dividingLine);
          if (dividedPolygons.length < 2) {
            setOpenDialog({
              enable: true,
              dialog: "warning",
              submit: handleClose,
              closeDialog: handleClose,
              message: "The area could not be divided. Try a different line."
            });
            clearPolylines();
            return;
          }

          const gap = 0.00000035;
          const innerBuffer = gap * 0.8;

          dividedPolygons = dividedPolygons.map(poly => {
            const buffered = turf.buffer(poly, -innerBuffer, {
              units: "degrees"
            });
            return buffered && buffered.geometry?.coordinates?.length
              ? buffered
              : poly;
          });

          const newPolygons = dividedPolygons.map(feature => {
            const flatCoords = turf
              .getCoords(feature)[0]
              .slice(0, -1)
              .map(coord => ({ lat: coord[1], lng: coord[0] }));

            return {
              name: "Unknown",
              description: "Unknown",
              coordinates: flatCoords
            };
          });

          const updatedPolygons = [
            ...sourcePolygons.filter((_, index) => index !== selectedArea),
            ...newPolygons
          ];

          if (sourcePolygons[selectedArea].id) {
            const mainDividedPolygon = {
              ...sourcePolygons[selectedArea],
              isDeleted: true
            };
            newPolygons.unshift(mainDividedPolygon);
          }

          // setSelectedArea(null);
          // setEdited(true);
          clearPolylines();
          setDivideAreaInfoWindowPosition(null);

          handleDividingAreasSaving(newPolygons, updatedPolygons);
        };

        handleActualDivision(turfSelectedPolygon);
      },
      closeDialog: () => {
        handleClose();
        clearPolylines();
      }
    });
  };

  const resetPolygon = () => {
    if (
      selectedArea === null ||
      !Array.isArray(territoryListData.territories.edges)
    ) {
      return setOpenDialog({
        enable: true,
        dialog: "warning",
        submit: handleClose,
        closeDialog: handleClose,
        message: "Something went wrong."
      });
    } else if (
      (isTSM || draft_client_id) &&
      (selectedArea === null || !createDraftStoreTerritoryData)
    ) {
      return setOpenDialog({
        enable: true,
        dialog: "warning",
        submit: handleClose,
        closeDialog: handleClose,
        message: "Something went wrong."
      });
    }

    if (undoStack.length > 0) {
      if (isTSM || draft_client_id) {
        const foundPolygon = createDraftStoreTerritoryData.createDraftStoreTerritory.territory.polygons.edges.find(
          polygon => polygon.node.id === draftPolygonsList[selectedArea]?.id
        ).node;
        const { __typename, ...defaultPolygon } = foundPolygon
          ? cloneDeep(foundPolygon)
          : { ...cloneDeep(draftPolygonsList[selectedArea]), coordinates: [] };
        defaultPolygon.coordinates = defaultPolygon.coordinates.map(coord =>
          omit(coord, "__typename")
        );
        updatePolygon(defaultPolygon);
        setEdited(false);
        setUndoStack([]);
        setRedoStack([]);
        return setOpenDialog({
          enable: true,
          dialog: "warning",
          submit: handleClose,
          closeDialog: handleClose,
          message: "Changes discarded"
        });
      } else {
        const foundPolygon = territoryListData.territories.edges
          .find(territory =>
            territory.node.polygons.edges.some(
              polygon => polygon.node.id === ownPolygonsList[selectedArea]?.id
            )
          )
          ?.node.polygons.edges.find(
            polygon => polygon.node.id === ownPolygonsList[selectedArea]?.id
          )?.node;

        const { __typename, ...defaultPolygon } = foundPolygon
          ? cloneDeep(foundPolygon)
          : { ...cloneDeep(ownPolygonsList[selectedArea]), coordinates: [] };
        defaultPolygon.coordinates = defaultPolygon.coordinates.map(coord =>
          omit(coord, "__typename")
        );
        updatePolygon(defaultPolygon);
        setEdited(false);
        setUndoStack([]);
        setRedoStack([]);
        return setOpenDialog({
          enable: true,
          dialog: "warning",
          submit: handleClose,
          closeDialog: handleClose,
          message: "Changes discarded"
        });
      }
    } else {
      setUndoStack([]);
      setRedoStack([]);
      return setOpenDialog({
        enable: true,
        dialog: "warning",
        submit: handleClose,
        closeDialog: handleClose,
        message: "No changes to discard"
      });
    }
  };

  const getPathCoordinates = path => {
    const coordinates = [];
    for (let i = 0; i < path.getLength(); i++) {
      const latLng = path.getAt(i);
      coordinates.push({ lat: latLng.lat(), lng: latLng.lng() });
    }
    return coordinates;
  };

  const handlePolygonLoad = (polygon, index) => {
    polygonRefs.current[index] = polygon;
  };

  const handlePolygonMouseUp = (index, event) => {
    const polygon = polygonRefs.current[index];
    if (polygon && selectedArea === index) {
      const path = polygon.getPath();
      const updatedCoordinates = getPathCoordinates(path);
      const updatedPolygonsList = cloneDeep(
        draft_client_id ? [...draftPolygonsList] : [...ownPolygonsList]
      );
      updatedPolygonsList[selectedArea].coordinates = updatedCoordinates;
      updatePolygon(updatedPolygonsList[selectedArea]);
    }
  };

  // best function
  // const adjoinPolygon = () => {
  //   if (selectedArea === null || !Array.isArray(ownPolygonsList)) {
  //     return;
  //   }

  //   const getDynamicThreshold = zoom => {
  //     const a = 1.023852;
  //     const b = 0.45;
  //     const c = 0.0001;
  //     return Math.max(a * Math.exp(-b * (zoom - 10)) + c, 0.0001);
  //   };

  //   const removeDuplicateCoordinates = (
  //     coordinates,
  //     proximityThreshold = 0.000001
  //   ) => {
  //     if (!coordinates || coordinates.length === 0) {
  //       return [];
  //     }

  //     const cleaned = [];
  //     let last = null;

  //     for (const coord of coordinates) {
  //       if (!last) {
  //         cleaned.push(coord);
  //         last = coord;
  //         continue;
  //       }

  //       const distance = Math.sqrt(
  //         Math.pow(coord.lat - last.lat, 2) + Math.pow(coord.lng - last.lng, 2)
  //       );

  //       if (distance > proximityThreshold) {
  //         cleaned.push(coord);
  //         last = coord;
  //       }
  //     }

  //     if (
  //       cleaned.length > 2 &&
  //       (cleaned[0].lat !== cleaned[cleaned.length - 1].lat ||
  //         cleaned[0].lng !== cleaned[cleaned.length - 1].lng)
  //     ) {
  //       cleaned.push({ ...cleaned[0] });
  //     }

  //     return cleaned;
  //   };

  //   const closePolygon = coords => {
  //     const first = coords[0];
  //     const last = coords[coords.length - 1];
  //     if (first.lat !== last.lat || first.lng !== last.lng) {
  //       coords.push({ ...first });
  //     }
  //     return coords;
  //   };

  //   if (zoomLevel > 20) {
  //     return setOpenDialog({
  //       enable: true,
  //       dialog: "warning",
  //       submit: handleClose,
  //       closeDialog: handleClose,
  //       message: "You cannot adjoin at this zoom level."
  //     });
  //   }

  //   const updatedPolygonList = cloneDeep([...ownPolygonsList]);
  //   const selectedPolygon = updatedPolygonList[selectedArea];
  //   const originalPolygon = cloneDeep(selectedPolygon);

  //   if (!selectedPolygon || selectedPolygon.coordinates.length < 3) {
  //     return setOpenDialog({
  //       enable: true,
  //       dialog: "warning",
  //       submit: handleClose,
  //       closeDialog: handleClose,
  //       message: "Invalid or insufficient area."
  //     });
  //   }

  //   selectedPolygon.coordinates = closePolygon(selectedPolygon.coordinates);
  //   let turfSelected = turf.polygon([
  //     selectedPolygon.coordinates.map(p => [p.lng, p.lat])
  //   ]);

  //   const allPolygons = [...ownPolygonsList, ...restPolygonsList];
  //   const threshold = getDynamicThreshold(zoomLevel);
  //   const targetDistance = 0.0000001;

  //   const pointAdjustments = {};
  //   let foundNearby = false;
  //   let overlapResolved = false;

  //   // SNAP NEARBY POINTS TO EDGES
  //   allPolygons.forEach((polygon, index) => {
  //     if (
  //       index === selectedArea ||
  //       !polygon.coordinates ||
  //       polygon.coordinates.length < 3
  //     ) {
  //       return;
  //     }

  //     const coords = closePolygon([...polygon.coordinates]);
  //     const line = turf.lineString(coords.map(p => [p.lng, p.lat]));

  //     selectedPolygon.coordinates.forEach((coord, i) => {
  //       const point = turf.point([coord.lng, coord.lat]);
  //       const nearest = turf.nearestPointOnLine(line, point);
  //       const dist = turf.distance(point, nearest);

  //       if (dist <= threshold) {
  //         foundNearby = true;
  //         if (!pointAdjustments[i] || dist < pointAdjustments[i].distance) {
  //           const vector = [
  //             nearest.geometry.coordinates[0] - coord.lng,
  //             nearest.geometry.coordinates[1] - coord.lat
  //           ];
  //           const len = Math.sqrt(vector[0] ** 2 + vector[1] ** 2);
  //           if (len > targetDistance * 0.5) {
  //             const scale = (len - targetDistance) / len;
  //             pointAdjustments[i] = {
  //               point: {
  //                 lng: parseFloat((coord.lng + vector[0] * scale).toFixed(7)),
  //                 lat: parseFloat((coord.lat + vector[1] * scale).toFixed(7))
  //               },
  //               distance: dist
  //             };
  //           }
  //         }
  //       }
  //     });
  //   });

  //   Object.keys(pointAdjustments).forEach(index => {
  //     selectedPolygon.coordinates[index] = pointAdjustments[index].point;
  //   });

  //   selectedPolygon.coordinates = closePolygon(selectedPolygon.coordinates);
  //   turfSelected = turf.polygon([
  //     selectedPolygon.coordinates.map(p => [p.lng, p.lat])
  //   ]);

  //   // 💡 Slight separation to prevent re-overlap
  //   const gap = 0.00000121001;
  //   const halfGap = gap / 2;

  //   // REMOVE OVERLAPS WITH SMALL GAP
  //   const otherPolys = allPolygons
  //     .filter((p, i) => i !== selectedArea && p.coordinates.length >= 3)
  //     .map(p =>
  //       turf.polygon([
  //         closePolygon(p.coordinates).map(coord => [coord.lng, coord.lat])
  //       ])
  //     );

  //   let union = null;
  //   if (otherPolys.length > 0) {
  //     union = otherPolys.reduce((acc, poly) => {
  //       try {
  //         return turf.union(acc, poly);
  //       } catch {
  //         return acc;
  //       }
  //     });
  //   }

  //   if (union) {
  //     const bufferedUnion = turf.buffer(union, halfGap * 1.2, {
  //       units: "degrees"
  //     });
  //     const bufferedSelected = turf.buffer(turfSelected, -halfGap * 0.8, {
  //       units: "degrees"
  //     });

  //     const cleaned = turf.difference(bufferedSelected, bufferedUnion);

  //     if (cleaned && cleaned.geometry?.coordinates?.length > 0) {
  //       const rings =
  //         cleaned.geometry.type === "Polygon"
  //           ? cleaned.geometry.coordinates
  //           : cleaned.geometry.coordinates.flat();

  //       const valid = rings.filter(r => r.length >= 4);

  //       if (valid.length > 0) {
  //         const largest = valid.reduce((a, b) =>
  //           turf.area(turf.polygon([a])) > turf.area(turf.polygon([b])) ? a : b
  //         );

  //         selectedPolygon.coordinates = largest.map(([lng, lat]) => ({
  //           lng,
  //           lat
  //         }));

  //         selectedPolygon.coordinates = closePolygon(
  //           selectedPolygon.coordinates
  //         );
  //         turfSelected = turf.polygon([
  //           selectedPolygon.coordinates.map(p => [p.lng, p.lat])
  //         ]);
  //         overlapResolved = true;
  //       }
  //     }
  //   }

  //   // FINAL CLEANUP
  //   selectedPolygon.coordinates = removeDuplicateCoordinates(
  //     selectedPolygon.coordinates
  //   );
  //   selectedPolygon.coordinates = closePolygon(selectedPolygon.coordinates);

  //   if (!foundNearby && !overlapResolved) {
  //     updatedPolygonList[selectedArea] = originalPolygon;
  //     return setOpenDialog({
  //       enable: true,
  //       dialog: "warning",
  //       submit: handleClose,
  //       closeDialog: handleClose,
  //       message: "No adjoining points found and no overlaps detected."
  //     });
  //   }

  //   updatedPolygonList[selectedArea] = selectedPolygon;
  //   updatePolygon(updatedPolygonList[selectedArea]);
  //   setEdited(true);
  //   handleClose();
  // };

  //works best
  // const adjoinPolygon = () => {
  //   if (selectedArea === null) {
  //     return;
  //   }

  //   const sourcePolygonsList =
  //     isTSM || draft_client_id ? draftPolygonsList : ownPolygonsList;
  //   if (!Array.isArray(sourcePolygonsList)) {
  //     return;
  //   }

  //   const getDynamicThreshold = zoom => {
  //     const a = 1.023852;
  //     const b = 0.45;
  //     const c = 0.0001;
  //     return Math.max(a * Math.exp(-b * (zoom - 10)) + c, 0.0001);
  //   };

  //   const removeDuplicateCoordinates = (coordinates, threshold = 0.000001) => {
  //     if (!coordinates?.length) {
  //       return [];
  //     }

  //     const cleaned = [];
  //     let last = null;

  //     for (const coord of coordinates) {
  //       if (!last) {
  //         cleaned.push(coord);
  //         last = coord;
  //         continue;
  //       }

  //       const distance = Math.sqrt(
  //         Math.pow(coord.lat - last.lat, 2) + Math.pow(coord.lng - last.lng, 2)
  //       );

  //       if (distance > threshold) {
  //         cleaned.push(coord);
  //         last = coord;
  //       }
  //     }

  //     if (
  //       cleaned.length > 2 &&
  //       (cleaned[0].lat !== cleaned[cleaned.length - 1].lat ||
  //         cleaned[0].lng !== cleaned[cleaned.length - 1].lng)
  //     ) {
  //       cleaned.push({ ...cleaned[0] });
  //     }

  //     return cleaned;
  //   };

  //   const closePolygon = coords => {
  //     const first = coords[0];
  //     const last = coords[coords.length - 1];
  //     if (first.lat !== last.lat || first.lng !== last.lng) {
  //       coords.push({ ...first });
  //     }
  //     return coords;
  //   };

  //   if (zoomLevel > 20) {
  //     return setOpenDialog({
  //       enable: true,
  //       dialog: "warning",
  //       submit: handleClose,
  //       closeDialog: handleClose,
  //       message: "You cannot adjoin at this zoom level."
  //     });
  //   }

  //   const updatedPolygonList = cloneDeep(sourcePolygonsList);
  //   const selectedPolygon = updatedPolygonList[selectedArea];
  //   const originalPolygon = cloneDeep(selectedPolygon);

  //   if (!selectedPolygon || selectedPolygon.coordinates.length < 3) {
  //     return setOpenDialog({
  //       enable: true,
  //       dialog: "warning",
  //       submit: handleClose,
  //       closeDialog: handleClose,
  //       message: "Invalid or insufficient area."
  //     });
  //   }

  //   selectedPolygon.coordinates = closePolygon(selectedPolygon.coordinates);
  //   let turfSelected = turf.polygon([
  //     selectedPolygon.coordinates.map(p => [p.lng, p.lat])
  //   ]);

  //   // ✅ Build allPolygons based on isTSM condition
  //   const allPolygons =
  //     isTSM || draft_client_id
  //       ? [...draftPolygonsList, ...restPolygonsList]
  //       : [...ownPolygonsList, ...restPolygonsList];

  //   const threshold = getDynamicThreshold(zoomLevel);
  //   const targetDistance = 0.0000001;
  //   const pointAdjustments = {};
  //   let foundNearby = false;
  //   let overlapResolved = false;

  //   // Snap nearby points to edges
  //   allPolygons.forEach((polygon, index) => {
  //     if (
  //       index === selectedArea ||
  //       !polygon.coordinates ||
  //       polygon.coordinates.length < 3
  //     ) {
  //       return;
  //     }

  //     const coords = closePolygon([...polygon.coordinates]);
  //     const line = turf.lineString(coords.map(p => [p.lng, p.lat]));

  //     selectedPolygon.coordinates.forEach((coord, i) => {
  //       const point = turf.point([coord.lng, coord.lat]);
  //       const nearest = turf.nearestPointOnLine(line, point);
  //       const dist = turf.distance(point, nearest);

  //       if (dist <= threshold) {
  //         foundNearby = true;
  //         if (!pointAdjustments[i] || dist < pointAdjustments[i].distance) {
  //           const vector = [
  //             nearest.geometry.coordinates[0] - coord.lng,
  //             nearest.geometry.coordinates[1] - coord.lat
  //           ];
  //           const len = Math.sqrt(vector[0] ** 2 + vector[1] ** 2);
  //           if (len > targetDistance * 0.5) {
  //             const scale = (len - targetDistance) / len;
  //             pointAdjustments[i] = {
  //               point: {
  //                 lng: parseFloat((coord.lng + vector[0] * scale).toFixed(7)),
  //                 lat: parseFloat((coord.lat + vector[1] * scale).toFixed(7))
  //               },
  //               distance: dist
  //             };
  //           }
  //         }
  //       }
  //     });
  //   });

  //   // Apply point adjustments
  //   Object.keys(pointAdjustments).forEach(index => {
  //     selectedPolygon.coordinates[index] = pointAdjustments[index].point;
  //   });

  //   selectedPolygon.coordinates = closePolygon(selectedPolygon.coordinates);
  //   turfSelected = turf.polygon([
  //     selectedPolygon.coordinates.map(p => [p.lng, p.lat])
  //   ]);

  //   // Overlap resolution
  //   const gap = 0.00000121001;
  //   const halfGap = gap / 2;

  //   const otherPolys = allPolygons
  //     .filter((p, i) => i !== selectedArea && p.coordinates.length >= 3)
  //     .map(p =>
  //       turf.polygon([
  //         closePolygon(p.coordinates).map(coord => [coord.lng, coord.lat])
  //       ])
  //     );

  //   let union = null;
  //   if (otherPolys.length > 0) {
  //     union = otherPolys.reduce((acc, poly) => {
  //       try {
  //         return turf.union(acc, poly);
  //       } catch {
  //         return acc;
  //       }
  //     });
  //   }

  //   if (union) {
  //     const bufferedUnion = turf.buffer(union, halfGap * 1.2, {
  //       units: "degrees"
  //     });
  //     const bufferedSelected = turf.buffer(turfSelected, -halfGap * 0.8, {
  //       units: "degrees"
  //     });

  //     const cleaned = turf.difference(bufferedSelected, bufferedUnion);

  //     if (cleaned?.geometry?.coordinates?.length > 0) {
  //       const rings =
  //         cleaned.geometry.type === "Polygon"
  //           ? cleaned.geometry.coordinates
  //           : cleaned.geometry.coordinates.flat();

  //       const valid = rings.filter(r => r.length >= 4);

  //       if (valid.length > 0) {
  //         const largest = valid.reduce((a, b) =>
  //           turf.area(turf.polygon([a])) > turf.area(turf.polygon([b])) ? a : b
  //         );

  //         selectedPolygon.coordinates = largest.map(([lng, lat]) => ({
  //           lng,
  //           lat
  //         }));

  //         selectedPolygon.coordinates = closePolygon(
  //           selectedPolygon.coordinates
  //         );
  //         turfSelected = turf.polygon([
  //           selectedPolygon.coordinates.map(p => [p.lng, p.lat])
  //         ]);
  //         overlapResolved = true;
  //       }
  //     }
  //   }

  //   selectedPolygon.coordinates = removeDuplicateCoordinates(
  //     selectedPolygon.coordinates
  //   );
  //   selectedPolygon.coordinates = closePolygon(selectedPolygon.coordinates);

  //   if (!foundNearby && !overlapResolved) {
  //     updatedPolygonList[selectedArea] = originalPolygon;
  //     return setOpenDialog({
  //       enable: true,
  //       dialog: "warning",
  //       submit: handleClose,
  //       closeDialog: handleClose,
  //       message: "No adjoining points found and no overlaps detected."
  //     });
  //   }

  //   updatedPolygonList[selectedArea] = selectedPolygon;
  //   updatePolygon(updatedPolygonList[selectedArea]);
  //   setEdited(true);
  //   handleClose();
  // };

  const adjoinPolygon = () => {
    if (selectedArea === null) return;

    const sourcePolygonsList =
      isTSM || draft_client_id ? draftPolygonsList : ownPolygonsList;
    if (!Array.isArray(sourcePolygonsList)) return;

    const getDynamicThreshold = zoom => {
      const a = 1.023852;
      const b = 0.45;
      const c = 0.0001;
      return Math.max(a * Math.exp(-b * (zoom - 10)) + c, 0.0001);
    };

    const removeDuplicateCoordinates = (coordinates, threshold = 0.000001) => {
      if (!coordinates?.length) return [];
      const cleaned = [];
      let last = null;
      for (const coord of coordinates) {
        if (
          !last ||
          Math.sqrt((coord.lat - last.lat) ** 2 + (coord.lng - last.lng) ** 2) >
            threshold
        ) {
          cleaned.push(coord);
          last = coord;
        }
      }
      if (
        cleaned.length > 2 &&
        (cleaned[0].lat !== cleaned[cleaned.length - 1].lat ||
          cleaned[0].lng !== cleaned[cleaned.length - 1].lng)
      ) {
        cleaned.push({ ...cleaned[0] });
      }
      return cleaned;
    };

    const closePolygon = coords => {
      if (!coords?.length) return coords;
      const first = coords[0];
      const last = coords[coords.length - 1];
      if (first.lat !== last.lat || first.lng !== last.lng)
        coords.push({ ...first });
      return coords;
    };

    if (zoomLevel > 20) {
      return setOpenDialog({
        enable: true,
        dialog: "warning",
        submit: handleClose,
        closeDialog: handleClose,
        message: "You cannot adjoin at this zoom level."
      });
    }

    const updatedPolygonList = cloneDeep(sourcePolygonsList);
    const selectedPolygon = updatedPolygonList[selectedArea];
    const originalPolygon = cloneDeep(selectedPolygon);

    if (!selectedPolygon || selectedPolygon.coordinates.length < 3) {
      return setOpenDialog({
        enable: true,
        dialog: "warning",
        submit: handleClose,
        closeDialog: handleClose,
        message: "Invalid or insufficient area."
      });
    }

    selectedPolygon.coordinates = closePolygon(selectedPolygon.coordinates);
    let turfSelected = turf.polygon([
      selectedPolygon.coordinates.map(p => [p.lng, p.lat])
    ]);

    const allPolygons =
      isTSM || draft_client_id
        ? [...draftPolygonsList, ...restPolygonsList]
        : [...ownPolygonsList, ...restPolygonsList];

    const threshold = getDynamicThreshold(zoomLevel);
    const pointAdjustments = {};
    const targetDistance = 0.0000001;
    let foundNearby = false;
    let overlapResolved = false;

    allPolygons.forEach((polygon, index) => {
      if (
        index === selectedArea ||
        !polygon.coordinates ||
        polygon.coordinates.length < 3
      )
        return;

      const coords = closePolygon([...polygon.coordinates]);
      const line = turf.lineString(coords.map(p => [p.lng, p.lat]));

      selectedPolygon.coordinates.forEach((coord, i) => {
        const point = turf.point([coord.lng, coord.lat]);
        const nearest = turf.nearestPointOnLine(line, point);
        const dist = turf.distance(point, nearest);

        if (dist <= threshold) {
          foundNearby = true;
          if (!pointAdjustments[i] || dist < pointAdjustments[i].distance) {
            const vector = [
              nearest.geometry.coordinates[0] - coord.lng,
              nearest.geometry.coordinates[1] - coord.lat
            ];
            const len = Math.sqrt(vector[0] ** 2 + vector[1] ** 2);
            if (len > targetDistance * 0.5) {
              const scale = (len - targetDistance) / len;
              pointAdjustments[i] = {
                point: {
                  lng: parseFloat((coord.lng + vector[0] * scale).toFixed(7)),
                  lat: parseFloat((coord.lat + vector[1] * scale).toFixed(7))
                },
                distance: dist
              };
            }
          }
        }
      });
    });

    Object.keys(pointAdjustments).forEach(index => {
      selectedPolygon.coordinates[index] = pointAdjustments[index].point;
    });

    selectedPolygon.coordinates = closePolygon(selectedPolygon.coordinates);
    turfSelected = turf.polygon([
      selectedPolygon.coordinates.map(p => [p.lng, p.lat])
    ]);

    const gap = 0.00000121001;
    const halfGap = gap / 2;

    const otherPolys = allPolygons
      .filter((p, i) => i !== selectedArea && p.coordinates.length >= 3)
      .map(p =>
        turf.polygon([
          closePolygon(p.coordinates).map(coord => [coord.lng, coord.lat])
        ])
      );

    let union = null;
    if (otherPolys.length > 0) {
      union = otherPolys.reduce((acc, poly) => {
        try {
          return turf.union(acc, poly);
        } catch {
          return acc;
        }
      });
    }

    if (union) {
      try {
        const bufferedUnion = turf.buffer(union, halfGap * 1.2, {
          units: "degrees"
        });
        const bufferedSelected = turf.buffer(turfSelected, -halfGap * 0.8, {
          units: "degrees"
        });

        if (bufferedUnion && bufferedSelected) {
          let cleaned = null;
          try {
            cleaned = turf.difference(bufferedSelected, bufferedUnion);
          } catch (err) {
            console.error("Error in turf.difference:", err);
          }

          if (cleaned?.geometry?.coordinates?.length > 0) {
            const rings =
              cleaned.geometry.type === "Polygon"
                ? cleaned.geometry.coordinates
                : cleaned.geometry.coordinates.flat();

            const valid = rings.filter(r => r.length >= 4);
            if (valid.length > 0) {
              const largest = valid.reduce((a, b) =>
                turf.area(turf.polygon([a])) > turf.area(turf.polygon([b]))
                  ? a
                  : b
              );

              selectedPolygon.coordinates = largest.map(([lng, lat]) => ({
                lng,
                lat
              }));
              selectedPolygon.coordinates = closePolygon(
                selectedPolygon.coordinates
              );
              turfSelected = turf.polygon([
                selectedPolygon.coordinates.map(p => [p.lng, p.lat])
              ]);
              overlapResolved = true;
            }
          }
        }
      } catch (err) {
        console.error("Buffer or difference operation failed:", err);
      }
    }

    selectedPolygon.coordinates = removeDuplicateCoordinates(
      selectedPolygon.coordinates
    );
    selectedPolygon.coordinates = closePolygon(selectedPolygon.coordinates);

    if (!foundNearby && !overlapResolved) {
      updatedPolygonList[selectedArea] = originalPolygon;
      return setOpenDialog({
        enable: true,
        dialog: "warning",
        submit: handleClose,
        closeDialog: handleClose,
        message: "No adjoining points found and no overlaps detected."
      });
    }

    updatedPolygonList[selectedArea] = selectedPolygon;
    updatePolygon(updatedPolygonList[selectedArea]);
    setEdited(true);
    handleClose();
  };

  const handleStoreChange = store => {
    if (edited) {
      setOpenDialog({
        enable: true,
        dialog: "confirmation",
        submit: () => {
          if (ownPolygonsList[selectedArea]?.id) {
            resetPolygon();
          } else {
            deleteSelectedPolygon();
          }
          setStoreId(store);
          if (!firstRender) {
            refetch();
          }
          if (firstRender) {
            setFirstRender(false);
          }
          handleClose();
        },
        closeDialog: handleClose,
        message:
          "You haven't saved the area, the changes will be lost. Do you want to proceed?"
      });
    } else {
      setStoreId(store);
      if (!firstRender) {
        refetch();
      }
      if (firstRender) {
        setFirstRender(false);
      }
    }
  };

  React.useEffect(() => {
    // Handle beforeunload (for refresh or direct URL change)
    const handleBeforeUnload = event => {
      if (edited) {
        event.preventDefault();
        event.returnValue = "";
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    // Handle browser back/forward navigation
    const unblock = navigate.block((location, action) => {
      if (edited) {
        setOpenDialog({
          enable: true,
          dialog: "confirmation",
          submit: () => {
            unblock();
            navigate.push(location.pathname);
            handleClose();
          },
          closeDialog: handleClose,
          message: "You have unsaved changes. Do you really want to leave?"
        });
        return false; // Block navigation
      }
      return true;
    });

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      unblock(); // Cleanup history block
    };
  }, [edited]);

  React.useEffect(() => {
    setOpenDialog(prev => ({
      ...prev,
      props: {
        ...prev.props,
        loading:
          addPolygonLoading ||
          editPolygonLoading ||
          deletePolygonLoading ||
          dividePolygonLoading
      }
    }));
  }, [
    addPolygonLoading,
    editPolygonLoading,
    deletePolygonLoading,
    dividePolygonLoading
  ]);

  React.useEffect(() => {
    setOpenMapContainerDialog(prev => ({
      ...prev,
      props: {
        ...prev.props,
        loading:
          deleteTerritoryLoading ||
          updateStoreTerritoryLoading ||
          approveDraftTerritoryLoading
      }
    }));
  }, [
    deleteTerritoryLoading,
    updateStoreTerritoryLoading,
    approveDraftTerritoryLoading
  ]);

  React.useEffect(() => {
    if (snackbarOpen.enable) {
      const timer = setTimeout(
        () => setSnackbarOpen({ enable: false, notification: "", type: "" }),
        5000
      );
      return () => clearTimeout(timer);
    }
  }, [snackbarOpen]);

  // const handleDraftCreation = async () => {

  //   // await lazyTerritoryListQuery({
  //   //   variables: {
  //   //     first: 1,
  //   //     storeId: [storeId.id],
  //   //     status: [TerritoryStatus.DRAFT]
  //   //   }
  //   // });
  //   scrollMapToCenter();
  //   const { data } = await client.query({
  //     query: territoryList,
  //     variables: {
  //       first: 1,
  //       filter: {
  //         storeId: [storeId.id],
  //         status: [TerritoryStatus.DRAFT]
  //       }
  //     },
  //     fetchPolicy: "network-only"
  //   });
  //   if (data.territories.edges.length === 0) {
  //     handleContainerDialogClose();

  //     setOpenDialog({
  //       enable: true,
  //       dialog: "saving",
  //       submit: () => {},
  //       closeDialog: () => {},
  //       message: "Creating Draft"
  //     });
  //     await createDraftStoreTerritory({
  //       variables: { storeId: storeId.id }
  //     })
  //       .then(res => {
  //         if (
  //           Array.isArray(
  //             res.data.createDraftStoreTerritory.territory.polygons.edges
  //           )
  //         ) {
  //           res.data.createDraftStoreTerritory.territory.polygons.edges.forEach(
  //             polygon => {
  //               if (polygon.node.coordinates.length > 2) {
  //                 setDraftPolygonsList(prevPolygons => [
  //                   ...prevPolygons,
  //                   polygon.node
  //                 ]);
  //               }
  //             }
  //           );
  //           setIsDraftMode(true);
  //         }
  //       })
  //       .catch(err => {
  //         console.error(err);
  //         handleContainerDialogClose();

  //         setOpenDialog({
  //           enable: true,
  //           dialog: "warning",
  //           submit: handleClose,
  //           closeDialog: () => {
  //             handleClose();
  //             refetch();
  //           },
  //           message: "Failed to create draft territory."
  //         });
  //       });
  //   } else {
  //     await new Promise(resolve => {
  //       setOpenMapContainerDialog({
  //         enable: true,
  //         dialog: "draftConfirmation",
  //         submit: async () => {
  //           handleContainerDialogClose();
  //           setOpenDialog({
  //             enable: true,
  //             dialog: "saving",
  //             submit: () => {},
  //             closeDialog: () => {},
  //             message: "Opening Draft"
  //           });
  //           await createDraftStoreTerritory({
  //             variables: { storeId: storeId.id }
  //           })
  //             .then(res => {
  //               console.log("load res", res);
  //               if (
  //                 Array.isArray(
  //                   res.data.createDraftStoreTerritory.territory.polygons.edges
  //                 )
  //               ) {
  //                 res.data.createDraftStoreTerritory.territory.polygons.edges.forEach(
  //                   polygon => {
  //                     if (polygon.node.coordinates.length > 2) {
  //                       setDraftPolygonsList(prevPolygons => [
  //                         ...prevPolygons,
  //                         polygon.node
  //                       ]);
  //                     }
  //                   }
  //                 );
  //                 setIsDraftMode(true);
  //               }
  //               handleClose();
  //             })
  //             .catch(err => {
  //               console.error(err);
  //               setOpenDialog({
  //                 enable: true,
  //                 dialog: "warning",
  //                 submit: handleClose,
  //                 closeDialog: () => {
  //                   handleClose();
  //                   refetch();
  //                 },
  //                 message: "Failed to open draft territory."
  //               });
  //             })
  //             .finally(() => {
  //               handleContainerDialogClose();
  //             });
  //         },
  //         closeDialog: async () => {
  //           handleContainerDialogClose();
  //           setOpenDialog({
  //             enable: true,
  //             dialog: "saving",
  //             submit: () => {},
  //             closeDialog: () => {},
  //             message: "Creating New Draft"
  //           });
  //           const deleteTerritoryVariables = {
  //             id: data.territories.edges[0].node.id
  //           };
  //           await deleteTerritory({
  //             variables: deleteTerritoryVariables
  //           }).then(async () => {
  //             await createDraftStoreTerritory({
  //               variables: { storeId: storeId.id }
  //             })
  //               .then(res => {
  //                 console.log(res);
  //                 if (
  //                   Array.isArray(
  //                     res.data.createDraftStoreTerritory.territory.polygons
  //                       .edges
  //                   )
  //                 ) {
  //                   res.data.createDraftStoreTerritory.territory.polygons.edges.forEach(
  //                     polygon => {
  //                       if (polygon.node.coordinates.length > 2) {
  //                         setDraftPolygonsList(prevPolygons => [
  //                           ...prevPolygons,
  //                           polygon.node
  //                         ]);
  //                       }
  //                     }
  //                   );
  //                   setIsDraftMode(true);
  //                 }
  //                 handleClose();
  //               })
  //               .catch(err => {
  //                 console.error(err);
  //                 setOpenDialog({
  //                   enable: true,
  //                   dialog: "warning",
  //                   submit: handleClose,
  //                   closeDialog: () => {
  //                     handleClose();
  //                     refetch();
  //                   },
  //                   message: "Failed to Create new draft"
  //                 });
  //               });
  //           });
  //         },
  //         message:
  //           "Kindly note that draft already exists, are you sure want to edit the existing draft?"
  //       });
  //     });
  //   }
  // };

  //   const handleDraftCreation = async () => {
  //     try{
  // setCheckDraftLoading(true);
  //     const { data } = await client.query({
  //       query: territoryList,
  //       variables: {
  //         first: 1,
  //         filter: {
  //           storeId: [draft_client_id ? draft_client_id : storeId.id],
  //           status: [TerritoryStatus.DRAFT]
  //         }
  //       },
  //       fetchPolicy: "network-only"
  //     })

  //     setCheckDraftLoading(false)

  //     const existingDraft = data.territories.edges[0]?.node;

  //     const showSavingDialog = (message: string) => {
  //       setOpenDialog({
  //         enable: true,
  //         dialog: "saving",
  //         submit: () => {},
  //         closeDialog: () => {},
  //         message
  //       });
  //     };

  //     const showWarningDialog = (message: string) => {
  //       setOpenDialog({
  //         enable: true,
  //         dialog: "warning",
  //         submit: handleClose,
  //         closeDialog: () => {
  //           handleClose();
  //           refetch();
  //         },
  //         message
  //       });
  //     };

  //     const populateDraftPolygons = (edges: any[]) => {
  //       edges.forEach(polygon => {
  //         if (polygon.node.coordinates.length > 2) {
  //           setDraftPolygonsList(prev => [...prev, polygon.node]);
  //         }
  //       });
  //       setIsDraftMode(true);
  //     };

  //     const createDraft = async (action: "Creating" | "Opening" | "New") => {
  //       showSavingDialog(`${action} Draft`);
  //       try {
  //         const res = await createDraftStoreTerritory({
  //           variables: { storeId: draft_client_id ||storeId.id }
  //         });
  //         const edges =
  //           res.data.createDraftStoreTerritory.territory.polygons.edges;
  //         if (Array.isArray(edges)) {
  //           populateDraftPolygons(edges);
  //         }
  //         handleClose();
  //       } catch (err) {
  //         console.error(err);
  //         showWarningDialog(`Failed to ${action.toLowerCase()} draft territory.`);
  //       }
  //     };

  //     if (!existingDraft) {
  //       if(draft_client_id){
  // handleContainerDialogClose();

  //         setIsDraftNotFound(true);
  //         return;
  //       }

  //     } else {
  //       if(draft_client_id){
  // await createDraft("Opening");
  //       } else {
  // await new Promise(resolve => {
  //         setOpenMapContainerDialog({
  //           enable: true,
  //           dialog: "draftConfirmation",
  //           message:
  //             "Kindly note that draft already exists, are you sure want to edit the existing draft?",
  //           submit: async () => {
  //             handleContainerDialogClose();
  //               // await createDraft("Opening");
  //               window.history.replaceState(
  //           null,
  //           "",
  //           `?draft_client_id=${storeId.id}` // Update URL with draft_client_id
  //         );
  //             resolve(true);
  //           },
  //           closeDialog: async () => {
  //             handleContainerDialogClose();

  //             try {
  //               await deleteTerritory({ variables: { id: existingDraft.id } });
  //               // await createDraft("Creating");
  //               window.history.replaceState(
  //           null,
  //           "",
  //           `?draft_client_id=${storeId.id}` // Update URL with draft_client_id
  //         );
  //             } catch (err) {
  //               console.error(err);
  //               showWarningDialog("Failed to Create new draft");
  //             }

  //             resolve(true);
  //           }
  //         });
  //       });
  //       }

  //     }
  //     } catch(error) {
  //       setIsDraftNotFound(true)
  //     }

  //   };
  const handleDraftCreation = async (refetch?: boolean | null) => {
    try {
      setCheckDraftLoading(true);

      const { data } = await client.query({
        query: territoryList,
        variables: {
          first: 1,
          filter: {
            storeId: [draft_client_id || storeId.id],
            status: [TerritoryStatus.DRAFT]
          }
        },
        fetchPolicy: "network-only"
      });

      setCheckDraftLoading(false);

      const existingDraft = data?.territories?.edges?.[0]?.node;
      const showSavingDialog = (message: string) => {
        setOpenDialog({
          enable: true,
          dialog: "saving",
          submit: () => {},
          closeDialog: () => {},
          message
        });
      };

      const showWarningDialog = (message: string) => {
        setOpenDialog({
          enable: true,
          dialog: "warning",
          submit: handleClose,
          closeDialog: () => {
            handleClose();
            refetch();
          },
          message
        });
      };

      const populateDraftPolygons = (edges: any[]) => {
        const validPolygons = edges
          .map(edge => edge.node)
          .filter(node => node?.coordinates?.length > 2);

        setDraftPolygonsList(validPolygons);
        setDraftApprovalStatus(existingDraft.approvalStatus);
        setIsDraftLoading(false);
      };

      const createDraft = async (action: "Creating" | "Opening") => {
        showSavingDialog(`${action} Draft`);
        try {
          setIsDraftLoading(true);
          const res = await createDraftStoreTerritory({
            variables: { storeId: draft_client_id || storeId.id }
          });
          if (action === "Opening") {
            const edges =
              res?.data?.createDraftStoreTerritory?.territory?.polygons?.edges;
            if (Array.isArray(edges)) {
              populateDraftPolygons(edges);
            }
            handleClose();
          }
        } catch (err) {
          setIsDraftLoading(false);
          console.error(err);
          showWarningDialog(`Failed ${action.toLowerCase()} draft territory.`);
        }
      };

      if (refetch) {
        await createDraft("Opening");
        return;
      }

      // 🎯 CASE 1: Coming from URL (via draft_client_id)
      if (draft_client_id) {
        if (existingDraft) {
          await createDraft("Opening");
          setStoreId(prev => ({ ...prev, draftTerritory: existingDraft }));
        } else {
          // Draft doesn't exist for the draft_client_id in URL
          setIsDraftNotFound(true);
        }
        return;
      }

      if (existingDraft) {
        if (
          existingDraft.approvalStatus === ApprovalStatusEnum.SENT_FOR_APPROVAL
        ) {
          await new Promise(resolve => {
            setOpenMapContainerDialog({
              enable: true,
              dialog: "confirmation",
              message:
                "The draft has already been submitted for approval. Do you want to view the draft?",
              submit: async () => {
                handleContainerDialogClose();
                window.history.replaceState(
                  null,
                  "",
                  `?draft_client_id=${storeId.id}`
                );
                resolve(true);
              },
              closeDialog: () => {
                handleContainerDialogClose();
                resolve(true);
              }
            });
          });
          return;
        }
        await new Promise(resolve => {
          setOpenMapContainerDialog({
            enable: true,
            dialog: "draftConfirmation",
            message:
              "Kindly note that the draft already exists, are you sure want to edit the existing draft?",
            submit: async () => {
              handleContainerDialogClose();
              setDraftApprovalStatus(existingDraft.approvalStatus);
              window.history.replaceState(
                null,
                "",
                `?draft_client_id=${storeId.id}`
              );
              resolve(true);
            },
            closeDialog: async () => {
              handleContainerDialogClose();
              try {
                await deleteTerritory({ variables: { id: existingDraft.id } });
                await createDraft("Creating");

                window.history.replaceState(
                  null,
                  "",
                  `?draft_client_id=${storeId.id}`
                );
              } catch (err) {
                console.error(err);
                showWarningDialog("Failed to create new draft");
              }
              resolve(true);
            }
          });
        });
      } else {
        // No existing draft found
        await createDraft("Creating");
        window.history.replaceState(null, "", `?draft_client_id=${storeId.id}`);

        return;
      }
    } catch (error) {
      console.error(error);
      setIsDraftNotFound(true);
    }
  };

  React.useEffect(() => {
    if (draft_client_id) {
      handleDraftCreation();
    }
  }, [draft_client_id]);

  return (
    <>
      {!(isTSM || isHeadSales) || isDraftNotFound ? (
        <NotFound />
      ) : loading || !territoryListData?.territories || isDraftLoading ? (
        <MapLoadingPlaceholder />
      ) : (
        <>
          <Grid container justifyContent={"space-between"} gap={2}>
            <Grid item md={6} xs={12}>
              {!draft_client_id && (
                <Grid container flexDirection="column" gap={2} width="100%">
                  <Grid item md={10} xs={12}>
                    <AutoCompleteSearchBar
                      options={stores}
                      getOptionLabel={option =>
                        `${option?.clientCode || ""} ${option?.clientName ||
                          ""} ${option?.storeAddress?.streetAddress1 ||
                          ""} ${option?.storeAddress?.streetAddress2 ||
                          ""} ${option?.storeAddress?.city || ""} ${option
                          ?.storeAddress?.cityArea || ""} ${option?.storeAddress
                          ?.countryArea || ""} ${option?.storeAddress
                          ?.postalCode || ""} ${option?.storeAddress
                          ?.companyName || ""}`.trim()
                      }
                      inputValue={searchInputValue}
                      noOptionsText={
                        searchValue.length > 0 && !storeListLoading ? (
                          "No results found"
                        ) : (
                          <LoaderComponent />
                        )
                      }
                      onFocus={() => {
                        setAddressSearchInputValue("");
                        setAddressSearchValue("");
                        setStoresByAddress([]);
                      }}
                      handleOnChange={(_, newValue, reason) => {
                        if (reason === "clear") {
                          setSearchInputValue("");
                          // handleStoreChange(null);
                        } else {
                          handleStoreChange(newValue);
                          setSearchInputValue(
                            `${newValue.clientCode || ""}`.trim()
                          );
                        }
                      }}
                      icon={<HouseLine size={26} />}
                      componentsProps={{
                        paper: {
                          sx: {
                            display:
                              searchInputValue.length > 0 ? "block" : "none",
                            overflowY: "auto",
                            // Scrollbar styles for WebKit browsers (Chrome, Edge, Safari)
                            "&::-webkit-scrollbar": {
                              width: "8px"
                            },
                            "&::-webkit-scrollbar-track": {
                              backgroundColor: "#f1f1f1",
                              borderRadius: "4px"
                            },
                            "&::-webkit-scrollbar-thumb": {
                              backgroundColor: "#E77A50",
                              borderRadius: "4px"
                            },
                            "&::-webkit-scrollbar-thumb:hover": {
                              backgroundColor: "#d9663d"
                            },
                            // Firefox scrollbar support (optional)
                            scrollbarColor: "#E77A50 #f1f1f1",
                            scrollbarWidth: "thin"
                          }
                        }, // Directly control Paper elevation
                        popupIndicator: { style: { display: "none" } },
                        clearIndicator: {
                          style: {
                            display:
                              searchInputValue.length > 0 ? "block" : "none"
                          }
                        }
                      }}
                      onInputChange={(_, inputValue, reason) => {
                        if (reason === "input") {
                          setSearchInputValue(inputValue);
                          handleSearch(inputValue, "code");
                        }
                      }}
                      label="Search store by store name or store code."
                      renderOption={(props, option) => {
                        const addressParts = [
                          option?.storeAddress?.streetAddress1,
                          option?.storeAddress?.streetAddress2,
                          option?.storeAddress?.cityArea,
                          // option?.storeAddress?.postalCode,
                          option?.storeAddress?.city
                          // option?.storeAddress?.country
                        ]
                          .filter(Boolean)
                          .join(", ");
                        return (
                          <li
                            {...props}
                            key={option.id}
                            className="hover-item"
                            style={{
                              listStyle: "none",
                              borderRadius: "3px",

                              transition: "all 0.3s"
                            }}
                          >
                            <Box
                              sx={{ width: "100%", p: 1.5, cursor: "pointer" }}
                            >
                              <Box
                                sx={{
                                  display: "flex",
                                  fontFamily: "Poppins",
                                  mb: 0.5
                                }}
                              >
                                <Typography
                                  sx={{
                                    fontWeight: "bold",
                                    fontFamily: "Poppins"
                                  }}
                                >
                                  {option.clientCode} -
                                </Typography>
                                <Typography
                                  sx={{
                                    fontWeight: "bold",
                                    fontFamily: "Poppins"
                                  }}
                                >
                                  {option.clientName}
                                </Typography>
                              </Box>
                              <Typography
                                sx={{
                                  fontFamily: "Poppins",
                                  fontSize: "0.85rem"
                                }}
                              >
                                {addressParts || "No Address Available"}
                              </Typography>
                              <Typography
                                sx={{
                                  fontFamily: "Poppins",
                                  fontSize: "0.85rem"
                                }}
                              >
                                {option?.storeAddress?.countryArea || ""}
                              </Typography>
                            </Box>

                            {/* Add this once, globally or near your component */}
                            <style>
                              {`
      .hover-item:hover {
        background-color: #E77A50;
        color: white;
      }

      .hover-item:hover * {
        color: white !important;
      }
    `}
                            </style>
                          </li>
                        );
                      }}
                    />
                  </Grid>
                  {storeId && (
                    <Grid item md={10} xs={12}>
                      <AutoCompleteSearchBar
                        options={searchLocationOptions}
                        getOptionLabel={option => option.description || ""}
                        inputValue={searchLocationValue}
                        onInputChange={(event, value) => {
                          setSearchLocationValue(value);
                        }}
                        // onChange={(event, value) => handlePlaceSelect(value)}
                        noOptionsText="No results found"
                        // onFocus={() => {
                        //   setSearchInputValue("");
                        //   setSearchValue("");
                        //   setStores([]);
                        // }}
                        handleOnChange={(_, newValue, reason) => {
                          if (reason === "clear") {
                            setSearchLocationValue("");
                            setSearchMarkerPostion(null);
                          } else {
                            handlePlaceSelect(newValue);
                          }
                        }}
                        renderOption={(props, option) => (
                          <li
                            {...props}
                            className="hover-item"
                            style={{
                              listStyle: "none",
                              borderRadius: "3px",

                              transition: "all 0.3s"
                            }}
                          >
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                width: "100%",
                                p: 1.5,
                                cursor: "pointer"
                              }}
                            >
                              <Box
                                width={"2rem"}
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center"
                                }}
                              >
                                <MapPin color="black" size={20} />
                              </Box>
                              <Box width={"100%"}>
                                <Typography
                                  sx={{
                                    fontWeight: "bold",
                                    fontFamily: "Poppins"
                                  }}
                                >
                                  {option.description}
                                </Typography>
                              </Box>
                            </Box>
                            {/* <Box
                            sx={{ width: "100%", p: 1.5, cursor: "pointer" }}
                          >
                              <Typography
                                sx={{
                                  fontWeight: "bold",
                                  fontFamily: "Poppins"
                                }}
                              >
                                {option.description}
                              </Typography>
                          </Box> */}
                            <style>
                              {`
      .hover-item:hover {
        background-color: #E77A50;
        color: white;
      }

      .hover-item:hover * {
        color: white !important;
      }
    `}
                            </style>
                          </li>
                        )}
                        componentsProps={{
                          paper: {
                            sx: {
                              display:
                                searchLocationValue.length > 0
                                  ? "block"
                                  : "none",
                              overflowY: "auto",
                              // Scrollbar styles for WebKit browsers (Chrome, Edge, Safari)
                              "&::-webkit-scrollbar": {
                                width: "8px"
                              },
                              "&::-webkit-scrollbar-track": {
                                backgroundColor: "#f1f1f1",
                                borderRadius: "4px"
                              },
                              "&::-webkit-scrollbar-thumb": {
                                backgroundColor: "#E77A50",
                                borderRadius: "4px"
                              },
                              "&::-webkit-scrollbar-thumb:hover": {
                                backgroundColor: "#d9663d"
                              },
                              // Firefox scrollbar support (optional)
                              scrollbarColor: "#E77A50 #f1f1f1",
                              scrollbarWidth: "thin"
                            }
                          }, // Directly control Paper elevation
                          popupIndicator: { style: { display: "none" } },
                          clearIndicator: {
                            style: {
                              display:
                                searchLocationValue.length > 0
                                  ? "block"
                                  : "none"
                            }
                          }
                        }}
                        label="Search location on map"
                        icon={<MapPinLine size={26} />}
                      />
                    </Grid>
                  )}
                </Grid>
              )}
            </Grid>
            <Grid
              item
              md={4}
              xs={12}
              display={"flex"}
              flexDirection={"row-reverse"}
            >
              <Box
                gap={2}
                display={"flex"}
                flexWrap={{ xs: "wrap", md: "nowrap" }}
              >
                {storeId && isTSM && (
                  <ButtonMui
                    buttonType={checkDraftLoading ? "secondary" : "primary"}
                    onClick={() => {
                      if (draft_client_id) {
                        window.history.replaceState(
                          null,
                          "",
                          `?client_id=${storeId.id}`
                        );
                        refetch();
                        setDraftPolygonsList([]);
                        handleContainerDialogClose();
                      } else {
                        handleDraftCreation();
                      }
                    }}
                    sx={{ maxHeight: "3rem", width: "15rem" }}
                  >
                    {checkDraftLoading ? (
                      <CustomLoader />
                    ) : draft_client_id ? (
                      "Return to Live Map"
                    ) : (
                      "Create Territory Map Draft"
                    )}
                  </ButtonMui>
                )}
                {((isTSM &&
                  draft_client_id &&
                  draftApprovalStatus !==
                    ApprovalStatusEnum.SENT_FOR_APPROVAL) ||
                  (isHeadSales && draft_client_id)) && (
                  <ButtonMui
                    buttonType={"primary"}
                    onClick={() => {
                      setOpenMapContainerDialog({
                        enable: true,
                        dialog: "confirmation",
                        submit: async () => {
                          await deleteTerritory({
                            variables: { id: storeId?.draftTerritory.id }
                          }).then(() => {
                            window.history.replaceState(
                              null,
                              "",
                              `?client_id=${storeId.id}`
                            );
                            refetch();
                            setDraftPolygonsList([]);
                            handleContainerDialogClose();
                          });
                        },
                        closeDialog: handleContainerDialogClose,
                        message: "Are you sure want to delete the draft?",
                        props: { loading: deleteTerritoryLoading }
                      });
                    }}
                    sx={{ maxHeight: "3rem", width: "15rem" }}
                  >
                    Delete Territory Draft
                  </ButtonMui>
                )}

                <ButtonMui
                  buttonType="primary"
                  onClick={() =>
                    navigate.push("/store-management/territory-map/drafts")
                  }
                  sx={{ maxHeight: "3rem", width: "10rem" }}
                >
                  View Drafts
                </ButtonMui>
              </Box>
            </Grid>
          </Grid>
          {/* <InputTextMui
            placeholder="Enter Address"
            sx={{
              width: {
                md: "50%"
              }
            }}
          /> */}
          {storeId && (
            <Box
              sx={{
                display: "flex",
                justifyContent: "end",
                width: "100%",
                mt: 2
              }}
            >
              {/* <ButtonMui
                buttonType={
                  !isUpdateTerritoryLoading && !edited ? "primary" : "secondary"
                }
                sx={{ width: { xs: "100%", md: "300px" } }}
                disabled={edited}
                onClick={() => {
                  setOpenDialog({
                    enable: true,
                    dialog: "confirmation",
                    submit: () => {
                      handleClose();
                      handleTerritoryUpdate(storeId.id);
                    },
                    closeDialog: handleClose,
                    message:
                      "Do you want to save as draft and send for approval?"
                  });
                }}
              >
                {isUpdateTerritoryLoading ? (
                  <LoaderComponent />
                ) : (
                  "Save as draft and send for approval"
                )}
              </ButtonMui> */}
            </Box>
          )}

          {storeId ? (
            <Card data-test="generalInformationSection">
              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  rowGap: 1,
                  columnGap: 4,
                  paddingX: 3,
                  paddingY: 1
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                  Store {storeId.clientCode}:{" "}
                  {draft_client_id ? "Territory Map Draft " : "Territory Map "}
                  {draft_client_id &&
                  draftApprovalStatus ===
                    ApprovalStatusEnum.SENT_FOR_APPROVAL &&
                  isTSM ? (
                    <Typography
                      variant="h6"
                      component="span"
                      color="success.main"
                    >
                      (Submitted for Approval)
                    </Typography>
                  ) : draft_client_id &&
                    isHeadSales &&
                    draftApprovalStatus ===
                      ApprovalStatusEnum.SENT_FOR_APPROVAL ? (
                    <Typography
                      variant="h6"
                      component="span"
                      color="warning.main"
                    >
                      (Awaiting Your Approval)
                    </Typography>
                  ) : (
                    draft_client_id && (
                      <Typography
                        variant="h6"
                        component="span"
                        color="error.main"
                      >
                        (Approval Not Yet Submitted)
                      </Typography>
                    )
                  )}
                </Typography>
                {/* <Box
                  sx={{
                    display: "flex",
                    gap: 2,
                    flexGrow: 1,
                    flexWrap: "wrap",
                    justifyContent: { xs: "start", xl: "end" }
                  }}
                >
                  {(isTSM ? draftPolygonsList : ownPolygonsList)?.map(
                    (polygon, index) => {
                      if (!polygon.isDeleted) {
                        return (
                          <Typography
                            variant="h6"
                            sx={{
                              padding: 1,
                              border:
                                index === selectedArea
                                  ? "1px solid black"
                                  : "none",
                              borderRadius: "10px",
                              color: index === selectedArea ? "black" : "gray",
                              fontWeight: "bold",
                              cursor: "pointer"
                            }}
                            onClick={() => selectArea(index)}
                            key={index}
                          >
                            Area {index + 1}
                          </Typography>
                        );
                      }
                      return null;
                    }
                  )}
                </Box> */}
                <Box
                  sx={{
                    display: "flex",
                    gap: 2,
                    flexGrow: 1,
                    flexWrap: "wrap",
                    justifyContent: { xs: "start", md: "end" }
                  }}
                >
                  {(draft_client_id ? draftPolygonsList : ownPolygonsList)?.map(
                    (polygon, index) => {
                      if (!polygon.isDeleted) {
                        return (
                          <Typography
                            variant="h6"
                            sx={{
                              padding: 1,
                              border:
                                index === selectedArea
                                  ? "1px solid black"
                                  : "none",
                              borderRadius: "10px",
                              color: index === selectedArea ? "black" : "gray",
                              fontWeight: "bold",
                              cursor: "pointer"
                            }}
                            onClick={() => selectArea(index)}
                            key={index}
                          >
                            Area {index + 1}
                          </Typography>
                        );
                      }
                      return null;
                    }
                  )}
                </Box>
              </Box>
              <Divider />
              {isHeadSales && !draft_client_id && (
                <Box className={classes.buttonContainer}>
                  <FormControlLabel
                    control={
                      <AntSwitch
                        checked={enableCustomerHeatMap}
                        onChange={e =>
                          setEnableCustomerHeatMap(e.target.checked)
                        }
                        inputProps={{ "aria-label": "ant design" }}
                      />
                    }
                    sx={{
                      margin: 0,
                      display: "flex",
                      justifyContent: "end",
                      alignItems: "center"
                      // mb: 1.5
                    }}
                    label={
                      <Box
                        component="span"
                        sx={{
                          display: "block",
                          lineHeight: 1
                        }}
                      >
                        <Typography sx={{ fontWeight: "bold" }}>
                          Customer Heat Map
                        </Typography>
                      </Box>
                    }
                  />
                </Box>
              )}

              <Box
                className={classes.buttonContainer}
                sx={{ display: { md: "none", xs: "flex" } }}
              >
                <MapButtonMui
                  buttonType={undoStack.length === 0 ? "secondary" : "tertiary"}
                  // className={classes.icon}
                  data-test="undo-polygon"
                  onClick={undo}
                  aria-label="Undo"
                  disabled={undoStack.length === 0}
                >
                  <Tooltip title="Undo">
                    <ArrowCounterClockwise size={20} />
                  </Tooltip>
                </MapButtonMui>

                <MapButtonMui
                  buttonType={redoStack.length === 0 ? "secondary" : "tertiary"}
                  // className={classes.icon}
                  data-test="redo-polygon"
                  onClick={redo}
                  aria-label="Redo"
                  disabled={redoStack.length === 0}
                >
                  <Tooltip title="Redo">
                    <ArrowClockwise size={20} />
                  </Tooltip>
                </MapButtonMui>
                <MapButtonMui
                  iconProps={{
                    icon: (
                      <Box
                        height={"1.3rem"}
                        width={"1.3rem"}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center"
                        }}
                      >
                        <AdjoinAreaSvg
                          fill={
                            selectedArea === null ||
                            !(isTSM || draft_client_id
                              ? draftPolygonsList[selectedArea]?.coordinates
                              : ownPolygonsList[selectedArea]?.coordinates) ||
                            (isTSM || draft_client_id
                              ? draftPolygonsList[selectedArea]?.coordinates
                                  ?.length < 3
                              : ownPolygonsList[selectedArea]?.coordinates
                                  ?.length < 3)
                              ? "black"
                              : "white"
                          }
                        />
                      </Box>
                    )
                  }}
                  buttonType={
                    selectedArea === null ||
                    !(isTSM || draft_client_id
                      ? draftPolygonsList[selectedArea]?.coordinates
                      : ownPolygonsList[selectedArea]?.coordinates) ||
                    (isTSM || draft_client_id
                      ? draftPolygonsList[selectedArea]?.coordinates?.length < 3
                      : ownPolygonsList[selectedArea]?.coordinates?.length < 3)
                      ? "secondary"
                      : "primary"
                  }
                  onClick={() => {
                    setOpenDialog({
                      enable: true,
                      dialog: "confirmation",
                      submit: () => {
                        adjoinPolygon();
                      },
                      closeDialog: handleClose,
                      message: "Do you want to adjoin the area?"
                    });
                  }}
                  disabled={
                    selectedArea === null ||
                    !(isTSM || draft_client_id
                      ? draftPolygonsList[selectedArea]?.coordinates
                      : ownPolygonsList[selectedArea]?.coordinates) ||
                    (isTSM || draft_client_id
                      ? draftPolygonsList[selectedArea]?.coordinates?.length < 3
                      : ownPolygonsList[selectedArea]?.coordinates?.length < 3)
                  }
                >
                  Adjoin under 200m
                </MapButtonMui>

                <MapButtonMui
                  buttonType={selectedArea === null ? "secondary" : "primary"}
                  iconProps={{
                    icon: (
                      <Box
                        height={"1.3rem"}
                        width={"1.3rem"}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center"
                        }}
                      >
                        <Prohibit
                          style={{ width: "100%", height: "100%" }}
                          color={selectedArea === null ? "black" : "white"}
                        />
                      </Box>
                    )
                  }}
                  onClick={() => {
                    setOpenDialog({
                      enable: true,
                      dialog: "confirmation",
                      submit: resetPolygon,
                      closeDialog: handleClose,
                      message: "Do you want to discard the area changes?"
                    });
                  }}
                  disabled={selectedArea === null}
                >
                  Discard Changes
                </MapButtonMui>
                <MapButtonMui
                  buttonType={selectedArea === null ? "secondary" : "primary"}
                  iconProps={{
                    icon: (
                      <Box
                        height={"1.3rem"}
                        width={"1.3rem"}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center"
                        }}
                      >
                        <Trash
                          style={{ width: "100%", height: "100%" }}
                          color={selectedArea === null ? "black" : "white"}
                        />
                      </Box>
                    )
                  }}
                  onClick={() =>
                    setOpenDialog({
                      enable: true,
                      dialog: "confirmation",
                      submit: async () => {
                        await deleteSelectedPolygon();
                        if (
                          isTSM || draft_client_id
                            ? draftPolygonsList[selectedArea]?.id
                            : ownPolygonsList[selectedArea]?.id
                        ) {
                          await handleTerritoryUpdate(storeId.id);
                          refetch();
                        }
                        handleClose();
                      },
                      closeDialog: () => {
                        // refetch();
                        handleClose();
                      },
                      message: "Do you want to delete the area?"
                    })
                  }
                  disabled={selectedArea === null}
                  sx={{
                    backgroundColor: selectedArea === null ? "white" : "#ED3939"
                  }}
                >
                  Delete Selected Area
                </MapButtonMui>
                <MapButtonMui
                  buttonType={
                    selectedArea === null ||
                    (isTSM || draft_client_id
                      ? draftPolygonsList[selectedArea]?.coordinates?.length < 3
                      : ownPolygonsList[selectedArea]?.coordinates?.length < 3)
                      ? "secondary"
                      : "primary"
                  }
                  iconProps={{
                    icon: (
                      <Box
                        height={"1.3rem"}
                        width={"1.3rem"}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center"
                        }}
                      >
                        <DragAreaSvg
                          fill={
                            selectedArea === null ||
                            (isTSM || draft_client_id
                              ? draftPolygonsList[selectedArea]?.coordinates
                                  ?.length < 3
                              : ownPolygonsList[selectedArea]?.coordinates
                                  ?.length < 3)
                              ? "black"
                              : "white"
                          }
                        />
                      </Box>
                    )
                  }}
                  sx={{ width: "12rem" }}
                  onClick={() => setEnableDragPolygon(prevState => !prevState)}
                  disabled={
                    selectedArea === null ||
                    (isTSM || draft_client_id
                      ? draftPolygonsList[selectedArea]?.coordinates?.length < 3
                      : ownPolygonsList[selectedArea]?.coordinates?.length < 3)
                  }
                >
                  {!enableDragPolygon
                    ? "Enable Area Dragging"
                    : "Disable Area Dragging"}
                </MapButtonMui>
                {/* <ButtonMui
                  buttonType={
                    selectedArea === null || dividingLine === null
                      ? "secondary"
                      : "primary"
                  }
                  className={classes.saveBtn}
                  disableRipple={selectedArea === null || dividingLine === null}
                  sx={{
                    color:
                      selectedArea === null || dividingLine === null
                        ? "#A3A5A9"
                        : "white",
                    cursor:
                      selectedArea === null || dividingLine === null
                        ? "unset"
                        : "pointer"
                  }}
                  onClick={() => {}}
                >
                  Divide Area
                </ButtonMui> */}
                <MapButtonMui
                  buttonType={
                    !edited ||
                    selectedArea === null ||
                    (draft_client_id
                      ? draftPolygonsList[selectedArea]?.coordinates?.length < 3
                      : ownPolygonsList[selectedArea]?.coordinates?.length < 3)
                      ? "secondary"
                      : "primary"
                  }
                  iconProps={{
                    icon: (
                      <Box
                        height={"1.3rem"}
                        width={"1.3rem"}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center"
                        }}
                      >
                        {(draft_client_id ? (
                          draftPolygonsList[selectedArea]?.id
                        ) : (
                          ownPolygonsList[selectedArea]?.id
                        )) ? (
                          <GitBranch
                            style={{ width: "100%", height: "100%" }}
                            color={
                              !edited ||
                              selectedArea === null ||
                              (isTSM || draft_client_id
                                ? draftPolygonsList[selectedArea]?.coordinates
                                    ?.length < 3
                                : ownPolygonsList[selectedArea]?.coordinates
                                    ?.length < 3)
                                ? "black"
                                : "white"
                            }
                          />
                        ) : (
                          <FloppyDiskBack
                            style={{ width: "100%", height: "100%" }}
                            color={
                              !edited ||
                              selectedArea === null ||
                              (draft_client_id
                                ? draftPolygonsList[selectedArea]?.coordinates
                                    ?.length < 3
                                : ownPolygonsList[selectedArea]?.coordinates
                                    ?.length < 3)
                                ? "black"
                                : "white"
                            }
                          />
                        )}
                      </Box>
                    )
                  }}
                  disabled={
                    !edited ||
                    selectedArea === null ||
                    (draft_client_id
                      ? draftPolygonsList[selectedArea]?.coordinates?.length < 3
                      : ownPolygonsList[selectedArea]?.coordinates?.length < 3)
                  }
                  className={classes.saveBtn}
                  onClick={savePolygon}
                >
                  {(draft_client_id
                  ? draftPolygonsList[selectedArea]?.id
                  : ownPolygonsList[selectedArea]?.id)
                    ? "Update Area"
                    : "Save Area"}
                </MapButtonMui>

                <MapButtonMui
                  buttonType={selectedArea === null ? "primary" : "secondary"}
                  iconProps={{
                    icon: (
                      <Box
                        height={"1.3rem"}
                        width={"1.3rem"}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center"
                        }}
                      >
                        <DrawShapeSvg
                          fill={selectedArea !== null ? "black" : "white"}
                        />
                      </Box>
                    )
                  }}
                  disabled={selectedArea !== null ? true : false}
                  onClick={createNewPolygon}
                  className={classes.saveBtn}
                >
                  Draw Shape
                </MapButtonMui>
              </Box>
              <CardContent>
                {isLoaded ? (
                  <Box
                    ref={mapContainerParentRef}
                    sx={{
                      position: "relative",
                      overflow: "hidden"
                    }}
                  >
                    <Box
                      ref={mapContainerRef}
                      sx={{ position: "relative", overflow: "hidden" }}
                    >
                      <GoogleMap
                        mapContainerStyle={containerStyle}
                        center={center}
                        onLoad={onLoad}
                        onUnmount={onUnmount}
                        onClick={e => {
                          scrollMapToCenter();
                          if (isTSM && !draft_client_id) {
                            return setSnackbarOpen({
                              enable: true,
                              notification:
                                "you do not have permission to edit the active stores",
                              type: "error"
                            });
                          } else if (
                            draft_client_id &&
                            isTSM &&
                            draftApprovalStatus ===
                              ApprovalStatusEnum.SENT_FOR_APPROVAL
                          ) {
                            setSnackbarOpen({
                              enable: true,
                              notification:
                                "This draft has already been submitted for approval.",
                              type: "error"
                            });
                          } else {
                            onMapClick(e);
                          }
                        }}
                        onZoomChanged={handleZoomChanged}
                        options={{
                          gestureHandling: "greedy",
                          draggableCursor: "default", // Change cursor,
                          fullscreenControl: false
                        }}
                      >
                        {selectedArea !== null &&
                          ((draft_client_id &&
                            draftApprovalStatus !==
                              ApprovalStatusEnum.SENT_FOR_APPROVAL) ||
                            isHeadSales) && (
                            <>
                              <DrawingManager
                                drawingMode={state.drawingMode}
                                options={{
                                  drawingControl: true,
                                  drawingControlOptions: {
                                    drawingModes: (draft_client_id
                                    ? draftPolygonsList[selectedArea]
                                        ?.coordinates?.length > 2 &&
                                      draftPolygonsList[selectedArea]?.id
                                    : ownPolygonsList[selectedArea]?.coordinates
                                        ?.length > 2 &&
                                      ownPolygonsList[selectedArea]?.id)
                                      ? ["polyline", "polygon"] // Show both if condition is true
                                      : ["polygon"], // Show only polygon otherwise
                                    position:
                                      google.maps.ControlPosition.LEFT_CENTER
                                  },
                                  polygonOptions: {
                                    fillColor: "#2196F3",
                                    strokeColor: "#2196F3",
                                    fillOpacity: 0.5,
                                    strokeWeight: 2,
                                    clickable: true,
                                    editable: true,
                                    draggable: true,
                                    zIndex: 1
                                  },
                                  polylineOptions: {
                                    strokeColor: "#FF0000",
                                    strokeWeight: 2,
                                    clickable: true,
                                    editable: true,
                                    draggable: true,
                                    zIndex: 1
                                  }
                                }}
                                onPolylineComplete={onLineComplete}
                                onPolygonComplete={onPolygonComplete}
                              />
                              {divideAreaInfoWindowPosition && (
                                <PolyLineInfoWindow
                                  position={divideAreaInfoWindowPosition}
                                  dividePolygonFunction={dividePolygon}
                                  onCloseClick={() => {
                                    setDivideAreaInfoWindowPosition(null);
                                    clearPolylines();
                                  }}
                                />
                              )}
                            </>
                          )}

                        {Array.isArray(ownPolygonsList) &&
                          ownPolygonsList.length > 0 &&
                          ownPolygonsList?.map((polygon, index) => {
                            if (!polygon.isDeleted) {
                              const polygonKey = `${index}-${Math.random()}`;
                              let centroid = null;
                              if (polygon?.coordinates?.length > 2) {
                                const polygonToConvert = [
                                  ...polygon.coordinates
                                ];
                                if (
                                  polygonToConvert[0] !==
                                  polygonToConvert[polygonToConvert.length - 1]
                                ) {
                                  polygonToConvert.push(polygonToConvert[0]);
                                }
                                const turfPolygon = turf.polygon([
                                  polygonToConvert.map(point => [
                                    point.lng,
                                    point.lat
                                  ])
                                ]);
                                centroid = turf.centroid(turfPolygon).geometry
                                  .coordinates;
                              }

                              return (
                                <>
                                  {/* own Polygons List */}
                                  <Polygon
                                    key={polygonKey}
                                    paths={polygon.coordinates}
                                    editable={
                                      !draft_client_id &&
                                      index === selectedArea &&
                                      isHeadSales
                                    }
                                    options={{
                                      fillColor:
                                        !(isTSM || draft_client_id) &&
                                        index === selectedArea
                                          ? "darkgreen"
                                          : "blue",
                                      fillOpacity: 0.35,
                                      strokeColor: "#FF0000",
                                      strokeOpacity: 0.8,
                                      strokeWeight: 1,
                                      clickable: isHeadSales && !draft_client_id
                                    }}
                                    draggable={
                                      isHeadSales &&
                                      !draft_client_id &&
                                      index === selectedArea &&
                                      enableDragPolygon
                                    }
                                    onLoad={polygon => {
                                      if (!draft_client_id) {
                                        handlePolygonLoad(polygon, index);
                                      }
                                    }}
                                    onMouseUp={event => {
                                      if (!draft_client_id) {
                                        handlePolygonMouseUp(index, event);
                                      }
                                    }}
                                    onClick={e => {
                                      if (index === selectedArea) {
                                        onMapClick(e);
                                        return;
                                      }
                                      selectArea(index);
                                      // onMapClick
                                    }}
                                    onRightClick={(
                                      e: google.maps.MapMouseEvent
                                    ) => {
                                      if (e.latLng && isHeadSales) {
                                        setPolygonInfoWindowPosition({
                                          lat: e.latLng.lat(),
                                          lng: e.latLng.lng()
                                        });
                                        setInfoWindowPolygon(polygon);
                                      }
                                    }}
                                  />
                                  {polygonInfoWindowPosition &&
                                    infoWindowPolygon.id === polygon.id && (
                                      <PolygonInfoWindow
                                        position={polygonInfoWindowPosition}
                                        polygon={infoWindowPolygon}
                                        storeId={storeId}
                                        openDialog={openDialog}
                                        draftClientId={draft_client_id}
                                        isHeadSales={isHeadSales}
                                        setOpenDialog={setOpenDialog}
                                        selectStore={handleStoreChange}
                                        handleClose={handleClose}
                                        onCloseClick={() => {
                                          setPolygonInfoWindowPosition(null);
                                          setInfoWindowPolygon(null);
                                        }}
                                      />
                                    )}

                                  {/* Add a Marker at the centroid to display the index */}
                                  {/* {polygon.coordinates?.length > 2 &&
                                  index !== selectedArea && (
                                    <Marker
                                      key={`${index}-${Math.random()}`}
                                      position={{
                                        lat: centroid[1],
                                        lng: centroid[0]
                                      }}
                                      label={{
                                        text: `${index + 1}`,
                                        color: "white",
                                        fontSize: "4rem",
                                        fontWeight: "bold"
                                      }}
                                      icon={{
                                        path: google.maps.SymbolPath.CIRCLE,
                                        scale: 35,
                                        fillColor: "black",
                                        fillOpacity: 1,
                                        strokeWeight: 0
                                      }}
                                    />
                                  )} */}
                                  {/* Customer Points */}
                                  {enableCustomerHeatMap &&
                                    polygon.customers?.map((customer, i) => {
                                      const getDynamicRadius = () =>
                                        Math.min(
                                          2600,
                                          50 * Math.pow(2, 14 - zoomLevel)
                                        );
                                      return (
                                        <CustomerMarker
                                          marker={customer.coordinates}
                                          customer={customer}
                                          key={
                                            customer.coordinates.lat +
                                            customer.coordinates.lng +
                                            i
                                          }
                                          radius={getDynamicRadius()}
                                        />
                                      );
                                    })}
                                </>
                              );
                            }
                          })}

                        {draft_client_id &&
                          Array.isArray(draftPolygonsList) &&
                          draftPolygonsList.length > 0 &&
                          draftPolygonsList?.map((polygon, index) => {
                            const polygonKey = `${index}-${Math.random()}`;
                            let centroid = null;
                            if (polygon?.coordinates?.length > 2) {
                              const polygonToConvert = [...polygon.coordinates];
                              if (
                                polygonToConvert[0] !==
                                polygonToConvert[polygonToConvert.length - 1]
                              ) {
                                polygonToConvert.push(polygonToConvert[0]);
                              }
                              const turfPolygon = turf.polygon([
                                polygonToConvert.map(point => [
                                  point.lng,
                                  point.lat
                                ])
                              ]);
                              centroid = turf.centroid(turfPolygon).geometry
                                .coordinates;
                            }

                            return (
                              <>
                                {/* Draft Polygons List */}
                                <Polygon
                                  key={polygonKey}
                                  paths={polygon.coordinates}
                                  editable={Boolean(
                                    (draft_client_id &&
                                      draftApprovalStatus !==
                                        ApprovalStatusEnum.SENT_FOR_APPROVAL &&
                                      selectedArea === index) ||
                                      (isHeadSales && selectedArea === index)
                                  )}
                                  options={{
                                    fillColor: "yellow",
                                    // index === selectedArea
                                    //   ? "darkgreen"
                                    //   : "blue",
                                    fillOpacity: 0.35,
                                    strokeColor: "black",
                                    strokeOpacity: 0.8,
                                    strokeWeight: 1,
                                    clickable: Boolean(
                                      (draft_client_id &&
                                        draftApprovalStatus !==
                                          ApprovalStatusEnum.SENT_FOR_APPROVAL) ||
                                        isHeadSales
                                    ),
                                    zIndex: 10
                                  }}
                                  draggable={Boolean(
                                    draft_client_id &&
                                      index === selectedArea &&
                                      enableDragPolygon
                                  )}
                                  onLoad={polygon => {
                                    if (draft_client_id) {
                                      handlePolygonLoad(polygon, index);
                                    }
                                  }}
                                  onMouseUp={event => {
                                    if (draft_client_id) {
                                      handlePolygonMouseUp(index, event);
                                    }
                                  }}
                                  onClick={e => {
                                    if (index === selectedArea) {
                                      onMapClick(e);
                                      return;
                                    }
                                    selectArea(index);
                                    // onMapClick
                                  }}
                                  // onRightClick={(
                                  //   e: google.maps.MapMouseEvent
                                  // ) => {
                                  //   if (e.latLng && draft_client_id) {
                                  //     setPolygonInfoWindowPosition({
                                  //       lat: e.latLng.lat(),
                                  //       lng: e.latLng.lng()
                                  //     });
                                  //     setInfoWindowPolygon(polygon);
                                  //   }
                                  // }}
                                />
                                {/* {polygonInfoWindowPosition &&
                                  infoWindowPolygon.id === polygon.id && (
                                    <PolygonInfoWindow
                                      position={polygonInfoWindowPosition}
                                      polygon={infoWindowPolygon}
                                      storeId={storeId}
                                      openDialog={openDialog}
                                      setOpenDialog={setOpenDialog}
                                      selectStore={handleStoreChange}
                                      handleClose={handleClose}
                                      onCloseClick={() => {
                                        setPolygonInfoWindowPosition(null);
                                        setInfoWindowPolygon(null);
                                      }}
                                    />
                                  )} */}

                                {/* Add a Marker at the centroid to display the index */}
                                {/* {polygon.coordinates?.length > 2 &&
                                  index !== selectedArea && (
                                    <Marker
                                      key={`${index}-${Math.random()}`}
                                      position={{
                                        lat: centroid[1],
                                        lng: centroid[0]
                                      }}
                                      label={{
                                        text: `${index + 1}`,
                                        color: "white",
                                        fontSize: "4rem",
                                        fontWeight: "bold"
                                      }}
                                      icon={{
                                        path: google.maps.SymbolPath.CIRCLE,
                                        scale: 35,
                                        fillColor: "black",
                                        fillOpacity: 1,
                                        strokeWeight: 0
                                      }}
                                    />
                                  )} */}
                                {/* Customer Points */}
                                {enableCustomerHeatMap &&
                                  polygon.customers?.map((customer, i) => {
                                    const getDynamicRadius = () =>
                                      Math.min(
                                        2600,
                                        50 * Math.pow(2, 14 - zoomLevel)
                                      );
                                    return (
                                      <CustomerMarker
                                        marker={customer.coordinates}
                                        customer={customer}
                                        key={
                                          customer.coordinates.lat +
                                          customer.coordinates.lng +
                                          i
                                        }
                                        radius={getDynamicRadius()}
                                      />
                                    );
                                  })}
                              </>
                            );
                          })}
                        {Array.isArray(restPolygonsList) &&
                          restPolygonsList.length > 0 &&
                          restPolygonsList?.map((polygon, index) => (
                            // restlist polygons
                            <>
                              <Polygon
                                key={index}
                                paths={polygon.coordinates}
                                options={{
                                  fillColor: "red",
                                  fillOpacity: 0.2,
                                  strokeColor: "#FF0000",
                                  strokeOpacity: 0.8,
                                  strokeWeight: 1
                                }}
                                onClick={e => {
                                  if (isHeadSales) {
                                    onMapClick(e);
                                  }
                                }}
                                onRightClick={(
                                  e: google.maps.MapMouseEvent
                                ) => {
                                  if (e.latLng) {
                                    setPolygonInfoWindowPosition({
                                      lat: e.latLng.lat(),
                                      lng: e.latLng.lng()
                                    });
                                    setInfoWindowPolygon(polygon);
                                  }
                                }}
                              />
                              {enableCustomerHeatMap &&
                                polygon.customers?.map((customer, i) => {
                                  const getDynamicRadius = () =>
                                    Math.min(
                                      2600,
                                      50 * Math.pow(2, 14 - zoomLevel)
                                    );
                                  return (
                                    <CustomerMarker
                                      marker={customer.coordinates}
                                      customer={customer}
                                      key={
                                        customer.coordinates.lat +
                                        customer.coordinates.lng +
                                        i
                                      }
                                      radius={getDynamicRadius()}
                                    />
                                  );
                                })}
                              {polygonInfoWindowPosition &&
                                infoWindowPolygon.id === polygon.id && (
                                  <PolygonInfoWindow
                                    position={polygonInfoWindowPosition}
                                    polygon={infoWindowPolygon}
                                    handleClose={handleClose}
                                    selectStore={handleStoreChange}
                                    openDialog={openDialog}
                                    isHeadSales={isHeadSales}
                                    draftClientId={draft_client_id}
                                    setOpenDialog={setOpenDialog}
                                    storeId={storeId}
                                    onCloseClick={() => {
                                      setPolygonInfoWindowPosition(null);
                                      setInfoWindowPolygon(null);
                                    }}
                                  />
                                )}
                            </>
                          ))}

                        {enableCustomerHeatMap &&
                          unassignedCustomerListData?.customersUnassignedStore.edges?.map(
                            (customer, i) => {
                              const getDynamicRadius = () =>
                                Math.min(
                                  2600,
                                  50 * Math.pow(2, 14 - zoomLevel)
                                );
                              if (
                                !customer.node?.coordinates ||
                                customer.node.coordinates.lat === null ||
                                customer.node.coordinates.lng === null
                              ) {
                                return null;
                              }

                              const validCoordinates = omit(
                                customer.node.coordinates,
                                "__typename"
                              );

                              return (
                                <CustomerMarker
                                  marker={validCoordinates}
                                  customer={customer.node}
                                  key={i + Math.random()}
                                  radius={getDynamicRadius()}
                                />
                              );
                            }
                          )}
                        {searchMarkerPosition && (
                          <Marker position={searchMarkerPosition} />
                        )}
                      </GoogleMap>
                      <Drawer
                        open={
                          openDialog.dialog === "exportCustomer" &&
                          conflictMessages.some(message => message?.store)
                            ? true
                            : false
                        }
                        onClose={() => setConflictMessages([])}
                        container={mapContainerParentRef.current}
                        variant="temporary"
                        anchor="left"
                        disablePortal
                        keepMounted
                        hideBackdrop
                        disableEnforceFocus
                        ModalProps={{
                          container: mapContainerParentRef.current,
                          disablePortal: true,
                          keepMounted: true
                        }}
                        BackdropProps={{
                          sx: {
                            backgroundColor: "transparent",
                            pointerEvents: "none",
                            position: "absolute"
                          }
                        }}
                        PaperProps={{
                          sx: {
                            position: "absolute",
                            // zIndex: 1301,
                            pointerEvents: "auto",
                            backgroundColor: "#FEF7ED",
                            maxWidth: "15rem",
                            zIndex: 1240
                          }
                        }}
                        sx={{
                          position: "absolute",
                          pointerEvents: "none",
                          zIndex: 1240,
                          display: { xs: "none", md: "block" }
                        }}
                      >
                        <Box p={1}>
                          {conflictMessages
                            .map((message, index) => {
                              const formatAddress = (address?: any) => {
                                if (!address || typeof address !== "object") {
                                  return "No address available";
                                }
                                const parts = [
                                  address.streetAddress1,
                                  address.streetAddress2,
                                  address.companyName,
                                  address.cityArea,
                                  address.city,
                                  address.countryArea,
                                  address.postalCode
                                ].filter(
                                  part =>
                                    !!part &&
                                    typeof part === "string" &&
                                    part.trim() !== ""
                                );
                                return parts.length
                                  ? parts.join(", ")
                                  : "No address available";
                              };
                              if (
                                message.store?.clientCode &&
                                message.store?.clientName
                              ) {
                                return (
                                  <Box key={index}>
                                    <Box
                                      sx={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                        p: 1
                                      }}
                                    >
                                      <Box>
                                        <Typography
                                          variant="h6"
                                          sx={{
                                            color: "#e26d39",
                                            fontWeight: 600,
                                            fontFamily: "Inter"
                                          }}
                                        >
                                          {message.store?.clientCode ||
                                            "No Store Code Found"}
                                        </Typography>
                                        <Typography
                                          variant="body1"
                                          fontWeight="500"
                                          fontFamily={"Inter"}
                                        >
                                          {message.store?.clientName ||
                                            "Store Name Not Found"}
                                        </Typography>
                                        <Typography
                                          variant="body2"
                                          color="text.secondary"
                                          fontFamily={"Inter"}
                                        >
                                          {formatAddress(
                                            message.store?.storeAddress
                                          )}
                                        </Typography>
                                      </Box>
                                      {/* <IconButton size="small">
                                        <CaretRight size={25} color="#e26d39" />
                                      </IconButton> */}
                                    </Box>
                                    {index < stores.length - 1 && (
                                      <Divider
                                        sx={{
                                          borderColor: "#e26d39",
                                          borderBottomWidth: 1,
                                          opacity: 0.8
                                        }}
                                      />
                                    )}
                                  </Box>
                                );
                              }
                            })
                            .filter(Boolean)}
                        </Box>
                        {/* <Button onClick={() => setIsConflictDrawerOpen(false)}>
                          Close
                        </Button> */}
                      </Drawer>

                      <StoreProfileActions
                        openDialog={openDialog}
                        setOpenDialog={setOpenDialog}
                        handleClose={handleClose}
                        refetch={refetch}
                        container={mapContainerRef.current}
                        disablePortal
                        BackdropProps={{
                          sx: {
                            position: "absolute"
                            // zIndex: 1200
                          }
                        }}
                        PaperProps={{
                          sx: {
                            position: "absolute",
                            zIndex: 1210
                          }
                        }}
                        sx={{ position: "absolute", zIndex: 1210 }}
                      />
                      <StoreProfileContainerActions
                        openMapContainerDialog={openMapContainerDialog}
                        setOpenMapContainerDialog={setOpenMapContainerDialog}
                        handleClose={handleContainerDialogClose}
                        refetch={refetch}
                      />
                      <Button sx={{ display: "none" }}>Test Button</Button>
                      <Box
                        className={classes.buttonContainer}
                        ref={controlDivRef}
                        sx={{
                          display:
                            (isTSM && !draft_client_id) ||
                            (isTSM &&
                              draftApprovalStatus ===
                                ApprovalStatusEnum.SENT_FOR_APPROVAL)
                              ? "none"
                              : { md: "flex", xs: "none" },
                          pb: 4,
                          width: "100%",
                          pointerEvents: "none"
                        }}
                      >
                        <MapButtonMui
                          buttonType={
                            undoStack.length === 0 ? "secondary" : "tertiary"
                          }
                          // className={classes.icon}
                          data-test="undo-polygon"
                          onClick={undo}
                          aria-label="Undo"
                          disabled={undoStack.length === 0}
                          sx={{
                            pointerEvents: "auto !important"
                          }}
                        >
                          <Tooltip title="Undo">
                            <ArrowCounterClockwise size={20} />
                          </Tooltip>
                        </MapButtonMui>

                        <MapButtonMui
                          buttonType={
                            redoStack.length === 0 ? "secondary" : "tertiary"
                          }
                          // className={classes.icon}
                          data-test="redo-polygon"
                          onClick={redo}
                          aria-label="Redo"
                          disabled={redoStack.length === 0}
                          sx={{
                            pointerEvents: "auto !important"
                          }}
                        >
                          <Tooltip title="Redo">
                            <ArrowClockwise size={20} />
                          </Tooltip>
                        </MapButtonMui>
                        <MapButtonMui
                          iconProps={{
                            icon: (
                              <Box
                                height={"1.3rem"}
                                width={"1.3rem"}
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  pointerEvents: "auto !important"
                                }}
                              >
                                <AdjoinAreaSvg
                                  fill={
                                    selectedArea === null ||
                                    !(isTSM || draft_client_id
                                      ? draftPolygonsList[selectedArea]
                                          ?.coordinates
                                      : ownPolygonsList[selectedArea]
                                          ?.coordinates) ||
                                    (isTSM || draft_client_id
                                      ? draftPolygonsList[selectedArea]
                                          ?.coordinates?.length < 3
                                      : ownPolygonsList[selectedArea]
                                          ?.coordinates?.length < 3)
                                      ? "black"
                                      : "white"
                                  }
                                />
                              </Box>
                            )
                          }}
                          buttonType={
                            selectedArea === null ||
                            !(isTSM || draft_client_id
                              ? draftPolygonsList[selectedArea]?.coordinates
                              : ownPolygonsList[selectedArea]?.coordinates) ||
                            (isTSM || draft_client_id
                              ? draftPolygonsList[selectedArea]?.coordinates
                                  ?.length < 3
                              : ownPolygonsList[selectedArea]?.coordinates
                                  ?.length < 3)
                              ? "secondary"
                              : "primary"
                          }
                          onClick={() => {
                            setOpenDialog({
                              enable: true,
                              dialog: "confirmation",
                              submit: () => {
                                adjoinPolygon();
                              },
                              closeDialog: handleClose,
                              message: "Do you want to adjoin the area?"
                            });
                          }}
                          disabled={
                            selectedArea === null ||
                            !(isTSM || draft_client_id
                              ? draftPolygonsList[selectedArea]?.coordinates
                              : ownPolygonsList[selectedArea]?.coordinates) ||
                            (isTSM || draft_client_id
                              ? draftPolygonsList[selectedArea]?.coordinates
                                  ?.length < 3
                              : ownPolygonsList[selectedArea]?.coordinates
                                  ?.length < 3)
                          }
                          sx={{ pointerEvents: "auto !important" }}
                        >
                          Adjoin under 200m
                        </MapButtonMui>

                        <MapButtonMui
                          buttonType={
                            selectedArea === null ? "secondary" : "primary"
                          }
                          iconProps={{
                            icon: (
                              <Box
                                height={"1.3rem"}
                                width={"1.3rem"}
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center"
                                }}
                              >
                                <Prohibit
                                  style={{ width: "100%", height: "100%" }}
                                  color={
                                    selectedArea === null ? "black" : "white"
                                  }
                                />
                              </Box>
                            )
                          }}
                          onClick={() => {
                            setOpenDialog({
                              enable: true,
                              dialog: "confirmation",
                              submit: resetPolygon,
                              closeDialog: handleClose,
                              message:
                                "Do you want to discard the area changes?"
                            });
                          }}
                          disabled={selectedArea === null}
                          sx={{ pointerEvents: "auto !important" }}
                        >
                          Discard Changes
                        </MapButtonMui>
                        <MapButtonMui
                          buttonType={
                            selectedArea === null ? "secondary" : "primary"
                          }
                          iconProps={{
                            icon: (
                              <Box
                                height={"1.3rem"}
                                width={"1.3rem"}
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center"
                                }}
                              >
                                <Trash
                                  style={{ width: "100%", height: "100%" }}
                                  color={
                                    selectedArea === null ? "black" : "white"
                                  }
                                />
                              </Box>
                            )
                          }}
                          onClick={() =>
                            setOpenDialog({
                              enable: true,
                              dialog: "confirmation",
                              submit: async () => {
                                await deleteSelectedPolygon();
                                if (
                                  isTSM || draft_client_id
                                    ? draftPolygonsList[selectedArea]?.id
                                    : ownPolygonsList[selectedArea]?.id
                                ) {
                                  await handleTerritoryUpdate(storeId.id);
                                  refetch();
                                }
                                handleClose();
                              },
                              closeDialog: () => {
                                // refetch();
                                handleClose();
                              },
                              message: "Do you want to delete the area?"
                            })
                          }
                          disabled={selectedArea === null}
                          sx={{
                            backgroundColor:
                              selectedArea === null ? "white" : "#ED3939",
                            pointerEvents: "auto !important"
                          }}
                        >
                          Delete Selected Area
                        </MapButtonMui>
                        <MapButtonMui
                          buttonType={
                            selectedArea === null ||
                            (isTSM || draft_client_id
                              ? draftPolygonsList[selectedArea]?.coordinates
                                  ?.length < 3
                              : ownPolygonsList[selectedArea]?.coordinates
                                  ?.length < 3)
                              ? "secondary"
                              : "primary"
                          }
                          iconProps={{
                            icon: (
                              <Box
                                height={"1.3rem"}
                                width={"1.3rem"}
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center"
                                }}
                              >
                                <DragAreaSvg
                                  fill={
                                    selectedArea === null ||
                                    (isTSM || draft_client_id
                                      ? draftPolygonsList[selectedArea]
                                          ?.coordinates?.length < 3
                                      : ownPolygonsList[selectedArea]
                                          ?.coordinates?.length < 3)
                                      ? "black"
                                      : "white"
                                  }
                                />
                              </Box>
                            )
                          }}
                          sx={{
                            width: "12rem",
                            pointerEvents: "auto !important"
                          }}
                          onClick={() =>
                            setEnableDragPolygon(prevState => !prevState)
                          }
                          disabled={
                            selectedArea === null ||
                            (isTSM || draft_client_id
                              ? draftPolygonsList[selectedArea]?.coordinates
                                  ?.length < 3
                              : ownPolygonsList[selectedArea]?.coordinates
                                  ?.length < 3)
                          }
                        >
                          {!enableDragPolygon
                            ? "Enable Area Dragging"
                            : "Disable Area Dragging"}
                        </MapButtonMui>
                        {/* <ButtonMui
                  buttonType={
                    selectedArea === null || dividingLine === null
                      ? "secondary"
                      : "primary"
                  }
                  className={classes.saveBtn}
                  disableRipple={selectedArea === null || dividingLine === null}
                  sx={{
                    color:
                      selectedArea === null || dividingLine === null
                        ? "#A3A5A9"
                        : "white",
                    cursor:
                      selectedArea === null || dividingLine === null
                        ? "unset"
                        : "pointer"
                  }}
                  onClick={() => {}}
                >
                  Divide Area
                </ButtonMui> */}
                        <MapButtonMui
                          buttonType={
                            !edited ||
                            selectedArea === null ||
                            (draft_client_id
                              ? draftPolygonsList[selectedArea]?.coordinates
                                  ?.length < 3
                              : ownPolygonsList[selectedArea]?.coordinates
                                  ?.length < 3)
                              ? "secondary"
                              : "primary"
                          }
                          iconProps={{
                            icon: (
                              <Box
                                height={"1.3rem"}
                                width={"1.3rem"}
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center"
                                }}
                              >
                                {(draft_client_id ? (
                                  draftPolygonsList[selectedArea]?.id
                                ) : (
                                  ownPolygonsList[selectedArea]?.id
                                )) ? (
                                  <GitBranch
                                    style={{ width: "100%", height: "100%" }}
                                    color={
                                      !edited ||
                                      selectedArea === null ||
                                      (isTSM || draft_client_id
                                        ? draftPolygonsList[selectedArea]
                                            ?.coordinates?.length < 3
                                        : ownPolygonsList[selectedArea]
                                            ?.coordinates?.length < 3)
                                        ? "black"
                                        : "white"
                                    }
                                  />
                                ) : (
                                  <FloppyDiskBack
                                    style={{ width: "100%", height: "100%" }}
                                    color={
                                      !edited ||
                                      selectedArea === null ||
                                      (draft_client_id
                                        ? draftPolygonsList[selectedArea]
                                            ?.coordinates?.length < 3
                                        : ownPolygonsList[selectedArea]
                                            ?.coordinates?.length < 3)
                                        ? "black"
                                        : "white"
                                    }
                                  />
                                )}
                              </Box>
                            )
                          }}
                          disabled={
                            !edited ||
                            selectedArea === null ||
                            (draft_client_id
                              ? draftPolygonsList[selectedArea]?.coordinates
                                  ?.length < 3
                              : ownPolygonsList[selectedArea]?.coordinates
                                  ?.length < 3)
                          }
                          className={classes.saveBtn}
                          onClick={savePolygon}
                          sx={{ pointerEvents: "auto !important" }}
                        >
                          {(draft_client_id
                          ? draftPolygonsList[selectedArea]?.id
                          : ownPolygonsList[selectedArea]?.id)
                            ? "Update Area"
                            : "Save Area"}
                        </MapButtonMui>

                        <MapButtonMui
                          buttonType={
                            selectedArea === null ? "primary" : "secondary"
                          }
                          iconProps={{
                            icon: (
                              <Box
                                height={"1.3rem"}
                                width={"1.3rem"}
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center"
                                }}
                              >
                                <DrawShapeSvg
                                  fill={
                                    selectedArea !== null ? "black" : "white"
                                  }
                                />
                              </Box>
                            )
                          }}
                          disabled={selectedArea !== null ? true : false}
                          onClick={createNewPolygon}
                          className={classes.saveBtn}
                          sx={{ pointerEvents: "auto !important" }}
                        >
                          Draw Shape
                        </MapButtonMui>
                      </Box>
                      <Box
                        ref={snackbarRef}
                        sx={{
                          pointerEvents: "none",
                          width: "60%",
                          mt: 1
                        }}
                      >
                        {/* <Fade in={snackbarOpen.enable} timeout={100}>
                          <Alert
                            severity="info"
                            variant="outlined"
                            icon={false}
                            sx={{
                              backgroundColor: "#fff8f1",
                              border: "1px solid #f57c00",
                              color: "#333",
                              padding: "6px 12px",
                              display: "flex",
                              alignItems: "center",
                              borderRadius: "8px",
                              boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
                              minWidth: "300px"
                            }}
                            action={
                              <IconButton
                                size="small"
                                onClick={() =>
                                  setSnackbarOpen({
                                    enable: false,
                                    notification: ""
                                  })
                                }
                                sx={{ color: "#666", pointerEvents: "auto" }}
                              >
                                <X size={20} weight="bold" />
                              </IconButton>
                            }
                          >
                            <strong
                              style={{ color: "#f57c00", marginRight: 4 }}
                            >
                              Note :
                            </strong>
                            {snackbarOpen.notification ||
                              "Please refresh the browser"}
                          </Alert>
                        </Fade> */}
                        <Fade in={snackbarOpen.enable} timeout={10}>
                          {(() => {
                            const {
                              severity,
                              sx,
                              label,
                              labelColor
                            } = getAlertStyle(snackbarOpen.type || "note");
                            return (
                              <Alert
                                severity={severity}
                                variant="outlined"
                                icon={false}
                                sx={sx}
                                action={
                                  <IconButton
                                    size="small"
                                    onClick={() =>
                                      setSnackbarOpen({
                                        enable: false,
                                        notification: "",
                                        type: "note"
                                      })
                                    }
                                    sx={{
                                      color: "#666",
                                      pointerEvents: "auto"
                                    }}
                                  >
                                    <X size={20} weight="bold" />
                                  </IconButton>
                                }
                              >
                                <strong
                                  style={{ color: labelColor, marginRight: 4 }}
                                >
                                  {label}
                                </strong>
                                {snackbarOpen.notification ||
                                  "Please refresh the browser"}
                              </Alert>
                            );
                          })()}
                        </Fade>
                        {/* <Snackbar
                          open={snackbarOpen}
                          autoHideDuration={10000}
                          onClose={() => setSnackbarOpen(false)}
                          // anchorOrigin={{
                          //   vertical: "top",
                          //   horizontal: "center"
                          // }}
                        >
                          <Alert
                            variant="outlined"
                            severity="info"
                            icon={false}
                            onClose={() => setSnackbarOpen(false)}
                            sx={{
                              backgroundColor: "#fff8f1",
                              border: "1px solid #f57c00",
                              color: "#333",
                              padding: "6px 12px",
                              display: "flex",
                              alignItems: "center",
                              borderRadius: "8px"
                            }}
                            action={
                              <IconButton
                                size="small"
                                onClick={() => setSnackbarOpen(false)}
                                sx={{ color: "#666" }}
                              >
                                <X size={20} weight="bold" />
                              </IconButton>
                            }
                          >
                            <strong
                              style={{ color: "#f57c00", marginRight: 4 }}
                            >
                              Note :
                            </strong>
                            Now you can Update our boundaries
                          </Alert>
                        </Snackbar> */}
                      </Box>
                    </Box>
                    {/* onClick={() => setIsConflictDrawerOpen(true)}>
                      Open Drawer
                    < */}
                    <Box
                      sx={{
                        width: "100%",
                        py: 2,
                        display:
                          isTSM &&
                          draftApprovalStatus !==
                            ApprovalStatusEnum.SENT_FOR_APPROVAL &&
                          draft_client_id
                            ? "flex"
                            : isHeadSales &&
                              draft_client_id &&
                              draftApprovalStatus ===
                                ApprovalStatusEnum.SENT_FOR_APPROVAL
                            ? "flex"
                            : "none",
                        justifyContent: "flex-end",
                        gap: 2
                      }}
                    >
                      <MapButtonMui
                        sx={{
                          minHeight: "3rem",
                          minWidth: "5rem",
                          fontSize: 16
                        }}
                        buttonType={
                          edited || openDialog.enable ? "secondary" : "primary"
                        }
                        disabled={edited || openDialog.enable}
                        onClick={() => {
                          if (
                            isTSM &&
                            draftApprovalStatus !==
                              ApprovalStatusEnum.SENT_FOR_APPROVAL &&
                            draft_client_id
                          ) {
                            setOpenMapContainerDialog({
                              enable: true,
                              dialog: "confirmation",
                              submit: async () => {
                                await updateStoreTerritory({
                                  variables: {
                                    id: storeId.draftTerritory.id,
                                    input: {
                                      storeId:
                                        storeId.draftTerritory.store[0].id,
                                      approvalStatus:
                                        ApprovalStatusEnum.SENT_FOR_APPROVAL
                                    }
                                  }
                                });
                              },
                              closeDialog: handleContainerDialogClose,
                              message:
                                "Are you sure want to send the draft for approval?",
                              props: { loading: updateStoreTerritoryLoading }
                            });
                          } else if (
                            isHeadSales &&
                            draftApprovalStatus ===
                              ApprovalStatusEnum.SENT_FOR_APPROVAL &&
                            draft_client_id &&
                            !openDialog.enable
                          ) {
                            setOpenMapContainerDialog({
                              enable: true,
                              dialog: "confirmation",
                              submit: async () => {
                                await handleApproveDraftTerritory();
                              },
                              closeDialog: handleContainerDialogClose,
                              message:
                                "Are you sure want to approve the draft?",
                              props: { loading: approveDraftTerritoryLoading }
                            });
                          }
                        }}
                      >
                        {isHeadSales &&
                        draftApprovalStatus ===
                          ApprovalStatusEnum.SENT_FOR_APPROVAL &&
                        draft_client_id
                          ? "Approve Draft"
                          : isTSM &&
                            draftApprovalStatus !==
                              ApprovalStatusEnum.SENT_FOR_APPROVAL &&
                            draft_client_id
                          ? "Send for Approval"
                          : null}
                      </MapButtonMui>
                    </Box>
                  </Box>
                ) : (
                  <SpinnerGap color="inherit" />
                )}
              </CardContent>
            </Card>
          ) : (
            <Box
              sx={{
                height: "20rem",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "column",
                gap: "1rem"
              }}
            >
              <Box
                sx={{
                  height: "10rem",
                  width: "10rem",
                  backgroundColor: "#F1F1F4",
                  display: "flex",
                  borderRadius: "100%",
                  justifyContent: "center",
                  alignItems: "center"
                }}
              >
                <img src={NotFoundIcon} />
              </Box>
              <Typography variant="h5" color="textSecondary">
                Nothing to See here.
              </Typography>
            </Box>
          )}
        </>
      )}
    </>
  );
};

export default StoreProfile;
