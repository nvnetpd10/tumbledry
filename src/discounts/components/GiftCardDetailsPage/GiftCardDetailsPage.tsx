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
import { maybe } from "../../../misc";

export interface GiftCardDetailsPageFormData {
  expiryDate?: string;
  initialBalance: number;
  remainingBalance?: number;
  customerEmail?: string;
  code?: string;
  isActive?: boolean;
}

export interface GiftCardDetailsPageProps {
  id: string;
  giftCard: any;
  disabled: boolean;
  errors: DiscountErrorFragment[];
  saveButtonBarState: ConfirmButtonTransitionState;
  onBack: () => void;
  onSubmit: (data: GiftCardDetailsPageFormData) => void;
  onDelete: () => void;
  onRefetch: () => void;
}

const GiftCardDetailsPage: React.FC<GiftCardDetailsPageProps> = ({
  id,
  giftCard,
  disabled,
  errors,
  saveButtonBarState,
  onBack,
  onSubmit,
  onDelete,
  onRefetch
}) => {
  const intl = useIntl();

  const initialForm: GiftCardDetailsPageFormData = {
    expiryDate: maybe(() => giftCard?.expiryDate, ""),
    initialBalance: maybe(() => giftCard?.initialBalance?.amount, 0),
    remainingBalance: maybe(() => giftCard?.currentBalance?.amount, 0),
    customerEmail: maybe(
      () => giftCard?.usedBy?.email,
      "Gift card not used yet"
    ),
    code: maybe(() => giftCard?.code, ""),
    isActive: maybe(() => giftCard?.isActive, false)
  };

  return (
    <Form initial={initialForm} onSubmit={onSubmit}>
      {({ change, data, hasChanged, submit }) => (
        <Container>
          <AppHeader onBack={onBack}>
            {intl.formatMessage(sectionNames.giftCards)}
          </AppHeader>
          <PageHeader title={giftCard && giftCard?.code} />
          {/* material ui Grid */}
          <Grid item xs={9}>
            <div>
              <GiftCardInfo
                data={data}
                errors={errors}
                onChange={change}
                variant="update"
                id={id}
                onRefetch={onRefetch}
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
            onDelete={onDelete}
          />
        </Container>
      )}
    </Form>
  );
};
GiftCardDetailsPage.displayName = "GiftCardDetailsPage";
export default GiftCardDetailsPage;
