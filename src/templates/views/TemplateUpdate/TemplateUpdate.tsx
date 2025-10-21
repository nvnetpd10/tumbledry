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

import { CategoryUrlQueryParams } from "../../../categories/urls";
import { PAGINATE_BY } from "../../../config";
import { maybe } from "../../../misc";
import TemplateUpdatePage, {
  FormData
} from "../../components/TemplateUpdatePage";
import {
  useTemplateDeleteMutation,
  useTemplateUpdateMutation
} from "../../mutations";
import { useTemplateDetailsQuery } from "../../queries";
import { TemplateDelete } from "../../types/TemplateDelete";
import { UpdateTemplate } from "../../types/UpdateTemplate";
import {
  templateListUrl,
  templateUrl,
  TemplateUrlDialog,
  TemplateUrlQueryParams
} from "../../urls";
import  getClientFromToken from "@saleor/hooks/clientFromLocalStorage";

export interface TemplateUpdateProps {
  params: CategoryUrlQueryParams;
  id: string; 
}

export const TemplateUpdate: React.FC<TemplateUpdateProps> = ({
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
  const { data, loading, refetch } = useTemplateDetailsQuery({
    displayLoader: true,
    variables: { ...paginationState, id }
  });

  const template = data?.emailTemplate;

  if (template === null) {
    return <NotFoundPage onBack={() => navigate(templateListUrl())} />;
  }

  const handleTemplateDelete = (data: TemplateDelete) => {
    const errors = data?.emailTemplateDelete?.errors;
    if (errors?.length === 0) {
      notify({
        status: "success",
        text: intl.formatMessage({
          defaultMessage: "Template deleted",
          id: "Template_Delete_success"
        })
      });
       navigate("/templates/?tab=Email Templates");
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

  const [deleteTemplate, deleteResult] = useTemplateDeleteMutation({
    onCompleted: handleTemplateDelete
  });

  const handleTemplateUpdate = (data: UpdateTemplate) => {
    const errors = data?.emailTemplateUpdate?.errors;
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

  const [updateTemplate, updateResult] = useTemplateUpdateMutation({
    onCompleted: handleTemplateUpdate
  });

  const [openModal, closeModal] = createDialogActionHandlers<
    TemplateUrlDialog,
    TemplateUrlQueryParams
  >(navigate, params => templateUrl(id, params), params);

  const handleUpdate = async (formData: FormData) => {
    if (formData.sender.length === 0) {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "sender field is required!",
          id: "sender_empty"
        })
      });
    } else if (formData.htmlBody.length === 0) {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Html Body cannot be empty!",
          id: "htmlBody_empty"
        })
      });
    } else if (formData.subject.length === 0) {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "subject field is required!",
          id: "subject_empty"
        })
      });
    } else {
      const result = await updateTemplate({
        variables: {
          client: encodedClientId,
          id,
          input: {
            htmlBody: formData.htmlBody,
            subject: formData.subject,
            text: formData.text,
            mailType: formData.mailType,
            sender: formData.sender,
            isEnabled: String(formData.isEnabled) === "true" ? true : false,
            cc: formData.cc,
            name: formData.name
          }
        }
      });
      return result?.data?.emailTemplateUpdate.errors;
    }
  };
  const handleSubmit = createMetadataUpdateHandlerV2(
    data?.emailTemplate,
    handleUpdate,
    variables => updateMetadata({ variables }),
    variables => updatePrivateMetadata({ variables })
  );

  return (
    <>
      <WindowTitle title={maybe(() => data?.emailTemplate?.sender)} />
      <TemplateUpdatePage
        id={id}
        template={maybe(() => data?.emailTemplate)}
        disabled={loading}
        errors={updateResult.data?.emailTemplateUpdate?.errors || []}
        onBack={() => navigate("/templates/?tab=Email Templates")}
        onDelete={() => openModal("delete")}
        onSubmit={handleSubmit}
        saveButtonBarState={updateResult.status}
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
                <strong>{maybe(() => data.emailTemplate.sender, "...")}</strong>
              )
            }}
          />
        </DialogContentText>
      </ActionDialog>
    </>
  );
};
export default TemplateUpdate;