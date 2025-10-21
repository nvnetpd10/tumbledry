// import { fragmentAddress } from "@saleor/fragments/address";
// import { fragmentOrderDetails } from "@saleor/fragments/orders";
// import makeQuery from "@saleor/hooks/makeQuery";
// import makeTopLevelSearch from "@saleor/hooks/makeTopLevelSearch";
// import gql from "graphql-tag";

// import { TypedQuery } from "../queries";
// import { OrderCashback, OrderCashbackVariables } from "./types/OrderCashback";
// import { OrderDetails, OrderDetailsVariables } from "./types/OrderDetails";
// import {
//   OrderDraftList,
//   OrderDraftListVariables
// } from "./types/OrderDraftList";
// import {
//   OrderFulfillData,
//   OrderFulfillDataVariables
// } from "./types/OrderFulfillData";
// import { OrderList, OrderListVariables } from "./types/OrderList";
// import {
//   OrderListWithProducts,
//   OrderListWithProductsVariables
// } from "./types/OrderListWithProducts";
// import {
//   SearchOrderVariant as SearchOrderVariantType,
//   SearchOrderVariantVariables
// } from "./types/SearchOrderVariant";

// export const orderListQuery = gql`
//   ${fragmentAddress}
//   query OrderList(
//     $first: Int
//     $after: String
//     $last: Int
//     $before: String
//     $filter: OrderFilterInput
//     $sort: OrderSortingInput
//   ) {
//     orders(
//       before: $before
//       after: $after
//       first: $first
//       last: $last
//       filter: $filter
//       sortBy: $sort
//     ) {
//       edges {
//         node {
//           __typename
//           billingAddress {
//             ...AddressFragment
//           }
//           created
//           id
//           number
//           payments {
//             gateway
//           }
//           privateMetadata {
//             key
//             value
//           }
//           voucher {
//             code
//           }
//           metadata {
//             key
//             value
//           }
//           fulfillments {
//             trackingNumber
//           }
//           paymentStatus
//           status
//           total {
//             __typename
//             gross {
//               __typename
//               amount
//               currency
//             }
//           }
//           userEmail
//           client{
//             id
//           }
//           tags {
//             name
//           }
//         }
//       }
//       pageInfo {
//         hasPreviousPage
//         hasNextPage
//         startCursor
//         endCursor
//       }
//       totalCount
//     }
//   }
// `;
// export const useOrderListQuery = makeQuery<OrderList, OrderListVariables>(
//   orderListQuery
// );

// export const ordersListWithProducts = gql`
//   ${fragmentAddress}
//   query OrderListWithProducts(
//     $first: Int
//     $after: String
//     $last: Int
//     $before: String
//     $filter: OrderFilterInput
//     $sort: OrderSortingInput
//   ) {
//     orders(
//       before: $before
//       after: $after
//       first: $first
//       last: $last
//       filter: $filter
//       sortBy: $sort
//     ) {
//       edges {
//         node {
//           __typename
//           lines {
//             id
//             productName
//             variantName
//             variant {
//               id
//               name
//             }
//           }
//           billingAddress {
//             ...AddressFragment
//           }
//           created
//           id
//           number
//           payments {
//             gateway
//           }
//           privateMetadata {
//             key
//             value
//           }
//           voucher {
//             code
//           }
//           metadata {
//             key
//             value
//           }
//           paymentStatus
//           status
//           total {
//             __typename
//             gross {
//               __typename
//               amount
//               currency
//             }
//           }
//           userEmail
//         }
//       }
//       pageInfo {
//         hasPreviousPage
//         hasNextPage
//         startCursor
//         endCursor
//       }
//     }
//   }
// `;

// export const useOrdersListWithProductQuery = makeQuery<
//   OrderListWithProducts,
//   OrderListWithProductsVariables
// >(ordersListWithProducts);

