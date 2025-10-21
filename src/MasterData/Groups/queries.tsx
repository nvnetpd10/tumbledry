import gql from "graphql-tag";

export const GROUPS_QUERY = gql`
  query ServiceUnits(
    $first: Int
    $clients: [ID]
    $serviceType: [ServiceTypeFilterEnum]
    $sortBy: ServiceOrder
  ) {
    serviceUnits(
      first: $first
      filter: { clients: $clients, serviceType: $serviceType }
      sortBy: $sortBy
    ) {
      edges {
        node {
          id
          name
          category {
            products(first: 100) {
              edges {
                node {
                  id
                  name
                  thumbnail {
                    url
                  }
                }
              }
            }
          }
        }
      }
    }
  }
`;

export const GET_GROUP_QUERY = gql`
  query getCollections($first: Int, $services: [ID]) {
    collections(first: $first, filter: { services: $services }) {
      totalCount
      edges {
        node {
          id
          name
          products(first: 100) {
            edges {
              node {
                id
                name
                slug
                thumbnail {
                  url
                }
              }
            }
          }
        }
      }
    }
  }
`;
