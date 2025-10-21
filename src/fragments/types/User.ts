/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { UserStaffType, PermissionEnum } from "./../../types/globalTypes";

// ====================================================
// GraphQL fragment: User
// ====================================================

export interface User_userPermissions {
  __typename: "UserPermission";
  /**
   * Internal code for permission.
   */
  code: PermissionEnum;
  /**
   * Describe action(s) allowed to do by permission.
   */
  name: string;
}

export interface User_permissionGroups {
  __typename: "Group";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface User_client {
  __typename: "Client";
  /**
   * The ID of the object.
   */
  id: string;
  clientCode: string | null;
  clientName: string | null;
}

export interface User_avatar {
  __typename: "Image";
  /**
   * The URL of the image.
   */
  url: string;
}

export interface User {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  staffType: UserStaffType | null;
  isStaff: boolean;
  /**
   * List of user's permissions.
   */
  userPermissions: (User_userPermissions | null)[] | null;
  /**
   * List of user's permission groups.
   */
  permissionGroups: (User_permissionGroups | null)[] | null;
  client: User_client | null;
  avatar: User_avatar | null;
}
