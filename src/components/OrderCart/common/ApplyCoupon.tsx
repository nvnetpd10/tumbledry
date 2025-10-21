
import React from "react";
import { makeStyles } from "@material-ui/core";
import { Box } from "@mui/material";
import ButtonMui from "@saleor/components/ButtonMui";

const useStyles = makeStyles(
  theme => ({
    inputBox: {
      display: "flex",
      justifyContent: "center"
    },
    inputContainer: {
      display: "flex",
      border: "1px solid rgba(209, 209, 216, 1)",
      borderRadius: 12,
      paddingLeft: "0.5rem"
    },
    inputText: {
      all: "unset",
      width: "100%",
      backgroundColor: theme.palette.common.white,
      padding: "2px 6px",
      fontSize: "1rem",
      fontWeight: "400",
      outline: "none",
      [theme.breakpoints.down("sm")]: {
        fontSize: "14px"
      }
    },
    couponButton: {
      borderRadius: "14px",
      marginLeft: "0",
      padding: "8px 12px",
      fontSize: "16px !important",
      cursor: "pointer",
      width: "100%",
      backgroundColor: theme.palette.primary.main,
      border: "1.5px solid rgba(199, 237, 37, 1)",
      fontSize: 15,
      fontWeight: 500,
      maxWidth: 150,
      [theme.breakpoints.down("sm")]: {
        fontSize: "14px !important"
      }
    }
  }),
  { name: "ApplyCoupon" }
);
const ApplyCoupon = () => {
  const classes = useStyles();

  return (
    <Box mt={2} display="flex" alignItems="center">
      <div className={classes.inputBox}>
        <div className={classes.box}>
          <div className={classes.inputContainer}>
            <input className={classes.inputText} placeholder="Coupon Code" />
            <ButtonMui buttonType="primary" className={classes.couponButton}>Apply Coupon</ButtonMui>
          </div>
        </div>
      </div>
    </Box>
  );
};

export default ApplyCoupon;
