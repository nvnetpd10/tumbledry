// import {
//   saleDetailsFragment,
//   saleFragment,
//   voucherFragment
// } from "@saleor/fragments/discounts";
// import { pageInfoFragment } from "@saleor/fragments/pageInfo";
// import { fragmentMoney } from "@saleor/fragments/products";
// import makeQuery from "@saleor/hooks/makeQuery";
// import gql from "graphql-tag";

// import { TypedQuery } from "../queries";
// import {
//   AssignedProductsList,
//   AssignedProductsListVariables
// } from "./types/AssignedProductsList";
// import { CategoryProducts } from "./types/CategoryProducts";
// import {
//   ProductListSku,
//   ProductListSkuVariables
// } from "./types/ProductListSku";
// import { SaleDetails, SaleDetailsVariables } from "./types/SaleDetails";
// import { SaleList, SaleListVariables } from "./types/SaleList";
// import {
//   VoucherDetailsVariables,
//   VoucherRuleDetails
// } from "./types/VoucherDetails";
// import {
//   // ProductList,
//   // ProductsListVariables,
//   VoucherList,
//   VoucherListVariables
// } from "./types/VoucherList";
// import {
//   VoucherRulesList,
//   VoucherRulesListVariables
// } from "./types/VoucherRulesList";

// export const saleList = gql`
//   ${pageInfoFragment}
//   ${saleFragment}
//   query SaleList(
//     $after: String
//     $before: String
//     $first: Int
//     $last: Int
//     $filter: SaleFilterInput
//     $sort: SaleSortingInput
//   ) {
//     sales(
//       after: $after
//       before: $before
//       first: $first
//       last: $last
//       filter: $filter
//       sortBy: $sort
//     ) {
//       edges {
//         node {
//           ...SaleFragment
//         }
//       }
//       pageInfo {
//         ...PageInfoFragment
//       }
//       totalCount
//     }
//   }
// `;
// export const useSaleListQuery = makeQuery<SaleList, SaleListVariables>(
//   saleList
// );

// export const voucherList = gql`
//   ${pageInfoFragment}
//   ${voucherFragment}
//   query VoucherList(
//     $after: String
//     $before: String
//     $first: Int
//     $last: Int
//     $filter: VoucherFilterInput
//     $sort: VoucherSortingInput
//   ) {
//     vouchers(
//       after: $after
//       before: $before
//       first: $first
//       last: $last
//       filter: $filter
//       sortBy: $sort
//     ) {
//       edges {
//         node {
//           ...VoucherFragment
//         }
//       }
//       pageInfo {
//         ...PageInfoFragment
//       }
//     }
//   }
// `;

// export const useVoucherListQuery = makeQuery<VoucherList, VoucherListVariables>(
//   voucherList
// );

// export const voucherRulesList = gql`
//   query VoucherRulesList(
//     $first: Int
//     $before: String
//     $after: String
//     $last: Int
//     $filter: VoucherRuleFilterInput
//     $sort: VoucherRuleOrder
//   ) {
//     voucherRule(
//       first: $first
//       before: $before
//       after: $after
//       last: $last
//       filter: $filter
//       sortBy: $sort
//     ) {
//       edges {
//         node {
//           created
//           name
//           isEnabled
//           id
//           isDefault
//           action
//           condition
//           maxUsage
//           usePerCustomer
//           startDate
//           endDate
//           links(first: 50) {
//             edges {
//               node {
//                 id
//                 code
//               }
//             }
//           }
//         }
//       }
//       pageInfo {
//         hasNextPage
//         hasPreviousPage
//         startCursor
//         endCursor
//       }
//     }
//   }
// `;

// export const useVoucherRulesListQuery = makeQuery<
//   VoucherRulesList,
//   VoucherRulesListVariables
// >(voucherRulesList);

// export const productsList = gql`
//   query ProductListSku($filter: ProductFilterInput) {
//     products(first: 100, filter: $filter) {
//       edges {
//         node {
//           name
//           variants {
//             sku
//           }
//         }
//       }
//     }
//   }
// `;

// export const useProductsListQuery = makeQuery<
//   ProductListSku,
//   ProductListSkuVariables
// >(productsList);

