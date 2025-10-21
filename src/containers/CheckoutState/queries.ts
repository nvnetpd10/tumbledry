import gql from "graphql-tag";
import makeQuery from "@saleor/hooks/makeQuery";
import { orderServices, orderServicesVariables } from "./types/orderServices";
import { Checkout, CheckoutVariables } from "./types/Checkout";
import { Customers, CustomersVariables } from "./types/Customers";
import { checkoutFragment } from "./mutation";

export const allServices = gql`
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

export const orderInvoiceQuery = gql`
  query orderInvoice($id: [ID]!) {
    order(id: $id) {
      id
      created
      status
      invoiceTemplate
      invoices {
        id
        message
        url
        externalUrl
      }
      token
    }
  }
`;

export const checkoutQuery = gql`
  ${checkoutFragment}
  query Checkout($token: UUID!) {
    checkout(token: $token) {
      ...checkoutFragment
    }
  }
`;

export const customers = gql`
  ${checkoutFragment}
  query Customers($first: Int, $filter: CustomerFilterInput, $store: ID) {
    customers(filter: $filter, first: $first) {
      edges {
        node {
          id
          isNewCustomer
          walletBalance
          defaultShippingAddress {
            id
          }
          defaultBillingAddress {
            id
          }
          cart(store: $store) {
            id
            isExpress
            checkouts {
              ...checkoutFragment
            }
          }
        }
        cursor
      }
    }
  }
`;

const topUpServices = gql`
  query topUpServices($first: Int, $filter: ServiceUnitsFilterInput) {
    serviceUnits(first: $first, filter: $filter) {
      edges {
        node {
          id
          name
          topUpService {
            id
            name
            price {
              amount
            }
          }
        }
      }
    }
  }
`;

const brands = gql`
  query brands($first: Int) {
    brands(first: $first) {
      edges {
        node {
          brandName
          id
        }
      }
    }
  }
`;

const packageList = gql`
  query PackageList($cartId: ID) {
    cartPackages(cartId: $cartId) {
      totalSaved
      validPackage {
        id
        name
        amount
        validity
        description
        packageCustomer {
          id
          balanceAmount
          startDate
          validityDays
          totalSaved
          totalUsage
          utilizedAmount
          packageCustomerExtraData(first: 10) {
            edges {
              node {
                id
                key
                value
              }
            }
            totalCount
          }
        }
      }
      applicable
      actions
      totalAmount
      maximumPossibleSavings
      payingFromCustomerWalletAmount
      payExtraAmount
      packageAs
      applicability
    }
  }
`;

const unPopularPackageList = gql`
  query UnPopularPackageList($cartId: ID) {
    cartUnpopularPackages(cartId: $cartId) {
      totalSaved
      validPackage {
        id
        name
        amount
        validity
        description
        packageCustomer {
          id
          balanceAmount
          startDate
          validityDays
          totalSaved
          totalUsage
          utilizedAmount
          packageCustomerExtraData(first: 10) {
            edges {
              node {
                id
                key
                value
              }
            }
            totalCount
          }
        }
      }
      applicable
      actions
      totalAmount
      maximumPossibleSavings
      payingFromCustomerWalletAmount
      payExtraAmount
      packageAs
    }
  }
`;

const customerPackages = gql`
  query customerPackages($first: Int, $filter: PackageCustomerFilterInput) {
    customerPackages(first: $first, filter: $filter) {
      edges {
        node {
          id
          invoices {
            rawInvoice
          }
          balanceAmount
          utilizedAmount
          validityDays
          customer {
            id
            email
          }
          package {
            id
            name
          }
        }
      }
    }
  }
`;

export const serviceWiseOrders = gql`
  query ServicewiseOrders($deliveryDate: DateRangeInput, $client: ID) {
    serviceWiseOrders(deliveryDate: $deliveryDate, client: $client) {
      serviceId
      serviceName
      orderCount
      itemCount
      totalQuantity
    }
  }
`;

export const useServices = makeQuery<orderServices, orderServicesVariables>(
  allServices
);
export const useGetCheckout = makeQuery<Checkout, CheckoutVariables>(
  checkoutQuery
);

export const useGetCustomer = makeQuery<Customers, CustomersVariables>(
  customers
);

export const useTopUpServices = makeQuery<any, any>(topUpServices);

export const useBrands = makeQuery<any, any>(brands);

export const useBillInvoice = makeQuery<any, any>(orderInvoiceQuery);

export const useGetPackageListing = makeQuery<any, any>(packageList);

export const useGetUnPopularPackageListing = makeQuery<any, any>(
  unPopularPackageList
);

export const usecustomerPackages = makeQuery<any, any>(customerPackages);

export const useGetWorkloads = makeQuery<any, any>(serviceWiseOrders);
