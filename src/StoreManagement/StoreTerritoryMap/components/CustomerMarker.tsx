import { Box, Typography } from "@mui/material";
import { Circle, InfoWindow } from "@react-google-maps/api";
import React, { useState } from "react";

import { usePolygonStyles } from "../StoreProfile";

export interface MarkerComponentProps {
  marker: any;
  customer: {
    id: string;
    email: string;
    firstName: string;
    coordinates: {
      lat: number;
      lng: number;
    };
    lastName: string;
    phone: string;
    addresses: {
      streetAddress1: string;
      city: string;
      postalCode: string;
    };
  };
  radius: number; // Change to `number` if it should always be a number
}

const CustomerMarker: React.FC<MarkerComponentProps> = ({
  marker,
  customer,
  radius,
  ...props
}) => {
  //   const customIcon = {
  //     url: MapPinSimple,
  //     scaledSize: new google.maps.Size(40, 40)
  //   };
  const [
    selectedMarker,
    setSelectedMarker
  ] = useState<google.maps.Marker | null>(null);
  const classes = usePolygonStyles(props);

  const handleMarkerClick = (marker: google.maps.Marker) => {
    setSelectedMarker(marker);
  };

  const handleInfoWindowClose = () => {
    setSelectedMarker(null);
  };

  return (
    <>
      <Circle
        center={marker}
        options={{
          strokeColor: "black",
          strokeOpacity: 1,
          strokeWeight: 2,
          fillColor: "green",
          fillOpacity: 1,
          radius,
          zIndex: 10
        }}
        onClick={() => handleMarkerClick(marker)}
        {...props}
      />

      {selectedMarker && (
        <InfoWindow position={marker} onCloseClick={handleInfoWindowClose}>
          <Box
            sx={{
              minWidth: "250px", // Set a fixed width or use "minWidth"
              padding: "10px",
              backgroundColor: "white",
              borderRadius: "8px",
              boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)", // Soft shadow
              textAlign: "left"
            }}
          >
            <Typography
              variant="h6"
              sx={{ marginBottom: "8px", fontWeight: "bold" }}
            >
              Customer Details
            </Typography>

            <Typography variant="body2">
              <strong>ID:</strong>{" "}
              {`${customer.firstName} ${customer.lastName}`}
            </Typography>

            <Typography variant="body2">
              <strong>coord:</strong> {`${marker.lat} ${marker.lng}`}
            </Typography>

            <Typography variant="body2">
              <strong>Name:</strong>{" "}
              {`${customer.firstName} ${customer.lastName}`}
            </Typography>

            <Typography variant="body2">
              <strong>Phone:</strong> {customer.phone || "N/A"}
            </Typography>

            <Typography variant="body2">
              <strong>Email:</strong> {customer.email || "N/A"}
            </Typography>

            <Typography variant="body2">
              <strong>Address:</strong>{" "}
              {customer.addresses
                ? `${customer.addresses.streetAddress1}, ${customer.addresses.city}, ${customer.addresses.postalCode}`
                : "N/A"}
            </Typography>
          </Box>
        </InfoWindow>
      )}
    </>
  );
};

CustomerMarker.displayName = "MarkerComponent";
export default CustomerMarker;
