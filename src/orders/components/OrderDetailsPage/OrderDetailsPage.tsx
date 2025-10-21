// import { useMutation } from "@apollo/react-hooks";
// import { Button } from "@material-ui/core";
import { Button, IconButton, Tooltip } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import EmailRoundedIcon from "@material-ui/icons/EmailRounded";
import SearchIcon from "@material-ui/icons/Search";
import AppHeader from "@saleor/components/AppHeader";
import CardMenu from "@saleor/components/CardMenu";
import { CardSpacer } from "@saleor/components/CardSpacer";
import { ConfirmButtonTransitionState } from "@saleor/components/ConfirmButton";
import { Container } from "@saleor/components/Container";
// import { DateTime } from "@saleor/components/Date";
import Form from "@saleor/components/Form";
import FormSpacer from "@saleor/components/FormSpacer";
import Grid from "@saleor/components/Grid";
import Metadata, { MetadataFormData } from "@saleor/components/Metadata";
import PageHeader from "@saleor/components/PageHeader";
import SaveButtonBar from "@saleor/components/SaveButtonBar";
import Skeleton from "@saleor/components/Skeleton";
import { IS_B2B, SHOW_PRINT_LABEL } from "@saleor/config";
import { SubmitPromise } from "@saleor/hooks/useForm";
import useNavigator from "@saleor/hooks/useNavigator";
// import useNotifier from "@saleor/hooks/useNotifier";
import { sectionNames } from "@saleor/intl";
import { UserPermissionProps } from "@saleor/types";
import { mapMetadataItemToInput } from "@saleor/utils/maps";
import { usePrivateMetadataUpdate } from "@saleor/utils/metadata/updateMetadata";
import useMetadataChangeTrigger from "@saleor/utils/metadata/useMetadataChangeTrigger";
import { stringifyQs } from "@saleor/utils/urls";
import axios from "axios";
// import { ApolloQueryResult } from "apollo-client";
// import gql from "graphql-tag";
import React, { useEffect, useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";
import { Link } from "react-router-dom";

import SearchInput from "../../../components/SearchBar/SearchInput";
import OrderTags from "../../../components/Tags";
import useNotifier from "../../../hooks/useNotifier";
// import useNotifier from "../../../hooks/useNotifier";
import { getMetaDataValue, maybe, renderCollection } from "../../../misc";
import { usePluginDetailQuery } from "../../../plugins/queries";
import { OrderStatus } from "../../../types/globalTypes";
import { OrderDetails_order } from "../../types/OrderDetails";
import { orderUrl } from "../../urls";
import { useCloneOrder, useSendOrderEmail } from "../../mutations";
import {
  OrderDetails,
  OrderDetailsVariables
} from "../../types/OrderDetails";
import OrderCashback from "../OrderCashback";
import OrderCustomer from "../OrderCustomer";
import OrderCustomerNote from "../OrderCustomerNote";
import OrderFulfillment from "../OrderFulfillment";
import OrderHistory, { FormData as HistoryFormData } from "../OrderHistory";
import OrderInvoiceList from "../OrderInvoiceList";
import OrderPayment from "../OrderPayment/OrderPayment";
import OrderPaymentDetail from "../OrderPaymentDetail";
import OrderUnfulfilledItems from "../OrderUnfulfilledItems/OrderUnfulfilledItems";
// import { useShopMeta } from "../../../shopMeta/queries";
import useShop from "../../../hooks/useShop";
import ShipRocketError from "../../../components/ShipRocketError";
import FileCopyIcon from "@material-ui/icons/FileCopy";
import { useMetadataUpdate } from "@saleor/utils/metadata/updateMetadata";

const useStyles = makeStyles(
  theme => ({
    header: {
      display: "flex",
      marginBottom: 0
    },
    icon: {
      "& path": {
        color: theme.palette.primary.main
      },
      "&:not(:hover)": {
        backgroundColor: theme.palette.background.paper
      },
      border: `1px solid ${theme.palette.divider}`,
      height: 40,
      padding: 6,
      width: 40
    },
    SearchBar: {
      position: "relative"
    },
    searchIcon: {
      position: "absolute",
      top: "50%",
      right: "0.5rem",
      transform: "translateY(-50%)"
    },
    searchInput: {
      padding: "7px",
      marginTop: "2px",
      outline: "none",
      borderRadius: "5px",
      fontSize: "17px",
      border: "1px solid #3d3d3d5c"
    },
    rootContainer: {
      display: "flex",
      justifyContent: "flex-end",
      gap: "12px",
      flexWrap: "wrap"
    }
  }),
  {
    name: "OrderDetailsPage"
  }
);

export interface OrderDetailsPageProps extends UserPermissionProps {
  order: OrderDetails_order;
  shippingMethods?: Array<{
    id: string;
    name: string;
  }>;
  countries?: Array<{
    code: string;
    label: string;
  }>;
  disabled: boolean;
  saveButtonBarState: ConfirmButtonTransitionState;
  onBack();
  refetch: any;
  onBillingAddressEdit();
  onFulfillmentCancel(id: string);
  onFulfillmentTrackingNumberUpdate(id: string);
  onOrderFulfill();
  onProductClick?(id: string);
  onPaymentCapture();
  onPaymentPaid();
  onPaymentRefund();
  onPaymentVoid();
  onShippingAddressEdit();
  onOrderCancel();
  onNoteAdd(data: HistoryFormData);
  onProfileView();
  onInvoiceClick(invoiceId: string);
  onInvoiceGenerate();
  onInvoiceSend(invoiceId: string);
  onSubmit(data: MetadataFormData): SubmitPromise;
}

const OrderDetailsPage: React.FC<OrderDetailsPageProps> = props => {
  const {
    disabled,
    order,
    saveButtonBarState,
    userPermissions,
    refetch,
    onBack,
    onBillingAddressEdit,
    onFulfillmentCancel,
    onFulfillmentTrackingNumberUpdate,
    onNoteAdd,
    onOrderCancel,
    onOrderFulfill,
    onPaymentCapture,
    onPaymentPaid,
    onPaymentRefund,
    onPaymentVoid,
    onShippingAddressEdit,
    onProfileView,
    onInvoiceClick,
    onInvoiceGenerate,
    onInvoiceSend,
    onSubmit
  } = props;
  const classes = useStyles(props);
  const navigate = useNavigator();
  const intl = useIntl();
  const notify = useNotifier();
  const [handleId, setHandleId] = useState("");
  const shop: any = useShop();
  
  const {
    isMetadataModified,
    isPrivateMetadataModified,
    makeChangeHandler: makeMetadataChangeHandler
  } = useMetadataChangeTrigger();
  const [updatePrivateMetadata] = usePrivateMetadataUpdate({
    onCompleted: (data: any) => {
      const errors = data?.updatePrivateMetadata?.errors;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "update metaDta error",
            id: "update_metaDta_failed"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Order marked as processed",
            description: "order marked success",
            id: "order_marked_success"
          })
        });
      }
    }
  });

  const [updateMetadata] = useMetadataUpdate({
    onCompleted: data => {
      const errors = data?.deleteMetadata?.errors;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "snackbar text",
            id: "error"
          })
        });
      }
    }
  });

  const canCancel = maybe(() => order.status) !== OrderStatus.CANCELED;
  const canEditAddresses = maybe(() => order.status) !== OrderStatus.CANCELED;
  const canFulfill = maybe(() => order.status) !== OrderStatus.CANCELED;
  const unfulfilled = maybe(() => order.lines, []).filter(
    line => line.quantityFulfilled < line.quantity
  );

  const handleSubmit = (data: MetadataFormData) => {
    const metadata = isMetadataModified ? data.metadata : undefined;
    const privateMetadata = isPrivateMetadataModified
      ? data.privateMetadata
      : undefined;

    return onSubmit({
      metadata,
      privateMetadata
    });
  };

  const initial: MetadataFormData = {
    metadata: order?.metadata?.map(mapMetadataItemToInput),
    privateMetadata: order?.privateMetadata.map(mapMetadataItemToInput)
  };

  // const { data: shopMeta } = useShopMeta({
  //   displayLoader: true
  // });

  const { data: pluginData } = usePluginDetailQuery({
    displayLoader: true,
    variables: { id: "plugin.shipr" }
  });

  const { data: unicomPlugin } = usePluginDetailQuery({
    displayLoader: true,
    variables: { id: "plugin.unicommerce" }
  });
  const metaData: any = [];
  const regenerateInvoice =
    metaData &&
    JSON.parse(getMetaDataValue(metaData, "enable_invoice_regeneration"));

  const { data: eshopBoxPlugin } = usePluginDetailQuery({
    displayLoader: true,
    variables: { id: "plugin.eshopbox" }
  });

  const [sendOrderEmail] = useSendOrderEmail({
    onCompleted: (data: any) => {
      const errors = data?.sendOrderEmail?.orderErrors;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "resend email error",
            id: "resend_email_failed"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Email sent successfully",
            description: "email resend success",
            id: "email_resend_success"
          })
        });
      }
    }
  });
  const [cloneOrder] = useCloneOrder({
    onCompleted: (data: any) => {
      const errors = data?.draftOrderCreateFromOrderId?.orderErrors;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "order clone error",
            id: "order_clone_failed"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Order cloned successfully",
            description: "order clone success",
            id: "order_clone_success"
          })
        });
      }
    }
  });

  const onMarkAsProcessed = () => {
    updatePrivateMetadata({
      variables: {
        id: order?.id,
        input: [{ key: "status", value: "PROCESSED" }],
        keysToDelete: []
      }
    });
  };

  const currency = order?.tags?.find(x => x.name === "multicurrency_USA")?.name
    ? "USD"
    : "INR";

  // const syncWithWareIq = () => {
  //   pushToWareIq().then(res => {
  //     if (res.data?.pushToWareIq?.orderErrors?.length === 0) {
  //       notify({
  //         status: "error",
  //         text: "Something went wrong"
  //       });
  //     } else {
  //       notify({
  //         status: "success",
  //         text: "Order synced with WareIQ"
  //       });
  //     }
  //   });
  // };

  // const history = useHistory();

  const printLabel = () => {
    // navigate(orderUrl(id));
  };

  const resendEmailHandler = () => {
    sendOrderEmail({
      variables: {
        orderId: order.id
      }
    });
  };

  const cloneOrderHandler = async () => {
    const res = await cloneOrder({
      variables: {
        orderId: order.id
      }
    });

    const draftOrder = res?.data?.draftOrderCreateFromOrderId?.order

    if (draftOrder?.id) {
      if (draftOrder?.metadata?.length && getMetaDataValue(draftOrder?.metadata, "shopify_order_id")) {
        await updateMetadata({
          variables: {
            id: draftOrder?.id,
            input: [],
            keysToDelete: ["shopify_order_id"]
          }
        });
      }
      navigate(orderUrl(draftOrder?.id));
    }
  };

  const awbNumber =
    maybe(
      () =>
        order.privateMetadata.filter(
          meta => meta.key === "bluedart_AWBNo" || meta.key === "awb"
        ),
      []
    ).length > 0
      ? order.privateMetadata.filter(
        meta => meta.key === "bluedart_AWBNo" || meta.key === "awb"
      )[0].value
      : null;

  const orderRate = maybe(
    () => order.metadata.filter(meta => meta?.key === "orderRate")[0].value,
    ""
  );
  const getFormattedDate = (date: string) => {
    const formattedDate = new Date(date);
    const ye = new Intl.DateTimeFormat("en", { year: "numeric" }).format(
      formattedDate
    );
    const mo = new Intl.DateTimeFormat("en", { month: "short" }).format(
      formattedDate
    );
    const da = new Intl.DateTimeFormat("en", { day: "2-digit" }).format(
      formattedDate
    );
    const hh = new Intl.DateTimeFormat("en", { hour: "numeric" })
      .format(formattedDate)
      .split(" ");
    const mm = new Intl.DateTimeFormat("en", { minute: "2-digit" }).format(
      formattedDate
    );
    return `${da}-${mo}-${ye} ${hh[0]}:${mm} ${hh[1]} `;
  };

  const client = shop?.domain?.url?.split("/")[2];

  let pushOrder;
  if (pluginData && pluginData?.plugin?.active) {
    pushOrder = pluginData?.plugin?.configuration?.find(
      x => x.label === "Enable Order Push"
    ).value;
  }

  const handleSyncOrder = async () => {
    const orderId = atob(order?.id).split(":")[1];
    try {
      const res = await axios.get(
        `https://${client}/plugins/plugin.shipr/sync_order_on_shiprocket?order_id=${orderId}`
      );
      const data = res;
      notify({
        status: "success",
        text: data.data.message
      });
    } catch (error) {
      notify({
        status: "error",
        text: "Failed in getting url!"
      });
    }
  };
  const handleCancelOrder = async () => {
    const orderId = atob(order?.id).split(":")[1];
    try {
      const res = await axios.get(
        `https://${client}/plugins/plugin.shipr/order/manual?order_id=${orderId}`
      );
      const data = res;
      notify({
        status: "success",
        text: data.data.message
      });
    } catch (error) {
      notify({
        status: "error",
        text: "Failed in getting url!"
      });
    }
  };

  let field;
  if (
    order?.metadata &&
    order?.metadata?.find(x => x?.key === "unicommerce_code")
  ) {
    field = "unicommerce_code";
  } else if (
    order?.metadata &&
    order?.metadata?.find(x => x?.key === "shopify_order_id")
  ) {
    field = "shopify_order_id";
  }

  const handleUnicommerceOrder = async () => {
    try {
      const res = await axios.get(
        `https://${client}/plugins/plugin.unicommerce/order/sync_order?order_id=${order?.number}&field=${field}`
      );
      const data = res;
      notify({
        status: "success",
        text: data?.data?.message
      });
    } catch (error) {
      notify({
        status: "error",
        text: "Failed in getting url!"
      });
    }
  };

  let pushUnicomOrder;
  if (unicomPlugin && unicomPlugin?.plugin?.active) {
    pushUnicomOrder = unicomPlugin?.plugin?.configuration?.find(
      x => x.name === "enable_order_push"
    ).value;
  }

  let pushEshopBoxOrder;
  if (eshopBoxPlugin && eshopBoxPlugin?.plugin?.active) {
    pushEshopBoxOrder = eshopBoxPlugin?.plugin?.configuration?.find(
      x => x?.name === "enable_order_push"
    )?.value;
  }

  const pushOrderOnUnicommerce = async () => {
    try {
      const res = await axios.get(
        `https://${client}/plugins/plugin.unicommerce/order/push_order_on_unicommerce?order_id=${order?.number}`
      );
      notify({
        status: "success",
        text: res?.data?.message
      });
    } catch (error) {
      notify({
        status: "error",
        text: "Failed in getting url!"
      });
    }
  };

  const pushOrderOnEshopBox = async () => {
    try {
      const res = await axios.get(
        `https://${client}/plugins/plugin.eshopbox/sync_order_on_eshopbox?order_id=${order?.number}`
      );
      notify({
        status: "success",
        text: res?.data?.message
      });
    } catch (error) {
      notify({
        status: "error",
        text: "Failed in getting url!"
      });
    }
  };

  const handleOrderId = e => {
    e.preventDefault();
    e.stopPropagation();
    if (handleId) {
      const x = "Order:" + handleId;
      const getId = btoa(x);
      navigate(orderUrl(getId), false, true);
    }
  };

  const shiprocket_error =
    order?.privateMetadata &&
    order?.privateMetadata?.find(x => x?.key === "shiprocket_error")?.value;

  return (
    <Form initial={initial} onSubmit={handleSubmit}>
      {({ change, data, hasChanged, submit }) => {
        const changeMetadata = makeMetadataChangeHandler(change);

        return (
          <Container>
            <AppHeader onBack={onBack}>
              {intl.formatMessage(sectionNames.orders)}
            </AppHeader>
            <PageHeader
              className={classes.header}
              inline
              title={maybe(() => order.number) ? "#" + order.number : undefined}
            ></PageHeader>
            <div>
              {order && order.created ? (
                <Typography variant="caption">
                  {/* <DateTime date={order.created} /> */}
                  {getFormattedDate(order.created)}
                </Typography>
              ) : (
                <Skeleton style={{ width: "10em" }} />
              )}
            </div>
            <div className={classes.rootContainer}>
              <form className={classes.SearchBar} onSubmit={handleOrderId}>
                <input
                  className={classes.searchInput}
                  placeholder="Search by Order id..."
                  onChange={({ target: { value } }) => {
                    setHandleId(value);
                  }}
                />
                <SearchIcon className={classes.searchIcon} />
              </form>
              {SHOW_PRINT_LABEL && awbNumber && (
                <Link
                  to={{
                    pathname: "/printLable",
                    search: `?id=${maybe(() => order.id)}`
                  }}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    textDecoration: "none"
                  }}
                >
                  <Button
                    color="primary"
                    variant="contained"
                    onClick={printLabel}
                    style={{ marginRight: "8px" }}
                  >
                    <FormattedMessage
                      id="print-label"
                      defaultMessage="Print Label"
                      description="button"
                    />
                  </Button>
                </Link>
              )}
              {pushOrder === "true" && (
                <Button
                  color="secondary"
                  variant="outlined"
                  onClick={handleSyncOrder}
                >
                  <FormattedMessage
                    id="sync_order"
                    defaultMessage="Push to Shiprocket"
                    description="button"
                  />
                </Button>
              )}
              {pluginData?.plugin?.active && (
                <Button
                  color="secondary"
                  variant="outlined"
                  onClick={handleCancelOrder}
                >
                  <FormattedMessage
                    id="order_cancel"
                    defaultMessage="Sync Shiprocket Status"
                    description="button"
                  />
                </Button>
              )}
              {pushUnicomOrder === "true" && (
                <Button
                  color="secondary"
                  variant="outlined"
                  onClick={pushOrderOnUnicommerce}
                >
                  <FormattedMessage
                    id="push_order_to_unicommerce"
                    defaultMessage="Push to Unicommerce"
                    description="push order to unicommerce"
                  />
                </Button>
              )}
              {pushEshopBoxOrder === "true" && (
                <Button
                  color="secondary"
                  variant="outlined"
                  onClick={pushOrderOnEshopBox}
                >
                  <FormattedMessage
                    id="push_order_to_eshopbox"
                    defaultMessage="Push to EshopBox"
                    description="push order to eshopbox"
                  />
                </Button>
              )}
              {unicomPlugin?.plugin?.active && (
                <Button
                  color="secondary"
                  variant="outlined"
                  onClick={handleUnicommerceOrder}
                >
                  <FormattedMessage
                    id="sync_unicommerce_status"
                    defaultMessage="Sync Unicommerce Status"
                    description="button"
                  />
                </Button>
              )}
              <IconButton
                className={classes.icon}
                data-test="clone-order"
                onClick={cloneOrderHandler}
                aria-label="Clone Order"
              >
                <Tooltip title="Clone Order">
                  <FileCopyIcon />
                </Tooltip>
              </IconButton>
              <IconButton
                color="default"
                onClick={resendEmailHandler}
                className={classes.icon}
                data-test="resend-email"
              >
                <Tooltip title="Resend Email">
                  <EmailRoundedIcon />
                </Tooltip>
              </IconButton>
              {canCancel && (
                <CardMenu
                  menuItems={[
                    ...(IS_B2B
                      ? [
                        {
                          label: intl.formatMessage({
                            defaultMessage: "Create Dispatch",
                            description: "button",
                            id: "create-dispatch"
                          }),
                          onSelect: () =>
                            navigate(
                              // addDispatchPageUrl([
                              //   "?" + stringifyQs({ orderId: order?.id })
                              // ])
                            )
                        }
                      ]
                      : []),
                    {
                      label: intl.formatMessage({
                        defaultMessage: "Cancel order",
                        description: "button",
                        id: "cancel-order"
                      }),
                      onSelect: onOrderCancel
                    },
                    {
                      label: intl.formatMessage({
                        defaultMessage: "Mark As Processed",
                        description: "button",
                        id: "mark-as-processed"
                      }),
                      onSelect: onMarkAsProcessed
                    }
                  ]}
                />
              )}
            </div>
            <FormSpacer />
            <Grid>
              <div>
                {shiprocket_error && (
                  <>
                    <ShipRocketError
                      error={shiprocket_error}
                      type="shiprocket_error"
                    />
                    <CardSpacer />
                  </>
                )}
                {unfulfilled.length > 0 && (
                  <OrderUnfulfilledItems
                    canFulfill={canFulfill}
                    lines={unfulfilled}
                    onFulfill={onOrderFulfill}
                    orderRate={orderRate}
                    currency={currency}
                  />
                )}
                {renderCollection(
                  maybe(() => order.fulfillments),
                  (fulfillment, fulfillmentIndex) => (
                    <React.Fragment
                      key={maybe(() => fulfillment.id, "loading")}
                    >
                      {!(
                        unfulfilled.length === 0 && fulfillmentIndex === 0
                      ) && <CardSpacer />}
                      <OrderFulfillment
                        fulfillment={fulfillment}
                        orderNumber={maybe(() => order.number)}
                        onOrderFulfillmentCancel={() =>
                          onFulfillmentCancel(fulfillment.id)
                        }
                        onTrackingCodeAdd={() =>
                          onFulfillmentTrackingNumberUpdate(fulfillment.id)
                        }
                        currency={currency}
                      />
                    </React.Fragment>
                  )
                )}
                <CardSpacer />

                {!IS_B2B && (
                  <>
                    <OrderPayment
                      order={order}
                      onCapture={onPaymentCapture}
                      onMarkAsPaid={onPaymentPaid}
                      onRefund={onPaymentRefund}
                      onVoid={onPaymentVoid}
                      currency={currency}
                    />
                    <CardSpacer />
                    <OrderCashback order={order} currency={currency} />
                    <CardSpacer />
                    {order?.payments && (
                      <OrderPaymentDetail order={order} currency={currency} />
                    )}
                  </>
                )}

                <CardSpacer />
                <Metadata data={data} onChange={changeMetadata} />

                <OrderHistory
                  history={maybe(() => order.events)}
                  onNoteAdd={onNoteAdd}
                />
              </div>
              <div>
                <OrderCustomer
                  canEditAddresses={canEditAddresses}
                  canEditCustomer={false}
                  order={order}
                  userPermissions={userPermissions}
                  onBillingAddressEdit={onBillingAddressEdit}
                  onShippingAddressEdit={onShippingAddressEdit}
                  onProfileView={onProfileView}
                />
                <CardSpacer />
                <OrderInvoiceList
                  invoices={order?.invoices}
                  onInvoiceClick={onInvoiceClick}
                  onInvoiceGenerate={onInvoiceGenerate}
                  onInvoiceSend={onInvoiceSend}
                  regenerateInvoice={regenerateInvoice}
                />
                <CardSpacer />
                <OrderTags
                  tagList={maybe(() => order.tags.map(item => item.name))}
                  id={order?.id}
                  onRefetch={refetch}
                />
                <CardSpacer />
                <OrderCustomerNote note={maybe(() => order.customerNote)} />
              </div>
            </Grid>
            <SaveButtonBar
              onCancel={onBack}
              onSave={submit}
              state={saveButtonBarState}
              disabled={disabled || !hasChanged}
            />
          </Container>
        );
      }}
    </Form>
  );
};
OrderDetailsPage.displayName = "OrderDetailsPage";
export default OrderDetailsPage;
