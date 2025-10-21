/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { BannerType } from "./../../types/globalTypes";

// ====================================================
// GraphQL query operation: Banners
// ====================================================

export interface Banners_banners_edges_node {
  __typename: "CustomBannerType";
  /**
   * The ID of the object.
   */
  id: string;
  text: string;
  /**
   * The URL of the image.
   */
  imageUrl: string | null;
  /**
   * The URL of the image for mobile screens.
   */
  imageMobileUrl: string | null;
  position: number;
  name: string;
  slug: string;
  link: string;
  type: BannerType;
  isEnabled: boolean;
}

export interface Banners_banners_edges {
  __typename: "CustomBannerTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: Banners_banners_edges_node | null;
}

export interface Banners_banners {
  __typename: "CustomBannerTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (Banners_banners_edges | null)[];
}

export interface Banners {
  /**
   * List of all banners
   */
  banners: Banners_banners | null;
}

export interface BannersVariables {
  first?: number | null;
  id?: string | null;
}
