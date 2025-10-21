import { pageInfoFragment } from "@saleor/fragments/pageInfo";
import makeTopLevelSearch from "@saleor/hooks/makeTopLevelSearch";
import gql from "graphql-tag";

import {
  SearchProductVariants,
  SearchProductVariantsVariables
} from "./types/SearchProductVariants";

export const searchProductVariants = gql`
  ${pageInfoFragment}
  query SearchProductVariants($after: String, $first: Int!, $query: String!) {
    search: productVariants(
      after: $after
      first: $first
      filter: { search: $query }
    ) {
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
          }
        }
      }
      pageInfo {
        ...PageInfoFragment
      }
    }
  }
`;

export default makeTopLevelSearch<
  SearchProductVariants,
  SearchProductVariantsVariables
>(searchProductVariants);
