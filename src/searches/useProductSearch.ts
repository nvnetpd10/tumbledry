import { pageInfoFragment } from "@saleor/fragments/pageInfo";
import makeTopLevelSearch from "@saleor/hooks/makeTopLevelSearch";
import gql from "graphql-tag";

import { fragmentMoney } from "./../fragments/products";
import {
  SearchProducts,
  SearchProductsVariables
} from "./types/SearchProducts";

export const searchProducts = gql`
  ${pageInfoFragment}
  ${fragmentMoney}
  query SearchProducts($after: String, $first: Int!, $query: String!) {
    search: products(
      after: $after
      first: $first
      filter: { searchAdmin: $query }
    ) {
      edges {
        node {
          id
          name
          isPublished
          defaultVariant {
            id
            name
            sku
            images {
              id
              url
            }
            price {
              ...Money
            }
            metadata {
              key
              value
            }
            quantityAvailable
          }
          productType {
            id
            name
          }
          thumbnail {
            url
          }
          variants {
            id
            sku
          }
          isAvailableForPurchase
        }
      }
      pageInfo {
        ...PageInfoFragment
      }
    }
  }
`;

export default makeTopLevelSearch<SearchProducts, SearchProductsVariables>(
  searchProducts
);
