/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: bannerdelete
// ====================================================

export interface bannerdelete_bannerDelete {
  __typename: "DeleteBanner";
  ok: boolean | null;
}

export interface bannerdelete {
  /**
   * Delete a banner
   */
  bannerDelete: bannerdelete_bannerDelete | null;
}

export interface bannerdeleteVariables {
  id: string;
}
