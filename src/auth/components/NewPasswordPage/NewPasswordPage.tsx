import Button from "@material-ui/core/Button";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import Typography from "@material-ui/core/Typography";
import { SetPassword_setPassword_errors } from "@saleor/auth/types/SetPassword";
import Form from "@saleor/components/Form";
import FormSpacer from "@saleor/components/FormSpacer";
import getAccountErrorMessage from "@saleor/utils/errors/account";
import React, { useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";

const useStyles = makeStyles(
  theme => ({
    errorText: {
      color: theme.palette.error.contrastText
    },
    panel: {
      background: theme.palette.error.main,
      borderRadius: theme.spacing(),
      marginBottom: theme.spacing(3),
      padding: theme.spacing(1.5)
    },
    submit: {
      width: "100%"
    },
    center: {
      display: "flex",
      justifyContent: "center",
      marginLeft: "4rem"
    },
    margin: {
      marginTop: theme.spacing(1.5)
    }
  }),
  {
    name: "NewPasswordPage"
  }
);

export interface NewPasswordPageFormData {
  password: string;
  confirmPassword: string;
}
export interface NewPasswordPageProps {
  disabled: boolean;
  errors: SetPassword_setPassword_errors[];
  onSubmit: (data: NewPasswordPageFormData) => void;
}

const initialForm: NewPasswordPageFormData = {
  confirmPassword: "",
  password: ""
};

const validatePassword = (password: string): string | null => {
  if (password.length < 8) {
    return "Password must be at least 8 characters long.";
  }
  if (!/[A-Z]/.test(password)) {
    return "Password must contain at least one uppercase letter.";
  }
  if (!/[a-z]/.test(password)) {
    return "Password must contain at least one lowercase letter.";
  }
  if (!/[0-9]/.test(password)) {
    return "Password must contain at least one number.";
  }
  if (!/[@$!%*?&#]/.test(password)) {
    return "Password must contain at least one special character.";
  }
  return null; // No validation errors
};

const NewPasswordPage: React.FC<NewPasswordPageProps> = props => {
  const { disabled, errors, onSubmit } = props;
  const [passwordTouched, setPasswordTouched] = useState(false);
  const [confirmPasswordTouched, setConfirmPasswordTouched] = useState(false);

  const classes = useStyles(props);
  const intl = useIntl();
  const error = getAccountErrorMessage(
    errors.find(err => err.field === "password"),
    intl
  );

  return (
    <Form initial={initialForm} onSubmit={onSubmit}>
      {({ change: handleChange, data, submit: handleSubmit }) => {
        const passwordError =
          passwordTouched && validatePassword(data.password);
        const passwordsDoNotMatch =
          confirmPasswordTouched &&
          data.password !== data.confirmPassword &&
          data.confirmPassword.length > 0;

        const helperText = passwordsDoNotMatch
          ? intl.formatMessage({
              defaultMessage: "Passwords do not match"
            })
          : passwordError;

        return (
          <>
            <div>
              <div>
                {!!error && (
                  <div className={classes.panel}>
                    <Typography variant="caption" className={classes.errorText}>
                      {error}
                    </Typography>
                  </div>
                )}
                <Typography className={classes.margin}>
                  <FormattedMessage defaultMessage="Set up a new password." />
                </Typography>
                <FormSpacer />
                <TextField
                  autoFocus
                  fullWidth
                  error={Boolean(passwordError)}
                  autoComplete="none"
                  disabled={disabled}
                  label={intl.formatMessage({
                    defaultMessage: "New Password"
                  })}
                  name="password"
                  onChange={event => {
                    handleChange(event);
                    if (!passwordTouched) {
                      setPasswordTouched(true);
                    }
                  }}
                  type="password"
                  value={data.password}
                  helperText={passwordError}
                  inputProps={{
                    "data-test": "password"
                  }}
                />
                <FormSpacer />
                <TextField
                  fullWidth
                  error={Boolean(passwordsDoNotMatch)}
                  autoComplete="none"
                  disabled={disabled}
                  label={intl.formatMessage({
                    defaultMessage: "Confirm Password"
                  })}
                  name="confirmPassword"
                  onChange={event => {
                    handleChange(event);
                    if (!confirmPasswordTouched) {
                      setConfirmPasswordTouched(true);
                    }
                  }}
                  type="password"
                  value={data.confirmPassword}
                  helperText={
                    passwordsDoNotMatch
                      ? intl.formatMessage({
                          defaultMessage: "Passwords do not match"
                        })
                      : ""
                  }
                  inputProps={{
                    "data-test": "confirm-password"
                  }}
                />

                <FormSpacer />
                <Button
                  className={classes.submit}
                  color="primary"
                  disabled={
                    Boolean(helperText) ||
                    disabled ||
                    !data.password ||
                    !data.confirmPassword
                  }
                  variant="contained"
                  onClick={handleSubmit}
                  type="submit"
                >
                  <FormattedMessage
                    defaultMessage="Set new password"
                    description="button"
                  />
                </Button>
              </div>
            </div>
          </>
        );
      }}
    </Form>
  );
};

NewPasswordPage.displayName = "NewPasswordPage";
export default NewPasswordPage;
