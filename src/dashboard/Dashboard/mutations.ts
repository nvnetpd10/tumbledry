import gql from "graphql-tag";
import makeMutation from "@saleor/hooks/makeMutation";

const exportCustomerCountAnalyticsMutation = gql`
  mutation ExportCustomerCountAnalytic($input: ExportCustomerCountInput!) {
    exportCustomerCountAnalytic(input: $input) {
      exportFile {
        id
      }
      exportErrors {
        field
        message
        code
      }
    }
  }
`;

const exportRepeatTrendsAnalyticsMutation = gql`
  mutation exportRepeatTrendsAnalytic($input: ExportRepeatTrendInput!) {
    exportRepeatTrendsAnalytic(input: $input) {
      exportRepeatTrendFile {
        id
      }
      exportErrors {
        field
        message
        code
      }
    }
  }
`;

const exportClothesMovement = gql`
  mutation exportClothesMovement($input: ExportCustomerCountInput!) {
    exportClothesMovement(input: $input) {
      exportDashboardClothesMovementFile {
        id
        user {
          id
          email
          isStaff
        }
        app {
          id
          name
        }
        status
        createdAt
        message
        url
        events {
          id
          date
          type
          __typename
        }
        __typename
      }
      exportErrors {
        message
        __typename
      }
      __typename
    }
  }
`;

const exportRevenueAnalytics = gql`
  mutation exportOverAllRevenue($input: ExportCustomerCountInput!) {
    exportDashboardRevenue(input: $input) {
      exportDashboardRevenueFile {
        id
        status
        message
        events {
          id
          # message
          __typename
        }
        __typename
      }
      exportErrors {
        message
        __typename
      }
      __typename
    }
  }
`;

const exportQualityOfBusniess = gql`
  mutation exportQualityofBusniess($input: ExportCustomerCountInput!) {
    exportQualityOfBusiness(input: $input) {
      exportQualityOfBusinessFile {
        id
        status
        createdAt
        message
        url
        __typename
      }
      exportErrors {
        field
        message
        code
        __typename
      }
      __typename
    }
  }
`;

const exportArpuOrder = gql`
  mutation exportArpuOrder($input: ExportCustomerCountInput!) {
    exportArpuOrder(input: $input) {
      exportArpuOrderFile {
        id
        status
        message
        url
      }
      exportErrors {
        message
      }
    }
  }
`;

const exportOpportunitiesAnalytics = gql`
  mutation exportOpportunitiesAnalytic($input: ExportCustomerCountInput!) {
    exportOpportunitiesAnalytic(input: $input) {
      exportOpportunitiesFile {
        id
        status
        createdAt
        message
        url
        __typename
      }
      exportErrors {
        field
        message
        code
        __typename
      }
      __typename
    }
  }
`;

const exportOtherAnalytics = gql`
  mutation exportOtherAnalytic($input: ExportCustomerCountInput!) {
    exportOtherAnalytic(input: $input) {
      exportOtherFile {
        id
        status
        createdAt
        message
        url
        __typename
      }
      exportErrors {
        field
        message
        code
        __typename
      }
      __typename
    }
  }
`;

export const useExportCustomerCountAnalyticsMutation = makeMutation<any, any>(
  exportCustomerCountAnalyticsMutation
);
export const useExportRepeatTrendsAnalyticsMutation = makeMutation<any, any>(
  exportRepeatTrendsAnalyticsMutation
);
export const useExportRevenueAnalytics = makeMutation<any, any>(
  exportRevenueAnalytics
);
export const useExportQualityOfBusinessAnalytics = makeMutation<any, any>(
  exportQualityOfBusniess
);
export const useExportOpportunitiesAnalytics = makeMutation<any, any>(
  exportOpportunitiesAnalytics
);
export const useExportOtherAnalytics = makeMutation<any, any>(
  exportOtherAnalytics
);
export const useExportClothesMovementMutation = makeMutation(
  exportClothesMovement
);
export const useExportArpuOrderMutation = makeMutation(exportArpuOrder);
