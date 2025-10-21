import { makeStyles, useTheme } from "@material-ui/core/styles";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField
} from "@mui/material";
import { useStoreListQuery } from "@saleor/_CommonComponents/NavbarNewUi/queries";
import ButtonMui from "@saleor/components/ButtonMui";
import ConfirmButton, {
  ConfirmButtonTransitionState
} from "@saleor/components/ConfirmButton";
import CustomSelectNew from "@saleor/components/CustomSelect/CustomSelectNew";
import FilterSelectMui from "@saleor/components/FilterSelect/CommonFilter";
import Form from "@saleor/components/Form";
import FormSpacer from "@saleor/components/FormSpacer";
import { StaffErrorFragment } from "@saleor/fragments/types/StaffErrorFragment";
import useModalDialogErrors from "@saleor/hooks/useModalDialogErrors";
import { buttonMessages, commonMessages } from "@saleor/intl";
import { parseJson } from "@saleor/misc";
import { SearchPermissionGroups_search_edges_node } from "@saleor/searches/types/SearchPermissionGroups";
import { FetchMoreProps, SearchPageProps } from "@saleor/types";
import { getFormErrors } from "@saleor/utils/errors";
import getStaffErrorMessage from "@saleor/utils/errors/staff";
import { debounce } from "lodash";
import React, { useCallback, useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";

export interface AddMemberFormData {
  email: string;
  firstName: string;
  lastName: string;
  store: {
    clientCode: string | null;
    id: string | null;
    clientName: string | null;
  };
  permissionGroups: string[];
}

const initialForm: AddMemberFormData = {
  email: "",
  firstName: "",
  lastName: "",
  store: {
    clientCode: null,
    clientName: "",
    id: null
  },
  permissionGroups: []
};

const useStyles = makeStyles(
  theme => ({
    hr: {
      backgroundColor: "#eaeaea",
      border: "none",
      height: 1,
      marginBottom: 0
    },
    sectionTitle: {
      fontWeight: 600 as 600,
      marginBottom: theme.spacing(),
      marginTop: theme.spacing(2)
    },
    textFieldGrid: {
      display: "grid",
      gridColumnGap: theme.spacing(2),
      gridTemplateColumns: "1fr 1fr",
      marginTop: "0.4rem"
    },
    textField: {
      "& .MuiOutlinedInput-root": {
        "&:hover fieldset": {
          borderColor: "inherit"
        },
        "&.Mui-focused fieldset": {
          borderColor: theme.palette.primary.main
        }
      },
      "& .MuiInputLabel-root.Mui-focused": {
        color: theme.palette.primary.main
      }
    }
  }),
  { name: "StaffAddMemberDialog" }
);

interface StaffAddMemberDialogProps extends SearchPageProps {
  availablePermissionGroups: SearchPermissionGroups_search_edges_node[];
  confirmButtonState: ConfirmButtonTransitionState;
  disabled: boolean;
  errors: StaffErrorFragment[];
  fetchMorePermissionGroups: FetchMoreProps;
  open: boolean;
  onClose: () => void;
  onConfirm: (data: AddMemberFormData) => void;
}

const StaffAddMemberDialog: React.FC<StaffAddMemberDialogProps> = props => {
  const { confirmButtonState, errors, onClose, onConfirm, open } = props;

  const classes = useStyles(props);
  const theme = useTheme();
  const dialogErrors = useModalDialogErrors(errors, open);
  const [searchStore, setSearchStore] = useState<string>("");
  const [storeError, setStoreError] = useState<boolean>(false);
  const intl = useIntl();
  const formErrors = getFormErrors(
    ["firstName", "lastName", "email", "store"],
    dialogErrors
  );

  const { data, loading, error } = useStoreListQuery({
    displayLoader: true,
    variables: {
      first: 10,
      filter: {
        ...(searchStore && { search: searchStore })
      }
    },
    onCompleted: data => {}
  });

  const debouncedFetch = useCallback(
    debounce((searchValue: string) => {
      setSearchStore(searchValue);
    }, 300),
    []
  );

  const handleSearchChange = (inputValue: string) => {
    debouncedFetch(inputValue);
  };

  const storeList = React.useMemo(() => {
    const baseList =
      data?.clients?.edges?.map(item => item?.node?.clientName) || [];
    const mergedList = ["All", ...baseList];
    return mergedList;
  }, [data]);

  const handleSubmit = formData => {
    if (!formData.store.clientName) {
      setStoreError(true);
      return;
    }
    onConfirm(formData);
  };
  return (
    <Dialog onClose={onClose} open={open}>
      <Form initial={initialForm} onSubmit={handleSubmit}>
        {({ change, data: formData, hasChanged, set }) => {
          return (
            <>
              <DialogTitle>
                <FormattedMessage
                  defaultMessage="Invite Staff Member"
                  description="dialog header"
                />
              </DialogTitle>
              <DialogContent>
                <div className={classes.textFieldGrid}>
                  <TextField
                    error={!!formErrors.firstName}
                    helperText={
                      !!formErrors.firstName &&
                      getStaffErrorMessage(formErrors.firstName, intl)
                    }
                    label={intl.formatMessage(commonMessages.firstName)}
                    name="firstName"
                    type="text"
                    value={formData.firstName}
                    className={classes.textField}
                    onChange={change}
                  />
                  <TextField
                    error={!!formErrors.lastName}
                    helperText={
                      !!formErrors.lastName &&
                      getStaffErrorMessage(formErrors.lastName, intl)
                    }
                    label={intl.formatMessage(commonMessages.lastName)}
                    name="lastName"
                    type="text"
                    value={formData.lastName}
                    className={classes.textField}
                    onChange={change}
                  />
                </div>
                <FormSpacer />
                <TextField
                  error={!!formErrors.email}
                  fullWidth
                  helperText={
                    !!formErrors.email &&
                    getStaffErrorMessage(formErrors.email, intl)
                  }
                  label={intl.formatMessage(commonMessages.email)}
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={change}
                  className={classes.textField}
                />
                <Box
                  sx={{
                    marginTop: "1rem",
                    "& .MuiFormControl-root": {
                      width: "100%"
                    }
                  }}
                >
                  <FilterSelectMui
                    label="Select Store"
                    items={storeList}
                    value={formData?.store?.clientName}
                    onSearchChange={(value: string) =>
                      handleSearchChange(value)
                    }
                    sx={{
                      "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                        borderColor: theme.palette.primary.main
                      }
                    }}
                    onChange={e => {
                      const value: string = (e.target as HTMLInputElement)
                        .value;
                      const selectedStore =
                        data?.clients?.edges?.find(
                          item => item?.node?.clientName === value
                        ) || [];
                      storeError && setStoreError(false);
                      if (selectedStore?.node?.clientName) {
                        set({
                          store: {
                            clientCode: selectedStore?.node?.clientCode,
                            id: selectedStore?.node?.id,
                            clientName: selectedStore?.node?.clientName
                          }
                        });
                      } else {
                        set({
                          store: {
                            clientCode: null,
                            id: null,
                            clientName: "All"
                          }
                        });
                      }
                    }}
                    fullWidth
                    parentOnClose={() => {
                      setSearchStore("");
                    }}
                    loading={loading}
                    variant="outlined"
                  />
                </Box>
                {storeError && (
                  <Box
                    sx={{
                      color: "red",
                      marginTop: "0.1rem",
                      fontSize: "0.75rem"
                    }}
                  >
                    Store cannot be empty
                  </Box>
                )}
              </DialogContent>
              <hr className={classes.hr} />
              <DialogActions>
                <ButtonMui
                  sx={{ borderRadius: 0, padding: "5px 14px" }}
                  onClick={onClose}
                  buttonType={"secondary"}
                >
                  <FormattedMessage {...buttonMessages.back} />
                </ButtonMui>
                <ConfirmButton
                  color="primary"
                  disabled={!hasChanged}
                  variant="contained"
                  type="submit"
                  transitionState={confirmButtonState}
                >
                  <FormattedMessage
                    defaultMessage="Send invite"
                    description="button"
                  />
                </ConfirmButton>
              </DialogActions>
            </>
          );
        }}
      </Form>
    </Dialog>
  );
};
StaffAddMemberDialog.displayName = "StaffAddMemberDialog";
export default StaffAddMemberDialog;
