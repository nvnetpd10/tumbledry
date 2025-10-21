import { MetadataFormData } from "@saleor/components/Metadata/types";
import { MutationFunction } from "react-apollo";

import {
  UpdateMetadata,
  UpdateMetadataVariables
} from "../metadata/types/UpdateMetadata";
import {
  UpdateMetadataV2,
  UpdateMetadataV2Variables
} from "../metadata/types/UpdateMetadataV2";
import {
  UpdatePrivateMetadata,
  UpdatePrivateMetadataVariables
} from "../metadata/types/UpdatePrivateMetadata";
import {
  UpdatePrivateMetadataV2,
  UpdatePrivateMetadataV2Variables
} from "../metadata/types/UpdatePrivateMetadataV2";

function createMetadataCreateHandler<T extends MetadataFormData>(
  create: (data: T) => Promise<string>,
  setMetadata: MutationFunction<UpdateMetadata, UpdateMetadataVariables>,
  setPrivateMetadata: MutationFunction<
    UpdatePrivateMetadata,
    UpdatePrivateMetadataVariables
  >
) {
  return async (data: T) => {
    const id = await create(data);

    if (id === null) {
      return null;
    }

    if (data.metadata.length > 0) {
      const updateMetaResult = await setMetadata({
        variables: {
          id,
          input: data.metadata,
          keysToDelete: []
        }
      });
      const updateMetaErrors = [
        ...(updateMetaResult.data.deleteMetadata.errors || []),
        ...(updateMetaResult.data.updateMetadata.errors || [])
      ];

      if (updateMetaErrors.length > 0) {
        return updateMetaErrors;
      }
    }
    if (data.privateMetadata.length > 0) {
      const updatePrivateMetaResult = await setPrivateMetadata({
        variables: {
          id,
          input: data.privateMetadata,
          keysToDelete: []
        }
      });

      const updatePrivateMetaErrors = [
        ...(updatePrivateMetaResult.data.deletePrivateMetadata.errors || []),
        ...(updatePrivateMetaResult.data.updatePrivateMetadata.errors || [])
      ];

      if (updatePrivateMetaErrors.length > 0) {
        return updatePrivateMetaErrors;
      }
    }

    return [];
  };
}

function createMetadataCreateHandlerV2<T extends MetadataFormData>(
  create: (data: T) => Promise<string>,
  setMetadataV2: MutationFunction<UpdateMetadataV2, UpdateMetadataV2Variables>,
  setPrivateMetadataV2: MutationFunction<
    UpdatePrivateMetadataV2,
    UpdatePrivateMetadataV2Variables
  >
) {
  return async (data: T) => {
   
    const id = await create(data);

    if (id === null) {
      return null;
    }

    const isObjectValid = (obj) => {
      return Object.entries(obj).every(([key, value]) => 
        key !== null && key !== undefined && key !== '' &&
        value !== null && value !== undefined && value !== ''
      );
    };

    if (data.metadata.length > 0) {
      const validObjects = data?.metadata.filter(isObjectValid) || [];
      if(validObjects.length>0){   
      const updateMetaResult = await setMetadataV2({
        variables: {
          id,
          input: validObjects,
          keysToDelete: []
        }
      });
      const updateMetaErrors = [
        ...(updateMetaResult.data.deleteMetadataV2.errors || []),
        ...(updateMetaResult.data.updateMetadataV2.errors || [])
      ];

      if (updateMetaErrors.length > 0) {
        return updateMetaErrors;
      }
      }
      
    }
    if (data.privateMetadata.length > 0) {

      const validObjects = data?.privateMetadata.filter(isObjectValid) ||[];

     
      if(validObjects.length>0){
        const updatePrivateMetaResult = await setPrivateMetadataV2({
          variables: {
            id,
            input: validObjects,
            keysToDelete: []
          }
        });

        const updatePrivateMetaErrors = [
          ...(updatePrivateMetaResult.data.deletePrivateMetadataV2.errors || []),
          ...(updatePrivateMetaResult.data.updatePrivateMetadataV2.errors || [])
        ];

        if (updatePrivateMetaErrors.length > 0) {
          return updatePrivateMetaErrors;
        }
      }
    }

    return [];
  };
}

export default createMetadataCreateHandlerV2;