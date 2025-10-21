import { fragmentAddress } from "@saleor/fragments/address";
import { customerDetailsFragment } from "@saleor/fragments/customers";
import { metadataFragment } from "@saleor/fragments/metadata";
// import { fragmentOrderEvent } from "@saleor/fragments/orders";
import { fragmentMoney, fragmentVariant } from "@saleor/fragments/products";
import makeQuery from "@saleor/hooks/makeQuery";
import gql from "graphql-tag";

import {
  CheckoutDetailsQuery,
  CheckoutDetailsQueryVariables
} from "./types/CheckoutDetailsQuery";
import {
  CheckoutDiscountsQuery,
  CheckoutDiscountsQueryVariables
} from "./types/CheckoutDiscountsQuery";
import {
  CheckoutListQuery,
  CheckoutListQueryVariables
} from "./types/CheckoutListQuery";

export const checkoutListQuery = gql`
  query CheckoutListQuery(
    $first: Int
    $email: String
    $phone: String
    $after: String
    $last: Int
    $before: String
    $start: DateTime
    $end: DateTime
    $user: ID
    $paymentsToken: String
    $quantityGte: Int
    $emailNe: String
  ) {
    filterCheckouts(
      before: $before
      after: $after
      first: $first
      last: $last
      email: $email
      phone: $phone
      start: $start
      end: $end
      user: $user
      paymentsToken: $paymentsToken
      quantityGte: $quantityGte
      emailNe: $emailNe
    ) {
      totalCount
      edges {
        node {
          metadata {
            key
            value
          }
          privateMetadata {
            key
            value
          }
          id
          token
          email
          events{
            id
            date
            type
            parameters
            user{
              id
              email
            }
          }
          payments(first: 5) {
            edges {
              node {
                id
                gateway
                created
                token
              }
            }
          }
          billingAddress {
            city
            cityArea
            companyName
            country {
              __typename
              code
              country
            }
            countryArea
            firstName
            id
            lastName
            phone
            postalCode
            streetAddress1
            streetAddress2
          }
          shippingAddress {
            city
            cityArea
            companyName
            country {
              __typename
              code
              country
            }
            countryArea
            firstName
            id
            lastName
            phone
            postalCode
            streetAddress1
            streetAddress2
          }
          created
          lastChange
          totalPrice {
            gross {
              amount
              currency
            }
          }
          user {
            id
            email
            firstName
            lastLogin
            metadata {
              key
              value
            }
          }
          quantity
        }
      }
      pageInfo {
        hasPreviousPage
        hasNextPage
        startCursor
        endCursor
      }
    }
  }
`;

export const useCheckoutListQuery = makeQuery<
  CheckoutListQuery,
  CheckoutListQueryVariables
>(checkoutListQuery);

export const checkoutDetailsQuery = gql`
  ${fragmentAddress}
  ${fragmentMoney}
  ${metadataFragment}
  ${fragmentVariant}
  ${customerDetailsFragment}
  query CheckoutDetailsQuery($token: UUID) {
    checkout(token: $token) {
      ...MetadataFragment
      id
      token
      created
      lastChange
      checkoutUrl
      events{
        id
        date
        type
        parameters
        user{
          id
          email
        }
      }
      billingAddress {
        ...AddressFragment
      }
      shippingAddress {
        ...AddressFragment
      }
      discount {
        ...Money
      }
      voucherCode
      discountName
      email
      quantity
      totalPrice {
        gross {
          ...Money
        }
      }
      availablePaymentGateways {
        id
        name
      }
      user {
        ...CustomerDetailsFragment
      }
      lines {
        id
        quantity
        totalPrice {
          gross {
            ...Money
          }
        }
        variant {
          ...ProductVariant
        }
      }
    }
  }
`;

export const useCheckoutDetailsQuery = makeQuery<
  CheckoutDetailsQuery,
  CheckoutDetailsQueryVariables
>(checkoutDetailsQuery);

export const checkoutDiscountsQuery = gql`
  query CheckoutDiscountsQuery($token: UUID) {
    checkoutDiscounts(token: $token) {
      cashbackDiscount
      couponDiscount
      prepaidDiscount
    }
  }
`;

export const useCheckoutDiscountsQuery = makeQuery<
  CheckoutDiscountsQuery,
  CheckoutDiscountsQueryVariables
>(checkoutDiscountsQuery);

