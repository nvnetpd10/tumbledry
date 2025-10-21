import { pageInfoFragment } from "@saleor/fragments/pageInfo";
import makeTopLevelSearch from "@saleor/hooks/makeTopLevelSearch";
import gql from "graphql-tag";

export const searchProductUpsellVariants = gql`
  ${pageInfoFragment}
  query SearchProductUpsellVariants(
    $after: String
    $first: Int!
    $query: String!
  ) {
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
          images {
            id
            alt
            url
            sortOrder
          }
          attributes {
            values {
              id
              name
              slug
            }
            attribute {
              id
              name
              slug
            }
          }
          metadata {
            key
            value
          }
          pricing {
            priceUndiscounted {
              gross {
                currency
                amount
              }
              net {
                currency
                amount
              }
            }
            price {
              gross {
                currency
                amount
              }
              net {
                currency
                amount
              }
            }
          }
          product {
            id
            name
            weight {
              value
            }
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

export default makeTopLevelSearch(searchProductUpsellVariants);
