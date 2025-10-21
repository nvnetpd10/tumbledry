import Button from "@material-ui/core/Button";
import { makeStyles } from "@material-ui/core/styles";
import { TextField, IconButton, InputAdornment } from "@material-ui/core";
import Typography from "@material-ui/core/Typography";
import Form from "@saleor/components/Form";
import { FormSpacer } from "@saleor/components/FormSpacer";
import { DEMO_MODE } from "@saleor/config";
import useNavigator from "@saleor/hooks/useNavigator";
import { commonMessages } from "@saleor/intl";
import React, { useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";
import { Visibility, VisibilityOff } from "@material-ui/icons";
import VerificationDialog from "./LoginActions";
import useUser from "@saleor/hooks/useUser";
import CircularProgress from "@mui/material/CircularProgress";
import { useTheme } from "@material-ui/core/styles";
export interface FormData {
  email: string;
  password: string;
  storeCode?: string;
}

const useStyles = makeStyles(
  theme => ({
    buttonContainer: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center"
    },
    textArea: {
      "& .MuiOutlinedInput-root": {
        "&:hover .MuiOutlinedInput-notchedOutline": {
          borderColor: "black" // Hover color
        },
        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
          borderColor: "black" // Focus color
        }
      }
    },
    rightHeading: {
      fontWeight: 600,
      fontSize: "22px",
      lineHeight: "40px",
      color: theme.palette.background.default,
      textAlign: "center",
      marginTop: theme.spacing(8),
      [theme.breakpoints.up("md")]: {
        fontSize: "25px",
        lineHeight: "46.5px",
        textAlign: "left"
      }
    },
    link: {
      color: theme.palette.secondary.light,
      textAlign: "end"
    },
    loginButton: {
      width: 267,
      [theme.breakpoints.down("sm")]: { width: 150 },
      height: 52,
      backgroundColor: theme.palette.primary.main,
      color: "white",
      position: "relative",

      marginTop: "40px",
      marginBottom: "1rem",
      "&:hover": {
        backgroundColor: theme.palette.background.default,
        boxShadow: "none"
      },
      "&.Mui-disabled": {
        backgroundColor: theme.palette.grey[500],
        color: theme.palette.text.disabled
      }
      // top : "-4 rem"
    },
    panel: {
      "& span": {
        color: theme.palette.error.contrastText
      },
      background: theme.palette.error.main,
      borderRadius: theme.spacing(),
      marginBottom: theme.spacing(3),
      padding: theme.spacing(1.5)
    }
  }),
  { name: "LoginCard" }
);

export interface LoginCardProps {
  error: boolean;
  // disableLoginButton: boolean;
  onPasswordRecovery: () => void;
  onSubmit?(event: FormData);
}

