/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { TagErrorCode } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: AddTags
// ====================================================

export interface AddTags_addTags_tagErrors {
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

export interface AddTags_addTags {
  __typename: "AddTags";
  /**
   * Success Message
   */
  message: string | null;
  tagErrors: AddTags_addTags_tagErrors[];
}

export interface AddTags {
  /**
   * Updates tags of the object.
   */
  addTags: AddTags_addTags | null;
}

export interface AddTagsVariables {
  id: string;
  tags?: (string | null)[] | null;
}
