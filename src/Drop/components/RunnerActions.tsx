import {
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  MenuItem,
  styled,
  TextField,
  Typography
} from "@mui/material";
import { X } from "@phosphor-icons/react";
import InputTextMui from "@saleor/components/InputTextMui/InputTextMui";
import OtpVerificationModal from "@saleor/components/OtpVerficationModal/OtpVerificationModal";
import useFormValidate from "@saleor/hooks/useFormValidate";
import useNotifier from "@saleor/hooks/useNotifier";
import useUser from "@saleor/hooks/useUser";
import React, { useState } from "react";
import { useIntl } from "react-intl";
import CustomDatePicker from "../../components/CustomDatePicker/CustomDatePicker";
import { useRunnerCreate, useRunnerCreateOtpValidation, useRunnerUpdate, useRunnerUpdateOtpRequest } from "../mutation";
import indianStates from "../utils";
import ButtonMui from "@saleor/components/ButtonMui";
import maskLastFiveDigits from "@saleor/utils/maskLastFiveDigits";

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2)
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1)
  },
  "& .MuiDialog-paper": {
    [theme.breakpoints.up("md")]: {
      minWidth: "30rem"
    }
  }
}));

export const ProfileDialog = ({
  open,
  handleClose,
  formData,
  setFormData,
  type,
  refetch
}) => {
  const user = useUser();
  const [disablePassword, setDisablePassword] = useState<boolean>(true);
  const [localRunnerId, setLocalRunnerId] = useState<string>(formData?.runnerId);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isOTPDialogOpen, setIsOTPDialogOpen] = useState(false);

  const storeType = user?.store?.storeType;

  const handleDeleteClose = action => {
    if (action === "cancel") {
      setIsDeleteDialogOpen(false);
    } else {
      setIsDeleteDialogOpen(false);
      handleClose();
    }
  };

  const handleDeleteOpen = () => {
    setIsDeleteDialogOpen(true);
  };

  const handleOtpModalClose = () => {
    setIsOTPDialogOpen(false);
  };

  const handleOTPClose = (otpInString: string) => {
    if (otpInString) {
      if(type === "update") {
        runnerUpdate({
          variables: {
            id: formData.runnerId,
            input: sanitizedData,
            otp: otpInString
          }
        });
      } else {
        runnerOtpValidation({
          variables: {
            runnerId: localRunnerId,
            otp: otpInString,
          }
        })
      }
    }
  };

  const handleRunnerDialogClose = () => {
    Object.keys(errors).forEach(key => {
      errors[key] = null;
    });

    setFormData({
      fullName: "",
      phone: "",
      email: "",
      password: "",
      storeCode: user.user.client?.clientCode || "",
      address: {
        streetAddress1: "",
        city: "",
        postalCodei: "",
        country: "IN",
        countryArea: ""
      }
    });

    handleClose();
  };

  const { errors, validate } = useFormValidate(
    {
      ...formData,
      streetAddress1: formData.address.streetAddress1,
      city: formData.address.city,
      countryArea: formData.address.countryArea,
      postalCode: formData.address.postalCode
    },
    [
      { key: "fullName", title: "Full Name" },
      { key: "phone", title: "Phone No", validation: { type: "phone" } },
      { key: "storeCode", title: "Store Code" },
      { key: "streetAddress1", title: "Address" },
      { key: "city", title: "City" },
      { key: "countryArea", title: "State" },
      { key: "postalCode", title: "Postal Code" },
      ...(type === "update" && disablePassword ? [] : [{ key: "password", title: "Password" }])
    ]
  );

  const notify = useNotifier();
  const intl = useIntl();

  const [runnerOtpValidation, { loading: runnerOtpValidationLoading }] = useRunnerCreateOtpValidation({
    onCompleted: data => {
      const mutationErrors = data?.runnerCreateOtpValidation?.runnerErrors;
      if (mutationErrors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage:
              mutationErrors[0]?.message || "An unknown error occurred",
            description: "Runner OTP validation error",
            id: "runner_otp_validation_error"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: type === "update" ? "Runner updated successfully!" : "Runner added successfully!",
            description: "Runner OTP validation success",
            id: "runner_otp_validation_success"
          })
        });
        setIsOTPDialogOpen(false);
        handleRunnerDialogClose();
        refetch();
      }
    }
  });

  const [runnerCreate, { loading }] = useRunnerCreate({
    onCompleted: data => {
      const mutationErrors = data?.runnerCreate?.runnerErrors;

      if (mutationErrors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage:
              mutationErrors[0]?.message || "An unknown error occurred",
            description: "Runner creation error",
            id: "runner_creation_error"
          })
        });
      } else {
        if (storeType === "COCO") {
          setIsOTPDialogOpen(true);
          if (data.runnerCreate?.runner?.runnerId) {
            setLocalRunnerId(data.runnerCreate?.runner?.runnerId);
          }
        } else {
          notify({
            status: "success",
            text: intl.formatMessage({
              defaultMessage: "Runner added successfully!",
              description: "Runner creation success",
              id: "runner_creation_success"
            })
          });
          handleRunnerDialogClose();
          refetch();
        }
      }
    },
    onError: error => {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Something went wrong while adding the runner",
          description: "Runner creation error",
          id: "runner_creation_error_generic"
        })
      });
    }
  });

  const [runnerUpdateOtp, { loading: runnerUpdateOtpLoading }] = useRunnerUpdateOtpRequest({
    onCompleted: data => {
      const mutationErrors = data?.runnerCrudOtpRequest?.runnerErrors;
      if (mutationErrors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage:
              mutationErrors[0]?.message || "An unknown error occurred",
            description: "Runner update error",
            id: "runner_update_error"
          })
        });
      } else {
        const successObject = data?.runnerCrudOtpRequest;
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: successObject.message,
            description: "OTP Send Successfully",
            id: "otp_send_success"
          })
        });
        setIsOTPDialogOpen(true);
      }
    },
    onError: error => {
      console.error("Runner update send otp error: ", error);
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Something went wrong while sending OTP",
          description: "sending otp error",
          id: "sending_otp_error_generic"
        })
      });
    }
  });

  const [runnerUpdate, { loading: runnerUpdateLoading }] = useRunnerUpdate({
    onCompleted: data => {
      const mutationErrors = data?.runnerUpdate?.runnerErrors;
      if (mutationErrors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage:
              mutationErrors[0]?.message || "An unknown error occurred",
            description: "Runner update error",
            id: "runner_update_error"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Runner updated successfully!",
            description: "Runner update success",
            id: "runner_update_success"
          })
        });
        setIsOTPDialogOpen(false);
        handleRunnerDialogClose();
        refetch();
      }
    },
    onError: error => {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Something went wrong while updating the runner",
          description: "Runner update error",
          id: "runner_update_error_generic"
        })
      });
    }
  });

  const name = formData.fullName.trim().split(" ");
  const firstName = name[0] || "";
  const lastName = name.length > 1 ? name.slice(1).join(" ") : "";
  const sanitizedData = {
    // fullName: formData.fullName?.trim() || "",
    firstName: firstName,
    lastName: lastName,
    phone: `+91${formData.phone?.trim() || ""}`,
    email: formData.email?.trim() || "",
    password: formData.password?.trim() || "",
    storeCode: formData.storeCode?.trim() || "",
    address: {
      streetAddress1: formData.address?.streetAddress1?.trim() || "",
      city: formData.address?.city?.trim() || "",
      postalCode: formData.address?.postalCode?.trim() || "",
      country:
        formData.address?.country?.code || formData.address?.country || "",
      countryArea: formData.address?.countryArea?.trim() || ""
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    try {
      if (type === "update") {
        if (storeType === "COCO") {
          runnerUpdateOtp({
            variables: {
              id: formData.runnerId,
              clientId: formData.storeData
            }
          })
        } else {
          runnerUpdate({
            variables: {
              id: formData.runnerId,
              input: sanitizedData
            }
          });
        }
      } else {
        await runnerCreate({
          variables: { input: sanitizedData }
        });
      }
    } catch (error) {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Something went wrong while processing the runner",
          description: "Runner operation error",
          id: "runner_operation_error_generic"
        })
      });
    }
  };

  const value = {
    email: maskLastFiveDigits(user?.user?.phone)
  };

  return (
    <BootstrapDialog
      onClose={handleClose}
      aria-labelledby="customized-dialog-title"
      open={open}
    >
      <form onSubmit={handleSubmit}>
        <DialogTitle
          variant="h5"
          sx={{ m: 0, p: 2, color: "orange", fontWeight: "bold" }}
          id="customized-dialog-title"
        >
          {type === "update" ? "Edit Profile Details" : "Add Runner Details"}
        </DialogTitle>
        <IconButton
          aria-label="close"
          onClick={handleRunnerDialogClose}
          sx={theme => ({
            position: "absolute",
            right: 8,
            top: 8,
            color: theme.palette.grey[500]
          })}
        >
          <X size={20} />
        </IconButton>
        <DialogContent>
          <Grid container spacing={2}>
            {/* Row 1 */}
            <Grid item xs={12} sm={6}>
              <Box sx={{ width: "100%" }}>
                <Typography
                  sx={{
                    fontSize: "14px",
                    fontWeight: 500,
                    fontFamily: "Inter",
                    mb: "0.5rem"
                  }}
                >
                  Full Name*
                </Typography>
                <InputTextMui
                  onChange={event => {
                    errors.fullName = null;
                    setFormData(prevData => ({
                      ...prevData,
                      fullName: event.target.value
                    }));
                  }}
                  placeholder="Full Name"
                  variant="outlined"
                  value={formData.fullName}
                  fullWidth
                />
                {errors.fullName && (
                  <Typography color="error">{errors.fullName}</Typography>
                )}
              </Box>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography
                sx={{
                  fontSize: "14px",
                  fontWeight: 500,
                  fontFamily: "Inter",
                  mb: "0.5rem"
                }}
              >
                Phone No.*
              </Typography>
              <InputTextMui
                onChange={event => {
                  errors.phone = null;
                  setFormData(prevData => ({
                    ...prevData,
                    phone: event.target.value
                  }));
                }}
                type="number"
                placeholder="Phone No."
                variant="outlined"
                value={formData.phone}
                fullWidth
                onWheel={event => event.target.blur()}
                inputProps={{
                  inputMode: "numeric",
                  pattern: "[0-9]*"
                }}
                disabled={type === "update"}
              />
              {errors.phone && (
                <Typography color="error">{errors.phone}</Typography>
              )}
            </Grid>

            {/* Row 2 - Address Fields */}
            <Grid item xs={12} sm={6}>
              <Typography
                sx={{
                  fontSize: "14px",
                  fontWeight: 500,
                  fontFamily: "Inter",
                  mb: "0.5rem"
                }}
              >
                Address*
              </Typography>
              <InputTextMui
                onChange={event => {
                  errors.streetAddress1 = null;
                  setFormData(prevData => ({
                    ...prevData,
                    address: {
                      ...prevData.address,
                      streetAddress1: event.target.value
                    }
                  }));
                }}
                placeholder="Address"
                type="text"
                variant="outlined"
                value={formData.address.streetAddress1}
                fullWidth
              />
              {errors.streetAddress1 && (
                <Typography color="error">{errors.streetAddress1}</Typography>
              )}
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography
                sx={{
                  fontSize: "14px",
                  fontWeight: 500,
                  fontFamily: "Inter",
                  mb: "0.5rem"
                }}
              >
                City*
              </Typography>
              <InputTextMui
                onChange={event => {
                  errors.city = null;
                  setFormData(prevData => ({
                    ...prevData,
                    address: {
                      ...prevData.address,
                      city: event.target.value
                    }
                  }));
                }}
                placeholder="City"
                type="text"
                variant="outlined"
                value={formData.address.city}
                fullWidth
              />
              {errors.city && (
                <Typography color="error">{errors.city}</Typography>
              )}
            </Grid>
            {/* Row 3 */}
            <Grid item xs={12} sm={6}>
              <Typography
                sx={{
                  fontSize: "14px",
                  fontWeight: 500,
                  fontFamily: "Inter",
                  mb: "0.5rem"
                }}
              >
                State*
              </Typography>
              <TextField
                select
                fullWidth
                variant="outlined"
                placeholder="State"
                value={formData.address.countryArea || "State"}
                onChange={event => {
                  errors.countryArea = null;
                  setFormData(prevData => ({
                    ...prevData,
                    address: {
                      ...prevData.address,
                      countryArea: event.target.value
                    }
                  }));
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "&:hover fieldset": {
                      borderColor: "rgba(231, 122, 80, 1)"
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "rgba(231, 122, 80, 1)"
                    }
                  },

                  "& .MuiSvgIcon-root": {
                    color: "rgba(231, 122, 80, 1)"
                  },
                  "& .MuiFormHelperText-root": {
                    color: "rgba(231, 122, 80, 1)"
                  }
                }}
              >
                {indianStates.map(state => (
                  <MenuItem key={state} value={state}>
                    {state}
                  </MenuItem>
                ))}
              </TextField>
              {errors?.countryArea && (
                <Typography color="error">{errors?.countryArea}</Typography>
              )}
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography
                sx={{
                  fontSize: "14px",
                  fontWeight: 500,
                  fontFamily: "Inter",
                  mb: "0.5rem"
                }}
              >
                Postal Code*
              </Typography>
              <InputTextMui
                onChange={event => {
                  errors.postalCode = null;
                  setFormData(prevData => ({
                    ...prevData,
                    address: {
                      ...prevData.address,
                      postalCode: event.target.value
                    }
                  }));
                }}
                placeholder="Postal Code"
                type="text"
                variant="outlined"
                value={formData.address.postalCode}
                fullWidth
              />
              {errors.postalCode && (
                <Typography color="error">{errors.postalCode}</Typography>
              )}
            </Grid>
            {/* Row 4 */}
            <Grid item xs={12} sm={6}>
              <Typography
                sx={{
                  fontSize: "14px",
                  fontWeight: 500,
                  fontFamily: "Inter",
                  mb: "0.5rem"
                }}
              >
                Store Code*
              </Typography>
              <InputTextMui
                disabled
                placeholder="Store Code"
                type="text"
                variant="outlined"
                value={formData?.storeCode}
                fullWidth
              />
              {errors?.storeCode && (
                <Typography color="error">{errors?.storeCode}</Typography>
              )}
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography
                sx={{
                  fontSize: "14px",
                  fontWeight: 500,
                  fontFamily: "Inter",
                  mb: "0.5rem"
                }}
              >
                Email Id
              </Typography>
              <InputTextMui
                onChange={event => {
                  const trimmedValue = event.target.value.replace(/\s+/g, "");
                  setFormData(prevData => ({
                    ...prevData,
                    email: trimmedValue
                  }));
                }}
                value={formData.email.split("@").pop() === "example.com" ? "" : formData.email}
                placeholder="Email Id"
                variant="outlined"
                fullWidth
              />
            </Grid>
            {/* Row 5 */}
            <Grid item xs={12} sm={6}>
              <Typography
                sx={{
                  fontSize: "14px",
                  fontWeight: 500,
                  fontFamily: "Inter",
                  mb: "0.5rem"
                }}
              >
                Joined In
              </Typography>
              <CustomDatePicker
                value={
                  formData.joinedAt || new Date().toISOString().split("T")[0]
                }
                onChange={newValue => {
                  setFormData(prevData => ({
                    ...prevData,
                    joinedIn: newValue
                  }));
                }}
                inputFormat="DD-MM-YYYY"
                maxDate={new Date()}
                disabled
                renderInput={params => (
                  <InputTextMui
                    {...params}
                    placeholder="Joined In"
                    variant="outlined"
                    fullWidth
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography
                sx={{
                  fontSize: "14px",
                  fontWeight: 500,
                  fontFamily: "Inter",
                  mb: "0.5rem"
                }}
              >
                Password{disablePassword ? "" : "*"}
              </Typography>
              <InputTextMui
                onChange={event => {
                  errors.password = null;
                  const newPassword = event.target.value;
                  if (/^\d{0,6}$/.test(newPassword)) {
                    errors.password = null;
                    setFormData(prevData => ({
                      ...prevData,
                      password: newPassword
                    }));
                  }
                }}
                placeholder={type === "update" ? "******" : "Password"}
                type="password"
                variant="outlined"
                value={formData.password}
                fullWidth
                disabled={type === "update" ? disablePassword : false}
              />
              {type !== "update" && errors?.password && (
                <Typography color="error">{errors.password}</Typography>
              )}
              {type === "update" && errors.password && !disablePassword ? (
                <Typography color="error">{errors.password}</Typography>
              ) : (<></>)}
              {
                type === "update" ? (
                  <Box
                    onClick={() => setDisablePassword(prev => !prev)}
                    sx={{
                      marginTop: 1,
                      marginRight: 1,
                      fontSize: "14px",
                      fontWeight: 500,
                      fontFamily: "Inter",
                      mb: "0.5rem",
                      color: "orange",
                      cursor: "pointer",
                      textAlign: "right"
                    }}>
                    Change Password
                  </Box>
                ) : (
                  <></>
                )
              }
            </Grid>

            {/* Row 6 */}
            <Grid item xs={12} sm={6}>
              <Typography
                sx={{
                  fontSize: "14px",
                  fontWeight: 500,
                  fontFamily: "Inter",
                  mb: "0.5rem"
                }}
              >
                Country
              </Typography>
              <InputTextMui
                disabled
                value={"IN"}
                placeholder="Country"
                type="text"
                variant="outlined"
                fullWidth
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Box
            display={"flex"}
            sx={{
              width: "100%",
              justifyContent: "center",
              my: 1,
              gap: 1
            }}
          >
            <ButtonMui
              buttonType="primary"
              disabled={loading || runnerUpdateOtpLoading}
              type="submit"
            >
              {type === "update" ? "Update Runner" : "Add Runner"}
            </ButtonMui>
            {type === "update" && (
              <ButtonMui
                buttonType="primary"
                onClick={handleDeleteOpen}
                type="submit"
              >
                Delete Runner
              </ButtonMui>
            )}
          </Box>
        </DialogActions>
      </form>

      {/* Delete Dialog box */}

      <BootstrapDialog
        onClose={handleDeleteClose}
        aria-labelledby="customized-dialog-title"
        open={isDeleteDialogOpen}
      >
        <DialogTitle
          variant="h6"
          sx={{
            m: 0,
            p: 2,
            gap: 1,
            color: "orange",
            fontWeight: "bold",
            fontSize: "1.2rem"
          }}
          id="customized-dialog-title"
        >
          Are you sure you want to delete this Runner?
        </DialogTitle>
        <IconButton
          aria-label="close"
          onClick={() => handleDeleteClose("cancel")}
          sx={theme => ({
            position: "absolute",
            right: 8,
            top: 8,
            marginLeft: "1rem",
            color: theme.palette.grey[500]
          })}
        >
          <X size={20} />
        </IconButton>
        <DialogContent></DialogContent>
        <DialogActions>
          <Box
            display={"flex"}
            sx={{
              width: "100%",
              justifyContent: "center",
              my: 1,
              gap: 1
            }}
          >
            <ButtonMui buttonType="primary" onClick={handleDeleteClose}>
              Yes
            </ButtonMui>
            <ButtonMui
              buttonType="primary"
              onClick={() => handleDeleteClose("cancel")}
            >
              Cancel
            </ButtonMui>
          </Box>
        </DialogActions>
      </BootstrapDialog>

      {/* OTP Dialog Box */}
      <BootstrapDialog
        onClose={handleOtpModalClose}
        aria-labelledby="customized-dialog-title"
        open={isOTPDialogOpen}
      // onBackdropClick={({ onClose }) => {
      //   onClose(() => {});
      // }}
      >
        <DialogTitle
          variant="h5"
          sx={{ m: 0, p: 2, fontWeight: "bold" }}
          id="customized-dialog-title"
        >
          OTP Verification
        </DialogTitle>
        <IconButton
          aria-label="close"
          onClick={handleOtpModalClose}
          sx={theme => ({
            position: "absolute",
            right: 8,
            top: 8,
            color: theme.palette.grey[500]
          })}
        >
          <X size={20} />
        </IconButton>
        <DialogContent>
          <OtpVerificationModal
            handleOTPClose={handleOTPClose}
            otpLength={6}
            loading={runnerUpdateLoading || runnerOtpValidationLoading}
            value={value}
          />
        </DialogContent>
        <DialogActions></DialogActions>
      </BootstrapDialog>
    </BootstrapDialog>
  );
};
