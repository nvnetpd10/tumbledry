/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { TagErrorCode } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: RemoveTags
// ====================================================

export interface RemoveTags_removeTags_tagErrors {
  __typename: "TagError";
  /**
   * Name of a field that caused the error. A value of `null` indicates that the
   * error isn't associated with a particular field.
   */
  field: string | null;
  /**
   * The error message.
   */
  message: string | null;
  /**
   * The error code.
   */
  code: TagErrorCode;
}

export interface RemoveTags_removeTags {
  __typename: "RemoveTags";
  /**
   * Success Message
   */
  message: string | null;
  tagErrors: RemoveTags_removeTags_tagErrors[];
}

export interface RemoveTags {
  /**
   * Updates tags of the object.
   */
  removeTags: RemoveTags_removeTags | null;
}

export interface RemoveTagsVariables {
  id: string;
  tags?: (string | null)[] | null;
}
