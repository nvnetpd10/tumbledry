import makeQuery from "@saleor/hooks/makeQuery";
import gql from "graphql-tag";

export const territoryList = gql`
  query TerritoryList(
    $first: Int
    $after: String
    $filter: TerritoryFilterInput
  ) {
    territories(first: $first, after: $after, filter: $filter) {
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
          approvalStatus
          actions
          store {
            id
            clientCode
            clientName
            territoryId
            storeEmail
            storePhone
            storeAddress {
              id
              streetAddress1
              streetAddress2
              city
              cityArea
              postalCode
              countryArea
              companyName
            }
          }
          name
          status
          polygons(first: 100) {
            edges {
              node {
                id
                name
                store {
                  id
                  clientCode
                  clientName
                  territoryId
                  storeAddress {
                    id
                    streetAddress1
                    streetAddress2
                    city
                    cityArea
                    postalCode
                    countryArea
                    companyName
                  }
                }
                description
                territory {
                  id
                }
                coordinates {
                  lat
                  lng
                }
                customers {
                  id
                  email
                  firstName
                  coordinates {
                    lat
                    lng
                  }
                  lastName
                  phone
                  addresses {
                    streetAddress1
                    city
                    postalCode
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

export const storeList = gql`
  query STORELIST($filter: ClientFilterInput, $first: Int, $after: String) {
    clients(filter: $filter, first: $first, after: $after) {
      pageInfo {
        endCursor
        startCursor
        hasNextPage
        hasPreviousPage
      }
      edges {
        node {
          id
          clientName
          clientCode
          territoryId
          storeAddress {
            id
            streetAddress1
            streetAddress2
            city
            cityArea
            postalCode
            countryArea
            companyName
          }
        }
      }
    }
  }
`;

const territory = gql`
  query TERRITORY($id: ID, $eventAfter: String, $eventFirst: Int) {
    territory(id: $id) {
      id
      status
      name
      store {
        id
        clientCode
        clientName
        storeAddress {
          id
          streetAddress1
          streetAddress2
          city
          cityArea
          postalCode
          countryArea
          companyName
        }
      }
      events(first: $eventFirst, after: $eventAfter) {
        edges {
          node {
            id
            type
            date
          }
        }
        pageInfo {
          hasNextPage
          hasPreviousPage
          startCursor
          endCursor
        }
        totalCount
      }
    }
  }
`;

const territoryEvent = gql`
  query TERRITORYEVENT($id: ID!) {
    territoryEvent(id: $id) {
      id
      date
      type
      oldPolygons
      newPolygons
      territory {
        id
        store {
          id
          clientName
          clientCode
        }
      }
    }
  }
`;

const territoryEventCustomerLogs = gql`
  query TERRITORYEVENTCUSTOMERLOGS($id: ID!, $first: Int, $after: String) {
    territoryEvent(id: $id) {
      id
      customerLogs(first: $first, after: $after) {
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
            oldStore {
              id
              clientCode
              clientName
              storeEmail
              storePhone
              storeAddress {
                id
                streetAddress1
                streetAddress2
                city
                cityArea
                postalCode
                countryArea
                country {
                  code
                  country
                }
                companyName
              }
            }
            newStore {
              id
              clientCode
              clientName
              storeEmail
              storePhone
              storeAddress {
                id
                streetAddress1
                streetAddress2
                city
                cityArea
                postalCode
                countryArea
                country {
                  code
                  country
                }
                companyName
              }
            }
            user {
              id
              firstName
              lastName
              email
              phone
              extraData {
                key
                value
              }
              defaultShippingAddress {
                streetAddress1
                streetAddress2
                city
                cityArea
                countryArea
                country {
                  code
                  country
                }
                postalCode
              }
            }
          }
        }
      }
    }
  }
`;

const unassignedCustomerList = gql`
  query UNASSIGNEDCUSTOMERLIST($first: Int, $after: String) {
    customersUnassignedStore(first: $first, after: $after) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      edges {
        node {
          id
          email
          coordinates {
            lat
            lng
          }
        }
      }
    }
  }
`;

export const useTerritoryListingQuery = makeQuery<any, any>(
  territoryList,
  false
);

export const useStoreSearchQuery = makeQuery<any, any>(storeList, false);
export const useTerritoryQuery = makeQuery<any, any>(territory, false);
export const useTerritoryEventCustomerLogs = makeQuery<any, any>(
  territoryEventCustomerLogs,
  false
);
export const useTerritoryEventQuery = makeQuery<any, any>(
  territoryEvent,
  false
);
export const useUnassignedCustomerListQuery = makeQuery<any, any>(
  unassignedCustomerList,
  false
);
