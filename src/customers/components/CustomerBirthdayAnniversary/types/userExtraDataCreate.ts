/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { UserExtraDataInput, UserExtraDataCodes } from "./../../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: userExtraDataCreate
// ====================================================

export interface userExtraDataCreate_userExtraDataCreate_userExtraData {
  __typename: "UserExtraData";
  /**
   * The ID of the object.
   */
  id: string;
  key: string;
  value: string;
}

export interface userExtraDataCreate_userExtraDataCreate_UserExtraDataErrors {
  __typename: "UserExtraDataError";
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
  code: UserExtraDataCodes;
}

export interface userExtraDataCreate_userExtraDataCreate {
  __typename: "UserExtraDataCreate";
  /**
   * UserExtraData instance.
   */
  userExtraData: userExtraDataCreate_userExtraDataCreate_userExtraData | null;
  UserExtraDataErrors: userExtraDataCreate_userExtraDataCreate_UserExtraDataErrors[];
}

export interface userExtraDataCreate {
  /**
   * Create a new UserExtraData
   */
  userExtraDataCreate: userExtraDataCreate_userExtraDataCreate | null;
}

export interface userExtraDataCreateVariables {
  input: UserExtraDataInput;
}
