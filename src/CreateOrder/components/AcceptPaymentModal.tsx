import React, { FC, useEffect, useState } from "react";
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
import { getTotalPrice } from "../utils";
import { paymentModeOptions } from "../constant";
import useUser from "@saleor/hooks/useUser";
import { useCustomerWallet } from "@saleor/CreateOrder/queries";
import OrderAndPackageConfirmationModal from "./OrderAndPackageConfirmationModal";

interface AcceptPaymentModalTypes {
  handlePdfViewerModal: () => void;
  handleCloseAcceptPaymentModal: () => void;
  acceptPaymentModalVisibility: boolean;
}

const AcceptPaymentModal: FC<AcceptPaymentModalTypes> = ({
  acceptPaymentModalVisibility,
  handleCloseAcceptPaymentModal,
  handlePdfViewerModal
}) => {
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const customerId = decodeURIComponent(location?.pathname?.split("/")[2]);
  const { store } = useUser();
  const storeId = store?.id || null;
  const { completeCheckoutAll, checkoutLoading, checkout } = useCheckout();
  const theme = useTheme();
  const [acceptPaymentModalData, setAcceptPaymentModalData] = useState({
    advanceAmount: 0,
    paymentMode: paymentModeOptions[0]
  });

  const {
    data: customerWallet,
    loading: customerWalletLoading
  } = useCustomerWallet({
    displayLoader: true,
    skip: !acceptPaymentModalVisibility,
    variables: {
      ...(storeId && { store: storeId }), // Only pass store if storeId exists
      filter: {
        customerId: [customerId]
      },
      first: 1
    }
  });

  useEffect(() => {
    if (acceptPaymentModalVisibility && !customerWalletLoading) {
      if (
        Number(customerWallet?.customers?.edges?.[0]?.node?.walletBalance) >=
        getTotalPrice(checkout)
      ) {
        handleConfirm();
      } else {
        setAcceptPaymentModalData({
          advanceAmount: Math.ceil(
            getTotalPrice(checkout) -
              Number(customerWallet?.customers?.edges?.[0]?.node?.walletBalance)
          ),
          paymentMode: paymentModeOptions[0]
        });
      }
    }
  }, [checkout, acceptPaymentModalVisibility, customerWalletLoading]);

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
        const orderIds = await completeCheckoutAll({
          amount: acceptPaymentModalData?.advanceAmount,
          amountType: acceptPaymentModalData?.paymentMode
        });
        if (Array.isArray(orderIds) && orderIds.length) {
          setShowSuccessModal(true);

          // Hide after 2 seconds
          setTimeout(() => {
            setShowSuccessModal(false);
            handlePdfViewerModal();
            setAcceptPaymentModalData({
              advanceAmount: 0,
              paymentMode: paymentModeOptions[0]
            });
          }, 2000);
        }
      } catch (error) {
        console.error("CompleteCheckoutAll Error", error);
      }
    }
  };

  const handleSkip = async () => {
    try {
      const orderIds = await completeCheckoutAll({});
      if (Array.isArray(orderIds) && orderIds.length) {
        handlePdfViewerModal();
      }
    } catch (error) {
      console.error("CompleteCheckoutAll Error", error);
    }
  };

  return (
    <>
      <DialogMui
        title="Accept Payment"
        openDialog={acceptPaymentModalVisibility}
        onClose={handleCloseAcceptPaymentModal}
      >
        {customerWalletLoading ||
          (checkoutLoading && (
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
          ))}
        <Stack spacing={4}>
          <Stack>
            <InputTextMui
              type="text"
              label="Advance Amount"
              value={acceptPaymentModalData.advanceAmount}
              onChange={event => {
                setAcceptPaymentModalData(prevData => ({
                  ...prevData,
                  advanceAmount: event.target.value >= 0 ? event.target.value : 0
                }));
              }}
            />
            {errors?.advanceAmount ? (
              <Typography color="error">{errors?.advanceAmount}</Typography>
            ) : (
              <></>
            )}
          </Stack>
  
          <Stack spacing={1}>
            <InputLabel sx={{ fontSize: "14px", fontWeight: 500, color: "#333" }}>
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
            {errors?.paymentMode ? (
              <Typography color="error">{errors?.paymentMode}</Typography>
            ) : (
              <></>
            )}
          </Stack>
          <Stack direction={"row"} justifyContent={"space-between"} spacing={2}>
            <ButtonMui fullWidth buttonType="primary" onClick={handleConfirm}>
              Confirm
            </ButtonMui>
            <ButtonMui fullWidth buttonType="secondary" onClick={handleSkip}>
              Skip
            </ButtonMui>
          </Stack>
        </Stack>
      </DialogMui>
      <DialogMui
        openDialog={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
      >
        <OrderAndPackageConfirmationModal heading={"Order Created Successfully"} />
      </DialogMui>
    </>
  );
};

export default AcceptPaymentModal;
