import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import TextField from "@material-ui/core/TextField";
import CardTitle from "@saleor/components/CardTitle";
import FormSpacer from "@saleor/components/FormSpacer";
import { ShopErrorFragment } from "@saleor/fragments/types/ShopErrorFragment";
import { commonMessages } from "@saleor/intl";
import { getFormErrors } from "@saleor/utils/errors";
import getShopErrorMessage from "@saleor/utils/errors/shop";
import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import { FormattedMessage, useIntl } from "react-intl";

import { SiteSettingsPageFormData, SiteTitleMetaDescription } from "../SiteSettingsPage";



const useStyles = makeStyles(
  theme => ({
    addressBar: {
      color: "#006621",
      fontSize: "13px",
      lineHeight: "16px",
      marginBottom: "2px",
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap"
    },
    container: {
      width: "100%"
    },
    descriptionBar: {
      color: "#545454",
      fontSize: "13px",
      lineHeight: "18px",
      overflowWrap: "break-word"
    },
    helperText: {
      marginBottom: theme.spacing(3)
    },
    label: {
      flex: 1
    },
    labelContainer: {
      "& span": {
        paddingRight: 30
      },
      display: "flex"
    },
    preview: {
      minHeight: theme.spacing(10)
    },
    title: {
      padding: 0
    },
    titleBar: {
      color: "#1a0dab",
      fontSize: "18px",
      lineHeight: "21px",
      overflowWrap: "break-word",
      textDecoration: "none",
      wordWrap: "break-word"
    },
    seoTitle: {
      color: "#1a0dab"
    }
  }),
  { name: "SiteSettingsTitleMetaDescription" }
);
interface SiteSettingsTitleMetaDescriptionProps {
  data: SiteSettingsPageFormData & SiteTitleMetaDescription;
  errors: ShopErrorFragment[];
  disabled: boolean;
  onChange: (event: React.ChangeEvent<any>) => void;
}

const maxTitleLength = 70;
const maxDescriptionLength = 320;

const SiteSettingsTitleMetaDescription: React.FC<SiteSettingsTitleMetaDescriptionProps> = (props) => {
  const {
    data,
    disabled,
    errors,
    onChange
  } = props;
  
  const classes = useStyles(props);
  const intl = useIntl();

  // const formErrors = getFormErrors(["name", "domain", "description", ], errors);

  return (
    <Card>
      <CardTitle
        title={ <FormattedMessage
          defaultMessage="Title and Meta Description"
          description="section header"
        />}
      />
      <CardContent>
        <TextField
          disabled={disabled}
          // error={!!formErrors.name}
          fullWidth
          name="siteTitle"
          label={
          <div className={classes.labelContainer}>
          <div className={classes.label}>
            <FormattedMessage defaultMessage="Homepage Title" />
          </div>
          {data?.siteTitle?.length > 0 && (
            <span>
              <FormattedMessage
                defaultMessage="{numberOfCharacters} of {maxCharacters} characters"
                description="character limit"
                values={{
                  maxCharacters: maxTitleLength,
                  numberOfCharacters: data?.siteTitle?.length
                }}
              />
            </span>
          )}
        </div>
        }
          // helperText={
          //   intl.formatMessage({
          //     defaultMessage:
          //       "Your Store's Homepage Title"
          //   })
          // }
          value={data?.siteTitle}
          onChange={onChange}
          key="siteTitle"
          InputProps={{
            inputProps:{
              maxLength: maxTitleLength
            }
          }}
        />
        <FormSpacer />
        <TextField
          disabled={disabled}
          // error={!!formErrors}
          fullWidth
          name="siteDescription"
          label={
          <div className={classes.labelContainer}>
          <div className={classes.label}>
            <FormattedMessage defaultMessage="Homepage Meta Description" />
          </div>
          {data?.siteDescription?.length > 0 && (
            <span>
              <FormattedMessage
                defaultMessage="{numberOfCharacters} of {maxCharacters} characters"
                description="character limit"
                values={{
                  maxCharacters: maxDescriptionLength,
                  numberOfCharacters: data?.siteDescription?.length
                }}
              />
            </span>
          )}
        </div>
        }
          // helperText={
          //   intl.formatMessage({
          //     defaultMessage:
          //       "Your Store's Description"
          //   })
          // }
          value={data?.siteDescription}
          onChange={onChange}
          key="siteDescription"
          multiline
          minRows={6}
          InputProps={{
            inputProps:{
              maxLength: maxDescriptionLength
            }
          }}
        />
      </CardContent>
    </Card>
  );
};
SiteSettingsTitleMetaDescription.displayName = "SiteSettingsTitleMetaDescription";
export default SiteSettingsTitleMetaDescription;
