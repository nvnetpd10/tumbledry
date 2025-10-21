import gql from "graphql-tag";

export const clientExtraDataQuery = gql`
  query ClientExtraData($id: ID!, $key: String) {
    clientExtraData(id: $id, key: $key) {
      id
      key
      value
    }
  }
`;
