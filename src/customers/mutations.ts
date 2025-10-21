// import { fragmentAddress } from "@saleor/fragments/address";
// import {
//   customerAddressesFragment,
//   customerDetailsFragment
// } from "@saleor/fragments/customers";
// import { accountErrorFragment } from "@saleor/fragments/errors";
// import makeMutation from "@saleor/hooks/makeMutation";
// import gql from "graphql-tag";

// import { TypedMutation } from "../mutations";
// import {
//   AddUserToCompany,
//   AddUserToCompanyVariables
// } from "./types/AddUserToCompany";
// import {
//   BulkRemoveCustomers,
//   BulkRemoveCustomersVariables
// } from "./types/BulkRemoveCustomers";
// import {
//   CreateCustomer,
//   CreateCustomerVariables
// } from "./types/CreateCustomer";
// import {
//   CreateCustomerAddress,
//   CreateCustomerAddressVariables
// } from "./types/CreateCustomerAddress";
// import {
//   CreateUserMeta,
//   CreateUserMetaVariables
// } from "./types/CreateUserMeta";
// import {
//   DeleteUserMeta,
//   DeleteUserMetaVariables
// } from "./types/DeleteUserMeta";
// import {
//   RemoveCustomer,
//   RemoveCustomerVariables
// } from "./types/RemoveCustomer";
// import {
//   RemoveCustomerAddress,
//   RemoveCustomerAddressVariables
// } from "./types/RemoveCustomerAddress";
// import {
//   RemoveUserFromCompany,
//   RemoveUserFromCompanyVariables
// } from "./types/RemoveUserFromCompany";
// import {
//   SetCustomerDefaultAddress,
//   SetCustomerDefaultAddressVariables
// } from "./types/SetCustomerDefaultAddress";
// import {
//   UpdateCustomer,
//   UpdateCustomerVariables
// } from "./types/UpdateCustomer";
// import {
//   UpdateCustomerAddress,
//   UpdateCustomerAddressVariables
// } from "./types/UpdateCustomerAddress";
// import {
//   UpdateUserMeta,
//   UpdateUserMetaVariables
// } from "./types/UpdateUserMeta";
// import {
//   UpdateWalletBalance,
//   UpdateWalletBalanceVariables
// } from "./types/UpdateWalletBalance";

// const updateCustomer = gql`
//   ${accountErrorFragment}
//   ${customerDetailsFragment}
//   mutation UpdateCustomer($id: ID!, $input: CustomerInput!) {
//     customerUpdate(id: $id, input: $input) {
//       errors: accountErrors {
//         ...AccountErrorFragment
//       }
//       user {
//         ...CustomerDetailsFragment
//       }
//     }
//   }
// `;
// export const TypedUpdateCustomerMutation = TypedMutation<
//   UpdateCustomer,
//   UpdateCustomerVariables
// >(updateCustomer);

// export const useUpdateCustomer = makeMutation(updateCustomer);

// const createAccount = gql`
//   mutation CreateAccount($input: AccountCreateInput!) {
//     accountCreate(input: $input) {
//       user {
//         id
//       }
//       accountErrors {
//         field
//         message
//         code
//       }
//     }
//   }
// `;

// export const useCreateAccount = makeMutation(createAccount);

// const createCustomer = gql`
//   ${accountErrorFragment}
//   mutation CreateCustomer($input: UserCreateInput!) {
//     customerCreate(input: $input) {
//       errors: accountErrors {
//         ...AccountErrorFragment
//       }
//       user {
//         id
//       }
//     }
//   }
// `;
// export const TypedCreateCustomerMutation = TypedMutation<
//   CreateCustomer,
//   CreateCustomerVariables
// >(createCustomer);

// const removeCustomer = gql`
//   ${accountErrorFragment}
//   mutation RemoveCustomer($id: ID!) {
//     customerDelete(id: $id) {
//       errors: accountErrors {
//         ...AccountErrorFragment
//       }
//     }
//   }
// `;
// export const TypedRemoveCustomerMutation = TypedMutation<
//   RemoveCustomer,
//   RemoveCustomerVariables
// >(removeCustomer);

