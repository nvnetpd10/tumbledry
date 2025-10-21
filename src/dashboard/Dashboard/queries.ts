import makeQuery from "@saleor/hooks/makeQuery";
import gql from "graphql-tag";

const overallRevenueQuery = gql`
  query overallRevenueQuery(
    $periodType: AnalyticPeriodTypeEnum
    $clientId: ID
  ) {
    overallRevenue(periodType: $periodType, clientId: $clientId) {
      revenueMonth
      totalRevenue
      newCustomerRevenue
      existingCustomerRevenue
      offlineCustomerRevenue
      onlineCustomerRevenue
      cleaningRevenue
      washIronRevenue
      washFoldRevenue
      shoesRevenue
      carpetRevenue
      curtainRevenue
      steamIronRevenue
      otherServicesRevenue
    }
  }
`;

const bestInClassRevenueQuery = gql`
  query bestInClassRevenueQuery($clientId: ID) {
    bestInClass(clientId: $clientId) {
      columnName
      totalRevenue
      newCustomerRevenue
      existingCustomerRevenue
      offlineCustomerRevenue
      onlineCustomerRevenue
      cleaningRevenue
      washIronRevenue
      washFoldRevenue
      shoesRevenue
      carpetRevenue
      curtainRevenue
      steamIronRevenue
      otherServicesRevenue
    }
  }
`;

const customerCountQuery = gql`
  query customerCountQuery($periodType: AnalyticPeriodTypeEnum, $clientId: ID) {
    customerMonthlyCount(periodType: $periodType, clientId: $clientId) {
      monthYear
      totalCount
      newCustomerCount
      newCutomerPercentage
      existingCustomerCount
      existingCutomerPercentage
    }
  }
`;

const bestInClassCustomerCountQuery = gql`
  query bestInClassCustomerCountQuery($clientId: ID) {
    customerBestInClass(clientId: $clientId) {
      columnName
      totalCount
      newCustomerCount
      existingCustomerCount
    }
  }
`;

const overallArpuQuery = gql`
  query overallArpuQuery($periodType: AnalyticPeriodTypeEnum, $clientId: ID) {
    monthlyArpu(periodType: $periodType, clientId: $clientId) {
      revenueMonth
      totalRevenue
      newCustomerRevenue
      newCustomerPercentage
      existingCustomerRevenue
      existingCustomerPercentage
      onlineCustomerRevenue
      offlineCustomerRevenue
      packageOrderRevenue
      nonPackageOrderRevenue
    }
  }
`;

const bestInClassArpuQuery = gql`
  query bicArpu($clientId: ID) {
    bicArpu(clientId: $clientId) {
      columnName
      totalRevenue
      newCustomerRevenue
      existingCustomerRevenue
    }
  }
`;

const overallQualityOfBusinessQuery = gql`
  query qualityOfBusiness($clientId: ID, $periodType: AnalyticPeriodTypeEnum) {
    qualityOfBusiness(clientId: $clientId, periodType: $periodType) {
      monthYear
      customersPackageBalanceGt500
      packageCustomerPercentage
      packageBalanceLow
      totalComplaintsCount
      totalOrder
      callCenterComplaintsPercentage
      pickupOnTime
      deliveryOnTime
      digitalConversionPercentage
    }
  }
`;

const overallQualityOfBusinessBICQuery = gql`
  query qualityOfBusinessBic($clientId: ID) {
    qualityOfBusinessBestInClass(clientId: $clientId) {
      columnName
      customersPackageBalanceGt500
      packageCustomerPercentage
      packageBalanceLow
      totalComplaintsCount
      totalOrder
      callCenterComplaintsPercentage
      pickupOnTime
      deliveryOnTime
      digitalConversionPercentage
    }
  }
`;

const customerRepeatTrendQuery = gql`
  query customerRepeatTrend(
    $periodType: AnalyticPeriodTypeEnum
    $clientId: ID
    $serviceType: AnalyticServicesEnum
  ) {
    customerRepeatTrend(
      periodType: $periodType
      clientId: $clientId
      serviceType: $serviceType
    ) {
      revenueMonth
      newCustomer
      grandTotal
      repeatPercentage
      balanceBase
      bicCount
      bicPercentage
      repeatMonthsCount {
        monthYear
        repeatCount
      }
    }
  }
`;

const dashboardOpportunitiesQuery = gql`
  query dashboardOpportunities($clientId: ID) {
    dashboardOpportunities(clientId: $clientId) {
      monthYear
      orderMinimumFixedBase2000
      minimimOrderPercentage
      onlyDc
      onlyDcPercentage
      onlyLaundry
      onlyLaundryPercentage
      noShoe
      noShoePercentage
      onlyMenDc
      menDcPercentage
      onlyWomenDc
      womenDcPercentage
    }
  }
`;

const dashboardClothesMovement = gql`
  query clothes_movement($clientId: ID) {
    dashboardClothesMovement(clientId: $clientId) {
      dayMonth
      clothesIn
      clothesReady
      pendencyClothes
      Delivered
    }
  }
`;

const dashboardOtherQuery = gql`
  query dashboardOther($clientId: ID) {
    dashboardOther(clientId: $clientId) {
      monthYear
      customerWithSingleOrder
      customerWithOutOfPackage
    }
  }
`;

const monthlyArpu = gql`
  query monthlyArpu($periodType: AnalyticPeriodTypeEnum, $clientId: ID) {
    monthlyArpu(periodType: $periodType, clientId: $clientId) {
      revenueMonth
      totalRevenue
      newCustomerRevenue
      newCustomerPercentage
      existingCustomerRevenue
      existingCustomerPercentage
      onlineCustomerRevenue
      offlineCustomerRevenue
      packageOrderRevenue
      nonPackageOrderRevenue
    }
  }
`;

export const useOverallRevenueQuery = makeQuery<any, any>(overallRevenueQuery);
export const useBestInClassRevenueQuery = makeQuery<any, any>(
  bestInClassRevenueQuery
);
export const useCustomerCountQuery = makeQuery<any, any>(customerCountQuery);
export const useBestInClassCustomerCountQuery = makeQuery<any, any>(
  bestInClassCustomerCountQuery
);
export const useOverallArpuQuery = makeQuery<any, any>(overallArpuQuery);
export const useBestInClassArpuQuery = makeQuery<any, any>(
  bestInClassArpuQuery
);
export const useCustomerRepeatTrendQuery = makeQuery<any, any>(
  customerRepeatTrendQuery
);
export const useOverallQualityOfBusinessQuery = makeQuery<any, any>(
  overallQualityOfBusinessQuery
);
export const useOverallQualityOfBusinessBICQuery = makeQuery<any, any>(
  overallQualityOfBusinessBICQuery
);
export const useDashboardOpportunitiesQuery = makeQuery<any, any>(
  dashboardOpportunitiesQuery
);
export const useDashboardOtherQuery = makeQuery<any, any>(dashboardOtherQuery);

export const useDashboardClothesMovementQuery = makeQuery(
  dashboardClothesMovement
);
export const useMonthlyArpuQuery = makeQuery(monthlyArpu);
