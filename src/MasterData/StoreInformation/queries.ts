import gql from "graphql-tag";
import makeQuery from "@saleor/hooks/makeQuery";
import { AllServices, AllServicesVariables } from "./types/AllServices";

export const ServiceList = gql`
  query AllServices(
    $first: Int!
    $filter: ServiceUnitsFilterInput
    $after: String
    $before: String
  ) {
    serviceUnits(
      first: $first
      filter: $filter
      after: $after
      before: $before
    ) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      totalCount
      edges {
        node {
          id
          thumbnail {
            alt
            url
          }
          name
          serviceCode
          serviceType
          tat
          tatExpress
          unit {
            id
            name
          }
          serviceCharge
          serviceChargeType
          subServices(first: 100) {
            edges {
              node {
                id
                name
                serviceCode
              }
            }
          }
          serviceUnitsClient(first: $first) {
            edges {
              node {
                store {
                  id
                }
              }
            }
          }
          parentService {
            id
          }
          parentServices {
            id
          }
        }
      }
    }
  }
`;

export const topupList = gql`
  query TOPUPLIST {
    serviceUnits(first: 100, filter: { serviceType: TOPUP }) {
      totalCount
      edges {
        node {
          id
          name
        }
      }
    }
  }
`;

export const useServiceList = makeQuery<AllServices, AllServicesVariables>(
  ServiceList
);

export const useTopupList = makeQuery<any, any>(topupList);
