import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import CardTitle from "@saleor/components/CardTitle";
import FormSpacer from "@saleor/components/FormSpacer";
import RichTextEditor from "@saleor/components/RichTextEditor";
import { PageErrorFragment } from "@saleor/fragments/types/PageErrorFragment";
import { commonMessages } from "@saleor/intl";
import { getFormErrors } from "@saleor/utils/errors";
import getPageErrorMessage from "@saleor/utils/errors/page";
import React, { useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";
import { useMetadataUpdate } from "@saleor/utils/metadata/updateMetadata";
import useNotifier from "../../../hooks/useNotifier";
import ControlledSwitch from "@saleor/components/ControlledSwitch";
import { getMetaDataValue, maybe } from "../../../misc";
import { PageDetails_page } from "../../types/PageDetails";
import { PageDetailsPageFormData } from "../PageDetailsPage";
import { Button, Tooltip, Typography } from "@material-ui/core";
import InfoIcon from "@material-ui/icons/Info";

export interface PageInfoProps {
  data: PageDetailsPageFormData;
  disabled: boolean;
  errors: PageErrorFragment[];
  page: PageDetails_page;
  onChange: (event: React.ChangeEvent<any>) => void;
  showScript: boolean;
}

const useStyles = makeStyles(
  theme => ({
    root: {
      overflow: "visible"
    },
    textField: {
      "& > div": {
        paddingRight: 0,
        paddingBottom: 0
      }
    },
    item: {
      "&:not(:last-child)": {
        marginBottom: theme.spacing(3)
      },
      alignItems: "center",
      display: "flex",
      justifyContent: "flex-start"
    },
    toggle: {
      display: "flex",
      alignItems: "center"
    },
    addbtn: {
      marginLeft: theme.spacing(3)
    }
  }),
  { name: "PageInfo" }
);

const PageInfo: React.FC<PageInfoProps> = props => {
  const { data, disabled, errors, page, onChange, showScript } = props;

  const scriptMeta = page?.metadata;
  const initialScript =
    scriptMeta && getMetaDataValue(scriptMeta, "html_content");

  const classes = useStyles(props);
  const intl = useIntl();

  const notify = useNotifier();

  const [code, setCode] = useState(initialScript);
  const [checkToggle, setCheckToggle] = useState(false);

  const [updateMetadata] = useMetadataUpdate({
    onCompleted: (data: any) => {
      const errors = data?.updatePrivateMetadata?.errors;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "update metaDta error",
            id: "update_metaDta_failed"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Html added successfully",
            description: "script added",
            id: "script_added"
          })
        });
      }
    }
  });

  const scriptHandler = () => {
    if (code?.length) {
      if (checkToggle) {
        updateMetadata({
          variables: {
            id: page?.id,
            input: [{ key: "html_content", value: code }],
            keysToDelete: []
          }
        });
      }
    } else {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Cannot add empty script!",
          description: "empty script error",
          id: "empty_script_failed"
        })
      });
    }
  };

  const formErrors = getFormErrors(["title", "contentJson", "script"], errors);

  return (
    <Card className={classes.root}>
      <CardTitle
        title={intl.formatMessage(commonMessages.generalInformations)}
      />
      <CardContent>
        <TextField
          disabled={disabled}
          error={!!formErrors.title}
          fullWidth
          helperText={getPageErrorMessage(formErrors.title, intl)}
          label={intl.formatMessage({
            defaultMessage: "Title",
            description: "page title"
          })}
          name={"title" as keyof PageDetailsPageFormData}
          value={data.title}
          onChange={onChange}
        />
        <FormSpacer />
        {checkToggle ? (
          <TextField
            disabled={disabled}
            className={classes.textField}
            error={!!formErrors.script}
            fullWidth
            helperText={getPageErrorMessage(formErrors.script, intl)}
            label={intl.formatMessage({
              defaultMessage: "Script",
              description: "Script",
              id: "script"
            })}
            multiline
            name={"script" as keyof PageDetailsPageFormData}
            value={code}
            onChange={e => setCode(e.target.value)}
          />
        ) : (
          <RichTextEditor
            disabled={disabled}
            error={!!formErrors.contentJson}
            helperText={getPageErrorMessage(formErrors.contentJson, intl)}
            initial={maybe(() => JSON.parse(page.contentJson))}
            label={intl.formatMessage({
              defaultMessage: "Content",
              description: "page content"
            })}
            name={"content" as keyof PageDetailsPageFormData}
            onChange={onChange}
          />
        )}
        <FormSpacer />
        {showScript && (
          <div className={classes.item}>
            <ControlledSwitch
              name="html-code-block"
              label="View html"
              checked={checkToggle}
              onChange={e => {
                setCheckToggle(e.target.value);
              }}
              disabled={disabled}
            />
            <Tooltip
              title={
                <Typography variant="body2">Add html to metadata</Typography>
              }
            >
              <InfoIcon />
            </Tooltip>
            {checkToggle && (
              <Button
                color="primary"
                variant="text"
                onClick={scriptHandler}
                className={classes.addbtn}
              >
                <FormattedMessage
                  defaultMessage="Add Html"
                  description="button"
                  id="button"
                />
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
PageInfo.displayName = "PageInfo";
export default PageInfo;
