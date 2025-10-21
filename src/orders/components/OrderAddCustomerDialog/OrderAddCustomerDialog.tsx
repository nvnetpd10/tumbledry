import Button from "@material-ui/core/Button";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import { makeStyles } from "@material-ui/core/styles";
import AddressEdit from "@saleor/components/AddressEdit";
import ConfirmButton, {
  ConfirmButtonTransitionState
} from "@saleor/components/ConfirmButton";
import Form from "@saleor/components/Form";


import { CustomerCreatePageFormData } from "@saleor/customers/components/CustomerCreatePage";
import { useCreateAccount, useUpdateCustomer } from "@saleor/customers/mutations";
import { AddressTypeInput } from "@saleor/customers/types";
import { OrderErrorFragment } from "@saleor/fragments/types/OrderErrorFragment";
import useAddressValidation from "@saleor/hooks/useAddressValidation";
import useModalDialogErrors from "@saleor/hooks/useModalDialogErrors";
import useNotifier from "@saleor/hooks/useNotifier";
import useStateFromProps from "@saleor/hooks/useStateFromProps";
import { buttonMessages } from "@saleor/intl";
import { maybe, validatePhone } from "@saleor/misc";
import { AddressInput } from "@saleor/types/globalTypes";
import createSingleAutocompleteSelectHandler from "@saleor/utils/handlers/singleAutocompleteSelectChangeHandler";
import React, { useEffect, useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";
import OrderCustomerCreateDetails from "../OrderCustomerCreateDetails";

const useStyles = makeStyles(
  {
    overflow: {
      overflowY: "visible"
    }
  },
  { name: "OrderAddCustomerDialog" }
);

const initialForm: CustomerCreatePageFormData = {
  customerFirstName: "",
  customerLastName: "",
  customerPhone: "",
  customerPhoneCountryCode:"+91",
  email: "",
  note: "",
};

interface OrderAddCustomerDialogProps {
  // confirmButtonState: ConfirmButtonTransitionState;
  open: boolean;
  // errors: OrderErrorFragment[];
  // variant: "billing" | "shipping" | string;
  // countries?: Array<{
  //   code: string;
  //   label: string;
  // }>;
  userEmail?: string;
  orderDraftUpdate: any;
  id: string;
  onClose();
  // onConfirm(data: AddressInput);
}

const OrderAddCustomerDialog: React.FC<OrderAddCustomerDialogProps> = props => {
  const {
    // address,
    // confirmButtonState,
    open,
    // errors = [],
    // variant,
    // countries = [],
    onClose,
    orderDraftUpdate,
    id,
    userEmail,
    // onConfirm
  } = props;

  const classes = useStyles({});
  const intl = useIntl();
  const notify = useNotifier();
  
  useEffect(()=> {
    if(userEmail){
      initialForm.email = userEmail;
    }
  },[userEmail])

  const [accountCreate, accountCreateOpts] = useCreateAccount({
    onCompleted: (data: any) => {}
  });

  const [customerUpdate, customerUpdateOpts] = useUpdateCustomer({
    onCompleted: async (data: any) => {
      const errors = data?.customerUpdate?.accountErrors;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "customer create failed",
            id: "customer_create_failed"
          })
        });
      } else {
        await orderDraftUpdate.mutate({
          id,
          input: { user: data?.customerUpdate?.user?.id, userEmail: data?.customerUpdate?.user?.email },
        })

        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Customer created",
            id: "customer_create_success"
          })
        });
        
      }
    }
  });
  // const handleSubmit = () => {}
  const handleSubmit = async formData => {
    // regex to check for maximum 3 characters and disallow empty string and spaces.
    const countryCodePhoneRegex = /^[^\s]{1,3}$/;

    if(!countryCodePhoneRegex?.test(formData.customerPhoneCountryCode)){
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Invalid Phone Country code( Maximum 3 characters Allowed and no Empty spaces)",
          description: "Invalid Phone Country code",
          id: "Invalid_Phone_Country_code"
        })
      });
      return;
    }
    const phone = formData?.customerPhone.toString();

    if(!validatePhone(phone)){
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Phone Number Invalid",
          description: "Phone Number Invalid",
          id: "Phone_Number_Invalid"
        })
      });
      return
    }
    if (formData.email && formData.customerPhone) {
      const result1 = await accountCreate({
        variables: {
          input: {
            email: formData.email,
            phone: `${formData.customerPhoneCountryCode}${formData.customerPhone}`
          }
        }
      });

      if(result1?.data?.accountCreate?.user?.id){
        const result = await customerUpdate({
          variables: {
            id: result1?.data?.accountCreate?.user?.id,
            input: {
              firstName: formData.customerFirstName,
              lastName: formData.customerLastName,
            }
          }
        });

      }else{
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "Customer Creation Failed",
            description: "Customer Creation Failed",
            id: "Customer_Creation_Failed"
          })
        });
      }
    } else {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Customer Email and Phone is required !!",
          description: "Email and Phone is required",
          id: "Email_and_Phone_required"
        })
      });
      
    }
  };

  const errors = [];
  return (
    <Dialog onClose={onClose} open={open} classes={{ paper: classes.overflow }}>
      <Form initial={initialForm} onSubmit={(formData) => handleSubmit(formData)}>
        {({ change, data }) => {

          return (
            <>
              <DialogTitle>
                Add Customer Details
              </DialogTitle>
              <DialogContent className={classes.overflow}>
              <OrderCustomerCreateDetails
                  data={data}
                  disabled={false}
                  errors={errors}
                  onChange={change}
                />
              </DialogContent>
              <DialogActions>
                <Button onClick={onClose}>
                  <FormattedMessage {...buttonMessages.back} />
                </Button>
                <ConfirmButton
                  transitionState={accountCreateOpts?.status || customerUpdateOpts?.status || orderDraftUpdate?.opts?.status}
                  color="primary"
                  variant="contained"
                  type="submit"
                >
                  <FormattedMessage {...buttonMessages.confirm} />
                </ConfirmButton>
              </DialogActions>
            </>
          );
        }}
      </Form>
    </Dialog>
  );
};

OrderAddCustomerDialog.displayName = "OrderAddCustomerDialog";
export default OrderAddCustomerDialog;
