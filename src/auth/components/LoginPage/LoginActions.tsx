import { makeStyles } from "@material-ui/core";
import { Box } from "@mui/material";
import DialogMui from "@saleor/components/DialogMui/DialogMui";
import OtpVerificationModal from "@saleor/components/OtpVerficationModal/OtpVerificationModal";
import useUser from "@saleor/hooks/useUser";
import React, { useState } from "react";

const useStyles = makeStyles(
  () => ({
    dialogContent: {
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-around",
      gap: "1rem",
      padding: "1rem"
    }
  }),
  { name: "login-action" }
);

const VerificationDialog = ({ openDialog, data, resendOtp }) => {
  const classes = useStyles();
  const [loading, setLoading] = useState(false);
  const { loginWithOtp } = useUser();

  const handleOtpSubmit = async otp => {
    if (loading) {
      return;
    }
    setLoading(true);
    try {
      await loginWithOtp(data?.email, otp, data?.password);
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <DialogMui
        title={"Two-step Verification"}
        openDialog={openDialog}
        hideCloseButton={true}
      >
        <Box className={classes.dialogContent}>
          <OtpVerificationModal
            value={data}
            otpLength={6}
            handleOTPClose={handleOtpSubmit}
            loading={loading}
            resendOtp={resendOtp}
          />
        </Box>
      </DialogMui>
    </>
  );
};

export default VerificationDialog;
