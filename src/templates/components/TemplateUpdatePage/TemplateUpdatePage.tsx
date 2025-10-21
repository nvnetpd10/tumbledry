import AppHeader from "@saleor/components/AppHeader";
import { CardSpacer } from "@saleor/components/CardSpacer";
import Grid from "@saleor/components/Grid";
import { ConfirmButtonTransitionState } from "@saleor/components/ConfirmButton";
import Container from "@saleor/components/Container";
import Form from "@saleor/components/Form";
import Metadata from "@saleor/components/Metadata/Metadata";
import { MetadataFormData } from "@saleor/components/Metadata/types";
import PageHeader from "@saleor/components/PageHeader";
import SaveButtonBar from "@saleor/components/SaveButtonBar";
import { SubmitPromise } from "@saleor/hooks/useForm";
import { sectionNames } from "@saleor/intl";
import { mapMetadataItemToInput } from "@saleor/utils/maps";
import useMetadataChangeTrigger from "@saleor/utils/metadata/useMetadataChangeTrigger";
import React from "react";
import { useIntl } from "react-intl";
import RadioGroupFieldCard from "../../../components/RadioGroupFieldCard/RadioGroupFieldCard";
import { TemplateMailType } from "../../../types/globalTypes";
import TemplateDetails from "../TemplateDetails/TemplateDetails";
import { EmailTemplateErrorFragment } from "../../../fragments/types/EmailTemplateErrorFragment";

export interface FormData extends MetadataFormData {
  htmlBody: string;
  subject: string;
  text: string;
  sender: string;
  isEnabled: boolean;
  mailType: TemplateMailType;
  cc: string;
  name?: string;
}

export interface TemplateUpdatePageProps {
  id: string;
  errors: EmailTemplateErrorFragment[];
  disabled: boolean;
  template: any;
  saveButtonBarState: ConfirmButtonTransitionState;
  onSubmit: (data: FormData) => SubmitPromise;
  onBack: () => void;
  onDelete: () => void;
}

export const TemplateUpdatePage: React.FC<TemplateUpdatePageProps> = ({
  id,
  template,
  disabled,
  errors,
  saveButtonBarState,
  onBack,
  onDelete,
  onSubmit
}: TemplateUpdatePageProps) => {
  const intl = useIntl();
  const {
    isMetadataModified,
    isPrivateMetadataModified,
    makeChangeHandler: makeMetadataChangeHandler
  } = useMetadataChangeTrigger();

  const initialData: FormData = template
    ? {
      metadata: template?.metadata?.map(mapMetadataItemToInput),
      subject: template.subject || "",
      privateMetadata: template?.privateMetadata?.map(mapMetadataItemToInput),
      htmlBody: template.htmlBody || "",
      sender: template?.sender || "",
      text: template.text || "",
      isEnabled: String(template.isEnabled) || "",
      mailType: template.mailType.toUpperCase() || undefined,
      cc: template.cc || "",
      name: template.name
    }
    : {
      subject: "",
      htmlBody: "",
      metadata: undefined,
      sender: "",
      privateMetadata: undefined,
      text: "",
      isEnabled: "",
      mailType: undefined,
      cc: "",
      name: ""
    };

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
    ] 

  const handleSubmit = (data: FormData) => {
    const metadata = isMetadataModified ? data.metadata : undefined;
    const privateMetadata = isPrivateMetadataModified
      ? data.privateMetadata
      : undefined;

    return onSubmit({
      ...data,
      metadata,
      privateMetadata
    });
  };

  return (
    <Form onSubmit={handleSubmit} initial={initialData} confirmLeave>
      {({ data, change, submit, hasChanged }) => {
        const changeMetadata = makeMetadataChangeHandler(change);

        return (
          <Container>
            <AppHeader onBack={onBack}>
              {intl.formatMessage(sectionNames.templates)}
            </AppHeader>
            <PageHeader
              title={template ? template.sender : undefined}
            ></PageHeader>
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
              onCancel={onBack}
              onDelete={onDelete}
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
TemplateUpdatePage.displayName = "TemplateUpdatePage";
export default TemplateUpdatePage;