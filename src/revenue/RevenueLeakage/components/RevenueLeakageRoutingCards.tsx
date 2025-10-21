import { makeStyles } from "@material-ui/core";
import { Box, Stack, Typography } from "@mui/material";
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
  { name: "RevenueLeakageRoutingCards" }
);

const cardConfigs = [
  { label: "Edit Order", value: "edit-order", route: "?type=edit-order" },
  { label: "Cancel Order", value: "cancel-order", route: "?type=cancel-order" },
  { label: "Unprocessed Return", value: "", route: "/revenue/revenue-leakage" },
];

const RevenueLeakageRoutingCards = ({ location }) => {
  const qs = parseQs(location.search.substr(1));
  const leakageType = qs?.["type"];
  const { history } = useRouter();
  const classes = useStyles();

  return (
    <Stack
      direction="row"
      alignItems="center"
      sx={{
        marginTop: "1rem",
        gap: "1rem",
        overflowX: "auto",
        paddingBottom: "0.5rem"
      }}
    >
      {cardConfigs.map(({ label, value, route }) => {
        const isSelected =
          leakageType === value || (!leakageType && value === "");
        const handleClick = () => {
          if (value === "") {
            history.push(route);
          } else {
            history.replace(route);
          }
        };

        return (
          <Box
            key={value || "edit-order"}
            onClick={handleClick}
            className={isSelected ? classes.selected : ""}
            sx={{
              borderRadius: "12px",
              border: "1px solid #DCDFE4",
              whiteSpace: "nowrap",
              padding: "0.5rem",
              backgroundColor: "white",
              minWidth: value === "" ? "12rem" : "10rem",
              cursor: "pointer"
            }}
          >
            <Typography
              sx={{
                textAlign: "center",
                color: isSelected ? "white" : null,
                fontFamily: "Poppins",
                fontWeight: 500
              }}
            >
              {label}
            </Typography>
          </Box>
        );
      })}
    </Stack>
  );
};

export default RevenueLeakageRoutingCards;
