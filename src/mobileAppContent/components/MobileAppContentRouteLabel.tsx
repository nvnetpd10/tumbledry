import { Typography } from "@mui/material";
import * as React from "react";
import { useLocation } from "react-router";
const HolidayManagementRouteLabel = () => {
  const route = useLocation();
  const [label, setLabel] = React.useState(() => {
    if (route.pathname.includes("/mobile-app-content")) {
      return "Mobile App Content Setup";
    } else {
      return "Unknown";
    }
  });
  return (
    <>
      <Typography variant="h4" fontWeight={550}>
        {label}
      </Typography>
    </>
  );
};

export default HolidayManagementRouteLabel;
