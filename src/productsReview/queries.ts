import { pageInfoFragment } from "@saleor/fragments/pageInfo";
import {
  fragmentMoney,
  fragmentVariant,
  productFragment,
  productFragmentDetails,
  productVariantAttributesFragment
} from "@saleor/fragments/products";
import { taxTypeFragment } from "@saleor/fragments/taxes";
import { warehouseFragment } from "@saleor/fragments/warehouses";
import makeQuery from "@saleor/hooks/makeQuery";
import gql from "graphql-tag";

import { CountAllProducts } from "./types/CountAllProducts";

import {
  GridAttributes,
  GridAttributesVariables
} from "./types/GridAttributes";
import {
  InitialProductFilterData,
  InitialProductFilterDataVariables
} from "./types/InitialProductFilterData";

import {
  ProductReviews,
  ProductReviewsVariables
} from "./types/ProductReviews";

const initialProductFilterDataQuery = gql`
  query InitialProductFilterData(
    $categories: [ID!]
    $collections: [ID!]
    $productTypes: [ID!]
  ) {
    attributes(first: 100, filter: { filterableInDashboard: true }) {
      edges {
        node {
          id
          name
          slug
          values {
            id
            name
            slug
          }
        }
      }
    }
    categories(first: 100, filter: { ids: $categories }) {
      edges {
        node {
          id
          name
        }
      }
    }
    collections(first: 100, filter: { ids: $collections }) {
      edges {
        node {
          id
          name
        }
      }
    }
    productTypes(first: 100, filter: { ids: $productTypes }) {
      edges {
        node {
          id
          name
        }
      }
    }
  }
`;
export const useInitialProductFilterDataQuery = makeQuery<
  InitialProductFilterData,
  InitialProductFilterDataVariables
>(initialProductFilterDataQuery);

const getProductReviewsAll = gql`
  query ProductReviewsAll(
    $first: Int
    $after: String
    $before: String
    $last: Int
    $filter: ProductReviewFilterInput
    $sort: ProductReviewOrder
  ) {
    productReviewsAll(
      first: $first
      before: $before
      after: $after
      last: $last
      filter: $filter
      sortBy: $sort
    ) {
      edges {
        node {
          id
          rating
          created
          review
          title
          userName
          verified
          adminReply
          isPublished
          phone
          userName
          userEmail
          user {
            id
          }
          product {
            id
            name
            thumbnail {
              url
            }
          }
        }
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      totalCount
    }
  }
`;
export const useProductReviewsAllQuery = makeQuery<
  ProductReviews,
  ProductReviewsVariables
>(getProductReviewsAll);

const countAllProductsQuery = gql`
  query CountAllProducts {
    products {
      totalCount
    }
  }
`;
export const useCountAllProducts = makeQuery<CountAllProducts, null>(
  countAllProductsQuery
);

const availableInGridAttributes = gql`
  ${pageInfoFragment}
  query GridAttributes($first: Int!, $after: String, $ids: [ID!]!) {
    availableInGrid: attributes(
      first: $first
      after: $after
      filter: { availableInGrid: true, isVariantOnly: false }
    ) {
      edges {
        node {
          id
          name
        }
      }
      pageInfo {
        ...PageInfoFragment
      }
      totalCount
    }

    grid: attributes(first: 25, filter: { ids: $ids }) {
      edges {
        node {
          id
          name
        }
      }
    }
  }
`;
export const useAvailableInGridAttributesQuery = makeQuery<
  GridAttributes,
  GridAttributesVariables
>(availableInGridAttributes);

const getProductReviews = gql`
  query ProductReviews($product: ID!) {
    productReviews(product: $product, first: 5) {
      edges {
        node {
          id
          rating
          review
          userName
          isPublished
          adminReply
          verified
          created
          user {
            id
            firstName
            lastName
          }
        }
      }
    }
  }
`;
export const useProductReviewsQuery = makeQuery<
  ProductReviews,
  ProductReviewsVariables
>(getProductReviews);

const reviewDetailsQuery = gql`
  query ReviewDetails($id: ID) {
    productReview(id: $id) {
      id
      rating
      created
      review
      title
      userName
      verified
      adminReply
      isPublished
      phone
      publishedDate
      userName
      userEmail
      user {
        id
        email
      }
      helpfulRatings
      product {
        id
        name
        thumbnail {
          url
        }
      }
      images(first: 100) {
        edges {
          node {
            id
            image
            url
          }
        }
      }
    }
  }
`;

export const useReviewDetails = makeQuery(reviewDetailsQuery);
