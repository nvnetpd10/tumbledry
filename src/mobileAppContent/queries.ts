import gql from "graphql-tag";
import makeQuery from "@saleor/hooks/makeQuery";

const cmsblockquery = gql`
  query cmsblockquery($last: Int, $filter: CmsBlockFilterInput) {
    cmsBlocks(last: $last, filter: $filter) {
      edges {
        node {
          id
          group
          name
          description
          isActive
          cmsContent(last: 100) {
            edges {
              node {
                id
                key
                value
                type
                typedValue
              }
            }
          }
          cmsStores(last: 5) {
            edges {
              node {
                id
                store {
                  clientName
                  clientCode
                }
              }
            }
          }
        }
      }
    }
  }
`;

export const usecmsblockquery = makeQuery<any, any>(cmsblockquery);
