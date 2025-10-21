/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { UpdateCollectionBannerErrorCode } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: UpdateCollectionBanner
// ====================================================

export interface UpdateCollectionBanner_updateCollectionBanner_updateCollectionBannerError {
  __typename: "UpdateCollectionBannerError";
  /**
   * Name of a field that caused the error. A value of `null` indicates that the
   * error isn't associated with a particular field.
   */
  field: string | null;
  /**
   * The error message.
   */
  message: string | null;
  /**
   * The error code..
   */
  code: UpdateCollectionBannerErrorCode;
}

export interface UpdateCollectionBanner_updateCollectionBanner {
  __typename: "UpdateCollectionBanner";
  /**
   * Success message
   */
  message: string | null;
  updateCollectionBannerError: UpdateCollectionBanner_updateCollectionBanner_updateCollectionBannerError[];
}

export interface UpdateCollectionBanner {
  /**
   * Update Collection Banner.
   */
  updateCollectionBanner: UpdateCollectionBanner_updateCollectionBanner | null;
}

export interface UpdateCollectionBannerVariables {
  csv: any;
}
