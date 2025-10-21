import makeQuery from "@saleor/hooks/makeQuery";
import gql from "graphql-tag";

export const territoryList = gql`
  query TerritoryList(
    $first: Int
    $after: String
    $filter: TerritoryFilterInput
    $filterTsm: TerritoryEventFilterInput
  ) {
    territories(first: $first, after: $after, filter: $filter) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      totalCount
      edges {
        node {
          id
          approvalStatus
          actions
          store {
            id
            clientCode
            clientName
            territoryId
            storeEmail
            storePhone
            storeAddress {
              id
              streetAddress1
              streetAddress2
              city
              cityArea
              postalCode
              countryArea
              companyName
            }
          }
          name
          status
          events(first: 1, filter: $filterTsm) {
            edges {
              node {
                user {
                  firstName
                  lastName
                  email
                  isStaff
                  staffType
                  phone
                }
              }
            }
            totalCount
          }
        }
      }
    }
  }
`;

export const useTerritoryListingQuery = makeQuery<any, any>(
  territoryList,
  false
);
