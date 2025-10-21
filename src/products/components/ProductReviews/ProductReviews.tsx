import { useMutation } from "@apollo/react-hooks";
import {
  Button,
  Card,
  CardActions,
  CardContent,
  FormControl,
  InputLabel,
  makeStyles,
  MenuItem,
  Select,
  Typography
} from "@material-ui/core";
import CardTitle from "@saleor/components/CardTitle";
import { ReviewSort } from "@saleor/types/globalTypes";
import gql from "graphql-tag";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";
// import { useProductReviewsDelete } from "../../mutations";

import ReviewItem from "./ReviewItem";

const useStyles = makeStyles(
  theme => ({
    reviews: {
      display: "flex",
      paddingLeft: "1.5rem",
      marginTop: "1.5rem"
    }
  }),
  { name: "ProductReviews" }
);

export interface ProductReviewsProps {
  // productId: string;
  onReviewsDelete();
  selectSort: any;
  setSelectSort: any;
  reviewsData: any;
  reviewsRefetch: () => Promise<any>;
  reviewsLoader: Boolean;
}

const ProductReviews: React.FC<ProductReviewsProps> = ({
  // productId,
  onReviewsDelete,
  selectSort,
  setSelectSort,
  reviewsData,
  reviewsRefetch,
  reviewsLoader
}) => {
  const classes = useStyles();
  const intl = useIntl();
  // const [selectSort, setSelectSort] = React.useState(ReviewSort.NEWEST);
  // const { data, loading, refetch } = useProductReviewsQuery({
  //   displayLoader: true,
  //   variables: {
  //     product: productId,
  //     sort: selectSort
  //   }
  // });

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
  const deleteReviewMutation = gql`
    mutation ProductReviewDelete($id: ID!) {
      productReviewDelete(id: $id) {
        errors {
          message
        }
      }
    }
  `;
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
  const [updateAdminReply] = useMutation(updateAdminReplyMutation);

  const [editReview] = useMutation(editReviewMutation);
  const [deleteReview] = useMutation(deleteReviewMutation);
  const [viewAll, setViewAll] = React.useState(false);

  if (reviewsData && reviewsData?.productReviews) {
    reviewsData.productReviews.edges.sort((a, b) => {
      if (
        new Date(a?.node?.created).getTime() -
          new Date(b?.node?.created).getTime() >
        0
      ) {
        return -1;
      }
      return 1;
    });
  }

  return (
    <Card>
      <CardTitle
        title={intl.formatMessage({
          defaultMessage: "Reviews",
          description: "section header",
          id: "review_title"
        })}
        toolbar={
          <>
            <Button
              onClick={onReviewsDelete}
              disabled={
                reviewsData?.productReviews?.edges?.length === 0 ||
                reviewsLoader
                  ? true
                  : false
              }
              variant="text"
              color="primary"
              data-test="button-reviews-delete"
            >
              <FormattedMessage
                defaultMessage="Delete All"
                description="Delete all products,button"
                id="delete_all_products"
              />
            </Button>
          </>
        }
      />
      <div className={classes.reviews}>
        <FormControl variant="outlined">
          <InputLabel id="demo-simple-select-outlined-label">Sort</InputLabel>
          <Select
            labelId="demo-simple-select-outlined-label"
            id="demo-simple-select-outlined"
            value={selectSort}
            onChange={(e: any) => {
              setSelectSort(e.target.value);
              // refetch();
            }}
            label="Age"
          >
            <MenuItem value={ReviewSort.NEWEST}>{ReviewSort.NEWEST}</MenuItem>
            <MenuItem value={ReviewSort.OLDEST}>{ReviewSort.OLDEST}</MenuItem>
            <MenuItem value={ReviewSort.HIGHEST_RATING}>
              {ReviewSort.HIGHEST_RATING}
            </MenuItem>
            <MenuItem value={ReviewSort.LOWEST_RATING}>
              {ReviewSort.LOWEST_RATING}
            </MenuItem>
            <MenuItem value={ReviewSort.MOST_HELPFUL}>
              {ReviewSort.MOST_HELPFUL}
            </MenuItem>
            <MenuItem value={ReviewSort.MOST_HELPFUL}>
              {ReviewSort.MOST_HELPFUL}
            </MenuItem>
          </Select>
        </FormControl>
      </div>
      <CardContent>
        {reviewsData &&
          reviewsData.productReviews?.edges
            ?.filter((item, index) => {
              if (viewAll) {
                return item;
              }
              return index < 2;
            })
            .map(edge => (
              <ReviewItem
                reviewNode={edge.node}
                editReview={editReview}
                updateAdminReply={updateAdminReply}
                deleteReview={deleteReview}
                refetch={reviewsRefetch}
                key={edge.node.id}
              />
            ))}
        <CardActions>
          <Button
            color="primary"
            data-test="addField"
            onClick={() => setViewAll(!viewAll)}
          >
            {viewAll ? (
              <FormattedMessage
                defaultMessage="View Less"
                description="view less review,button"
                id="view_less"
              />
            ) : (
              <FormattedMessage
                defaultMessage="View All"
                description="view all review,button"
                id="view_all"
              />
            )}
          </Button>
        </CardActions>
      </CardContent>
    </Card>
  );
};

ProductReviews.displayName = "ProductReviews";
export default ProductReviews;
