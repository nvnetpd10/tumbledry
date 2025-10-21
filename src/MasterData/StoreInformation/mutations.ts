import gql from "graphql-tag";
import makeMutation from "@saleor/hooks/makeMutation";

export const DeleteService = gql`
  mutation deleteService($deleteServiceId: ID!) {
    serviceDelete(id: $deleteServiceId) {
      serviceUnit {
        id
      }
      serviceError {
        field
        message
        code
      }
    }
  }
`;

export const useDeleteService = makeMutation(DeleteService);