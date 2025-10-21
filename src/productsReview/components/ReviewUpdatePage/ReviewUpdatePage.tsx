import {
  Button,
  Card,
  CardContent,
  Checkbox,
  Container,
  FormControlLabel,
  TextField
} from "@material-ui/core";
import CardTitle from "@saleor/components/CardTitle";
import Grid from "@saleor/components/Grid";
import { makeStyles } from "@material-ui/core/styles";
import AppHeader from "@saleor/components/AppHeader";
import PageHeader from "@saleor/components/PageHeader";
import React, { useEffect, useRef, useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";
import { commonMessages, sectionNames } from "../../../intl";
import { getMutationState, maybe } from "../../../misc";
import { CardSpacer } from "@saleor/components/CardSpacer";
import FormSpacer from "../../../components/FormSpacer";
import {
  useEditReviewMutation,
  useUpdateAdminReplyMutation
} from "../../mutations";
import SaveButtonBar from "@saleor/components/SaveButtonBar";
import useNotifier from "../../../hooks/useNotifier";
import Skeleton from "@saleor/components/Skeleton";
import ImageUpload from "../../../components/ImageUpload/ImageUpload";
import IconButton from "@material-ui/core/IconButton";
import DeleteIcon from "@material-ui/icons/Delete";
import useNavigator from "@saleor/hooks/useNavigator";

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
  { name: "ReviewUpdatePage" }
);

interface ReviewUpdatePageProps {
  refetch: any;
  onBack: () => void;
  triggerChange: () => void;
  id: string;
  reviews: any;
  disabled: boolean;
  showCreatePage: boolean;
  hasChanged: boolean;
  onDelete();
  editReviewImage: (image: File) => void;
  uploadReviewImage: (image: File) => void;
  setHasChanged: any;
  onReviewImageDelete: () => void;
  onAdd: () => void;
}

