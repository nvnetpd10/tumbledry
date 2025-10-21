import { useTheme } from "@material-ui/core";
import {
  Box,
  CircularProgress,
  FormControlLabel,
  Radio,
  RadioGroup,
  Stack,
  Typography,
  useMediaQuery
} from "@mui/material";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import DialogMui from "@saleor/components/DialogMui/DialogMui";
import OTPVerification from "@saleor/components/OtpVerficationModal/OtpVerificationModal";
import {
  useGetPackageListing,
  useGetUnPopularPackageListing
} from "@saleor/containers/CheckoutState/queries";
import useCheckout from "@saleor/hooks/useCheckout";
import useFormValidate from "@saleor/hooks/useFormValidate";
import { globalFonts } from "@saleor/theme";
import moment from "moment-timezone";
import React, { FC, useMemo, useState } from "react";
import AcceptPaymentPackage from "./AcceptPaymentPackage";
import {
  PackageActionsTypeEnum,
  PackageCartTypeEnum
} from "@saleor/types/globalTypes";
import { getExpressCharges, getSubTotalPrice } from "../utils";
import PackageListing from "./PackageListing";

interface PackageDetailsModalProps {
  packageDetailsModalVisibility: boolean;
  handleClosePackageDetailsModal: () => void;
  handleApplyPromotions: () => void;
  handleSkip: () => void;
  handleOpenPdfViewerModal: () => void;
}

interface packageDetailsModalDataProps {
  id: string;
  packageState: packageStateType;
  applyPromotion: boolean;
};

type PackageScreenType = "PACKAGE" | "OTP" | "PAYMENT" | "";

type packageStateType = "RECHARGE" | "BUY" | "ADVANCE" | "";

