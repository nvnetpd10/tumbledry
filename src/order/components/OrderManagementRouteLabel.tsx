import { Typography } from "@material-ui/core";
import { Grid } from "@mui/material";
import { Play } from "@phosphor-icons/react/dist/ssr/Play";
import * as React from "react";
import { useLocation } from "react-router";

const OrdersManagementRouteLabel = () => {
  const route = useLocation();

  return (
    <Grid container justifyContent="space-between">
      <Typography variant="h4">
        <span style={{ color: "#888888", marginRight: "5px" }}>
          Order Management
        </span>
        <Play size={22} color="#737373" weight="fill" /> All Orders
      </Typography>
    </Grid>
  );
};

export default OrdersManagementRouteLabel;
