/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: MenuDetails
// ====================================================

export interface MenuDetails_menuV2_items_category {
  __typename: "Category";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface MenuDetails_menuV2_items_collection {
  __typename: "Collection";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface MenuDetails_menuV2_items_page {
  __typename: "Page";
  /**
   * The ID of the object.
   */
  id: string;
  title: string;
}

export interface MenuDetails_menuV2_items_children_category {
  __typename: "Category";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface MenuDetails_menuV2_items_children_collection {
  __typename: "Collection";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface MenuDetails_menuV2_items_children_page {
  __typename: "Page";
  /**
   * The ID of the object.
   */
  id: string;
  title: string;
}

export interface MenuDetails_menuV2_items_children_children_category {
  __typename: "Category";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface MenuDetails_menuV2_items_children_children_collection {
  __typename: "Collection";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface MenuDetails_menuV2_items_children_children_page {
  __typename: "Page";
  /**
   * The ID of the object.
   */
  id: string;
  title: string;
}

export interface MenuDetails_menuV2_items_children_children_children_category {
  __typename: "Category";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface MenuDetails_menuV2_items_children_children_children_collection {
  __typename: "Collection";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface MenuDetails_menuV2_items_children_children_children_page {
  __typename: "Page";
  /**
   * The ID of the object.
   */
  id: string;
  title: string;
}

export interface MenuDetails_menuV2_items_children_children_children_children_category {
  __typename: "Category";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface MenuDetails_menuV2_items_children_children_children_children_collection {
  __typename: "Collection";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface MenuDetails_menuV2_items_children_children_children_children_page {
  __typename: "Page";
  /**
   * The ID of the object.
   */
  id: string;
  title: string;
}

export interface MenuDetails_menuV2_items_children_children_children_children_children_category {
  __typename: "Category";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface MenuDetails_menuV2_items_children_children_children_children_children_collection {
  __typename: "Collection";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface MenuDetails_menuV2_items_children_children_children_children_children_page {
  __typename: "Page";
  /**
   * The ID of the object.
   */
  id: string;
  title: string;
}

export interface MenuDetails_menuV2_items_children_children_children_children_children_children_category {
  __typename: "Category";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface MenuDetails_menuV2_items_children_children_children_children_children_children_collection {
  __typename: "Collection";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface MenuDetails_menuV2_items_children_children_children_children_children_children_page {
  __typename: "Page";
  /**
   * The ID of the object.
   */
  id: string;
  title: string;
}

export interface MenuDetails_menuV2_items_children_children_children_children_children_children {
  __typename: "MenuItemV2";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  level: number;
  category: MenuDetails_menuV2_items_children_children_children_children_children_children_category | null;
  collection: MenuDetails_menuV2_items_children_children_children_children_children_children_collection | null;
  page: MenuDetails_menuV2_items_children_children_children_children_children_children_page | null;
  /**
   * URL to the menu item.
   */
  url: string | null;
}

export interface MenuDetails_menuV2_items_children_children_children_children_children {
  __typename: "MenuItemV2";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  level: number;
  category: MenuDetails_menuV2_items_children_children_children_children_children_category | null;
  collection: MenuDetails_menuV2_items_children_children_children_children_children_collection | null;
  page: MenuDetails_menuV2_items_children_children_children_children_children_page | null;
  /**
   * URL to the menu item.
   */
  url: string | null;
  children: (MenuDetails_menuV2_items_children_children_children_children_children_children | null)[] | null;
}

export interface MenuDetails_menuV2_items_children_children_children_children {
  __typename: "MenuItemV2";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  level: number;
  category: MenuDetails_menuV2_items_children_children_children_children_category | null;
  collection: MenuDetails_menuV2_items_children_children_children_children_collection | null;
  page: MenuDetails_menuV2_items_children_children_children_children_page | null;
  /**
   * URL to the menu item.
   */
  url: string | null;
  children: (MenuDetails_menuV2_items_children_children_children_children_children | null)[] | null;
}

export interface MenuDetails_menuV2_items_children_children_children {
  __typename: "MenuItemV2";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  level: number;
  category: MenuDetails_menuV2_items_children_children_children_category | null;
  collection: MenuDetails_menuV2_items_children_children_children_collection | null;
  page: MenuDetails_menuV2_items_children_children_children_page | null;
  /**
   * URL to the menu item.
   */
  url: string | null;
  children: (MenuDetails_menuV2_items_children_children_children_children | null)[] | null;
}

export interface MenuDetails_menuV2_items_children_children {
  __typename: "MenuItemV2";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  level: number;
  category: MenuDetails_menuV2_items_children_children_category | null;
  collection: MenuDetails_menuV2_items_children_children_collection | null;
  page: MenuDetails_menuV2_items_children_children_page | null;
  /**
   * URL to the menu item.
   */
  url: string | null;
  children: (MenuDetails_menuV2_items_children_children_children | null)[] | null;
}

export interface MenuDetails_menuV2_items_children {
  __typename: "MenuItemV2";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  level: number;
  category: MenuDetails_menuV2_items_children_category | null;
  collection: MenuDetails_menuV2_items_children_collection | null;
  page: MenuDetails_menuV2_items_children_page | null;
  /**
   * URL to the menu item.
   */
  url: string | null;
  children: (MenuDetails_menuV2_items_children_children | null)[] | null;
}

export interface MenuDetails_menuV2_items {
  __typename: "MenuItemV2";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  level: number;
  category: MenuDetails_menuV2_items_category | null;
  collection: MenuDetails_menuV2_items_collection | null;
  page: MenuDetails_menuV2_items_page | null;
  /**
   * URL to the menu item.
   */
  url: string | null;
  children: (MenuDetails_menuV2_items_children | null)[] | null;
}

export interface MenuDetails_menuV2 {
  __typename: "MenuV2";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  items: (MenuDetails_menuV2_items | null)[] | null;
}

export interface MenuDetails {
  /**
   * Look up a navigation menuV2 by ID or name.
   */
  menuV2: MenuDetails_menuV2 | null;
}

export interface MenuDetailsVariables {
  id?: string | null;
}
