import gql from "graphql-tag";

export const fragmentUser = gql`
  fragment User on User {
    id
    email
    firstName
    lastName
    staffType
    isStaff
    phone
    userPermissions {
      code
      name
    }
    permissionGroups {
      id
      name
    }
    client {
      id
      clientCode
      clientName
      storeType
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
    avatar {
      url
    }
    client {
      clientCode
      clientName
      GSTNumber
      storeAddress {
        city
        countryArea
        postalCode
      }
    }
  }
`;
