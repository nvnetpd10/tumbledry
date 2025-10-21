import TextField from "@material-ui/core/TextField";
import { makeStyles } from "@material-ui/core/styles";
import CardTitle from "../../../components/CardTitle";
import FormSpacer from "../../../components/FormSpacer";
import { commonMessages } from "../../../intl";
import { getFormErrors, getProductErrorMessage } from "../../../utils/errors";
import React from "react";
import { useIntl } from "react-intl";
import { WhatsappTemplateErrorFragment } from "../../../fragments/types/WhatsappTemplateErrorFragment";
import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";


const useStyles = makeStyles(
    {
      textField: {
        "& > div": {
          paddingRight: 0,
          paddingBottom: 0
        }
      },
      htmlBody: {
        "& > div": {
          paddingRight: 0,
          paddingBottom: 0,
          minHeight: "100px"
        }
      }
    },
    { name: "TemplateDetails" }
  );
  
  
export interface WhatsappTemplateDetailsProps {
    data: {
      templateContent: string;
      name:string;
    };
    disabled: boolean;
    errors: WhatsappTemplateErrorFragment[];
    onChange: (event: React.ChangeEvent<any>) => void;
  }
  
  const WhatsappTemplateDetails: React.FC<WhatsappTemplateDetailsProps> = props => {
    const { disabled, data, onChange, errors } = props;
    const intl = useIntl();
    const classes = useStyles(props);
  
    const formErrors = getFormErrors(
      ["name", "templateContent"],
      errors
    );

    return (
        <Card>
          <CardTitle
            title={intl.formatMessage(commonMessages.generalInformations)}
          />
          <CardContent>
          <TextField
              label={intl.formatMessage({
                defaultMessage: "Name",
                description: "template name",
                id: "template_name"
              })}
              inputProps={{
                "data-clarity-unmask": true
              }}
              name="name"
              disabled={disabled}
              value={data && data.name}
              onChange={onChange}
              error={!!formErrors.name}
              helperText={getProductErrorMessage(formErrors.name, intl)}
              fullWidth
              required
            />
            <FormSpacer />
            {/* <TextField
              label={intl.formatMessage({
                defaultMessage: "Sender",
                description: "template sender",
                id: "template_sender"
              })}
              inputProps={{
                "data-clarity-unmask": true
              }}
              name="sender"
              disabled={disabled}
              value={data && data.sender}
              onChange={onChange}
              error={!!formErrors.sender}
              helperText={getProductErrorMessage(formErrors.sender, intl)}
              fullWidth
              required
            />
            <FormSpacer /> */}
            <TextField
              label={intl.formatMessage({
                defaultMessage: "Template Content",
                description: "template content",
                id: "html_body"
              })}
              className={classes.htmlBody}
              multiline
              name="templateContent"
              disabled={disabled}
              value={data && data.templateContent}
              onChange={onChange}
              error={!!formErrors.templateContent}
              helperText={getProductErrorMessage(formErrors.templateContent, intl)}
              fullWidth
              required
            />
            {/* <FormSpacer />
            <TextField
              label={intl.formatMessage({
                defaultMessage: "Subject",
                description: "template subject",
                id: "template_subject"
              })}
              name="subject"
              disabled={disabled}
              value={data && data.subject}
              onChange={onChange}
              error={!!formErrors.subject}
              helperText={getProductErrorMessage(formErrors.subject, intl)}
              fullWidth
              required
            /> */}
            <FormSpacer />
            {/* <TextField
              label={intl.formatMessage({
                defaultMessage: "Text",
                description: "template text",
                id: "template_text"
              })}
              className={classes.textField}
              multiline
              name="text"
              disabled={disabled}
              value={data && data.text}
              onChange={onChange}
              error={!!formErrors.text}
              helperText={getProductErrorMessage(formErrors.text, intl)}
              fullWidth
            /> */}
            {/* <FormSpacer /> */}
            {/* <TextField
              label={intl.formatMessage({
                defaultMessage: "Carbon Copy",
                description: "template cc",
                id: "template_cc"
              })}
              name="cc"
              disabled={disabled}
              value={data && data.cc}
              onChange={onChange}
              error={!!formErrors.cc}
              helperText={getProductErrorMessage(formErrors.cc, intl)}
              fullWidth
            /> */}
          </CardContent>
        </Card>
      );
    }  

export default WhatsappTemplateDetails;
