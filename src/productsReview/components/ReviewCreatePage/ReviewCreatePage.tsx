import {
  Button,
  Card,
  CardContent,
  Container,
  TextField
} from "@material-ui/core";
import CardTitle from "@saleor/components/CardTitle";
import Grid from "@saleor/components/Grid";
import { makeStyles } from "@material-ui/core/styles";
import AppHeader from "@saleor/components/AppHeader";
import PageHeader from "@saleor/components/PageHeader";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";
import { commonMessages, sectionNames } from "../../../intl";
import { maybe } from "../../../misc";
import FormSpacer from "../../../components/FormSpacer";
import SaveButtonBar from "@saleor/components/SaveButtonBar";
import { MetadataFormData } from "@saleor/components/Metadata";
import { ConfirmButtonTransitionState } from "../../../components/ConfirmButton";
import Form from "@saleor/components/Form";
import ControlledCheckbox from "@saleor/components/ControlledCheckbox";

const useStyles = makeStyles(
  theme => ({
    textField: {
      "& > div": {
        paddingRight: 0,
        paddingBottom: 0
      }
    },
    content: {
      display: "flex",
      justifyContent: "flex-start",
      alignItems: "flex-start",
      gap: "1rem"
    },
    bold: {
      fontWeight: 500
    },
    fileField: {
      display: "none"
    },
    date: {
      "& svg": {
        fill: theme.palette.primary.main
      },
      marginTop: theme.spacing(1)
    },
    imageContainer: {
      background: "#ffffff",
      border: "1px solid #eaeaea",
      borderRadius: theme.spacing(),
      height: 148,
      justifySelf: "start",
      overflow: "hidden",
      padding: theme.spacing(2),
      position: "relative",
      transition: theme.transitions.duration.standard + "s",
      width: 148
    },
    imageBlock: {
      position: "relative",
      height: 170,
      width: 170
    },
    reviewDelete: {
      position: "absolute",
      top: 0,
      right: 0
    },
    image: {
      height: 170,
      width: 170,
      borderRadius: 10
    }

  }),
  { name: "ReviewCreatePage" }
);

export interface ReviewCreatePageFormData extends MetadataFormData {
  title: string;
  review: string;
  userName: string;
  isPublished: boolean;
  verified: boolean;
  // publishedDate: string;
  rating: number | string;
  helpfulRatings: number | string;
  userEmail: string;
  publishedOn: string | null;
  phone: string;
}

interface ReviewCreatePageProps {
  disabled: boolean;
  errors: any[];
  saveButtonBarState: ConfirmButtonTransitionState;
  onBack: () => void;
  onProductAdd: () => void;
  onSubmit: (data: ReviewCreatePageFormData) => void;
  productName: string;
  showAddProduct: boolean;
}

const initialForm: ReviewCreatePageFormData = {
  title: "",
  review: "",
  userName: "",
  isPublished: false,
  verified: false,
  // publishedDate: "",
  rating: "",
  helpfulRatings: "",
  userEmail: "",
  publishedOn: null,
  phone: ""
};

const ReviewCreatePage: React.FC<ReviewCreatePageProps> = props => {
  const {
    disabled,
    errors,
    saveButtonBarState,
    onBack,
    onSubmit,
    productName,
    onProductAdd,
    showAddProduct
  } = props;

  const classes = useStyles(props);

  const intl = useIntl();

  return (
    <Form initial={initialForm} onSubmit={onSubmit}>
      {({ change, data, hasChanged, submit }) => {
        // const changeMetadata = makeMetadataChangeHandler(change);

        return (
          <Container>
            <AppHeader onBack={onBack}>
              {intl.formatMessage(sectionNames.productReview)}
            </AppHeader>
            <PageHeader title={maybe(() => productName)}></PageHeader>
            <Grid>
              <div>
                <Card>
                  <CardTitle
                    title={intl.formatMessage({
                      defaultMessage: "Create Review",
                      description: "create review",
                      id: "create-review"
                    })}
                    toolbar={showAddProduct && (
                      <Button variant="text" color="primary" onClick={onProductAdd}>
                        <FormattedMessage
                          defaultMessage="Assign product"
                          description="button"
                          id="add-product"
                        />
                      </Button>
                    )}
                  />
                  <CardContent>
                    <TextField
                      id="outlined-textarea"
                      label="Title"
                      name="title"
                      // variant="outlined"
                      value={data && data.title}
                      onChange={change}
                      fullWidth
                    />
                    <FormSpacer />
                    <TextField
                      className={classes.textField}
                      id="outlined-textarea"
                      label="User Review"
                      multiline={true}
                      value={data && data.review}
                      onChange={change}
                      fullWidth
                      name="review"
                    />
                    <FormSpacer />
                    <TextField
                      id="outlined-textarea"
                      label="User Name"
                      variant="outlined"
                      name="userName"
                      value={data && data.userName}
                      onChange={change}
                      fullWidth
                    />
                  </CardContent>
                </Card>
              </div>
              <div>
                <div>
                  <Card>
                    <CardTitle
                      title={intl.formatMessage({
                        defaultMessage: "Visibility",
                        description: "more info",
                        id: "more_info"
                      })}
                    />
                    <CardContent>
                      <ControlledCheckbox
                        checked={data?.isPublished}
                        name="isPublished"
                        label="Is Published"
                        onChange={change}
                      />

                      <TextField
                        label={intl.formatMessage({
                          defaultMessage: "Publish Date",
                          description: "published on date",
                          id: "published_on"
                        })}
                        name="publishedOn"
                        type="date"
                        fullWidth
                        value={data && data.publishedOn}
                        onChange={change}
                        className={classes.date}
                        InputLabelProps={{
                          shrink: true
                        }}
                      />
                      <FormSpacer />

                      <ControlledCheckbox
                        checked={data?.verified}
                        name="verified"
                        label="Is Verifield"
                        onChange={change}
                      />

                      <FormSpacer />

                      <TextField
                        id="outlined-textarea"
                        label="Rating"
                        required
                        // variant="outlined"
                        fullWidth
                        value={data && data.rating}
                        name="rating"
                        onChange={change}
                        type="number"
                        inputProps={{ min: 1 }}
                      />
                      <FormSpacer />
                      <TextField
                        id="outlined-textarea"
                        label="Helpful Rating"
                        fullWidth
                        name="helpfulRatings"
                        value={data && data.helpfulRatings}
                        onChange={change}
                        type="number"
                        inputProps={{ min: 1 }}
                      />
                      <FormSpacer />
                      <TextField
                        id="outlined-textarea"
                        label="Email"
                        // variant="outlined"
                        fullWidth
                        name="userEmail"
                        value={data && data.userEmail}
                        onChange={change}
                      />
                      <FormSpacer />
                      <TextField
                        id="outlined-textarea"
                        label="Phone"
                        name="phone"
                        // variant="outlined"
                        fullWidth
                        value={data && data.phone}
                        onChange={change}
                        type="text"
                        inputProps={{ maxLength: 13 }}
                        helperText="*country code is required"
                      />
                    </CardContent>
                  </Card>
                </div>
              </div>
            </Grid>
            <SaveButtonBar
              state={saveButtonBarState}
              disabled={disabled || !hasChanged}
              onCancel={onBack}
              onSave={submit}
            />
          </Container>
        );
      }}
    </Form>
  );
};

ReviewCreatePage.displayName = "ReviewCreatePage";
export default ReviewCreatePage;
