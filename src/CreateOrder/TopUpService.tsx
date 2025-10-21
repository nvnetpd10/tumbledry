import React, { useState } from "react";
import { Container, Typography } from "@mui/material";
import { Stack } from "@mui/material";
import { makeStyles } from "@material-ui/core";
import ButtonMui from "../components/ButtonMui/ButtonMui";
import { topupServiceTabData } from "./orderData";
import TopUpServiceOnItem from "./TopupServices/TopUpServiceOnItem";
import TopUpDescription from "./TopupServices/TopUpDescription";
import TopUpBrandTab from "./TopupServices/TopUpBrandTab";
import ToUpColorsTab from "./TopupServices/ToUpColorsTab";
import PackageDetailsModal from "@saleor/CreateOrder/components/PackageDetailsModal";
import PDFViewerModal from "@saleor/components/PdfViewerModal/PdfViewerModal";
import AcceptPaymentModal from "@saleor/CreateOrder/components/AcceptPaymentModal";
import useCheckout from "@saleor/hooks/useCheckout";
import { useHistory, useLocation, useParams } from "react-router";
import OrderPdfViewer from "./components/OrderPdfViewer";
import ScreenLoader from "@saleor/components/ScreenLoader";
import { NotePencil } from "@phosphor-icons/react";
import { globalFonts } from "@saleor/theme.ts";
import TopUpCart from "./TopupServices/TopUpCart";
import SaveAndAcceptPayment from "./components/SaveAndAcceptPayment";

const useStyles = makeStyles(
  theme => ({
    tab: {
      borderBottom: "1px solid #D9E0DE",
      // boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
      // borderRadius: 8,
      marginTop: "0.5rem",
      padding: "0rem !important"
    },
    buttonStack: {
      justifyContent: "end",
      padding: "1rem 0",
      marginTop: "2rem",
      flexWrap: "wrap",
      gap: theme.spacing(1),
      [theme.breakpoints.down("sm")]: {
        marginTop: "1.5rem"
      }
    },
    mainContainer: {
      border: "2px solid #E7E7E7",
      padding: "1rem 0rem",
      borderRadius: "1.4rem",
      backgroundColor: "#ffffff",
      marginBottom: "1rem"
    }
  }),
  { name: "TopupServices" }
);

