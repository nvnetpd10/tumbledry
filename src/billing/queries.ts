import gql from "graphql-tag";

export const clientPlan = gql`
  query clientplanfeatue($id: ID!, $ClientID: String!) {
    clientPlanFeatures(id: $id) {
      clientFeatures {
        feature {
          name
        }
      }
      plan(clientId: $id)
      validity(clientId: $ClientID)
    }
  }
`;
