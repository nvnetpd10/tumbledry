import { TableRow, TableCell } from "@material-ui/core";
import React from "react";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
import { Container } from "@saleor/components/Container";
import Form from "@saleor/components/Form";
import Grid from "@saleor/components/Grid";
import Metadata, { MetadataFormData } from "@saleor/components/Metadata";
import { FormattedMessage, useIntl } from "react-intl";
import { TemplateWhatsappType } from "../../../types/globalTypes";
import { WhatsappTemplateErrorFragment } from "../../../fragments/types/WhatsappTemplateErrorFragment";
import { ConfirmButtonTransitionState } from "@saleor/components/ConfirmButton";
import useMetadataChangeTrigger from "@saleor/utils/metadata/useMetadataChangeTrigger";
import PageHeader from "@saleor/components/PageHeader";
import SaveButtonBar from "@saleor/components/SaveButtonBar";
import { sectionNames } from "@saleor/intl";
import AppHeader from "@saleor/components/AppHeader";
import { CardSpacer } from "@saleor/components/CardSpacer";
import RadioGroupFieldCard from "../../../components/RadioGroupFieldCard/RadioGroupFieldCard";
import WhatsappTemplateDetails from "../WhatsappTemplateDetails/WhatsappTemplateDetails";

export interface WhatsappTemplateCreatePageFormData extends MetadataFormData {
  templateContent: string;
  isEnabled: boolean;
  templateType: TemplateWhatsappType;
  name?: string;
}

export interface WhatsappTemplateCreatePageProps {
  disabled: boolean;
  errors: WhatsappTemplateErrorFragment[];
  saveButtonBarState: ConfirmButtonTransitionState;
  onBack: () => void;
  onSubmit: (data: WhatsappTemplateCreatePageFormData) => void;
}

const initialForm: WhatsappTemplateCreatePageFormData = {
  templateContent: "",
  metadata: [],
  privateMetadata: [],
  isEnabled: "",
  templateType:TemplateWhatsappType.ORDER_CONFIRM,
  name: ""
};

const WhatsappTemplateCreatePage: React.FC<WhatsappTemplateCreatePageProps> = ({
  disabled,
  errors,
  saveButtonBarState,
  onBack,
  onSubmit
}: WhatsappTemplateCreatePageProps) => {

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
      value: TemplateWhatsappType.ORDER_CONFIRM
    },
    {
      label: "Order Confirm Debit",
      value: TemplateWhatsappType.ORDER_CONFIRM_DEBIT
    },
    {
      label: "Order Cancel Credit",
      value: TemplateWhatsappType.ORDER_CANCEL_CREDIT
    },
    {
      label: "Order Return Credit",
      value: TemplateWhatsappType.ORDER_CANCEL_CREDIT,
    },
    {
      label: "Order Return Debit", 
      value: TemplateWhatsappType.ORDER_RETURN_DEBIT
    },
    {
      label: "Order fulfilled",
      value: TemplateWhatsappType.ORDER_FULFILLED
    },
    {
      label: "Order delivered", 
      value: TemplateWhatsappType.ORDER_DELIVERD
    },
    {
      label: "Wallet Point Expire",
      value: TemplateWhatsappType.WALLET_POINT_EXPIRE
    },
    {
      label: "Wallet Balance",
      value: TemplateWhatsappType.WALLET_BALANCE
    },
    {
      label: "Balance Credit",
      value: TemplateWhatsappType.BALANCE_CREDIT
    },
    {
      label: "Balance Debit",
      value: TemplateWhatsappType.BALANCE_DEBIT
    },
    {
      label: "Friend Order Fullfilled",
      value: TemplateWhatsappType.FRIEND_ORDER_FULLFILLED
    },
    {
      label: "Friend Ordered",
      value: TemplateWhatsappType.FRIEND_ORDERED
    },
    {
      label: "Friend Signup Using Referral",
      value: TemplateWhatsappType.FRIEND_SINGUP_USING_REFERRAL
    },
    {
      label: "Low Balance",
      value: TemplateWhatsappType.LOW_BALANCE
    },
    {
      label: "New Signup",
      value: TemplateWhatsappType.NEW_SIGNUP
    },
    {
      label: "Referral Initiation",
      value: TemplateWhatsappType.REFERRAL_INITIATION
    },
    {
      label: "Referral Shared",
      value: TemplateWhatsappType.REFERRAL_SHARED
    },
    {
      label: "Referred Message",
      value: TemplateWhatsappType.REFERRED_MESSAGE
    },
    {
      label: "Campaign",
      value: TemplateWhatsappType.CAMPAIGN
    },
    {
      label: "Aniversary",
      value: TemplateWhatsappType.ANNIVERSARY
    },
    {
      label: "Birthday",
      value: TemplateWhatsappType.BIRTHDAY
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
                <WhatsappTemplateDetails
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
}

WhatsappTemplateCreatePage.displayName = "WhatsappTemplateCreatePage";
export default WhatsappTemplateCreatePage;