import makeQuery from "@saleor/hooks/makeQuery";
import gql from "graphql-tag";

export const customers = gql`
  query CUSTOMERS(
    $first: Int
    $after: String
    $filter: CustomerFilterInput
    $sortBy: UserSortingInput
  ) {
    customers(first: $first, after: $after, filter: $filter, sortBy: $sortBy) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      totalCount
      edges {
        node {
          id
          email
          firstName
          lastName
          customerCode
          phone
          maskedPhone
          tags {
            name
          }
          client {
            id
          }
          source
          pendingOrderCount
          lastBillAmount
          outstandingAmount
          availablePackageCredit
          coordinates {
            lat
            lng
          }
          isStaff
          isActive
          dateJoined
          defaultBillingAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            postalCode
            country {
              code
            }
            countryArea
          }
          defaultShippingAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            companyName
            postalCode
            country {
              code
            }
            countryArea
          }
          extraData {
            key
            value
          }
          orders(first: 1) {
            edges {
              node {
                created
              }
            }
          }
          activePackages(first: 4) {
            edges {
              node {
                id
                name
                amount
              }
            }
          }
          client {
            clientCode
            clientName
            storeAddress {
              city
              cityArea
              companyName
              countryArea
              streetAddress1
              streetAddress2
            }
          }
          packageCustomers(first: 10) {
            totalCount
            edges {
              node {
                id
                startDate
                expiryDate
                balanceAmount
                utilizedAmount
                totalSaved
                package {
                  id
                  name
                  description
                }
              }
            }
          }
        }
      }
    }
  }
`;
// $packageFirst: Int;

// packageCustomers(first: $packageFirst) {
//   pageInfo {
//     hasNextPage
//     hasPreviousPage
//     startCursor
//     endCursor
//   }
//   totalCount
//   edges {
//     node {
//       id
//       startDate
//       expiryDate
//       balanceAmount
//       utilizedAmount
//       totalSaved
//       package {
//         id
//         name
//         description
//       }
//     }
//   }
// }
// activePackages(first: 4) {
//   edges {
//     node {
//       id
//       name
//       amount
//     }
//   }
// }

// export const customerSearch = gql`
//   query CUSTOMERS($first: Int, $after: String, $filter: CustomerFilterInput) {
//     customers(first: $first, after: $after, filter: $filter) {
//       totalCount
//       edges {
//         node {
//           id
//           email
//           firstName
//           lastName
//           customerCode
//           phone
//           defaultShippingAddress {
//             id
//             streetAddress1
//             streetAddress2
//             city
//             cityArea
//             companyName
//             postalCode
//             country {
//               code
//             }
//             countryArea
//           }
//           client {
//             clientCode
//             clientName
//           }
//         }
//       }
//     }
//   }
// `;
// $packageFirst: Int;

// packageCustomers(first: $packageFirst) {
//   pageInfo {
//     hasNextPage
//     hasPreviousPage
//     startCursor
//     endCursor
//   }
//   totalCount
//   edges {
//     node {
//       id
//       startDate
//       expiryDate
//       balanceAmount
//       utilizedAmount
//       totalSaved
//       package {
//         id
//         name
//         description
//       }
//     }
//   }
// }
// activePackages(first: 4) {
//   edges {
//     node {
//       id
//       name
//       amount
//     }
//   }
// }

// packageCustomers(first: $packageFirst) {
//             pageInfo {
//               hasNextPage
//               hasPreviousPage
//               startCursor
//               endCursor
//             }
//             totalCount
//             edges {
//               node {
//                 id
//                 startDate
//                 expiryDate
//                 balanceAmount
//                 utilizedAmount
//                 totalSaved
//                 package {
//                   id
//                   name
//                   description
//                 }
//               }
//             }
//           }
//           activePackages(first: 4) {
//             edges {
//               node {
//                 id
//                 name
//                 amount
//               }
//             }
//           }

export const customerSearch = gql`
  query CUSTOMERSSEARCH(
    $first: Int
    $after: String
    $filter: CustomerFilterInput
  ) {
    customers(first: $first, after: $after, filter: $filter) {
      totalCount
      edges {
        node {
          id
          email
          firstName
          lastName
          customerCode
          phone
          coordinates {
            lat
            lng
          }
          maskedPhone
          tags {
            name
          }
          extraData {
            key
            value
          }
          defaultShippingAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            companyName
            postalCode
            country {
              code
            }
            countryArea
          }
          client {
            clientCode
            clientName
          }
        }
      }
    }
  }
`;

const phoneOrEmailExists = gql`
  query phoneOrEmailExits($phone: String, $email: String) {
    isPhoneOrEmailExists(phone: $phone, email: $email) {
      exists
      remark
      validated
    }
  }
`;

const ServiceList = gql`
  query ServiceList(
    $first: Int!
    $after: String
    $filter: ServiceUnitsFilterInput
  ) {
    serviceUnits(first: $first, after: $after, filter: $filter) {
      pageInfo {
        endCursor
        hasNextPage
        startCursor
        hasPreviousPage
      }
      edges {
        node {
          id
          name
        }
      }
    }
  }
`;

export const singleCustomer = gql`
  query singleCustomer($first: Int, $filter: CustomerFilterInput) {
    customers(first: $first, filter: $filter) {
      edges {
        node {
          id
          # maskedPhone
          unmaskedPhone
        }
      }
    }
  }
`;

export const usePhoneOrEmailExistsQuery = makeQuery<any, any>(
  phoneOrEmailExists,
  false
);
export const useCustomersListingQuery = makeQuery<any, any>(customers, false);
export const useServiceList = makeQuery<any, any>(ServiceList);
export const useCustomerSearchQuery = makeQuery<any, any>(
  customerSearch,
  false
);

export const useSingleCustomerQuery = makeQuery<any, any>(customers, false);
