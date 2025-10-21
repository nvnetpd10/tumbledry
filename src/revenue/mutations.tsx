import makeMutation from "@saleor/hooks/makeMutation";
import gql from "graphql-tag";

export const ordersExportMutation = gql`
  mutation EXPORTORDERS($input: ExportOrdersInput!) {
    exportOrders(input: $input) {
      exportFile {
        id
        status
        url
      }
      exportErrors {
        code
        field
        message
      }
    }
  }
`;

export const useOrdersExport = makeMutation<any, any>(ordersExportMutation);
