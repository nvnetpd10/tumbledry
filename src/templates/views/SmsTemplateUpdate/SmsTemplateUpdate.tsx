import DialogContentText from "@material-ui/core/DialogContentText";
import ActionDialog from "@saleor/components/ActionDialog";
import NotFoundPage from "@saleor/components/NotFoundPage";
import { WindowTitle } from "@saleor/components/WindowTitle";
import useNavigator from "@saleor/hooks/useNavigator";
import useNotifier from "@saleor/hooks/useNotifier";
import { createPaginationState } from "@saleor/hooks/usePaginator";
import createDialogActionHandlers from "@saleor/utils/handlers/dialogActionHandlers";
import createMetadataUpdateHandlerV2 from "@saleor/utils/handlers/metadataUpdateHandler";
import {
  useMetadataUpdateV2,
  usePrivateMetadataUpdateV2
} from "@saleor/utils/metadata/updateMetadata";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";

import { PAGINATE_BY } from "../../../config";
import { maybe } from "../../../misc";
import { useSmsTemplateDetailsQuery } from "../../queries";
import { SmsTemplateUrlDialog, SmsTemplateUrlQueryParams, smsTemplateUrl, smstemplateListUrl } from "../../urls";
import { WhatsappTemplateDelete } from "../../types/WhatsappTemplateDelete";
import { UpdateWhatsappTemplate } from "../../types/UpdateWhatsappTemplate";
import { useSmsTemplateDeleteMutation, useSmsTemplateUpdateMutation } from "../../mutations";
import SmsTemplateUpdatePage, { FormData } from "../../components/SmsTemplateUpdatePage";
import { CategoryUrlQueryParams } from "../../../categories/urls";
import  getClientFromToken from "@saleor/hooks/clientFromLocalStorage";
export interface SmsTemplateUpdateProps {
    params: CategoryUrlQueryParams;
    id: string; 
  }

  export const SmsTemplateUpdate: React.FC<SmsTemplateUpdateProps> = ({
    id,
    params
  }) => {
    const navigate = useNavigator();
    const notify = useNotifier();
    const intl = useIntl();
    const [updateMetadata] = useMetadataUpdateV2({});
    const [updatePrivateMetadata] = usePrivateMetadataUpdateV2({});  
    const {clientId, encodedClientId }=getClientFromToken();
   
    const paginationState = createPaginationState(PAGINATE_BY, params);
    const { data, loading, refetch } = useSmsTemplateDetailsQuery({
      displayLoader: true,
      variables: { ...paginationState, id }
    });
    const template = data?.smsTemplate;
  
    if (template === null) {
      return <NotFoundPage onBack={() => navigate(smstemplateListUrl())} />;
    }

    const handleTemplateDelete = (data: WhatsappTemplateDelete) => {
        const errors = data?.smsTemplateDelete?.smsTemplateErrors;
        if (errors?.length === 0) {
          notify({
            status: "success",
            text: intl.formatMessage({
              defaultMessage: "Template deleted",
              id: "Template_Delete_success"
            })
          });
          navigate("/templates/?tab=SMS Templates");
        } else {
          notify({
            status: "error",
            text: intl.formatMessage({
              defaultMessage: errors[0]?.message,
              description: "Template Delete failed",
              id: "Template_Delete_failed"
            })
          });
        }

      };
    const [deleteTemplate, deleteResult] = useSmsTemplateDeleteMutation({
    onCompleted: handleTemplateDelete  
    });
    
    const handleTemplateUpdate = (data: UpdateWhatsappTemplate) => {  
        const errors = data?.smsTemplateUpdate?.smsTemplateErrors;        
        if (errors?.length > 0) {
          notify({
            status: "error",
            text: intl.formatMessage({
              defaultMessage: errors[0].message,
              description: "Template Update failed",
              id: "Template_Delete_failed"
            })
          });
          
        } else {
          notify({
            status: "success",
            text: intl.formatMessage({
              defaultMessage: "Saved Changes",
              id: "Template_Changes_saved"
            })
          });
          refetch();
        }
        
      };

    const [updateSmsTemplate, updateSmsResult] = useSmsTemplateUpdateMutation({
      onCompleted: handleTemplateUpdate
      });

  const [openModal, closeModal] = createDialogActionHandlers<
  SmsTemplateUrlDialog,
  SmsTemplateUrlQueryParams
  >(navigate, params => smsTemplateUrl(id, params), params);

  const handleUpdate = async (formData: FormData)=>{
     if (formData.templateContent.length === 0) {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "template content cannot be empty!",
          id: "htmlBody_empty"
        })
      });
    } 
    else {
        let result;
        try{
          result = await updateSmsTemplate({
            variables: {
              client: encodedClientId,
              id,
              input: {
                templateContent: formData.templateContent,
                templateType: formData.templateType,
                isEnabled: String(formData.isEnabled) === "true" ? true : false,
                name: formData.name
              }
            }
          });  
        } catch(err){
          
        }
        return result?.data?.smsTemplate;
      }
  }
  const handleSubmit = createMetadataUpdateHandlerV2(
    data?.smsTemplate,
    handleUpdate,
    variables => updateMetadata({ variables }),
    variables => updatePrivateMetadata({ variables })
  );
  return (
    <>
      <WindowTitle title={maybe(() => data?.smsTemplate?.name)} />
      <SmsTemplateUpdatePage
        id={id}
        template={maybe(() => data?.smsTemplate)}
        disabled={loading}
        errors={updateSmsResult.data?.smsTemplateUpdate?.errors || []}
        onBack={() => navigate("/templates/?tab=SMS Templates")}
        onDelete={() => openModal("delete")}
        onSubmit={handleSubmit}
        saveButtonBarState={updateSmsResult.status}
      />
      <ActionDialog
        confirmButtonState={deleteResult.status}
        onClose={closeModal}
        onConfirm={() => deleteTemplate({ variables: { id } })}
        open={params.action === "delete"}
        title={intl.formatMessage({
          defaultMessage: "Delete template",
          description: "dialog title",
          id: "delete_template"
        })}
        variant="delete"
      >
        <DialogContentText>
          <FormattedMessage
            defaultMessage="Are you sure you want to delete {templateName}?"
            id="warning"
            values={{
              templateName: (
                <strong>{maybe(() => data.smsTemplate.name, "...")}</strong>
              )
            }}
          />
        </DialogContentText>
      </ActionDialog>
    </>
  );

}

export default SmsTemplateUpdate;