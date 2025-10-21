// import { withStyles } from "@material-ui/core/styles";
// import MuiAccordion from "@material-ui/core/Accordion";
// import MuiAccordionSummary from "@material-ui/core/AccordionSummary";
// import MuiAccordionDetails from "@material-ui/core/AccordionDetails";
import { Button, CircularProgress, makeStyles } from "@material-ui/core";
import Typography from "@material-ui/core/Typography";
import {
  useCreateProductCSV,
  useCreateProductVariantCSV
} from "@saleor/guide/mutation";
import useNotifier from "@saleor/hooks/useNotifier";
import React, { useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";
import { Link } from "react-router-dom";

import ButtonLink from "../Button/Button";
import FormSpacer from "../FormSpacer";

// import "./button.css";
// import { createStyles, makeStyles, Theme } from "@material-ui/core/styles";
// import Button from "@material-ui/core/Button";
const useStyles = makeStyles(
  theme => ({
    columnPicker: {
      margin: theme.spacing(0, 3)
    },
    fileField: {
      display: "none"
    },
    container: {
      padding: "1rem"
    },
    heading: {
      fontSize: "1.5rem"
    },
    Catalogue: {
      fontSize: "1rem",
      marginBottom: "0.5rem"
    },
    btn: {
      display: "flex",
      width: "11rem"
    },
    paddingLeft: {
      paddingLeft: "0.75rem"
    },
    colSpinner: {
      "& svg": {
        textAlign: "right",
        margin: "0"
      }
    }
  }),
  { name: "AccordionGuide" }
);
// const useStyles = makeStyles((theme: Theme) =>
//   createStyles({
//     root: {
//       '& > *': {
//         margin: theme.spacing(1),
//       },
//     },
//   }),
// );

// export default function OutlinedButtons() {
//   const classes = useStyles();

// const Accordion = withStyles({
//   name: {},
//   root: {
//     border: "1px solid rgba(0, 0, 0, .125)",
//     boxShadow: "none",
//     "&:not(:last-child)": {
//       borderBottom: 0
//     },
//     "&:before": {
//       display: "none"
//     },
//     "&$expanded": {
//       margin: "auto"
//     }
//   },
//   expanded: {}
// })(MuiAccordion);

// const AccordionSummary = withStyles({
//   root: {
//     backgroundColor: "rgba(0, 0, 0, .03)",
//     borderBottom: "1px solid rgba(0, 0, 0, .125)",
//     marginBottom: -1,
//     minHeight: 56,
//     "&$expanded": {
//       minHeight: 56
//     }
//   },
//   content: {
//     "&$expanded": {
//       margin: "12px 0"
//     }
//   },
//   expanded: {}
// })(MuiAccordionSummary);

// const AccordionDetails = withStyles(theme => ({
//   root: {
//     padding: theme.spacing(2)
//   }
// }))(MuiAccordionDetails);

function AccordionGuide() {
  // const [expanded, setExpanded] = React.useState<string | false>("panel1");

  // const handleChange = (panel: string) => (
  //   event: React.ChangeEvent<{}>,
  //   newExpanded: boolean
  // ) => {
  //   setExpanded(newExpanded ? panel : false);
  // };
  const classes = useStyles();
  const csvuploadProductAnchor = React.createRef<HTMLInputElement>();
  const handleCatalogueInputAnchor = () =>
    csvuploadProductAnchor.current!.click();
  const [isLoading, setIsLoading] = useState(false);
  const intl = useIntl();
  const notify = useNotifier();
  const [uploadCreateProductCSV] = useCreateProductCSV({
    onCompleted: (data: any) => {
      setIsLoading(false);
      const errors = data?.createProductCsv?.errors;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "csv file error",
            id: "csv_file_error"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Catalogue import Scheduled",
            description: "csv file",
            id: "csv_file_success"
          })
        });
      }
    },
    onError: (err: any) => {
      setIsLoading(false);
    }
  });

  const [uploadCreateProductVariantCSV] = useCreateProductVariantCSV({});

  const catalogueChangeHandler = e => {
    const file = e.target.files[0];
    if (!file) {
      return;
    }

    const handleCreateProductUpload = async file => {
      setIsLoading(true);
      const result = await uploadCreateProductCSV({
        variables: {
          csv: file
        }
      });

      if (result?.data) {
        uploadCreateProductVariantCSV({
          variables: {
            csv: file
          }
        });
      }
    };
    handleCreateProductUpload(file);
    e.target.value = "";
  };

  return (
    <div className={classes.container}>
      {/* <Accordion
        square
        expanded={expanded === "panel1"}
        onChange={handleChange("panel1")}
      >
        <AccordionSummary aria-controls="panel1d-content" id="panel1d-header"> */}
      <Typography className={classes.heading}>
        1. Import your Catalogue
      </Typography>
      {/* </AccordionSummary>
        <AccordionDetails> */}
      <Typography className={classes.paddingLeft}>
        a. Import via CSV
        <br />
        <ButtonLink
          text="Download Sample C.S.V"
          href="https://data.farziengineer.co/Upload-Catalog.csv"
          download="catalog.csv"
        />
        <ButtonLink
          text="Download Sample C.S.V For Review Import"
          href="https://data.farziengineer.co/Farzi Product Reviews - Junior.csv"
          download="review.csv"
        />
        <FormSpacer />
        <Typography className={classes.Catalogue}>
          Download Sample C.S.V for inventory upload
        </Typography>
        <ButtonLink
          text="Download Inventory"
          href="https://data.farziengineer.co/upload-inventory.csv"
          download="data.csv"
        />
        <Typography className={classes.Catalogue}>
          Download Sample C.S.V for update price
        </Typography>
        <ButtonLink
          text="Download Sample for update price"
          href="https://data.farziengineer.co/test.csv"
          download="price.csv"
        />
        <FormSpacer />
        <Typography className={classes.Catalogue}>
          Upload Product Catalogues through csv
        </Typography>
        <Button
          onClick={handleCatalogueInputAnchor}
          color="primary"
          variant="contained"
          data-test="upload-products"
          disabled={isLoading}
          className={classes.btn}
        >
          {isLoading ? (
            <CircularProgress className={classes.colSpinner} size={22} />
          ) : (
            <FormattedMessage
              defaultMessage="Upload Products"
              description="button"
              id="upload_products"
            />
          )}
        </Button>
        <input
          className={classes.fileField}
          id="createUpload"
          onChange={catalogueChangeHandler}
          type="file"
          ref={csvuploadProductAnchor}
        />
        <br />
        <br />
        b. Import from shopify store
        <br />
        1. Video
        <br />
        <br />
        <iframe
          width="300"
          height="315"
          src={"https://www.youtube.com/embed/CivIs8O7cUE"}
          title="How to use a plugin using dashboard"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
        <br />
        <br />
        2. Links to shopify plugin
        <br />
        <Link style={{ textDecoration: "none" }} to="/plugins/plugin.shopify/">
          <ButtonLink text="Shopify" />
        </Link>
        <br />
        3. Sync Catalogue <ButtonLink text="Sync Catalogue" />
        <br />
      </Typography>
      {/* </AccordionDetails>
      </Accordion>
      <Accordion
        square
        expanded={expanded === "panel2"}
        onChange={handleChange("panel2")}
      >
        <AccordionSummary aria-controls="panel2d-content" id="panel2d-header"> */}
      <Typography className={classes.heading}>
        2. Configure Your Payment Gateway
      </Typography>
      {/* </AccordionSummary>
        <AccordionDetails> */}
      <Typography className={classes.paddingLeft}>
        a.Video
        <br />
        <br />
        <iframe
          width="300"
          height="315"
          src={"https://www.youtube.com/embed/CivIs8O7cUE"}
          title="How to use a plugin using dashboard"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
        <br />
        <br />
        b. Links to go to different payment gateway plugins
        <br />
        <Link
          style={{ textDecoration: "none" }}
          to="/plugins/mirumee.payments.razorpay/"
        >
          <ButtonLink text="Razorpay" />
        </Link>
        <br />
        <Link
          style={{ textDecoration: "none" }}
          to="/plugins/mirumee.payments.payu/"
        >
          <ButtonLink text="Payu" />
        </Link>
        {/* <a href="url"> payu</a> */}
        <br />
        <Link
          style={{ textDecoration: "none" }}
          to="/plugins/mirumee.payments.paytm/"
        >
          <ButtonLink text="Paytm" />
        </Link>
        <br />
        <Link
          style={{ textDecoration: "none" }}
          to="/plugins/mirumee.payments.cashfree/"
        >
          <ButtonLink text="CashFree" />
        </Link>
        <br />
        <Link
          style={{ textDecoration: "none" }}
          to="/plugins/mirumee.payments.seezle/"
        >
          <ButtonLink text="Seezle" />
        </Link>
        <br />
        <Link
          style={{ textDecoration: "none" }}
          to="/plugins/mirumee.payments.dummy/"
        >
          <ButtonLink text="Cash on Delivery" />
        </Link>
        <br />
      </Typography>
      {/* </AccordionDetails>
      </Accordion>
      <Accordion
        square
        expanded={expanded === "panel3"}
        onChange={handleChange("panel3")}
      > */}
      {/* <AccordionSummary aria-controls="panel3d-content" id="panel3d-header"> */}
      <Typography className={classes.heading}>3. Configure OTP </Typography>
      {/* </AccordionSummary>
        <AccordionDetails> */}
      <Typography className={classes.paddingLeft}>
        a.Video
        <br />
        <br />
        <iframe
          width="300"
          height="315"
          src={"https://www.youtube.com/embed/CivIs8O7cUE"}
          title="Configure Your OTP Product"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
        <br />
        <br />
        Links to go to different otp plugins
        <br />
        <Link style={{ textDecoration: "none" }} to="/plugins/plugin.gupshup/">
          <ButtonLink text="Gupshup" />
        </Link>
        <br />
      </Typography>
      {/* </AccordionDetails>
      </Accordion>
      <Accordion
        square
        expanded={expanded === "panel4"}
        onChange={handleChange("panel4")}
      >
        <AccordionSummary aria-controls="panel4d-content" id="panel4d-header"> */}
      <Typography className={classes.heading}>
        4. Email Configuration
      </Typography>
      {/* </AccordionSummary>
        <AccordionDetails> */}
      <Typography className={classes.paddingLeft}>
        a.Video
        <br />
        <br />
        <iframe
          width="300"
          height="315"
          src={"https://www.youtube.com/embed/CivIs8O7cUE"}
          title="Configure Your OTP Product"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
        <br />
        <br />
        Links to go to different email plugins
        <br />
        <Link style={{ textDecoration: "none" }} to="">
          <ButtonLink text="Email" />
        </Link>
      </Typography>
    </div>
  );
}
export default AccordionGuide;
