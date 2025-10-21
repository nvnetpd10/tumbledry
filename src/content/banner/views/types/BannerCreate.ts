/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { BannerInput } from "./../../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: BannerCreate
// ====================================================

export interface BannerCreate_bannerCreate_banner {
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

export interface BannerCreate_bannerCreate_bannerErrors {
  __typename: "BannerError";
  /**
   * The error message.
   */
  message: string | null;
}

export interface BannerCreate_bannerCreate {
  __typename: "CreateBanner";
  /**
   * A banner instance.
   */
  banner: BannerCreate_bannerCreate_banner | null;
  bannerErrors: BannerCreate_bannerCreate_bannerErrors[];
}

export interface BannerCreate {
  /**
   * Create a new banner
   */
  bannerCreate: BannerCreate_bannerCreate | null;
}

export interface BannerCreateVariables {
  input: BannerInput;
}
