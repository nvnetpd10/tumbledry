import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import AppHeader from "@saleor/components/AppHeader";
import CardMenu from "@saleor/components/CardMenu";
import { CardSpacer } from "@saleor/components/CardSpacer";
import { ConfirmButtonTransitionState } from "@saleor/components/ConfirmButton";
import { Container } from "@saleor/components/Container";
import { DateTime } from "@saleor/components/Date";
import Grid from "@saleor/components/Grid";
import PageHeader from "@saleor/components/PageHeader";
import SaveButtonBar from "@saleor/components/SaveButtonBar";
import Skeleton from "@saleor/components/Skeleton";
import { IS_B2B } from "@saleor/config";
import useUser from "@saleor/hooks/useUser";
import { sectionNames } from "@saleor/intl";
import { SearchCustomers_search_edges_node } from "@saleor/searches/types/SearchCustomers";
import { FetchMoreProps, UserPermissionProps } from "@saleor/types";
import { usePrivateMetadataUpdate } from "@saleor/utils/metadata/updateMetadata";
import isString from "lodash-es/isString";
import React, { useState } from "react";
import { useIntl } from "react-intl";

import DraftTags from "../../../components/Tags";
import { useAddTags } from "../../../components/Tags/mutation";
import useNotifier from "../../../hooks/useNotifier";
import { getUserName, maybe } from "../../../misc";
import { DraftOrderInput, MetadataInput } from "../../../types/globalTypes";
import { OrderDetails_order } from "../../types/OrderDetails";
import OrderCustomer from "../OrderCustomer";
import OrderDraftDetails from "../OrderDraftDetails/OrderDraftDetails";
import { FormData as OrderDraftDetailsProductsFormData } from "../OrderDraftDetailsProducts";
import OrderHistory, { FormData as HistoryFormData } from "../OrderHistory";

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
  { name: "OrderDraftPage" }
);

export interface OrderDraftPageProps
  extends FetchMoreProps,
    UserPermissionProps {
  disabled: boolean;
  order: OrderDetails_order;
  users: SearchCustomers_search_edges_node[];
  usersLoading: boolean;
  countries: Array<{
    code: string;
    label: string;
  }>;
  saveButtonBarState: ConfirmButtonTransitionState;
  recall: any;
  fetchUsers: (query: string) => void;
  onBack: () => void;
  onBillingAddressEdit: () => void;
  onCustomerEdit: (data: DraftOrderInput) => void;
  onDraftFinalize: (metadata: MetadataInput[]) => void;
  onDraftRemove: () => void;
  onNoteAdd: (data: HistoryFormData) => void;
  onOrderLineAdd: () => void;
  onOrderLineChange: (
    id: string,
    data: OrderDraftDetailsProductsFormData
  ) => void;
  onOrderLineRemove: (id: string) => void;
  onProductClick: (id: string) => void;
  onShippingAddressEdit: () => void;
  onShippingMethodEdit: () => void;
  onAddDiscount: () => void;
  onProfileView: () => void;
  checkPrepaid: boolean;
  setCheckPrepaid: any;
  prepaidDiscount: any;
  checkCod: boolean;
  setCheckCod: any;
  CODCharge: any;
}

