import React from "react";
import { Grid } from "@mui/material";
import { makeStyles } from "@material-ui/core";
import TopUpPackagingType from "./TopUpPackagingType";
import TopUpCart from "./TopUpCart";

const useStyles = makeStyles(
  theme => ({
    containerGrid: {
      marginTop: "16px !important"
    }
  }),
  { name: "TopUpServiceOnItem" }
);

const TopUpServiceOnItem = ({
  productId,
  serviceSlug
}: {
  productId: string;
  serviceSlug: string;
}) => {
  const classes = useStyles();
  return (
    <>
      <Grid className={classes.containerGrid} container spacing={2}>
        {/* Packaging Type Section */}
        <Grid item xs={12}>
          <TopUpPackagingType productId={productId} serviceSlug={serviceSlug} />
        </Grid>
      </Grid>
    </>
  );
};

export default TopUpServiceOnItem;