// const setCustomerDefaultAddress = gql`
//   ${accountErrorFragment}
//   ${customerAddressesFragment}
//   mutation SetCustomerDefaultAddress(
//     $addressId: ID!
//     $userId: ID!
//     $type: AddressTypeEnum!
//   ) {
//     addressSetDefault(addressId: $addressId, userId: $userId, type: $type) {
//       errors: accountErrors {
//         ...AccountErrorFragment
//       }
//       user {
//         ...CustomerAddressesFragment
//       }
//     }
//   }
// `;
// export const TypedSetCustomerDefaultAddressMutation = TypedMutation<
//   SetCustomerDefaultAddress,
//   SetCustomerDefaultAddressVariables
// >(setCustomerDefaultAddress);

// const createCustomerAddress = gql`
//   ${accountErrorFragment}
//   ${customerAddressesFragment}
//   ${fragmentAddress}
//   mutation CreateCustomerAddress($id: ID!, $input: AddressInput!) {
//     addressCreate(userId: $id, input: $input) {
//       errors: accountErrors {
//         ...AccountErrorFragment
//       }
//       address {
//         ...AddressFragment
//       }
//       user {
//         ...CustomerAddressesFragment
//       }
//     }
//   }
// `;
// export const TypedCreateCustomerAddressMutation = TypedMutation<
//   CreateCustomerAddress,
//   CreateCustomerAddressVariables
// >(createCustomerAddress);

// const updateCustomerAddress = gql`
//   ${accountErrorFragment}
//   ${fragmentAddress}
//   mutation UpdateCustomerAddress($id: ID!, $input: AddressInput!) {
//     addressUpdate(id: $id, input: $input) {
//       errors: accountErrors {
//         ...AccountErrorFragment
//       }
//       address {
//         ...AddressFragment
//       }
//     }
//   }
// `;
// export const TypedUpdateCustomerAddressMutation = TypedMutation<
//   UpdateCustomerAddress,
//   UpdateCustomerAddressVariables
// >(updateCustomerAddress);

// const removeCustomerAddress = gql`
//   ${accountErrorFragment}
//   ${customerAddressesFragment}
//   mutation RemoveCustomerAddress($id: ID!) {
//     addressDelete(id: $id) {
//       errors: accountErrors {
//         ...AccountErrorFragment
//       }
//       user {
//         ...CustomerAddressesFragment
//       }
//     }
//   }
// `;
// export const TypedRemoveCustomerAddressMutation = TypedMutation<
//   RemoveCustomerAddress,
//   RemoveCustomerAddressVariables
// >(removeCustomerAddress);

// export const bulkRemoveCustomers = gql`
//   ${accountErrorFragment}
//   mutation BulkRemoveCustomers($ids: [ID]!) {
//     customerBulkDelete(ids: $ids) {
//       errors: accountErrors {
//         ...AccountErrorFragment
//       }
//     }
//   }
// `;
// export const TypedBulkRemoveCustomers = TypedMutation<
//   BulkRemoveCustomers,
//   BulkRemoveCustomersVariables
// >(bulkRemoveCustomers);

// export const updateWalletBalanceMutation = gql`
//   mutation UpdateWalletBalance($input: WalletInput!) {
//     walletBalanceUpdate(input: $input) {
//       wallet {
//         id
//         amount
//       }
//     }
//   }
// `;

// export const useUpdateWalletBalanceMutation = makeMutation<
//   UpdateWalletBalance,
//   UpdateWalletBalanceVariables
// >(updateWalletBalanceMutation);

