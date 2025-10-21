// components/PolygonInfoWindow.tsx

import { Box, Typography } from "@mui/material";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { MapPinArea, Storefront, Users } from "@phosphor-icons/react";
import { InfoWindow } from "@react-google-maps/api";
import React from "react";

interface PolygonInfoWindowProps {
  position: google.maps.LatLngLiteral;
  onCloseClick: () => void;
  polygon: object;
  selectStore: () => void;
  storeId;
  openDialog;
  setOpenDialog;
  handleClose;
  isHeadSales;
  draftClientId;
}

const PolygonInfoWindow: React.FC<PolygonInfoWindowProps> = ({
  position,
  polygon,
  onCloseClick,
  selectStore,
  storeId,
  openDialog,
  setOpenDialog,
  handleClose,
  draftClientId,
  isHeadSales
}) => (
  <InfoWindow position={position} onCloseClick={onCloseClick}>
    <Box>
      <Typography sx={{ fontWeight: "bold", textAlign: "center" }}>{`${polygon
        ?.store?.clientCode || ""} ${
        polygon?.store?.clientName ? `(${polygon?.store?.clientName})` : ""
      }`}</Typography>
      {isHeadSales && !draftClientId && (
        <Box
          sx={{
            width: "100%",
            maxWidth: 360,
            bgcolor: "background.paper"
          }}
        >
          {polygon.store?.id !== storeId?.id ? (
            <>
              <nav aria-label="store options">
                <List>
                  <ListItem disablePadding sx={{ p: 0, m: 0 }}>
                    <ListItemButton
                      onClick={() => {
                        if (polygon?.store) {
                          selectStore(polygon.store);
                        }
                      }}
                    >
                      <ListItemIcon>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1
                          }}
                        >
                          <Storefront size={25} />{" "}
                          <Typography>Switch Store</Typography>
                        </Box>
                      </ListItemIcon>
                    </ListItemButton>
                  </ListItem>
                </List>
              </nav>
            </>
          ) : polygon.store?.id === storeId?.id ? (
            <nav aria-label="store options">
              <List>
                {polygon?.id && (
                  <ListItem disablePadding sx={{ p: 0, m: 0 }}>
                    <ListItemButton
                      onClick={() => {
                        setOpenDialog({
                          enable: true,
                          dialog: "assignArea",
                          submit: () => {},
                          closeDialog: handleClose,
                          message: null,
                          props: {
                            polygon,
                            storeId: storeId.id,
                            storeCode: storeId.clientCode
                          },
                          dialogStyles: {
                            "& .MuiDialog-paper": {
                              borderRadius: "20px"
                            }
                          }
                        });
                      }}
                    >
                      <ListItemIcon>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1
                          }}
                        >
                          <MapPinArea size={25} />{" "}
                          <Typography>Assign Area</Typography>
                        </Box>
                      </ListItemIcon>
                    </ListItemButton>
                  </ListItem>
                )}
              </List>
            </nav>
          ) : (
            <>
              <Typography>NA</Typography>
            </>
          )}
        </Box>
      )}
    </Box>
  </InfoWindow>
);

export default PolygonInfoWindow;
