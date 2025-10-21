import React, { useState } from "react";
import {
  CardContent,
  Typography,
  Container,
  Button,
  Box,
  CircularProgress
} from "@mui/material";
import { Minus, Plus } from "@phosphor-icons/react";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import { garmentlisting_garments_edges_node } from "@saleor/CreateOrder/types/garmentlisting";
import ButtonMui from "../ButtonMui";
import useCheckout from "@saleor/hooks/useCheckout";
import { SERVICESLUG } from "@saleor/CreateOrder/constant";
import useNotifier from "@saleor/hooks/useNotifier";
import { globalFonts } from "@saleor/theme.ts";

const useStyles = makeStyles(
  theme => ({
    cardContent: {
      textAlign: "center",
      display: "flex",
      marginBottom: "10px",
      width: "100px !important",
      paddingLeft: "0 !important",
      paddingRight: "0 !important",
      zIndex: 1,
      [theme.breakpoints.down("sm")]: {
        paddingLeft: "0 !important",
        flexDirection: "column",
        alignItems: "center"
      }
    },
    atcButton: {
      fontSize: "10px !important",
      padding: "4px 10px !important",
      borderRadius: "8px"
      // backgroundColor: "rgba(213, 255, 33, 1) !important",
      // [theme.breakpoints.down("sm")]: {
      //   fontSize: "9px !important",
      //   width: "90px",
      //   height: "28px",
      //   padding: "0"
      // }
    },
    cardImage: {
      borderRadius: 12,
      width: "100%",
      height: 100,
      [theme.breakpoints.down("sm")]: {
        width: 50,
        height: 50
      }
    },
    productName: {
      fontWeight: 700,
      color: "#3C4242",
      lineHeight: "21px !important",
      textAlign: "start",
      [theme.breakpoints.down("sm")]: {
        fontSize: "14px"
      }
    },
    productPrice: {
      color: "rgba(128, 125, 126, 1)",
      fontSize: "11px !important",
      margin: "4px 2px !important",
      [theme.breakpoints.down("sm")]: {
        fontSize: "10px",
        margin: "2px 1px"
      }
    },
    rightAlign: {
      [theme.breakpoints.down("sm")]: {
        justifyContent: "center"
      }
    },
    buttonGroup: {
      border: "1px solid rgba(0, 0, 0, 0.2)",
      padding: "6px",
      display: "flex",
      position: "absolute",
      bottom: "45px",
      left: "50%",
      transform: "translateX(-50%)",
      alignItems: "center",
      justifyContent: "center",
      gap: "6px",
      background: "rgba(246, 246, 246, 1)",
      borderRadius: 12,
      cursor: "pointer",
      maxWidth: "90px"
    }
  }),
  { name: "product-card" }
);

