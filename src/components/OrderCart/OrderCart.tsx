import React, { useState } from "react";
import { makeStyles } from "@material-ui/core/styles";
import ButtonMui from "@saleor/components/ButtonMui";
import {
  Box,
  Typography,
  IconButton,
  Button,
  TextField,
  Container,
  Stack,
  InputAdornment,
  Grid
} from "@mui/material";
import { useLocalState } from "../../containers/LocalState/LocalState";
import ApplyCoupon from "./common/ApplyCoupon";
import DateAndTime from "./common/DateAndTime";
import EmptyCart from "./common/EmptyCart";
import StandardCart from "./Carts/StandardCart";
import BundleCart from "./Carts/BundleCart";
import CartSummary from "./common/CartSummary";
import StandardCartWithoutTopup from "./Carts/StandardCartWithoutTopup";
import CarpetCart from "./Carts/CarpetCart";
import CurtainCart from "./Carts/CurtainCart";
import ShoeCart from "./Carts/ShoeCart";
import PDFViewerModal from "@saleor/components/PdfViewerModal/PdfViewerModal";
import PackageDetailsModal from "@saleor/CreateOrder/components/PackageDetailsModal";
import AcceptPaymentModal from "@saleor/CreateOrder/components/AcceptPaymentModal";
import useCheckout from "@saleor/hooks/useCheckout";
import { SERVICESLUG } from "@saleor/CreateOrder/constant";
import { CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines } from "@saleor/containers/CheckoutState/types/CheckoutLinesUpdate";
import OrderPdfViewer from "@saleor/CreateOrder/components/OrderPdfViewer";
import DiscountOnServices from "./common/DiscountOnServices";
import ExpressDeliveryCart from "./common/ExpressDeliveryCart";
import SaveAndAcceptPayment from "@saleor/CreateOrder/components/SaveAndAcceptPayment";

const useStyles = makeStyles(
  theme => ({
    container: {
      border: "1px solid #e0e0e0",
      backgroundColor: "#f5f5f5",
      borderRadius: "24px",
      padding: "16px !important",
      minHeight: "100%",
      width: "100% !important",
      [theme.breakpoints.down("sm")]: {
        paddingLeft: "7px",
        paddingRight: "7px"
      }
    },
    itemCard: {
      backgroundColor: "#fff",
      borderRadius: "12px",
      padding: "16px",
      minHeight: "37.5rem",
      boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
      [theme.breakpoints.down("sm")]: {
        paddingLeft: "5px",
        paddingRight: "5px"
      },
      overflowY: "auto",
      overflowX: "hidden",
      maxHeight: "calc(100vh - 200px)",
      scrollbarColor: "#E77A50 #f5f5f5",
      "&::-webkit-scrollbar": {
        width: "6px"
      },
      "&::-webkit-scrollbar-thumb": {
        backgroundColor: "#E77A50",
        borderRadius: "4px"
      },
      "&::-webkit-scrollbar-track": {
        backgroundColor: "#f5f5f5"
      }
    },
    itemDetails: {
      display: "flex",
      alignItems: "center",
      gap: "8px"
    },
    textField: {
      margin: "8px 0",
      width: "100%"
    },
    applyButton: {
      backgroundColor: "#8bc34a",
      color: "#fff",
      "&:hover": {
        backgroundColor: "#7cb342"
      }
    },
    saveButton: {
      marginTop: "16px",
      backgroundColor: "#8bc34a",
      color: "#fff",
      width: "100%",
      "&:hover": {
        backgroundColor: "#7cb342"
      }
    },
    topup: {
      border: "1px solid rgba(60, 66, 66, 1)",
      borderRadius: 8,
      padding: "2px 12px 2px 4px"
    },
    heading: {
      color: "#454545",
      fontSize: 24,
      fontWeight: 600,
      padding: "3px 0 8px 0",
      margin: 0
    },
    inputDescription: {
      all: "unset",
      border: "1px solid rgba(209, 209, 216, 1)",
      borderRadius: 12,
      width: "calc(100% - 10px)",
      backgroundColor: theme.palette.common.white,
      fontSize: "12px",
      fontWeight: 400,
      height: 34,
      outline: "none",
      padding: "6px 0 6px 10px"
    }
  }),
  { name: "Order-Create" }
);
function groupByProduct(lines) {
  const groups = {};
  lines.forEach(line => {
    const productId = line.variant.product.id;
    if (!groups[productId]) groups[productId] = [];
    groups[productId].push(line);
  });
  return Object.values(groups);
}

