/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { BannerInput } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: BannerUpdate
// ====================================================

export interface BannerUpdate_bannerUpdate_banner {
  __typename: "CustomBannerType";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  text: string;
  link: string;
  /**
   * The URL of the image.
   */
  imageUrl: string | null;
  /**
   * The URL of the image for mobile screens.
   */
  imageMobileUrl: string | null;
}

export interface BannerUpdate_bannerUpdate_bannerErrors {
  __typename: "BannerError";
  /**
   * The error message.
   */
  message: string | null;
}

export interface BannerUpdate_bannerUpdate {
  __typename: "UpdateBanner";
  /**
   * A banner instance.
   */
  banner: BannerUpdate_bannerUpdate_banner | null;
  bannerErrors: BannerUpdate_bannerUpdate_bannerErrors[];
}

export interface BannerUpdate {
  /**
   * Update a banner
   */
  bannerUpdate: BannerUpdate_bannerUpdate | null;
}

export interface BannerUpdateVariables {
  id: string;
  input: BannerInput;
}
