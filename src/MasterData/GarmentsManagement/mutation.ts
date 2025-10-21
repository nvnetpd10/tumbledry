import gql from "graphql-tag";
import makeMutation from "@saleor/hooks/makeMutation";
import {
  AddNewGarment_garmentCreate,
  AddNewGarmentVariables
} from "./types/AddNewGarment";
import {
  GarmentDelete_garmentDelete,
  GarmentDeleteVariables
} from "./types/GarmentDelete";
import {
  UpdateGarment_garmentUpdate,
  UpdateGarmentVariables
} from "./types/UpdateGarment";
import {
  GarmentCategoryList_garmentCategories,
  GarmentCategoryListVariables
} from "./types/GarmentCategoryList";

const AddNewGarment = gql`
  mutation AddNewGarment($createGarmentInput: GarmentCreateInput) {
    garmentCreate(input: $createGarmentInput) {
      garment {
        id
        name
      }
      garmentsErrors {
        message
      }
    }
  }
`;

export const useAddNewGarment = makeMutation<
  AddNewGarment_garmentCreate,
  AddNewGarmentVariables
>(AddNewGarment);

const DeleteGarment = gql`
  mutation GarmentDelete($garmentDeleteId: ID!) {
    garmentDelete(id: $garmentDeleteId) {
      garment {
        id
      }
    }
  }
`;

export const useDeleteGarment = makeMutation<
  GarmentDelete_garmentDelete,
  GarmentDeleteVariables
>(DeleteGarment);

const UpdateGarment = gql`
  mutation UpdateGarment(
    $garmentUpdateId: ID!
    $updateGarmentInput: GarmentCreateInput
  ) {
    garmentUpdate(id: $garmentUpdateId, input: $updateGarmentInput) {
      garmentsErrors {
        field
        message
      }
      garment {
        id
        name
      }
    }
  }
`;

export const useUpdateGarment = makeMutation<
  UpdateGarment_garmentUpdate,
  UpdateGarmentVariables
>(UpdateGarment);

// const GarmentIconUpload = gql`
//   mutation GarmentIconCreate(
//     $garmentId: ID!
//     $garmentIconImage: Upload!
//   ) {
//     garmentIconCreate(garment: $garmentId, image: $garmentIconImage) {
//       garmentsErrors {
//         field
//         message
//         code
//       }
//       garment {
//         name
//         icon {
//           url
//           alt
//         }
//         id
//       }
//     }
//   }
// `;

// export const useGarmentIconUpload = makeMutation(GarmentIconUpload);

const CreateGarmentCategory = gql`
  mutation garmentCategoryCreate(
    $garmentCategoryCreateInput: GarmentCategoryInput
  ) {
    garmentCategoryCreate(input: $garmentCategoryCreateInput) {
      garmentsErrors {
        code
        field
        message
      }
      garmentCategory {
        id
      }
    }
  }
`;

export const useCreateGarmentCategory = makeMutation<
  GarmentCategoryList_garmentCategories,
  GarmentCategoryListVariables
>(CreateGarmentCategory);
