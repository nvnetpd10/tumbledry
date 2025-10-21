import { TableRow, TableCell } from "@material-ui/core";
import React from "react";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
import { ConfirmButtonTransitionState } from "@saleor/components/ConfirmButton";
import { WhatsappTemplateErrorFragment } from "../../../fragments/types/WhatsappTemplateErrorFragment";
import { FormattedMessage, useIntl } from "react-intl";
import Form from "@saleor/components/Form";
import Grid from "@saleor/components/Grid";
import { Container } from "@saleor/components/Container";
import { sectionNames } from "@saleor/intl";
import PageHeader from "@saleor/components/PageHeader";
import { CardSpacer } from "@saleor/components/CardSpacer";
import SaveButtonBar from "@saleor/components/SaveButtonBar";
import Metadata, { MetadataFormData } from "@saleor/components/Metadata";
import { TemplateSmsType } from "../../../types/globalTypes";
import useMetadataChangeTrigger from "@saleor/utils/metadata/useMetadataChangeTrigger";
import AppHeader from "@saleor/components/AppHeader";
import RadioGroupFieldCard from "../../../components/RadioGroupFieldCard/RadioGroupFieldCard";
import SmsTemplateDetails from "../SmsTemplateDetails/SmsTemplateDetails";
export interface SmsTemplateCreatePageFormData extends MetadataFormData {
  templateContent: string;
  isEnabled: boolean;
  templateType: TemplateSmsType;
  name?: string;
}

export interface SmsTemplateCreatePageProps {
  disabled: boolean;
  errors: WhatsappTemplateErrorFragment[];
  saveButtonBarState: ConfirmButtonTransitionState;
  onBack: () => void;
  onSubmit: (data: SmsTemplateCreatePageFormData) => void;
}

const initialForm: SmsTemplateCreatePageFormData = {
  templateContent: "",
  metadata: [],
  privateMetadata: [],
  isEnabled: "",
  templateType:TemplateSmsType.ORDER_CONFIRM,
  name: ""
};

const SmsTemplateCreatePage: React.FC<SmsTemplateCreatePageProps> = ({
  disabled,
  errors,
  saveButtonBarState,
  onBack,
  onSubmit
}: SmsTemplateCreatePageProps) => {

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
      value: TemplateSmsType.ORDER_CONFIRM
    },
    {
      label: "Order Confirm Debit",
      value: TemplateSmsType.ORDER_CONFIRM_DEBIT
    },
    {
      label: "Order Cancel Credit",
      value: TemplateSmsType.ORDER_CANCEL_CREDIT
    },
    {
      label: "Order Cancel Debit",
      value: TemplateSmsType.ORDER_CANCEL_DEBIT
    },
    {
      label: "Order Return Credit",
      value: TemplateSmsType.ORDER_RETURN_CREDIT,
    },
    {
      label: "Order Return Debit", 
      value: TemplateSmsType.ORDER_RETURN_DEBIT
    },
    {
      label: "Order fulfilled",
      value: TemplateSmsType.ORDER_FULFILLED
    },
    {
      label: "Order delivered", 
      value: TemplateSmsType.ORDER_DELIVERD
    },
    {
      label: "Wallet Point Expire",
      value: TemplateSmsType.WALLET_POINT_EXPIRE
    },
    {
      label: "Wallet Balance",
      value: TemplateSmsType.WALLET_BALANCE
    },
    {
      label: "Balance Credit",
      value: TemplateSmsType.BALANCE_CREDIT
    },
    {
      label: "Balance Debit",
      value: TemplateSmsType.BALANCE_DEBIT
    },
    {
      label: "Friend Order Fullfilled",
      value: TemplateSmsType.FRIEND_ORDER_FULLFILLED
    },
    {
      label: "Friend Ordered",
      value: TemplateSmsType.FRIEND_ORDERED
    },
    {
      label: "Friend Signup Using Referral",
      value: TemplateSmsType.FRIEND_SINGUP_USING_REFERRAL
    },
    {
      label: "Low Balance",
      value: TemplateSmsType.LOW_BALANCE
    },
    {
      label: "New Signup",
      value: TemplateSmsType.NEW_SIGNUP
    },
    {
      label: "Referral Initiation",
      value: TemplateSmsType.REFERRAL_INITIATION
    },
    {
      label: "Referral Shared",
      value: TemplateSmsType.REFERRAL_SHARED
    },
    {
      label: "Referred Message",
      value: TemplateSmsType.REFERRED_MESSAGE
    },
    {
      label: "Campaign",
      value: TemplateSmsType.CAMPAIGN
    },
    {
      label: "Aniversary",
      value: TemplateSmsType.ANNIVERSARY
    },
    {
      label: "Birthday",
      value: TemplateSmsType.BIRTHDAY
    }
    ] 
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
                <SmsTemplateDetails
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
                    defaultMessage: "Template Types",
                    description: "card title",
                    id: "card_title"
                  })}
                  name="templateType"
                  onChange={change}
                  value={data.templateType}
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

SmsTemplateCreatePage.displayName = "SmsTemplateCreatePage";
export default SmsTemplateCreatePage;