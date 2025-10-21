import React, { useState } from "react";
import Button from "@material-ui/core/Button";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import Typography from "@material-ui/core/Typography";
import Form from "@saleor/components/Form";
import { FormSpacer } from "@saleor/components/FormSpacer";
import useNavigator from "@saleor/hooks/useNavigator";
import { commonMessages } from "@saleor/intl";
import { FormattedMessage, useIntl } from "react-intl";
import {
  SignupMutation,
  VerifyEmailRequestMutation,
  tokenAuthMutation
} from "@saleor/auth/mutations";
import { useMutation } from "react-apollo";
import useNotifier from "@saleor/hooks/useNotifier";
import { Link } from "react-router-dom";
import MailChecker from "mailchecker";
import { verifyEmailPath } from "@saleor/auth/urls";

export interface FormData {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  phone: string;
  storeUrl: string;
}

let initialFormData: FormData = {
  email: "",
  firstName: "",
  lastName: "",
  password: "",
  phone: "",
  storeUrl: ""
};

const useStyles = makeStyles(
  theme => ({
    buttonContainer: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      width: "100%",
      gap: "8px",
      position: "relative"
    },
    link: {
      color: theme.palette.primary.main,
      cursor: "pointer",
      textAlign: "center"
    },
    loginButton: {
      width: 140
    },
    headtext: {
      fontWeight: 800,
      fontSize: "34px",
      marginBottom: "10px",
      width: "800px"
    },
    belowtext: {
      fontSize: "16px",
      width: "500px"
    },
    panel: {
      "& span": {
        color: theme.palette.error.contrastText
      },
      background: theme.palette.error.main,
      borderRadius: theme.spacing(),
      marginBottom: theme.spacing(3),
      padding: theme.spacing(1.5)
    },
    hAlign: {
      display: "flex",
      gap: theme.spacing(2)
    },
    checkboxAlignment: {
      display: "flex",
      alignItems: "center",
      justifyContent: "start",
      gap: "8px"
    },
    styledCheckbox: {
      width: "18px",
      height: "18px",
      cursor: "pointer",
      "&[type=checkbox]": {
        accentColor: theme.palette.primary.main
      }
    }
  }),
  { name: "SignupCard" }
);