// export const orderDraftListQuery = gql`
//   ${fragmentAddress}
//   query OrderDraftList(
//     $first: Int
//     $after: String
//     $last: Int
//     $before: String
//     $filter: OrderDraftFilterInput
//     $sort: OrderSortingInput
//   ) {
//     draftOrders(
//       before: $before
//       after: $after
//       first: $first
//       last: $last
//       filter: $filter
//       sortBy: $sort
//     ) {
//       edges {
//         node {
//           __typename
//           billingAddress {
//             ...AddressFragment
//           }
//           created
//           id
//           number
//           paymentStatus
//           status
//           total {
//             __typename
//             gross {
//               __typename
//               amount
//               currency
//             }
//           }
//           userEmail
//         }
//       }
//       pageInfo {
//         hasPreviousPage
//         hasNextPage
//         startCursor
//         endCursor
//       }
//     }
//   }
// `;
// export const useOrderDraftListQuery = makeQuery<
//   OrderDraftList,
//   OrderDraftListVariables
// >(orderDraftListQuery);

// export const orderDetailsQuery = gql`
//   ${fragmentOrderDetails}
//   query OrderDetails($id: ID!) {
//     order(id: $id) {
//       ...OrderDetailsFragment
//       payments {
//         id
//         gateway
//         token
//         transactions {
//           id
//           token
//           amount {
//             currency
//             amount
//           }
//           created
//         }
//       }
//     }
//     shop {
//       countries {
//         code
//         country
//       }
//       defaultWeightUnit
//     }
//   }
// `;
// export const TypedOrderDetailsQuery = TypedQuery<
//   OrderDetails,
//   OrderDetailsVariables
// >(orderDetailsQuery);

// export const searchOrderVariant = gql`
//   query SearchOrderVariant($first: Int!, $query: String!, $after: String) {
//     search: products(first: $first, after: $after, filter: { search: $query }) {
//       edges {
//         node {
//           id
//           name
//           thumbnail {
//             url
//           }
//           variants {
//             id
//             name
//             sku
//             pricing {
//               priceUndiscounted {
//                 net {
//                   amount
//                   currency
//                 }
//               }
//             }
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
// export const useOrderVariantSearch = makeTopLevelSearch<
//   SearchOrderVariantType,
//   SearchOrderVariantVariables
// >(searchOrderVariant);

// export const searchOrderVariantPincodeBased = gql`
//   query searchOrderVariantPincodeBased(
//     $first: Int!
//     $query: String!
//     $after: String
//     $pincode: String
//     $isPublished: Boolean
//   ) {
//     search: products(
//       first: $first
//       after: $after
//       filter: { search: $query, pincode: $pincode, isPublished: $isPublished }
//     ) {
//       edges {
//         node {
//           id
//           name
//           thumbnail {
//             url
//           }
//           variants {
//             id
//             name
//             sku
//             pricing {
//               priceUndiscounted {
//                 net {
//                   amount
//                   currency
//                 }
//               }
//             }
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

// export const useOrderVariantSearchPincodeBased = makeTopLevelSearch<
//   SearchOrderVariantType,
//   SearchOrderVariantVariables
// >(searchOrderVariantPincodeBased);

// const orderFulfillData = gql`
//   query OrderFulfillData($orderId: ID!) {
//     order(id: $orderId) {
//       id
//       lines {
//         id
//         isShippingRequired
//         productName
//         quantity
//         allocations {
//           quantity
//           warehouse {
//             id
//           }
//         }
//         quantityFulfilled
//         variant {
//           id
//           name
//           sku
//           attributes {
//             values {
//               id
//               name
//             }
//           }
//           stocks {
//             id
//             warehouse {
//               id
//             }
//             quantity
//             quantityAllocated
//           }
//           trackInventory
//         }
//         thumbnail(size: 64) {
//           url
//         }
//       }
//       number
//     }
//   }
// `;
// export const useOrderFulfillData = makeQuery<
//   OrderFulfillData,
//   OrderFulfillDataVariables
// >(orderFulfillData);

// const orderCashbackQuery = gql`
//   query OrderCashback($orderToken: UUID, $checkoutToken: UUID) {
//     cashback(orderToken: $orderToken, checkoutToken: $checkoutToken) {
//       amount
//       willAddOn
//     }
//   }
// `;

