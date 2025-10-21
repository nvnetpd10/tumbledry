import makeQuery from "@saleor/hooks/makeQuery";
import gql from "graphql-tag";

const storeListQuery = gql`
  query storeList($first: Int, $filter: ClientFilterInput) {
    clients(first: $first, filter: $filter) {
      edges {
        node {
          id
          clientCode
          clientName
          storeAddress {
            city
            postalCode
            countryArea
          }
          tsm {
            id
            firstName
            lastName
            phone
            email
            avatar {
              url
              alt
            }
          }
        }
      }
    }
  }
`;

export const useStoreListQuery = makeQuery<any, any>(storeListQuery, false);