const ReviewUpdatePage: React.FC<ReviewUpdatePageProps> = props => {
  const {
    id,
    reviews,
    refetch,
    onBack,
    disabled,
    onDelete,
    triggerChange,
    editReviewImage,
    uploadReviewImage,
    hasChanged,
    setHasChanged,
    onReviewImageDelete,
    onAdd
  } = props;
  const notify = useNotifier();

  const classes = useStyles(props);
  const navigate = useNavigator();
  const [updateAdminReply, updateAdminReplyOpts] = useUpdateAdminReplyMutation({
    onCompleted: data => {
      const errors = data?.productReviewUpdateReply.errors;
      if (errors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "snackbar text",
            id: "error"
          })
        });
      }
    }
  });

  const [editReview, editReviewOpts] = useEditReviewMutation({
    onCompleted: data => {
      const errors = data?.productReviewEdit.errors;
      if (errors?.length === 0) {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "reviews updated successfully",
            description: "snackbar text",
            id: "success"
          })
        });
      } else {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "snackbar text",
            id: "error"
          })
        });
      }
    }
  });

  const [isVerified, setIsVerified] = useState(false);
  const [isPublished, setIsPublished] = useState(false);
  const [updatedRating, setUpdatedRating] = useState("");
  const [helpfulRating, setHelpfulRating] = useState("");
  const [updateTitle, setUpdateTitle] = useState("");
  const [publishedOn, setPublishedOn] = useState("");
  const [user, setUser] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("0");
  const [reviewData, setReviewData] = useState({
    adminReply: "",
    review: ""
  });
  const intl = useIntl();

  useEffect(() => {
    if (reviews) {
      const publishDate = reviews?.publishedDate?.substring(0, reviews?.publishedDate?.indexOf("T"))
      setIsVerified(reviews.verified);
      setIsPublished(reviews.isPublished);
      setUpdatedRating(reviews.rating ? reviews.rating : "");
      setHelpfulRating(reviews.helpfulRatings ? reviews.helpfulRatings : "");
      setUpdateTitle(reviews.title ? reviews.title : "");
      setUser(reviews.userName ? reviews.userName : "");
      setReviewData(prev => ({
        ...prev,
        adminReply: reviews.adminReply,
        review: reviews.review
      }));
      setEmail(reviews.userEmail);
      setPhone(reviews?.phone ? String(reviews.phone) : "");
      setPublishedOn(publishDate ? publishDate : "")
    }
  }, [reviews?.id]);

  const image = reviews?.images?.edges?.length ? reviews?.images?.edges[0]?.node?.url : null

  const fileInput = useRef<any>(null);
  const uploadfileInput = useRef<any>(null);
  const handleClickImageEdit = () => {
    fileInput.current.click();
  };
  const handleClickImageUpload = () => {
    uploadfileInput.current.click();
  };

  const editReviewImageHandler = e => {
    const image = e.target.files[0];
    if (!image) {
      return;
    }
    editReviewImage(image);
    e.target.value = "";
  };

  const uploadReviewImageHandler = e => {
    const image = e.target.files[0];
    if (!image) {
      return;
    }
    uploadReviewImage(image);
    e.target.value = "";
  };

  const handleChange = ({ target }) => {
    const { name, value } = target;
    setReviewData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = () => {
    if (updatedRating === "") {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Rating is required!",
          description: "Review Creation failed",
          id: "Review_Creation_failed"
        })
      });
      return;
    }
    setHasChanged(false);
    updateAdminReply({
      variables: {
        id: id,
        reply: reviewData.adminReply
      }
    })
      .then(() => {
        editReview({
          variables: {
            id: id,
            input: {
              review: reviewData.review,
              userName: user,
              title: updateTitle,
              rating: Number(updatedRating),
              helpfulRatings: Number(helpfulRating),
              isPublished,
              verified: isVerified,
              userEmail: email,
              phone,
              publishedDate: publishedOn ? publishedOn : null
            }
          }
        });
      })
      .then(() => {
        refetch();
      });
  };

  const formTransitionState = getMutationState(
    updateAdminReplyOpts.called || editReviewOpts.called,
    updateAdminReplyOpts.loading || editReviewOpts.loading,
    updateAdminReplyOpts.data?.productReviewUpdateReply.errors,
    editReviewOpts.data?.productReviewEdit.errors
  );

  return (
    <Container>
      <AppHeader onBack={onBack}>
        {intl.formatMessage(sectionNames.productReview)}
      </AppHeader>
      <PageHeader title={maybe(() => reviews.product.name)}>
        <Button
          color="primary"
          variant="contained"
          onClick={onAdd}
        >
          <FormattedMessage
            id="add-review"
            defaultMessage="Add Review"
            description="button"
          />
        </Button>
      </PageHeader>
      <Grid>
        <div>
          <Card>
            <CardTitle
              title={intl.formatMessage(commonMessages.generalInformations)}
            />
            <CardContent>
              <TextField
                id="outlined-textarea"
                label="Title"
                // variant="outlined"
                value={updateTitle}
                onChange={({ target: { value } }) => {
                  setUpdateTitle(value);
                  triggerChange();
                }}
                fullWidth
              />
              <FormSpacer />
              <TextField
                className={classes.textField}
                id="outlined-textarea"
                label="User Review"
                value={reviewData.review}
                multiline={true}
                onChange={({ target }) => {
                  handleChange({ target });
                  triggerChange();
                }}
                fullWidth
                name="review"
              />
              <FormSpacer />
              <TextField
                id="outlined-textarea"
                label="User Name"
                variant="outlined"
                value={user}
                onChange={({ target: { value } }) => {
                  setUser(value);
                  triggerChange();
                }}
                fullWidth
              />
              <FormSpacer />
              <TextField
                className={classes.textField}
                id="outlined-multiline-static"
                label="Admin Reply"
                name="adminReply"
                multiline
                // minRows={4}
                onChange={({ target }) => {
                  handleChange({ target });
                  triggerChange();
                }}
                value={reviewData.adminReply}
                fullWidth
              // variant="outlined"
              />
            </CardContent>
          </Card>
          <CardSpacer />
          {/* {reviews && reviews.images.edges[0]?.node.url && ( */}
          <Card>
            <CardTitle
              title={intl.formatMessage({
                defaultMessage: "Review Image",
                description: "reviews images",
                id: "reviews_images"
              })}
              toolbar={
                <>
                  {reviews?.images?.edges?.length ? (
                    <Button
                      variant="text"
                      color="primary"
                      onClick={handleClickImageEdit}
                    >
                      <FormattedMessage
                        defaultMessage="Edit Image"
                        description="Edit Image, button"
                        id="edit_review_image"
                      />
                    </Button>
                  ) : (
                    <Button
                      variant="text"
                      color="primary"
                      onClick={handleClickImageUpload}
                    >
                      <FormattedMessage
                        defaultMessage="Upload Image"
                        description="Upload Image, button"
                        id="upload_review_image"
                      />
                    </Button>
                  )}
                  <input
                    className={classes.fileField}
                    id="editReviewImage"
                    onChange={editReviewImageHandler}
                    type="file"
                    ref={fileInput}
                  />
                  <input
                    className={classes.fileField}
                    id="uploadReviewImage"
                    onChange={uploadReviewImageHandler}
                    type="file"
                    ref={uploadfileInput}
                  />
                </>
              }
            />
            {/* <CardContent>
                {reviews && (
                  <img
                    src={reviews.images.edges[0]?.node.url}
                    alt="review-img"
                    width={170}
                    height={170}
                  />
                )}
              </CardContent> */}
            {image === undefined ? (
              <CardContent>
                <div>
                  <div className={classes.imageContainer}>
                    <Skeleton />
                  </div>
                </div>
              </CardContent>
            ) : image === null ? (
              <ImageUpload onImageUpload={handleClickImageUpload} />
            ) : (
              <CardContent>
                <div className={classes.imageBlock}>
                  <img
                    src={image}
                    alt="review-img"
                    className={classes.image}
                  />
                  <IconButton
                    className={classes.reviewDelete}
                    color="primary"
                    onClick={onReviewImageDelete}
                  >
                    <DeleteIcon />
                  </IconButton>
                </div>
              </CardContent>
            )}
          </Card>
          {/* )} */}
          <CardSpacer />
          {reviews?.product?.thumbnail?.url && (
            <Card>
              <CardTitle
                title={intl.formatMessage({
                  defaultMessage: "Product Image",
                  description: "product image",
                  id: "product_image"
                })}
              />
              <CardContent>
                {reviews && (
                  <img
                    src={reviews?.product?.thumbnail?.url}
                    alt="product-img"
                    width={170}
                    height={170}
                  />
                )}
              </CardContent>
            </Card>
          )}
        </div>
        <div>
          <div>
            <Card>
              <CardTitle
                title={intl.formatMessage({
                  defaultMessage: "More Info",
                  description: "more info",
                  id: "more_info"
                })}
              />
              <CardContent>
                <div>
                  {reviews && (
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={isPublished}
                          name="is-verified"
                          onChange={() => {
                            setIsPublished(prev => !prev);
                            triggerChange();
                          }}
                        />
                      }
                      label={"Is Published"}
                    />
                  )}
                </div>

                <TextField
                  label={intl.formatMessage({
                    defaultMessage: "Published on",
                    description: "published on date",
                    id: "published_on"
                  })}
                  name="publicationDate"
                  type="date"
                  fullWidth
                  value={publishedOn ? publishedOn : ""}
                  onChange={({ target: { value } }) => {
                    setPublishedOn(value);
                    triggerChange();
                  }}
                  className={classes.date}
                  InputLabelProps={{
                    shrink: true
                  }}
                />
                <CardSpacer />

                <div>
                  {reviews && (
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={isVerified}
                          name="is-verified"
                          onChange={() => {
                            setIsVerified(prev => !prev);
                            triggerChange();
                          }}
                        />
                      }
                      label={"Is Verified"}
                    />
                  )}
                </div>

                <CardSpacer />

                <div className={classes.content}>
                  <span className={classes.bold}>Commented On: </span>
                  {reviews && (
                    <span>
                      {new Date(reviews.created).toLocaleDateString()}
                    </span>
                  )}
                </div>

                <CardSpacer />

                <TextField
                  id="outlined-textarea"
                  label="Rating"
                  // variant="outlined"
                  fullWidth
                  required
                  value={updatedRating}
                  onChange={({ target: { value } }) => {
                    value.length <= 1 && setUpdatedRating(value);
                    triggerChange();
                  }}
                  type="number"
                  inputProps={{ min: 1 }}
                />
                <CardSpacer />
                <TextField
                  id="outlined-textarea"
                  label="Helpful Rating"
                  fullWidth
                  value={String(helpfulRating)}
                  onChange={({ target: { value } }) => {
                    setHelpfulRating(Number(value));
                    triggerChange();
                  }}
                  type="number"
                  inputProps={{ min: 1 }}
                />
                <CardSpacer />
                <TextField
                  id="outlined-textarea"
                  label="Email"
                  // variant="outlined"
                  fullWidth
                  value={email}
                  onChange={({ target: { value } }) => {
                    setEmail(value);
                    triggerChange();
                  }}
                />
                <CardSpacer />
                <TextField
                  id="outlined-textarea"
                  label="Phone"
                  // variant="outlined"
                  fullWidth
                  value={phone}
                  onChange={({ target: { value } }) => {
                    setPhone(value);
                    triggerChange();
                  }}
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
        state={formTransitionState}
        disabled={disabled || !hasChanged}
        onCancel={onBack}
        onDelete={onDelete}
        onSave={handleSubmit}
      />
    </Container>
  );
};

ReviewUpdatePage.displayName = "ReviewUpdatePage";
export default ReviewUpdatePage;
