/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL fragment: FeedDetailsFragment
// ====================================================

export interface FeedDetailsFragment_user {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

export interface FeedDetailsFragment {
  __typename: "FeedType";
  /**
   * The ID of the object.
   */
  id: string;
  status: boolean;
  name: string;
  /**
   * The URL of field to download.
   */
  url: string | null;
  createdAt: any | null;
  updatedAt: any;
  user: FeedDetailsFragment_user | null;
  additionalField: any;
}