// // const addMemberCompany = gql`
// //   mutation AddUserToCompany($adminId: ID!, $companyId: ID!, $userId: [ID]!) {
// //     addMemberCompany(
// //       adminId: $adminId
// //       companyId: $companyId
// //       userId: $userId
// //     ) {
// //       company {
// //         id
// //       }
// //     }
// //   }
// // `;

// // const useAddUserToCompany = makeMutation<
// //   AddUserToCompany,
// //   AddUserToCompanyVariables
// // >(addMemberCompany);

// // const removeMemberCompany = gql`
// //   mutation RemoveUserFromCompany(
// //     $adminId: ID!
// //     $companyId: ID!
// //     $userId: [ID]!
// //   ) {
// //     removeMemberCompany(
// //       adminId: $adminId
// //       companyId: $companyId
// //       userId: $userId
// //     ) {
// //       company {
// //         id
// //       }
// //     }
// //   }
// // `;

// // const useRemoveUserFromCompany = makeMutation<
// //   RemoveUserFromCompany,
// //   RemoveUserFromCompanyVariables
// // >(removeMemberCompany);

// export {
//   // addMemberCompany,
//   useAddUserToCompany,
//   // removeMemberCompany,
//   useRemoveUserFromCompany
// };

// // const createUserMeta = gql`
// //   mutation CreateUserMeta($userId: ID!, $input: UserMetaInput) {
// //     createUserMeta(userId: $userId, input: $input) {
// //       userMeta {
// //         id
// //       }
// //     }
// //   }
// // `;
// // export const useCreateUserMeta = makeMutation<
// //   CreateUserMeta,
// //   CreateUserMetaVariables
// // >(createUserMeta);

// // const updateUserMeta = gql`
// //   mutation UpdateUserMeta($userId: ID!, $input: UserMetaInput) {
// //     updateUserMeta(userId: $userId, input: $input) {
// //       userMeta {
// //         id
// //       }
// //     }
// //   }
// // `;
// // export const useUpdateUserMeta = makeMutation<
// //   UpdateUserMeta,
// //   UpdateUserMetaVariables
// // >(updateUserMeta);

// // const deleteUserMeta = gql`
// //   mutation DeleteUserMeta($id: ID!) {
// //     deleteUserMeta(id: $id) {
// //       userMeta {
// //         id
// //       }
// //     }
// //   }
// // `;

// // export const useDeleteUserMeta = makeMutation<
// //   DeleteUserMeta,
// //   DeleteUserMetaVariables
// // >(deleteUserMeta);

// const walletBalanceAddCsv = gql`
//   mutation WalletBalanceAddCSV($input: WalletCSVInput!) {
//     walletBalanceAddCsv(input: $input) {
//       wallet {
//         id
//         user {
//           email
//         }
//         amount
//       }
//       WalletErrors {
//         message
//       }
//     }
//   }
// `;

// export const useUpdateWalletData = makeMutation(walletBalanceAddCsv);

// export const customersExportMutation = gql`
//   mutation ExportCustomers($input: ExportCustomersInput!) {
//     exportCustomer(input: $input) {
//       exportFile {
//         id
//         status
//         url
//       }
//       errors: exportErrors {
//         code
//         field
//         message
//       }
//     }
//   }
// `;
// export const useCustomersExport = makeMutation(customersExportMutation);

// const uploadRtoCustomers = gql`
//   mutation UploadRtoCustomersList($csvFile: Upload!) {
//     uploadRtoCustomersList(csvFile: $csvFile) {
//       message
//       errors: sectionErrors {
//         code
//         field
//         message
//       }
//     }
//   }
// `;

// export const useUploadRtoCustomers = makeMutation(uploadRtoCustomers);

// const removeRtoCustomers = gql`
//   mutation RemoveRtoCustomersList($csvFile: Upload!) {
//     removeRtoCustomersList(csvFile: $csvFile) {
//       message
//       errors: sectionErrors {
//         code
//         field
//         message
//       }
//     }
//   }
// `;

// export const useRemoveRtoCustomers = makeMutation(removeRtoCustomers);