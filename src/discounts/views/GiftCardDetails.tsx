import NotFoundPage from "@saleor/components/NotFoundPage";
import { WindowTitle } from "@saleor/components/WindowTitle";
import useNavigator from "@saleor/hooks/useNavigator";
import useNotifier from "@saleor/hooks/useNotifier";
import ActionDialog from "@saleor/components/ActionDialog";
import createDialogActionHandlers from "@saleor/utils/handlers/dialogActionHandlers";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";
import { maybe } from "../../misc";
import GiftCardDetailsPage from "../components/GiftCardDetailsPage";
import {
  useGiftCardDeleteMutation,
  useGiftCardUpdateMutation
} from "../mutations";
import { useGiftCardDetailsQuery } from "../queries";
import {
  giftCardListUrl,
  giftCardUrl,
  GiftCardUrlDialog,
  GiftCardUrlQueryParams
} from "../urls";
import { DialogContentText } from "@material-ui/core";

export interface GiftCardDetailsProps {
  params: GiftCardUrlQueryParams;
  id: string;
}

export const GiftCardDetails: React.FC<GiftCardDetailsProps> = ({
  id,
  params
}) => {
  const navigate = useNavigator();
  const notify = useNotifier();
  const intl = useIntl();

  const { data, loading, refetch } = useGiftCardDetailsQuery({
    displayLoader: true,
    variables: { id }
  });

  const giftCard = data?.giftCard;

  const [openModal, closeModal] = createDialogActionHandlers<
    GiftCardUrlDialog,
    GiftCardUrlQueryParams
  >(navigate, params => giftCardUrl(id, params), params);

  const [deleteGiftCard, deleteResult] = useGiftCardDeleteMutation({
    onCompleted: data => {
      const errors = data?.giftCardDelete?.giftCardErrors;
      if (errors?.length === 0) {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Gift Card Deleted",
            id: "Gift_Card_Deletion_success"
          })
        });
        navigate(giftCardListUrl());
      } else {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0]?.message,
            description: "Gift Card deletion failed",
            id: "Gift_Card_deletion_failed"
          })
        });
      }
    }
  });

  const [giftCardUpdate, giftCardUpdateOpts] = useGiftCardUpdateMutation({
    onCompleted: data => {
      const errors = data?.giftCardUpdate?.giftCardErrors;
      if (errors?.length === 0) {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Gift Card Updated",
            id: "Gift_Card_Updation_success"
          })
        });
        refetch();
      } else {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0]?.message,
            description: "Gift Card Updation failed",
            id: "Gift_Card_Updation_failed"
          })
        });
      }
    }
  });

  if (giftCard === null) {
    return <NotFoundPage onBack={() => navigate(giftCardListUrl())} />;
  }

  return (
    <>
      <WindowTitle title={maybe(() => data?.periodicTask?.name)} />
      <GiftCardDetailsPage
        id={id}
        giftCard={maybe(() => data?.giftCard)}
        disabled={loading}
        errors={giftCardUpdateOpts?.data?.giftCardUpdate?.errors || []}
        onBack={() => navigate(giftCardListUrl())}
        onDelete={() => openModal("delete")}
        saveButtonBarState={giftCardUpdateOpts.status}
        onRefetch={refetch}
        onSubmit={formData => {
          if (formData?.initialBalance < 1) {
            notify({
              status: "error",
              text: intl.formatMessage({
                defaultMessage: "Invalid initial balance",
                id: "Gift_Card_Creation_failed"
              })
            });
          } else if (formData?.expiryDate === "") {
            notify({
              status: "error",
              text: intl.formatMessage({
                defaultMessage: "Cannot accept empty Dates",
                id: "Gift_Card_Updation_failed"
              })
            });
          } else {
            giftCardUpdate({
              variables: {
                id,
                input: {
                  expiryDate: formData?.expiryDate,
                  balanceAmount: formData?.remainingBalance
                }
              }
            });
          }
        }}
      />
      <ActionDialog
        confirmButtonState={deleteResult.status}
        onClose={closeModal}
        onConfirm={() => deleteGiftCard({ variables: { id } })}
        open={params.action === "delete"}
        title={intl.formatMessage({
          defaultMessage: "Delete Gift Card",
          description: "dialog title",
          id: "delete_gift_card"
        })}
        variant="delete"
      >
        <DialogContentText>
          <FormattedMessage
            defaultMessage="Are you sure you want to delete gift card with code {giftCardCode}?"
            id="warning"
            values={{
              giftCardCode: (
                <strong>{maybe(() => data?.giftCard?.code, "...")}</strong>
              )
            }}
          />
        </DialogContentText>
      </ActionDialog>
    </>
  );
};
export default GiftCardDetails;
