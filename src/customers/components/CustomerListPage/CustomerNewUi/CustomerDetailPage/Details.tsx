import React from "react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Chip,
  Divider,
  IconButton,
  Link,
  Stack,
  Typography,
  Skeleton,
  TextField,
  Tooltip,
  InputAdornment
} from "@mui/material";
import Grid from "@mui/material/Unstable_Grid2";
import { ArrowLeft as ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr/ArrowLeft";
import { CheckCircle as CheckCircleIcon } from "@phosphor-icons/react/dist/ssr/CheckCircle";
import { PencilSimple as PencilSimpleIcon } from "@phosphor-icons/react/dist/ssr/PencilSimple";
import { ShieldWarning as ShieldWarningIcon } from "@phosphor-icons/react/dist/ssr/ShieldWarning";
// import { User as UserIcon } from "@phosphor-icons/react/dist/ssr/User";
import { User as UserIcon } from "@phosphor-icons/react";
// import { Helmet } from "react-helmet-async";
// import { config } from "@/config";
import { PropertyItem } from "./PropertyItem";
import { PropertyList } from "./PropertyList";
import { Payments } from "./Payments";
import moment from "moment-timezone";
import { maybe } from "../../../../../misc";
import shopifyIcon from "@assets/images/shopifyIcon.png";
import { useTheme } from "@material-ui/core";
import { AccountErrorFragment } from "@saleor/fragments/types/AccountErrorFragment";
import { commonMessages } from "../../../../../intl";
import { getFormErrors } from "@saleor/utils/errors";
import getAccountErrorMessage from "@saleor/utils/errors/account";
import { FormattedMessage, useIntl } from "react-intl";
import CustomerBirthdayAnniversary from "../../../CustomerBirthdayAnniversary/CustomerBirthdayAnniversary";
import useNavigator from "@saleor/hooks/useNavigator";

// const metadata = {
//   title: `Details | Customers | Dashboard | ${config.site.name}`
// };

export function Page(props): React.JSX.Element {
  const {
    wallet,
    onAddWalletClick,
    onDeductWalletClick,
    disabled,
    onNextPage,
    onPreviousPage,
    settings,
    pageInfo,
    onUpdateListSettings,
    data,
    customer,
    labels,
    state,
    onCancel,
    onDelete,
    onSave,
    referLink,
    errors,
    onChange,
    rerenderCustomer,
    change
  } = props;
  const intl = useIntl();
  const navigate = useNavigator();
  const formErrors = getFormErrors(
    ["firstName", "lastName", "email", "phone"],
    errors
  );
  const getInitials = (firstName: string, lastName: string) => {
    const firstInitial = firstName.charAt(0).toUpperCase();
    const lastInitial = lastName.charAt(0).toUpperCase();
    return `${firstInitial}${lastInitial}`;
  };
  const theme = useTheme();
  // console.log({ customer: customer });
  const lastPlacedOrder = customer?.lastPlacedOrder?.edges[0]?.node?.created;
  const formattedLastPlacedOrder = moment(lastPlacedOrder).fromNow();

  const firstPlacedOrder = customer?.orders?.edges[0]?.node?.created;
  const formattedFirstPlacedOrder = moment(firstPlacedOrder).fromNow();
  // console.log(formattedFirstPlacedOrder);

  const dateJoined = customer?.dateJoined;
  const formattedDateJoined = moment(dateJoined).format("MMM YYYY");
  // console.log(formattedDateJoined);

  return (
    <React.Fragment>
      {/* <Helmet>
        <title>{metadata.title}</title>
      </Helmet> */}
      <Box
        sx={{
          maxWidth: "var(--Content-maxWidth)",
          m: "var(--Content-margin)",
          p: "var(--Content-padding)",
          width: "var(--Content-width)"
        }}
      >
        <Stack spacing={4}>
          <Stack spacing={3}>
            <div>
              <Link
                color="text.primary"
                // href="#"
                onClick={() => navigate("/customers")}
                sx={{ alignItems: "center", display: "inline-flex", gap: 1, cursor:"pointer" }}
                variant="subtitle2"
              >
                <ArrowLeftIcon fontSize="var(--icon-fontSize-md)" cursor="pointer"/>
                Back
              </Link>
            </div>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={3}
              sx={{ alignItems: "flex-start" }}
            >
              <Stack
                direction="row"
                spacing={2}
                sx={{ alignItems: "center", flex: "1 1 auto" }}
              >
                <Avatar
                  sx={{
                    backgroundColor: "#DCDFE4",
                    width: "64px",
                    height: "64px",
                    gap: "0px",
                    borderRadius: "100px ",
                    color: "#212636",
                    fontFamily: "Inter"
                  }}
                >
                  {customer?.firstName && customer?.lastName ? (
                    <Typography
                      variant="body1"
                      sx={{
                        fontSize: "28.56px",
                        fontWeight: 600,
                        lineHeight: "22.22px",
                        textAlign: "center",
                        color: "#212636",
                        fontFamily: "Inter",
                        letterSpacing: "1px"
                      }}
                    >
                      {getInitials(customer?.firstName, customer?.lastName)}
                    </Typography>
                  ) : (
                    <Typography
                      variant="body1"
                      sx={{
                        fontSize: "28.56px",
                        fontWeight: 600,
                        lineHeight: "22.22px",
                        textAlign: "center",
                        color: "#212636",
                        fontFamily: "Inter",
                        letterSpacing: "1px"
                      }}
                    >
                      NA
                    </Typography>
                  )}
                </Avatar>
                <div>
                  <Stack
                    direction="row"
                    spacing={2}
                    sx={{ alignItems: "center", flexWrap: "wrap" }}
                  >
                    <Typography variant="h4" color="#212636" fontFamily="inter">
                      {customer?.firstName || "NA"} {customer?.lastName || " "}
                    </Typography>
                    <Chip
                      sx={{
                        borderRadius: "8px",
                        color: "#212636",
                        fontFamily: "Inter",
                        fontWeight: 500
                      }}
                      icon={<CheckCircleIcon color="#15B79F" weight="fill" />}
                      label={`Active member since ${formattedDateJoined ||
                        "N/A"}`}
                      size="small"
                      variant="outlined"
                    />
                  </Stack>
                  <Typography color="text.secondary" variant="body1">
                    {customer?.email || "N/A"}
                  </Typography>
                </div>
              </Stack>
              {/* <div>
                <Button endIcon={<CaretDownIcon />} variant="contained">
                  Action
                </Button>
              </div> */}
            </Stack>
          </Stack>
          <Grid container spacing={4}>
            <Grid lg={4} xs={12}>
              <Stack spacing={4}>
                <Card
                  sx={{
                    borderRadius: 4,
                    boxShadow: "0px 5px 22px 0px #0000000A"
                  }}
                >
                  <CardHeader
                    action={
                      <Tooltip title="Edit Customer Details">
                        <IconButton>
                          <PencilSimpleIcon />
                        </IconButton>
                      </Tooltip>
                    }
                    avatar={
                      <div
                        style={{
                          width: "40px",
                          height: "40px",
                          backgroundColor: "white",
                          borderRadius: "50%",
                          boxShadow: "0px 3px 14px 0px #00000014",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center"
                        }}
                      >
                        <UserIcon fontSize="20.75px" />
                      </div>
                    }
                    title="Basic Details"
                    titleTypographyProps={{
                      sx: {
                        fontWeight: 500,
                        fontSize: "18px",
                        lineHeight: "21.6px",
                        fontFamily: "Inter"
                      }
                    }}
                  />
                  <PropertyList
                    divider={<Divider />}
                    orientation="vertical"
                    sx={{ "--PropertyItem-padding": "12px 24px" }}
                  >
                    {[
                      {
                        key: "Customer ID",
                        value: (
                          <span
                            style={{
                              fontSize: "14px",
                              fontWeight: 400,
                              lineHeight: "21.98px",
                              textAlign: "left",
                              color: "#667085",
                              textDecoration: "underline",
                              textUnderlineOffset: "2px",
                              display: "flex",
                              flexDirection: "row",
                              justifyContent: "space-between",
                              alignItems: "center"
                            }}
                          >
                            {customer?.externalUserId || "N/A"}
                            <img
                              src={shopifyIcon}
                              alt="hello shopify"
                              width="27"
                              height="30"
                            />
                          </span>
                        )
                      },
                      {
                        key: "First Name",
                        value: (
                          <TextField
                            disabled={disabled}
                            error={!!formErrors.firstName}
                            fullWidth
                            helperText={getAccountErrorMessage(
                              formErrors.firstName,
                              intl
                            )}
                            name="firstName"
                            type="text"
                            variant="standard"
                            value={data.firstName}
                            onChange={onChange}
                            sx={{
                              "& .MuiInput-underline:before": {
                                borderBottom: "none"
                              },
                              "& .MuiInput-underline:hover:before": {
                                borderBottom: "2px solid #212636"
                              },
                              "& .MuiInput-underline:after": {
                                borderBottom: "2px solid #635BFF"
                              },
                              "& .MuiInputBase-input": {
                                padding: "2px 0px 0px",
                                fontFamily: "Inter",
                                fontSize: "14px",
                                fontWeight: 500,
                                color: "#212636"
                              }
                            }}
                          />
                        )
                      },
                      {
                        key: "Last Name",
                        value: (
                          <TextField
                            disabled={disabled}
                            error={!!formErrors.lastName}
                            fullWidth
                            helperText={getAccountErrorMessage(
                              formErrors.lastName,
                              intl
                            )}
                            name="lastName"
                            type="text"
                            variant="standard"
                            value={data.lastName}
                            onChange={onChange}
                            sx={{
                              "& .MuiInput-underline:before": {
                                borderBottom: "none"
                              },
                              "& .MuiInput-underline:hover:before": {
                                borderBottom: "2px solid #212636"
                              },
                              "& .MuiInput-underline:after": {
                                borderBottom: "2px solid #635BFF"
                              },
                              "& .MuiInputBase-input": {
                                padding: "2px 0px 0px",
                                fontFamily: "Inter",
                                fontSize: "14px",
                                fontWeight: 500,
                                color: "#212636"
                              }
                            }}
                          />
                        )
                      },
                      {
                        key: "Email",
                        value: `${customer?.email || "N/A"}`
                      },
                      {
                        key: "Phone Number",
                        value: (
                          <TextField
                            disabled={disabled}
                            error={!!formErrors.phone}
                            fullWidth
                            helperText={getAccountErrorMessage(
                              formErrors.phone,
                              intl
                            )}
                            name="phone"
                            type="phone"
                            variant="standard"
                            InputProps={{
                              startAdornment: (
                                <InputAdornment
                                  position="start"
                                  sx={{
                                    fontFamily: "Inter",
                                    fontSize: "14px",
                                    fontWeight: 500,
                                    color: "#212636"
                                  }}
                                >
                                  <span>+91</span>
                                </InputAdornment>
                              )
                            }}
                            value={
                              data.phone == null
                                ? ""
                                : data.phone.startsWith("+91")
                                ? data.phone.slice(3)
                                : data.phone
                            }
                            onChange={onChange}
                            inputProps={{
                              pattern: "[0-9]{10}"
                            }}
                            sx={{
                              "& .MuiInput-underline:before": {
                                borderBottom: "none"
                              },
                              "& .MuiInput-underline:hover:before": {
                                borderBottom: "2px solid #212636"
                              },
                              "& .MuiInput-underline:after": {
                                borderBottom: "2px solid #635BFF"
                              },
                              "& .MuiInputBase-input": {
                                padding: "2px 0px 2px 0px",
                                fontFamily: "Inter",
                                fontSize: "14px",
                                fontWeight: 500,
                                color: "#212636"
                              }
                            }}
                          />
                        )
                      },
                      {
                        key: "First Order",
                        value: `${formattedFirstPlacedOrder || "NA"}`
                      },
                      {
                        key: "Last Order",
                        value: `${formattedLastPlacedOrder || "NA"}`
                      },
                      {
                        key: "Add Note",
                        value: (
                          <TextField
                            disabled={disabled}
                            error={!!formErrors.note}
                            fullWidth
                            helperText={getAccountErrorMessage(
                              formErrors.note,
                              intl
                            )}
                            name="note"
                            type="text"
                            variant="standard"
                            value={data.note}
                            onChange={onChange}
                            placeholder="Add Note Here"
                            sx={{
                              "& .MuiInput-underline:before": {
                                borderBottom: "none"
                              },
                              "& .MuiInput-underline:hover:before": {
                                borderBottom: "2px solid #212636"
                              },
                              "& .MuiInput-underline:after": {
                                borderBottom: "2px solid #635BFF"
                              },
                              "& .MuiInputBase-input::placeholder": {
                                color: "rgba(33, 38, 54, 0.6)",
                                fontFamily: "Inter",
                                fontSize: "14px",
                                fontWeight: 500
                              },
                              "& .MuiInputBase-input": {
                                padding: "2px 0px 0px",
                                fontFamily: "Inter",
                                fontSize: "14px",
                                fontWeight: 500,
                                color: "#212636"
                              }
                            }}
                          />
                        )
                      }
                    ].map(
                      (item): React.JSX.Element => (
                        <PropertyItem
                          key={item.key}
                          name={item.key}
                          value={item.value}
                        />
                      )
                    )}
                  </PropertyList>
                </Card>
                <Card
                  sx={{
                    borderRadius: 4,
                    boxShadow: "0px 5px 22px 0px #0000000A"
                  }}
                >
                  <CardHeader
                    avatar={
                      <div
                        style={{
                          width: "40px",
                          height: "40px",
                          backgroundColor: "white",
                          borderRadius: "50%",
                          boxShadow: "0px 3px 14px 0px #00000014",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center"
                        }}
                      >
                        <ShieldWarningIcon fontSize="20.75px" />
                      </div>
                    }
                    title="Block Account"
                    titleTypographyProps={{
                      sx: {
                        fontWeight: 500,
                        fontSize: "18px",
                        lineHeight: "21.6px",
                        fontFamily: "Inter"
                      }
                    }}
                  />
                  <CardContent>
                    <Stack spacing={1}>
                      {!!onDelete && (
                        <Button
                          sx={{
                            width: "129px",
                            height: "36px",
                            borderRadius: "8px",
                            border: "1px solid transparent",
                            backgroundColor: "#F04438",
                            color: "white",
                            fontSize: "14px",
                            fontWeight: 500,
                            lineHeight: "24px",
                            textTransform: "capitalize",
                            "&:hover": {
                              backgroundColor: "#DE3024"
                            }
                          }}
                          variant="contained"
                          onClick={onDelete}
                          data-test="button-bar-delete"
                        >
                          Block Account
                        </Button>
                      )}
                      <Typography
                        color="#667085"
                        variant="body2"
                        fontFamily="Inter"
                      >
                        Blocking customer cannot be restored. All data will be
                        permanently removed.
                      </Typography>
                    </Stack>
                  </CardContent>
                </Card>
              </Stack>
            </Grid>
            <Grid lg={8} xs={12}>
              <Stack spacing={1}>
                <Payments
                  birthDate={
                    <CustomerBirthdayAnniversary
                      customer={customer}
                      data={data}
                      disabled={disabled}
                      rerenderCustomer={rerenderCustomer}
                      errors={errors}
                      onChange={change}
                      type="birthday"
                    />
                  }
                  wallet={maybe(() => wallet)}
                  onAddWalletClick={onAddWalletClick}
                  onDeductWalletClick={onDeductWalletClick}
                  anniversaryDate={
                    <CustomerBirthdayAnniversary
                      customer={customer}
                      data={data}
                      disabled={disabled}
                      rerenderCustomer={rerenderCustomer}
                      errors={errors}
                      onChange={change}
                      type="anniversary"
                    />
                  }
                  referHashLink={referLink}
                  ReferralBy={"-"}
                  {...props}
                />
              </Stack>
            </Grid>
          </Grid>
        </Stack>
      </Box>
    </React.Fragment>
  );
}
