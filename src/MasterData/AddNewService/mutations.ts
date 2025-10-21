import gql from "graphql-tag";
import makeMutation from "@saleor/hooks/makeMutation";
import {
  CreateService_serviceCreate,
  CreateServiceVariables
} from "./types/CreateService";
import {
  CreateTopUpService_createTopUpService,
  CreateTopUpServiceVariables
} from "./types/CreateTopUpService";
import {
  UpdateService_serviceUpdate,
  UpdateServiceVariables
} from "./types/UpdateService";

const CreateService = gql`
  mutation CreateService($serviceCreateInput: ServiceUnitsCreateInput) {
    serviceCreate(input: $serviceCreateInput) {
      serviceErrors {
        field
        message
      }
      serviceUnit {
        name
        id
      }
    }
  }
`;

export const useCreateService = makeMutation<
  CreateServiceVariables,
  CreateService_serviceCreate
>(CreateService);

const CreateTopUpService = gql`
  mutation CreateTopUpService(
    $topupServiceCreateInput: TopUpServiceCreateInput
  ) {
    createTopUpService(input: $topupServiceCreateInput) {
      serviceErrors {
        field
        message
      }
      serviceUnit {
        name
        id
      }
    }
  }
`;

export const useCreateTopUpService = makeMutation<
  CreateTopUpServiceVariables,
  CreateTopUpService_createTopUpService
>(CreateTopUpService);

const UpdateService = gql`
  mutation UpdateService(
    $updateServiceId: ID
    $updateServiceInput: ServiceUnitsInput
  ) {
    serviceUpdate(id: $updateServiceId, input: $updateServiceInput) {
      serviceError {
        field
        message
      }
      serviceUnit {
        name
        id
      }
    }
  }
`;

export const useUpdateService = makeMutation<
  UpdateServiceVariables,
  UpdateService_serviceUpdate
>(UpdateService);

const UpdateTopUpService = gql`
  mutation(
    $updateTopUpServiceId: ID
    $updateTopUpServiceInput: TopUpServiceCreateInput
  ) {
    updateTopUpService(
      id: $updateTopUpServiceId
      input: $updateTopUpServiceInput
    ) {
      serviceUnit {
        id
        name
      }
    }
  }
`;

export const useUpdateTopUpService = makeMutation<
  UpdateServiceVariables,
  UpdateService_serviceUpdate
>(UpdateTopUpService);
