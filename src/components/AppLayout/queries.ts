import gql from "graphql-tag";
import makeQuery from "../../hooks/makeQuery";

export const clientsList = gql`
  query clientList($userId: ID!, $first: Int) {
    userClients(userId: $userId, first: $first) {
      edges {
        node {
          clientId {
            id
            clientName
            storeUrl
            platform
            fullyOnBoarded
          }
        }
      }
    }
  }
`;

export const sideMenuList = gql`
  query sideMenuList {
    menuV2(id: "TWVudVYyOjc=") {
      id
      name
      slug
      items {
        id
        name
        url
        path
        image {
          url
        }
        children {
          id
          name
          url
          path
          image {
            url
          }
        }
      }
    }
  }
`;

export const useMenuQuery = makeQuery(sideMenuList, false);

export const useClientListQuery = makeQuery(clientsList);
