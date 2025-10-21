import { CardContent, CircularProgress } from "@material-ui/core";
import Button from "@material-ui/core/Button";
import { makeStyles } from "@material-ui/core/styles";
import InfoIcon from "@material-ui/icons/Info";
import SingleSelectField from "../../../components/SingleSelectField";
import { AVATAR_MARGIN } from "../../../components/TableCellAvatar";
import useNotifier from "../../../hooks/useNotifier";
import { ImportInputTypeEnum } from "../../../types/globalTypes";
import React, { useRef, useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";

import csvOne from "../../../../assets/images/csvOne.svg";
import { useBulkProductTagsCSV } from "../../mutations";
import { disableDecoration } from "../UpdateImportSection";

const useStyles = makeStyles(
  theme => ({
    typeSelect: {
      maxWidth: "50%"
    },
    fileField: {
      display: "none"
    },
    sampleSelect: {
      maxWidth: "12rem",
      margin: "1rem 0 0 1rem"
    },
    uploadCsvSection: {
      borderStyle: "dashed",
      borderWidth: "2px",
      borderRadius: "0.5rem",
      margin: "1rem 0",
      minHeight: "15rem",
      display: "flex",
      alignItems: "center",
      flexDirection: "column",
      justifyContent: "center"
    },
    loader: {
      "& svg": {
        margin: 0
      }
    },
    templateSection: {
      padding: "1.5rem 0 !important"
    },
    templateHeading: {
      display: "flex",
      alignItems: "center",
      justifyContent: "flex-start"
    },
    colActions: {
      "&:last-child": {
        paddingRight: 0
      },
      width: 76 + theme.spacing(0.5)
    },
    colName: {
      paddingLeft: 0,
      width: "auto"
    },
    colNameLabel: {
      marginLeft: AVATAR_MARGIN
    },
    colPublished: {
      maxWidth: 200
    },
    colType: {
      maxWidth: 200
    },
    table: {
      tableLayout: "fixed"
    },
    tableRow: {
      cursor: "pointer"
    }
  }),
  { name: "UploadTagSection" }
);

const UploadTagSection: React.FC = props => {
  const intl = useIntl();
  const inputTypeChoices = [
    {
      label: intl.formatMessage({
        defaultMessage: "Upload Tag to Products",
        description: "product tags",
        id: "product_tags"
      }),
      value: ImportInputTypeEnum.PRODUCT_TAGS
    }
  ];
  const sampleChoices = [
    {
      label: (
        <a
          href="https://data.farziengineer.co/csv-formats/BulkUploadTags_updated.csv"
          style={disableDecoration}
        >
          Upload Tag to Products
        </a>
      ),
      value: "Upload Tag to Products"
    }
  ];
  const notify = useNotifier();
  const [type, setType] = React.useState(ImportInputTypeEnum.PRODUCT_TAGS);
  const [sample, setSample] = React.useState("Upload Tag to Products");
  const [loader, setLoader] = useState(false);
  const fileInput = useRef<any>(null);
  const classes = useStyles(props);
  const [uploadBulkTagsCSV] = useBulkProductTagsCSV({
    onError: error => {
      handleDisableLoader();
      notify({
        status: "error",
        text: error.message
      });
    },
    onCompleted: (data: any) => {
      handleDisableLoader();

      const response = data.addBulkTags;
      if (response.errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: response?.errors[0]?.message,
            description: "csv file error",
            id: "upload-failed"
          })
        });
      } else {
        notify({
          status: "success",
          text: response.message
        });
      }
    }
  });

  const handleClickCSVUpload = () => {
    fileInput.current.click();
  };
  const handleDisableLoader = () => {
    setLoader(false);
  };
  const handleTypeChange = event => {
    setType(event.target.value);
  };
  const handleSampleChange = event => {
    setSample(event.target.value);
  };
  const handleCsvUpload = async event => {
    setLoader(true);
    const file = event.target.files[0];
    if (type === ImportInputTypeEnum.PRODUCT_TAGS) {
      uploadBulkTagsCSV({
        variables: {
          csv: file
        }
      });
    }
    if (file) {
      event.target.value = "";
    }
  };
  return (
    <CardContent>
      <div className={classes.typeSelect}>
        <SingleSelectField
          choices={inputTypeChoices}
          label={intl.formatMessage({
            defaultMessage: "Select resource type",
            description: "select resource section",
            id: "type label"
          })}
          name="inputType"
          onChange={handleTypeChange}
          value={type}
        />
      </div>
      <CardContent className={classes.uploadCsvSection}>
        <input
          className={classes.fileField}
          id="fileUpload"
          onChange={handleCsvUpload}
          type="file"
          ref={fileInput}
        />
        <img src={csvOne} alt="csvicon" width={75} height={75} />
        <Button
          color={loader ? "secondary" : "primary"}
          variant="contained"
          data-test="upload csv"
          style={{ marginTop: "1rem", textTransform: "unset" }}
          onClick={handleClickCSVUpload}
        >
          {loader ? (
            <CircularProgress size={24} className={classes.loader} />
          ) : (
            <FormattedMessage
              defaultMessage="Choose a .csv file"
              description="button"
              id="choose csv file"
            />
          )}
        </Button>
      </CardContent>
      <CardContent className={classes.templateSection}>
        <div className={classes.templateHeading}>
          <InfoIcon color="primary" />
          <span style={{ margin: "0 0.5rem" }}>
            You can learn more about the required fields and other significant
            details
          </span>
        </div>
        <div className={classes.sampleSelect}>
          <SingleSelectField
            choices={sampleChoices}
            label={intl.formatMessage({
              defaultMessage: "Select sample template",
              description: "select sample list",
              id: "sample-list"
            })}
            name="inputType"
            onChange={handleSampleChange}
            value={sample}
          />
        </div>
      </CardContent>
    </CardContent>
  );
};

UploadTagSection.displayName = "UploadTagSection";
export default UploadTagSection;
