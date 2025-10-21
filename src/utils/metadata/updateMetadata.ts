import { metadataErrorFragment } from "@saleor/fragments/errors";
import makeMutation from "@saleor/hooks/makeMutation";
import gql from "graphql-tag";

import { metadataFragment, metadataFragmentV2 } from "../../fragments/metadata";
import {
  UpdateMetadata,
  UpdateMetadataVariables
} from "./types/UpdateMetadata";
import {
  UpdateMetadataV2,
  UpdateMetadataV2Variables
} from "./types/UpdateMetadataV2";
import {
  UpdatePrivateMetadata,
  UpdatePrivateMetadataVariables
} from "./types/UpdatePrivateMetadata";
import {
  UpdatePrivateMetadataV2,
  UpdatePrivateMetadataV2Variables
} from "./types/UpdatePrivateMetadataV2";

const updateMetadata = gql`
  ${metadataFragment}
  ${metadataErrorFragment}
  mutation UpdateMetadata(
    $id: ID!
    $input: [MetadataInput!]!
    $keysToDelete: [String!]!
  ) {
    updateMetadata(id: $id, input: $input) {
      errors: metadataErrors {
        ...MetadataErrorFragment
      }
    }
    deleteMetadata(id: $id, keys: $keysToDelete) {
      errors: metadataErrors {
        ...MetadataErrorFragment
      }
      item {
        ...MetadataFragment
        ... on Node {
          id
        }
      }
    }
  }
`;
export const useMetadataUpdate = makeMutation<
  UpdateMetadata,
  UpdateMetadataVariables
>(updateMetadata);

const updatePrivateMetadata = gql`
  ${metadataFragment}
  ${metadataErrorFragment}
  mutation UpdatePrivateMetadata(
    $id: ID!
    $input: [MetadataInput!]!
    $keysToDelete: [String!]!
  ) {
    updatePrivateMetadata(id: $id, input: $input) {
      errors: metadataErrors {
        ...MetadataErrorFragment
      }
    }
    deletePrivateMetadata(id: $id, keys: $keysToDelete) {
      errors: metadataErrors {
        ...MetadataErrorFragment
      }
      item {
        ...MetadataFragment
        ... on Node {
          id
        }
      }
    }
  }
`;
export const usePrivateMetadataUpdate = makeMutation<
  UpdatePrivateMetadata,
  UpdatePrivateMetadataVariables
>(updatePrivateMetadata);

const updateMetadataV2 = gql`
  ${metadataFragmentV2}
  ${metadataErrorFragment}
  mutation UpdateMetadataV2(
    $id: ID!
    $input: [MetadataInputV2!]!
    $keysToDelete: [String!]!
  ) {
    updateMetadataV2(id: $id, input: $input) {
      errors: metadataErrors {
        ...MetadataErrorFragment
      }
    }
    deleteMetadataV2(id: $id, keys: $keysToDelete) {
      errors: metadataErrors {
        ...MetadataErrorFragment
      }
      item {
        ...MetadataFragmentV2
        ... on Node {
          id
        }
      }
    }
  }
`;
export const useMetadataUpdateV2 = makeMutation<
  UpdateMetadataV2,
  UpdateMetadataV2Variables
>(updateMetadataV2);

const updatePrivateMetadataV2 = gql`
  ${metadataFragmentV2}
  ${metadataErrorFragment}
  mutation UpdatePrivateMetadataV2(
    $id: ID!
    $input: [MetadataInputV2!]!
    $keysToDelete: [String!]!
  ) {
    updatePrivateMetadataV2(id: $id, input: $input) {
      errors: metadataErrors {
        ...MetadataErrorFragment
      }
    }
    deletePrivateMetadataV2(id: $id, keys: $keysToDelete) {
      errors: metadataErrors {
        ...MetadataErrorFragment
      }
      item {
        ...MetadataFragmentV2
        ... on Node {
          id
        }
      }
    }
  }
`;
export const usePrivateMetadataUpdateV2 = makeMutation<
  UpdatePrivateMetadataV2,
  UpdatePrivateMetadataV2Variables
>(updatePrivateMetadataV2);