// export const assignedProductsList = gql`
//   query AssignedProductsList(
//     $filter: ProductFilterInput
//     $first: Int
//     $last: Int
//     $before: String
//     $after: String
//   ) {
//     products(
//       filter: $filter
//       first: $first
//       after: $after
//       last: $last
//       before: $before
//     ) {
//       pageInfo {
//         ...PageInfoFragment
//       }
//       edges {
//         cursor
//         node {
//           id
//           name
//           isPublished
//           thumbnail {
//             url
//           }
//           productType {
//             id
//             name
//           }
//           variants {
//             sku
//           }
//           pricing {
//             priceRangeUndiscounted {
//               start {
//                 gross {
//                   ...Money
//                 }
//               }
//               stop {
//                 gross {
//                   ...Money
//                 }
//               }
//             }
//           }
//         }
//       }
//     }
//   }
//   ${pageInfoFragment}
//   ${fragmentMoney}
// `;

// export const useAssignedProductsQuery = makeQuery<
//   AssignedProductsList,
//   AssignedProductsListVariables
// >(assignedProductsList);

// export const freeProductsList = gql`
//   query CategoryProducts {
//     products(first: 100, filter: { categories: ["Q2F0ZWdvcnk6Ng=="] }) {
//       totalCount
//       edges {
//         node {
//           id
//           name
//           variants {
//             sku
//           }
//         }
//       }
//       pageInfo {
//         endCursor
//         hasNextPage
//         hasPreviousPage
//         startCursor
//       }
//     }
//   }
// `;

// export const useFreeProductsListQuery = makeQuery<CategoryProducts, undefined>(
//   freeProductsList
// );

// export const saleDetails = gql`
//   ${saleDetailsFragment}
//   query SaleDetails(
//     $id: ID!
//     $after: String
//     $before: String
//     $first: Int
//     $last: Int
//   ) {
//     sale(id: $id) {
//       ...SaleDetailsFragment
//     }
//   }
// `;
// export const TypedSaleDetails = TypedQuery<SaleDetails, SaleDetailsVariables>(
//   saleDetails
// );

// const voucherDetails = gql`
//   query VoucherRule($id: ID!) {
//     voucherRule(first: 1, id: $id) {
//       edges {
//         node {
//           name
//           description
//           isEnabled
//           id
//           created
//           action
//           condition
//           maxUsage
//           usePerCustomer
//           isDefault
//           startDate
//           endDate
//           links(first: 50) {
//             edges {
//               node {
//                 id
//                 code
//                 isEnabled
//               }
//             }
//           }
//         }
//       }
//     }
//   }
// `;
// export const TypedVoucherDetails = TypedQuery<
//   VoucherRuleDetails,
//   VoucherDetailsVariables
// >(voucherDetails);

// export const giftCardList = gql`
//   query GiftCardList(
//     $first: Int
//     $last: Int
//     $before: String
//     $after: String
//     $sort: GiftCardSortingInput
//   ) {
//     giftCards(
//       first: $first
//       after: $after
//       last: $last
//       before: $before
//       sortBy: $sort
//     ) {
//       edges {
//         node {
//           code
//           isActive
//           lastUsedOn
//           initialBalance {
//             currency
//             amount
//           }
//           currentBalance {
//             currency
//             amount
//           }
//           expiryDate
//           usedBy {
//             email
//           }
//           createdAt
//           id
//           displayCode
//         }
//       }
//       pageInfo {
//         hasNextPage
//         hasPreviousPage
//         startCursor
//         endCursor
//       }
//       totalCount
//     }
//   }
// `;

// export const useGiftCardListQuery = makeQuery(giftCardList);

// export const giftCardDetails = gql`
//   query GiftCardDetails($id: ID!) {
//     giftCard(id: $id) {
//       code
//       lastUsedOn
//       isActive
//       initialBalance {
//         currency
//         amount
//       }
//       currentBalance {
//         currency
//         amount
//       }
//       expiryDate
//       usedBy {
//         email
//       }
//       createdAt
//       id
//       displayCode
//     }
//   }
// `;

// export const useGiftCardDetailsQuery = makeQuery(giftCardDetails);