// export const TypedOrderCashbackQuery = TypedQuery<
//   OrderCashback,
//   OrderCashbackVariables
// >(orderCashbackQuery);

// export const getOrdersByDateQuery = (
//   gte: string,
//   lte: string,
//   count: number
// ) => `
// {
//   exportOrders(first: ${count}, start: "${gte}", end: "${lte}"){
//     edges {
//       node {
//         __typename
//       billingAddress {
//         city
//         cityArea
//         companyName
//         country {
//           __typename
//           code
//           country
//         }
//         countryArea
//         firstName
//         id
//         lastName
//         phone
//         postalCode
//         streetAddress1
//         streetAddress2
//         __typename
//         __typename
//       }
//       created
//       id
//       number
//       voucher {
//         code
//       }
//       payments {
//         gateway
//       }
//       privateMetadata {
//         key
//         value
//       }
//       metadata {
//         key
//         value
//         __typename
//       }
//       paymentStatus
//       status
//       total {
//         __typename
//         gross {
//           __typename
//           amount
//           currency
//         }
//       }
//       userEmail
//     }
//     __typename
//   }
//   }
// }
// `;

// export const getOrdersByStatusQuery = (status: string, count: number) => `
// {
//   exportOrders(first: ${count}, wareiqStatus: "${status}"){
//     edges {
//       node {
//         __typename
//       billingAddress {
//         city
//         cityArea
//         companyName
//         country {
//           __typename
//           code
//           country
//         }
//         countryArea
//         firstName
//         id
//         lastName
//         phone
//         postalCode
//         streetAddress1
//         streetAddress2
//         __typename
//         __typename
//       }
//       created
//       id
//       number
//       voucher {
//         code
//       }
//       payments {
//         gateway
//       }
//       privateMetadata {
//         key
//         value
//       }
//       metadata {
//         key
//         value
//         __typename
//       }
//       paymentStatus
//       status
//       total {
//         __typename
//         gross {
//           __typename
//           amount
//           currency
//         }
//       }
//       userEmail
//     }
//     __typename
//   }
//   }
// }
// `;

// export const getAllOrdersQuery = (count: number) => `
// {
//   exportOrders(first: ${count}){
//     edges {
//       node {
//         __typename
//       billingAddress {
//         city
//         cityArea
//         companyName
//         country {
//           __typename
//           code
//           country
//         }
//         countryArea
//         firstName
//         id
//         lastName
//         phone
//         postalCode
//         streetAddress1
//         streetAddress2
//         __typename
//         __typename
//       }
//       created
//       id
//       number
//       voucher {
//         code
//       }
//       payments {
//         gateway
//       }
//       privateMetadata {
//         key
//         value
//       }
//       metadata {
//         key
//         value
//         __typename
//       }
//       paymentStatus
//       status
//       total {
//         __typename
//         gross {
//           __typename
//           amount
//           currency
//         }
//       }
//       userEmail
//     }
//     __typename
//   }
//   }
// }
// `;

// export const getExportOrdersCountQuery = () => `
// {
//   exportOrders(first: 10){
//     totalCount
//   }
// }`;

// export const PINCODE = gql`
//   query Pincode($pin: String) {
//     pincode(pin: $pin) {
//       city
//       state
//       serviceable
//     }
//   }
// `;

// export const DeliveryScheduleByPincode = gql`
//   query DeliverySchedulesByPincode($pincode: String!, $first: Int!) {
//     deliverySchedulesByPincode(pincode: $pincode, first: $first) {
//       edges {
//         node {
//           id
//           deliveryDate
//           deliveryTime
//           isExpress
//           deliveryDay
//           startTime
//           endTime
//           availableSlots
//           slotsFilled
//           __typename
//         }
//         __typename
//       }
//       __typename
//     }
//   }
// `;

// export const useDeliveryScheduleByPincode = makeQuery(
//   DeliveryScheduleByPincode
// );

// export const customerWallet = gql`
//   query CustomerWallet($userId: ID) {
//     wallet(userId: $userId) {
//       id
//       amount
//     }
//   }
// `;

// export const useCustomerWallet = makeQuery(customerWallet);
