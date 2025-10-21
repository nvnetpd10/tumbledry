import makeMutation from "@saleor/hooks/makeMutation";
import gql from "graphql-tag";
import { pickUpUpdate, pickUpUpdateVariables } from "./types/pickUpUpdate";

const createPickupMutation = gql`
  mutation CreatePickup(
    $customer: ID
    $additionalNotesInput: [AdditionalNotesInput!]
    $date: Date!
    $startTime: Time!
    $endTime: Time!
    $isExpress: Boolean
    $client: ID
    $source: PickupSourceInputEnum
  ) {
    pickUpCreate(
      input: {
        customer: $customer
        additionalNotesInput: $additionalNotesInput
        isExpress: $isExpress
        slot: { date: $date, startTime: $startTime, endTime: $endTime }
        client: $client
        source: $source
      }
    ) {
      errors {
        field
        message
      }
      pickUp {
        id
        createdOn
        updatedAt
        status
        isExpress
      }
      pickUpErrors {
        field
        message
        code
      }
    }
  }
`;

export const useCreatePickup = makeMutation<any, any>(createPickupMutation);

export const updatePickupMutation = gql`
  mutation UpdatePickup(
    $id: ID!
    $input: PickUpCreateInput
  ) {
    pickUpUpdate(
      id: $id
      input: $input
    ) {
      errors {
        field
        message
      }
      pickUp {
        id
        createdOn
        updatedAt
        status
        isExpress
      }
      pickUpErrors {
        field
        message
        code
      }
    }
  }
`


export const createPickupFrequency = gql`
  mutation CreatePickupFrequency($input: FrequencyInput) {
    createFrequencyForPickup(input: $input) {
      errors {
        field
        message
      }
      pickUpErrors {
        field
        message
      }

      frequency {
        id
      }
    }
  }
`;

export const useCreateFrequencyForPickup = makeMutation<any, any>(
  createPickupFrequency);

export const updatePickupFrequency = gql `
  mutation UpdatePickupFrequency($id: ID!, $input: FrequencyInput){
      updateFrequencyForPickup(id: $id, input: $input){
        errors{
          field
          message
        }
        pickUpErrors{
          field
          message
        }

        frequency{
          id
        }
      }
    }
`;
export const useUpdatePickupFrequency = makeMutation<any, any>(updatePickupFrequency);

export const createDropOffMutation = gql`
  mutation CreateDropOff($order: ID!, $runner: ID, $dropOffDate: DateTime) {
    dropOffCreate(
      input: { dropOffDate: $dropOffDate, order: $order, runner: $runner }
    ) {
      errors {
        field
        message
      }
      dropOff {
        id
        createdOn
        updatedAt
        status
        dropOffDate
      }
      dropOffErrors {
        field
        message
        code
      }
    }
  }
`;

const pickUpUpdateMutation = gql`
  mutation pickUpUpdate($id: ID!, $input: PickUpCreateInput) {
    pickUpUpdate(id: $id, input: $input) {
      pickUpErrors {
        message
        field
      }
      pickUp {
        id
        runner {
          id
        }
        status
        isExpress
        customer {
          id
          email
        }
      }
    }
  }
`;

const exportPickup = gql`
  mutation EXPORTPICKUP($input: ExportPickUpInput!) {
    exportPickUp(input: $input) {
      exportFile{
        id
      }
      exportErrors {
        field
        message
        code
      }
    }
  }
`;

export const usePickUpUpdate = makeMutation<
  pickUpUpdate,
  pickUpUpdateVariables
>(updatePickupMutation);

export const useExportPickup = makeMutation<any, any>(exportPickup);

export const updateDropOffMutation = gql`
  mutation updatedrops($id: ID, $input: DropOffCreateInput) {
    dropOffUpdate(id: $id, input: $input) {
      dropOff {
        dropOffDate
        status
        additionalNotes(first: 1) {
          edges {
            node {
              note
            }
          }
        }
        order {
          status
          user {
            id
            firstName
          }
        }
        runner {
          id
          firstName
          lastName
        }
      }
      dropOffErrors {
        message
      }
    }
  }
`;

export const useUpdateDropOff = makeMutation<any, any>(updateDropOffMutation);

const bulkAssignRunnerToPickup = gql`
  mutation bulkRunnerAssignToPickup($ids: [ID!]!, $runner: ID!, $storeId: ID!) {
    bulkRunnerAssignToPickup(ids: $ids, runner: $runner, storeId: $storeId) {
      count
      pickUpErrors {
        field
        message
        code
      }
    }
  }
`;

export const useBulkAssignRunnerToPickup = makeMutation<any, any>(
  bulkAssignRunnerToPickup
);

const bulkAssignRunnerToDropOff = gql`
  mutation bulkRunnerAssignToDropoff(
    $ids: [ID!]!
    $runner: ID!
    $storeId: ID!
  ) {
    bulkRunnerAssignToDropoff(ids: $ids, runner: $runner, storeId: $storeId) {
      count
      dropOffErrors {
        field
        message
        code
      }
    }
  }
`;

export const useBulkAssignRunnerToDropOff = makeMutation<any, any>(
  bulkAssignRunnerToDropOff
);


const exportDropOffs = gql`
mutation ExportDropOffs($input: ExportDropOffInput!){
  exportDropOffs(input: $input){
    exportFile{
      id
      url
    }
    exportErrors{
      code
    }
  }
}`

export const useExportDropOffs = makeMutation<any,any>(exportDropOffs);