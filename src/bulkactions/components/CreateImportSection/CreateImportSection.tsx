import { CardContent, CircularProgress } from "@material-ui/core";
import Button from "@material-ui/core/Button";
import { makeStyles } from "@material-ui/core/styles";
import InfoIcon from "@material-ui/icons/Info";
import SingleSelectField from "@saleor/components/SingleSelectField";
import { AVATAR_MARGIN } from "@saleor/components/TableCellAvatar";
import {
  useCreateProductCSV,
  useCreateProductVariantCSV
} from "@saleor/guide/mutation";
import useNotifier from "@saleor/hooks/useNotifier";
import { ImportInputTypeEnum } from "@saleor/types/globalTypes";
import React, { useRef, useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";

import csvOne from "../../../../assets/images/csvOne.svg";
import { ListActions, PageListProps, ReorderAction } from "../../../types";
import { CollectionDetails_collection } from "../../types/CollectionDetails";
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
      // borderColor: "primary",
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
  { name: "CreateImportSection" }
);

export interface CreateImportSectionProps extends PageListProps, ListActions {
  collection: CollectionDetails_collection;
  collectionReorder: ReorderAction;
  onProductUnassign: (id: string, event: React.MouseEvent<any>) => void;
}

// const numberOfColumns = 5;

const CreateImportSection: React.FC = props => {
  // const {
  //   collection,
  //   disabled,
  //   onAdd,
  //   onNextPage,
  //   onPreviousPage,
  //   onProductUnassign,
  //   collectionReorder,
  //   onRowClick,
  //   pageInfo,
  //   isChecked,
  //   selected,
  //   toggle,
  //   toggleAll,
  //   toolbar
  // } = props;

  const intl = useIntl();
  const inputTypeChoices = [
    {
      label: intl.formatMessage({
        defaultMessage: "Create Product",
        description: "products type",
        id: "products"
      }),
      value: ImportInputTypeEnum.PRODUCTS
    },
    {
      label: intl.formatMessage({
        defaultMessage: "Create Product Variant",
        description: "product variants type",
        id: "variants"
      }),
      value: ImportInputTypeEnum.PRODUCT_VARIANTS
    }
    // {
    //   label: intl.formatMessage({
    //     defaultMessage: "Collections",
    //     description: "collections type",
    //     id: "collections"
    //   }),
    //   value: ImportInputTypeEnum.COLLECTIONS
    // }
  ];
  const sampleChoices = [
    {
      label: (
        <a
          href="https://data.farziengineer.co/csv-formats/createProduct.csv"
          style={disableDecoration}
        >
          {" "}
          Create Product
        </a>
      ),
      value: "product_sample"
    },
    {
      label: (
        <a
          href="https://data.farziengineer.co/createProductVariant.csv"
          style={disableDecoration}
        >
          {" "}
          Create Product Variant
        </a>
      ),
      value: "product_variant_sample"
    }
  ];
  const notify = useNotifier();
  const [type, setType] = React.useState(ImportInputTypeEnum.PRODUCTS);
  const [sample, setSample] = React.useState("product_sample");
  const [loader, setLoader] = useState(false);
  const fileInput = useRef<any>(null);
  const classes = useStyles(props);
  const [uploadCreateProductCSV] = useCreateProductCSV({
    onError: error => {
      handleDisableLoader();
      notify({
        status: "error",
        text: error.message
      });
    },
    onCompleted: (data: any) => {
      handleDisableLoader();

      const response = data.createProductCsv;
      if (response.errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "Upload failed! ",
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
  const [uploadCreateProductVariantCSV] = useCreateProductVariantCSV({
    onError: error => {
      handleDisableLoader();
      notify({
        status: "error",
        text: error.message
      });
    },
    onCompleted: (data: any) => {
      handleDisableLoader();

      const response = data.createProductVariantCsv;
      if (response.errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "Upload failed! ",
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
  // console.log("this is collection", collection);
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
    if (type === ImportInputTypeEnum.PRODUCTS) {
      uploadCreateProductCSV({
        variables: {
          csv: file
        }
      });
    }
    if (type === ImportInputTypeEnum.PRODUCT_VARIANTS) {
      uploadCreateProductVariantCSV({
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
          {/* <a href="#">here</a> */}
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

CreateImportSection.displayName = "CreateImportSection";
export default CreateImportSection;
