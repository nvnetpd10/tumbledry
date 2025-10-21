import { makeStyles } from "@material-ui/core";
import { Box, Stack, Typography, useTheme } from "@mui/material";
import { ListChecks } from "@phosphor-icons/react";
import DeliveryBoySvg from "@saleor/_assets/svgIcons/DeliveryBoySvg";
import { parse as parseQs } from "qs";
import React from "react";
import useRouter from "use-react-router";

const useStyles = makeStyles(
  theme => ({
    selected: {
      border: `1px solid ${theme.palette.primary.main} !important`,
      background: `${theme.palette.primary.main} !important`
    }
  }),
  { name: "RunnerRoutingCards" }
);

const RunnerRoutingCards = ({ location }) => {
  const qs = parseQs(location.search.substr(1));
  const orderDetails = qs?.["order-details"];
  const { history } = useRouter();
  const classes = useStyles();

  return (
    <Stack
      direction={"row"}
      alignItems={"center"}
      sx={{
        marginTop: "2rem",
        gap: "1rem",
        overflowX: "auto",
        paddingBottom: "0.5rem"
      }}
    >
      <Box
        sx={{
          borderRadius: "12px",
          border: "1px solid #DCDFE4",
          whiteSpace: "nowrap",
          padding: "0.5rem",
          backgroundColor: "white",
          minWidth: "12rem",
          cursor: "pointer"
        }}
        className={!orderDetails ? classes.selected : ""}
        onClick={() => {
          history.push("/runner/");
        }}
      >
        <Typography
          sx={{
            textAlign: "center",
            color: !orderDetails ? "white" : null,
            fontFamily: "Poppins",
            fontWeight: 500
          }}
        >
          All Pickup & Drop Off
        </Typography>
      </Box>
      <Box
        sx={{
          borderRadius: "12px",
          border: "1px solid #DCDFE4",
          whiteSpace: "nowrap",
          padding: "0.5rem",
          backgroundColor: "white",
          minWidth: "10rem",
          cursor: "pointer"
        }}
        className={orderDetails === "pickup" ? classes.selected : ""}
        onClick={() => {
          history.replace("?order-details=pickup");
        }}
      >
        <Typography
          sx={{
            textAlign: "center",
            color: orderDetails === "pickup" ? "white" : null,
            fontFamily: "Poppins",
            fontWeight: 500
          }}
        >
          Pickup
        </Typography>
      </Box>
      <Box
        sx={{
          borderRadius: "12px",
          border: "1px solid #DCDFE4",
          whiteSpace: "nowrap",
          padding: "0.5rem",
          backgroundColor: "white",
          minWidth: "10rem",
          cursor: "pointer"
        }}
        className={orderDetails === "dropoff" ? classes.selected : ""}
        onClick={() => {
          history.replace("?order-details=dropoff");
        }}
      >
        <Typography
          sx={{
            textAlign: "center",
            color: orderDetails === "dropoff" ? "white" : null,
            fontFamily: "Poppins",
            fontWeight: 500
          }}
        >
          Drop Off
        </Typography>
      </Box>
    </Stack>
  );
};

export default RunnerRoutingCards;