const renderTopUpServices = (currentTabId, productId, serviceSlug: string) => {
  const selectedTab = topupServiceTabData?.find(
    item => item.id === currentTabId
  );
  switch (selectedTab?.name) {
    case "Defect/Description":
      return (
        <TopUpDescription productId={productId} serviceSlug={serviceSlug} />
      );
    case "Brand":
      return <TopUpBrandTab productId={productId} serviceSlug={serviceSlug} />;
    case "Color":
      return <ToUpColorsTab productId={productId} serviceSlug={serviceSlug} />;
    default:
      return (
        <TopUpServiceOnItem productId={productId} serviceSlug={serviceSlug} />
      );
  }
};
const TopUpService = ({ location, match }) => {
  const {
    checkoutLines,
    handleSetCheckoutNull,
    addExtraData,
    orderTags,
    handleSetOrderTags
  } = useCheckout();
  const { serviceSlug } = useParams<{ serviceSlug: string }>();
  const productId = match.params.addonId;
  const selectedLineVariantName =
    checkoutLines?.[serviceSlug]?.find(obj => obj?.id === productId)?.variant
      ?.name || "";
  const classes = useStyles();
  const [pdfViewerModalVisibility, setPdfViewerModalVisibility] = useState<
    boolean
  >(false);

  const selectedLine = checkoutLines?.[serviceSlug]?.find(
    item => item?.id === productId
  );

  const [
    acceptPaymentModalVisibility,
    setAcceptPaymentModalVisibility
  ] = useState<boolean>(false);

  const [
    packageDetailsModalVisibility,
    setPackageDetailsModalVisibility
  ] = useState<boolean>(false);

  const url = useLocation();
  const history = useHistory();

  const handleRedirect = () => {
    const trimmedPath = url.pathname
      .split("/")
      .slice(0, 3)
      .join("/");
    history.push(trimmedPath);
  };

  const handleClosePdfViewerModal = () => {
    handleSetCheckoutNull();
    handleRedirect();
    setPdfViewerModalVisibility(false);
    setAcceptPaymentModalVisibility(false);
  };

  const handleOpenPdfViewerModal = () => {
    setPdfViewerModalVisibility(true);
  };

  const handleOpenPackageDetailsModal = () => {
    setPackageDetailsModalVisibility(true);
  };

  const handleClosePackageDetailsModal = () => {
    setPackageDetailsModalVisibility(false);
  };

  const handleSkip = () => {
    setPdfViewerModalVisibility(true);
  };

  const handleCloseAcceptPaymentModal = () => {
    setAcceptPaymentModalVisibility(false);
  };

  const handleOpenAcceptPaymentModal = () => {
    setAcceptPaymentModalVisibility(true);
  };


  const handleApplyPromotions = () => {
    setPackageDetailsModalVisibility(false);
    setAcceptPaymentModalVisibility(true);
  };

  const [currentTabId, setCurrentTabId] = useState(topupServiceTabData[0]?.id);
  if (!checkoutLines[serviceSlug]?.length) {
    return <ScreenLoader />;
  }

  return (
    <>
      <Container maxWidth="xl" className={classes.mainContainer}>
        {pdfViewerModalVisibility ? (
          <OrderPdfViewer
            pdfViewerModalVisibility={pdfViewerModalVisibility}
            handleClosePdfViewerModal={handleClosePdfViewerModal}
          />
        ) : (
          <></>
        )}
        <AcceptPaymentModal
          acceptPaymentModalVisibility={acceptPaymentModalVisibility}
          handleCloseAcceptPaymentModal={handleCloseAcceptPaymentModal}
          handlePdfViewerModal={handleOpenPdfViewerModal}
        />
        <PackageDetailsModal
          handleSkip={handleSkip}
          packageDetailsModalVisibility={packageDetailsModalVisibility}
          handleClosePackageDetailsModal={handleClosePackageDetailsModal}
          handleApplyPromotions={handleApplyPromotions}
        />
        <Stack
          direction="row"
          sx={{ justifyContent: "end", alignItems: "center" }}
        >
          {/* <Typography
          sx={{ fontSize: { xs: 24, md: 32 }, fontWeight: 700 }}
          variant="h2"
        >
          Order Management
        </Typography> */}

          <ButtonMui
            onClick={() => {
              history.goBack();
            }}
            buttonType="primary"
            sx={{
              borderRadius: "0.7rem"
            }}
          >
            <Typography
              sx={{
                fontSize: "0.9rem",
                fontWeight: 600
                //  fontFamily: `${globalFonts.poppins} !important`
              }}
            >
              Edit Items{" "}
            </Typography>
            <NotePencil size={20} color="#fcfcfc" />
          </ButtonMui>
        </Stack>
        <Typography
          sx={{
            fontSize: 26,
            fontWeight: 700,
            // color: "#A8C820",
            textAlign: "start",
            marginLeft: 1,
            marginTop: 2
          }}
          variant="h4"
        >
          {selectedLineVariantName}
        </Typography>
        <Stack
          className={classes.tab}
          direction="row"
          sx={{
            justifyContent: "start",
            overflowX: "auto",
            gap: { xs: "1rem", sm: "2rem" },
            padding: "0.5rem"
          }}
        >
          {topupServiceTabData?.map(item => (
            <Typography
              key={item?.id}
              sx={{
                fontSize: { xs: 14 }, // Smaller font size for smaller screens
                fontWeight: currentTabId === item?.id ? 700 : 500,
                fontFamily: `${globalFonts.poppins}`,
                color: currentTabId === item?.id ? "#E57950" : "#868E8B",
                padding: "1rem 0rem 0.5rem 0rem",
                cursor: "pointer",
                borderBottom:
                  currentTabId === item?.id ? "3px solid #E57950" : "none",
                whiteSpace: "nowrap" // Prevent text from wrapping
              }}
              variant="body1"
              onClick={() => {
                setCurrentTabId(item?.id);
              }}
            >
              {item?.name}
            </Typography>
          ))}
        </Stack>

        {renderTopUpServices(currentTabId, productId, serviceSlug)}
      </Container>
      {currentTabId === "t1" && (
        <Container maxWidth="xl" className={classes.mainContainer}>
          <Stack spacing={3} className={classes.buttonStack} direction="row">
            {/* {Object.keys(orderTags).map((key: string) => {
          const orderTag: {
            tag: string;
            enable: boolean; 
          } = orderTags[key];
          return (
            <ButtonMui
              onClick={() => {
                handleSetOrderTags(key, !orderTag.enable);
              }}
              buttonType={orderTag?.enable ? "primary" : "secondary"}
            >
              {orderTag?.tag}
            </ButtonMui>
          );
        })} */}
            <TopUpCart productId={productId} serviceSlug={serviceSlug} />
            <SaveAndAcceptPayment
              handleOpenPackageDetailsModal={handleOpenPackageDetailsModal}
              handleOpenAcceptPaymentModal={handleOpenAcceptPaymentModal}
            />
          </Stack>
        </Container>
      )}
    </>
  );
};

export default TopUpService;
