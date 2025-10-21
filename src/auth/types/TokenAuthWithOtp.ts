/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { UserStaffType, PermissionEnum } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: TokenAuthWithOtp
// ====================================================

export interface TokenAuthWithOtp_createTokenOtpClient_user_userPermissions {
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

export interface TokenAuthWithOtp_createTokenOtpClient_user_permissionGroups {
  __typename: "Group";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface TokenAuthWithOtp_createTokenOtpClient_user_client {
  __typename: "Client";
  /**
   * The ID of the object.
   */
  id: string;
  clientCode: string | null;
  clientName: string | null;
}

export interface TokenAuthWithOtp_createTokenOtpClient_user_avatar {
  __typename: "Image";
  /**
   * The URL of the image.
   */
  url: string;
}

export interface TokenAuthWithOtp_createTokenOtpClient_user {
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
  userPermissions: (TokenAuthWithOtp_createTokenOtpClient_user_userPermissions | null)[] | null;
  /**
   * List of user's permission groups.
   */
  permissionGroups: (TokenAuthWithOtp_createTokenOtpClient_user_permissionGroups | null)[] | null;
  client: TokenAuthWithOtp_createTokenOtpClient_user_client | null;
  avatar: TokenAuthWithOtp_createTokenOtpClient_user_avatar | null;
}

export interface TokenAuthWithOtp_createTokenOtpClient_errors {
  __typename: "AccountError";
  /**
   * Name of a field that caused the error. A value of `null` indicates that the
   * error isn't associated with a particular field.
   */
  field: string | null;
  /**
   * The error message.
   */
  message: string | null;
}

export interface TokenAuthWithOtp_createTokenOtpClient {
  __typename: "CreateTokenOTPClient";
  /**
   * JWT token, required to authenticate.
   */
  token: string | null;
  /**
   * JWT refresh token, required to re-generate access token.
   */
  refreshToken: string | null;
  /**
   * CSRF token required to re-generate access token.
   */
  csrfToken: string | null;
  /**
   * A user instance.
   */
  user: TokenAuthWithOtp_createTokenOtpClient_user | null;
  errors: TokenAuthWithOtp_createTokenOtpClient_errors[];
}

export interface TokenAuthWithOtp {
  /**
   * Create JWT token.
   */
  createTokenOtpClient: TokenAuthWithOtp_createTokenOtpClient | null;
}

export interface TokenAuthWithOtpVariables {
  email: string;
  otp: string;
}
