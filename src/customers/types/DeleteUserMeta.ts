/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: DeleteUserMeta
// ====================================================

export interface DeleteUserMeta_deleteUserMeta_userMeta {
  __typename: "UserMetaType";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface DeleteUserMeta_deleteUserMeta {
  __typename: "DeleteUserMeta";
  /**
   * deleting user_meta instance
   */
  userMeta: DeleteUserMeta_deleteUserMeta_userMeta | null;
}

export interface DeleteUserMeta {
  /**
   * deletes user_meta
   */
  deleteUserMeta: DeleteUserMeta_deleteUserMeta | null;
}

export interface DeleteUserMetaVariables {
  id: string;
}
