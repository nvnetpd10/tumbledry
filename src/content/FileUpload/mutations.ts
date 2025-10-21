import makeMutation from "@saleor/hooks/makeMutation";
import gql from "graphql-tag";

import {
  CreateFileHostingMutation,
  CreateFileHostingMutationVariables
} from "./types/CreateFileHostingMutation";

export const createFileHosting = gql`
  mutation CreateFileHostingMutation($input: HostingInput!) {
    createHostingFile(input: $input) {
      hosting {
        id
        name
        image
        imageUrl
      }
      errors {
        field
        message
      }
    }
  }
`;
export const useCreateFileHostingMutation = makeMutation<
  CreateFileHostingMutation,
  CreateFileHostingMutationVariables
>(createFileHosting);
