import AppHeader from "@saleor/components/AppHeader";
import { CardSpacer } from "@saleor/components/CardSpacer";
import { ConfirmButtonTransitionState } from "@saleor/components/ConfirmButton";
import { Container } from "@saleor/components/Container";
import Form from "@saleor/components/Form";
import Grid from "@saleor/components/Grid";
import Metadata, { MetadataFormData } from "@saleor/components/Metadata";
import PageHeader from "@saleor/components/PageHeader";
import SaveButtonBar from "@saleor/components/SaveButtonBar";
import { sectionNames } from "@saleor/intl";
import useMetadataChangeTrigger from "@saleor/utils/metadata/useMetadataChangeTrigger";
import React from "react";
import { useIntl } from "react-intl";
import { TemplateMailType } from "../../../types/globalTypes";
import TemplateDetails from "../TemplateDetails/TemplateDetails";
import RadioGroupFieldCard from "../../../components/RadioGroupFieldCard/RadioGroupFieldCard";
import { EmailTemplateErrorFragment } from "../../../fragments/types/EmailTemplateErrorFragment";

export interface TemplateCreatePageFormData extends MetadataFormData {
  htmlBody: string;
  subject: string;
  text: string;
  mailType: TemplateMailType;
  isEnabled: boolean;
  sender: string;
  cc: string;
  name?: string;
}

export interface TemplateCreatePageProps {
  disabled: boolean;
  errors: EmailTemplateErrorFragment[];
  saveButtonBarState: ConfirmButtonTransitionState;
  onBack: () => void;
  onSubmit: (data: TemplateCreatePageFormData) => void;
}

const initialForm: TemplateCreatePageFormData = {
  htmlBody: "",
  subject: "",
  text: "",
  mailType: TemplateMailType.ORDER_CONFIRM,
  isEnabled: false,
  sender: "",
  cc: "",
  metadata: [],
  privateMetadata: [],
  name: ""
};

const TemplateCreatePage: React.FC<TemplateCreatePageProps> = ({
  disabled,
  errors,
  saveButtonBarState,
  onBack,
  onSubmit
}: TemplateCreatePageProps) => {
  const intl = useIntl();
  const {
    makeChangeHandler: makeMetadataChangeHandler
  } = useMetadataChangeTrigger();

  const properties = [
    {
      label: "Not enabled",
      value: "false"
    },
    {
      label: "Enabled",
      value: "true"
    }
  ];

  const mailTypes = [
    {
      label: "Order confirm",
      value: TemplateMailType.ORDER_CONFIRM
    },
    {
      label: "Order Confirm Debit",
      value: TemplateMailType.ORDER_CONFIRM_DEBIT
    },
    {
      label: "Order Cancel Credit",
      value: TemplateMailType.ORDER_CANCEL_CREDIT
    },
    {
      label: "Order Cancel Debit",
      value: TemplateMailType.ORDER_CANCEL_DEBIT
    },
    {
      label: "Order Return Credit",
      value: TemplateMailType.ORDER_RETURN_CREDIT,
    },
    {
      label: "Order Return Debit", 
      value: TemplateMailType.ORDER_RETURN_DEBIT
    },
    {
      label: "Order fulfilled",
      value: TemplateMailType.ORDER_FULFILLED
    },
    {
      label: "Order delivered", 
      value: TemplateMailType.ORDER_DELIVERD
    },
    {
      label: "Wallet Point Expire",
      value: TemplateMailType.WALLET_POINT_EXPIRE
    },
    {
      label: "Wallet Balance",
      value: TemplateMailType.WALLET_BALANCE
    },
    {
      label: "Balance Credit",
      value: TemplateMailType.BALANCE_CREDIT
    },
    {
      label: "Balance Debit",
      value: TemplateMailType.BALANCE_DEBIT
    },
    {
      label: "Friend Order Fullfilled",
      value: TemplateMailType.FRIEND_ORDER_FULLFILLED
    },
    {
      label: "Friend Ordered",
      value: TemplateMailType.FRIEND_ORDERED
    },
    {
      label: "Friend Signup Using Referral",
      value: TemplateMailType.FRIEND_SINGUP_USING_REFERRAL
    },
    {
      label: "Low Balance",
      value: TemplateMailType.LOW_BALANCE
    },
    {
      label: "New Signup",
      value: TemplateMailType.NEW_SIGNUP
    },
    {
      label: "Referral Initiation",
      value: TemplateMailType.REFERRAL_INITIATION
    },
    {
      label: "Referral Shared",
      value: TemplateMailType.REFERRAL_SHARED
    },
    {
      label: "Referred Message",
      value: TemplateMailType.REFERRED_MESSAGE
    },
    {
      label: "Campaign",
      value: TemplateMailType.CAMPAIGN
    },
    {
      label: "Aniversary",
      value: TemplateMailType.ANNIVERSARY
    },
    {
      label: "Birthday",
      value: TemplateMailType.BIRTHDAY
    }
    ] ;

  return (
    <Form initial={initialForm} onSubmit={onSubmit}>
      {({ change, data, hasChanged, submit }) => {
        const changeMetadata = makeMetadataChangeHandler(change);

        return (
          <Container>
            <AppHeader onBack={onBack}>
              {intl.formatMessage(sectionNames.templates)}
            </AppHeader>
            <PageHeader
              title={intl.formatMessage({
                defaultMessage: "Add Template",
                description: "page header",
                id: "add_template"
              })}
            />
            <Grid>
              <div>
                <TemplateDetails
                  data={data}
                  disabled={disabled}
                  errors={errors}
                  onChange={change}
                />
                <CardSpacer />
                <Metadata data={data} onChange={changeMetadata} />
              </div>
              <div>
                <RadioGroupFieldCard
                  choices={properties}
                  radioCardTitle={intl.formatMessage({
                    defaultMessage: "Properties",
                    description: "card title",
                    id: "card_title"
                  })}
                  name="isEnabled"
                  onChange={change}
                  value={data.isEnabled}
                  label=""
                />
                <CardSpacer />
                <RadioGroupFieldCard
                  choices={mailTypes}
                  radioCardTitle={intl.formatMessage({
                    defaultMessage: "Mail Types",
                    description: "card title",
                    id: "card_title"
                  })}
                  name="mailType"
                  onChange={change}
                  value={data.mailType}
                  label=""
                />
              </div>
            </Grid>
            <SaveButtonBar
              state={saveButtonBarState}
              disabled={disabled || !hasChanged}
              onCancel={onBack}
              onSave={submit}
            />
          </Container>
        );
      }}
    </Form>
  );
};
TemplateCreatePage.displayName = "TemplateCreatePage";
export default TemplateCreatePage;