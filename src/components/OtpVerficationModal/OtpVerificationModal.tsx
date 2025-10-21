import { Box, CircularProgress, Link, Typography } from "@mui/material";
import React, { useRef, useState } from "react";
import ButtonMui from "../ButtonMui/ButtonMui";
import InputTextMui from "../InputTextMui/InputTextMui";
import { useTheme } from "@material-ui/core/styles";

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

const OTPVerification = props => {
  const [otp, setOtp] = useState<string[]>(
    new Array(props.otpLength || 4).fill(null)
  );

  const [resendTimer, setResendTimer] = useState(59);

  const mail = "nolan1587@gmail.com";

  const inputRefs = useRef([]);

  // const handleSuccessDialogOpen = () => {
  //   setIsSuccessDialogOpen(true);
  // }

  const handleOtpChange = (e, index) => {
    const value = e.target.value;
    // if (isNaN(value) || value.length > 1 ){
    //   return;
    // }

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
    if (props?.resendOtp) {
      props?.resendOtp(props?.value);
    }
  };

  React.useEffect(() => {
    const timer =
      resendTimer > 0 &&
      setTimeout(() => setResendTimer(resendTimer - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendTimer]);

  React.useEffect(() => {
    document.getElementById("otp-input-0").focus();
  }, []);

  const isOtpComplete = otp.every(digit => digit !== null && digit !== "");

  const handleSubmitOtp = () => {
    if (otp.every(digit => typeof digit === "string")) {
      const otpInString = otp.join("");
      if (props?.handleOTPClose) {
        props?.handleOTPClose(otpInString);
      }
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
      <Typography variant="body2" color="text.secondary" gutterBottom>
        Code has been sent to{" "}
        <Typography
          sx={{ fontWeight: "bold", color: "orange", display: "inline" }}
        >
          {props?.value?.email ? props?.value?.email : props?.customSentText || mail}
        </Typography>
        .<br /> Enter the code to verify your account.
      </Typography>
      <Box
        sx={{
          display: "flex",
          gap: props.otpLength > 4 ? 1 : 2,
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
                fontSize: props.otpLength > 4 ? "1rem" : "1.5rem"
              }
            }}
            sx={{
              backgroundColor: "#F2F5F7",
              boxShadow: "none",
              width: { md: "4.5rem", sm: "3.5rem" },
              height: { md: "4.5rem", sm: "3.5rem" }
            }}
          />
        ))}
      </Box>
      <ButtonMui
        buttonType="primary"
        variant="contained"
        color="success"
        disabled={!isOtpComplete || props?.loading}
        sx={{ width: "100%", py: 1.5, mb: 2 }}
        onClick={handleSubmitOtp}
      >
        {props?.loading ? <LoaderComponent /> : "Submit"}
      </ButtonMui>
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ textAlign: "center" }}
      >
        Didn't receive code?{" "}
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

export default OTPVerification;