const SignupCard: React.FC = props => {
  const [isFocused, setIsFocused] = useState(false);
  const notify = useNotifier();
  const classes = useStyles(props);
  const intl = useIntl();
  const navigate = useNavigator();
  const handleNavigateLogin = () => {
    navigate("/login");
  };
  const [signupFormData, setSignupFormData] = useState<FormData>(
    initialFormData
  );
  const [checkboxTnC, setCheckboxTnC] = useState(true);
  const [verifyEmail, setVerifyEmail] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setSignupFormData(prevFormData => ({
      ...prevFormData,
      [name]: value
    }));
  };
  const [signupMutation] = useMutation(SignupMutation);
  const [TokenAuthMutation] = useMutation(tokenAuthMutation);
  const [verifyEmailMutation] = useMutation(VerifyEmailRequestMutation);

  function validateAndFixUrl(url) {
    if (!url.includes("://")) {
      return `https://${url}`;
    } else {
      const [protocol, rest] = url.split("://");
      if (protocol !== "https") {
        return `https://${rest}`;
      } else {
        return url;
      }
    }
  }
  const handleSubmit = async () => {
    try {
      const { email, password, firstName, phone } = signupFormData;
      let { storeUrl } = signupFormData;
      storeUrl = validateAndFixUrl(storeUrl);
      if (!email || !password || !firstName || !phone || !storeUrl) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "All fields are required"
          })
        });
        return;
      }
      const blockedDomain = [
        "gmail.com",
        "yahoo.com",
        "outlook.com",
        "hotmail.com"
      ];
      const emailDomain = email.split("@")[1];
      if (blockedDomain.includes(emailDomain)) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "Only work email is allowed"
          })
        });
        return;
      }
      if (!MailChecker.isValid(email)) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "Email is not valid"
          })
        });
        return;
      }

      const phoneRegex: RegExp = /^[0-9]{10}$/;
      const urlRegex = /^https:\/\/[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}$/;

      if (!phoneRegex.test(phone)) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "Please enter a valid 10-digit phone number"
          })
        });
        return;
      }

      if (!urlRegex.test(storeUrl)) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "Please enter a valid URL "
          })
        });
        return;
      }

      if (!checkboxTnC) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "Accept our Terms and Condition"
          })
        });
        return;
      }
      setLoading(true);

      const signupResp = await signupMutation({
        variables: { input: { ...signupFormData, storeUrl } }
      });

      if (signupResp?.data?.clientSignup?.clientErrors?.length > 0) {
        setErrorMessage(
          signupResp?.data?.clientSignup?.clientErrors[0].message
        );
        setLoading(false);
        return;
      }
      const authResponse = await TokenAuthMutation({
        variables: { email, password }
      });
      const token = authResponse?.data?.tokenCreate?.token;

      if (token) {
        localStorage.setItem("signupauth", token);
      }

      const respo = await verifyEmailMutation({
        variables: {
          email: signupFormData?.email,
          redirectUrl: `${window.location.origin}${verifyEmailPath}`
        }
      });

      if (respo?.data?.requestEmailVerification) {
        setVerifyEmail(true);
      }
    } catch (error) {
      // console.log(error, "errorwa");
    }
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  const handleCheckbox = () => {
    setCheckboxTnC(prev => !prev);
  };

  const handleFullName = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    const fullNameSplittedArray = value.split(" ");
    const firstName = fullNameSplittedArray[0];
    const lastName =
      fullNameSplittedArray.length > 1
        ? fullNameSplittedArray[fullNameSplittedArray.length - 1]
        : "";
    setSignupFormData(prev => ({
      ...prev,
      firstName,
      lastName
    }));
  };
  return (
    <Form initial={initialFormData}>
      {() => (
        <>
          {verifyEmail ? (
            <>
              <Typography className={classes.headtext}>
                Thank you for signing up with Retainley!
              </Typography>
              <Typography className={classes.belowtext}>
                To complete your registration, please verify your email address
                by clicking on the link sent to your registered email.
              </Typography>
            </>
          ) : (
            <>
              <TextField
                autoFocus
                fullWidth
                required
                label={intl.formatMessage(commonMessages.fullName)}
                name="fullName"
                onChange={handleFullName}
                inputProps={{
                  "data-test": "fullName"
                }}
              />
              <FormSpacer />
              <TextField
                fullWidth
                label={intl.formatMessage(commonMessages.email)}
                name="email"
                required
                onChange={handleChange}
                value={signupFormData.email}
                inputProps={{
                  "data-test": "email"
                }}
              />
              <FormSpacer />
              <TextField
                fullWidth
                label={intl.formatMessage({
                  defaultMessage: "Password"
                })}
                name="password"
                required
                onChange={handleChange}
                type="password"
                value={signupFormData.password}
                inputProps={{
                  "data-test": "password"
                }}
              />
              <FormSpacer />
              {/* To add platform field, just comment out this field and it will be added in form data */}
              {/* <TextField
              fullWidth
              label={intl.formatMessage({
                defaultMessage: "Platform"
              })}
              name="platform"
              onChange={handleChange}
              type="text"
              value={signupFormData.platform}
              inputProps={{
                "data-test": "platform"
              }}
            /> */}
              <FormSpacer />
              <TextField
                fullWidth
                autoComplete="phone"
                label={intl.formatMessage(commonMessages.phone)}
                name="phone"
                required
                onChange={handleChange}
                value={signupFormData.phone}
                inputProps={{
                  "data-test": "phone",
                  title: "Please enter a 10-digit number"
                }}
              />
              <FormSpacer />
              <TextField
                fullWidth
                label={intl.formatMessage({
                  defaultMessage: "Website URL"
                })}
                name="storeUrl"
                onChange={handleChange}
                type="text"
                required
                value={signupFormData.storeUrl}
                inputProps={{
                  "data-test": "storeUrl"
                }}
                onFocus={handleFocus}
                onBlur={handleBlur}
                helperText={isFocused ? "Note: Provide domain URL." : ""}
              />
              <FormSpacer />
              {errorMessage && (
                <Typography style={{ color: "red", fontSize: "14px" }}>
                  {errorMessage}
                </Typography>
              )}
              <div className={classes.checkboxAlignment}>
                <input
                  className={classes.styledCheckbox}
                  type="checkbox"
                  onChange={handleCheckbox}
                  checked={checkboxTnC}
                />
                <p style={{ fontSize: "11px" }}>
                  By continuing, I agree to Retainley's{" "}
                  <Link
                    style={{ fontWeight: "bold", color: "#06847b" }}
                    to={{
                      pathname:
                        "https://retainley.com/terms-of-service-conditions/"
                    }}
                    target="_blank"
                  >
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link
                    style={{ fontWeight: "bold", color: "#06847b" }}
                    to={{ pathname: "https://retainley.com/privacy-policy/" }}
                    target="_blank"
                  >
                    Privacy Policy
                  </Link>
                </p>
              </div>
              <div className={classes.buttonContainer}>
                <div
                  style={{
                    position: "relative",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center"
                  }}
                >
                  <Button
                    className={classes.loginButton}
                    color="primary"
                    variant="contained"
                    size="large"
                    onClick={() => handleSubmit()}
                    disabled={loading}
                  >
                    <FormattedMessage
                      defaultMessage="Signup"
                      description="button"
                    />
                  </Button>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "start",
                      position: "absolute",
                      right: "-120px",
                      gap: "0px"
                    }}
                  >
                    <p style={{ margin: "0px", fontSize: "10px" }}>
                      No credit card required.
                    </p>
                    <p style={{ margin: "0px", fontSize: "10px" }}>
                      Cancel anytime.
                    </p>
                  </div>
                </div>
              </div>
              <FormSpacer />
              <Typography
                className={classes.link}
                onClick={handleNavigateLogin}
              >
                <FormattedMessage
                  defaultMessage="Already Registered? Login here"
                  description="button"
                />
              </Typography>
            </>
          )}
        </>
      )}
    </Form>
  );
};

SignupCard.displayName = "SignupCard";
export default SignupCard;
