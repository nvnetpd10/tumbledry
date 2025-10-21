import makeMutation from "@saleor/hooks/makeMutation";
import gql from "graphql-tag";

const customerRegister = gql`
  mutation CUSTOMERREGISTER($email: String, $phone: String!) {
    customerRegister(email: $email, phone: $phone) {
      message
      user {
        id
      }
      accountErrors {
        field
        message
        code
      }
    }
  }
`;

const customerCreate = gql`
  mutation CUSTOMERCREATE($input: UserCreateInput!) {
    customerCreate(input: $input) {
      accountErrors {
        field
        message
        code
      }
      user {
        id
      }
    }
  }
`;

const accountUpdate = gql`
  mutation ACCOUNTUPDATE($id: ID!, $input: CustomerInput!) {
    accountUpdate(id: $id, input: $input) {
      accountErrors {
        field
        message
        code
      }
      user {
        id
      }
    }
  }
`;

const attachStore = gql`
  mutation ATTACHSTORE($input: AttachStoreInput) {
    attachStore(input: $input) {
      attachStoreError {
        field
        message
        code
      }
    }
  }
`;

const exportCustomer = gql`
  mutation EXPORTCUSTOMERS($input: ExportCustomersInput!){
    exportCustomer(input: $input) {
      exportFile {
        id
        status
      }
      exportErrors {
        field
        message
        code
      }
    }
  }
`;
export const useExportCustomer = makeMutation(exportCustomer);

export const useCustomerRegister = makeMutation(customerRegister);
export const useCustomerCreate = makeMutation(customerCreate);
export const useAccountUpdate = makeMutation(accountUpdate);
export const useAttachStore = makeMutation(attachStore);
