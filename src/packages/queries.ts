import { pageInfoFragment } from "@saleor/fragments/pageInfo";
import gql from "graphql-tag";
import makeQuery from "../hooks/makeQuery";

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

export const packages = gql`
  ${pageInfoFragment}
  ${availableForFragment}
  query PACKAGES(
    $first: Int
    $after: String
    $filter: PackageFilterInput
    $sortBy: PackagesSorter
  ) {
    packages(first: $first, after: $after, filter: $filter, sortBy: $sortBy) {
      pageInfo {
        ...PageInfoFragment
      }
      totalCount
      edges {
        node {
          id
          name
          description
          isPopular
          freeService {
            id
            name
            serviceCode
          }
          voucher {
            id
            name
          }
          voucherName
          voucherValue
          packageType
          purchaseAmount
          created
          amount
          isActive
          validServices(first: 100) {
            pageInfo {
              ...PageInfoFragment
            }
            edges {
              node {
                validServices {
                  id
                  name
                  serviceCode
                }
                discountPercent
              }
              cursor
            }
          }
          validGarments(first: 20) {
            pageInfo {
              ...PageInfoFragment
            }
            edges {
              node {
                id
                name
                shortCode
              }
              cursor
            }
            totalCount
          }
          numberOfGarments
          validity
          disountPercent
          availableFor {
            ...AvailableForFragment
          }
          activeCustomers
        }
      }
    }
  }
`;

export const packageMetrics = gql`
  query PACKAGEMETRICS($store: ID) {
    packageMetrics(store: $store) {
      totalCustomersWithPackage
      totalCustomersWithoutPackage
      totalCustomers
      totalCustomersWithPackagePercent
      totalCustomersWithoutPackagePercent
    }
  }
`;

export const garments = gql`
  ${pageInfoFragment}
  query GARMENTS($first: Int, $filter: GarmentFilterInput, $after: String) {
    garments(first: $first, filter: $filter, after: $after) {
      pageInfo {
        ...PageInfoFragment
      }
      edges {
        node {
          id
          name
          shortCode
        }
        cursor
      }
    }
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

const collectionsListing = gql`
  query collectionListing($first: Int!, $filter: CollectionFilterInput) {
    collections(first: $first, filter: $filter) {
      edges {
        node {
          id
          name
        }
      }
    }
  }
`;

export const collectionsProducts = gql`
  query collectionsProductsListing($first: Int!, $filter: CollectionFilterInput) {
    collections(first: $first, filter: $filter) {
      edges {
        node {
          id
          name
          products(first: 10) {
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

export const useServiceUnits = makeQuery<any, any>(serviceUnits);
export const useGarments = makeQuery<any, any>(garments);
export const usePackages = makeQuery<any, any>(packages);
export const usePackageMetrics = makeQuery<any, any>(packageMetrics);

export const packagesListing = gql`
  query PACKAGE_LISTING(
    $first: Int
    $after: String
    $sortBy: PackagesSorter
    $filter: PackageFilterInput
  ) {
    packages(first: $first, after: $after, sortBy: $sortBy, filter: $filter) {
      edges {
        node {
          id
          name
          description
          packageType
          amount
          availableFor(first: $first) {
            totalCount
          }
          discountPercent
          walletBalance
          packageService(first: 50) {
            edges {
              node {
                id
                service {
                  id
                  name
                }
              }
            }
          }
          validity
          isActive
          isPopular
        }
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        endCursor
        startCursor
      }
      totalCount
    }
  }
`;

export const usePackagesListing = makeQuery<any, any>(packagesListing);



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
export const useCollectionsListing = makeQuery<any, any>(collectionsListing);
export const useCollectionsProducts = makeQuery<any, any>(collectionsProducts);
