import makeQuery from "@saleor/hooks/makeQuery";
import gql from "graphql-tag";

import {
  AllServices,
  AllServicesVariables
} from "../StoreInformation/types/AllServices";

const StoreList = gql`
  query Clients(
    $first: Int
    $filter: ClientFilterInput
    $after: String
    $serviceId: ID
  ) {
    clients(first: $first, filter: $filter, after: $after) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      edges {
        node {
          id
          clientCode
          clientName
          clientSettings {
            services(id: $serviceId) {
              edges {
                node {
                  id
                  name
                }
              }
            }
          }
        }
      }
    }
  }
`;

export const useStoreList = makeQuery(StoreList);

const UnitIds = gql`
  query MeasurementUnits($first: Int) {
    supportedUnits(first: $first) {
      edges {
        node {
          id
          name
        }
      }
    }
  }
`;

export const useUnitIds = makeQuery(UnitIds);

export const ServiceList = gql`
  query AllServices(
    $first: Int!
    $filter: ServiceUnitsFilterInput
    $storeFirst: Int
  ) {
    serviceUnits(first: $first, filter: $filter) {
      edges {
        node {
          id
          name
          thumbnail {
            alt
            url
          }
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
          serviceUnitsClient(first: $storeFirst) {
            edges {
              node {
                store {
                  id
                  clientCode
                  clientName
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

export const useServiceList = makeQuery<AllServices, AllServicesVariables>(
  ServiceList
);

export const ServiceListDropdown = gql`
  query AllServices(
    $first: Int!
    $filter: ServiceUnitsFilterInput
    $after: String
  ) {
    serviceUnits(first: $first, filter: $filter, after: $after) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      edges {
        node {
          id
          name
        }
      }
    }
  }
`;
export const useServiceListDropdown = makeQuery<
  AllServices,
  AllServicesVariables
>(ServiceListDropdown);
