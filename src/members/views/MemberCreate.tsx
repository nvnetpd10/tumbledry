import { WindowTitle } from "@saleor/components/WindowTitle";
import useNavigator from "@saleor/hooks/useNavigator";
import useNotifier from "@saleor/hooks/useNotifier";
import React from "react";
import { useIntl } from "react-intl";
import { usePluginDetailQuery } from "../../plugins/queries";

import MemberCreatePage, {
  MemberCreatePageFormData
} from "../components/MemberCreatePage/MemberCreatePage";
import { useCreateMemberMutation } from "../mutations";
import { memberListUrl } from "../urls";

export const MemberCreate: React.FC = () => {
  const navigate = useNavigator();
  const notify = useNotifier();
  const intl = useIntl();
  const { data: pluginData } = usePluginDetailQuery({
    displayLoader: true,
    variables: { id: "plugin.membership" }
  });

  const isTagActive = pluginData?.plugin?.active

  const [
    createMember,
    createMemberOpts
  ] = useCreateMemberMutation({
    onCompleted: data => {
      const errors = data?.createMembership?.membershipErrors;
      if (errors?.length === 0) {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Member Created",
            id: "Template_Creation_success"
          })
        });
        navigate(memberListUrl());
      } else {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0]?.message,
            description: "Member Creation failed",
            id: "Member_Creation_failed"
          })
        });
      }
    }
  });

  const handleCreate = (formData: MemberCreatePageFormData) => {
    if (!formData?.email) {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "email is required!",
          id: "sender_empty"
        })
      });
    } else if (!isTagActive) {
      notify({
        status: "error",
        text: "membership plugin is off"
      });
    } else {
      createMember({
        variables: {
          email: formData?.email
        }
      });
    }
  };

  return (
    <>
      <WindowTitle
        title={intl.formatMessage({
          defaultMessage: "Create Member",
          description: "window title",
          id: "window_title"
        })}
      />
      <MemberCreatePage
        errors={createMemberOpts.data?.createMembership.membershipErrors || []}
        onBack={() => navigate(memberListUrl())}
        disabled={createMemberOpts.loading}
        onSubmit={handleCreate}
        saveButtonBarState={createMemberOpts.status}
      />
    </>
  );
};
export default MemberCreate;
