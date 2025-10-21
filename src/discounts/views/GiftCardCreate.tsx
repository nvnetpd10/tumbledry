import { WindowTitle } from "@saleor/components/WindowTitle";
import useNavigator from "@saleor/hooks/useNavigator";
import useNotifier from "@saleor/hooks/useNotifier";
import { sectionNames } from "@saleor/intl";
import React from "react";
import { useIntl } from "react-intl";
import GiftCardCreatePage from "../components/GiftCardCreatePage";
import { useGiftCardCreateMutation } from "../mutations";
import { giftCardListUrl } from "../urls";

export const GiftCardCreate: React.FC = () => {
  const navigate = useNavigator();
  const notify = useNotifier();
  const intl = useIntl();

  const [giftCardCreate, giftCardCreateOpts] = useGiftCardCreateMutation({
    onCompleted: data => {
      const errors = data?.giftCardCreate?.giftCardErrors;
      if (errors?.length === 0) {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Gift Card Created",
            id: "Gift_Card_Creation_success"
          })
        });
        navigate(giftCardListUrl(data.giftCardCreate.giftCard.id));
      } else {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0]?.message,
            description: "Gift Card Creation failed",
            id: "Gift_Card_Creation_failed"
          })
        });
      }
    }
  });

  return (
    <>
      <WindowTitle title={intl.formatMessage(sectionNames.giftCards)} />
      <GiftCardCreatePage
        disabled={giftCardCreateOpts.loading}
        errors={giftCardCreateOpts.data?.giftCardCreate.giftCardErrors || []}
        onBack={() => navigate(giftCardListUrl())}
        saveButtonBarState={giftCardCreateOpts.status}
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
                id: "Gift_Card_Creation_failed"
              })
            });
          } else {
            giftCardCreate({
              variables: {
                input: {
                  expiryDate: formData?.expiryDate,
                  balance: {
                    amount: formData?.initialBalance,
                    currency: "INR"
                  },
                  userEmail: formData?.customerEmail,
                  isActive: formData?.isActive
                }
              }
            });
          }
        }}
      />
    </>
  );
};
export default GiftCardCreate;
