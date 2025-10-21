/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: clientplanfeatue
// ====================================================

export interface clientplanfeatue_clientPlanFeatures_clientFeatures_feature {
  __typename: "Feature";
  name: string | null;
}

export interface clientplanfeatue_clientPlanFeatures_clientFeatures {
  __typename: "ClientFeatureType";
  feature: clientplanfeatue_clientPlanFeatures_clientFeatures_feature;
}

export interface clientplanfeatue_clientPlanFeatures {
  __typename: "ClientPlanFeatureType";
  /**
   * client feature fields
   */
  clientFeatures: (clientplanfeatue_clientPlanFeatures_clientFeatures | null)[] | null;
  /**
   * plan name which inside all feature came
   */
  plan: string | null;
  /**
   * plan exipry date
   */
  validity: string | null;
}

export interface clientplanfeatue {
  clientPlanFeatures: clientplanfeatue_clientPlanFeatures | null;
}

export interface clientplanfeatueVariables {
  id: string;
  ClientID: string;
}
