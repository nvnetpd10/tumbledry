/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { HostingInput } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: CreateFileHostingMutation
// ====================================================

export interface CreateFileHostingMutation_createHostingFile_hosting {
  __typename: "HostingType";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  image: string | null;
  /**
   * The URL of the image
   */
  imageUrl: string | null;
}

export interface CreateFileHostingMutation_createHostingFile {
  __typename: "CreateHostingFile";
  /**
   * A hosting File instance.
   */
  hosting: CreateFileHostingMutation_createHostingFile_hosting | null;
}

export interface CreateFileHostingMutation {
  /**
   * Create a new File that is going to be hosted.
   */
  createHostingFile: CreateFileHostingMutation_createHostingFile | null;
}

export interface CreateFileHostingMutationVariables {
  input: HostingInput;
}
