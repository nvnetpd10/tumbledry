import React from "react";
import { useTerritoryEventQuery } from "../queries";
import { parseJson } from "@saleor/misc";
import useNotifier from "@saleor/hooks/useNotifier";
import LoginLoading from "@saleor/auth/components/LoginLoading/LoginLoading";

import { useIntl } from "react-intl";
import {
  DrawingManager,
  GoogleMap,
  Marker,
  Polygon
} from "@react-google-maps/api";
import { useGoogleMaps } from "@saleor/components/GoogleMapsProvider/GoogleMapsProvider";
import {
  Box,
  Card,
  CardContent,
  Divider,
  Stack,
  Typography
} from "@mui/material";
import { ArrowFatLeft, Notebook, SpinnerGap } from "@phosphor-icons/react";
import * as turf from "@turf/turf";
import { useHistory } from "react-router";
import ButtonMui from "@saleor/components/ButtonMui";
import { cloneDeep } from "lodash";
import StoreProfileHistoryActions from "./StoreProfileHistoryActions";
import NotFound from "@saleor/NotFound";

const containerStyle = {
  height: "35rem"
};

const StoreProfileHistory = ({ eventId }) => {
  const [newPolygons, setNewPolygons] = React.useState([]);
  const [oldPolygons, setOldPolygons] = React.useState([]);
  const [store, setStore] = React.useState(null);
  const notify = useNotifier();
  const intl = useIntl();
  const { isLoaded } = useGoogleMaps();
  const [center, setCenter] = React.useState({ lat: 20, lng: 70 });
  const mapRef = React.useRef(null);
  const [zoomLevel, setZoomLevel] = React.useState(10);
  const mapContainerRef = React.useRef(null);
  const [selectedArea, setSelectedArea] = React.useState<number | null>(null);
  const navigate = useHistory();
  const controlDivRef = React.useRef();
  const [openDialog, setOpenDialog] = React.useState({
    enable: false,
    submit: () => {},
    dialog: null,
    closeDialog: () => {},
    props: {
      eventId: null
    }
  });
  const toTitleCase = (str: string = "") =>
    str
      .toLowerCase()
      .split("_")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  const {
    data: territoryEventData,
    loading: territoryEventDataLoading,
    error: territoryEventError,
    refetch
  } = useTerritoryEventQuery({
    displayLoader: true,
    variables: { id: eventId },
    skip: !eventId,
    onCompleted: data => {
      const errors = data?.territoryEvent?.territoryEventErrors;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "Event Fetch Error",
            description: territoryEventError,
            id: "event_fetch_fail"
          })
        });
        return;
      }

      const newPolyJson = parseJson(data?.territoryEvent?.newPolygons);
      const oldPolyJson = parseJson(data?.territoryEvent?.oldPolygons);
      // Handle case where polygons are not valid arrays
      const isValidPolygonArray = arr =>
        Array.isArray(arr) &&
        arr.every(
          polygon =>
            polygon?.coordinates?.length >= 3 &&
            polygon.coordinates.every(
              coord => coord.latitude && coord.longitude
            )
        );
      try {
        if (isValidPolygonArray(newPolyJson)) {
          setNewPolygons(
            newPolyJson.map(polygon => ({
              ...polygon,
              coordinates: polygon.coordinates.map(coord => ({
                lat: coord.latitude,
                lng: coord.longitude
              }))
            }))
          );
        } else {
          setNewPolygons([]);
          // throw new Error("Invalid newPolygons data");
        }

        if (isValidPolygonArray(oldPolyJson)) {
          setOldPolygons(
            oldPolyJson.map(polygon => ({
              ...polygon,
              coordinates: polygon.coordinates.map(coord => ({
                lat: coord.latitude,
                lng: coord.longitude
              }))
            }))
          );
        } else {
          setOldPolygons([]);
          // throw new Error("Invalid oldPolygons data");
        }
        const store = data?.territoryEvent?.territory?.store[0];
        setStore(store);
      } catch (err) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "Event Fetch Error",
            description: territoryEventError,
            id: "event_fetch_fail"
          })
        });
      }
    },
    onError: err => {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Event Fetch Error",
          description: err,
          id: "event_fetch_fail"
        })
      });
    }
  });

  const handleClose = () => {
    setOpenDialog({
      enable: false,
      submit: () => {},
      dialog: null,
      closeDialog: () => {},
      props: {
        eventId: null
      }
    });
  };

  const updateCenter = index => {
    const selectedPolygon = cloneDeep(newPolygons[index]);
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

  React.useEffect(() => {
    const getFirstValidPolygon = polygons => {
      if (!Array.isArray(polygons) || polygons.length === 0) return null;

      const coords = polygons[0]?.coordinates;
      if (
        !Array.isArray(coords) ||
        coords.length < 3 ||
        !coords.every(
          p => typeof p.lat === "number" && typeof p.lng === "number"
        )
      ) {
        return null;
      }

      try {
        if (
          coords[0].lat !== coords[coords.length - 1].lat ||
          coords[0].lng !== coords[coords.length - 1].lng
        ) {
          coords.push(coords[0]);
        }
        const turfPoly = turf.polygon([coords.map(p => [p.lng, p.lat])]);
        const [lng, lat] = turf.centroid(turfPoly).geometry.coordinates;
        return { lat: lat || 20, lng: lng || 78 };
      } catch (err) {
        console.error("Turf error:", err);
        return null;
      }
    };

    const center = getFirstValidPolygon(newPolygons) ||
      getFirstValidPolygon(oldPolygons) || { lat: 20, lng: 78 };
    setCenter(center);
  }, [newPolygons, oldPolygons]);

  const onLoad = React.useCallback(function callback(map) {
    mapRef.current = map;
    // const bounds = new window.google.maps.LatLngBounds(center);
    map.setZoom(zoomLevel);
    // Clear old controls first
    mapRef.current.controls[google.maps.ControlPosition.TOP_CENTER].push(
      controlDivRef.current
    );
  }, []);

  const onUnmount = React.useCallback(function callback(map) {
    mapRef.current = null;
  }, []);

  const scrollMapToCenter = () => {
    mapContainerRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  };

  const handleZoomChanged = () => {
    if (mapRef.current) {
      setZoomLevel(mapRef.current.getZoom());
    }
  };

  const selectArea = areaIndex => {
    const isSameArea = selectedArea === areaIndex;
    setSelectedArea(isSameArea ? null : areaIndex);
    scrollMapToCenter();
    updateCenter(areaIndex);
  };

  return (
    <>
      {territoryEventError ? (
        <NotFound />
      ) : territoryEventDataLoading ? (
        <LoginLoading />
      ) : (
        <Stack spacing={2}>
          {store && (
            <>
              <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}>
                <ButtonMui
                  buttonType="primary"
                  onClick={() =>
                    navigate.push(
                      `/store-management/territory-map/history?client_id=${store.id}`
                    )
                  }
                  startIcon={
                    <ArrowFatLeft size={18} fill="white" weight="fill" />
                  }
                >
                  Go Back
                </ButtonMui>
                <ButtonMui
                  buttonType="primary"
                  onClick={() =>
                    setOpenDialog({
                      enable: true,
                      submit: () => {},
                      dialog: "customerLog",
                      closeDialog: handleClose,
                      props: {
                        eventId
                      }
                    })
                  }
                  startIcon={<Notebook size={19} weight="fill" fill="white" />}
                >
                  Customer Logs
                </ButtonMui>
              </Box>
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
                  <Typography variant="h6">
                    Store:{" "}
                    {`${
                      store?.clientCode ? `${store?.clientCode}- ` : ""
                    } ${store?.clientName || ""}`}
                    <Typography component={"span"} variant="h6" color={"green"}>
                      {" "}
                      ({toTitleCase(territoryEventData?.territoryEvent?.type)})
                    </Typography>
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
                    {newPolygons?.map((polygon, index) => {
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
                    })}
                  </Box>
                </Box>
                <Divider />
                <CardContent>
                  {isLoaded ? (
                    <Box ref={mapContainerRef}>
                      <GoogleMap
                        mapContainerStyle={containerStyle}
                        center={center}
                        onLoad={onLoad}
                        onUnmount={onUnmount}
                        onClick={e => {
                          scrollMapToCenter();
                        }}
                        onZoomChanged={handleZoomChanged}
                        options={{
                          gestureHandling: "greedy",
                          draggableCursor: "default", // Change cursor,
                          fullscreenControl: false
                        }}
                      >
                        {Array.isArray(newPolygons) &&
                          newPolygons.length > 0 &&
                          newPolygons?.map((polygon, index) => {
                            const polygonKey = `${index}-${Math.random()}`;
                            return (
                              <>
                                {/* own Polygons List */}
                                <Polygon
                                  key={polygonKey}
                                  paths={polygon.coordinates}
                                  options={{
                                    fillColor: "blue",
                                    fillOpacity: 0.35,
                                    strokeColor: "#FF0000",
                                    strokeOpacity: 0.8,
                                    strokeWeight: 1,
                                    zIndex: 20
                                  }}
                                  onClick={e => {
                                    selectArea(index);
                                    // onMapClick
                                  }}
                                />
                              </>
                            );
                          })}

                        {Array.isArray(oldPolygons) &&
                          oldPolygons.length > 0 &&
                          oldPolygons?.map((polygon, index) => (
                            // restlist polygons
                            <>
                              <Polygon
                                key={index}
                                paths={polygon.coordinates}
                                options={{
                                  fillColor: "black",
                                  fillOpacity: 0.5,
                                  strokeColor: "black",
                                  strokeOpacity: 0.8,
                                  strokeWeight: 1,
                                  zIndex: 10
                                }}
                              />
                            </>
                          ))}
                      </GoogleMap>
                      <Box
                        ref={controlDivRef}
                        sx={{
                          display: "flex",
                          width: "100%",
                          pointerEvents: "none",
                          justifyContent: "center",
                          gap: 2,
                          mt: 2
                        }}
                      >
                        <Box
                          sx={{ display: "flex", gap: 1, alignItems: "center" }}
                        >
                          <Box
                            sx={{
                              width: "1rem",
                              height: "1rem",
                              backgroundColor: "#7B7B7B",
                              opacity: 0.95
                            }}
                          ></Box>
                          <Typography variant="subtitle2">
                            Previous Area
                          </Typography>
                        </Box>
                        <Box
                          sx={{ display: "flex", gap: 1, alignItems: "center" }}
                        >
                          <Box
                            sx={{
                              width: "1rem",
                              height: "1rem",
                              backgroundColor: "#A1A1FC",
                              opacity: 0.95
                            }}
                          ></Box>
                          <Typography variant="subtitle2">New Area</Typography>
                        </Box>
                        <Box
                          sx={{ display: "flex", gap: 1, alignItems: "center" }}
                        >
                          <Box
                            sx={{
                              width: "1rem",
                              height: "1rem",
                              backgroundColor: "#5050AC",
                              opacity: 0.95
                            }}
                          ></Box>
                          <Typography variant="subtitle2">
                            Overlapped New and Previous Area
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                  ) : (
                    <SpinnerGap color="inherit" />
                  )}
                </CardContent>
              </Card>
              <StoreProfileHistoryActions
                openDialog={openDialog}
                setOpenDialog={setOpenDialog}
                handleClose={handleClose}
                refetch={refetch}
              />
            </>
          )}
        </Stack>
      )}
    </>
  );
};

export default StoreProfileHistory;