const ProductCard = ({
  garment,
  index,
  setSelectedSublines,
  selectedSublines
}: {
  garment: garmentlisting_garments_edges_node;
  index: number;
}) => {
  const notify = useNotifier();
  const classes = useStyles();
  const theme = useTheme();
  const {
    addToCart,
    checkoutCartLoading,
    selectedService,
    checkout,
    updateSublines,
    checkoutLines
  } = useCheckout();

  const { name, icon, productSet, products, price: garmentPrice } = garment;
  const defaultVariant = products?.edges[0]?.node?.variants[0] || null;
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);
  const isShoes = selectedService?.slug === SERVICESLUG.SHOES;
  const isAdding = selectedVariant === defaultVariant?.id;
  const price = isShoes ? garmentPrice : defaultVariant?.price?.amount || 0;
  const selectedServiceSlug = selectedService?.slug;
  const selectedServiceLines = checkoutLines?.[selectedServiceSlug] || [];
  const selectedIds = selectedServiceLines.map(line => line.variant?.id);
  const isSelected = defaultVariant && selectedIds.includes(defaultVariant.id);

  const [quantity, setQuantity] = useState(0);
  const checkoutToken = checkout?.[selectedServiceSlug]?.token || null;
  // Set quantity based on matching garment id in checkoutLines
  React.useEffect(() => {
    if (
      selectedService &&
      checkoutLines &&
      selectedService.subServiceSlug &&
      checkoutLines[selectedService.subServiceSlug]
    ) {
      const lines =
        checkoutLines[selectedService.subServiceSlug]?.[0]?.sublines || [];
      const found = lines.find(
        (childline: any) =>
          childline?.childLine?.variant?.product?.garment?.id === garment.id
      );
      if (found) {
        setQuantity(found.childLine.quantity);
      } else {
        setQuantity(0);
      }
    }
  }, [checkoutLines]);

  const handleRemove = (event: React.MouseEvent) => {
    event.stopPropagation();
    if (quantity > 0) {
      setQuantity(quantity - 1);
    }
  };

  const handleAdd = (event: React.MouseEvent) => {
    event.stopPropagation();
    setQuantity(quantity + 1);
  };

  const handleATC = () => {
    // if (!isDetails) {
    switch (selectedService?.slug) {
      case SERVICESLUG.SHOES:
        if (defaultVariant) {
          setSelectedVariant(defaultVariant?.id);
          const lines = products?.edges[0]?.node?.variants?.map(item => ({
            variantId: item?.id,
            quantity: 1
          }));
          const afterATC = () => {
            setSelectedVariant(null);
          };
          addToCart(lines, SERVICESLUG?.SHOES, null, afterATC);
        } else {
          notify({
            status: "error",
            text: "Garment does not exist"
          });
        }
        break;
      case SERVICESLUG.STEMIRON:
        if (defaultVariant) {
          setSelectedVariant(defaultVariant?.id);
          const lines = [
            {
              variantId: defaultVariant?.id,
              quantity: 1
            }
          ];
          const afterATC = () => {
            setSelectedVariant(null);
          };
          addToCart(lines, SERVICESLUG?.STEMIRON, null, afterATC);
        } else {
          notify({
            status: "error",
            text: "Garment does not exist"
          });
        }
        break;
      default:
        // const isAlreadyInCart = cartItems?.findIndex(item => item.id === id);
        if (defaultVariant) {
          setSelectedVariant(defaultVariant?.id);
          const lines = [
            {
              variantId: defaultVariant?.id,
              quantity: 1
            }
          ];
          const afterATC = () => {
            setSelectedVariant(null);
          };
          addToCart(lines, SERVICESLUG?.CLEANING, null, afterATC);
        } else {
          notify({
            status: "error",
            text: "Garment does not exist"
          });
        }
      // if (isAlreadyInCart !== -1) {
      //   const updatedCartSubItem = [...cartItems];
      //   updatedCartSubItem[isAlreadyInCart].quantity += 1;
      //   handleSetOrder([...updatedCartSubItem]);
      // } else {
      //   handleSetOrder([...cartItems, { ...product, quantity: 1 }]);
      // }
    }
    // } else {
    //   handleOpenProductForm(true);
    // }
  };

  const loading = isAdding && checkoutCartLoading;
  return (
    <Container className={classes.cardContent}>
      {loading && !checkoutToken && (
        <Box
          sx={{
            position: "absolute",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            top: 0,
            left: 0,
            borderRadius: "24px",
            flexDirection: "column",
            pointerEvents: "none",
            width: "100%",
            height: "100%",
            zIndex: 999,
            backgroundColor: "rgba(30, 30, 30, 0.1)"
          }}
        >
          <CircularProgress
            sx={{ color: theme.palette.primary.main }}
            size={28}
          />
        </Box>
      )}
      <Box
        onClick={
          selectedService?.slug !== SERVICESLUG.LAUNDRY &&
          !(isAdding && checkoutCartLoading)
            ? handleATC
            : undefined
        }
        sx={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          cursor:
            selectedService?.slug === SERVICESLUG.LAUNDRY
              ? "default"
              : isAdding && checkoutCartLoading
              ? "default"
              : "pointer",
          width: "100%",
          opacity: (!checkoutToken && checkoutCartLoading) || loading ? 0.6 : 1, //Loading for create checkout or checkout line add
          border: isSelected ? "2px solid #E77A50" : "none",
          borderRadius: "8px",
          padding: "4px"
        }}
      >
        <Box sx={{ position: "relative", width: "100%" }}>
          <img className={classes.cardImage} src={icon?.url} alt={icon?.alt} />

          {selectedService?.slug !== SERVICESLUG.LAUNDRY && (
            <Box
              sx={{
                position: "absolute",
                top: 4,
                right: 4,
                backgroundColor: "black",
                color: "white",
                padding: "2px 6px",
                fontSize: "12px",
                borderRadius: "10px",
                width: "40px",
                textAlign: "center"
              }}
            >
              ₹{price}
            </Box>
          )}

          {selectedService?.slug == SERVICESLUG.LAUNDRY && (
            <Box className={classes.buttonGroup} sx={{ position: "relative" }}>
              <Minus
                size={9}
                onClick={e => {
                  e.stopPropagation();
                  if (quantity > 0) {
                    setQuantity(quantity - 1);
                    setSelectedSublines(prev => {
                      const idx = prev.findIndex(
                        item => item.variantId === defaultVariant?.id
                      );
                      if (idx !== -1) {
                        if (prev[idx].quantity === 1) {
                          // Remove if quantity becomes 0
                          return prev.filter(
                            item => item.variantId !== defaultVariant?.id
                          );
                        } else {
                          // Decrease quantity
                          const updated = [...prev];
                          updated[idx] = {
                            ...updated[idx],
                            quantity: updated[idx].quantity - 1
                          };
                          return updated;
                        }
                      }
                      return prev;
                    });
                  }
                }}
              />
              <Typography
                className="ms-1 me-1"
                sx={{
                  fontSize: 14,
                  fontWeight: 700,
                  fontFamily: `${globalFonts.poppins}`,
                  color: "rgba(231, 122, 80, 1)",
                  marginLeft: 1,
                  marginRight: 1
                }}
              >
                {quantity}
              </Typography>
              <Plus
                onClick={e => {
                  e.stopPropagation();
                  if (defaultVariant) {
                    setQuantity(quantity + 1);
                    setSelectedSublines(prev => {
                      const idx = prev.findIndex(
                        item => item.variantId === defaultVariant?.id
                      );
                      if (idx !== -1) {
                        // Increase quantity
                        const updated = [...prev];
                        updated[idx] = {
                          ...updated[idx],
                          quantity: updated[idx].quantity + 1
                        };
                        return updated;
                      } else {
                        // Add new object
                        return [
                          ...prev,
                          { variantId: defaultVariant?.id, quantity: 1 }
                        ];
                      }
                    });
                  } else {
                    notify({
                      status: "error",
                      text: "Garment does not exist"
                    });
                  }
                }}
                size={9}
              />
            </Box>
          )}

          {/* Spinner overlay when adding */}
          {loading && checkoutToken && (
            <Box
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)"
              }}
            >
              <CircularProgress size={24} />
            </Box>
          )}
        </Box>

        {/* Name below */}
        <Typography
          className={classes.productName}
          variant="body2"
          component="div"
          sx={{
            padding: "4px",
            fontSize: "14px",
            textAlign: "start",
            fontWeight: "700"
          }}
        >
          {name}
        </Typography>
      </Box>
    </Container>
  );
};

export default ProductCard;
