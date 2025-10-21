import React from "react";
import { makeStyles } from "@material-ui/core";
import { Grid, Typography } from "@mui/material";
import OrderCart from "../../../components/OrderCart/OrderCart";
import CurtainServiceForm from "./CurtainServiceForm";
import {
  CURTAINDOORSERVICE,
  CURTAINWINDOWSERVICE,
  CURTAIN_DOOR,
  CURTAIN_WINDOW
} from "../../constant";
import { globalFonts } from "@saleor/theme";

const useStyles = makeStyles(
  theme => ({
    containerGrid: {
      marginTop: theme.spacing(2),
      border: "1px solid #E77A50",
      borderRadius: 16,
      padding: "2rem 0 1rem 0 !important",
      marginBottom: "1rem",
      backgroundColor: "#E77A501A"
    },
    formSection: {
      marginBottom: theme.spacing(2) // Adds spacing between forms on small screens
    }
  }),
  { name: "CurtainService" }
);

const CurtainsService = () => {
  const classes = useStyles();

  return (
    <Grid
      sx={{ marginTop: 0 }}
      className={classes.containerGrid}
      container
      // spacing={2}
    >
      {/* Form Section */}
      <Grid item xs={12} md={12} className={classes.formSection}>
        <Typography
          variant="h6"
          fontWeight={"bold"}
          fontFamily={globalFonts.jkarta}
          margin={"0 0 1rem 1.5rem"}
        >
          Order Details
        </Typography>
        <CurtainServiceForm
          formServiceJson={CURTAINDOORSERVICE}
          title="1. Curtain Door"
          // productName={productName}
          // setProductName={setProductName}
          // curtainOption={curtainOption}
        />
        {/* <CurtainServiceForm
          formServiceJson={CURTAINWINDOWSERVICE}
          title="2. Curtain Window"
          productName={CURTAIN_WINDOW}
        /> */}
      </Grid>

      {/* Order Cart Section */}
      {/* <Grid item xs={12} md={6}>
        <OrderCart />
      </Grid> */}
    </Grid>
  );
};

export default CurtainsService;
