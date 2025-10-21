import makeMutation from "@saleor/hooks/makeMutation";
import gql from "graphql-tag";

const CreateProductCSVMutation = gql`
  mutation CreateProductCsv($csv: Upload!) {
    createProductCsv(csvFile: $csv) {
      message
      errors {
        field
        message
      }
    }
  }
`;

export const useCreateProductCSV = makeMutation(CreateProductCSVMutation);

const CreateProductVariantCSVMutation = gql`
  mutation CreateProductVariantCsv($csv: Upload!) {
    createProductVariantCsv(csvFile: $csv) {
      message
      errors {
        field
        message
      }
    }
  }
`;

export const useCreateProductVariantCSV = makeMutation(
  CreateProductVariantCSVMutation
);
