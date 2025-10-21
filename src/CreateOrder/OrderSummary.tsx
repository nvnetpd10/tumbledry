import React, { useState } from "react";
import { makeStyles } from "@material-ui/core";
import { Container, Typography, Stack, Box } from "@mui/material";
import {
  ClipboardText,
  Lightning,
  QrCode,
  WhatsappLogo,
  Image
} from "@phosphor-icons/react";
import AcceptPaymentModal from "./components/AcceptPaymentModal";
import PackageDetailsModal from "./components/PackageDetailsModal";
import useCheckout from "@saleor/hooks/useCheckout";
import ButtonMui from "@saleor/components/ButtonMui";
import OrderPdfViewer from "./components/OrderPdfViewer";
import {
  getDiscount,
  getExpressCharges,
  getServiceNames,
  getSubTotalPrice,
  getTotalPrice,
  getTotalQuantity
} from "./utils";
import { useTheme } from "@material-ui/core";
import { ActionTypeEnum } from "@saleor/components/OrderCart/constant";
import ApplyCoupon from "./ApplyCoupon";
import SaveAndAcceptPayment from "./components/SaveAndAcceptPayment";
import { OrderTagsKey } from "./constants";

const useStyles = makeStyles(
  theme => ({
    container: {
      backgroundColor: "#F6F6F6",
      borderRadius: "8px",
      marginTop: 20,
      padding: theme.spacing(3),
      [theme.breakpoints.down("sm")]: {
        padding: theme.spacing(2)
      }
    },
    OrderSummaryrow: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: theme.spacing(1),
      "& p": {
        fontSize: 16,
        margin: 0,
        [theme.breakpoints.down("sm")]: {
          fontSize: 14
        }
      }
    },
    couponCode: {
      display: "flex",
      width: "100%",
      justifyContent: "center",
      alignItems: "center",
      marginBottom: theme.spacing(2)
    },
    saveText: {
      backgroundColor: "rgba(231, 122, 80, 0.1)",
      display: "flex",
      justifyContent: "center",
      border: "1px solid #E77A50",
      padding: "12px",
      borderRadius: "12px",
      alignItems: "center",
      maxWidth: "fit-content",
      fontSize: 15,
      fontWeight: 700,
      color: "#323130",
      [theme.breakpoints.down("sm")]: {
        fontSize: 13,
        padding: "0.1rem 0.8rem"
      }
    }
  }),
  { name: "OrderSummary" }
);

