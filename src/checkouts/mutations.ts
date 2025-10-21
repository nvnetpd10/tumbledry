import { fragmentMoney } from "@saleor/fragments/products";
import makeMutation from "@saleor/hooks/makeMutation";
// import makeQuery from "@saleor/hooks/makeQuery";
import gql from "graphql-tag";

import {
  CheckoutCreateOrderMutation,
  CheckoutCreateOrderMutationVariables
} from "./types/CheckoutCreateOrderMutation";

export const checkoutCreateOrderMutation = gql`
  ${fragmentMoney}
  mutation CheckoutCreateOrderMutation(
    $checkoutId: ID!
    $paymentData: JSONString
  ) {
    checkoutComplete(checkoutId: $checkoutId, paymentData: $paymentData) {
      order {
        id
        created
        lines {
          totalPrice {
            gross {
              ...Money
            }
          }
        }
        payments {
          id
          gateway
          token
        }
      }
      checkoutErrors {
        code
        field
        message
      }
    }
  }
`;

export const useCheckoutCreateOrderMutation = makeMutation<
  CheckoutCreateOrderMutation,
  CheckoutCreateOrderMutationVariables
>(checkoutCreateOrderMutation);

const checkoutAddNoteMutation = gql`
  mutation CheckoutAddNote($id: ID!, $input: CheckoutAddNoteInput!) {
    checkoutAddNote(id: $id, input: $input) {
      errors: checkoutErrors {
        code
        field
        message
      }
      checkout {
        id
        note
        events {
          id
          date
          type
          parameters
          user {
            id
            email
          }
        }
      }
    }
  }
`;
export const useCheckoutAddNoteMutation = makeMutation(checkoutAddNoteMutation);
