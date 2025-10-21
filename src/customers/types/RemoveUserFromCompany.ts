/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: RemoveUserFromCompany
// ====================================================

export interface RemoveUserFromCompany_removeMemberCompany_company {
  __typename: "CompanyType";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface RemoveUserFromCompany_removeMemberCompany {
  __typename: "RemoveMember";
  /**
   * remove existing users from the company team
   */
  company: RemoveUserFromCompany_removeMemberCompany_company | null;
}

export interface RemoveUserFromCompany {
  /**
   * removes members from the company
   */
  removeMemberCompany: RemoveUserFromCompany_removeMemberCompany | null;
}

export interface RemoveUserFromCompanyVariables {
  adminId: string;
  companyId: string;
  userId: (string | null)[];
}
