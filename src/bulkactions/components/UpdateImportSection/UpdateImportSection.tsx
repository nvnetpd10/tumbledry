import { CardContent, CircularProgress } from "@material-ui/core";
import Button from "@material-ui/core/Button";
import { makeStyles } from "@material-ui/core/styles";
import InfoIcon from "@material-ui/icons/Info";
import SingleSelectField from "@saleor/components/SingleSelectField";
import { AVATAR_MARGIN } from "@saleor/components/TableCellAvatar";
import useNotifier from "@saleor/hooks/useNotifier";
import { ImportInputTypeEnum } from "@saleor/types/globalTypes";
import React, { useRef, useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";

import csvOne from "../../../../assets/images/csvOne.svg";
import { ListActions, PageListProps, ReorderAction } from "../../../types";
import {
  useUpdateAttributeCSV,
  useUpdateCollectionCSV,
  useUpdateProductCSV,
  useUpdateProductVariantCSV,
  useUploadCollectionBannerCSV,
  useUploadCollectionCSV
} from "../../mutations";
import { CollectionDetails_collection } from "../../types/CollectionDetails";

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
  { name: "UpdateImportSection" }
);

export const disableDecoration = {
  textDecoration: "none",
  color: "inherit",
  width: "100%"
};
export interface UpdateImportSectionProps extends PageListProps, ListActions {
  collection: CollectionDetails_collection;
  collectionReorder: ReorderAction;
  onProductUnassign: (id: string, event: React.MouseEvent<any>) => void;
}

