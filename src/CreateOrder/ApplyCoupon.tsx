import React from "react";
import { Box } from "@mui/material";
import { makeStyles } from "@material-ui/core";

const useStyles = makeStyles(
  theme => ({
    inputBox: {
      display: "flex",
      justifyContent: "center",
      width: "100%"
    },
    inputContainer: {
      display: "flex",
      border: "2px solid #D1D1D1",
      borderRadius: 12,
      width: "100%",
      padding: "5px 0",
      backgroundColor: "white"
    },
    input: {
      all: "unset",
      flexGrow: 1,
      backgroundColor: theme.palette.common.white,
      padding: "2px 6px",
      fontSize: "14px",
      fontWeight: "700",
      outline: "none",
      borderRadius: 12,
      paddingLeft: "10px",
      color: "#454545"
    },
    couponButton: {
      borderRadius: "14px",
      marginLeft: "0",
      padding: "8px 12px",
      fontSize: "15px",
      cursor: "pointer",
      backgroundColor: theme.palette.primary.main,
      border: "none",
      marginRight: "5px",
      color: "white",
      fontWeight: 500,
      maxWidth: 150
    }
  }),
  { name: "ApplyCoupon" }
);

const ApplyCoupon = ({ width = "100%" }) => {
  const classes = useStyles();

  return (
    <Box mt={2} display="flex" alignItems="center" width={width}>
      <div className={classes.inputBox}>
        <div className={classes.inputContainer}>
          <input className={classes.input} placeholder="Coupon code" />
          <button className={classes.couponButton}>Apply</button>
        </div>
      </div>
    </Box>
  );
};

export default ApplyCoupon;
