import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import TextField from "@material-ui/core/TextField";
import { makeStyles } from "@material-ui/core/styles";
import CardTitle from "../../../components/CardTitle";
import FormSpacer from "../../../components/FormSpacer";
import { commonMessages } from "../../../intl";
import React from "react";
import { useIntl } from "react-intl";

const useStyles = makeStyles(
  theme => {
    const input: React.CSSProperties = {
      padding: theme.spacing(0.5, 2)
    };
    return {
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
      },
      input: {
        ...input,
        "& textarea": {
          transition: "all 0.2s linear"
        }
      },
      inputLess: {
        ...input,
        "& textarea": {
          transition: "all 0.2s linear",
          height: "7.5rem !important"
        }
      },
      svgBtn: {
        padding: theme.spacing(0.75),
        "& svg": {
          fontSize: "1.25rem"
        }
      },
      more: {
        transform: "rotate(90deg)",
        transition: "all 0.2s linear"
      },
      less: {
        transform: "rotate(-90deg)",
        transition: "all 0.2s linear"
      },
      description: {
        display: "flex",
        // gap: "1rem"
      }
    };

  },
  { name: "AdminLogDetailsFormForm" }
);

export interface AdminLogDetailsFormProps {
  data: {
    apiName: string;
    actionPerformed: string;
    description: string;
  };
  disabled: boolean;
  // formErrors: any;
  onChange: (event: React.ChangeEvent<any>) => void;
}

const AdminLogDetailsFormForm: React.FC<AdminLogDetailsFormProps> = props => {
  const { disabled, data, onChange } = props;
  const intl = useIntl();
  const classes = useStyles(props);

  return (
    <Card>
      <CardTitle
        title={intl.formatMessage(commonMessages.generalInformations)}
      />
      <CardContent>
        <TextField
          label={intl.formatMessage({
            defaultMessage: "Api Name",
            description: "api name",
            id: "api_name"
          })}
          name="apiName"
          disabled={disabled}
          value={data && data.apiName}
          // onChange={onChange}
          // error={!!formErrors.apiName}
          // helperText={getProductErrorMessage(formErrors.apiName, intl)}
          fullWidth
        // required
        />
        <FormSpacer />
        <TextField
          label={intl.formatMessage({
            defaultMessage: "Action Performed",
            description: "action performed",
            id: "action_performed"
          })}
          name="actionPerformed"
          disabled={disabled}
          value={data && data.actionPerformed}
          // onChange={onChange}
          // error={!!formErrors.actionPerformed}
          // helperText={getProductErrorMessage(formErrors.actionPerformed, intl)}
          fullWidth
        // required
        />
        <FormSpacer />
        {/* <div className={classes.description}> */}
        <TextField
          label={intl.formatMessage({
            defaultMessage: "Description",
            description: "description",
            id: "description"
          })}
          // className={classes.description}
          multiline
          name="htmlBody"
          disabled={disabled}
          value={data && data.description}
          // onChange={onChange}
          // InputProps={{
          //   classes: {
          //     root: handleTextAreaClass()
          //   }
          // }}
          // error={!!formErrors.description}
          // helperText={getProductErrorMessage(formErrors.description, intl)}
          fullWidth
        // required
        />
        {/* {data.description.length > 400 && !showMore && (
            <IconButton
              className={classes.svgBtn}
              color="primary"
              onClick={handleShowOp}
            >
              <ArrowForwardIcon className={classes.more} />
            </IconButton>
          )}
          {data.description.length > 400 && showMore && (
            <IconButton
              className={classes.svgBtn}
              color="primary"
              onClick={handleShowOp}
            >
              <ArrowForwardIcon className={classes.less} />
            </IconButton>
          )} */}
        {/* </div> */}
      </CardContent>
    </Card>
  );
};
export default AdminLogDetailsFormForm;
