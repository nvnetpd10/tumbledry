import { Typography } from "@mui/material";
import * as React from "react";
import { useLocation } from "react-router";
const StoreManagementRouteLabel = () => {
  const route = useLocation();
  const label = React.useMemo(() => {
    if (route.pathname.includes("drafts")) {
      return "Territory Drafts";
    }
    if (route.pathname.includes("history")) {
      return "Territory Map History";
    }
    if (route.pathname.includes("territory-map")) {
      return "Territory Map";
    }
    if (route.pathname.includes("add-new-store")) {
      return "Add New Store";
    }
    if (/\/store\/\d+\/edit/.test(route.pathname)) {
      return "Edit Store";
    }
    if (route.pathname.includes("add-new-store")) {
      return "Add New Store";
    }
    if (/\/store\/\d+\/edit/.test(route.pathname)) {
      return "Edit Store";
    } else {
      return "Unknown";
    }
  }, [route]);
  return (
    <>
      <Typography variant="h4" fontWeight={"bold"}>
        {label}
      </Typography>
    </>
  );
};

export default StoreManagementRouteLabel;
