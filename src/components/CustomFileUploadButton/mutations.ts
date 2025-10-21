import makeMutation from "@saleor/hooks/makeMutation";
import gql from "graphql-tag";

export const createFileHostingMultiple = gql`
  mutation createFileHostingMul($input: [HostingNoAuthInput]!) {
    createHostingFileNoAuthMultiple(input: $input) {
      errors {
        field
        message
      }
      hostingNoAuth {
        id
        name
        file
        fileUrl
      }
    }
  }
`;

export const useCreateFileHostingMutationMul = makeMutation<any, any>(
  createFileHostingMultiple
);