const UpdateImportSection: React.FC = props => {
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
    // {
    //   label: intl.formatMessage({
    //     defaultMessage: "Products",
    //     description: "products type",
    //     id: "products"
    //   }),
    //   value: ImportInputTypeEnum.PRODUCTS
    // },
    {
      label: intl.formatMessage({
        defaultMessage: "Update Meta of Product Variant",
        description: "product variants type",
        id: "variants"
      }),
      value: ImportInputTypeEnum.PRODUCT_VARIANTS
    },
    {
      label: intl.formatMessage({
        defaultMessage: "Update Meta of Collections",
        description: "collections type",
        id: "collections"
      }),
      value: ImportInputTypeEnum.COLLECTIONS
    },
    {
      label: intl.formatMessage({
        defaultMessage: "Update Attributes of Product",
        description: "attributes type",
        id: "attributes"
      }),
      value: ImportInputTypeEnum.ATTRIBUTES
    },
    {
      label: intl.formatMessage({
        defaultMessage: "Update Attributes of Product Variant",
        description: "attributes type",
        id: "attributes"
      }),
      value: ImportInputTypeEnum.ATTRIBUTES_PRODUCT_VARIANT
    },
    {
      label: intl.formatMessage({
        defaultMessage: "Add Collection to Products",
        description: "collection update type",
        id: "map_collections"
      }),
      value: ImportInputTypeEnum.ADD_COLLECTIONS
    },
    {
      label: intl.formatMessage({
        defaultMessage: "Add banner to collections",
        description: "collection banner upload",
        id: "map_collections_banner"
      }),
      value: ImportInputTypeEnum.COLLECTION_BANNER
    }
  ];

  const sampleChoices = [
    // {
    //   label: (
    //     <a
    //       href="https://data.farziengineer.co/products_meta.csv"
    //       style={disableDecoration}
    //     >
    //       {" "}
    //       Products
    //     </a>
    //   ),
    //   value: "product_sample"
    // },
    {
      label: (
        <a
          href="https://data.farziengineer.co/updateProductVariant.csv"
          style={disableDecoration}
        >
          {" "}
          Update Meta of Product Variant
        </a>
      ),
      value: "product_variant_sample"
    },
    {
      label: (
        <a
          href="https://data.farziengineer.co/collection_metadata.csv"
          style={disableDecoration}
        >
          {" "}
          Update Meta of Collections
        </a>
      ),
      value: "collection_sample"
    },
    {
      label: (
        <a
          href="https://data.farziengineer.co/attribute.csv"
          style={disableDecoration}
        >
          {" "}
          Update Attributes of Product
        </a>
      ),
      value: "attributes_sample"
    },
    {
      label: (
        <a
          href="https://data.farziengineer.co/updateAttributeOfProductVariant.csv"
          style={disableDecoration}
        >
          {" "}
          Update Attributes of Product Variant
        </a>
      ),
      value: "product_variant_attributes_sample"
    },
    {
      label: (
        <a
          href="https://data.farziengineer.co/csv-formats/add_collectionIDs_to_product_updated.csv"
          style={disableDecoration}
        >
          {" "}
          Add Collection to Products
        </a>
      ),
      value: "map_collection_sample"
    },
    {
      label: (
        <a
          href="https://data.farziengineer.co/update_collection_banner.csv"
          style={disableDecoration}
        >
          {" "}
          Add banner to collections
        </a>
      ),
      value: "map_collection_banner_sample"
    }
  ];
  const notify = useNotifier();
  const [type, setType] = React.useState(ImportInputTypeEnum.PRODUCT_VARIANTS);
  const [sample, setSample] = React.useState("product_variant_sample");
  const [loader, setLoader] = useState(false);
  const fileInput = useRef<any>(null);
  const classes = useStyles(props);

  const [uploadUpdateProductCsv] = useUpdateProductCSV({
    onError: error => {
      handleDisableLoader();
      notify({
        status: "error",
        text: error.message
      });
    },
    onCompleted: (data: any) => {
      const response = data.updateProductsMetadataCsv;
      handleDisableLoader();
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
  const [uploadUpdateProductVariantCsv] = useUpdateProductVariantCSV({
    onError: error => {
      handleDisableLoader();
      notify({
        status: "error",
        text: error.message
      });
    },
    onCompleted: (data: any) => {
      handleDisableLoader();
      const response = data.updateProductvariantMetadata;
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
  const [uploadUpdateCollectionCsv] = useUpdateCollectionCSV({
    onError: error => {
      handleDisableLoader();
      notify({
        status: "error",
        text: error.message
      });
    },
    onCompleted: (data: any) => {
      handleDisableLoader();
      const response = data.updateCollectionMetadata;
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

  const [uploadUpdateAttrubuteCsv] = useUpdateAttributeCSV({
    onError: error => {
      handleDisableLoader();
      notify({
        status: "error",
        text: error.message
      });
    },
    onCompleted: (data: any) => {
      handleDisableLoader();
      const response = data.updateProductCsv;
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

  const [uploadCollectionCsv] = useUploadCollectionCSV({
    onError: error => {
      handleDisableLoader();
      notify({
        status: "error",
        text: error.message
      });
    },
    onCompleted: (data: any) => {
      handleDisableLoader();
      const response = data.uploadCollectionidCsv;
      if (response?.collectionUpdateErrors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: response?.collectionUpdateErrors[0].message,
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

  const [uploadCollectionBannerCsv] = useUploadCollectionBannerCSV({
    onError: error => {
      handleDisableLoader();
      notify({
        status: "error",
        text: error.message
      });
    },
    onCompleted: (data: any) => {
      handleDisableLoader();
      const response = data.updateCollectionBanner;
      if (response?.updateCollectionBannerError?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: response?.updateCollectionBannerError[0].message,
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

  const handleDisableLoader = () => {
    setLoader(false);
  };
  const handleTypeChange = event => {
    setType(event.target.value);
  };
  const handleSampleChange = event => {
    setSample(event.target.value);
  };

  const handleClickCSVUpload = () => {
    fileInput.current.click();
  };

  const handleCsvUpload = async event => {
    setLoader(true);
    const file = event.target.files[0];
    if (type === ImportInputTypeEnum.PRODUCTS) {
      uploadUpdateProductCsv({
        variables: {
          csv: file
        }
      });
    }
    if (type === ImportInputTypeEnum.PRODUCT_VARIANTS) {
      uploadUpdateProductVariantCsv({
        variables: {
          csv: file
        }
      });
    }
    if (type === ImportInputTypeEnum.COLLECTIONS) {
      uploadUpdateCollectionCsv({
        variables: {
          csv: file
        }
      });
    }
    if (type === ImportInputTypeEnum.ATTRIBUTES) {
      uploadUpdateAttrubuteCsv({
        variables: {
          csv_file: file
        }
      });
    }
    if (type === ImportInputTypeEnum.ATTRIBUTES_PRODUCT_VARIANT) {
      uploadUpdateProductVariantCsv({
        variables: {
          csv: file
        }
      });
    }
    if (type === ImportInputTypeEnum.ADD_COLLECTIONS) {
      uploadCollectionCsv({
        variables: {
          csv_file: file
        }
      });
    }
    if (type === ImportInputTypeEnum.COLLECTION_BANNER) {
      uploadCollectionBannerCsv({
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
          // disabled={disabled || !canChangeType}
          // error={!!formErrors.inputType}
          // hint={getProductErrorMessage(formErrors.inputType, intl)}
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
            // disabled={disabled || !canChangeType}
            // error={!!formErrors.inputType}
            // hint={getProductErrorMessage(formErrors.inputType, intl)}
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

UpdateImportSection.displayName = "UpdateImportSection";
export default UpdateImportSection;
