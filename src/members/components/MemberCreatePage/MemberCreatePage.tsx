import AppHeader from "@saleor/components/AppHeader";
import { ConfirmButtonTransitionState } from "@saleor/components/ConfirmButton";
import { Container } from "@saleor/components/Container";
import Form from "@saleor/components/Form";
import PageHeader from "@saleor/components/PageHeader";
import SaveButtonBar from "@saleor/components/SaveButtonBar";
import { sectionNames } from "@saleor/intl";
import React from "react";
import { useIntl } from "react-intl";
import { EmailTemplateErrorFragment } from "../../../fragments/types/EmailTemplateErrorFragment";
import MemberDetailsForm from "../MemberDetailsForm";

export interface MemberCreatePageFormData {
  email: string;
}

export interface MemberCreatePageProps {
  disabled: boolean;
  errors: EmailTemplateErrorFragment[];
  saveButtonBarState: ConfirmButtonTransitionState;
  onBack: () => void;
  onSubmit: (data: MemberCreatePageFormData) => void;
}

const initialForm: MemberCreatePageFormData = {
  email: ""
};

const MemberCreatePage: React.FC<MemberCreatePageProps> = ({
  disabled,
  errors,
  saveButtonBarState,
  onBack,
  onSubmit
}: MemberCreatePageProps) => {

  const intl = useIntl();

  return (
    <Form initial={initialForm} onSubmit={onSubmit}>
      {({ change, data, hasChanged, submit }) => {

        return (
          <Container>
            <AppHeader onBack={onBack}>
              {intl.formatMessage(sectionNames.members)}
            </AppHeader>
            <PageHeader
              title={intl.formatMessage({
                defaultMessage: "Create Member",
                description: "page header",
                id: "create_member"
              })}
            />
            <div>
              <MemberDetailsForm
                disabled={disabled}
                data={data}
                onChange={change}
                errors={errors}
              />
              <SaveButtonBar
                onCancel={onBack}
                onSave={submit}
                state={saveButtonBarState}
                disabled={disabled || !hasChanged}
              />
            </div>
          </Container>
        );
      }}
    </Form>
  );
};
MemberCreatePage.displayName = "MemberCreatePage";
export default MemberCreatePage;
