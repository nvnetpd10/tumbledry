import makeQuery from "@saleor/hooks/makeQuery";
import gql from "graphql-tag";

import { pageInfoFragment } from "@saleor/fragments/pageInfo";
import {
  GarmentCategoryList_garmentCategories,
  GarmentCategoryListVariables
} from "./types/GarmentCategoryList";
import {
  GarmentList_garments,
  GarmentListVariables
} from "./types/GarmentList";
import {
  ServiceList_serviceUnits,
  ServiceListVariables
} from "./types/ServiceList";

const GarmentList = gql`
  query GarmentList(
    $first: Int
    $after: String
    $before: String
    $filter: GarmentFilterInput
    $sortBy: GarmentOrder
  ) {
    garments(
      first: $first
      after: $after
      before: $before
      filter: $filter
      sortBy: $sortBy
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
          services(first: 20) {
            edges {
              node {
                id
                name
              }
            }
          }
          id
          name
          garmentType
          category {
            name
            id
          }
          shortCode
          leftArticle
          rightArticle
          leftArticlePrice
          rightArticlePrice
          measurementUnit
          packagingType
          referenceGarment {
            name
            id
          }
          price
          icon {
            alt
            url
          }
          multiplier
        }
        cursor
      }
    }
  }
`;

export const useGarmentList = makeQuery<
  GarmentList_garments,
  GarmentListVariables
>(GarmentList);

const ServiceList = gql`
  query ServiceList(
    $first: Int!
    $after: String
    $filter: ServiceUnitsFilterInput
  ) {
    serviceUnits(first: $first, after: $after, filter: $filter) {
      pageInfo {
        endCursor
        hasNextPage
        startCursor
        hasPreviousPage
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

export const useServiceList = makeQuery<
  ServiceList_serviceUnits,
  ServiceListVariables
>(ServiceList);

const GarmentCategoryList = gql`
  query GarmentCategoryList($first: Int!, $after: String) {
    garmentCategories(first: $first, after: $after) {
      pageInfo {
        endCursor
        hasNextPage
        hasPreviousPage
        startCursor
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

export const useGarmentCategoryList = makeQuery<
  GarmentCategoryList_garmentCategories,
  GarmentCategoryListVariables
>(GarmentCategoryList);

const BaseGarmentList = gql`
  query GarmentList($first: Int, $filter: GarmentFilterInput, $after: String) {
    garments(first: $first, filter: $filter, after: $after) {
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
          name
        }
        cursor
      }
    }
  }
`;

export const useBaseGarmentList = makeQuery<
  GarmentList_garments,
  GarmentListVariables
>(BaseGarmentList);

export const serviceUnits = gql`
  ${pageInfoFragment}
  query SERVICEUNITS($first: Int, $filter: ServiceUnitsFilterInput) {
    serviceUnits(first: $first, filter: $filter) {
      pageInfo {
        ...PageInfoFragment
      }
      edges {
        node {
          id
          name
          serviceCode
          subServices(first: 20) {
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
`;

export const availableForFragment = gql`
  ${pageInfoFragment}
  fragment AvailableForFragment on ClientCountableConnection {
    pageInfo {
      ...PageInfoFragment
    }
    edges {
      node {
        id
        clientCode
        clientName
      }
      cursor
    }
    totalCount
  }
`;

export const validServices = gql`
  ${pageInfoFragment}
  fragment validServices on ClientCountableConnection {
    pageInfo {
      ...PageInfoFragment
    }
    edges {
      node {
        id
        clientCode
        clientName
      }
      cursor
    }
    totalCount
  }
`;




const StoreList = gql`
  query Clients($first: Int, $filter: ClientFilterInput, $after: String) {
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
          storeAddress {
            id
            streetAddress1
          }
        }
      }
    }
  }
`;

const allServices = gql`
  query orderServices(
    $first: Int
    $clients: [ID]
    $serviceType: [ServiceTypeFilterEnum]
    $sortBy: ServiceOrder
  ) {
    serviceUnits(
      first: $first
      filter: { clients: $clients, serviceType: $serviceType }
      sortBy: $sortBy
    ) {
      edges {
        node {
          id
          name
          unit {
            name
            id
          }
          children(first: 10, filter: { clients: $clients }) {
            edges {
              node {
                id
                name
                unit {
                  name
                }
                category {
                  id
                  name
                  slug
                  products(first: 1) {
                    edges {
                      node {
                        id
                        name
                        slug
                        variants {
                          id
                          name
                          sku
                        }
                      }
                    }
                  }
                }
              }
            }
          }
          category {
            id
            name
            slug
            products(first: 1) {
              edges {
                node {
                  id
                  name
                  slug
                  variants {
                    id
                    name
                    sku
                  }
                }
              }
            }
          }
        }
      }
    }
  }
`;


export const useServiceUnits = makeQuery<any, any>(serviceUnits);


const storeListQuery = gql`
  query storeList($first: Int, $filter: ClientFilterInput) {
    clients(first: $first, filter: $filter) {
      edges {
        node {
          id
          clientCode
          clientName
          storeAddress {
            city
            postalCode
            countryArea
          }
        }
      }
    }
  }
`;

export const useStoreListQuery = makeQuery<any, any>(storeListQuery, false);

export const useStores = makeQuery<any, any>(StoreList);
export const useAllServices = makeQuery<any, any>(allServices);