const renderCart = (
  key: string,
  // service: {
  //   primary: string | null;
  //   subService: string | null;
  //   slug: string | null;
  //   serviceName: string | null;
  //   subServiceSlug: string | null;
  // },
  checkoutLines: Record<
    string,
    CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines[]
  >
) => {
  switch (key) {
    case SERVICESLUG.STEMIRON:
      return (
        <>
          {checkoutLines[key]?.map((item, index) => (
            <StandardCartWithoutTopup
              item={item}
              index={index}
              serviceSlug={key}
            />
          ))}
        </>
      );
    case SERVICESLUG.CLEANING:
      return (
        <>
          {checkoutLines[key]?.map((item, index) => (
            <StandardCart item={item} index={index} serviceSlug={key} />
          ))}
        </>
      );
    case SERVICESLUG.SHOES:
      return (
        <>
          {groupByProduct(checkoutLines[key]).map((group, groupIdx) => (
            <ShoeCart
              key={group[0].id}
              item={group[0]}
              index={groupIdx}
              serviceSlug={key}
              groupedLines={group}
            />
          ))}
        </>
      );
    case SERVICESLUG.CARPET:
      return (
        <>
          {checkoutLines[key]?.map((item, index) => (
            <CarpetCart item={item} index={index} serviceSlug={key} />
          ))}
        </>
      );
    case SERVICESLUG.CURTAIN:
      return (
        <>
          {checkoutLines[key]?.map((item, index) => (
            <CurtainCart item={item} index={index} serviceSlug={key} />
          ))}
        </>
      );
    default:
      return (
        <>
          {checkoutLines[key]?.map((item, index) => (
            <BundleCart item={item} index={index} serviceSlug={key} />
          ))}
        </>
      );
  }
};

