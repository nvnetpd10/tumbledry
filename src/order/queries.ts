// Update the import path below if needed to the correct location of makeQuery in your project
import gql from "graphql-tag";
import makeQuery from "../hooks/makeQuery";
// removed due to work going on Payments
//  totalCaptured{
//               currency
//               amount
//           }
export const ordersList = gql`
  query OrdersList(
    $first: Int!
    $after: String
    $filter: OrderFilterInput
    $sortBy: OrderSortingInput
  ) {
    orders(first: $first, after: $after, filter: $filter, sortBy: $sortBy) {
      pageInfo {
        endCursor
        hasNextPage
        hasPreviousPage
        startCursor
      }
      totalCount
      edges {
        cursor
        node {
          id
          number
          deliveryDate
          invoiceTemplate
          created
          user {
            id
            email
            firstName
            lastName
            phone
          }
          total {
            gross {
              currency
              amount
            }
          }
          totalNetAmount
          customerNote
          totalNetAmount
          capturedAmount
          customerNote
          totalBalance {
            currency
            amount
          }
          status
          statusDisplay
          lines {
            id
            productName
            quantity
            deliveryDate
            quantityFulfilled
            status
            statusDisplay
            actions
            readyOn
            unitPrice {
              currency
              gross {
                currency
                amount
              }
              net {
                currency
                amount
              }
              tax {
                currency
                amount
              }
            }
            addOns {
              childLine {
                variantName
              }
            }
            extraData {
              id
              key
              value
            }
            returnedGarments(first: 1) {
              edges {
                node {
                  reason
                }
              }
            }
          }
          pickup {
            updatedAt
            slot {
              date
            }
          }
          totalGarments
          garmentStatus
          service {
            name
            serviceCode
          }
          actions
          returnedGarments(first: 1) {
            edges {
              node {
                reason
                returnedFrom
                createdOn
                returnedBy {
                  id
                  firstName
                  lastName
                  staffType
                }
                orderLine {
                  id
                  quantity
                }
              }
            }
          }
        }
      }
    }
  }
`;

export const order = gql`
  query ORDER($id: [ID]!) {
    order(id: $id) {
      id
      number
      deliveryDate
      invoiceTemplate
      created
      captured {
        currency
        amount
      }
      totalCaptured {
        currency
        amount
      }
      totalNetAmount
      totalBalance {
        currency
        amount
      }

      user {
        id
        email
        firstName
        lastName
        phone
        addresses {
          id
          city
        }
      }
      total {
        gross {
          currency
          amount
        }
      }
      totalBalance {
        currency
        amount
      }
      totalNetAmount
      customerNote
      totalNetAmount
      customerNote
      totalBalance {
        currency
        amount
      }
      status
      statusDisplay
      lines {
        id
        productName
        quantity
        deliveryDate
        quantityFulfilled
        readyOn
        status
        statusDisplay
        thumbnail {
          url
          alt
        }
        unitPrice {
          currency
          gross {
            currency
            amount
          }
          net {
            currency
            amount
          }
          tax {
            currency
            amount
          }
        }
        actions
        readyOn
        returnedGarments(first: 1) {
          edges {
            node {
              reason
            }
          }
        }
      }
      pickup {
        updatedAt
        slot {
          date
        }
      }
      totalGarments
      garmentStatus
      service {
        name
      }

      actions
      returnedGarments(first: 1) {
        edges {
          node {
            reason
            returnedFrom
            createdOn
            returnedBy {
              id
              firstName
              lastName
              staffType
            }
            orderLine {
              id
              quantity
            }
          }
        }
      }
    }
  }
`;
export const useOrdersList = makeQuery(ordersList);
export const useOrder = makeQuery(order);









