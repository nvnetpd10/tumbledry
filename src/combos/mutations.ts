import { fragmentCombo } from "@saleor/fragments/combo";
import makeMutation from "@saleor/hooks/makeMutation";
import gql from "graphql-tag";

import {
  ComboAddProductVariants,
  ComboAddProductVariantsVariables
} from "./types/ComboAddProductVariants";
import { ComboCreate, ComboCreateVariables } from "./types/ComboCreate";
import { ComboDelete, ComboDeleteVariables } from "./types/ComboDelete";
import {
  ComboRemoveProductVariants,
  ComboRemoveProductVariantsVariables
} from "./types/ComboRemoveProductVariants";
import { ComboUpdate, ComboUpdateVariables } from "./types/ComboUpdate";

export const comboCreateMutation = gql`
  ${fragmentCombo}
  mutation ComboCreate($input: ComboCreateInput!) {
    comboCreate(input: $input) {
      combo {
        ...ComboFragment
      }
      productErrors {
        code
        field
        message
      }
    }
  }
`;

export const useComboCreateMutation = makeMutation<
  ComboCreate,
  ComboCreateVariables
>(comboCreateMutation);

export const comboDeleteMutation = gql`
  ${fragmentCombo}
  mutation ComboDelete($id: ID!) {
    comboDelete(id: $id) {
      combo {
        ...ComboFragment
      }
      productErrors {
        code
        field
        message
      }
    }
  }
`;

export const useComboDeleteMutation = makeMutation<
  ComboDelete,
  ComboDeleteVariables
>(comboDeleteMutation);

export const comboUpdateMutation = gql`
  ${fragmentCombo}
  mutation ComboUpdate($id: ID!, $input: ComboCreateInput!) {
    comboUpdate(id: $id, input: $input) {
      combo {
        ...ComboFragment
      }
      productErrors {
        code
        field
        message
      }
    }
  }
`;

export const useComboUpdateMutation = makeMutation<
  ComboUpdate,
  ComboUpdateVariables
>(comboUpdateMutation);

export const comboAddProductVariantsMutation = gql`
  ${fragmentCombo}
  mutation ComboAddProductVariants($id: ID!, $variants: [ID]!) {
    comboAddProductVariants(comboId: $id, variants: $variants) {
      combo {
        ...ComboFragment
      }
      productErrors {
        code
        field
        message
      }
    }
  }
`;

export const useComboAddProductVariantsMutation = makeMutation<
  ComboAddProductVariants,
  ComboAddProductVariantsVariables
>(comboAddProductVariantsMutation);

export const comboRemoveProductVariantsMutation = gql`
  ${fragmentCombo}
  mutation ComboRemoveProductVariants($id: ID!, $variants: [ID]!) {
    comboRemoveProductVariants(comboId: $id, variants: $variants) {
      combo {
        ...ComboFragment
      }
      productErrors {
        code
        field
        message
      }
    }
  }
`;

export const useComboRemoveProductVariantsMutation = makeMutation<
  ComboRemoveProductVariants,
  ComboRemoveProductVariantsVariables
>(comboRemoveProductVariantsMutation);
