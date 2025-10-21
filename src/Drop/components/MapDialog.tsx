import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  styled
} from "@mui/material";
import { X } from "@phosphor-icons/react";
import { GoogleMap } from "@react-google-maps/api";
import { useGoogleMaps } from "@saleor/components/GoogleMapsProvider/GoogleMapsProvider";
import React from "react";

import MarkerComponent from "./GoogleMapMarker";

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2)
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1)
  },
  "& .MuiDialog-paper": {
    width: "40rem",
    [theme.breakpoints.up("md")]: {
      minWidth: "30rem"
    }
  }
}));

const containerStyle = {
  width: "100%",
  height: "100%"
};

const center = {
  lat: -3.745,
  lng: -38.523
};

const MapContainer = ({ openMap, handleMapClose, name }) => {
  const { isLoaded } = useGoogleMaps();

  const [map, setMap] = React.useState(null);
  const [center, setCenter] = React.useState({ lat: 20, lng: 78 });

  const onLoad = React.useCallback(
    function callback(map) {
      // const bounds = new window.google.maps.LatLngBounds(center);
      map.setZoom(10);
      // map.fitBounds(bounds);
    },
    [center]
  );

  const onUnmount = React.useCallback(function callback(map) {
    setMap(null);
  }, []);

  return (
    <BootstrapDialog
      onClose={handleMapClose}
      aria-labelledby="map-dialog-container"
      open={openMap}
    >
      <DialogTitle
        variant="h6"
        sx={{ m: 0, pb: 0, color: "orange", fontWeight: "bold" }}
        id="map-dialog-title"
      >
        Runner Name : {name}
      </DialogTitle>
      <IconButton
        aria-label="close"
        onClick={handleMapClose}
        sx={theme => ({
          position: "absolute",
          right: 8,
          top: 8,
          color: theme.palette.grey[500]
        })}
      >
        <X size={20} />
      </IconButton>
      <DialogContent
        sx={{
          position: "relative",
          width: "100%",
          height: "30rem"
        }}
      >
        {isLoaded ? (
          <GoogleMap
            mapContainerStyle={containerStyle}
            center={center}
            zoom={10}
            onLoad={onLoad}
            onUnmount={onUnmount}
          >
            {/* Child components, such as markers, info windows, etc.  */}
            <MarkerComponent marker={center} />
            <></>
          </GoogleMap>
        ) : (
          <></>
        )}
      </DialogContent>
    </BootstrapDialog>
  );
};

export default MapContainer;
