import {
  Box,
  CircularProgress,
  Link,
  skeletonClasses,
  Typography
} from "@mui/material";
import { SxProps, Theme } from "@mui/material";
import { Plus } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader";
import messages from "@saleor/containers/BackgroundTasks/messages";
import { checkExportFileStatus } from "@saleor/containers/BackgroundTasks/queries";
import { Task } from "@saleor/containers/BackgroundTasks/types";
import useBackgroundTask from "@saleor/hooks/useBackgroundTask";
import useNotifier from "@saleor/hooks/useNotifier";
import { useExportFile } from "@saleor/queries";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import { globalFonts } from "@saleor/theme";
import React, { useEffect, useRef, useState } from "react";
import { useQuery } from "react-apollo";
import { useIntl } from "react-intl";
import InputTextMui from "../InputTextMui/InputTextMui";
interface ExportButtonProps {
  exportId: string | number;
  handleFunction: () => void;
  disabled?: boolean;
  isIcon?: boolean;
  buttonLabel?: string;
  setLoading?: (loading: boolean) => void;
  loading?: boolean;
  sx?: SxProps<Theme>;
  buttonType?: "primary" | "secondary" | string;
  isOtpRequired?: boolean;
  openDialog?: {
    enable?: boolean;
    dialogTitle?: string;
    dialogDiscription?: string;
    dialogPhoneOrMail?: string;
    submit?: () => void;
    closeDialog?: () => void;
    message?: string | null;
    props?: Record<string, any>;
  };
  setOpenDialog?: React.Dispatch<
    React.SetStateAction<{
      enable?: boolean;
      dialogTitle?: string;
      dialogDiscription?: string;
      dialogPhoneOrMail?: string;
      submit?: () => void;
      closeDialog?: () => void;
      message?: string | null;
      props?: Record<string, any>;
    }>
  >;
}

