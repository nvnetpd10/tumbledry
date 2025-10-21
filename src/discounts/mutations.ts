// import {
//   saleDetailsFragment,
//   saleFragment,
//   voucherDetailsFragment
// } from "@saleor/fragments/discounts";
// import { discountErrorFragment } from "@saleor/fragments/errors";
// import makeMutation from "@saleor/hooks/makeMutation";
// import gql from "graphql-tag";

// import { TypedMutation } from "../mutations";
// import {
//   DeleteBulkVoucherRule,
//   DeleteBulkVoucherRuleVariables
// } from "./types/DeleteBulkVoucherRule";
// import {
//   SaleBulkDelete,
//   SaleBulkDeleteVariables
// } from "./types/SaleBulkDelete";
// import {
//   SaleCataloguesAdd,
//   SaleCataloguesAddVariables
// } from "./types/SaleCataloguesAdd";
// import {
//   SaleCataloguesRemove,
//   SaleCataloguesRemoveVariables
// } from "./types/SaleCataloguesRemove";
// import { SaleCreate, SaleCreateVariables } from "./types/SaleCreate";
// import { SaleDelete, SaleDeleteVariables } from "./types/SaleDelete";
// import { SaleUpdate, SaleUpdateVariables } from "./types/SaleUpdate";
// import {
//   VoucherBulkDelete,
//   VoucherBulkDeleteVariables
// } from "./types/VoucherBulkDelete";
// import {
//   VoucherCataloguesAdd,
//   VoucherCataloguesAddVariables
// } from "./types/VoucherCataloguesAdd";
// import {
//   VoucherCataloguesRemove,
//   VoucherCataloguesRemoveVariables
// } from "./types/VoucherCataloguesRemove";
// import {
//   VoucherRuleCreate,
//   VoucherRuleCreateVariables,
//   VoucherRuleUpdate,
//   VoucherRuleUpdateVariables
// } from "./types/VoucherCreate";
// import { VoucherDelete, VoucherDeleteVariables } from "./types/VoucherDelete";
// // import { VoucherUpdate, VoucherUpdateVariables } from "./types/VoucherUpdate";

// const saleUpdate = gql`
//   ${discountErrorFragment}
//   ${saleFragment}
//   mutation SaleUpdate($input: SaleInput!, $id: ID!) {
//     saleUpdate(id: $id, input: $input) {
//       errors: discountErrors {
//         ...DiscountErrorFragment
//       }
//       sale {
//         ...SaleFragment
//       }
//     }
//   }
// `;
// export const TypedSaleUpdate = TypedMutation<SaleUpdate, SaleUpdateVariables>(
//   saleUpdate
// );

// const saleCataloguesAdd = gql`
//   ${discountErrorFragment}
//   ${saleDetailsFragment}
//   mutation SaleCataloguesAdd(
//     $input: CatalogueInput!
//     $id: ID!
//     $after: String
//     $before: String
//     $first: Int
//     $last: Int
//   ) {
//     saleCataloguesAdd(id: $id, input: $input) {
//       errors: discountErrors {
//         ...DiscountErrorFragment
//       }
//       sale {
//         ...SaleDetailsFragment
//       }
//     }
//   }
// `;
// export const TypedSaleCataloguesAdd = TypedMutation<
//   SaleCataloguesAdd,
//   SaleCataloguesAddVariables
// >(saleCataloguesAdd);

// const saleCataloguesRemove = gql`
//   ${discountErrorFragment}
//   ${saleDetailsFragment}
//   mutation SaleCataloguesRemove(
//     $input: CatalogueInput!
//     $id: ID!
//     $after: String
//     $before: String
//     $first: Int
//     $last: Int
//   ) {
//     saleCataloguesRemove(id: $id, input: $input) {
//       errors: discountErrors {
//         ...DiscountErrorFragment
//       }
//       sale {
//         ...SaleDetailsFragment
//       }
//     }
//   }
// `;
// export const TypedSaleCataloguesRemove = TypedMutation<
//   SaleCataloguesRemove,
//   SaleCataloguesRemoveVariables
// >(saleCataloguesRemove);

