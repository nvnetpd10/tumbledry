import makeQuery from "@saleor/hooks/makeQuery";
import gql from "graphql-tag";
import {
  categoriesListing,
  categoriesListingVariables
} from "./types/categoriesListing";
import {
  garmentlisting,
  garmentlistingVariables
} from "./types/garmentlisting";

const categorieslisting = gql`
  query categoriesListing($first: Int, $filter: GarmentCategoryFilterInput) {
    garmentCategories(first: $first, filter: $filter) {
      edges {
        node {
          id
          name
        }
      }
    }
  }
`;

export const garmentListing = gql`
  query garmentlisting(
    $first: Int
    $last: Int
    $sortBy: GarmentOrder
    $filter: GarmentFilterInput
    $after: String
    $before: String
    $service: ID
  ) {
    garments(
      first: $first
      last: $last
      sortBy: $sortBy
      before: $before
      after: $after
      filter: $filter
    ) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      edges {
        node {
          category {
            id
            name
          }
          productSet(first: 1) {
            edges {
              node {
                variants {
                  id
                  name
                  price {
                    currency
                    amount
                    localized
                  }
                }
              }
            }
          }
          products(first: 1, service: $service) {
            edges {
              node {
                name
                id
                variants {
                  id
                  name
                  price {
                    amount
                    currency
                  }
                }
                category {
                  name
                  slug
                  id
                }
              }
            }
          }
          name
          id
          price
          icon {
            url
            alt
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

export const defectDescriptions = gql`
  query defectAndDescriptions($first: Int) {
    defectAndDescriptions(first: $first) {
      edges {
        node {
          id
          name
        }
      }
    }
  }
`;

export const customerWallet = gql`
  query Customers($first: Int, $filter: CustomerFilterInput) {
    customers(filter: $filter, first: $first) {
      edges {
        node {
          id
          walletBalance
        }
      }
    }
  }
`;

export const useCategoiesListing = makeQuery<
  categoriesListing,
  categoriesListingVariables
>(categorieslisting);

export const useGarmentListing = makeQuery<
  garmentlisting,
  garmentlistingVariables
>(garmentListing);

export const useDefectDescriptions = makeQuery<any, any>(defectDescriptions);

export const useCustomerWallet = makeQuery<any, any>(customerWallet);
