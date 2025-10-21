import {
  Button,
  Checkbox,
  FormControlLabel,
  TextField,
  Typography
} from "@material-ui/core";
import { Star } from "@material-ui/icons";
import { Skeleton } from "@material-ui/lab";
import FormSpacer from "@saleor/components/FormSpacer";
import { maybe } from "@saleor/misc";
import { ProductReviews_productReviews_edges_node } from "@saleor/products/types/ProductReviews";
import { ExecutionResult } from "graphql";
import React, { useState } from "react";

export interface ReviewItemProps {
  reviewNode: ProductReviews_productReviews_edges_node;
  editReview: (any) => Promise<ExecutionResult<any>>;
  updateAdminReply: (any) => Promise<ExecutionResult<any>>;
  deleteReview: (any) => Promise<ExecutionResult<any>>;
  refetch: () => Promise<any>;
}

const ReviewItem: React.FC<ReviewItemProps> = ({
  reviewNode,
  editReview,
  deleteReview,
  updateAdminReply,
  refetch
}) => {
  const {
    rating,
    review,
    user,
    userName,
    created,
    isPublished,

    images,

    adminReply,
    verified,
    id
  } = reviewNode;
  const [editing, setEditing] = useState(false);
  const [isVerified, setIsVerified] = useState(verified);
  const [updatedRating, setUpdatedRating] = useState(String(rating));
  const [updatedReview, setUpdatedReview] = useState(review);
  const [updatedAdminReply, setUpdatedAdminReply] = useState(adminReply);
  const arr = [];
  for (let i = 0; i < rating; i++) {
    arr.push(i);
  }
  let name = "";
  if (user) {
    name = `${user.firstName} ${user.lastName}`;
  } else {
    name = userName;
  }
  const formattedDate = new Date(created);
  const ye = new Intl.DateTimeFormat("en", {
    year: "numeric"
  }).format(formattedDate);
  const mo = new Intl.DateTimeFormat("en", { month: "short" }).format(
    formattedDate
  );
  const da = new Intl.DateTimeFormat("en", { day: "2-digit" }).format(
    formattedDate
  );
  const hh = new Intl.DateTimeFormat("en", { hour: "numeric" })
    .format(formattedDate)
    .split(" ");
  let mm = new Intl.DateTimeFormat("en", {
    minute: "2-digit"
  }).format(formattedDate);
  if (mm.length < 2) {
    mm = `0${mm}`;
  }
  const date = `${da}-${mo}-${ye}, ${hh[0]}:${mm} ${hh[1]}`;
  const handleDisable = () => {
    editReview({
      variables: {
        id,
        input: {
          review,
          rating,
          isPublished: false
        }
      }
    })
      .then(() => {
        refetch();
      })
      // @ts-ignore
      .catch(err => {
        // console.log(err);
      });
  };

  const handleEnable = () => {
    editReview({
      variables: {
        id,
        input: {
          review,
          rating,
          isPublished: true
        }
      }
    })
      .then(() => {
        refetch();
      })
      // @ts-ignore
      .catch(err => {
        // console.log(err);
      });
  };

  const handleDelete = () => {
    deleteReview({
      variables: {
        id
      }
    })
      .then(() => {
        refetch();
      })
      // @ts-ignore
      .catch(err => {
        // console.log(err);
      });
  };

  const handleReviewChange = () => {
    updateAdminReply({
      variables: {
        id,
        reply: updatedAdminReply
      }
    })
      .then(() => {
        editReview({
          variables: {
            id,
            input: {
              review: updatedReview,
              rating: Number(updatedRating),
              isPublished,
              verified: isVerified
            }
          }
        });
      })
      .then(() => {
        refetch();
      })
      // @ts-ignore
      .catch(err => {
        // console.log(err);
      });
    setEditing(false);
  };

  return (
    <>
      <Typography variant="subtitle1">{name}</Typography>

      <FormSpacer />

      {maybe(() =>
        images.edges[0].node.url ? (
          <img
            style={{
              height: "300px",
              width: "450px"
            }}
            src={images.edges[0].node.url}
            alt="My Image"
          ></img>
        ) : (
          <Skeleton />
        )
      )}
      <FormSpacer />
      {/* <FormSpacer /> */}
      {editing ? (
        <>
          <br />
          <Typography variant="subtitle1">Rating</Typography>
          <TextField
            name="review"
            value={updatedRating}
            onChange={e => setUpdatedRating(e.target.value)}
          />
          <br />
          <br />
        </>
      ) : (
        arr.map(i => <Star key={i} fontSize="small" />)
      )}
      {/* {editing && <hr style={{ width: "50%", marginLeft: 0 }} />} */}
      {editing ? (
        <>
          <Typography variant="subtitle1">User Reveiw</Typography>
          <TextField
            name="review"
            value={updatedReview}
            onChange={e => setUpdatedReview(e.target.value)}
          />
          <br />
          <br />
        </>
      ) : (
        <Typography variant="caption">{review}</Typography>
      )}
      <Typography variant="caption">{date}</Typography>
      <br />
      {/* admin reply */}
      {/* {(editing || adminReply) && (
        <hr style={{ width: "50%", marginLeft: 0 }} />
      )} */}
      {(adminReply || editing) && (
        <Typography variant="subtitle1">Admin's Reply</Typography>
      )}
      {editing ? (
        <>
          <TextField
            name="review"
            value={updatedAdminReply}
            onChange={e => setUpdatedAdminReply(e.target.value)}
          />
        </>
      ) : (
        <Typography variant="caption">{adminReply}</Typography>
      )}
      {editing && <br />}
      {editing ? (
        <FormControlLabel
          control={
            <Checkbox
              checked={isVerified}
              name={name}
              onChange={() => setIsVerified(!isVerified)}
            />
          }
          label={"IsVerified"}
        />
      ) : (
        <FormControlLabel
          control={<Checkbox checked={isVerified} />}
          label={"IsVerified"}
        />
      )}
      <br />

      {isPublished ? (
        <Button variant="text" onClick={handleDisable}>
          Disable
        </Button>
      ) : (
        <Button variant="text" onClick={handleEnable}>
          Enable
        </Button>
      )}
      {editing ? (
        <Button variant="text" onClick={() => handleReviewChange()}>
          Save
        </Button>
      ) : (
        <Button variant="text" onClick={() => setEditing(true)}>
          Edit
        </Button>
      )}
      <Button variant="text" onClick={handleDelete}>
        Delete
      </Button>
      <br />

      <br />
      <br />

      <FormSpacer />
    </>
  );
};

export default ReviewItem;
