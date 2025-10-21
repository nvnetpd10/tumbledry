import { WindowTitle } from "@saleor/components/WindowTitle";
import useNavigator from "@saleor/hooks/useNavigator";
import useNotifier from "@saleor/hooks/useNotifier";
import  getClientFromToken from "@saleor/hooks/clientFromLocalStorage"
import { useIntl } from "react-intl";
import {
    useMetadataUpdateV2,
    usePrivateMetadataUpdateV2
  } from "@saleor/utils/metadata/updateMetadata";
  import React from "react";
import { useCreatingSmsTemplateMutation } from "../../mutations";
import { smsTemplateUrl } from "../../urls";
import createMetadataCreateHandlerV2 from "@saleor/utils/handlers/metadataCreateHandler";
import SmsTemplateCreatePage, {SmsTemplateCreatePageFormData} from "../../components/CreateSMSTemplates/CreateSMSTemplates";
export const SmsTemplateCreate: React.FC = () => {
    const navigate = useNavigator();
    const notify = useNotifier();
    const intl = useIntl();
    const [updateMetadata] = useMetadataUpdateV2({});
    const [updatePrivateMetadata] = usePrivateMetadataUpdateV2({});

    const {clientId, encodedClientId }=getClientFromToken();
    
    
  const [
    whatsappTemplateCreate,
    smsTemplateCreateOpts
  ] = useCreatingSmsTemplateMutation({
    onCompleted: data => {
      const errors = data?.smsTemplateCreate?.smsTemplateErrors;
      if (errors?.length === 0) {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Template Created",
            id: "Template_Creation_success"
          })
        });
        navigate("/templates/?tab=SMS Templates");
      } else {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0]?.message,
            description: "Template Creation failed",
            id: "Template_Creation_failed"
          })
        });
      }
    }
  });
  const handleCreate = async (formData: SmsTemplateCreatePageFormData) => {
  if (formData.templateContent.length === 0) {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "template content cannot be empty!",
          id: "htmlBody_empty"
        })
      });
    }  else {
      const result = await whatsappTemplateCreate({
        variables: {
          client: encodedClientId ,
          input: {
            templateContent: formData?.templateContent,
            templateType: formData?.templateType,
            isEnabled: Boolean(formData?.isEnabled),
            name: formData?.name
          }
        }
      });
      return result?.data?.whatsappTemplateCreate?.whatsappTemplate?.id || null;
    }
  };
  const handleSubmit = createMetadataCreateHandlerV2(
    handleCreate,
    updateMetadata,
    updatePrivateMetadata
  );

 
  return (
    <>
      <WindowTitle
        title={intl.formatMessage({
          defaultMessage: "Create template",
          description: "window title",
          id: "window_title"
        })}
      />
      <SmsTemplateCreatePage
        errors={smsTemplateCreateOpts.data?.smsTemplateCreate.errors || []}
        onBack={() => navigate("/templates/?tab=SMS Templates")}
        disabled={smsTemplateCreateOpts.loading}
        onSubmit={handleSubmit}
        saveButtonBarState={smsTemplateCreateOpts.status}
      />
    </>
  );
}
export default SmsTemplateCreate;