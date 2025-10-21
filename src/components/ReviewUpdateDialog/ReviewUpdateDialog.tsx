import {
  Checkbox,
  CircularProgress,
  FormControlLabel,
  TextField
} from "@material-ui/core";
import Button from "@material-ui/core/Button";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import { makeStyles } from "@material-ui/core/styles";
import { buttonMessages } from "@saleor/intl";
import { DialogProps } from "@saleor/types";
import gql from "graphql-tag";
import React, { useEffect, useState } from "react";
import { useMutation } from "react-apollo";
import { FormattedMessage } from "react-intl";
import CardSpacer from "../CardSpacer";

const updateAdminReplyMutation = gql`
  mutation ProductReviewUpdateReply($id: ID!, $reply: String!) {
    productReviewUpdateReply(id: $id, reply: $reply) {
      productReview {
        id
      }
      errors {
        message
      }
    }
  }
`;
const editReviewMutation = gql`
  mutation ProductReviewEdit($id: ID!, $input: ProductReviewInput) {
    productReviewEdit(id: $id, input: $input) {
      productReview {
        id
      }
      errors {
        message
      }
    }
  }
`;
const useStyles = makeStyles(
  theme => ({
    deleteButton: {
      "&:hover": {
        backgroundColor: theme.palette.error.main
      },
      backgroundColor: theme.palette.error.main,
      color: theme.palette.error.contrastText
    },
    displayVertical: {
      display: "flex",
      flexDirection: "column"
    },
    textField: {
      "& > div": {
        paddingRight: 0,
        paddingBottom: 0
      }
    },
    reviewWithVerified: {
      display: "flex",
      justifyContent: "space-between"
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
    leftpart: {
      flex: 0.4
    },
    rightpart: {
      flex: 0.6
    },
    loader: {
      "& svg": {
        margin: 0
      }
    }
  }),
  { name: "ReviewUpdateDialog" }
);

interface ReviewUpdateDialogProps extends DialogProps {
  maxWidth?: "xs" | "sm" | "md" | "lg" | "xl" | false;
  title: string;
  variant?: "default" | "delete" | "info";
  productData: any;
  refetch: any;
}

const ReviewUpdateDialog: React.FC<ReviewUpdateDialogProps> = props => {
  const {
    open,
    title,
    variant,
    productData,
    refetch,
    onClose,
    ...rest
  } = props;

  const classes = useStyles(props);
  const [updateAdminReply] = useMutation(updateAdminReplyMutation);
  const [editReview] = useMutation(editReviewMutation);
  const [isVerified, setIsVerified] = useState(false);
  const [isPublished, setIsPublished] = useState(false);
  const [updatedRating, setUpdatedRating] = useState("0");
  const [updateTitle, setUpdateTitle] = useState("");
  const [user, setUser] = useState("");
  const [reviewData, setReviewData] = useState({
    adminReply: "",
    review: ""
  });
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    if (productData) {
      setIsVerified(productData.verified);
      setIsPublished(productData.isPublished);
      setUpdatedRating(String(productData.rating));
      setUpdateTitle(productData.title ? productData.title : "");
      setUser(productData.userName ? productData.userName : "");
      setReviewData(prev => ({
        ...prev,
        adminReply: productData.adminReply,
        review: productData.review
      }));
    }
  }, [productData?.id]);

  const handleChange = ({ target }) => {
    const { name, value } = target;
    setReviewData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const handleSubmit = () => {
    setLoader(true);
    updateAdminReply({
      variables: {
        id: productData.id,
        reply: reviewData.adminReply
      }
    })
      .then(() => {
        editReview({
          variables: {
            id: productData.id,
            input: {
              review: reviewData.review,
              userName: user,
              title: updateTitle,
              rating: Number(updatedRating),
              isPublished,
              verified: isVerified
            }
          }
        });
      })
      .then(() => {
        refetch().then(() => {
          setLoader(false);
          onClose();
        });
      });
  };

  return (
    <Dialog fullWidth onClose={onClose} open={open} {...rest}>
      <DialogTitle>
        Apple Cider Vinegar Effervescent - 500mg ACV for Weight
        Management,Bloating & Energy
      </DialogTitle>
      <DialogContent>
        <div className={classes.content}>
          <div className={classes.leftpart}>
            {productData && (
              <img
                src={productData.product.thumbnail.url}
                alt="product-img"
                width={170}
                height={170}
              />
            )}
          </div>
          <div className={classes.rightpart}>
            <TextField
              id="outlined-textarea"
              label="User Name"
              variant="outlined"
              value={user}
              onChange={({ target: { value } }) => setUser(value)}
              fullWidth
            />

            <CardSpacer />
            <TextField
              id="outlined-textarea"
              label="Rating"
              variant="outlined"
              fullWidth
              value={updatedRating}
              onChange={({ target: { value } }) =>
                value.length <= 1 && setUpdatedRating(value)
              }
            />
            <CardSpacer />
            <div className={classes.reviewWithVerified}>
              {productData && (
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={isPublished}
                      name="is-verified"
                      onChange={() => setIsPublished(prev => !prev)}
                    />
                  }
                  label={"Is Published"}
                />
              )}
              {productData && (
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={isVerified}
                      name="is-verified"
                      onChange={() => setIsVerified(prev => !prev)}
                    />
                  }
                  label={"Is Verified"}
                />
              )}
            </div>
            <CardSpacer />
            <div className={classes.content}>
              <span className={classes.bold}>Commented On: </span>
              {productData && (
                <span>
                  {new Date(productData.created).toLocaleDateString()}
                </span>
              )}
            </div>
          </div>
        </div>
        <CardSpacer />
        <div className={classes.displayVertical}>
          <TextField
            id="outlined-textarea"
            label="Title"
            variant="outlined"
            value={updateTitle}
            onChange={({ target: { value } }) => setUpdateTitle(value)}
          />
          <CardSpacer />
          <TextField
            className={classes.textField}
            id="outlined-multiline-static"
            label="User Review"
            multiline
            name="review"
            minRows={4}
            onChange={handleChange}
            value={reviewData.review}
            variant="outlined"
          />
        </div>
        <CardSpacer />
        <div className={classes.displayVertical}>
          <TextField
            className={classes.textField}
            id="outlined-multiline-static"
            label="Admin Reply"
            name="adminReply"
            multiline
            minRows={4}
            onChange={handleChange}
            value={reviewData.adminReply}
            variant="outlined"
          />
        </div>
      </DialogContent>
      <DialogActions
        style={{ display: "flex", justifyContent: "space-between" }}
      >
        <Button onClick={onClose}>
          <FormattedMessage {...buttonMessages.back} />
        </Button>
        <Button onClick={handleSubmit} variant="contained" color="primary">
          {loader ? (
            <CircularProgress size={24} className={classes.loader} />
          ) : (
            <FormattedMessage {...buttonMessages.save} />
          )}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

ReviewUpdateDialog.defaultProps = {
  maxWidth: "xs",
  variant: "default"
};
ReviewUpdateDialog.displayName = "ReviewUpdateDialog";
export default ReviewUpdateDialog;
