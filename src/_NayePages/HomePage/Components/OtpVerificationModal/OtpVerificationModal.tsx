import React, { useState, useRef, useEffect } from "react";
import { Box, CircularProgress, Link, Typography } from "@mui/material";
import DialogMui from "@saleor/components/DialogMui/DialogMui";
import InputTextMui from "@saleor/components/InputTextMui/InputTextMui";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { useTheme } from "@material-ui/core/styles";
import { useCustomerMigrate } from "../../mutations";
import { useIntl } from "react-intl";
import useNotifier from "@saleor/hooks/useNotifier";
import { useHistory } from "react-router";
import useUser from "@saleor/hooks/useUser";

function LoaderComponent() {
  const theme = useTheme();
  return (
    <Box sx={{ display: "flex" }}>
      <CircularProgress
        size={25}
        sx={{
          color: theme.palette.primary.main,
          "& svg": { margin: "0 !important" }
        }}
      />
    </Box>
  );
}

const OtpVerification = ({ otpLength, customerData, resendOtp }) => {
  const intl = useIntl();
  const notify = useNotifier();
  const history = useHistory();
  const { store } = useUser();

  const [
    migrateCustomer,
    { loading: migrateCustomerLoading }
  ] = useCustomerMigrate({
    onCompleted: (data: any) => {
      const errors = data?.migrateCustomer?.accountErrors;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: errors[0].message,
            id: "customer_migrate_fail"
          })
        });
      } else {
        const userId = data?.migrateCustomer?.user?.id;
        history.push(`/customers/edit/${userId}?from=customer-migration-modal`);
      }
    },
    onError: (err: any) => {
      console.error("Customer Create Error: ", err);
    }
  });
  const [otp, setOtp] = useState<string[]>(
    new Array(otpLength || 4).fill(null)
  );

  const [resendTimer, setResendTimer] = useState(59);

  const inputRefs = useRef([]);

  const handleOtpChange = (e, index) => {
    const value = e.target.value;
    if (!/^\d?$/.test(value)) {
      return;
    }
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < otp.length - 1) {
      document.getElementById(`otp-input-${index + 1}`).focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`otp-input-${index - 1}`).focus();
    }

    if (e.key === "Enter" && otp.every(digit => digit !== "")) {
      e.preventDefault();
      handleSubmitOtp();
    }
  };

  const handleResendCode = () => {
    setResendTimer(59);
    if (resendOtp) {
      resendOtp({
        variables: { phone: customerData?.phone }
      });
    }
  };

  useEffect(() => {
    const timer =
      resendTimer > 0 &&
      setTimeout(() => setResendTimer(resendTimer - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendTimer]);

  useEffect(() => {
    document.getElementById("otp-input-0").focus();
  }, []);

  const isOtpComplete = otp.every(digit => digit !== null && digit !== "");

  const handleSubmitOtp = () => {
    if (otp.every(digit => typeof digit === "string")) {
      const otpInString = otp.join("");
      migrateCustomer({
        variables: {
          otp: otpInString,
          phone: customerData?.phone,
          ...(store?.id ? { storeId: store?.id } : {})
        }
      });
    }
  };

  const handlePaste = e => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").trim();
    const digits = pastedData.split("").filter(char => /^\d$/.test(char));

    if (digits.length !== otp.length) {
      return;
    }
    setOtp(digits);

    inputRefs.current[digits.length - 1]?.focus();
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column"
      }}
    >
      {/* Heading / Info text */}
      <Typography variant="body2" sx={{ color: "black" }} gutterBottom>
        Code has been sent to the Customer's Mobile <br />
        Number{" "}
        <Typography
          sx={{ fontWeight: "bold", color: "orange", display: "inline" }}
        >
          {customerData?.phone}
        </Typography>
      </Typography>

      {/* OTP Inputs */}
      <Box
        sx={{
          display: "flex",
          gap: otpLength > 4 ? 1 : 2,
          mt: 2,
          mb: 2,
          justifyContent: "center"
        }}
      >
        {otp.map((value, index) => (
          <InputTextMui
            key={index}
            id={`otp-input-${index}`}
            type="text"
            value={value}
            ref={el => (inputRefs.current[index] = el)}
            onChange={e => handleOtpChange(e, index)}
            onPaste={handlePaste}
            onKeyDown={e => handleKeyDown(e, index)}
            autoComplete="off"
            variant="outlined"
            inputProps={{
              inputMode: "numeric",
              maxLength: 1,
              pattern: "[0-9]*",
              style: {
                textAlign: "center",
                fontSize: otpLength > 4 ? "1rem" : "1.5rem"
              }
            }}
            sx={{
              backgroundColor: "#F2F5F7",
              boxShadow: "none",
              flex: 1,
              maxWidth: { md: "4.5rem", sm: "3.5rem" },
              height: { md: "4.5rem", sm: "3.5rem" }
            }}
          />
        ))}
      </Box>

      {/* Submit button */}
      <ButtonMui
        buttonType="primary"
        variant="contained"
        color="success"
        disabled={!isOtpComplete || migrateCustomerLoading}
        sx={{ width: "30%", py: 1.5, mb: 2, alignSelf: "center" }}
        onClick={handleSubmitOtp}
      >
        {migrateCustomerLoading ? <LoaderComponent /> : "Submit"}
      </ButtonMui>

      {/* Resend section */}
      <Typography variant="body2" sx={{ textAlign: "center", color: "black" }}>
        Didn't receive code? <br />
        {resendTimer > 0 ? (
          <span>
            Resend code in 00:
            {resendTimer < 10 ? `0${resendTimer}` : resendTimer}
          </span>
        ) : (
          <Link
            href="#"
            onClick={handleResendCode}
            sx={{ color: "orange", textDecorationColor: "orange" }}
          >
            Resend Code
          </Link>
        )}
      </Typography>
    </Box>
  );
};

const OtpVerificationModal = ({
  otpModal,
  otpLength,
  title,
  otpModalHandler,
  customerData,
  handleOTPClose,
  resendOtp
}) => {
  return (
    <DialogMui
      title={title}
      openDialog={otpModal}
      onClose={otpModalHandler}
      sx={{ "& .MuiDialog-paper": { borderRadius: "1rem !important" } }}
      sxTitle={{ color: "black" }}
    >
      <OtpVerification
        otpModal={otpModal}
        otpLength={otpLength}
        title={title}
        customerData={customerData}
        handleOTPClose={handleOTPClose}
        resendOtp={resendOtp}
      />
    </DialogMui>
  );
};

export default OtpVerificationModal;
