import React from "react";
import { makeStyles } from "@material-ui/core";
import { Box } from "@mui/material";
import CarpetServiceForm from "./CarpetServiceForm";

const useStyles = makeStyles(
  theme => ({
    containerGrid: {
      marginTop: theme.spacing(2)
    },
    formSection: {
      marginBottom: theme.spacing(2) // Adds space between sections on small screens
    }
  }),
  { name: "CreateOrder" }
);

const CarpetService = () => {
  const classes = useStyles();
  return (
    <Box className={classes.formSection}>
      <CarpetServiceForm />
    </Box>
    // <Grid
    //   sx={{ marginTop: 0 }}
    //   className={classes.containerGrid}
    //   container
    //   spacing={2}
    // >
    //   {/* Carpet Service Form */}
    //   <Grid item xs={12} md={7} className={classes.formSection}>
    //     <CarpetServiceForm />
    //   </Grid>

    //   {/* Order Cart */}
    //   {/* <Grid item xs={12} md={5}>
    //     <OrderCart />
    //   </Grid> */}
    // </Grid>
  );
};

export default CarpetService;
