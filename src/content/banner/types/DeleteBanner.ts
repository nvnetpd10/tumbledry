/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { BannerErrorCodeEnum } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: DeleteBanner
// ====================================================

export interface DeleteBanner_bannerDelete_bannerErrors {
  __typename: "BannerError";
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
   * The error code.
   */
  code: BannerErrorCodeEnum | null;
}

export interface DeleteBanner_bannerDelete_errors {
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

export interface DeleteBanner_bannerDelete {
  __typename: "DeleteBanner";
  ok: boolean | null;
  bannerErrors: DeleteBanner_bannerDelete_bannerErrors[];
  /**
   * List of errors that occurred executing the mutation.
   */
  errors: DeleteBanner_bannerDelete_errors[];
}

export interface DeleteBanner {
  /**
   * Delete a banner
   */
  bannerDelete: DeleteBanner_bannerDelete | null;
}

export interface DeleteBannerVariables {
  id?: string | null;
}
