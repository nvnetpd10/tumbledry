import gql from "graphql-tag";
import makeMutation from "@saleor/hooks/makeMutation";

const requestOtp = gql`
  mutation RequestOtp($phone: String!) {
    requestOtp(phone: $phone) {
      message
      otpErrors {
        field
        message
      }
    }
  }
`;

export const useRequestOtp = makeMutation<any, any>(requestOtp);

const migrateCustomer = gql`
  mutation MigrateCustomer($otp: String!, $phone: String!, $storeId: ID) {
    migrateCustomer(otp: $otp, phone: $phone, storeId: $storeId) {
      user {
        id
        email
        firstName
        lastName
        client {
          id
        }
      }
      accountErrors {
        field
        message
      }
    }
  }
`;

export const useCustomerMigrate = makeMutation<any, any>(migrateCustomer);