const PackageDetailsModal: FC<PackageDetailsModalProps> = ({
  packageDetailsModalVisibility,
  handleClosePackageDetailsModal,
  handleApplyPromotions,
  handleOpenPdfViewerModal,
  handleSkip
}) => {
  const {
    checkoutLoading,
    cart,
    addPackageCheckout,
    confirmPackageOnOrder,
    completeCheckoutAll,
    checkout,
    customerPackageBuy
  } = useCheckout();
  const [screen, setScreen] = useState<PackageScreenType>("PACKAGE");

  const theme = useTheme();

  const [packageDetailsModalData, setPackageDetailsModalData] = useState<
    packageDetailsModalDataProps
  >({
    id: "",
    packageState: "",
    applyPromotion: false
  });
  const [acceptPayment, setAcceptPayment] = useState<boolean>(false);
  const [explorePackage, setExplorePackage] = useState<boolean>(false);
  const {
    data: packageList,
    loading: packageListLoading,
    refetch: packageListDataRefetch
  } = useGetPackageListing({
    displayLoader: true,
    skip: !(packageDetailsModalVisibility && cart?.id),
    variables: {
      cartId: cart?.id
    },
    onCompleted: data => {
      const packagelistData = data?.cartPackages || [];
      if (packagelistData.length !== 0 && packageDetailsModalData.id) {
        const selectedPackage = packagelistData.find(
          item => item.validPackage.id === packageDetailsModalData.id
        );
        // const isApplicable = selectedPackage.applicable;
        const isApply = selectedPackage.actions?.includes(
          PackageActionsTypeEnum.APPLY
        );
        // const payExtra = Math.ceil(selectedPackage?.payExtraAmount || 0);
        // const isBuy =
        //   selectedPackage.packageAs === PackageCartTypeEnum.PopularPackage ||
        //   selectedPackage.packageAs === PackageCartTypeEnum.UnpopularPackages;

        setPackageDetailsModalData(prev => ({
          ...prev,
          id: isApply ? prev.id : "",
          packageState: ""
        }));
      }
    },
    onError: err => {
      console.error("error while package listing");
    }
  });

  const {
    data: unPopularPackageList,
    loading: unPopularPackageListLoading,
    refetch: unPopularPackageListRefetch
  } = useGetUnPopularPackageListing({
    displayLoader: true,
    skip: !explorePackage,
    variables: {
      cartId: cart?.id
    },
    onError: err => {
      console.error("error while unPopular package listing");
    }
  });

  const [addPackage, { loading: addPackageLoading }] = addPackageCheckout;
  const [
    confirmPackage,
    { loading: confirmPackageLoading }
  ] = confirmPackageOnOrder;

  const packagelistData = [
    ...(packageList?.cartPackages ?? []),
    ...(unPopularPackageList?.cartUnpopularPackages ?? [])
  ];

  const subTotalPrice = useMemo(() => getSubTotalPrice(checkout), [checkout]);
  const expressPrice = useMemo(() => getExpressCharges(checkout), [checkout]);
  const orderTotal = subTotalPrice + expressPrice || 0;

  // useEffect(() => {
  //   if (packageDetailsModalVisibility && slectedService) {
  //     updateShippingMethod(slectedService);
  //   }
  // }, [packageDetailsModalVisibility]);

  const handleRadioChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPackageDetailsModalData({
      id: event.target.value,
      packageState: "",
      applyPromotion: false
    });
  };

  const packageListRefetch = () => {
    packageListDataRefetch();
    setExplorePackage(false); // Reset explore package state after Buy
  };

  const { errors, validate } = useFormValidate(packageDetailsModalData, [
    { key: "id", title: "Package" }
  ]);

  const handleCloseAcceptPaymentModal = () => {
    const selectedPackage = packagelistData.find(
      item => item.validPackage?.id === packageDetailsModalData.id
    );
    const isApply =
      selectedPackage &&
      selectedPackage.actions?.includes(PackageActionsTypeEnum.APPLY);
    setAcceptPayment(false);
    setScreen("PACKAGE");
    setPackageDetailsModalData({
      id: isApply ? packageDetailsModalData.id : "",
      packageState: "",
      applyPromotion: false
    });
  };

  const handleRecharge = (packageId: string) => {
    setScreen("PAYMENT");
    setAcceptPayment(true);
    setPackageDetailsModalData({
      id: packageId,
      packageState: "RECHARGE",
      applyPromotion: false
    });
  };

  const handleAdjustAsAdvance = (packageId: string, applyPromotion?: boolean) => {
    setScreen("PAYMENT");
    setAcceptPayment(true);
    setPackageDetailsModalData({
      id: packageId,
      packageState: "ADVANCE",
      applyPromotion: applyPromotion ? applyPromotion : false
    });
  };

  const handleExplorePackage = () => {
    setExplorePackage(true);
  };

  const handleBuyPackage = (packageId: string) => {
    setScreen("PAYMENT");
    setAcceptPayment(true);
    setPackageDetailsModalData({
      id: packageId,
      packageState: "BUY",
      applyPromotion: false
    });
  };

  const handleCloseDialog = () => {
    setScreen("PACKAGE");
    handleClosePackageDetailsModal();
    setPackageDetailsModalData({
      id: "",
      packageState: "",
      applyPromotion: false
    });
    setExplorePackage(false);
  };

  const handleOTPClose = (params?: { amount: number; amountType: string }) => {
    const amountDetails = params || {};
    confirmPackage({
      variables: {
        cartId: cart?.id,
        // otp,
        skipOtp: true // Currently disable the otp flow for all stores, will be enabled later
      }
    }).then(response => {
      const packageErrors =
        response.data.confirmPackageOnCart.packageErrors || [];
      if (packageErrors.length === 0) {
        try {
          handleAdjustAsAdvance(packageDetailsModalData.id, true)
          // completeCheckoutAll(amountDetails).then(response => {
          //   const orderIds = response;
          //   if (Array.isArray(orderIds) && orderIds.length) {
          //     handleOpenPdfViewerModal();
          //     handleCloseDialog();
          //   }
          // });
        } catch (error) {
          console.error("CompleteCheckoutAll Error", error);
        }
      }
    });
  };

  const handleApplyPromotionClick = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      addPackage({
        variables: {
          cartId: cart?.id,
          packageId: packageDetailsModalData.id
        }
      }).then(response => {
        const errors = !!response.data.addPackageToCart.packageErrors?.length;
        if (!errors) {
          // setScreen("OTP");
          // Setting OTP screen is currently disabled for store, will be enabled later
          handleOTPClose();
        }
      });
    }
  };

  const handleResendOtp = () => {
    addPackage({
      variables: {
        cartId: cart?.id,
        packageId: packageDetailsModalData.id
      }
    });
  };

  const handleSkipButtonClick = () => {
    handleApplyPromotions();
  };

  const loading =
    packageListLoading ||
    checkoutLoading ||
    addPackageLoading ||
    unPopularPackageListLoading ||
    confirmPackageLoading;

  return (
    <DialogMui
      title={screen === "OTP" ? "OTP Verification" : "Package Details"}
      sxTitle={{
        fontSize: "1.25rem",
        color: "#000",
        fontWeight: 600,
        fontFamily: globalFonts.jkarta
      }}
      openDialog={packageDetailsModalVisibility}
      onClose={handleCloseDialog}
    >
      {loading && (
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(255, 255, 255, 0.8)",
            zIndex: 9999,
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
          }}
        >
          <CircularProgress sx={{ color: theme.palette.primary.main }} />
        </Box>
      )}
      <>
        {(() => {
          switch (screen) {
            case "OTP":
              return (
                <OTPVerification
                  customSentText={"your mobile Number"}
                  handleOTPClose={handleOTPClose}
                  resendOtp={handleResendOtp}
                  otpLength={6}
                />
              );
            case "PAYMENT":
              return (
                <AcceptPaymentPackage
                  acceptPaymentModalVisibility={acceptPayment}
                  handleCloseAcceptPaymentModal={handleCloseAcceptPaymentModal}
                  pkgData={packageDetailsModalData}
                  packageList={packagelistData}
                  packageListRefetch={packageListRefetch}
                  handleOTPClose={handleOTPClose}
                  loading={loading}
                  handlePdfViewerModal={handleOpenPdfViewerModal}
                />
              );
            default:
              return (
                <PackageListing
                  packagelistData={packagelistData}
                  errors={errors}
                  orderTotal={orderTotal}
                  explorePackage={explorePackage}
                  handleExplorePackage={handleExplorePackage}
                  packageDetailsModalData={packageDetailsModalData}
                  handleRadioChange={handleRadioChange}
                  handleBuyPackage={handleBuyPackage}
                  handleRecharge={handleRecharge}
                  handleAdjustAsAdvance={handleAdjustAsAdvance}
                  handleApplyPromotionClick={handleApplyPromotionClick}
                  handleSkipButtonClick={handleSkipButtonClick}
                />
              );
          }
        })()}
      </>
    </DialogMui>
  );
};

export default PackageDetailsModal;
