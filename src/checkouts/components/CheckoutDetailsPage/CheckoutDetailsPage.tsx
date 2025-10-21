import { Button, makeStyles, Typography } from "@material-ui/core";
import { getCheckoutCreateErrorMessage } from "@saleor/checkouts/errors";
import { useCheckoutAddNoteMutation, useCheckoutCreateOrderMutation } from "@saleor/checkouts/mutations";
import { CheckoutCreateOrderMutation_checkoutComplete_checkoutErrors } from "@saleor/checkouts/types/CheckoutCreateOrderMutation";
import { CheckoutDetailsQuery_checkout } from "@saleor/checkouts/types/CheckoutDetailsQuery";
import {
  checkoutListUrl,
  CheckoutUrlDialog,
  CheckoutUrlQueryParams
} from "@saleor/checkouts/urls";
import AppHeader from "@saleor/components/AppHeader";
import CardSpacer from "@saleor/components/CardSpacer";
import Container from "@saleor/components/Container";
import { DateTime } from "@saleor/components/Date";
import Grid from "@saleor/components/Grid";
import Metadata, { MetadataFormData } from "@saleor/components/Metadata";
import PageHeader from "@saleor/components/PageHeader";
import Skeleton from "@saleor/components/Skeleton";
import useNavigator from "@saleor/hooks/useNavigator";
import useNotifier from "@saleor/hooks/useNotifier";
import { sectionNames } from "@saleor/intl";
import { maybe } from "@saleor/misc";
// import OrderUnfulfilledItems from "@saleor/orders/components/OrderUnfulfilledItems";
import { UserPermissionProps } from "@saleor/types";
import createDialogActionHandlers from "@saleor/utils/handlers/dialogActionHandlers";
import { mapMetadataItemToInput } from "@saleor/utils/maps";
import { stringifyQs } from "@saleor/utils/urls";
import React, { useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";
import { useLocation } from "react-router";

import CheckoutCreateDialog from "../CheckoutCreateDialog";
import CheckoutCustomer from "../CheckoutCustomer";
import CheckoutDiscounts from "../CheckoutDiscounts";
import CheckoutHistory from "../CheckoutHistory";
import CheckoutUnfulfilledItems from "../CheckoutUnfulfilledItems";
import CheckoutUrl from "../CheckoutUrl";

export interface CheckoutDetailsPageProps extends UserPermissionProps {
  checkout: CheckoutDetailsQuery_checkout;
  //   shippingMethods?: Array<{
  //     id: string;
  //     name: string;
  //   }>;
  //   countries?: Array<{
  //     code: string;
  //     label: string;
  //   }>;
  // handleCheckoutNote: (data: any) => void;
  params: CheckoutUrlQueryParams;
  disabled: boolean;
  // saveButtonBarState: ConfirmButtonTransitionState;
  onBack();
  // onBillingAddressEdit();
  // onFulfillmentCancel(id: string);
  // onFulfillmentTrackingNumberUpdate(id: string);
  // onOrderFulfill();
  // onProductClick?(id: string);
  // onPaymentCapture();
  // onPaymentPaid();
  // onPaymentRefund();
  // onPaymentVoid();
  // onShippingAddressEdit();
  // onOrderCancel();
  // onNoteAdd(data: HistoryFormData);
  onProfileView();
  // onInvoiceClick(invoiceId: string);
  // onInvoiceGenerate();
  // onInvoiceSend(invoiceId: string);
  // onSubmit(data: MetadataFormData): SubmitPromise;
}

const useStyles = makeStyles(
  theme => ({
    date: {
      marginBottom: theme.spacing(3)
    },
    header: {
      display: "flex",
      marginBottom: 0
    }
  }),
  {
    name: "CheckoutDetailsPage"
  }
);

const CheckoutDetailsPage: React.FC<CheckoutDetailsPageProps> = props => {
  // console.log(props);
  const intl = useIntl();
  const classes = useStyles(props);
  const navigate = useNavigator();
  const notify = useNotifier();
  const location = useLocation();

  const checkoutCreateUrl = (params?: CheckoutUrlQueryParams) =>
    location.pathname + "?" + stringifyQs(params);

  const [errors, setErrors] = useState<
    CheckoutCreateOrderMutation_checkoutComplete_checkoutErrors[]
  >([]);

  const { checkout, userPermissions, onBack, onProfileView, params } = props;

  const unfulfilled = maybe(() => checkout.lines, []);
  //   const unfulfilled = checkout?.lines;
  // console.log(userPermissions, [PermissionEnum.MANAGE_USERS]);

  const initialMetadata: MetadataFormData = {
    metadata: checkout?.metadata.map(mapMetadataItemToInput),
    privateMetadata: checkout?.privateMetadata.map(mapMetadataItemToInput)
  };
const [checkoutAddNote] = useCheckoutAddNoteMutation({onCompleted: (data: any) => {
  const errs = data.checkoutAddNote?.errors;
  if(errs.length === 0){
    notify({
      status: "success",
      text: intl.formatMessage({
        defaultMessage: "Note successfully added!"
      })
    })
  }
}})
const handleCheckoutNote = (data) => {
  checkoutAddNote({
    variables: {
      input: data,
      id: checkout.id
    }
  })
}
  const [
    checkoutCreateOrder,
    checkoutCreateOrderOpts
  ] = useCheckoutCreateOrderMutation({
    onCompleted: data => {
      if (data.checkoutComplete.checkoutErrors.length === 0) {
        // navigate(orderUrl(orderId), true);
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Order Successfully Created",
            description: "order created success message",
            id: "create order succes"
          })
        });
        closeModal();
        navigate(checkoutListUrl(), true);
      } else {
        setErrors(data.checkoutComplete.checkoutErrors);
        notify({
          status: "error",
          text: getCheckoutCreateErrorMessage(
            data.checkoutComplete.checkoutErrors[0],
            intl
          )
        });
      }
    }
  });

  // console.log("checkoutCreateOrderOpts", checkoutCreateOrderOpts);
  const [openModal, closeModal] = createDialogActionHandlers<
    CheckoutUrlDialog,
    CheckoutUrlQueryParams
  >(navigate, checkoutCreateUrl, params);

  const handleCloseModal = () => {
    setErrors([]);
    closeModal();
  };

  const handleCreateOrder = (token: any) => {
    const paymentDataString = token && JSON.stringify(token);

    checkoutCreateOrder({
      variables: { checkoutId: checkout.id, paymentData: paymentDataString }
    });
  };
