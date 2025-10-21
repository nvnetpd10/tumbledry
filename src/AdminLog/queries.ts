import makeQuery from "../hooks/makeQuery";
import gql from "graphql-tag";

export const apiCallList = gql`
  query AdminLogList(
    $first: Int
    $after: String
    $last: Int
    $before: String
    $filter: ApiCallsFilterInput
    $sort: ApiCallsSortType
  ) {
    apiCalls(
      first: $first
      after: $after
      before: $before
      last: $last
      filter: $filter
      sortBy: $sort
    ) {
      pageInfo {
        hasNextPage
        endCursor
        hasPreviousPage
        startCursor
      }
      edges {
        node {
          created
          userEmail
          user {
            firstName
            lastName
          }
          apiName
          actionPerformed
          description
          id
        }
      }
      totalCount
    }
  }
`;
export const useAdminLoginListQuery = makeQuery(apiCallList);

export const apiCallDetails = gql`
  query AdminLogDetails($id: ID!) {
    apiCall(id: $id) {
      created
      userEmail
      user {
        firstName
        lastName
      }
      apiName
      actionPerformed
      description
      id
      created
    }
  }
`;
export const useAdminLoginDetailsQuery = makeQuery(apiCallDetails);
