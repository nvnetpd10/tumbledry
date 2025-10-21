import React from "react";
import { Box, Stack, Typography } from "@mui/material";
import useCheckout from "@saleor/hooks/useCheckout";
import { SERVICESLUG } from "@saleor/CreateOrder/constant";
import { globalFonts } from "@saleor/theme";

/**
 * Component: CartSummary
 *
 * This component displays a summary of the cart based on the selected service.
 * It handles different services such as Laundry, Steam Iron, Shoes, Carpet, and Curtain.
 *
 * For the Curtain service, the total area is converted from square meters to square feet
 * using the conversion factor: 1 square meter = 10.764 square feet.
 */

const CartSummary = ({ service }) => {
  const { checkout, cart } = useCheckout();
  const checkoutservice = checkout[service];
  const totalPrice = checkoutservice?.totalPrice?.gross?.amount;
  const expressDiscountPrice = checkoutservice?.expressCharge.gross.amount;
  const grossAmount = checkoutservice?.subtotalPrice?.gross?.amount;
  const netAmount = checkoutservice?.totalPrice?.gross?.amount;

  const discount = Math.ceil(checkoutservice?.discount?.amount || 0);
  const totalBeforeDiscount = grossAmount + expressDiscountPrice;

  const totalQuantity = checkoutservice?.lines?.reduce(
    (sum, line) => sum + line.quantity,
    0
  );
  const numberOfPanels = checkoutservice?.lines?.reduce(
    (sum, line) => sum + line.numberOfPanels * line.quantity,
    0
  );

  switch (service) {
    case SERVICESLUG.STEMIRON:
    case SERVICESLUG.CLEANING: {
      return (
        <Box>
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between"
            }}
          >
            <Typography
              style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}
            >
              Number of Garments
            </Typography>
            <Typography
              style={{
                fontSize: "14px",
                fontWeight: 600,
                margin: "0 1rem 0 0"
              }}
            >
              {totalQuantity}
            </Typography>
          </Stack>
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between"
            }}
          >
            <Typography
              style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}
            >
              Sub Total
            </Typography>
            <Typography
              style={{
                fontSize: "14px",
                fontWeight: 600,
                margin: "0 1rem 0 0"
              }}
            >
              {Math.ceil(grossAmount)}
            </Typography>
          </Stack>
          {expressDiscountPrice ? (
            <Stack
              direction="row"
              sx={{
                justifyContent: "space-between"
              }}
            >
              <Typography
                style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}
              >
                Express
              </Typography>
              <Typography
                style={{
                  fontSize: "14px",
                  fontWeight: 600,
                  margin: "0 1rem 0 0"
                }}
              >
                ₹ {expressDiscountPrice ? Math.ceil(expressDiscountPrice) : 0}
              </Typography>
            </Stack>
          ) : (
            <></>
          )}
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between"
            }}
          >
            <Typography
              style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}
            >
              Total Before Discount
            </Typography>
            <Typography
              style={{
                fontSize: "14px",
                fontWeight: 600,
                margin: "0 1rem 0.3rem 0"
              }}
            >
              ₹ {Math.ceil(totalBeforeDiscount)}
            </Typography>
          </Stack>
          {discount ? (
            <Stack
              direction="row"
              sx={{
                justifyContent: "space-between"
              }}
            >
              <Typography
                style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}
              >
                Discount
              </Typography>
              <Typography
                style={{
                  fontSize: "14px",
                  fontWeight: 600,
                  margin: "0 1rem 0 0"
                }}
              >
                ₹ {discount}
              </Typography>
            </Stack>
          ) : (
            <></>
          )}
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between"
            }}
          >
            <Typography
              style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}
            >
              Grand Total
            </Typography>
            <Typography
              style={{
                fontSize: "14px",
                fontWeight: 600,
                margin: "0 1rem 0 0"
              }}
            >
              {Math.ceil(netAmount)}
            </Typography>
          </Stack>
        </Box>
      );
    }
    case SERVICESLUG.SHOES: {
      return (
        <Box sx={{ marginTop: 3, marginBottom: 1 }}>
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between"
            }}
          >
            {" "}
            <Typography
              style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}
            >
              Number of Pieces
            </Typography>
            <Typography
              style={{
                fontSize: "14px",
                fontWeight: 600,
                margin: "0 1rem 0 0"
              }}
            >
              {totalQuantity}
            </Typography>
          </Stack>
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between"
            }}
          >
            <Typography
              style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}
            >
              Sub Total
            </Typography>
            <Typography
              style={{
                fontSize: "14px",
                fontWeight: 600,
                margin: "0 1rem 0 0"
              }}
            >
              {Math.ceil(grossAmount)}
            </Typography>
          </Stack>
          {expressDiscountPrice ? (
            <Stack
              direction="row"
              sx={{
                justifyContent: "space-between"
              }}
            >
              <Typography
                style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}
              >
                Express
              </Typography>
              <Typography
                style={{
                  fontSize: "14px",
                  fontWeight: 600,
                  margin: "0 1rem 0 0"
                }}
              >
                ₹ {expressDiscountPrice ? Math.ceil(expressDiscountPrice) : 0}
              </Typography>
            </Stack>
          ) : (
            <></>
          )}
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between"
            }}
          >
            <Typography
              style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}
            >
              Total Before Discount
            </Typography>
            <Typography
              style={{
                fontSize: "14px",
                fontWeight: 600,
                margin: "0 1rem 0.3rem 0"
              }}
            >
              ₹ {Math.ceil(totalBeforeDiscount)}
            </Typography>
          </Stack>
          {discount ? (
            <Stack
              direction="row"
              sx={{
                justifyContent: "space-between"
              }}
            >
              <Typography
                style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}
              >
                Discount
              </Typography>
              <Typography
                style={{
                  fontSize: "14px",
                  fontWeight: 600,
                  margin: "0 1rem 0 0"
                }}
              >
                ₹ {Math.ceil(discount)}
              </Typography>
            </Stack>
          ) : (
            <></>
          )}

          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between"
            }}
          >
            <Typography
              style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}
            >
              Grand Total
            </Typography>
            <Typography
              style={{
                fontSize: "14px",
                fontWeight: 600,
                margin: "0 1rem 0 0"
              }}
            >
              {Math.ceil(netAmount)}
            </Typography>
          </Stack>
        </Box>
      );
    }

    case SERVICESLUG.CARPET: {
      const totalArea = checkoutservice?.lines?.reduce(
        (sum, line) => sum + line.areaSquare,
        0
      );
      return (
        <Box sx={{ marginTop: 3, marginBottom: 1 }}>
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between"
            }}
          >
            <Typography
              style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}
            >
              Total Area
            </Typography>
            <Typography
              style={{
                fontSize: "14px",
                fontWeight: 600,
                margin: "0 1rem 0 0"
              }}
            >
              {Math.ceil(totalArea)} Sq.ft
            </Typography>
          </Stack>{" "}
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between"
            }}
          >
            <Typography
              style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}
            >
              Number of Pieces
            </Typography>
            <Typography
              style={{
                fontSize: "14px",
                fontWeight: 600,
                margin: "0 1rem 0 0"
              }}
            >
              {totalQuantity}
            </Typography>
          </Stack>
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between"
            }}
          >
            <Typography
              style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}
            >
              Sub Total
            </Typography>
            <Typography
              style={{
                fontSize: "14px",
                fontWeight: 600,
                margin: "0 1rem 0 0"
              }}
            >
              {Math.ceil(grossAmount)}
            </Typography>
          </Stack>
          {expressDiscountPrice ? (
            <Stack
              direction="row"
              sx={{
                justifyContent: "space-between"
              }}
            >
              <Typography
                style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}
              >
                Express Charges
              </Typography>
              <Typography
                style={{
                  fontSize: "14px",
                  fontWeight: 600,
                  margin: "0 1rem 0 0"
                }}
              >
                ₹ {expressDiscountPrice ? Math.ceil(expressDiscountPrice) : 0}
              </Typography>
            </Stack>
          ) : (
            <></>
          )}
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between"
            }}
          >
            <Typography
              style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}
            >
              Total Before Discount
            </Typography>
            <Typography
              style={{
                fontSize: "14px",
                fontWeight: 600,
                margin: "0 1rem 0.3rem 0"
              }}
            >
              ₹ {Math.ceil(totalBeforeDiscount)}
            </Typography>
          </Stack>
          {discount ? (
            <Stack
              direction="row"
              sx={{
                justifyContent: "space-between"
              }}
            >
              <Typography
                style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}
              >
                Discount
              </Typography>
              <Typography
                style={{
                  fontSize: "14px",
                  fontWeight: 600,
                  margin: "0 1rem 0 0"
                }}
              >
                ₹ {Math.ceil(discount)}
              </Typography>
            </Stack>
          ) : (
            <></>
          )}
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between"
            }}
          >
            <Typography
              style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}
            >
              Grand Total
            </Typography>
            <Typography
              style={{
                fontSize: "14px",
                fontWeight: 600,
                margin: "0 1rem 0 0"
              }}
            >
              ₹ {totalPrice ? Math.ceil(totalPrice) : 0}
            </Typography>
          </Stack>
        </Box>
      );
    }
    case SERVICESLUG.CURTAIN: {
      const totalArea = checkoutservice?.lines?.reduce(
        (sum, line) => sum + line.areaSquare,
        0
      );
      return (
        <Box sx={{ marginTop: 3, marginBottom: 1 }}>
          {/* <Stack
            direction="row"
            sx={{
              justifyContent: "space-between",
              marginBottom: " 0.3rem"
            }}
          >
            <Typography
              style={{
                fontSize: "0.9rem",
                fontWeight: 600,
                margin: 0,
                fontFamily: `${globalFonts.jkarta} !important`
              }}
            >
              Total Area
            </Typography>
            <Typography
              style={{
                fontSize: "0.9rem",
                fontWeight: 600,
                margin: "0 1rem 0 0",
                fontFamily: `${globalFonts.jkarta} !important`
              }}
            >
              {Math.ceil(totalArea * 10.764)} Sq.ft
            </Typography>
          </Stack> */}
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between",
              marginBottom: " 0.3rem"
              // borderBottom: "1px solid rgba(209, 209, 216, 1)"
            }}
          >
            <Typography
              style={{
                fontSize: "0.9rem",
                fontWeight: 600,
                margin: 0,
                fontFamily: `${globalFonts.jkarta} !important`
              }}
            >
              Number of Panels
            </Typography>
            <Typography
              style={{
                fontSize: "0.9rem",
                fontWeight: 600,
                margin: "0 1rem 0 0"
              }}
            >
              {numberOfPanels}
            </Typography>
          </Stack>
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between",
              marginBottom: " 0.3rem"
            }}
          >
            <Typography
              style={{
                fontSize: "0.9rem",
                fontWeight: 600,
                margin: 0,
                fontFamily: `${globalFonts.jkarta} !important`
              }}
            >
              Sub Total
            </Typography>
            <Typography
              style={{
                fontSize: "0.9rem",
                fontWeight: 600,
                margin: "0 1rem 0 0"
              }}
            >
              ₹ {grossAmount ? Math.ceil(grossAmount) : 0}
            </Typography>
          </Stack>
          {expressDiscountPrice ? (
            <Stack
              direction="row"
              sx={{
                justifyContent: "space-between",
                marginBottom: " 0.3rem"
              }}
            >
              <Typography
                style={{ fontSize: "0.9rem", fontWeight: 600, margin: 0 }}
              >
                Express
              </Typography>
              <Typography
                style={{
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  margin: "0 1rem 0 0"
                }}
              >
                ₹ {expressDiscountPrice ? Math.ceil(expressDiscountPrice) : 0}
              </Typography>
            </Stack>
          ) : (
            <></>
          )}
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between"
            }}
          >
            <Typography
              style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}
            >
              Total Before Discount
            </Typography>
            <Typography
              style={{
                fontSize: "14px",
                fontWeight: 600,
                margin: "0 1rem 0.3rem 0"
              }}
            >
              ₹ {totalBeforeDiscount}
            </Typography>
          </Stack>
          {discount ? (
            <Stack
              direction="row"
              sx={{
                justifyContent: "space-between",
                marginBottom: " 0.3rem"
                // borderBottom: "1px solid rgba(209, 209, 216, 1)"
              }}
            >
              <Typography
                style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}
              >
                Discount
              </Typography>
              <Typography
                style={{
                  fontSize: "14px",
                  fontWeight: 600,
                  margin: "0 1rem 0 0"
                }}
              >
                ₹ {discount}
              </Typography>
            </Stack>
          ) : (
            <></>
          )}
          {/* <Stack
            direction="row"
            sx={{
              justifyContent: "space-between",
              marginBottom: " 0.3rem"
            }}
          >
            <Typography
              style={{
                fontSize: "0.9rem",
                fontWeight: 600,
                margin: 0,
                fontFamily: `${globalFonts.jkarta} !important`
              }}
            >
              Discount
            </Typography>
            <Typography
              style={{
                fontSize: "0.9rem",
                fontWeight: 600,
                margin: "0 1rem 0 0",
                fontFamily: `${globalFonts.jkarta} !important`
              }}
            >
              {discount ? Math.round(discount) : 0}
            </Typography>
          </Stack> */}
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between"
              // borderBottom: "1px solid rgba(209, 209, 216, 1)"
            }}
          >
            <Typography
              style={{
                fontSize: "0.9rem",
                fontWeight: 600,
                margin: 0,
                fontFamily: `${globalFonts.jkarta} !important`
              }}
            >
              Net Amount
            </Typography>
            <Typography
              style={{
                fontSize: "0.9rem",
                fontWeight: 600,
                margin: "0 1rem 0 0",
                fontFamily: `${globalFonts.jkarta} !important`
              }}
            >
              ₹ {netAmount ? Math.ceil(netAmount) : 0}
            </Typography>
          </Stack>
        </Box>
      );
    }
    default: {
      const weight = checkoutservice?.lines?.reduce(
        (sum, line) => sum + line?.weight?.value,
        0
      );
      const totalQuantity = checkoutservice?.lines?.reduce(
        (sum, line) => sum + line.subQuantity,
        0
      );
      return (
        <Box sx={{ marginTop: 3, marginBottom: 1 }}>
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between"
            }}
          >
            <Typography
              style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}
            >
              Total Weight
            </Typography>
            <Typography
              style={{
                fontSize: "14px",
                fontWeight: 600,
                margin: "0 1rem 0 0"
              }}
            >
              {weight} Kg
            </Typography>
          </Stack>
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between"
            }}
          >
            <Typography
              style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}
            >
              Number of Garments
            </Typography>
            <Typography
              style={{
                fontSize: "14px",
                fontWeight: 600,
                margin: "0 1rem 0 0"
              }}
            >
              {totalQuantity}
            </Typography>
          </Stack>{" "}
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between"
            }}
          >
            <Typography
              style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}
            >
              Sub Total
            </Typography>
            <Typography
              style={{
                fontSize: "14px",
                fontWeight: 600,
                margin: "0 1rem 0 0"
              }}
            >
              {Math.ceil(grossAmount)}
            </Typography>
          </Stack>
          {expressDiscountPrice ? (
            <Stack
              direction="row"
              sx={{
                justifyContent: "space-between"
              }}
            >
              <Typography
                style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}
              >
                Express
              </Typography>
              <Typography
                style={{
                  fontSize: "14px",
                  fontWeight: 600,
                  margin: "0 1rem 0 0"
                }}
              >
                ₹ {expressDiscountPrice ? Math.ceil(expressDiscountPrice) : 0}
              </Typography>
            </Stack>
          ) : (
            <></>
          )}
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between"
            }}
          >
            <Typography
              style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}
            >
              Total Before Discount
            </Typography>
            <Typography
              style={{
                fontSize: "14px",
                fontWeight: 600,
                margin: "0 1rem 0.3rem 0"
              }}
            >
              ₹ {totalBeforeDiscount}
            </Typography>
          </Stack>
          {discount ? (
            <Stack
              direction="row"
              sx={{
                justifyContent: "space-between"
              }}
            >
              <Typography
                style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}
              >
                Discount
              </Typography>
              <Typography
                style={{
                  fontSize: "14px",
                  fontWeight: 600,
                  margin: "0 1rem 0 0"
                }}
              >
                ₹ {discount}
              </Typography>
            </Stack>
          ) : (
            <></>
          )}
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between"
            }}
          >
            <Typography
              style={{ fontSize: "14px", fontWeight: 600, margin: 0 }}
            >
              Grand Total
            </Typography>
            <Typography
              style={{
                fontSize: "14px",
                fontWeight: 600,
                margin: "0 1rem 0 0"
              }}
            >
              ₹ {totalPrice ? Math.ceil(totalPrice) : 0}
            </Typography>
          </Stack>
        </Box>
      );
    }
  }
};

export default CartSummary;
