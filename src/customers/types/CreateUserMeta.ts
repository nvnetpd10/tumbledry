/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { UserMetaInput } from "../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: CreateUserMeta
// ====================================================

export interface CreateUserMeta_createUserMeta_userMeta {
  __typename: "UserMetaType";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface CreateUserMeta_createUserMeta {
  __typename: "CreateUserMeta";
  /**
   * create user_meta
   */
  userMeta: CreateUserMeta_createUserMeta_userMeta | null;
}

export interface CreateUserMeta {
  /**
   * creates a new user_meta
   */
  createUserMeta: CreateUserMeta_createUserMeta | null;
}

export interface CreateUserMetaVariables {
  userId: string;
  input?: UserMetaInput | null;
}
