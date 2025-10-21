/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL fragment: CustomerFragment
// ====================================================

export interface CustomerFragment_metadata {
  __typename: "MetadataItem";
  /**
   * Key of a metadata item.
   */
  key: string;
  /**
   * Value of a metadata item.
   */
  value: string;
}

export interface CustomerFragment {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  /**
   * The phone number of the user.
   */
  phone: string | null;
  /**
   * List of public metadata items. Can be accessed without permissions.
   */
  metadata: (CustomerFragment_metadata | null)[];
}
