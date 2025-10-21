import AppHeader from "@saleor/components/AppHeader";
import CardSpacer from "@saleor/components/CardSpacer";
import { ConfirmButtonTransitionState } from "@saleor/components/ConfirmButton";
import Container from "@saleor/components/Container";
import Form from "@saleor/components/Form";
import PageHeader from "@saleor/components/PageHeader";
import SaveButtonBar from "@saleor/components/SaveButtonBar";
import { DiscountErrorFragment } from "@saleor/fragments/types/DiscountErrorFragment";
import { sectionNames } from "@saleor/intl";
import React from "react";
import { useIntl } from "react-intl";
import GiftCardInfo from "../GiftCardInfo";
import GiftCardDates from "../GiftCardDates";
import Grid from "@material-ui/core/Grid";
import { GiftCardDetailsPageFormData } from "../GiftCardDetailsPage/GiftCardDetailsPage";

export interface GiftCardCreatePageProps {
  disabled: boolean;
  errors: DiscountErrorFragment[];
  saveButtonBarState: ConfirmButtonTransitionState;
  onBack: () => void;
  onSubmit: (data: GiftCardDetailsPageFormData) => void;
}

const GiftCardCreatePage: React.FC<GiftCardCreatePageProps> = ({
  disabled,
  errors,
  saveButtonBarState,
  onBack,
  onSubmit
}) => {
  const intl = useIntl();

  const initialForm: GiftCardDetailsPageFormData = {
    expiryDate: "",
    initialBalance: 0,
    customerEmail: "",
    isActive: false
  };

  return (
    <Form initial={initialForm} onSubmit={onSubmit}>
      {({ change, data, hasChanged, submit }) => (
        <Container>
          <AppHeader onBack={onBack}>
            {intl.formatMessage(sectionNames.giftCards)}
          </AppHeader>
          <PageHeader
            title={intl.formatMessage({
              defaultMessage: "Create Gift Card",
              description: "page header",
              id: "page_header"
            })}
          />
          {/* material ui Grid */}
          <Grid item xs={9}>
            <div>
              <GiftCardInfo
                data={data}
                errors={errors}
                onChange={change}
                variant="create"
              />

              <CardSpacer />
              <GiftCardDates
                data={data}
                disabled={disabled}
                errors={errors}
                onChange={change}
              />
            </div>
          </Grid>
          <SaveButtonBar
            disabled={disabled || !hasChanged}
            onCancel={onBack}
            onSave={submit}
            state={saveButtonBarState}
          />
        </Container>
      )}
    </Form>
  );
};
GiftCardCreatePage.displayName = "GiftCardCreatePage";
export default GiftCardCreatePage;
