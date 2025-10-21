import { WindowTitle } from "@saleor/components/WindowTitle";
import useNavigator from "@saleor/hooks/useNavigator";
import useNotifier from "@saleor/hooks/useNotifier";
import { commonMessages } from "@saleor/intl";
import createMetadataCreateHandler from "@saleor/utils/handlers/metadataCreateHandler";
import {
  useMetadataUpdateV2,
  usePrivateMetadataUpdateV2
} from "@saleor/utils/metadata/updateMetadata";
import React from "react";
import { useIntl } from "react-intl";

import TemplateCreatePage, {
  TemplateCreatePageFormData
} from "../components/TemplateCreatePage/TemplateCreatePage";
import { useCreatingTemplateMutation, useTemplateCreateMutation } from "../mutations";
import { templateListUrl, templateUrl } from "../urls";
// import { parseJwt } from "../../auth/utils";
import { parseJwt } from "@saleor/auth/utils";
import createMetadataCreateHandlerV2 from "../../utils/handlers/metadataCreateHandler";

export const TemplateCreate: React.FC = () => {
  const navigate = useNavigator();
  const notify = useNotifier();
  const intl = useIntl();
  const [updateMetadata] = useMetadataUpdateV2({});
  const [updatePrivateMetadata] = usePrivateMetadataUpdateV2({});

  const token = localStorage.getItem("auth");
  const tokenid = parseJwt(token)?.client_id
  const x = "Client:" + tokenid;
  const getId = btoa(x);

  const [
    emailTemplateCreate,
    emailTemplateCreateOpts
  ] = useCreatingTemplateMutation({
    onCompleted: data => {
      const errors = data?.emailTemplateCreate?.emailTemplateErrors;
      if (errors?.length === 0) {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Template Created",
            id: "Template_Creation_success"
          })
        });
        navigate("/templates/?tab=Email Templates");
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

  const handleCreate = async (formData: TemplateCreatePageFormData) => {
    console.log("Sender", formData.sender);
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
      const result = await emailTemplateCreate({
        variables: {
          client: getId ,
          input: {
            htmlBody: formData?.htmlBody,
            subject: formData?.subject,
            text: formData?.text,
            mailType: formData?.mailType,
            isEnabled: Boolean(formData?.isEnabled),
            sender: formData?.sender,
            cc: formData?.cc,
            name: formData?.name
          }
        }
      });
      return result?.data?.emailTemplateCreate?.emailTemplate?.id || null;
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
      <TemplateCreatePage
        errors={emailTemplateCreateOpts.data?.emailTemplateCreate.errors || []}
        onBack={ () => navigate("/templates/?tab=Email Templates")}
        disabled={emailTemplateCreateOpts.loading}
        onSubmit={handleSubmit}
        saveButtonBarState={emailTemplateCreateOpts.status}
      />
    </>
  );
};
export default TemplateCreate;