// const saleCreate = gql`
//   ${discountErrorFragment}
//   ${saleFragment}
//   mutation SaleCreate($input: SaleInput!) {
//     saleCreate(input: $input) {
//       errors: discountErrors {
//         ...DiscountErrorFragment
//       }
//       sale {
//         ...SaleFragment
//       }
//     }
//   }
// `;
// export const TypedSaleCreate = TypedMutation<SaleCreate, SaleCreateVariables>(
//   saleCreate
// );

// const saleDelete = gql`
//   ${discountErrorFragment}
//   mutation SaleDelete($id: ID!) {
//     saleDelete(id: $id) {
//       errors: discountErrors {
//         ...DiscountErrorFragment
//       }
//     }
//   }
// `;
// export const TypedSaleDelete = TypedMutation<SaleDelete, SaleDeleteVariables>(
//   saleDelete
// );

// const saleBulkDelete = gql`
//   mutation SaleBulkDelete($ids: [ID]!) {
//     saleBulkDelete(ids: $ids) {
//       errors {
//         field
//         message
//       }
//     }
//   }
// `;
// export const TypedSaleBulkDelete = TypedMutation<
//   SaleBulkDelete,
//   SaleBulkDeleteVariables
// >(saleBulkDelete);

// const voucherUpdate = gql`
//   mutation VoucherRuleUpdate($id: ID!, $input: VoucherRuleInput!) {
//     voucherRuleUpdate(id: $id, input: $input) {
//       voucherRule {
//         created
//         description
//         id
//         isEnabled
//         isDefault
//         links(first: 1) {
//           edges {
//             node {
//               id
//               code
//             }
//           }
//         }
//       }
//       voucherErrors {
//         code
//         message
//       }
//     }
//   }
// `;
// export const TypedVoucherUpdate = TypedMutation<
//   VoucherRuleUpdate,
//   VoucherRuleUpdateVariables
// >(voucherUpdate);

// const voucherCataloguesAdd = gql`
//   ${discountErrorFragment}
//   ${voucherDetailsFragment}
//   mutation VoucherCataloguesAdd(
//     $input: CatalogueInput!
//     $id: ID!
//     $after: String
//     $before: String
//     $first: Int
//     $last: Int
//   ) {
//     voucherCataloguesAdd(id: $id, input: $input) {
//       errors: discountErrors {
//         ...DiscountErrorFragment
//       }
//       voucher {
//         ...VoucherDetailsFragment
//       }
//     }
//   }
// `;
// export const TypedVoucherCataloguesAdd = TypedMutation<
//   VoucherCataloguesAdd,
//   VoucherCataloguesAddVariables
// >(voucherCataloguesAdd);

// const voucherCataloguesRemove = gql`
//   ${discountErrorFragment}
//   ${voucherDetailsFragment}
//   mutation VoucherCataloguesRemove(
//     $input: CatalogueInput!
//     $id: ID!
//     $after: String
//     $before: String
//     $first: Int
//     $last: Int
//   ) {
//     voucherCataloguesRemove(id: $id, input: $input) {
//       errors: discountErrors {
//         ...DiscountErrorFragment
//       }
//       voucher {
//         ...VoucherDetailsFragment
//       }
//     }
//   }
// `;
// export const TypedVoucherCataloguesRemove = TypedMutation<
//   VoucherCataloguesRemove,
//   VoucherCataloguesRemoveVariables
// >(voucherCataloguesRemove);

// const voucherCreate = gql`
//   mutation VouhcerRuleCreate($input: VoucherRuleInput!) {
//     voucherRuleCreate(input: $input) {
//       voucherRule {
//         created
//         description
//         id
//         isEnabled
//         isDefault
//       }
//       voucherErrors {
//         code
//         message
//       }
//     }
//   }
// `;
// export const TypedVoucherCreate = TypedMutation<
//   VoucherRuleCreate,
//   VoucherRuleCreateVariables
// >(voucherCreate);

// export const useVoucherDuplicate = makeMutation(voucherCreate);

