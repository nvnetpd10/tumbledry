import React, { useEffect, useState } from "react";
import { TextField, Button, Skeleton, Tooltip } from "@mui/material";
import Grid from "@saleor/components/Grid";
import { AccountErrorFragment } from "@saleor/fragments/types/AccountErrorFragment";
import { commonMessages } from "@saleor/intl";
import { getFormErrors } from "@saleor/utils/errors";
import getAccountErrorMessage from "@saleor/utils/errors/account";
import { FormattedMessage, useIntl } from "react-intl";
import { CustomerDetails_user } from "../../types/CustomerDetails";
import { useApolloClient } from "react-apollo";
import { parseJwt } from "../../../auth";
import {
  userExtraData,
  userExtraDataCreate,
  userExtraDataUpdate
} from "./queries";
import ConfirmButton from "../../../components/ConfirmButton";
import { buttonMessages } from "../../../intl";
import { useAppAction } from "../../../components/AppLayout/AppActionContext";
import { stubFalse } from "lodash";
import { Check } from "@phosphor-icons/react";
import { IconButton } from "@mui/material";
import useNotifier from "@saleor/hooks/useNotifier";

export interface CustomerBirthdayAnniversaryProps {
  customer: CustomerDetails_user;
  data: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  disabled: boolean;
  errors: AccountErrorFragment[];
  onChange: (event: React.ChangeEvent<any>) => void;
  rerenderCustomer?: boolean;
  type?: string;
}

