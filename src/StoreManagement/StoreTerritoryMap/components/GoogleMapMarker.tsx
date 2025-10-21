// import MapPinSimple from "@assets/images/map-pin-simple.svg";
import { InfoWindow, Marker } from "@react-google-maps/api";
import React, { useState } from "react";

import { usePolygonStyles } from "../StoreProfile";

export interface MarkerComponentProps {
  marker: any;
  onDragEnd: any;
  isSelectedArea: boolean;
}

const MarkerComponent: React.FC<MarkerComponentProps> = props => {
  //   const customIcon = {
  //     url: MapPinSimple,
  //     scaledSize: new google.maps.Size(40, 40)
  //   };
  const { marker, onDragEnd, isSelectedArea } = props;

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
      <Marker
        position={marker}
        onClick={() => handleMarkerClick(marker)}
        draggable={isSelectedArea}
        onDragEnd={e => {
          const lat = e.latLng.lat();
          const lng = e.latLng.lng();
          onDragEnd(lat, lng);
        }}
      />

      {selectedMarker && (
        <InfoWindow position={marker} onCloseClick={handleInfoWindowClose}>
          <div className={classes.infoWindow}>
            <pre>{`${marker?.lat}, ${marker?.lng}`}</pre>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

MarkerComponent.displayName = "MarkerComponent";
export default MarkerComponent;
