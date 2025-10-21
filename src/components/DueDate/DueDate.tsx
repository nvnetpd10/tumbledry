import React, { useRef, useState } from "react";
import { Box, Typography } from "@mui/material";
import ButtonMui from "../ButtonMui/ButtonMui";
import { MinusCircle, PlusCircle } from "@phosphor-icons/react";
import moment from "moment-timezone";
import { makeStyles } from "@material-ui/core";

const useStyles = makeStyles(
  theme => ({
    filterButton: {
      backgroundColor: "#FFF !important",
      border: "1px solid rgba(67, 74, 96, 0.5) !important",
      color: "rgba(67, 74, 96, 1) !important"
    },
    filterButtonContainer: {
      [theme.breakpoints.down("sm")]: {
        position: "relative",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "start",
        flexWrap: "wrap",
        gap: "0.5rem"
      }
    }
  }),
  { name: "DueDate" }
);
const DueDate = () => {
  const classes = useStyles();
  const [selectedDate, setSelectedDate] = useState("");
  const inputDateRef = useRef(null);

  const handleDateChange = event => {
    setSelectedDate(event.target.value);
  };

  return (
    <Box className={classes.filterButtonContainer}>
      <ButtonMui
        buttonType="secondary"
        className={classes.filterButton}
        onClick={() => {
          inputDateRef.current.showPicker();
        }}
        sx={{
          fontSize: "15.5px",
          height: "2.5rem",
          minWidth: "100px"
        }}
      >
        {" "}
        {selectedDate ? (
          <>
            <MinusCircle size={22} style={{ marginRight: "8px" }} /> Due Date:
            <Typography
              sx={{
                fontSize: "15.56px",
                color: "rgba(168, 200, 32, 1)",
                marginLeft: "4px"
              }}
              variant="body1"
            >
              {moment(selectedDate).format("DD MMM YYYY")}
            </Typography>
          </>
        ) : (
          <>
            <PlusCircle size={22} style={{ marginRight: "8px" }} /> Due Date
          </>
        )}
      </ButtonMui>
      <input
        type="date"
        ref={inputDateRef}
        value={selectedDate}
        onChange={handleDateChange}
        max={new Date().toISOString().split("T")[0]}
        style={{
          width: 0,
          height: 0,
          border: "none"
        }}
      />
    </Box>
  );
};

export default DueDate;
