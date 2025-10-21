/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: MENUITEMACCESSIBLE
// ====================================================

export interface MENUITEMACCESSIBLE_menuItemAccessible {
  __typename: "MenuItemAccess";
  accessGranted: boolean | null;
}

export interface MENUITEMACCESSIBLE {
  /**
   * Check if menu item is accessible.
   */
  menuItemAccessible: MENUITEMACCESSIBLE_menuItemAccessible | null;
}

export interface MENUITEMACCESSIBLEVariables {
  Id: string;
}
