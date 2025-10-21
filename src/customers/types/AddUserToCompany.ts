/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: AddUserToCompany
// ====================================================

export interface AddUserToCompany_addMemberCompany_company {
  __typename: "CompanyType";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface AddUserToCompany_addMemberCompany {
  __typename: "AddMember";
  /**
   * add new users to the company team
   */
  company: AddUserToCompany_addMemberCompany_company | null;
}

export interface AddUserToCompany {
  /**
   * adds members to the company
   */
  addMemberCompany: AddUserToCompany_addMemberCompany | null;
}

export interface AddUserToCompanyVariables {
  adminId: string;
  companyId: string;
  userId: (string | null)[];
}
