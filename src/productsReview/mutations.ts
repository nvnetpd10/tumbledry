import makeMutation from "@saleor/hooks/makeMutation";
import gql from "graphql-tag";
import { productErrorFragment } from "@saleor/fragments/errors";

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
export const useEditReviewMutation = makeMutation(editReviewMutation);
const deleteReviewMutation = gql`
  mutation ProductReviewDelete($id: ID!) {
    productReviewDelete(id: $id) {
      errors {
        message
      }
    }
  }
`;
export const useDeleteReviewMutation = makeMutation(deleteReviewMutation);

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
export const useUpdateAdminReplyMutation = makeMutation(
  updateAdminReplyMutation
);

const createReviewCsvMutation = gql`
  mutation file($csv_file: Upload!) {
    createReviewCsv(csvFile: $csv_file) {
      reviews {
        id
        isPublished
        images(first: 10) {
          edges {
            node {
              url
            }
          }
        }
      }
      createReviewError {
        message
        field
        code
      }
    }
  }
`;

export const useProductReviewCSV = makeMutation(createReviewCsvMutation);

const productReviewImageCreate = gql`
  mutation ProductReviewImageUpdate($input: ProductReviewImageCreateInput!) {
    productReviewImageCreate(input: $input) {
      productReview {
        id
      }
      image {
        id
      }
      productErrors {
        message
      }
      errors {
        message
      }
    }
  }
`;

export const useProductReviewImageCreate = makeMutation(
  productReviewImageCreate
);

const productReviewImageUpdate = gql`
  mutation ProductReviewImageUpdate(
    $id: ID!
    $input: ProductReviewImageCreateInput!
  ) {
    productReviewImageUpdate(id: $id, input: $input) {
      productReview {
        id
      }
      image {
        id
      }
      productErrors {
        message
      }
      errors {
        message
      }
    }
  }
`;

export const useProductReviewImageUpdate = makeMutation(
  productReviewImageUpdate
);

const productReviewImageDelete = gql`
  mutation ProductReviewImageDelete($id: ID!) {
    productReviewImageDelete(id: $id) {
      productReview {
        id
      }
      image {
        id
      }
      productErrors {
        message
      }
      errors {
        message
      }
    }
  }
`;

export const useProductReviewImageDelete = makeMutation(
  productReviewImageDelete
);

export const productReviewBulkDeleteMutation = gql`
  ${productErrorFragment}
  mutation ProductReviewsBulkDelete($ids: [ID!]!) {
    productReviewBulkDelete(ids: $ids) {
      errors: productErrors {
        ...ProductErrorFragment
      }
    }
  }
`;
export const useProductReviewBulkDeleteMutation = makeMutation(
  productReviewBulkDeleteMutation
);

export const productReviewCreateMutation = gql`
  mutation CreateProductReview($input: ProductReviewInput!) {
    productReviewCreate(input: $input) {
      productReview {
        id
        userName
      }
      errors: productReviewErrors {
        field
        message
      }
    }
  }
`;
export const useReviewCreateMutation = makeMutation(
  productReviewCreateMutation
);
