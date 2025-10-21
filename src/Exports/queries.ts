import makeQuery from "@saleor/hooks/makeQuery";
import gql from "graphql-tag";

const exportListQuery = gql`
  query ExportListQuery(
    $first: Int
    $last: Int
    $after: String
    $before: String
    $filter: ExportFileFilterInput
    $sort: ExportFileSortingInput
  ) {
    exportFiles(
      first: $first
      last: $last
      after: $after
      before: $before
      filter: $filter
      sortBy: $sort
    ) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      edges {
        node {
          id
          createdAt
          status
          updatedAt
          url
          user {
            firstName
            lastName
            email
          }
        }
        cursor
      }
      totalCount
    }
  }
`;

export const useExportListQuery = makeQuery(exportListQuery);
