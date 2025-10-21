import makeMutation from "@saleor/hooks/makeMutation";
import gql from "graphql-tag";

const UpdateProductVariantCSVMutation = gql`
  mutation UpdateProductvariantMetadata($csv: Upload!) {
    updateProductvariantMetadata(csvFile: $csv) {
      message
      errors {
        field
        message
      }
    }
  }
`;

export const useUpdateProductVariantCSV = makeMutation(
  UpdateProductVariantCSVMutation
);

const UpdateProductCSVMutation = gql`
  mutation UpdateProductsMetadataCsv($csv: Upload!) {
    updateProductsMetadataCsv(csvFile: $csv) {
      message
      errors {
        field
        message
      }
    }
  }
`;

export const useUpdateProductCSV = makeMutation(UpdateProductCSVMutation);

const UpdateCollectionCSVMutation = gql`
  mutation UpdateCollectionMetadata($csv: Upload!) {
    updateCollectionMetadata(csvFile: $csv) {
      message
      errors {
        field
        message
      }
    }
  }
`;

export const useUpdateCollectionCSV = makeMutation(UpdateCollectionCSVMutation);

const UpdateAttrubuteCSVMutation = gql`
  mutation UpdateProductCSV($csv_file: Upload!) {
    updateProductCsv(csvFile: $csv_file) {
      message
      errors {
        field
        message
      }
    }
  }
`;

export const useUpdateAttributeCSV = makeMutation(UpdateAttrubuteCSVMutation);

const uploadCollectionCSVMutation = gql`
  mutation UploadCollectionidCsv($csv_file: Upload!) {
    uploadCollectionidCsv(csvFile: $csv_file) {
      message
      collectionUpdateErrors {
        message
      }
      errors {
        field
        message
      }
    }
  }
`;

export const useUploadCollectionCSV = makeMutation(uploadCollectionCSVMutation);

const uploadProductTagCSVMutation = gql`
  mutation AddBulkProductTagsCSV($csv: Upload!) {
    addBulkTags(csvFile: $csv) {
      message
      errors {
        field
        message
      }
    }
  }
`;

export const useBulkProductTagsCSV = makeMutation(uploadProductTagCSVMutation);

const uploadCollectionBannerCSVMutation = gql`
  mutation UpdateCollectionBanner($csv: Upload!) {
    updateCollectionBanner(csvFile: $csv) {
      message
      updateCollectionBannerError {
        field
        message
        code
      }
    }
  }
`;

export const useUploadCollectionBannerCSV = makeMutation(
  uploadCollectionBannerCSVMutation
);
