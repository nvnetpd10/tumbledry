import makeQuery from "@saleor/hooks/makeQuery";
import gql from "graphql-tag";

export const globalSearchList = gql`
  query GlobalSearchQuery($search: String) {
    globalSearch(search: $search) {
      orders {
        id
        number
        userEmail
        paymentStatus
      }
      products {
        id
        name
        slug
      }
      customers {
        id
        email
        firstName
        lastName
        phone
      }
      vouchers {
        id
        code
        rule {
          id
          name
          slug
        }
      }
      shopmeta {
        fieldName
        fieldValue
      }
    }
  }
`;

export const updatedGlobalSearchList = gql`
  query GlobalSearchQuery($search: String) {
    globalSearch(search: $search) {
      orders {
        id
        number
        userEmail
        paymentStatus
      }
      products {
        id
        name
        slug
      }
      customers {
        id
        email
        firstName
        lastName
        phone
      }
      vouchers {
        id
        code
        rule {
          id
          name
          slug
        }
      }
      shopmeta {
        fieldName
        fieldValue
      }
      blogs {
        id
        title
        slug
        isPublished
      }
    }
  }
`;

export const useGlobalSearchList = makeQuery(globalSearchList);
