/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { UserExtraDataInput, UserExtraDataCodes } from "./../../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: userExtradataUpdate
// ====================================================

export interface userExtradataUpdate_userExtraDataUpdate_userExtraData_client {
  __typename: "Client";
  clientName: string | null;
  /**
   * The ID of the object.
   */
  id: string;
}

export interface userExtradataUpdate_userExtraDataUpdate_userExtraData {
  __typename: "UserExtraData";
  /**
   * The ID of the object.
   */
  id: string;
  key: string;
  client: userExtradataUpdate_userExtraDataUpdate_userExtraData_client | null;
  value: string;
}

export interface userExtradataUpdate_userExtraDataUpdate_UserExtraDataErrors {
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

export interface userExtradataUpdate_userExtraDataUpdate {
  __typename: "UserExtraDataUpdate";
  /**
   * A UserExtraData instance.
   */
  userExtraData: userExtradataUpdate_userExtraDataUpdate_userExtraData | null;
  UserExtraDataErrors: userExtradataUpdate_userExtraDataUpdate_UserExtraDataErrors[];
}

export interface userExtradataUpdate {
  /**
   * Update into existing UserExtraData
   */
  userExtraDataUpdate: userExtradataUpdate_userExtraDataUpdate | null;
}

export interface userExtradataUpdateVariables {
  input: UserExtraDataInput;
  id: string;
}