const OrderCart = () => {
  const classes = useStyles();
  const {
    checkoutLines,
    handleSetCheckoutNull,
    selectedService
  } = useCheckout();

  // const [saveOrderModalVisibility, setSaveOrderModalVisibility] = useState<boolean>(false);
  const [pdfViewerModalVisibility, setPdfViewerModalVisibility] = useState<
    boolean
  >(false);
  const [
    packageDetailsModalVisibility,
    setPackageDetailsModalVisibility
  ] = useState<boolean>(false);
  const [
    acceptPaymentModalVisibility,
    setAcceptPaymentModalVisibility
  ] = useState<boolean>(false);

  // const handleOpenSaveOrderModal = () => {
  //   setSaveOrderModalVisibility(true);
  // };

  // const handleCloseSaveOrderModal = () => {
  //   setSaveOrderModalVisibility(false);
  // };

  const handleOpenPackageDetailsModal = () => {
    setPackageDetailsModalVisibility(true);
  };

  const handleOpenAcceptPaymentModal = () => {
    setAcceptPaymentModalVisibility(true);
  };

  const handleClosePackageDetailsModal = () => {
    setPackageDetailsModalVisibility(false);
  };

  const currentService =
    selectedService?.subServiceSlug || selectedService?.slug;
  // const handleSaveOrder = () => {
  //   setSaveOrderModalVisibility(false);
  //   setPackageDetailsModalVisibility(false);
  //   setPdfViewerModalVisibility(true);
  // };

  const handleClosePdfViewerModal = () => {
    handleSetCheckoutNull();
    setAcceptPaymentModalVisibility(false);
    setPdfViewerModalVisibility(false);
  };

  const handleSkip = () => {
    setPdfViewerModalVisibility(true);
  };

  const handleApplyPromotions = () => {
    setPackageDetailsModalVisibility(false);
    setAcceptPaymentModalVisibility(true);
  };

  const handleCloseAcceptPaymentModal = () => {
    setAcceptPaymentModalVisibility(false);
  };

  const handleOpenPdfViewerModal = () => {
    setPdfViewerModalVisibility(true);
  };

  const getTotalQuantity = (data): number => {
    return Object.keys(data).reduce((total, key) => {
      const value = data[key];
      if (Array.isArray(value) && value.length > 0) {
        const keyQuantity = value.reduce((sum, item) => {
          const subQty = item.subQuantity;
          const qtyToAdd = subQty && subQty > 0 ? subQty : item.quantity || 0;
          return sum + qtyToAdd;
        }, 0);
        total += keyQuantity;
      }
      return total;
    }, 0);
  };

  const totalQuantity = getTotalQuantity(checkoutLines);

  return (
    <Container maxWidth="xl" className={classes.container}>
      <h3 className={classes.heading}>All Items ({totalQuantity})</h3>
      <div className={classes.itemCard}>
        {Object.values(checkoutLines).some(
          value => value && value.length > 0
        ) ? (
          <>
            {Object.keys(checkoutLines).map(key =>
              checkoutLines[key] && checkoutLines[key].length > 0 ? (
                <Stack
                  direction="column"
                  sx={{
                    justifyContent: "space-between"
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 600,
                      padding: "3px 0 8px 0",
                      fontSize: "20px"
                    }}
                  >
                    {checkoutLines[key]?.[0]?.service?.parentServices?.length >
                    0
                      ? `${checkoutLines[key]?.[0]?.service?.parentServices[0]?.name} `
                      : `${checkoutLines[key]?.[0]?.service.name}`}
                  </Typography>
                  <Stack>{renderCart(key, checkoutLines)}</Stack>
                  <Box
                    style={{
                      marginTop: "1rem",
                      border: "1px solid rgba(0, 0, 0, 0.1)",
                      borderRadius: "12px"
                    }}
                  >
                    <Box
                      sx={{
                        marginTop: "8px",
                        paddingX: "8px",
                        paddingBottom: "8px"
                      }}
                    >
                      <Typography
                        sx={{
                          color: "#E77A50",
                          fontSize: "16px",
                          fontWeight: 500
                        }}
                      >
                        Add Service Details
                      </Typography>
                      <Stack spacing={1} sx={{ marginTop: "10px" }}>
                        <DateAndTime serviceSlug={key} />
                        <DiscountOnServices serviceSlug={key} />
                        <Stack
                          sx={{
                            marginTop: 3,
                            marginBottom: 1,
                            border: "1px solid rgba(0, 0, 0, 0.1)",
                            borderRadius: "12px",
                            padding: "12px"
                          }}
                        >
                          <ExpressDeliveryCart serviceSlug={key} />
                          <CartSummary service={key} />
                        </Stack>
                      </Stack>
                    </Box>
                  </Box>
                  <Box sx={{ marginBottom: "1rem" }}>
                    {/* <ApplyCoupon /> */}
                  </Box>
                </Stack>
              ) : (
                <></>
              )
            )}
            {/* <Box mt={3} display="flex" justifyContent="flex-end">
              <SaveAndAcceptPayment
                handleOpenPackageDetailsModal={handleOpenPackageDetailsModal}
                handleOpenAcceptPaymentModal={handleOpenAcceptPaymentModal}
              />
            </Box> */}
          </>
        ) : (
          <EmptyCart />
        )}

        {/* <Box mt={2}>
            <input
              className={classes.inputDescription}
              placeholder="Discount Reason(Optional)"
            />
          </Box> */}
        {/* <SaveOrderModal handleCloseSaveOrderModal={handleCloseSaveOrderModal} saveOrderModalVisibility={saveOrderModalVisibility} handleSaveOrder={handleSaveOrder} /> */}
        <PackageDetailsModal
          handleSkip={handleSkip}
          handleOpenPdfViewerModal={handleOpenPdfViewerModal}
          packageDetailsModalVisibility={packageDetailsModalVisibility}
          handleClosePackageDetailsModal={handleClosePackageDetailsModal}
          handleApplyPromotions={handleApplyPromotions}
        />
        <AcceptPaymentModal
          acceptPaymentModalVisibility={acceptPaymentModalVisibility}
          handleCloseAcceptPaymentModal={handleCloseAcceptPaymentModal}
          handlePdfViewerModal={handleOpenPdfViewerModal}
        />
        {pdfViewerModalVisibility ? (
          <OrderPdfViewer
            pdfViewerModalVisibility={pdfViewerModalVisibility}
            handleClosePdfViewerModal={handleClosePdfViewerModal}
          />
        ) : (
          <></>
        )}
      </div>
    </Container>
  );
};

export default OrderCart;