// const voucherDelete = gql`
//   mutation VoucherDelete($id: ID!) {
//     voucherRuleDelete(id: $id) {
//       errors: voucherErrors {
//         field
//         message
//         code
//       }
//     }
//   }
// `;
// export const TypedVoucherDelete = TypedMutation<
//   VoucherDelete,
//   VoucherDeleteVariables
// >(voucherDelete);

// const voucherBulkDelete = gql`
//   mutation VoucherBulkDelete($ids: [ID]!) {
//     voucherBulkDelete(ids: $ids) {
//       errors {
//         field
//         message
//       }
//     }
//   }
// `;

// export const TypedVoucherBulkDelete = TypedMutation<
//   VoucherBulkDelete,
//   VoucherBulkDeleteVariables
// >(voucherBulkDelete);

// const voucherRuleBulkDelete = gql`
//   mutation DeleteBulkVoucherRule($ids: [ID]!) {
//     voucherRuleBulkDelete(ids: $ids) {
//       errors {
//         field
//         message
//       }
//     }
//   }
// `;

// export const TypedDeleteBulkVoucherRule = TypedMutation<
//   DeleteBulkVoucherRule,
//   DeleteBulkVoucherRuleVariables
// >(voucherRuleBulkDelete);

// const giftCardCreate = gql`
//   mutation GiftCardCreate($input: GiftCardCreateInput!) {
//     giftCardCreate(input: $input) {
//       giftCard {
//         displayCode
//         code
//         lastUsedOn
//         initialBalance {
//           currency
//           amount
//         }
//         currentBalance {
//           currency
//           amount
//         }
//         id
//       }
//       giftCardErrors {
//         field
//         message
//         code
//       }
//     }
//   }
// `;

// export const useGiftCardCreateMutation = makeMutation(giftCardCreate);

// const giftCardUpdate = gql`
//   mutation GiftCardUpdate($id: ID!, $input: GiftCardUpdateInput!) {
//     giftCardUpdate(id: $id, input: $input) {
//       giftCard {
//         id
//         displayCode
//         code
//         initialBalance {
//           currency
//           amount
//         }
//         currentBalance {
//           currency
//           amount
//         }
//       }
//       giftCardErrors {
//         field
//         message
//         code
//       }
//     }
//   }
// `;

// export const useGiftCardUpdateMutation = makeMutation(giftCardUpdate);

// const giftCardActivate = gql`
//   mutation GiftCardActivate($id: ID!) {
//     giftCardActivate(id: $id) {
//       giftCard {
//         id
//         displayCode
//         code
//         initialBalance {
//           currency
//           amount
//         }
//         currentBalance {
//           currency
//           amount
//         }
//       }
//       giftCardErrors {
//         field
//         message
//         code
//       }
//     }
//   }
// `;

// export const useGiftCardActivateMutation = makeMutation(giftCardActivate);

// const giftCardDeactivate = gql`
//   mutation GiftCardDeactivate($id: ID!) {
//     giftCardDeactivate(id: $id) {
//       giftCard {
//         id
//         displayCode
//         code
//         initialBalance {
//           currency
//           amount
//         }
//         currentBalance {
//           currency
//           amount
//         }
//       }
//       giftCardErrors {
//         field
//         message
//         code
//       }
//     }
//   }
// `;

// export const useGiftCardDeactivateMutation = makeMutation(giftCardDeactivate);

// const giftCardDelete = gql`
//   mutation GiftCardDelete($id: ID!) {
//     giftCardDelete(id: $id) {
//       giftCard {
//         id
//         displayCode
//         code
//         initialBalance {
//           currency
//           amount
//         }
//         currentBalance {
//           currency
//           amount
//         }
//       }
//       giftCardErrors {
//         field
//         message
//         code
//       }
//     }
//   }
// `;

// export const useGiftCardDeleteMutation = makeMutation(giftCardDelete);

// export const collectionDetailsQuery = gql`
//   query Collection($id: ID) {
//     collection(id: $id) {
//       id
//       name
//       products {
//         totalCount
//       }
//     }
//   }
// `;
