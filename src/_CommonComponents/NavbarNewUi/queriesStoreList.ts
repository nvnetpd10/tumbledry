import makeQuery from "@saleor/hooks/makeQuery";
import gql from "graphql-tag";

const storeListDetailedQuery = gql`
  query storeListDetailed($first: Int, $filter: ClientFilterInput) {
    clients(first: $first, filter: $filter) {
      edges {
        node {
          id
          clientCode
          clientName
          storeAddress {
            city
            postalCode
            streetAddress1
            streetAddress2
            countryArea
            isDefaultShippingAddress
            isDefaultBillingAddress
            __typename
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


export const useStoreListDetailedQuery = makeQuery<any, any>(
  storeListDetailedQuery,
  false
);