// const handleCheckoutNote = (variables) => {
//   console.log("this is varailba", variables);
// }
  let hideOrderBtn = JSON.parse(localStorage.getItem("isCustomerCare"));
  hideOrderBtn =
    hideOrderBtn.length > 0 &&
    hideOrderBtn[0].name.toLowerCase() === "Customer Care".toLowerCase();

  return (
    <>
      <Container>
        <AppHeader onBack={onBack}>
          {intl.formatMessage(sectionNames.checkouts)}
        </AppHeader>
        <PageHeader
          className={classes.header}
          inline
          title={maybe(() => checkout.token) ? checkout.token : undefined}
        >
          {maybe(() => hideOrderBtn === true) ? (
            <Skeleton />
          ) : (
            <Button
              color="primary"
              variant="contained"
              onClick={() => openModal("create-order")}
              style={{ marginRight: "8px" }}
            >
              <FormattedMessage
                defaultMessage="Create Order"
                description="button"
                id="order create"
              />
            </Button>
          )}
          {/* <FormSpacer />
          {canCancel && (
            <CardMenu
              menuItems={[
                {
                  label: intl.formatMessage({
                    defaultMessage: "Cancel order",
                    description: "button"
                  }),
                  onSelect: onOrderCancel
                }
              ]}
            />
          )} */}
        </PageHeader>

        <CheckoutCreateDialog
          confirmButtonState={checkoutCreateOrderOpts.status}
          disabled={false}
          errors={errors}
          open={params.action === "create-order"}
          onClose={handleCloseModal}
          onSubmit={handleCreateOrder}
        />

        <div className={classes.date}>
          {checkout && checkout.lastChange ? (
            <Typography variant="caption">
              <DateTime date={checkout.lastChange} />
            </Typography>
          ) : (
            <Skeleton style={{ width: "10em" }} />
          )}
        </div>
        <Grid>
          <div>
            {unfulfilled.length > 0 && (
              <CheckoutUnfulfilledItems
                canFulfill={false}
                lines={unfulfilled}
                onFulfill={() => {}}
                grandTotal={maybe(() => checkout.totalPrice.gross, {
                  __typename: "Money",
                  amount: 0,
                  currency: "INR"
                })}
              />
            )}
           {checkout?.checkoutUrl &&
           <>
           <CardSpacer />
            <CheckoutUrl checkoutUrl={checkout.checkoutUrl}/>
            <CardSpacer />
           </>
            }
            <CheckoutDiscounts
              token={maybe(() => checkout.token)}
              voucherCode={checkout?.voucherCode}
            />
            <CardSpacer />
            <Metadata data={initialMetadata} onChange={() => {}} />
          </div>
          <div>
            <CheckoutCustomer
              canEditAddresses={false}
              canEditCustomer={false}
              checkout={checkout}
              userPermissions={userPermissions}
              onProfileView={onProfileView}
            />
            <CardSpacer />
          </div>
          <CheckoutHistory
            history={maybe(() => checkout.events)}
            onNoteAdd={handleCheckoutNote}
          />
        </Grid>
      </Container>
    </>
  );
};

CheckoutDetailsPage.displayName = "CheckoutDetailsPage";
export default CheckoutDetailsPage;
