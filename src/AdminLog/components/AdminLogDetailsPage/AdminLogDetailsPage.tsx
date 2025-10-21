import AppHeader from "@saleor/components/AppHeader";
import { CardSpacer } from "@saleor/components/CardSpacer";
import Grid from "@saleor/components/Grid";
import Container from "@saleor/components/Container";
import Form from "@saleor/components/Form";
import Metadata from "@saleor/components/Metadata/Metadata";
import { MetadataFormData } from "@saleor/components/Metadata/types";
import PageHeader from "@saleor/components/PageHeader";
import { sectionNames } from "@saleor/intl";
import { mapMetadataItemToInput } from "@saleor/utils/maps";
import useMetadataChangeTrigger from "@saleor/utils/metadata/useMetadataChangeTrigger";
import React from "react";
import { useIntl } from "react-intl";
import AdminLogDetailsForm from "../AdminLogDetailsForm";
import { Card, CardContent, TextField } from "@material-ui/core";
// import { getFormErrors, getProductErrorMessage } from "@saleor/utils/errors";
import { getUserName, maybe, splitDateTime } from "../../../misc";
import CardTitle from "@saleor/components/CardTitle";

export interface FormData extends MetadataFormData {
  apiName: string;
  actionPerformed: string;
  description: string;
  userName: string;
  created: string;
  userEmail: string;
}

export interface AdminLogDetailsPageProps {
  id: string;
  // errors: EmailTemplateErrorFragment[];
  disabled: boolean;
  adminLog: any;
  // saveButtonBarState: ConfirmButtonTransitionState;
  // onSubmit: (data: FormData) => SubmitPromise;
  onBack: () => void;
  // onDelete: () => void;
}

export const AdminLogDetailsPage: React.FC<AdminLogDetailsPageProps> = ({
  id,
  adminLog,
  disabled,
  // errors,
  // saveButtonBarState,
  onBack,
  // onDelete,
  // onSubmit
}: AdminLogDetailsPageProps) => {
  const intl = useIntl();
  const {
    isMetadataModified,
    isPrivateMetadataModified,
    makeChangeHandler: makeMetadataChangeHandler
  } = useMetadataChangeTrigger();


  const initialData: FormData = adminLog
    ? {
      metadata: adminLog?.metadata?.map(mapMetadataItemToInput) || "",
      apiName: adminLog.apiName || "",
      privateMetadata: adminLog?.privateMetadata?.map(mapMetadataItemToInput) || "",
      actionPerformed: adminLog.actionPerformed || "",
      description: adminLog?.description || "",
      userName: getUserName(adminLog.user) || "",
      created: splitDateTime(adminLog.created)?.date || "",
      userEmail: adminLog.userEmail || ""
    }
    : {
      apiName: "",
      actionPerformed: "",
      metadata: undefined,
      description: "",
      privateMetadata: undefined,
      userName: "",
      created: "",
      userEmail: ""
    };

  return (
    <Form initial={initialData} confirmLeave>
      {({ data, change, submit, hasChanged }) => {
        const changeMetadata = makeMetadataChangeHandler(change);

        return (
          <Container>
            <AppHeader onBack={onBack}>
              {intl.formatMessage(sectionNames.adminLogs)}
            </AppHeader>
            <PageHeader
              title={maybe(() => data.apiName)}
            ></PageHeader>
            <Grid>
              <div>
                <AdminLogDetailsForm
                  data={data}
                  disabled={disabled}
                  // formErrors={formErrors}
                  onChange={change}
                />
                <CardSpacer />
                <Metadata data={data} onChange={changeMetadata} />
              </div>
              <div>
                <Card>
                  <CardTitle
                    title={intl.formatMessage({
                      defaultMessage: "Properties",
                      description: "card title",
                      id: "card_title"
                    })}
                  />
                  <CardContent>
                    <TextField
                      label={intl.formatMessage({
                        defaultMessage: "User Name",
                        description: "user name",
                        id: "user_name"
                      })}
                      name="userName"
                      disabled={disabled}
                      value={data && data.userName}
                      // onChange={change}
                      // error={!!formErrors.userName}
                      // helperText={getProductErrorMessage(formErrors.userName, intl)}
                      fullWidth
                    // required
                    />
                    <CardSpacer />
                    <TextField
                      label={intl.formatMessage({
                        defaultMessage: "Created on",
                        description: "created on date",
                        id: "created_on"
                      })}
                      name="created"
                      type="date"
                      fullWidth
                      value={data && data.created}
                      // onChange={({ target: { value } }) => {
                      //   setPublishedOn(value);
                      //   triggerChange();
                      // }}
                      // className={classes.date}
                      InputLabelProps={{
                        shrink: true
                      }}
                    />
                    <CardSpacer />
                    <TextField
                      label={intl.formatMessage({
                        defaultMessage: "User Email",
                        description: "user email",
                        id: "user_email"
                      })}
                      name="userEmail"
                      disabled={disabled}
                      value={data && data.userEmail}
                      // onChange={change}
                      // error={!!formErrors.userEmail}
                      // helperText={getProductErrorMessage(formErrors.userEmail, intl)}
                      fullWidth
                    // required
                    />
                  </CardContent>
                </Card>
              </div>
            </Grid>
            {/* <SaveButtonBar
              onCancel={onBack}
              onDelete={onDelete}
              onSave={submit}
              state={saveButtonBarState}
              disabled={disabled || !hasChanged}
            /> */}
          </Container>
        );
      }}
    </Form>
  );
};
AdminLogDetailsPage.displayName = "AdminLogDetailsPage";
export default AdminLogDetailsPage;
