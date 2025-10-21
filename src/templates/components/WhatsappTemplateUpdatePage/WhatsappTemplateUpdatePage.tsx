import React from "react";
import { useIntl } from "react-intl";
import { ConfirmButtonTransitionState } from "../../../components/ConfirmButton";
import { WhatsappTemplateErrorFragment } from "../../../fragments/types/WhatsappTemplateErrorFragment";
import { TemplateWhatsappType } from "../../../types/globalTypes";
import { MetadataFormData } from "@saleor/components/Metadata/types";
import { SubmitPromise } from "@saleor/hooks/useForm";
import useMetadataChangeTrigger from "@saleor/utils/metadata/useMetadataChangeTrigger";
import { mapMetadataItemToInput } from "@saleor/utils/maps";
import RadioGroupFieldCard from "../../../components/RadioGroupFieldCard/RadioGroupFieldCard";
import Grid from "@saleor/components/Grid";
import Form from "@saleor/components/Form";
import Container from "@saleor/components/Container";
import AppHeader from "@saleor/components/AppHeader";
import { CardSpacer } from "@saleor/components/CardSpacer";
import PageHeader from "@saleor/components/PageHeader";
import Metadata from "@saleor/components/Metadata/Metadata";
import SaveButtonBar from "@saleor/components/SaveButtonBar";
import WhatsappTemplateDetails from "../WhatsappTemplateDetails/WhatsappTemplateDetails";
import { sectionNames } from "@saleor/intl";





export interface FormData extends MetadataFormData {
    templateContent: string;
    isEnabled: boolean;
    templateType: TemplateWhatsappType;
    name?: string;
  }
  
  export interface WhatsappTemplateUpdatePageProps {
    id: string;
    errors: WhatsappTemplateErrorFragment[];
    disabled: boolean;
    template: any;
    saveButtonBarState: ConfirmButtonTransitionState;
    onSubmit: (data: FormData) => SubmitPromise;
    onBack: () => void;
    onDelete: () => void;
  }
  
  export const WhatsappTemplateUpdatePage: React.FC<WhatsappTemplateUpdatePageProps> = ({
    id,
    template,
    disabled,
    errors,
    saveButtonBarState,
    onBack,
    onDelete,
    onSubmit
  }: WhatsappTemplateUpdatePageProps) => {

    const intl = useIntl();
    const {
    isMetadataModified,
    isPrivateMetadataModified,
    makeChangeHandler: makeMetadataChangeHandler
  } = useMetadataChangeTrigger();
  
  const initialData: FormData = template
    ? {
      metadata: template?.metadata?.map(mapMetadataItemToInput),
      privateMetadata: template?.privateMetadata?.map(mapMetadataItemToInput),
      templateContent: template.templateContent || "",
      isEnabled: String(template.isEnabled) || "",
      templateType: template.templateType.toUpperCase() || undefined,
      name: template.name
    }
    : {
      templateContent: "",
      metadata: undefined,
      privateMetadata: undefined,
      isEnabled: "",
      templateType: undefined,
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
        label: "Order Cancel Debit",
        value: TemplateWhatsappType.ORDER_CANCEL_DEBIT
      },
      {
        label: "Order Return Credit",
        value: TemplateWhatsappType.ORDER_RETURN_CREDIT,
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
  }  

WhatsappTemplateUpdatePage.displayName = "WhatsappTemplateUpdatePage";
export default WhatsappTemplateUpdatePage;