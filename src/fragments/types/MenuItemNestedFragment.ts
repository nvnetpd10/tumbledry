/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL fragment: MenuItemNestedFragment
// ====================================================

export interface MenuItemNestedFragment_category {
  __typename: "Category";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface MenuItemNestedFragment_collection {
  __typename: "Collection";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface MenuItemNestedFragment_page {
  __typename: "Page";
  /**
   * The ID of the object.
   */
  id: string;
  title: string;
}

export interface MenuItemNestedFragment_children_category {
  __typename: "Category";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface MenuItemNestedFragment_children_collection {
  __typename: "Collection";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface MenuItemNestedFragment_children_page {
  __typename: "Page";
  /**
   * The ID of the object.
   */
  id: string;
  title: string;
}

export interface MenuItemNestedFragment_children_children_category {
  __typename: "Category";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface MenuItemNestedFragment_children_children_collection {
  __typename: "Collection";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface MenuItemNestedFragment_children_children_page {
  __typename: "Page";
  /**
   * The ID of the object.
   */
  id: string;
  title: string;
}

export interface MenuItemNestedFragment_children_children_children_category {
  __typename: "Category";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface MenuItemNestedFragment_children_children_children_collection {
  __typename: "Collection";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface MenuItemNestedFragment_children_children_children_page {
  __typename: "Page";
  /**
   * The ID of the object.
   */
  id: string;
  title: string;
}

export interface MenuItemNestedFragment_children_children_children_children_category {
  __typename: "Category";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface MenuItemNestedFragment_children_children_children_children_collection {
  __typename: "Collection";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface MenuItemNestedFragment_children_children_children_children_page {
  __typename: "Page";
  /**
   * The ID of the object.
   */
  id: string;
  title: string;
}

export interface MenuItemNestedFragment_children_children_children_children_children_category {
  __typename: "Category";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface MenuItemNestedFragment_children_children_children_children_children_collection {
  __typename: "Collection";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface MenuItemNestedFragment_children_children_children_children_children_page {
  __typename: "Page";
  /**
   * The ID of the object.
   */
  id: string;
  title: string;
}

export interface MenuItemNestedFragment_children_children_children_children_children_children_category {
  __typename: "Category";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface MenuItemNestedFragment_children_children_children_children_children_children_collection {
  __typename: "Collection";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface MenuItemNestedFragment_children_children_children_children_children_children_page {
  __typename: "Page";
  /**
   * The ID of the object.
   */
  id: string;
  title: string;
}

export interface MenuItemNestedFragment_children_children_children_children_children_children {
  __typename: "MenuItem";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  level: number;
  category: MenuItemNestedFragment_children_children_children_children_children_children_category | null;
  collection: MenuItemNestedFragment_children_children_children_children_children_children_collection | null;
  page: MenuItemNestedFragment_children_children_children_children_children_children_page | null;
  /**
   * URL to the menu item.
   */
  url: string | null;
}

export interface MenuItemNestedFragment_children_children_children_children_children {
  __typename: "MenuItem";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  level: number;
  category: MenuItemNestedFragment_children_children_children_children_children_category | null;
  collection: MenuItemNestedFragment_children_children_children_children_children_collection | null;
  page: MenuItemNestedFragment_children_children_children_children_children_page | null;
  /**
   * URL to the menu item.
   */
  url: string | null;
  children: (MenuItemNestedFragment_children_children_children_children_children_children | null)[] | null;
}

export interface MenuItemNestedFragment_children_children_children_children {
  __typename: "MenuItem";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  level: number;
  category: MenuItemNestedFragment_children_children_children_children_category | null;
  collection: MenuItemNestedFragment_children_children_children_children_collection | null;
  page: MenuItemNestedFragment_children_children_children_children_page | null;
  /**
   * URL to the menu item.
   */
  url: string | null;
  children: (MenuItemNestedFragment_children_children_children_children_children | null)[] | null;
}

export interface MenuItemNestedFragment_children_children_children {
  __typename: "MenuItem";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  level: number;
  category: MenuItemNestedFragment_children_children_children_category | null;
  collection: MenuItemNestedFragment_children_children_children_collection | null;
  page: MenuItemNestedFragment_children_children_children_page | null;
  /**
   * URL to the menu item.
   */
  url: string | null;
  children: (MenuItemNestedFragment_children_children_children_children | null)[] | null;
}

export interface MenuItemNestedFragment_children_children {
  __typename: "MenuItem";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  level: number;
  category: MenuItemNestedFragment_children_children_category | null;
  collection: MenuItemNestedFragment_children_children_collection | null;
  page: MenuItemNestedFragment_children_children_page | null;
  /**
   * URL to the menu item.
   */
  url: string | null;
  children: (MenuItemNestedFragment_children_children_children | null)[] | null;
}

export interface MenuItemNestedFragment_children {
  __typename: "MenuItem";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  level: number;
  category: MenuItemNestedFragment_children_category | null;
  collection: MenuItemNestedFragment_children_collection | null;
  page: MenuItemNestedFragment_children_page | null;
  /**
   * URL to the menu item.
   */
  url: string | null;
  children: (MenuItemNestedFragment_children_children | null)[] | null;
}

export interface MenuItemNestedFragment {
  __typename: "MenuItem";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  level: number;
  category: MenuItemNestedFragment_category | null;
  collection: MenuItemNestedFragment_collection | null;
  page: MenuItemNestedFragment_page | null;
  /**
   * URL to the menu item.
   */
  url: string | null;
  children: (MenuItemNestedFragment_children | null)[] | null;
}