const ExportButton: React.FC<ExportButtonProps> = ({
  exportId,
  handleFunction,
  disabled = false,
  isIcon,
  buttonLabel = "Export",
  setLoading,
  loading = false,
  sx = {},
  buttonType = "primary",
  isOtpRequired = false,
  openDialog,
  setOpenDialog,
  ...props
}) => {
  const { queue } = useBackgroundTask();
  const notify = useNotifier();
  const intl = useIntl();

  const {
    data: exportedData,
    loading: exportLoading,
    refetch: exportRefetch,
    error: exportError
  } = useExportFile({
    displayLoader: true,
    skip: !exportId,
    variables: {
      id: exportId
    },
    onCompleted: data => {
      if (data?.exportFile?.status === "SUCCESS") {
        notify({
          status: "success",
          text: intl.formatMessage(messages.exportFinishedText),
          title: intl.formatMessage(messages.exportFinishedTitle)
        });

        setLoading?.(false);

        const fileUrl = data.exportFile?.url;
        if (fileUrl) {
          const link = document.createElement("a");
          link.href = fileUrl;
          link.download = fileUrl.split("/").pop() || "download.csv";
          // Slight delay to avoid browser "Leave site?" warning
          setTimeout(() => {
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          }, 500); // 100ms is enough to detach from the mutation context
        }
      } else if (data?.exportFile?.status === "PENDING") {
        queue(Task.EXPORT, {
          id: data.exportFile.id
        });
        setTimeout(() => {
          setLoading?.(false);
        }, 18000);
      } else if (data?.exportFile?.status === "FAILED") {
        setLoading?.(false);

        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "Export failed!",
            description: "export customer failed!",
            id: "customer_export_error"
          })
        });
        console.error("useExportFile Export failed:", data.exportFile.error);
      }
    },
    onError: error => {
      // setLoading?.(false);
      // notify({
      //   status: "error",
      //   text: intl.formatMessage(messages.exportFailedText),
      //   title: intl.formatMessage(messages.exportFailedTitle)
      // });
      console.error(" useExportFile Export error:", error);
    }
  });

  const [otp, setOtp] = useState<string[]>(new Array(6).fill(""));
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const [resendTimer, setResendTimer] = useState(59);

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
    setOtp(newOtp ?? Array(6).fill(""));

    if (value && index < otp.length - 1) {
      document?.getElementById(`otp-input-${index + 1}`)?.focus();
    }
  };

  const handleOtpClick = () => {
    if (isOtpRequired) {
      setOpenDialog?.({
        ...openDialog,
        enable: true,
        submit: handleFunction,
        closeDialog: handleClose
      });
      setResendTimer(59);
    } else {
      handleFunction();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      e.preventDefault();

      if (otp[index]) {
        // If current block has a value → clear it
        const next = [...otp];
        next[index] = "";
        setOtp(next);
      } else if (index > 0) {
        // If empty → clear previous and move focus
        const next = [...otp];
        next[index - 1] = "";
        setOtp(next);
        inputRefs.current[index - 1]?.focus();
      }
    }

    if (e.key === "Enter" && otp.every(digit => digit !== "")) {
      e.preventDefault();
      handleSubmitOtp();
    }
  };

  const handleSubmitOtp = () => {
    if (otp?.every(digit => typeof digit === "string")) {
      const otpInString = otp.join("");
      openDialog?.submit();
      setOpenDialog?.({
        ...openDialog,
        enable: false
      });
      setOtp(new Array(6).fill(""));
      // if (props?.handleOTPClose) {
      //   props?.handleOTPClose(otpInString);
      // }
    }
  };

  const isOtpComplete = otp?.every(digit => digit !== null && digit !== "");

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

  const handleClose = () => {
    setOpenDialog({
      ...openDialog,
      enable: false
    });
    setOtp(new Array(6).fill(""));
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (resendTimer > 0) {
      timer = setInterval(() => {
        setResendTimer(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer); // cleanup
  }, [resendTimer]);

  const handleResendCode = () => {
    setResendTimer(59);
    // if (props?.resendOtp) {
    //   props?.resendOtp(props?.value);
    // }
  };

  return (
    <Box>
      <ButtonMui
        buttonType={loading ? "secondary" : buttonType}
        onClick={handleOtpClick}
        disabled={loading || exportLoading}
        sx={{
          fontSize: "15.5px",
          height: "40px",
          width: "112px",
          ...sx
        }}
        {...props}
      >
        {loading || exportLoading ? (
            <CustomLoader size={20} />
        ) : (
          <>
            {isIcon && (
              <Plus size={18} style={{ marginRight: "5px", color: "white" }} />
            )}
            {buttonLabel}
          </>
        )}
      </ButtonMui>
      <CustomDialogMui
        open={openDialog?.enable}
        // actions={renderDialogProps().actions(openDialog)}
        title={openDialog?.dialogTitle}
        handleClose={handleClose}
        sx={{
          "& .MuiDialog-paper": {
            border: "2px solid #E7E7E7",
            maxWidth: "33rem",
            borderRadius: "1rem"
          },
          "& .MuiDialogTitle-root": {
            fontSize: "20px",
            fontFamily: `${globalFonts.poppins}`,
            fontWeight: 600
          }
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center"
          }}
        >
          <Typography
            variant="body2"
            color="#000000"
            gutterBottom
            sx={{ fontFamily: `${globalFonts.poppins}`, fontSize: "16px" }}
          >
            {openDialog?.dialogDiscription}{" "}
            <Typography
              sx={{ fontWeight: "bold", color: "#e77a50", display: "inline" }}
            >
              {openDialog?.dialogPhoneOrMail}
            </Typography>
          </Typography>
          <Box
            sx={{
              display: "flex",
              gap: 1,
              mt: 2,
              mb: 2,
              justifyContent: "center"
            }}
          >
            {otp?.map((value, index) => (
              <InputTextMui
                key={index}
                id={`otp-input-${index}`}
                type="text"
                value={value}
                ref={(el: HTMLInputElement | null) =>
                  (inputRefs.current[index] = el)
                }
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
                    fontSize: "1rem"
                  }
                }}
                sx={{
                  boxShadow: "none !important",
                  borderRadius: "12px !important",
                  // border: "2px solid #E7E7E7",
                  width: { md: "4.5rem", sm: "3.5rem" },
                  height: { md: "3rem", sm: "3.5rem" }
                }}
              />
            ))}
          </Box>
          <ButtonMui
            buttonType="primary"
            variant="contained"
            color="success"
            disabled={!isOtpComplete || loading || exportLoading}
            sx={{
              width: "100px",
              py: 1,
              mt: 2,
              mb: 2.5,
              borderRadius: "12px !important"
            }}
            onClick={handleSubmitOtp}
          >
            {loading || exportLoading ? <CustomLoader /> : "Submit"}
          </ButtonMui>
          <Typography
            color="text.secondary"
            sx={{
              textAlign: "center",
              fontFamily: `${globalFonts.poppins}`,
              fontSize: "14px"
            }}
          >
            Didn’t Received Code?
          </Typography>
          <Typography
            color="text.secondary"
            sx={{
              textAlign: "center",
              fontFamily: `${globalFonts.poppins}`,
              fontSize: "14px"
            }}
          >
            {resendTimer > 0 ? (
              <span>
                Resend code in 00:
                {resendTimer < 10 ? `0${resendTimer}` : resendTimer}
              </span>
            ) : (
              <Link
                href="#"
                onClick={handleResendCode}
                sx={{ color: "#e77a50", textDecorationColor: "#e77a50" }}
              >
                Resend Code
              </Link>
            )}
          </Typography>
        </Box>
      </CustomDialogMui>
    </Box>
  );
};

export default ExportButton;
