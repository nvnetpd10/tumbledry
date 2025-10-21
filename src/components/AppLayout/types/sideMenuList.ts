/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: sideMenuList
// ====================================================

export interface sideMenuList_menuV2_items_image {
  __typename: "Image";
  /**
   * The URL of the image.
   */
  url: string;
}

export interface sideMenuList_menuV2_items_children_image {
  __typename: "Image";
  /**
   * The URL of the image.
   */
  url: string;
}

export interface sideMenuList_menuV2_items_children {
  __typename: "MenuItemV2";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  /**
   * URL to the menu item.
   */
  url: string | null;
  image: sideMenuList_menuV2_items_children_image | null;
}

export interface sideMenuList_menuV2_items {
  __typename: "MenuItemV2";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  /**
   * URL to the menu item.
   */
  url: string | null;
  image: sideMenuList_menuV2_items_image | null;
  children: (sideMenuList_menuV2_items_children | null)[] | null;
}

export interface sideMenuList_menuV2 {
  __typename: "MenuV2";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  slug: string;
  items: (sideMenuList_menuV2_items | null)[] | null;
}

export interface sideMenuList {
  /**
   * Look up a navigation menuV2 by ID or name.
   */
  menuV2: sideMenuList_menuV2 | null;
}
