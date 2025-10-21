/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: AdminLogDetails
// ====================================================

export interface AdminLogDetails_apiCall_user {
  __typename: "User";
  firstName: string;
  lastName: string;
}

export interface AdminLogDetails_apiCall {
  __typename: "ApiCallsType";
  created: any;
  userEmail: string;
  user: AdminLogDetails_apiCall_user | null;
  apiName: string;
  actionPerformed: string;
  description: string | null;
  /**
   * The ID of the object.
   */
  id: string;
}

export interface AdminLogDetails {
  /**
   * Look up a API call with id.
   */
  apiCall: AdminLogDetails_apiCall | null;
}

export interface AdminLogDetailsVariables {
  id: string;
}
