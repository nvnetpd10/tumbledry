import makeQuery from "@saleor/hooks/makeQuery";
import gql from "graphql-tag";

const storeRevenue = gql`
  query storeRevenue($clientId: ID!, $date: Date) {
    storeRevenue(clientId: $clientId, date: $date) {
      totalRevenue
      totalRevenueDateRange
      bicRevenue
      bicRevenueDateRange
      lmtdRevenue
      lmtdRevenueDateRange
      mtdRevenue
      mtdRevenueDateRange
      mtdPercentage
    }
  }
`;

export const useStoreRevenue = makeQuery<any, any>(storeRevenue);

const globalSearchQuery = gql`
  query GlobalSearchQuery($search: String, $client: ID) {
    globalSearchV2(search: $search, client: $client) {
      results
    }
  }
`;

export const useGlobalSearch = makeQuery<any, any>(globalSearchQuery);

const pickupConversion = gql`
  query PickupConversion($clientId: ID!, $date: Date) {
    storePickupConversion(clientId: $clientId, date: $date) {
      existingCustomer {
        pickupReceived
        pickupConverted
        pickupConversion
        lastMonthPickupConversion
        pickupBic
      }
      newCustomer {
        pickupReceived
        pickupConverted
        pickupConversion
        lastMonthPickupConversion
        pickupBic
      }
      bicMonth
      currentMonth
    }
  }
`;
export const usePickupConversion = makeQuery<any, any>(pickupConversion);

export const carouselBanners = gql`
  query carouselBanners($first: Int, $filter: BannerFilterInput) {
    banners(first: $first, filter: $filter) {
      edges {
        node {
          id
          name
          imageUrl
          imageMobileUrl
          image
          imageMobile
          isEnabled
          position
          slug
        }
      }
    }
  }
`;

export const useCarouselBanners = makeQuery<any, any>(carouselBanners);

export const actionableInfo = gql`
  query actionableInfo($clientId: ID, $date: Date) {
    storeActionableInformation(clientId: $clientId, date: $date) {
      pendingPickup
      dueDeliveriesTd
      notReadyGarments
      customerComplaints
      expressDeliveries
    }
  }
`;

export const useActionableInfo = makeQuery<any, any>(actionableInfo);

const storePackages = gql`
  query store_packages($clientId: ID) {
    storePackages(clientId: $clientId) {
      uniqueCustomer
      bicUniqueCustomer
      packageCustomers
      bicPackageCustomers {
        bicPercentageValue
        bicNumerator
        bicDenominator
      }
      repeatCustomers
      repeatCustomersPercentage
      bicRepeatCustomers {
        bicPercentageValue
        bicNumerator
        bicDenominator
      }
      repeatCustomersPackage
      repeatCustomersPackagePercentage
      bicRepeatCustomersPackage {
        bicPercentageValue
        bicNumerator
        bicDenominator
      }
    }
  }
`;

const storeHomePackages = gql`
  query STOREHOMEPACKAGES($clientId: ID, $date: Date) {
    storeHomePackages(clientId: $clientId, date: $date) {
      LMTDPackageOrderData {
        dateRange
        totalOrderCount
        totalPackageOrderCount
        packagePercentage
        BICData {
          bicPercentageValue
          bicNumerator
          bicDenominator
        }
      }
      MTDPackageOrderData {
        dateRange
        totalOrderCount
        totalPackageOrderCount
        packagePercentage
        BICData {
          bicPercentageValue
          bicNumerator
          bicDenominator
        }
      }
      packageRechargeData {
        LMTDCount
        MTDCount
        LMTDBicCount
        MTDBicCount
      }
      newPackageSaleData {
        LMTDCount
        MTDCount
        LMTDBicCount
        MTDBicCount
      }
    }
  }
`;

export const useStoreHomePackages = makeQuery<any, any>(storeHomePackages);

export const useStorePackages = makeQuery<any, any>(storePackages);

const repeatCustomers = gql`
  query HOMEPAGEREPEATTOTALCUSTOMER($clientId: ID, $date: Date) {
    homepageRepeatTotalCustomer(clientId: $clientId, date: $date) {
      baseMonth
      baseMonthOrderCount
      orderCountInrange
      repeatPercentage
      cleaningRepeatCount
      cleaningRepeatPercentage
      laundryRepeatCount
      dateRange {
        firstMonth
        lastMonth
      }
      bicRepeatPercentage
      laundryRepeatPercentage
    }
  }
`;

export const useRepeatCustomers = makeQuery<any, any>(repeatCustomers);

const digitalLeadConversion = gql`
  query digitalLeadConversion($clientId: ID, $date: Date) {
    digitalLeadConversion(clientId: $clientId, date: $date) {
      month
      bicConvertedValue
      bicReceivedValue
      bicPercentage
      pickupReceived
      pickupConverted
    }
  }
`;

export const useDigitalLeadConversion = makeQuery<any, any>(
  digitalLeadConversion
);

const storeManagerDetails = gql`
  query storeManagerDetails($storeId: ID!) {
    storeManagerDetails(storeId: $storeId) {
      id
      email
      firstName
      lastName
      staffType
      phone
    }
  }
`;

export const useStoreManagerDetails = makeQuery<any, any>(storeManagerDetails);

export const searchMigratedCustomer = gql`
  query SearchMigratedCustomer($search: String!, $storeId: ID!) {
    searchMigratedCustomer(search: $search, storeId: $storeId) {
      user {
        id
        email
        firstName
        lastName
        phone
        client {
          id
        }
      }
      openOrder
    }
  }
`;
