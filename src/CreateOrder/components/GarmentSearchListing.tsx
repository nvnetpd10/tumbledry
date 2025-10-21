import {
  Typography,
  ListItem,
  ListItemText,
  Grid,
  CircularProgress,
  Stack
} from "@mui/material";
import { garmentlisting_garments_edges } from "@saleor/CreateOrder/types/garmentlisting";
import useCheckout from "@saleor/hooks/useCheckout";
import React, { useState } from "react";
import { SERVICESLUG } from "@saleor/CreateOrder/constant";
import { makeStyles } from "@material-ui/core";
import ButtonMui from "@saleor/components/ButtonMui";

const useStyles = makeStyles(
  theme => ({
    cardImage: {
      borderRadius: 8,
      width: 35,
      height: 35,
      [theme.breakpoints.down("sm")]: {
        width: 25,
        height: 25
      }
    },
    productName: {
      fontWeight: 700,
      fontSize: "14px !important",
      lineHeight: "21px !important",
      textAlign: "start",
      [theme.breakpoints.down("sm")]: {
        fontSize: "12px"
      }
    },
    productPrice: {
      color: "rgba(128, 125, 126, 1)",
      fontSize: "14px !important",
      margin: "4px 2px !important",
      [theme.breakpoints.down("sm")]: {
        fontSize: "12px",
        margin: "2px 1px"
      }
    },
    atcButton: {
      fontSize: "10px !important",
      padding: "4px 10px !important",
      cursor: "pointer",
      borderRadius: "8px",
      backgroundColor: "rgba(213, 255, 33, 1) !important",
      minWidth: "6rem !important",
      [theme.breakpoints.down("sm")]: {
        fontSize: "9px !important",
        width: "90px !important",
        height: "28px",
        padding: "0"
      }
    }
  }),
  { name: "CleaningService" }
);

const GarmentSearchListing = ({
  garmentData
}: {
  garmentData: garmentlisting_garments_edges;
}) => {

  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);
  const { addToCart, checkoutCartLoading, selectedService } = useCheckout();
  const classes = useStyles();
  const icon = garmentData?.node?.icon;
  const name = garmentData?.node?.name;
  const price = garmentData?.node?.price || 100;
  const product = garmentData?.node?.productSet?.edges[0] || null;
  const defaultVariant = (product && product?.node?.variants[0]) || null;
  const isAdding = selectedVariant === defaultVariant?.id;

  const handleATC = () => {
    if (defaultVariant) {
      setSelectedVariant(defaultVariant?.id);
      let lines = [];
      if (selectedService?.slug === SERVICESLUG.SHOES) {
        lines =
          product &&
          product?.node?.variants?.map(item => ({
            variantId: item?.id,
            quantity: 1
          }));
      } else {
        lines = [
          {
            variantId: defaultVariant?.id,
            quantity: 1
          }
        ];
      }
      const afterATC = () => {
        setSelectedVariant(null);
      };
      addToCart(lines, selectedService?.slug, null, afterATC);
    }
  };

  return (
    <ListItem key={garmentData?.node?.id}>
      <ListItemText
        primary={
          <Grid
            container
            justifyContent="space-between"
            alignItems="center"
            direction="row"
            spacing={2}
            sx={{ padding: "0 1rem" }}
          >
            <Grid item xs={3} sm={3} md={3}>
              <Stack
                direction={"row"}
                justifyContent={"start"}
                alignItems={"center"}
                spacing={2}
              >
                <img
                  className={classes.cardImage}
                  src={icon?.url}
                  alt={icon?.alt}
                />
                <Typography
                  className={classes.productName}
                  variant="h6"
                  component="div"
                >
                  {name}
                </Typography>
              </Stack>
            </Grid>
            <Grid item>
              <Typography className={classes.productPrice} variant="body2">
                ₹ {price}
              </Typography>
            </Grid>
            <Grid item>
              <ButtonMui
                onClick={handleATC}
                className={classes.atcButton}
                disabled={isAdding}
                buttonType={"primary"}
              >
                {isAdding && checkoutCartLoading ? (
                  <CircularProgress sx={{ color: "#000" }} size={12} />
                ) : (
                  <> Add to cart</>
                )}
              </ButtonMui>
            </Grid>
          </Grid>
        }
      />
    </ListItem>
  );
};

export default GarmentSearchListing;
