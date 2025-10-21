import React, { FC, useEffect, useMemo, useState } from "react";
import {
  Box,
  CircularProgress,
  InputLabel,
  Stack,
  Typography
} from "@mui/material";
import CustomSelect from "@saleor/components/CustomSelect/CustomSelect";
import InputTextMui from "@saleor/components/InputTextMui/InputTextMui";
import useFormValidate from "@saleor/hooks/useFormValidate";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import DialogMui from "@saleor/components/DialogMui/DialogMui";
import useCheckout from "@saleor/hooks/useCheckout";
import { useTheme } from "@material-ui/core";
import { getExpressCharges, getSubTotalPrice, getTotalPrice } from "../utils";
import { paymentModeOptions } from "../constant";
import useRouter from "use-react-router";
import OrderPdfViewer from "./OrderPdfViewer";
import OTPVerification from "@saleor/components/OtpVerficationModal/OtpVerificationModal";
import OrderAndPackageConfirmationModal from "./OrderAndPackageConfirmationModal";

interface AcceptPaymentPackageProps {
  handleCloseAcceptPaymentModal: () => void;
  acceptPaymentModalVisibility: boolean;
  pkgData: {
    id: string;
    packageState: string;
  };
  packageListRefetch: () => void;
  packageList: any;
  handleOTPClose: (params?: { amount: number; amountType: string }) => void;
  loading?: boolean;
  handlePdfViewerModal: () => void;
}

