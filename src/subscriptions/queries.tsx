import makeQuery from "@saleor/hooks/makeQuery";
import gql from "graphql-tag";

import {
  subscriptionsListing,
  subscriptionsListingVariables
} from "./types/subscriptionsListing";

export const subscriptionsListQuery = gql`
  query subscriptionsListing(
    $before: String
    $after: String
    $first: Int
    $last: Int
    $id: ID
    $user: ID
    $product: ID
  ) {
    subscriptions(
      before: $before
      after: $after
      first: $first
      last: $last
      id: $id
      user: $user
      product: $product
    ) {
      edges {
        node {
          id
          user {
            id
            firstName
            lastName
          }
          product {
            id
            name
          }
          quantity
          quantityIndex
          quantityLength
          startDate
          endDate
        }
        cursor
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
    }
  }
`;

export const useSubscriptionsQuery = makeQuery<
  subscriptionsListing,
  subscriptionsListingVariables
>(subscriptionsListQuery);
