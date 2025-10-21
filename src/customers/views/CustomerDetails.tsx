import DialogContentText from "@material-ui/core/DialogContentText";
import ActionDialog from "@saleor/components/ActionDialog";
import NotFoundPage from "@saleor/components/NotFoundPage";
import { WindowTitle } from "@saleor/components/WindowTitle";
import { IS_B2B } from "@saleor/config";
import useListSettings from "@saleor/hooks/useListSettings";
import useNavigator from "@saleor/hooks/useNavigator";
import useNotifier from "@saleor/hooks/useNotifier";
import usePaginator, {
  createPaginationState
} from "@saleor/hooks/usePaginator";
import { commonMessages } from "@saleor/intl";
import { ListViews } from "@saleor/types";
import { MetadataInput, WalletInput } from "@saleor/types/globalTypes";
import createDialogActionHandlers from "@saleor/utils/handlers/dialogActionHandlers";
import createMetadataUpdateHandler from "@saleor/utils/handlers/metadataUpdateHandler";
import {
  useMetadataUpdate,
  usePrivateMetadataUpdate
} from "@saleor/utils/metadata/updateMetadata";
import React, { useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";

import { maybe, validatePhone } from "../../misc";
import { orderListUrl, orderUrl } from "../../orders/urls";
import CustomerDetailsPage, {
  CustomerDetailsPageFormData
} from "../components/CustomerDetailsPage/CustomerDetailsPage";
import { getCustomerEmail } from "../components/CustomerList";
import { getCustomerPhone } from "../components/CustomerList";
import WalletUpdateDialog, {
  WalletUpdateDialogFormData
} from "../components/WalletUpdateDialog";
import {
  TypedRemoveCustomerMutation,
  TypedUpdateCustomerMutation,
  useUpdateWalletBalanceMutation
} from "../mutations";
import { TypedCustomerDetailsQuery, useCustomerWallet } from "../queries";
import { RemoveCustomer } from "../types/RemoveCustomer";
import { UpdateCustomer } from "../types/UpdateCustomer";
import {
  customerAddressesUrl,
  customerListUrl,
  customerUrl,
  CustomerUrlDialog,
  CustomerUrlQueryParams
} from "../urls";
import { parseJwt } from "@saleor/auth/utils";
import ReferalUpdateDialog from "../components/ReferalUpdateDialog";
// import { useClientExtraDataCreateMutation, useClientExtraDataCreateNewMutation } from "@saleor/Engagement/mutation";

interface CustomerDetailsViewProps {
  id: string;
  params: CustomerUrlQueryParams;
}

export const CustomerDetailsView: React.FC<CustomerDetailsViewProps> = ({
  id,
  params
}) => {
  const [amountErrors, setAmountErrors] = useState([]);
  const [reasonErrors, setReasonErrors] = useState([]);
  const [secretErrors, setSecretErrors] = useState([]);
  const [errors, setErrors] = useState([]);
  const paginate = usePaginator();
  const navigate = useNavigator();
  const notify = useNotifier();
  const intl = useIntl();
  const [updateMetadata] = useMetadataUpdate({});
  const [updatePrivateMetadata] = usePrivateMetadataUpdate({});
  const [referPrefix, setReferPrefix] = useState("");
  const [referPrefixID, setReferPrefixID] = useState("");
  const [rerenderCustomer, setRerenderCustomer] = useState(false);

  const handleCustomerUpdateSuccess = (data: UpdateCustomer) => {
    if (data.customerUpdate.errors.length === 0) {
      notify({
        status: "success",
        text: intl.formatMessage(commonMessages.savedChanges)
      });
    }
  };
  const handleCustomerRemoveSuccess = (data: RemoveCustomer) => {
    if (data.customerDelete.errors.length === 0) {
      notify({
        status: "success",
        text: intl.formatMessage({
          defaultMessage: "Customer Removed",
          id:"customer_removed"
        })
      });
      navigate(customerListUrl());
    }
  };

  const handleBack = () => navigate(customerListUrl());

  const { updateListSettings, settings } = useListSettings(
    ListViews.CUSTOMER_WALLET
  );
  const paginationState = createPaginationState(settings.rowNumber, params);

  const token = localStorage.getItem("auth");
  const client_id = parseJwt(token)?.client_id;

  const queryVariables = React.useMemo(
    () => ({
      ...paginationState,
      userId: id,
      client: btoa(`Client:${client_id}`)
    }),
    [params, settings.rowNumber]
  );

  const { data, refetch } = useCustomerWallet({
    displayLoader: true,
    variables: queryVariables
  });
 
  const { loadNextPage, loadPreviousPage, pageInfo } = paginate(
    maybe(() => data.wallet.logs.pageInfo),
    paginationState,
    params
  );

  const [openModal, closeModal] = createDialogActionHandlers<
    CustomerUrlDialog,
    CustomerUrlQueryParams
  >(navigate, params => customerUrl(id, params), params);

  const handleCloseModal = () => {
    setAmountErrors([]);
    setErrors([]);
    closeModal();
  };

  const [
    updateWalletBallance,
    updateWalletBallanceOpts
  ] = useUpdateWalletBalanceMutation({
    onCompleted: ({ walletBalanceUpdate }) => {
      if (walletBalanceUpdate.wallet === null) {
        setSecretErrors([{ message: "Invalid Secret Key" }]);
        notify({
          status: "error",
          text: intl.formatMessage(commonMessages.invalidSecretKey)
        });
      }
      if (walletBalanceUpdate.wallet.amount) {
        notify({
          status: "success",
          text: intl.formatMessage(commonMessages.savedChanges)
        });
        closeModal();
        refetch();

        navigate(customerUrl(id));
      }
    }
  });

  const notEmptyStringRegex = /^(?!\s*$).+/;

  const handleAddWallet = (data: WalletUpdateDialogFormData) => {
    if (isNaN(parseFloat(data.amount))) {
      setAmountErrors([{ message: "Please enter numeric value only" }]);
      return;
    }
    if (!notEmptyStringRegex.test(data.reason)) {
      setReasonErrors([{ message: "Please enter a reason" }]);
      return;
    }
    if (!notEmptyStringRegex.test(data.secret)) {
      setSecretErrors([{ message: "Please enter a secret" }]);
      return;
    }
    const input: WalletInput = {
      amount: parseFloat(data.amount),
      reason: data.reason,
      secret: data.secret,
      type: "ADD",
      userId: id,
      client: btoa(`Client:${client_id}`)
    };
    // console.log("amount deducted", data);
    updateWalletBallance({ variables: { input } });
  };

  const handleDeductWallet = (data: WalletUpdateDialogFormData) => {
    if (isNaN(parseFloat(data.amount))) {
      setAmountErrors([{ message: "Please enter numeric value only" }]);
      return;
    }
    if (!notEmptyStringRegex.test(data.reason)) {
      setReasonErrors([{ message: "Please enter a reason" }]);
      return;
    }
    if (!notEmptyStringRegex.test(data.secret)) {
      setSecretErrors([{ message: "Please enter a secret" }]);
      return;
    }
    const input: WalletInput = {
      amount: parseFloat(data.amount),
      reason: data.reason,
      secret: data.secret,
      type: "SUB",
      userId: id,
      client: btoa(`Client:${client_id}`)
    };
    updateWalletBallance({ variables: { input } });
  };

  // const [
  //   createExtraData,
  //   createExtraDataOpts
  // ] = useClientExtraDataCreateNewMutation({
  //   onCompleted: data => {
  //     // if (data?.clientExtraDataUpdate?.ClientExtraDataErrors?.length === 0) {
  //     //   notify({
  //     //     status: "success",
  //     //     text: intl.formatMessage({
  //     //       defaultMessage: "Refer link Updated",
  //     //       id: "refer_link_updation_success"
  //     //     })
  //     //   });
  //     //   refetch();
  //     // } else {
  //     //   notify({
  //     //     status: "error",
  //     //     text: intl.formatMessage({
  //     //       defaultMessage: "Refer link not updated",
  //     //       id: "refer_link_updation_failed"
  //     //     })
  //     //   });
  //     // }
  //   }
  // });

  // const [
  //   updateExtraData,
  //   updateExtraDataOpts
  // ] = useClientExtraDataCreateMutation({
  //   onCompleted: data => {
  //     // if (data?.clientExtraDataUpdate?.ClientExtraDataErrors?.length === 0) {
  //     //   notify({
  //     //     status: "success",
  //     //     text: intl.formatMessage({
  //     //       defaultMessage: "Refer link Updated",
  //     //       id: "refer_link_updation_success"
  //     //     })
  //     //   });
  //     //   refetch();
  //     // } else {
  //     //   notify({
  //     //     status: "error",
  //     //     text: intl.formatMessage({
  //     //       defaultMessage: "Refer link not updated",
  //     //       id: "refer_link_updation_failed"
  //     //     })
  //     //   });
  //     // }
  //   }
  // });

  const handleUpdateReferLinkPrefix  = async(data)=>{
    const token = localStorage.getItem("auth");
    const client_id = parseJwt(token)?.client_id;
    if(referPrefix){
      // const result = await updateExtraData({
      //   variables: {
      //     id: referPrefixID,
      //     input: {
      //       client:  btoa(`Client:${client_id}`),
      //       key: "REFER_A_FRIEND.link.prefix",
      //       value: data?.amount,
      //       isEncrypted: false
      //     }
      //   }
      // });
    }else{
      // const result = await createExtraData({
      //   variables: {
      //     input: {
      //       client: btoa(`Client:${client_id}`),
      //       key: "REFER_A_FRIEND.link.prefix",
      //       value: data?.amount,
      //       isEncrypted: false
      //     }
      //   }
      // });
    }
    setRerenderCustomer(prev=>!prev);
    closeModal();
  }

  return (
    <TypedRemoveCustomerMutation
      variables={{ id }}
      onCompleted={handleCustomerRemoveSuccess}
    >
      {(removeCustomer, removeCustomerOpts) => (
        <TypedUpdateCustomerMutation onCompleted={handleCustomerUpdateSuccess}>
          {(updateCustomer, updateCustomerOpts) => (
            <TypedCustomerDetailsQuery displayLoader variables={{ id }}>
              {customerDetails => {
                const user = customerDetails.data?.user;

                const handleRefetch = () => {
                  customerDetails.refetch();
                };

                if (user === null) {
                  return <NotFoundPage onBack={handleBack} />;
                }

                const handleSubmit = async (
                  data: CustomerDetailsPageFormData
                ) => {
                  if (!validatePhone(data?.phone)) {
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
                  const result = await updateCustomer({
                    variables: {
                      id,
                      input: {
                        email: data.email,
                        firstName: data.firstName,
                        // print phone when it's there in backend

                        isActive: data.isActive,
                        lastName: data.lastName,
                        note: data.note,
                        phone: data.phone
                      }
                    }
                  });

                  return result.data.customerUpdate.errors;
                };

                const handleMetadataUpdate = createMetadataUpdateHandler(
                  {
                    id: user?.id,
                    metadata: user?.metadata,
                    privateMetadata: []
                  },
                  async () => [],
                  variables => updateMetadata({ variables }),
                  variables => updatePrivateMetadata({ variables })
                );

                return (
                  <>
                    <WindowTitle
                      title={maybe(() =>
                        getCustomerEmail(customerDetails.data.user)
                      )}
                    />
                    <CustomerDetailsPage
                      wallet={maybe(() => data.wallet)}
                      customer={maybe(() => customerDetails.data.user)}
                      disabled={
                        customerDetails.loading ||
                        updateCustomerOpts.loading ||
                        removeCustomerOpts.loading
                      }
                      refetchCustomer={handleRefetch}
                      errors={
                        updateCustomerOpts.data?.customerUpdate.errors || []
                      }
                      saveButtonBar={updateCustomerOpts.status}
                      onAddressManageClick={() =>
                        navigate(customerAddressesUrl(id))
                      }
                      onBack={handleBack}
                      onRowClick={id => () => navigate(orderUrl(id))}
                      onSubmit={(data, metadata: MetadataInput[]) => {
                        handleMetadataUpdate({
                          metadata,
                          privateMetadata: []
                        });
                        return handleSubmit(data);
                      }}
                      onDelete={() =>
                        navigate(
                          customerUrl(id, {
                            action: "remove"
                          })
                        )
                      }
                      onViewAllOrdersClick={() =>
                        navigate(
                          orderListUrl({
                            customer: maybe(
                              () => customerDetails.data.user.email
                            )
                          })
                        )
                      }
                      onAddWalletClick={() => {
                        openModal("addWallet");
                        setSecretErrors([]);
                    }}                    
                      onDeductWalletClick={() => {
                        openModal("deductWallet");
                        setSecretErrors([]);
                    }}
                      onNextPage={loadNextPage}
                      onPreviousPage={loadPreviousPage}
                      pageInfo={pageInfo}
                      settings={settings}
                      onUpdateListSettings={updateListSettings}
                      onReferalManageClick={(referPrefix,referPrefixID) => {
                        setReferPrefix(referPrefix);
                        setReferPrefixID(referPrefixID)
                        openModal("addReferPrefix");
                      }}
                      rerenderCustomer={rerenderCustomer}
                    />

                    <ActionDialog
                      confirmButtonState={removeCustomerOpts.status}
                      onClose={() => navigate(customerUrl(id), true)}
                      onConfirm={() => removeCustomer()}
                      title={intl.formatMessage({
                        defaultMessage: "Are You Sure?",
                        description: "dialog header"
                      })}
                      variant="delete"
                      open={params.action === "remove"}
                    >
                      <DialogContentText>
                        <FormattedMessage
                          defaultMessage="Blocking Customer will prevent from using existing cashbacks and earning future cashbacks"
                          description="delete customer, dialog content"
                          values={{
                            email: (
                              <strong>
                                {maybe(
                                  () => customerDetails.data.user.email,
                                  "..."
                                )}
                              </strong>
                            )
                          }}
                        />
                      </DialogContentText>
                    </ActionDialog>

                    <WalletUpdateDialog
                      confirmButtonState={updateWalletBallanceOpts.status}
                      disabled={false}
                      amountErrors={amountErrors}
                      reasonErrors={reasonErrors}
                      errors={errors}
                      open={params.action === "addWallet"}
                      onClose={handleCloseModal}
                      onSubmit={handleAddWallet}
                      type="add"
                      secretErrors={secretErrors}
                    />

                    <WalletUpdateDialog
                      confirmButtonState={updateWalletBallanceOpts.status}
                      disabled={false}
                      amountErrors={amountErrors}
                      reasonErrors={reasonErrors}
                      errors={errors}
                      open={params.action === "deductWallet"}
                      onClose={handleCloseModal}
                      onSubmit={handleDeductWallet}
                      type="deduct"
                      secretErrors={secretErrors}
                    />

                    <ReferalUpdateDialog
                      confirmButtonState={updateWalletBallanceOpts.status}
                      disabled={false}
                      amountErrors={amountErrors}
                      reasonErrors={reasonErrors}
                      errors={errors}
                      open={params.action === "addReferPrefix"}
                      onClose={handleCloseModal}
                      onSubmit={handleUpdateReferLinkPrefix}
                      type="addReferPrefix"
                      secretErrors={secretErrors}
                      referPrefix={referPrefix}
                    />
                  </>
                );
              }}
            </TypedCustomerDetailsQuery>
          )}
        </TypedUpdateCustomerMutation>
      )}
    </TypedRemoveCustomerMutation>
  );
};
export default CustomerDetailsView;
