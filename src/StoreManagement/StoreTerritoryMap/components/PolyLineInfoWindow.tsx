// components/PolygonInfoWindow.tsx

import { Box, Typography } from "@mui/material";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { SelectionSlash, Storefront, Users } from "@phosphor-icons/react";
import { InfoWindow } from "@react-google-maps/api";
import React from "react";

interface PolyLineInfoWindowProps {
  position: google.maps.LatLngLiteral;
  dividePolygonFunction: () => void;
  onCloseClick: () => void;
}

const PolyLineInfoWindow: React.FC<PolyLineInfoWindowProps> = ({
  position,
  onCloseClick,
  dividePolygonFunction
}) => (
  <InfoWindow position={position} onCloseClick={onCloseClick}>
    <Box>
      <Typography sx={{ fontWeight: "bold", textAlign: "center" }}>
        Divide Area
      </Typography>
      <Box
        sx={{
          width: "100%",
          maxWidth: 360,
          bgcolor: "background.paper"
        }}
      >
        <nav aria-label="store options">
          <List>
            <ListItem disablePadding sx={{ p: 0, m: 0 }}>
              <ListItemButton onClick={dividePolygonFunction}>
                <ListItemIcon>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1
                    }}
                  >
                    <SelectionSlash size={25} />{" "}
                    <Typography>Divide Area</Typography>
                  </Box>
                </ListItemIcon>
              </ListItemButton>
            </ListItem>
            {/* <ListItem disablePadding>
              <ListItemButton>
                <ListItemIcon>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Users size={25} />{" "}
                    <Typography display={"inline"}>View Customers</Typography>
                  </Box>
                </ListItemIcon>
              </ListItemButton>
            </ListItem> */}
          </List>
        </nav>
      </Box>
    </Box>
  </InfoWindow>
);

export default PolyLineInfoWindow;
