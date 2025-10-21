import ButtonMui from "@saleor/components/ButtonMui";
import React, { FC, useState } from "react";
import WorkLoadModal from "./WorkLoadModal";
import useCheckout from "@saleor/hooks/useCheckout";
import moment from "moment-timezone";
import useUser from "@saleor/hooks/useUser";
import { CircularProgress, Stack } from "@mui/material";
import { useLazyQuery } from "react-apollo";
import { useIntl } from "react-intl";
import { serviceWiseOrders } from "@saleor/containers/CheckoutState/queries";
import { handleQueryAuthError } from "@saleor/auth";
import useNotifier from "@saleor/hooks/useNotifier";
import { globalFonts } from "@saleor/theme";

interface SaveAndAcceptPaymentInterface {
  handleOpenPackageDetailsModal: () => void;
  handleOpenAcceptPaymentModal: () => void;
  showAcceptPaymentButton?: boolean;
}

const SaveAndAcceptPayment: FC<SaveAndAcceptPaymentInterface> = ({
  handleOpenPackageDetailsModal,
  handleOpenAcceptPaymentModal = null,
  showAcceptPaymentButton = false
}) => {
  const [workLoadModal, setWorkLoadModal] = useState<boolean>(false);
  const [checkoutData, setCheckoutData] = useState(null);
  const { checkout, customersData } = useCheckout();
  const { store, tokenRefresh, logout } = useUser();
  const notify = useNotifier();
  const intl = useIntl();
  const storeId = store?.id || null;
  const isNewCustomer =
    customersData?.customers.edges?.[0].node.isNewCustomer || false;
  const [
    fetchWorkLoad,
    { data: workLoadData, loading: workLoadLoading }
  ] = useLazyQuery<any, any>(serviceWiseOrders, {
    context: {
      useBatching: true
    },
    errorPolicy: "all",
    fetchPolicy: "network-only",
    onError: error => {
      handleQueryAuthError(error, notify, tokenRefresh, logout, intl);
    },
    onCompleted: data => {
      const workLoadOrders = data?.serviceWiseOrders || [];
      if (workLoadOrders.length > 0) {
        setWorkLoadModal(true);
      } else if (!isNewCustomer) {
        handleOpenPackageDetailsModal();
      } else {
        handleOpenAcceptPaymentModal && handleOpenAcceptPaymentModal();
      }
    }
  });

  const handleCloseWorkLoadModal = () => {
    setWorkLoadModal(false);
    setCheckoutData(null);
  };

  const handleSaveOrder = () => {
    const checkoutValidation = Object.entries(checkout || {}).reduce(
      (acc, [key, value]) => {
        const definedValues = Object.values(checkout || {}).filter(
          val => val != null
        );

        if (definedValues.length !== 1) {
          return { isValid: false, key: null };
        }

        return value != null ? { isValid: true, key } : acc;
      },
      { isValid: false, key: null }
    );
    const {
      isValid: isCheckoutValid,
      key: validCheckoutKey
    } = checkoutValidation;
    if (isCheckoutValid) {
      const selectedCheckout = checkout[validCheckoutKey];
      const deliveryDate = selectedCheckout?.deliveryDate;
      const initialDate = deliveryDate
        ? moment(deliveryDate).format("YYYY-MM-DD")
        : moment().format("YYYY-MM-DD");

      setCheckoutData(selectedCheckout);
      fetchWorkLoad({
        variables: {
          deliveryDate: {
            gte: initialDate,
            lte: initialDate
          },
          client: storeId
        }
      });
    } else if (!isNewCustomer) {
      handleOpenPackageDetailsModal();
    } else {
      handleOpenAcceptPaymentModal && handleOpenAcceptPaymentModal();
    }
  };

  const workLoadOrders = workLoadData?.serviceWiseOrders || [];
  return (
    <>
      <WorkLoadModal
        workLoadData={workLoadOrders}
        openWorkLoadModal={workLoadModal}
        checkoutData={checkoutData}
        handleOpenPackageDetailsModal={handleOpenPackageDetailsModal}
        handleCloseWorkLoadModal={handleCloseWorkLoadModal}
      />
      <Stack
        flexDirection={{ xs: "column", sm: "row" }}
        gap={1}
        justifyContent={"center"}
        alignItems={"center"}
      >
        {workLoadLoading ? (
          <ButtonMui
            sx={{
              borderRadius: "0.75rem",
              padding: "0.5rem 1rem",
              fontWeight: 700,
              fontSize: "0.85rem",
              minWidth: "110px",
              width: { xs: "100%", sm: "auto" },
              fontFamily: `${globalFonts.jkarta} !important`
            }}
            buttonType="primary"
            disabled
          >
            <CircularProgress size={20} color="inherit" />
          </ButtonMui>
        ) : (
          <ButtonMui
            sx={{
              borderRadius: "0.75rem",
              padding: "0.5rem 1rem",
              fontWeight: 700,
              fontSize: "0.85rem",
              width: { xs: "100%", sm: "auto" },
              fontFamily: `${globalFonts.jkarta} !important`
            }}
            buttonType="primary"
            onClick={handleSaveOrder}
          >
            Save Order
          </ButtonMui>
        )}
        {showAcceptPaymentButton ? (
          <ButtonMui
            sx={{
              borderRadius: "0.75rem",
              padding: "0.5rem 1rem",
              margin: "0.5rem 0rem !important",
              fontWeight: 700,
              fontSize: "0.85rem",
              width: { xs: "100%", sm: "auto" },
              fontFamily: `${globalFonts.jkarta} !important`
            }}
            buttonType="primary"
            onClick={handleOpenAcceptPaymentModal}
          >
            Accept Payment
          </ButtonMui>
        ) : (
          <></>
        )}
      </Stack>
    </>
  );
};

export default SaveAndAcceptPayment;