const OrderSummary = ({ selectedService }: { selectedService: string }) => {
  const [
    packageDetailsModalVisibility,
    setPackageDetailsModalVisibility
  ] = useState<boolean>(false);
  const [
    acceptPaymentModalVisibility,
    setAcceptPaymentModalVisibility
  ] = useState<boolean>(false);
  const [pdfViewerModalVisibility, setPdfViewerModalVisibility] = useState<
    boolean
  >(false);
  // const [expressLoading, setExpressLoading] = useState<boolean>(false);
  const classes = useStyles();
  const theme = useTheme();
  const {
    checkoutLines,
    checkout,
    handleSetCheckoutNull,
    orderTags,
    handleSetOrderTags,
    customersData
    // cart,
    // expressServiceOnOverall
  } = useCheckout();

  // const isExpress = cart?.isExpress || false;

  const handleClosePackageDetailsModal = () => {
    setPackageDetailsModalVisibility(false);
    // setPdfViewerModalVisibility(true);
  };

  const handleOpenPackageDetailsModal = () => {
    setPackageDetailsModalVisibility(true);
  };

  const handleApplyPromotions = () => {
    setPackageDetailsModalVisibility(false);
    setAcceptPaymentModalVisibility(true);
  };

  const handleOpenAcceptPaymentModal = () => {
    setAcceptPaymentModalVisibility(true);
  };

  const handleCloseAcceptPaymentModal = () => {
    setAcceptPaymentModalVisibility(false);
  };

  const handleOpenPdfViewerModal = () => {
    setPdfViewerModalVisibility(true);
  };

  const handleClosePdfViewerModal = () => {
    setAcceptPaymentModalVisibility(false);
    setPdfViewerModalVisibility(false);
    handleSetCheckoutNull();
  };

  const handleSkip = () => {
    setPdfViewerModalVisibility(true);
  };

  const currentServices = getServiceNames(checkoutLines);
  const totalQuantity = getTotalQuantity(checkoutLines);
  const subTotalPrice = getSubTotalPrice(checkout);
  const grandTotalPrice = getTotalPrice(checkout);
  const discount = getDiscount(checkout);
  const expressPrice = getExpressCharges(checkout);
  const totalBeforeDiscount = subTotalPrice + expressPrice;
  const iconMap: Record<string, JSX.Element> = {
    sendToWhatsApp: (
      <WhatsappLogo
        size={18}
        style={{ marginTop: "-0.5px", marginLeft: "1px" }}
      />
    ),
    sendImages: (
      <Image size={18} style={{ marginTop: "-0.5px", marginLeft: "1px" }} />
    ),
    printQRTags: (
      <QrCode size={18} style={{ marginTop: "-0.5px", marginLeft: "1px" }} />
    ),
    printBills: (
      <ClipboardText
        size={18}
        style={{ marginTop: "-0.5px", marginLeft: "1px" }}
      />
    )
  };

  // const afterATC = () => {
  //   setExpressLoading(false);
  // };

  // const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   const isChecked = e.target.checked;
  //   if (cart?.id) {
  //     setExpressLoading(true);
  //     if (isChecked) {
  //       expressServiceOnOverall(ActionTypeEnum.ADD, afterATC);
  //     } else {
  //       expressServiceOnOverall(ActionTypeEnum.REMOVE, afterATC);
  //     }
  //   }
  // };

  if (!Object.values(checkoutLines).some(value => value && value.length > 0)) {
    return <></>;
  }

  const customerWalletAmount =
    customersData?.customers?.edges?.[0]?.node?.walletBalance;
  const paidByCustomerAdvance =
    customerWalletAmount - grandTotalPrice < 0
      ? customerWalletAmount
      : grandTotalPrice;

  return (
    <Container className={classes.container} maxWidth="xl">
      <Typography
        variant="h3"
        component="h3"
        pt={2}
        pb={2}
        sx={{
          textAlign: "start",
          fontSize: { xs: 20, sm: 24 },
          fontWeight: 700
        }}
      >
        Order Summary
      </Typography>
      <div>
        <div className={classes.OrderSummaryrow}>
          <p style={{ fontWeight: "bold" }}>Service :</p>
          <p style={{ color: "#666666" }}>
            {currentServices?.length === 1
              ? currentServices[0]
              : currentServices.join(", ")}
          </p>
        </div>
        <div className={classes.OrderSummaryrow}>
          <p style={{ fontWeight: "bold" }}>Total Garments :</p>
          <p style={{ color: "#666666" }}>{totalQuantity}</p>
        </div>
        <div className={classes.OrderSummaryrow}>
          <p style={{ fontWeight: "bold" }}>Sub Total :</p>
          <p style={{ color: "#666666" }}>₹ {Math.ceil(subTotalPrice)}</p>
        </div>
        {expressPrice ? (
          <div className={classes.OrderSummaryrow}>
            <p style={{ fontWeight: "bold" }}>Express charges</p>
            <p style={{ color: "#666666" }}>₹ {Math.ceil(expressPrice)}</p>
          </div>
        ) : (
          <></>
        )}
        <div className={classes.OrderSummaryrow}>
          <p style={{ fontWeight: "bold" }}>Total Before Discount</p>
          <p style={{ color: "#666666" }}>₹ {Math.ceil(totalBeforeDiscount)}</p>
        </div>
        <div className={classes.OrderSummaryrow}>
          <p style={{ fontWeight: "bold" }}>Discount :</p>
          <p style={{ color: "#666666" }}>₹ {Math.ceil(discount)}</p>
        </div>
        <div className={classes.OrderSummaryrow}>
          <p style={{ fontWeight: "bold" }}>Paid By Customer (advance) :</p>
          <p style={{ color: "#666666" }}>
            ₹ {Math.ceil(paidByCustomerAdvance)}
          </p>
        </div>
        <div className={classes.OrderSummaryrow}>
          <p style={{ fontWeight: "bold" }}>Grand Total :</p>
          <p style={{ color: "#666666" }}>
            ₹ {Math.ceil(grandTotalPrice) - Math.ceil(paidByCustomerAdvance)}
          </p>
        </div>
      </div>
      <div style={{ width: "100%" }}>
        <ApplyCoupon width="100%" />
      </div>
      <Stack
        mt={2}
        mb={2}
        direction="row"
        spacing={2}
        sx={{
          justifyContent: "center",
          flexWrap: "wrap",
          gap: { xs: 1, sm: 2 }
        }}
      >
        {/* <div className={classes.saveText}>
          Save Rs 120 & Package 2000 on this bill
        </div>
        <div style={{ marginLeft: 0 }} className={classes.saveText}>
          Save Rs 150 more and package 5000 on
        </div>
        <div style={{ marginLeft: 0 }} className={classes.saveText}>
          Save Rs 150 more and package 5000 on
        </div> */}
      </Stack>

      <Stack
        // spacing={3}
        direction="row"
        flexWrap="wrap"
        justifyContent="center"
        gap={{ xs: 1, sm: 2 }}
        sx={{ flexGrow: 1 }}
      >
        {Object.keys(orderTags).map((key: string) => {
          if (key === OrderTagsKey.PRINTBILLS) {
            return;
          }

          const orderTag = orderTags[key];

          return (
            <ButtonMui
              key={key}
              onClick={() => handleSetOrderTags(key, !orderTag.enable)}
              buttonType={orderTag?.enable ? "primary" : "secondary"}
              sx={{
                backgroundColor: orderTag.enable
                  ? theme.palette.primary.main
                  : "#fff",
                color: orderTag.enable ? "#fff" : "black",
                borderRadius: "12px",
                fontSize: "12px",
                fontWeight: "600",
                padding: "9px 14px",
                ...(orderTag.enable ? {} : { border: "1.3px solid black" })
              }}
            >
              {orderTag?.tag}
              {iconMap[key]}
            </ButtonMui>
          );
        })}
      </Stack>

      <Stack
        direction="row"
        sx={{
          justifyContent: "end",
          alignItems: "center",
          marginBottom: 5,
          marginTop: 2,
          flexWrap: "wrap",
          paddingTop: 1,
          gap: {
            xs: 1,
            sm: 2
          }
        }}
      >
        <Box sx={{ marginTop: 1 }}>
          <SaveAndAcceptPayment
            handleOpenPackageDetailsModal={handleOpenPackageDetailsModal}
            handleOpenAcceptPaymentModal={handleOpenAcceptPaymentModal}
            showAcceptPaymentButton={true}
          />
        </Box>
        {/* <ButtonMui
          sx={{ minWidth: "10rem" }}
          buttonType="primary"
          onClick={handleOpenPackageDetailsModal}
        >
          Save Order
        </ButtonMui>
        <ButtonMui
          sx={{ minWidth: "10rem" }}
          buttonType="primary"
          onClick={handleOpenAcceptPaymentModal}
        >
          Accept Payment
        </ButtonMui> */}
      </Stack>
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
    </Container>
  );
};

export default OrderSummary;
