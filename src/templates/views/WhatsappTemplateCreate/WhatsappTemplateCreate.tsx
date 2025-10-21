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
import { useCreatingWhatsappTemplateMutation } from "../../mutations";
import { whatsappTemplateUrl, whatsapptemplateListUrl } from "../../urls";
import WhatsappTemplateCreatePage, { WhatsappTemplateCreatePageFormData } from "../../components/CreateWhatsappTemplates/CreateWhatsappTemplates";
import createMetadataCreateHandlerV2 from "@saleor/utils/handlers/metadataCreateHandler";
export const WhatsappTemplateCreate: React.FC = () => {
    const navigate = useNavigator();
    const notify = useNotifier();
    const intl = useIntl();
    const [updateMetadata] = useMetadataUpdateV2({});
    const [updatePrivateMetadata] = usePrivateMetadataUpdateV2({});

    const {clientId, encodedClientId }=getClientFromToken();
    
    
  const [
    whatsappTemplateCreate,
    whatsppTemplateCreateOpts
  ] = useCreatingWhatsappTemplateMutation({
    onCompleted: data => {
      const errors = data?.whatsappTemplateCreate?.whatsappTemplateErrors;
      if (errors?.length === 0) {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Template Created",
            id: "Template_Creation_success"
          })
        });
        navigate("/templates/?tab=Whatsapp Templates");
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
  const handleCreate = async (formData: WhatsappTemplateCreatePageFormData) => {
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
      <WhatsappTemplateCreatePage
        errors={whatsppTemplateCreateOpts.data?.whatsappTemplateCreate.errors || []}
        onBack={() => navigate("/templates/?tab=Whatsapp Templates")}
        disabled={whatsppTemplateCreateOpts.loading}
        onSubmit={handleSubmit}
        saveButtonBarState={whatsppTemplateCreateOpts.status}
      />
    </>
  );
}
export default WhatsappTemplateCreate;