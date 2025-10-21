import { WindowTitle } from "@saleor/components/WindowTitle";
import useNavigator from "@saleor/hooks/useNavigator";
import useNotifier from "@saleor/hooks/useNotifier";
import React from "react";
import { useIntl } from "react-intl";

import { maybe } from "../../misc";
import CustomerCreatePage from "../components/CustomerCreatePage";
import {
  TypedCreateCustomerMutation,
  useCreateAccount,
  useUpdateCustomer
} from "../mutations";
import { TypedCustomerCreateDataQuery } from "../queries";
import { CreateCustomer } from "../types/CreateCustomer";
import { customerListUrl, customerUrl } from "../urls";

export const CustomerCreate: React.FC<{}> = () => {
  const navigate = useNavigator();
  const notify = useNotifier();
  const intl = useIntl();

  const isPhoneNumberValid = inputtxt => {
    const phoneno = /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/;
    if (inputtxt.match(phoneno)) {
      return true;
    } else {
      return false;
    }
  };

  const [accountCreate, accountCreateOpts] = useCreateAccount({
    onCompleted: (data: any) => {
      const errors = data?.accountCreate?.accountErrors;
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

  const [customerUpdate] = useUpdateCustomer({
    onCompleted: (data: any) => {
      const errors = data?.customerUpdate?.errors;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "Invalid primary address",
            description: "customer create failed",
            id: "customer_create_failed"
          })
        });
      }
    }
  });

  const accountHandler = async formData => {
    if (!isPhoneNumberValid(formData?.customerPhone)) {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Invalid phone number format !",
          description: "Phone is invalid",
          id: "phone_is_invalid"
        })
      });
      return;
    }
    if (formData.email && formData.customerPhone) {
      const response = await accountCreate({
        variables: {
          input: {
            email: formData.email,
            phone: `+91${formData.customerPhone}`
          }
        }
      });
      const errors = response?.data?.accountCreate?.accountErrors;
      if (!errors?.length) {
        await customerUpdate({
          variables: {
            id: response.data?.accountCreate?.user?.id,
            input: {
              defaultBillingAddress: formData.address,
              defaultShippingAddress: formData.address,
              firstName: formData.customerFirstName,
              lastName: formData.customerLastName,
              note: formData.note
            }
          }
        });
        navigate(customerUrl(response.data?.accountCreate?.user?.id))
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

  const handleCreateCustomerSuccess = (data: CreateCustomer) => {
    if (data.customerCreate.errors.length === 0) {
      notify({
        status: "success",
        text: intl.formatMessage({
          defaultMessage: "Customer created"
        })
      });
      navigate(customerUrl(data.customerCreate.user.id));
    }
  };
  return (
    <TypedCustomerCreateDataQuery displayLoader>
      {({ data, loading }) => (
        <TypedCreateCustomerMutation onCompleted={handleCreateCustomerSuccess}>
          {(createCustomer, createCustomerOpts) => (
            <>
              <WindowTitle
                title={intl.formatMessage({
                  defaultMessage: "Create customer",
                  description: "window title"
                })}
              />
              <CustomerCreatePage
                countries={maybe(() => data.shop.countries, [])}
                disabled={loading || accountCreateOpts.loading}
                errors={accountCreateOpts?.data?.accountCreate?.accountErrors || []}
                saveButtonBar={accountCreateOpts.status}
                onBack={() => navigate(customerListUrl())}
                onSubmit={formData => accountHandler(formData)}
              />
            </>
          )}
        </TypedCreateCustomerMutation>
      )}
    </TypedCustomerCreateDataQuery>
  );
};
export default CustomerCreate;
