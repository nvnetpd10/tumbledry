import makeMutation from "@saleor/hooks/makeMutation";
import gql from "graphql-tag";

const packageCreate = gql`
  mutation PACKAGECREATE($input: PackageCreateInput) {
    packageCreate(input: $input) {
      package {
        id
        name
      }
      packageErrors {
        field
        message
        code
      }
    }
  }
`;

const packageStatusUpdate = gql`
  mutation packageStatusUpdate($input: PackageStatusUpdateInput!) {
    packageStatusUpdate(input: $input) {
      package {
        id
        name
      }
      packageErrors {
        field
        message
        code
      }
    }
  }
`;

const packageDelete = gql`
  mutation PACKAGESOFTDELETE($id: ID!) {
    packageSoftDelete(id: $id) {
      package {
        id
        name
      }
      packageErrors {
        field
        message
        code
      }
    }
  }
`;

export const usePackageCreate = makeMutation<any, any>(packageCreate);
export const usePackageUpdate = makeMutation<any, any>(packageStatusUpdate);
export const usePackageDelete = makeMutation<any, any>(packageDelete);
