import gql from "graphql-tag";
import makeMutation from "@saleor/hooks/makeMutation";

const UpdateClientStatus = gql`
  mutation UpdateClientStatus($client: ID!, $input: FarzicomClientDataInput!) {
    clientUpdate(client: $client, input: $input) {
      client {
        clientName
        status
      }
      clientErrors {
        field
        message
      }
    }
  }
`;

export const useUpdateClientStatus = makeMutation<any, any>(UpdateClientStatus);

const AddStore = gql`
  mutation AddStore(
    $storeAddress: AddressInput
    $clientInput: ClientOnBoardInput!
  ) {
    clientOnBoard(storeAddress: $storeAddress, clientInput: $clientInput) {
      clientErrors {
        field
        message
      }
      client {
        clientName
        clientUuid
        id
        platform
        storeUrl
      }
    }
  }
`;

export const useAddStore = makeMutation<any, any>(AddStore);

const clientExport = gql`
  mutation clientExport($input: ExportClientsInput!) {
    clientExport(input: $input) {
      exportFile {
        id
        url
      }
      exportErrors {
        field
        message
        code
      }
    }
  }
`;

export const useclientExport = makeMutation<any, any>(clientExport);
