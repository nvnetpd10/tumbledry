// import {
//   customerAddressesFragment,
//   customerDetailsFragment,
//   customerFragment
// } from "@saleor/fragments/customers";
// import makeQuery from "@saleor/hooks/makeQuery";
// import gql from "graphql-tag";

// import { TypedQuery } from "../queries";
// import {
//   CustomerAddresses,
//   CustomerAddressesVariables
// } from "./types/CustomerAddresses";
// import { CustomerCreateData } from "./types/CustomerCreateData";
// import {
//   CustomerDetails,
//   CustomerDetailsVariables
// } from "./types/CustomerDetails";
// import {
//   CustomerWallet,
//   CustomerWalletVariables
// } from "./types/CustomerWallet";
// import { GetUserMeta, GetUserMetaVariables } from "./types/GetUserMeta";
// import { ListCustomers, ListCustomersVariables } from "./types/ListCustomers";

// const customerList = gql`
//   ${customerFragment}
//   query ListCustomers(
//     $after: String
//     $before: String
//     $first: Int
//     $last: Int
//     $filter: CustomerFilterInput
//     $sort: UserSortingInput
//   ) {
//     customers(
//       after: $after
//       before: $before
//       first: $first
//       last: $last
//       filter: $filter
//       sortBy: $sort
//     ) {
//       edges {
//         node {
//           ...CustomerFragment
//           orders: externalOrders(first: 1) {
//             totalCount
//             edges {
//               node {
//                 id
//                 created: createdOn
//                 # shippingAddress {
//                 #   id
//                 #   city
//                 #   postalCode
//                 # }
//               }
//             }
//           }
//           walletBalance
//           firstPlacedOrder: externalOrders(last: 1) {
//             edges {
//               node {
//                 id
//                 created: createdOn
//               }
//             }
//           }
//           loyaltyTier
//         }
//       }
//       pageInfo {
//         endCursor
//         hasNextPage
//         hasPreviousPage
//         startCursor
//       }
//       totalCount
//     }
//   }
// `;
// export const useCustomerListQuery = makeQuery<
//   ListCustomers,
//   ListCustomersVariables
// >(customerList);

// const customerDetails = gql`
//   ${customerDetailsFragment}
//   query CustomerDetails($id: ID!) {
//     user(id: $id) {
//       ...CustomerDetailsFragment
//       externalUserId
//       orders: externalOrders(last: 5) {
//         edges {
//           node {
//             id
//             created: createdOn
//             # number
//             # paymentStatus
//             # total {
//             #   gross {
//             #     currency
//             #     amount
//             #   }
//             # }
//           }
//         }
//         totalCount
//       }
//       lastPlacedOrder: externalOrders(last: 1) {
//         edges {
//           node {
//             id
//             created: createdOn
//           }
//         }
//       }
//       tags {
//         name
//       }
//     }
//   }
// `;
// export const TypedCustomerDetailsQuery = TypedQuery<
//   CustomerDetails,
//   CustomerDetailsVariables
// >(customerDetails);

// const customerAddresses = gql`
//   ${customerAddressesFragment}
//   query CustomerAddresses($id: ID!) {
//     user(id: $id) {
//       ...CustomerAddressesFragment
//     }
//   }
// `;
// export const TypedCustomerAddressesQuery = TypedQuery<
//   CustomerAddresses,
//   CustomerAddressesVariables
// >(customerAddresses);

// const customerCreateData = gql`
//   query CustomerCreateData {
//     shop {
//       countries {
//         code
//         country
//       }
//     }
//   }
// `;
// export const TypedCustomerCreateDataQuery = TypedQuery<CustomerCreateData, {}>(
//   customerCreateData
// );

// const customerWallet = gql`
//   query CustomerWallet(
//     $userId: ID
//     $after: String
//     $before: String
//     $first: Int
//     $last: Int
//     $client: ID
//   ) {
//     wallet(userId: $userId, client: $client) {
//       id
//       amount
//       logs(after: $after, before: $before, first: $first, last: $last) {
//         edges {
//           node {
//             id
//             amount
//             created
//             expiry
//             reason
//             type
//           }
//         }
//         pageInfo {
//           endCursor
//           hasNextPage
//           hasPreviousPage
//           startCursor
//         }
//       }
//     }
//   }
// `;

// export const useCustomerWallet = makeQuery<
//   CustomerWallet,
//   CustomerWalletVariables
// >(customerWallet);

// export const getUserMeta = gql`
//   query GetUserMeta(
//     $before: String
//     $after: String
//     $first: Int
//     $last: Int
//     $id: ID
//     $companyId: ID
//     $userType: String
//     $userId: ID
//   ) {
//     userMeta(
//       before: $before
//       after: $after
//       first: $first
//       last: $last
//       id: $id
//       companyId: $companyId
//       userType: $userType
//       userId: $userId
//     ) {
//       edges {
//         node {
//           id
//           user {
//             id
//           }
//           access
//           company {
//             id
//             companyName
//           }
//           department
//           designation
//           isApproved
//           userType
//         }
//       }
//     }
//   }
// `;

// export const useGetUserMeta = makeQuery<GetUserMeta, GetUserMetaVariables>(
//   getUserMeta
// );
