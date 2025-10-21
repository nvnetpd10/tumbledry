import makeQuery from "@saleor/hooks/makeQuery";
import { TypedQuery } from "@saleor/queries";
import gql from "graphql-tag";

import {
  ComboDetailsQuery,
  ComboDetailsQueryVariables
} from "./types/ComboDetailsQuery";
import {
  ComboListQuery,
  ComboListQueryVariables
} from "./types/ComboListQuery";

export const comboListQuery = gql`
  query ComboListQuery(
    $before: String
    $after: String
    $first: Int
    $last: Int
  ) {
    combos(before: $before, after: $after, first: $first, last: $last) {
      edges {
        node {
          id
          createdAt
          isPublished
          publicationDate
          variant {
            id
            name
            sku
            product {
              id
              name
              thumbnail {
                alt
                url
              }
              isPublished
              productType {
                id
                name
              }
            }
          }

          variants(before: $before, after: $after, first: $first, last: $last) {
            totalCount
            pageInfo {
              endCursor
              startCursor
              hasNextPage
              hasPreviousPage
            }
            edges {
              node {
                id
                name
                sku
                product {
                  id
                  name
                  thumbnail {
                    alt
                    url
                  }
                  isPublished
                  productType {
                    id
                    name
                  }
                }
              }
            }
          }
        }
      }
      pageInfo {
        hasPreviousPage
        hasNextPage
        startCursor
        endCursor
      }
    }
  }
`;

export const useComboListQuery = makeQuery<
  ComboListQuery,
  ComboListQueryVariables
>(comboListQuery);

export const comboDetailsQuery = gql`
  query ComboDetailsQuery(
    $before: String
    $after: String
    $first: Int
    $last: Int
    $id: ID
  ) {
    combos(
      before: $before
      after: $after
      first: $first
      last: $last
      id: $id
    ) {
      edges {
        node {
          id
          createdAt
          isPublished
          publicationDate
          variant {
            id
            name
            sku
            product {
              id
              name
              thumbnail {
                alt
                url
              }
              isPublished
              productType {
                id
                name
              }
            }
          }

          variants(before: $before, after: $after, first: $first, last: $last) {
            totalCount
            pageInfo {
              endCursor
              startCursor
              hasNextPage
              hasPreviousPage
            }
            edges {
              node {
                id
                name
                sku
                product {
                  id
                  name
                  thumbnail {
                    alt
                    url
                  }
                  isPublished
                  productType {
                    id
                    name
                  }
                }
              }
            }
          }
        }
      }
      pageInfo {
        hasPreviousPage
        hasNextPage
        startCursor
        endCursor
      }
    }
  }
`;

export const TypedComboDetailsQuery = TypedQuery<
  ComboDetailsQuery,
  ComboDetailsQueryVariables
>(comboDetailsQuery);

export const useComboDetailsQuery = makeQuery<
  ComboDetailsQuery,
  ComboDetailsQueryVariables
>(comboDetailsQuery);
