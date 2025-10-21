import gql from "graphql-tag";

export const CREATE_GROUP_MUTATION = gql`
  mutation CollectionCreate(
    $name: String
    $isPublished: Boolean
    $products: [ID]
    $service: ID!
  ) {
    collectionCreate(
      input: {
        name: $name
        isPublished: $isPublished
        products: $products
        service: $service
      }
    ) {
      collection {
        id
        name
        slug
      }
      productErrors {
        field
        message
        code
        attributes
      }
    }
  }
`;

export const GROUP_ADD_PRODUCTS_MUTATION = gql`
  mutation CollectionAddProducts($collectionId: ID!, $products: [ID]!) {
    collectionAddProducts(collectionId: $collectionId, products: $products) {
      collection {
        products(first: 100) {
          edges {
            node {
              slug
            }
          }
        }
      }
      productErrors {
        field
        message
        code
        attributes
      }
    }
  }
`;

export const GROUP_REMOVE_PRODUCTS_MUTATION = gql`
  mutation CollectionRemoveProducts($collectionId: ID!, $products: [ID]!) {
    collectionRemoveProducts(collectionId: $collectionId, products: $products) {
      collection {
        products(first: 100) {
          edges {
            node {
              slug
            }
          }
        }
      }
      productErrors {
        field
        message
        code
        attributes
      }
    }
  }
`;

export const GROUP_COLLECTION_DELETE = gql`
  mutation CollectionDelete($collectionId: ID!) {
    collectionDelete(id: $collectionId) {
      productErrors {
        field
        message
        code
        attributes
      }
    }
  }
`;

export const GROUP_UPDATE_NAME = gql`
  mutation UPDATENAME($collectionId: ID!, $name: String) {
    collectionUpdate(
      id: $collectionId
      input: { name: $name, isPublished: true }
    ) {
      collection {
        id
        name
        slug
      }
      productErrors {
        field
        message
        code
        attributes
      }
    }
  }
`;
