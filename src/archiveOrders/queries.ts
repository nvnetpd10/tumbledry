import { fragmentAddress } from "@saleor/fragments/address";
import makeQuery from "@saleor/hooks/makeQuery";
import gql from "graphql-tag";

const archiveListQuery = gql`
  ${fragmentAddress}
  query ArchiveListQuery(
    $first: Int
    $last: Int
    $after: String
    $before: String
    $filter: ArchiveOrderFilterInput
    $sort: ArchiveOrderSortingInput
  ) {
    archiveOrders(
      first: $first
      last: $last
      after: $after
      before: $before
      filter: $filter
      sortBy: $sort
    ) {
      edges {
        node {
          foreignOrderId
          metadata {
            key
            value
          }
          id
          created
          placedOn
          userEmail
          user {
            id
            lastLogin
            email
            firstName
            lastName
            isStaff
            isActive
            dateJoined
            phone
          }
          status
          lines {
            productName
            quantity
            productImage
            productSku
            unitPriceNetAmount
            unitPriceGrossAmount
          }
          billingAddress {
            ...AddressFragment
          }
          shippingAddress {
            ...AddressFragment
          }
          totalNetAmount
          totalGrossAmount
          discountAmount
          currency
          languageCode
          note
        }
        cursor
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
    }
  }
`;

export const useArchiveListQuery = makeQuery(archiveListQuery);

const archiveDetailsQuery = gql`
  ${fragmentAddress}
  query ArchiveDetailsQuery($id: ID!) {
    archiveOrder(id: $id) {
      foreignOrderId
      metadata {
        key
        value
      }
      id
      created
      placedOn
      userEmail
      user {
        id
        lastLogin
        email
        firstName
        lastName
        isStaff
        isActive
        dateJoined
        phone
      }
      status
      lines {
        productName
        quantity
        productImage
        productSku
        unitPriceNetAmount
        unitPriceGrossAmount
      }
      billingAddress {
        ...AddressFragment
      }
      shippingAddress {
        ...AddressFragment
      }
      totalNetAmount
      totalGrossAmount
      discountAmount
      currency
      languageCode
      note
    }
  }
`;

export const useArchiveDetailsQuery = makeQuery(archiveDetailsQuery);