const AcceptPaymentPackage: FC<AcceptPaymentPackageProps> = ({
  acceptPaymentModalVisibility,
  handleCloseAcceptPaymentModal,
  pkgData,
  packageListRefetch,
  packageList,
  handleOTPClose,
  loading = false,
  handlePdfViewerModal
}) => {
  const {
    packageCustomerRecharge,
    customerPackageBuy,
    packagePaymentCreate,
    packagePaymentConfirm,
    addPackageCheckout,
    addPackageToWallet,
    cart,
    checkout,
    completeCheckoutAll,
    checkoutLoading
  } = useCheckout();
  const { location } = useRouter();
  const theme = useTheme();
  const subTotalPrice = useMemo(() => getSubTotalPrice(checkout), [checkout]);
  const expressPrice = useMemo(() => getExpressCharges(checkout), [checkout]);
  const orderTotal = subTotalPrice + expressPrice || 0;
  const isAdvance = pkgData.packageState === "ADVANCE";
  const applyPromotion = pkgData.applyPromotion;
  const customerId = decodeURIComponent(location?.pathname?.split("/")[2]);
  const [acceptPaymentModalData, setAcceptPaymentModalData] = useState({
    advanceAmount: 0,
    paymentMode: paymentModeOptions[0]
  });
  const [screen, setScreen] = useState<"PAYMENT" | "OTP" | "PDF">("PAYMENT");
  const [showSuccessModal, setShowSuccessModal] = useState({
    state: false,
    heading: ""
  });
  const [pdfViewerModalVisibility, setPdfViewerModalVisibility] = useState<
    boolean
  >(false);

  const [
    packageAdvanceToWallet,
    { loading: packageAdvanceToWalletLoading }
  ] = addPackageToWallet;

  const [addPackage, { loading: addPackageLoading }] = addPackageCheckout;

  const [
    rechargePackage,
    { loading: packageLoading }
  ] = packageCustomerRecharge;

  const [
    packageBuy,
    { loading: packageBuyLoading }
  ] = customerPackageBuy;

  const [
    packagePaymentStart,
    { loading: packagePaymentStartLoading }
  ] = packagePaymentCreate;

  const [
    packagePaymentFinal,
    { loading: packagePaymentFinalLoading, data: packagePaymentFinalData }
  ] = packagePaymentConfirm;

  useEffect(() => {
    if (!acceptPaymentModalVisibility && !packageList?.length) return;

    const selectedPackage = packageList?.find(
      (pkg: any) => pkg?.validPackage?.id === pkgData.id
    );

    const payExtra = Math.ceil(selectedPackage.payExtraAmount);

    if (isAdvance) {
      if (payExtra <= 0) {
        handleConfirm();
      } else {
        const walletBalance =
          selectedPackage.validPackage?.packageCustomer?.balanceAmount || 0;
        setAcceptPaymentModalData({
          advanceAmount: payExtra,
          paymentMode: paymentModeOptions[0]
        });
      }
    } else {
      setAcceptPaymentModalData({
        advanceAmount: selectedPackage?.validPackage?.amount ?? 0,
        paymentMode: paymentModeOptions[0]
      });
    }
  }, []);

  const { errors, validate } = useFormValidate(acceptPaymentModalData, [
    {
      key: "advanceAmount",
      title: "Advance Amount"
    },
    { key: "paymentMode", title: "Payment Mode" }
  ]);

  const handleConfirm = async () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      try {
        if (isAdvance) {
          if (!applyPromotion) {
            const response = await packageAdvanceToWallet({
              variables: {
                customerId,
                packageId: pkgData.id
              }
            });

            const errors =
              response?.data?.packageAdvanceToWallet?.packageErrors;
            if (errors && errors.length) {
              console.error("packageAdvanceToWallet Errors:", errors);
              return;
            }

            const orderIds = await completeCheckoutAll({
              amount: acceptPaymentModalData?.advanceAmount,
              amountType: acceptPaymentModalData?.paymentMode
            });

            if (Array.isArray(orderIds) && orderIds.length) {
              setShowSuccessModal({
                state: true,
                heading: "Order Created Successfully"
              });

              // Hide after 2 seconds
              setTimeout(() => {
                setShowSuccessModal({ state: false, heading: "" });
                handlePdfViewerModal();
                setAcceptPaymentModalData({
                  advanceAmount: 0,
                  paymentMode: paymentModeOptions[0]
                });
              }, 2000);
            }

            return;
          } else {
            const orderIds = await completeCheckoutAll({
              amount: acceptPaymentModalData?.advanceAmount,
              amountType: acceptPaymentModalData?.paymentMode
            });

            if (Array.isArray(orderIds) && orderIds.length) {
              setShowSuccessModal({
                state: true,
                heading: "Order Created Successfully"
              });

              // Hide after 2 seconds
              setTimeout(() => {
                setShowSuccessModal({ state: false, heading: "" });
                handlePdfViewerModal();
                setAcceptPaymentModalData({
                  advanceAmount: 0,
                  paymentMode: paymentModeOptions[0]
                });
              }, 2000);
            }

            return;
          }
        }

        if (pkgData.packageState === "BUY") {
          const packageBuyResponse = await packageBuy({
            variables: {
              customerId,
              packageId: pkgData.id
            }
          });
          const packageBuyErrors = !!packageBuyResponse?.data
            ?.packageCustomerCreate?.packageErrors?.length;
          if (!packageBuyErrors) {
            const packageCustomerSubscriptionId =
              packageBuyResponse?.data?.packageCustomerCreate
                ?.packageCustomerSubscription?.id;
            const packagePaymentStartResponse = await packagePaymentStart({
              variables: {
                ids: [packageCustomerSubscriptionId],
                input: {
                  currency: "INR",
                  gateway: "mirumee.payments.paytm",
                  paymentType: "LINK",
                  user: customerId
                }
              }
            });
            const packagePaymentStartErrors = !!packagePaymentStartResponse
              ?.data?.paymentCreate?.paymentErrors?.length;
            if (!packagePaymentStartErrors) {
              const paymentId =
                packagePaymentStartResponse?.data?.paymentCreate?.payment?.id;

              const packagePaymentFinalResponse = await packagePaymentFinal({
                variables: {
                  paymentId
                }
              });
              const errors =
                packagePaymentFinalResponse?.data?.paymentConfirm
                  ?.paymentErrors;
              if (!errors || !errors.length) {
                setShowSuccessModal({
                  state: true,
                  heading: "Package Purchased Successfully"
                });

                // Hide after 2 seconds
                setTimeout(() => {
                  setShowSuccessModal({ state: false, heading: "" });
                  setScreen("PDF");
                  setPdfViewerModalVisibility(true);
                  setAcceptPaymentModalData({
                    advanceAmount: 0,
                    paymentMode: ""
                  });
                  packageListRefetch();
                }, 2000);
              }
            }
          }
        } else {
          const packageRechargeResponse = await rechargePackage({
            variables: {
              customerId,
              packageId: pkgData.id
            }
          });
          const packageRechargeErrors = !!packageRechargeResponse?.data
            ?.packageCustomerAddAmount?.packageErrors?.length;

          if (!packageRechargeErrors) {
            const packageCustomerSubscriptionId =
              packageRechargeResponse?.data?.packageCustomerAddAmount
                ?.packageCustomerSubscription?.id;
            const packagePaymentStartResponse = await packagePaymentStart({
              variables: {
                ids: [packageCustomerSubscriptionId],
                input: {
                  currency: "INR",
                  gateway: "mirumee.payments.paytm",
                  paymentType: "LINK",
                  user: customerId
                }
              }
            });
            const packagePaymentStartErrors = !!packagePaymentStartResponse
              ?.data?.paymentCreate?.paymentErrors?.length;
            if (!packagePaymentStartErrors) {
              const paymentId =
                packagePaymentStartResponse?.data?.paymentCreate?.payment?.id;

              const packagePaymentFinalResponse = await packagePaymentFinal({
                variables: {
                  paymentId
                }
              });
              const errors =
                packagePaymentFinalResponse?.data?.paymentConfirm
                  ?.paymentErrors;
              if (!errors || !errors.length) {
                setShowSuccessModal({
                  state: true,
                  heading: "Package Recharged Successfully"
                });

                // Hide after 2 seconds
                setTimeout(() => {
                  setShowSuccessModal({ state: false, heading: "" });
                  setScreen("PDF");
                  setPdfViewerModalVisibility(true);
                  setAcceptPaymentModalData({
                    advanceAmount: 0,
                    paymentMode: ""
                  });
                  packageListRefetch();
                }, 2000);
              }
            }
          }
        }
      } catch (error) {
        console.error("CompleteCheckoutAll Error", error);
      }
    }
  };

  const handleClosePdfViewerModal = () => {
    setPdfViewerModalVisibility(false);
    handleCloseAcceptPaymentModal();
  };

  const handleResendOtp = () => {
    addPackage({
      variables: {
        cartId: cart?.id,
        packageId: pkgData.id
      }
    });
  };

  const handleSkip = async () => {
    try {
      // const orderIds = await completeCheckoutAll({});
      // if (Array.isArray(orderIds) && orderIds.length) {
      //   handlePdfViewerModal();
      // }
      if (!applyPromotion) {
        packageAdvanceToWallet({
          variables: {
            customerId,
            packageId: pkgData.id
          }
        }).then(async response => {
          const orderIds = await completeCheckoutAll({});
          if (Array.isArray(orderIds) && orderIds.length) {
            handlePdfViewerModal();
            setAcceptPaymentModalData({
              advanceAmount: 0,
              paymentMode: paymentModeOptions[0]
            });
          }
          return;
        });
      } else {
        const orderIds = await completeCheckoutAll({});
        if (Array.isArray(orderIds) && orderIds.length) {
          handlePdfViewerModal();
          setAcceptPaymentModalData({
            advanceAmount: 0,
            paymentMode: paymentModeOptions[0]
          });
        }
        return;
      }
    } catch (error) {
      console.error("CompleteCheckoutAll Error", error);
    }
  };

  const isLoading =
    packageAdvanceToWalletLoading ||
    packageLoading ||
    packageBuyLoading ||
    addPackageLoading ||
    loading ||
    checkoutLoading ||
    packagePaymentStartLoading ||
    packagePaymentFinalLoading;

  const rawInvoice =
    packagePaymentFinalData?.paymentConfirm?.packageCustomerSubscription?.[0]
      ?.invoiceTemplate || [];

  return (
    <>
      <DialogMui
        title="Accept Payment"
        openDialog={acceptPaymentModalVisibility}
        onClose={handleCloseAcceptPaymentModal}
      >
        {isLoading && (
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
              case "PDF":
                return (
                  <OrderPdfViewer
                    rawHtml={rawInvoice}
                    pdfViewerModalVisibility={pdfViewerModalVisibility}
                    handleClosePdfViewerModal={handleClosePdfViewerModal}
                  />
                );
              default:
                return (
                  <Stack spacing={4}>
                    <Stack>
                      <InputTextMui
                        type="text"
                        label="Advance Amount"
                        disabled={!isAdvance}
                        value={acceptPaymentModalData.advanceAmount}
                        onChange={event => {
                          setAcceptPaymentModalData(prevData => ({
                            ...prevData,
                            advanceAmount:
                              event.target.value >= 0 ? event.target.value : 0
                          }));
                        }}
                      />
                      {errors?.advanceAmount && (
                        <Typography color="error">
                          {errors?.advanceAmount}
                        </Typography>
                      )}
                    </Stack>

                    <Stack spacing={1}>
                      <InputLabel
                        sx={{
                          fontSize: "14px",
                          fontWeight: 500,
                          color: "#333"
                        }}
                      >
                        Pay as
                      </InputLabel>
                      <CustomSelect
                        type="text"
                        fullWidth={true}
                        options={paymentModeOptions}
                        value={acceptPaymentModalData.paymentMode}
                        onChange={event => {
                          setAcceptPaymentModalData(prevData => ({
                            ...prevData,
                            paymentMode: event.target.value
                          }));
                        }}
                      />
                      {errors?.paymentMode && (
                        <Typography color="error">
                          {errors?.paymentMode}
                        </Typography>
                      )}
                    </Stack>
                    <Stack
                      direction={"row"}
                      justifyContent={"space-between"}
                      spacing={2}
                    >
                      <ButtonMui
                        fullWidth
                        buttonType="primary"
                        onClick={handleConfirm}
                      >
                        Confirm
                      </ButtonMui>
                      {isAdvance ? (
                        <ButtonMui
                          fullWidth
                          buttonType="secondary"
                          onClick={handleSkip}
                        >
                          Skip
                        </ButtonMui>
                      ) : (
                        <></>
                      )}
                    </Stack>
                  </Stack>
                );
            }
          })()}
        </>
      </DialogMui>
      <DialogMui
        openDialog={showSuccessModal?.state}
        onClose={() =>
          setShowSuccessModal({
            ...showSuccessModal,
            state: false,
            heading: ""
          })
        }
      >
        <OrderAndPackageConfirmationModal heading={showSuccessModal?.heading} />
      </DialogMui>
    </>
  );
};

export default AcceptPaymentPackage;
