import { MetadataFormData } from "@saleor/components/Metadata/types";
import { MetadataErrorFragment } from "@saleor/fragments/types/MetadataErrorFragment";
import { MetadataInput, MetadataInputV2 } from "@saleor/types/globalTypes";
import { diff } from "fast-array-diff";
import { MutationFetchResult } from "react-apollo";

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

interface ObjectWithMetadata {
  id: string;
  metadata: MetadataInput[];
  privateMetadata: MetadataInput[];
}

interface ObjectWithMetadataV2 {
  id: string;
  metadata: MetadataInputV2[];
  privateMetadata: MetadataInputV2[];
}

function createMetadataUpdateHandler<TData extends MetadataFormData, TError>(
  initial: ObjectWithMetadata,
  update: (data: TData) => Promise<TError[]>,
  updateMetadata: (
    variables: UpdateMetadataVariables
  ) => Promise<MutationFetchResult<UpdateMetadata>>,
  updatePrivateMetadata: (
    variables: UpdatePrivateMetadataVariables
  ) => Promise<MutationFetchResult<UpdatePrivateMetadata>>
) {
  return async (
    data: TData
  ): Promise<Array<MetadataErrorFragment | TError>> => {
    const errors = await update(data);

    if (errors.length > 0) {
      return errors;
    }

    if (errors.length === 0) {
      if (data.metadata) {
        const metaDiff = diff(
          initial.metadata,
          data.metadata,
          (a, b) => a.key === b.key
        );

        const updateMetaResult = await updateMetadata({
          id: initial.id,
          input: data.metadata,
          keysToDelete: metaDiff.removed.map(meta => meta.key)
        });
        const updateMetaErrors = [
          ...(updateMetaResult.data.deleteMetadata.errors || []),
          ...(updateMetaResult.data.updateMetadata.errors || [])
        ];

        if (updateMetaErrors.length > 0) {
          return updateMetaErrors;
        }
      }
      if (data.privateMetadata) {
        const privateMetaDiff = diff(
          initial.privateMetadata,
          data.privateMetadata,
          (a, b) => a.key === b.key
        );

        const updatePrivateMetaResult = await updatePrivateMetadata({
          id: initial.id,
          input: data.privateMetadata,
          keysToDelete: privateMetaDiff.removed.map(meta => meta.key)
        });

        const updatePrivateMetaErrors = [
          ...(updatePrivateMetaResult.data.deletePrivateMetadata.errors || []),
          ...(updatePrivateMetaResult.data.updatePrivateMetadata.errors || [])
        ];

        if (updatePrivateMetaErrors.length > 0) {
          return updatePrivateMetaErrors;
        }
      }
    }

    return [];
  };
}

export function createMetadataUpdateHandlerV2<
  TData extends MetadataFormData,
  TError
>(
  initial: ObjectWithMetadataV2,
  update: (data: TData) => Promise<TError[]>,
  updateMetadataV2: (
    variables: UpdateMetadataV2Variables
  ) => Promise<MutationFetchResult<UpdateMetadataV2>>,
  updatePrivateMetadataV2: (
    variables: UpdatePrivateMetadataV2Variables
  ) => Promise<MutationFetchResult<UpdatePrivateMetadataV2>>
) {
  return async (
    data: TData
  ): Promise<Array<MetadataErrorFragment | TError>> => {
    
    const errors = await update(data) || [];
 
    if (errors?.length > 0) {
      return errors;
    }

    const isObjectValid = (obj) => {
      return Object.entries(obj).every(([key, value]) => 
        key !== null && key !== undefined && key !== '' &&
        value !== null && value !== undefined && value !== ''
      );
    };

    if (errors?.length === 0) {
      if (data.metadata) {

        const validObjects = data?.metadata.filter(isObjectValid);
        
        if(validObjects?.length>0){

          const metaDiff = diff(
            initial.metadata,
            validObjects,
            (a, b) => a.key === b.key
          );

          const updateMetaResult = await updateMetadataV2({
            id: initial.id,
            input: validObjects,
            keysToDelete: metaDiff.removed.map(meta => meta.key)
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

      if (data.privateMetadata) {

        const validObjects = data?.privateMetadata.filter(isObjectValid);
        
        if(validObjects?.length>0){

          const privateMetaDiff = diff(
            initial.privateMetadata,
            validObjects,
            (a, b) => a.key === b.key
          );

          const updatePrivateMetaResult = await updatePrivateMetadataV2({
            id: initial.id,
            input: validObjects,
            keysToDelete: privateMetaDiff.removed.map(meta => meta.key)
          });

          const updatePrivateMetaErrors = [
            ...(updatePrivateMetaResult.data.deletePrivateMetadataV2.errors ||
              []),
            ...(updatePrivateMetaResult.data.updatePrivateMetadataV2.errors || [])
          ];

          if (updatePrivateMetaErrors.length > 0) {
            return updatePrivateMetaErrors;
          }
        }
      }
    }

    return [];
  };
}

export default createMetadataUpdateHandlerV2;