const LoginCard: React.FC<LoginCardProps> = props => {
  const { error, onPasswordRecovery, onSubmit } = props;
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState(1);
  const [mailErrMsg, setMailErrMsg] = useState(null);
  const [storeCodeErrMsg, setStoreCodeErrMsg] = useState(null);
  const [userRole, setUserRole] = useState<"store_manager" | "admin">("admin");
  const [openDialog, setOpenDialog] = useState(false);

  const { sendOtp } = useUser();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const classes = useStyles(props);
  const intl = useIntl();
  const theme = useTheme();

  const handleTogglePassword = () => {
    setShowPassword(prev => !prev);
  };

  const handleSubmit = async (data: FormData) => {
    if (isSubmitting) {
      return;
    }
    setIsSubmitting(true);
    try {
      const requestData = {
        email: data.email,
        password: data.password,
        ...(data.storeCode?.trim() && { storeCode: data.storeCode }) // Conditionally add storeCode
      };

      const res: any = await sendOtp(
        requestData.email,
        requestData.password,
        requestData.storeCode
      );

      if (res && !res.accountErrors?.length) {
        setOpenDialog(true);
      }
      return res;
    } finally {
      setIsSubmitting(false);
    }
  };

  const navigate = useNavigator();
  const handleNavigateSingup = () => {
    navigate("/signup");
  };

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; //email regex

  let initialFormData = { email: "", password: "", storeCode: "" };
  if (DEMO_MODE) {
    initialFormData = {
      email: "admin@example.com",
      password: "admin",
      storeCode: "xyza"
    };
  }

  const resetFormData = handleChange => {
    ["email", "password", "storeCode"].forEach(field =>
      handleChange({ target: { name: field, value: "" } })
    );
  };

  return (
    <Form initial={initialFormData} onSubmit={onSubmit}>
      {({ change: handleChange, data }) => {
        const handleButtonClick = async () => {
          if (step === 1) {
            if (!emailRegex.test(data.email.trim())) {
              setMailErrMsg("Invalid E-mail");
              return;
            }
            setStep(2);
            setMailErrMsg(null);
          } else if (step === 2) {
            if (!emailRegex.test(data.email.trim())) {
              setMailErrMsg("Invalid E-mail");
              return;
            }

            if (!data.password.trim()) {
              // setErrMsg("Password is required");
              return;
            }

            if (userRole === "store_manager") {
              if (!data.storeCode.trim()) {
                setStoreCodeErrMsg("Store code is required");
                return;
              }
              // else if (false) { //
              //   setStoreCodeErrMsg("Invalid Store Code.");
              //   return;
              // }
              else {
                handleSubmit(data);
              }
            } else {
              handleSubmit(data);
            }
          }
          setMailErrMsg(null);
          setStoreCodeErrMsg(null);
        };

        const handleKeyPress = async event => {
          if (event.key === "Enter") {
            event.preventDefault();
            await handleButtonClick();
          }
        };

        return (
          <>
            <div>
              <h1 className={classes.rightHeading}>Log in</h1>
              <FormSpacer />

              <div style={{ justifyContent: "flex-start" }}>
                {error && (
                  <div className={classes.panel} data-test="loginErrorMessage">
                    <Typography variant="caption">
                      <FormattedMessage defaultMessage="Sorry, your username and/or password are incorrect. Please try again." />
                    </Typography>
                  </div>
                )}

                {/*step 1 :  Email field */}

                {step === 1 && (
                  <>
                    <TextField
                      autoFocus
                      fullWidth
                      autoComplete="username"
                      label={intl.formatMessage(commonMessages.email)}
                      name="email"
                      onChange={handleChange}
                      onFocus={() => setMailErrMsg(null)}
                      value={data.email}
                      onKeyPress={handleKeyPress}
                      inputProps={{
                        "data-test": "email"
                      }}
                      // variant="outlined"
                      className={classes.textArea}
                    />
                    {mailErrMsg && (
                      <Typography style={{ color: "red", fontSize: "13px" }}>
                        {mailErrMsg}
                      </Typography>
                    )}
                    <FormSpacer />
                  </>
                )}

                {/* Step 2 : Handling password */}

                {step === 2 && (
                  <>
                    <TextField
                      fullWidth
                      autoComplete="username"
                      label={intl.formatMessage(commonMessages.email)}
                      name="email"
                      onChange={handleChange}
                      onFocus={() => setMailErrMsg(null)}
                      onKeyPress={handleKeyPress}
                      value={data.email}
                      inputProps={{
                        "data-test": "email"
                      }}
                      className={classes.textArea}
                    />
                    {mailErrMsg && (
                      <Typography style={{ color: "red", fontSize: "13px" }}>
                        {mailErrMsg}
                      </Typography>
                    )}
                    <FormSpacer />
                    <TextField
                      label="Password"
                      variant="outlined"
                      onChange={handleChange}
                      name="password"
                      type={showPassword ? "text" : "password"}
                      fullWidth
                      value={data.password}
                      onKeyPress={handleKeyPress}
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={handleTogglePassword}
                              edge="end"
                            >
                              {showPassword ? (
                                <Visibility />
                              ) : (
                                <VisibilityOff />
                              )}
                            </IconButton>
                          </InputAdornment>
                        )
                      }}
                      className={classes.textArea}
                    />
                    <FormSpacer />
                    {userRole === "store_manager" && (
                      <>
                        <TextField
                          label="Store Code"
                          variant="outlined"
                          name="storeCode"
                          onChange={handleChange}
                          onFocus={() => setStoreCodeErrMsg(null)}
                          fullWidth
                          value={data.storeCode}
                          onKeyPress={handleKeyPress}
                          className={classes.textArea}
                        ></TextField>

                        {storeCodeErrMsg && (
                          <Typography
                            style={{ color: "red", fontSize: "13px" }}
                          >
                            {storeCodeErrMsg}
                          </Typography>
                        )}

                        <FormSpacer />
                      </>
                    )}

                    <Typography className={classes.link}>
                      <span
                        onClick={onPasswordRecovery}
                        style={{ cursor: "pointer", color: "inherit" }}
                      >
                        <FormattedMessage
                          defaultMessage="Forgot Password?"
                          description="button"
                        />
                      </span>
                    </Typography>
                  </>
                )}

                <div className={classes.buttonContainer}>
                  <Button
                    className={classes.loginButton}
                    disabled={
                      (step === 1 && !data.email.trim()) ||
                      (step === 2 &&
                        (!data.email.trim() || !data.password.trim())) ||
                      isSubmitting
                    }
                    variant="contained"
                    onClick={handleButtonClick}
                    type="button"
                    data-test="submit"
                  >
                    {step === 1 ? (
                      <span style={{ textTransform: "none" }}>
                        <FormattedMessage
                          defaultMessage="Next"
                          description="button"
                        />
                      </span>
                    ) : isSubmitting ? (
                      <CircularProgress
                        size={25}
                        sx={{
                          color: theme.palette.primary.main,
                          "& svg": { margin: "0 !important" }
                        }}
                      />
                    ) : (
                      <span style={{ textTransform: "none" }}>
                        <FormattedMessage
                          defaultMessage="Login"
                          description="button"
                        />
                      </span>
                    )}
                  </Button>

                  {userRole === "admin" ? (
                    <Typography className={classes.link}>
                      <span
                        onClick={() => {
                          setUserRole("store_manager");
                          setStep(2);
                          resetFormData(handleChange);
                        }}
                        style={{ cursor: "pointer", color: "inherit" }}
                      >
                        <FormattedMessage
                          defaultMessage="Login as Store Manager"
                          description="button"
                        />
                      </span>
                    </Typography>
                  ) : (
                    <Typography className={classes.link}>
                      <span
                        onClick={() => {
                          setUserRole("admin");
                          setStep(2);
                          resetFormData(handleChange);
                        }}
                        style={{ cursor: "pointer", color: "inherit" }}
                      >
                        <FormattedMessage
                          defaultMessage="Login as Super Admin"
                          description="button"
                        />
                      </span>
                    </Typography>
                  )}
                </div>

                {/* <FormSpacer/> */}
                <Typography
                  className={classes.link}
                  onClick={handleNavigateSingup}
                >
                  {/* <FormattedMessage
              defaultMessage="Not Registered? Signup here"
              description="button"
            /> */}
                </Typography>
              </div>
            </div>

            <VerificationDialog
              openDialog={openDialog}
              data={data}
              resendOtp={handleSubmit}
            />
          </>
        );
      }}
    </Form>
  );
};
LoginCard.displayName = "LoginCard";
export default LoginCard;
