import makeQuery from "@saleor/hooks/makeQuery";
import gql from "graphql-tag";

export const orderSearch = gql`
  query OrderSearch(
    $first: Int!
    $after: String
    $filter: OrderFilterInput
    $sortBy: OrderSortingInput
  ) {
    orders(first: $first, after: $after, filter: $filter, sortBy: $sortBy) {
      pageInfo {
        endCursor
        hasNextPage
        hasPreviousPage
        startCursor
      }
      totalCount
      edges {
        cursor
        node {
          id
          number
          deliveryDate
          created
          user {
            id
            email
            firstName
            lastName
            phone
            defaultShippingAddress {
              id
              streetAddress1
              streetAddress2
              city
              cityArea
              companyName
              postalCode
              country {
                code
              }
              countryArea
            }
          }
          status
        }
      }
    }
  }
`;

export const useCustomerOrderSearch = makeQuery<any, any>(orderSearch);
