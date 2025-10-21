import gql from "graphql-tag";

export const userExtraData = gql`
  query userExtradata($id: ID!, $first: Int, $user: ID!) {
    birthday: userExtraDatas(
      first: $first
      filter: { user: $user, client: $id, key: "birthday" }
    ) {
      edges {
        node {
          id
          key
          value
        }
      }
    }
    anniversary: userExtraDatas(
      first: $first
      filter: { user: $user, client: $id, key: "anniversary" }
    ) {
      edges {
        node {
          id
          key
          value
        }
      }
    }
  }
`;


export const userExtraDataCreate = gql`
  mutation userExtraDataCreate($input: UserExtraDataInput!) {
    userExtraDataCreate(input: $input) {
      userExtraData {
        id
        key
        value
      }
      UserExtraDataErrors {
        field
        message
        code
      }
    }
  }
`;

export const userExtraDataUpdate = gql`
  mutation userExtradataUpdate($input: UserExtraDataInput!, $id: ID!) {
    userExtraDataUpdate(id: $id, input: $input) {
      userExtraData {
        id
        key
        client {
          clientName
          id
        }
        value
      }
      UserExtraDataErrors {
        field
        message
        code
      }
    }
  }
`;
