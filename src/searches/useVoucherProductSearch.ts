import makeTopLevelSearch from "@saleor/hooks/makeTopLevelSearch";
import gql from "graphql-tag";

export const voucherSearchProducts = gql`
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
        }
      }
      pageInfo {
        endCursor
        hasNextPage
        hasPreviousPage
        startCursor
      }
    }
  }
`;

export default makeTopLevelSearch(voucherSearchProducts);
