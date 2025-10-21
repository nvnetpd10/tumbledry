import makeMutation from "@saleor/hooks/makeMutation";
import gql from "graphql-tag";

const addTags = gql`
  mutation AddTags($id: ID!, $tags: [String]) {
    addTags(id: $id, tags: $tags) {
      message
      tagErrors {
        field
        message
        code
      }
    }
  }
`;
export const useAddTags = makeMutation(addTags);

const removeTags = gql`
  mutation RemoveTags($id: ID!, $tags: [String]) {
    removeTags(id: $id, tags: $tags) {
      message
      tagErrors {
        field
        message
        code
      }
    }
  }
`;
export const useRemoveTags = makeMutation(removeTags);