const CustomerBirthdayAnniversary: React.FC<CustomerBirthdayAnniversaryProps> = props => {
  const {
    customer,
    data,
    errors,
    disabled,
    onChange,
    rerenderCustomer,
    type
  } = props;
  // console.log("errors", errors);
  const apolloClient = useApolloClient();
  const [loading, setLoading] = useState(false);
  const [birthday, setbirthday] = useState("");
  const [anniversary, setanniversary] = useState("");
  const [clientId, setClientId] = useState("");
  const [disabledButtonBirthday, setDisabledButtonBirthday] = useState(true);
  const [disabledButtonAnniversary, setDisabledButtonAnniversary] = useState(
    true
  );
  const [birthdayId, setbirthdayId] = useState("");
  const [anniversaryId, setanniversaryId] = useState("");
  const [queryForBirthday, setQueryForBirthday] = useState("create");
  const [queryForAnniversary, setQueryForAnniversary] = useState("create");
  // const classes = useStyles(props);
  const intl = useIntl();
  const notify = useNotifier();

  commonMessages.birthDay = {
    id: "src.birthDay",
    defaultMessage: "Birthday Date"
  };
  commonMessages.anniversayDay = {
    id: "src.anniversayDay",
    defaultMessage: "Anniversary Date"
  };
  const formErrors = getFormErrors(["date"], errors);
  const appAction = useAppAction();

  const [birthdayError, setBirthdayError] = useState(false);
  const [anniversaryError, setAnniversaryError] = useState(false);

  const isValidDateFormat = dateString => {
    const dateFormat = /^(\d{2})-(\d{2})-(\d{4})$/;
    const match = dateString.match(dateFormat);

    if (match) {
      const day = parseInt(match[1], 10);
      const month = parseInt(match[2], 10);
      const year = parseInt(match[3], 10);

      const date = new Date(year, month - 1, day);
      return (
        date.getFullYear() === year &&
        date.getMonth() === month - 1 &&
        date.getDate() === day
      );
    }

    return false;
  };

  const addAnniversary = async () => {
    const isAnniversaryValid = isValidDateFormat(anniversary);
    setLoading(true);
    try {
      if (isAnniversaryValid) {
        let response;
        if (queryForAnniversary === "create") {
          response = await apolloClient.mutate<any, any>({
            mutation: userExtraDataCreate,
            variables: {
              input: {
                client: clientId,
                key: "anniversary",
                user: customer.id,
                value: anniversary
              }
            }
          });
          // console.log("Anniversary created successfully:", response);
          notify({
            status: "success",
            text: intl.formatMessage({
              defaultMessage: "Anniversary Date updated successfully",
              description: "Anniversary Date updated successfully"
            })
          });
        } else {
          response = await apolloClient.mutate<any, any>({
            mutation: userExtraDataUpdate,
            variables: {
              id: anniversaryId,
              input: {
                client: clientId,
                key: "anniversary",
                user: customer.id,
                value: anniversary
              }
            }
          });
          // console.log("Anniversary updated successfully:", response);
          notify({
            status: "success",
            text: intl.formatMessage({
              defaultMessage: "Anniversary Date updated successfully",
              description: "Anniversary Date updated successfully"
            })
          });
        }
      } else {
        // console.log("Invalid anniversary date format.");
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "Invalid Date format",
            description: "Invalid date format"
          })
        });
      }
    } catch (error) {
      // console.log("Error while adding/updating anniversary:", error);
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Invalid Date format",
          description: "Invalid date format"
        })
      });
    } finally {
      setLoading(false);
      setDisabledButtonAnniversary(true);
    }

    setAnniversaryError(!isAnniversaryValid);
  };

  const addBirthdate = async () => {
    const isBirthdayValid = isValidDateFormat(birthday);
    setLoading(true);
    try {
      if (isBirthdayValid) {
        if (queryForBirthday === "create") {
          const response = await apolloClient.mutate<any, any>({
            mutation: userExtraDataCreate,
            variables: {
              input: {
                client: clientId,
                key: "birthday",
                user: customer.id,
                value: birthday
              }
            }
          });
          notify({
            status: "success",
            text: intl.formatMessage({
              defaultMessage: "Birth Date updated successfully",
              description: "Birth Date updated successfully"
            })
          });
          // console.log("Birthday saved successfully:", response);
        } else {
          const response = await apolloClient.mutate<any, any>({
            mutation: userExtraDataUpdate,
            variables: {
              id: birthdayId,
              input: {
                client: clientId,
                key: "birthday",
                user: customer.id,
                value: birthday
              }
            }
          });
          notify({
            status: "success",
            text: intl.formatMessage({
              defaultMessage: "Birth Date updated successfully",
              description: "Birth Date updated successfully"
            })
          });
          // console.log("Birthday updated successfully:", response);
        }
      } else {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "Invalid Date format",
            description: "Invalid date format"
          })
        });
        // console.log("Invalid date format for birthday:", birthday);
      }
    } catch (error) {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Invalid Date format",
          description: "Invalid date format"
        })
      });
      // console.log("Error saving birthday:", error);
    } finally {
      setLoading(false);
      setDisabledButtonBirthday(true);
    }
    setBirthdayError(!isBirthdayValid);
  };
  useEffect(() => {
    if (customer?.id) {
      (async () => {
        try {
          setLoading(true);
          const token = localStorage.getItem("auth");
          const client_id = parseJwt(token)?.client_id;
          const ID = btoa(`Client:${client_id}`);
          setClientId(ID);
          const res = await apolloClient.query<any, any>({
            query: userExtraData,
            variables: {
              first: 10,
              id: ID,
              user: customer.id
            }
          });

          const birthdayData = res?.data?.birthday;
          const anniversaryData = res?.data?.anniversary;

          const birthdate = birthdayData?.edges[0]?.node;
          setbirthday(birthdate ? birthdate.value : "");
          setbirthdayId(birthdate ? birthdate.id : "");
          if (birthdate) {
            setQueryForBirthday("update");
          }
          const anniversary = anniversaryData?.edges[0]?.node;
          setanniversary(anniversary ? anniversary.value : "");
          setanniversaryId(anniversary ? anniversary.id : "");
          if (anniversary) {
            setQueryForAnniversary("update");
          }
        } catch (err) {
          // eslint-disable-next-line no-console
          // console.log(err);
        } finally {
          setLoading(false);
        }
      })();
    }
  }, [rerenderCustomer, customer?.id]);

  return (
    <div>
      {type === "birthday" ? (
        loading ? (
          <>
            <Skeleton animation="wave" height={40} />
          </>
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              width: "150px",
              gap: "10px"
            }}
          >
            <TextField
              disabled={disabled}
              error={birthdayError}
              helperText={
                birthday !== "" && !isValidDateFormat(birthday)
                  ? "format: (DD-MM-YYYY)"
                  : ""
              }
              // fullWidth
              placeholder={"dd-mm-yyyy"}
              name="firstName"
              type="text"
              // label={intl.formatMessage(commonMessages.birthDay)}
              value={birthday || ""}
              variant="standard"
              onChange={e => {
                if (e.target.value === "") {
                  setBirthdayError(false);
                }
                setbirthday(e.target.value);
                setDisabledButtonBirthday(false);
              }}
              inputProps={{
                sx: {
                  "& .MuiInputBase-input": {
                    padding: "2px 0px 0px",
                    fontFamily: "Inter",
                    fontSize: "14px",
                    fontWeight: 500
                  }
                }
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
                    fontWeight: 500
                  }
              }}
            />
            <Tooltip title="Save">
              <IconButton
                disabled={disabledButtonBirthday}
                onClick={() => {
                  addBirthdate();
                }}
                transitionState={"default"}
                data-test="button-bar-confirm"
                onTransitionToDefault={() => appAction.setDocked(true)}
                style={{
                  width: "40px",
                  height: "40px"
                }}
              >
                <Check weight="bold" />
              </IconButton>
            </Tooltip>
          </div>
        )
      ) : (
        <></>
      )}
      {/* <br />
        <br /> */}
      {type === "anniversary" ? (
        loading ? (
          <>
            <Skeleton animation="wave" height={40} />
          </>
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              width: "150px",
              gap: "10px"
            }}
          >
            <TextField
              disabled={disabled}
              error={anniversaryError}
              helperText={
                anniversary !== "" && !isValidDateFormat(anniversary)
                  ? "format: (DD-MM-YYYY)"
                  : ""
              }
              // fullWidth
              placeholder={"dd-mm-yyyy"}
              name="anniversary"
              type="text"
              variant="standard"
              value={anniversary || ""}
              onChange={e => {
                if (e.target.value === "") {
                  setAnniversaryError(false);
                }
                setanniversary(e.target.value);
                setDisabledButtonAnniversary(false);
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
                    fontWeight: 500
                  }
              }}
            />
            <Tooltip title="Save">
              <IconButton
                disabled={disabledButtonAnniversary}
                onClick={() => {
                  addAnniversary();
                }}
                transitionState={"default"}
                data-test="button-bar-confirm"
                onTransitionToDefault={() => appAction.setDocked(true)}
                style={{
                  width: "40px",
                  height: "40px"
                }}
              >
                <Check weight="bold" />
              </IconButton>
            </Tooltip>
          </div>
        )
      ) : (
        <></>
      )}
    </div>
  );
};
CustomerBirthdayAnniversary.displayName = "CustomerBirthdayAnniversary";
export default CustomerBirthdayAnniversary;
