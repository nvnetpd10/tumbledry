import { makeStyles } from "@material-ui/core";
import { Box, Popper, Stack, Typography, useTheme } from "@mui/material";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import React, { useState } from "react";

import SearchBarCreateOrder from "../../CreateOrder/SearchBarCreateOrder";
import RunnerFlowCards from "../components/RunnerFlowCards";
import RunnerProductivity from "../components/RunnerProductivity";
import RunnerRoutingCards from "../components/RunnerRoutingCards";
import { allFlowCards } from "../pickupNDropoffJson";
import CreatePickupForm from "./CreatePickupForm";
import PickupTableContainer from "./PickupTableContainer";

const useStyles = makeStyles(() => ({}), { name: "Pickup" });
const AllOrders = () => {
  const classes = useStyles();
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const [date, setDate] = useState(null);
  const id = open ? "simple-popper" : undefined;

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleDateChange = newDate => {
    setDate(newDate);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  return (
    <Box>
      <Stack
        direction={"row"}
        justifyContent={"space-between"}
        alignItems={"center"}
      >
        <Typography
          sx={{
            fontSize: "2.18rem",
            fontWeight: 500,
            fontFamily: "Inter",
            [theme.breakpoints.down("sm")]: {
              fontSize: "1.58rem"
            }
          }}
          variant="h2"
        >
          All Pickups
        </Typography>
        <ButtonMui buttonType="primary" onClick={handleClick}>
          Create Pick Up
        </ButtonMui>
        <Popper id={id} open={open} anchorEl={anchorEl}>
          <CreatePickupForm close={handleClose} />
        </Popper>
      </Stack>
      <SearchBarCreateOrder
        handleOnChange={() => {}}
        placeholder="Search By Customer Name, Phone Number, Address"
      />
      <RunnerRoutingCards location={location} />
      <RunnerFlowCards cards={allFlowCards} location={location} />
      <RunnerProductivity location={location} />
      <PickupTableContainer
        handleDateChange={handleDateChange}
        date={date}
        location={location}
      />
    </Box>
  );
};

export default AllOrders;
