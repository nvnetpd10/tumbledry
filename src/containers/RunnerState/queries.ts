import makeQuery from "@saleor/hooks/makeQuery";
import gql from "graphql-tag";
import { runners, runnersVariables } from "./types/runners";

export const runnerList = gql`
  query runners($storeId: ID!) {
    runners(storeId: $storeId) {
      errors
      userId
      runnerId
      fullName
      phone
      email
      address {
        streetAddress1
        cityArea
        postalCode
      }
      joinedAt
    }
  }
`;
export const useRunnerList = makeQuery<runners, runnersVariables>(runnerList);
