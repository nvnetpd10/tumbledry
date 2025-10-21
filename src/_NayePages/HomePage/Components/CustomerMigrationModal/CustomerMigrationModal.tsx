import React from "react";
import { Box, Typography } from "@mui/material";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import ExclamationMarkSvg from "@saleor/_assets/svgIcons/ExclamationMarkSvg";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { useHistory } from "react-router";

const CustomerMigrationModal = ({
  open,
  handleClose,
  customerData,
  requestOtp,
  requestOtpLoading
}) => {
  const history = useHistory();

  function handleViewCustomerButtonClick() {
    history.push(`/customers/profile/${customerData?.userId}`, {
      from: "customer-migration-modal"
    });
  }

  function handleManageOrdersButtonClick() {
    history.push(`/orders?customer=${customerData?.userId}`);
  }

  function handleTransferCustomerButtonClick() {
    requestOtp({
      variables: { phone: customerData?.phone }
    });
  }

  const buttonCount = customerData?.openOrder ? 3 : 2;

  return (
    <CustomDialogMui
      open={open}
      handleClose={handleClose}
      sx={{ "& .MuiDialog-paper": { borderRadius: "1rem !important" } }}
      actions={
        <Box sx={{ px: 2, pb: 2 }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: `repeat(${buttonCount}, 1fr)`,
              gap: 3,
              width: "100%",
              alignItems: "center"
            }}
          >
            <ButtonMui
              sx={{
                width: "100%",
                minWidth: 0,
                whiteSpace: "nowrap",
                textAlign: "center",
                py: 1.25,
                px: 2
              }}
              buttonType="tertiary"
              fullWidth={false}
              onClick={handleClose}
              disabled={requestOtpLoading}
            >
              Go Back
            </ButtonMui>

            {customerData?.openOrder ? (
              <>
                <ButtonMui
                  sx={{
                    width: "100%",
                    minWidth: 0,
                    whiteSpace: "nowrap",
                    textAlign: "center",
                    py: 1.25,
                    px: 2
                  }}
                  buttonType="primary"
                  onClick={handleManageOrdersButtonClick}
                >
                  Manage Orders
                </ButtonMui>

                <ButtonMui
                  sx={{
                    width: "100%",
                    minWidth: 0,
                    whiteSpace: "nowrap",
                    textAlign: "center",
                    py: 1.25,
                    px: 2
                  }}
                  buttonType="primary"
                  onClick={handleViewCustomerButtonClick}
                >
                  View Customer
                </ButtonMui>
              </>
            ) : (
              <ButtonMui
                sx={{
                  width: "100%",
                  minWidth: 0,
                  whiteSpace: "nowrap",
                  textAlign: "center",
                  py: 1.25,
                  px: 2
                }}
                buttonType="primary"
                onClick={handleTransferCustomerButtonClick}
                disabled={requestOtpLoading}
              >
                Yes, Transfer Customer
              </ButtonMui>
            )}
          </Box>
        </Box>
      }
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center"
        }}
      >
        <Box
          sx={{
            height: "5rem",
            width: "5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 2
          }}
        >
          <ExclamationMarkSvg />
        </Box>

        <Typography fontSize="1.25rem" fontWeight={600} gutterBottom>
          {customerData?.openOrder
            ? "Customer Migrated!"
            : "Customer Exist In Another Store !"}
        </Typography>

        <Typography fontSize="0.875rem" fontWeight={400} color="text.secondary">
          {customerData?.openOrder
            ? "Customer has changed his/her address , lorem ipsum set amet"
            : "Do you want to transfer customer ?"}
        </Typography>
      </Box>
    </CustomDialogMui>
  );
};

export default CustomerMigrationModal;
