import makeQuery from "@saleor/hooks/makeQuery";
import gql from "graphql-tag";

const StoreList = gql`
  query Stores(
    $first: Int
    $after: String
    $last: Int
    $before: String
    $filter: ClientFilterInput
    $sortBy: ClientOrder
  ) {
    clients(
      first: $first
      after: $after
      before: $before
      last: $last
      filter: $filter
      sortBy: $sortBy
    ) {
      edges {
        node {
          id
          clientName
          clientCode
          status
          storeOwner
          actionableStatus
          totalCustomers
          storeAddress {
            city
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

export const useStoreList = makeQuery<any, any>(StoreList);

