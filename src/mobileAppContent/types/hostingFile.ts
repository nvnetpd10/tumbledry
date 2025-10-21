/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: hostingFile
// ====================================================

export interface hostingFile_createHostingFile_errors {
  __typename: "Error";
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

export interface hostingFile_createHostingFile_hosting {
  __typename: "HostingType";
  /**
   * The ID of the object.
   */
  id: string;
  created: any | null;
  name: string;
  image: string | null;
  /**
   * The URL of the image
   */
  imageUrl: string | null;
  /**
   * The URL of the file
   */
  fileUrl: string | null;
}

export interface hostingFile_createHostingFile {
  __typename: "CreateHostingFile";
  /**
   * List of errors that occurred executing the mutation.
   */
  errors: hostingFile_createHostingFile_errors[];
  /**
   * A hosting File instance.
   */
  hosting: hostingFile_createHostingFile_hosting | null;
}

export interface hostingFile {
  /**
   * Create a new File that is going to be hosted.
   */
  createHostingFile: hostingFile_createHostingFile | null;
}

export interface hostingFileVariables {
  image?: any | null;
}