const OrderDraftPage: React.FC<OrderDraftPageProps> = props => {
  const {
    disabled,
    fetchUsers,
    hasMore,
    saveButtonBarState,
    onBack,
    onBillingAddressEdit,
    onCustomerEdit,
    onDraftFinalize,
    onDraftRemove,
    recall,
    onFetchMore,
    onNoteAdd,
    onOrderLineAdd,
    onOrderLineChange,
    onOrderLineRemove,
    onShippingAddressEdit,
    onShippingMethodEdit,
    onProfileView,
    onAddDiscount,
    order,
    users,
    usersLoading,
    userPermissions,
    checkPrepaid,
    setCheckPrepaid,
    prepaidDiscount,
    checkCod,
    setCheckCod,
    CODCharge
  } = props;
  const classes = useStyles(props);
  const { user } = useUser();
  const userName = getUserName(user, true);

  const [metadata, setMetadata] = useState<MetadataInput[]>([
    { key: "orderRate", value: "0" }
  ]);
  const isBuyerId = metadata?.find(meta => meta?.key === "buyer_company_id")
    ?.value;
  const isSupplierId = metadata?.find(
    meta => meta?.key === "supplier_company_id"
  )?.value;
  const isB2bDisabled: boolean =
    disabled || !isString(isBuyerId) || !isString(isSupplierId);
  const notify = useNotifier();
  const [paymentId, setPaymentId] = useState("");

  const [addTags] = useAddTags({
    onCompleted: (data: any) => {
      const message = data.addTags.message;
      if (data.addTags.tagErrors.length) {
        notify({
          status: "error",
          text: message
        });
      } else {
        recall();
      }
    }
  });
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
      }
    }
  });

  const submitHandler = async () => {
    const res = await updatePrivateMetadata({
      variables: {
        id: order?.id,
        input: checkPrepaid
          ? [
              { key: "payment_type", value: "prepaid" },
              { key: "payment_id", value: paymentId }
            ]
          : [{ key: "payment_type", value: "cod" }],
        keysToDelete: []
      }
    });
    if (res?.data?.updatePrivateMetadata?.errors?.length === 0) {
      addTags({
        variables: {
          id: order?.id,
          tags: [userName]
        }
      });
      onDraftFinalize(metadata);
    }
  };

  const intl = useIntl();
  const enable = !(
    maybe(() => order.canFinalize) &&
    order.billingAddress?.postalCode &&
    order.shippingAddress?.postalCode &&
    order.user?.email
  );
  return (
    <Container>
      <AppHeader onBack={onBack}>
        {intl.formatMessage(sectionNames.draftOrders)}
      </AppHeader>
      <PageHeader
        className={classes.header}
        inline
        title={maybe(() => order.number) ? "#" + order.number : undefined}
      >
        <CardMenu
          menuItems={[
            {
              label: intl.formatMessage({
                defaultMessage: "Cancel order",
                description: "button",
                id: "cancel-order"
              }),
              onSelect: onDraftRemove
            }
          ]}
        />
      </PageHeader>
      <div className={classes.date}>
        {order && order.created ? (
          <Typography variant="caption">
            <DateTime date={order.created} />
          </Typography>
        ) : (
          <Skeleton style={{ width: "10em" }} />
        )}
      </div>
      <Grid>
        <div>
          <OrderDraftDetails
            order={order}
            onOrderLineAdd={onOrderLineAdd}
            onOrderLineChange={onOrderLineChange}
            onOrderLineRemove={onOrderLineRemove}
            onShippingMethodEdit={onShippingMethodEdit}
            metadata={metadata}
            setMetadata={setMetadata}
            onAddDiscount={onAddDiscount}
            recall={recall}
            setPaymentId={setPaymentId}
            paymentId={paymentId}
            disabled={disabled}
            checkPrepaid={checkPrepaid}
            setCheckPrepaid={setCheckPrepaid}
            setCheckCod={setCheckCod}
            prepaidDiscount={prepaidDiscount}
            checkCod={checkCod}
            CODCharge={CODCharge}
          />
          <OrderHistory
            history={maybe(() => order.events)}
            onNoteAdd={onNoteAdd}
          />
        </div>
        <div>
          <OrderCustomer
            canEditAddresses={true}
            canEditCustomer={true}
            fetchUsers={fetchUsers}
            hasMore={hasMore}
            loading={usersLoading}
            order={order}
            users={users}
            userPermissions={userPermissions}
            onBillingAddressEdit={onBillingAddressEdit}
            onCustomerEdit={onCustomerEdit}
            onFetchMore={onFetchMore}
            onProfileView={onProfileView}
            onShippingAddressEdit={onShippingAddressEdit}
          />
          <CardSpacer />
          <DraftTags
            tagList={maybe(() => order.tags.map(item => item.name))}
            id={order?.id}
            onRefetch={recall}
          />
        </div>
      </Grid>
      <SaveButtonBar
        state={saveButtonBarState}
        disabled={IS_B2B ? isB2bDisabled : disabled || enable}
        onCancel={onBack}
        onSave={submitHandler}
        labels={{
          save: intl.formatMessage({
            defaultMessage: "Finalize",
            description: "button",
            id: "finalize-btn"
          })
        }}
      />
    </Container>
  );
};
OrderDraftPage.displayName = "OrderDraftPage";
export default OrderDraftPage;
