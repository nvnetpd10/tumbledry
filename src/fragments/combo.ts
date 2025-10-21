import gql from "graphql-tag";

export const fragmentCombo = gql`
  fragment ComboFragment on ComboType {
    id
    createdAt
    isPublished
    variant {
      id
      name
      product {
        id
        name
      }
    }
  }
`;
