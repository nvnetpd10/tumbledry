/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { UserMetaInput } from "../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: UpdateUserMeta
// ====================================================

export interface UpdateUserMeta_updateUserMeta_userMeta {
  __typename: "UserMetaType";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface UpdateUserMeta_updateUserMeta {
  __typename: "UpdateUserMeta";
  /**
   * updating user_meta instance
   */
  userMeta: UpdateUserMeta_updateUserMeta_userMeta | null;
}

export interface UpdateUserMeta {
  /**
   * Updates user_meta
   */
  updateUserMeta: UpdateUserMeta_updateUserMeta | null;
}

export interface UpdateUserMetaVariables {
  userId: string;
  input?: UserMetaInput | null;
}
