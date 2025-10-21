import gql from "graphql-tag";

import makeQuery from "../hooks/makeQuery";

export const cancelOrderSummary = gql`
  query CANCELORDERSUMMARY($storeId: ID!, $dateRange: DateRangeInput!) {
    cancelOrderSummary(storeId: $storeId, dateRange: $dateRange) {
      cancelOrderSummaryData {
        dateField
        cancelTotalValue
        cancelOrderCount
        totalValue
        orderCount
        orderCancelCountPercentage
        orderCancelValuePercentage
      }
    }
  }
`;

export const useCancelOrderSummaryQuery = makeQuery<any, any>(
  cancelOrderSummary
);

const unprocessedOrders = gql`
  query unprocessedorder($storeId: ID!, $dateRange: DateRangeInput!) {
    unprocessedOrderSummary(storeId: $storeId, dateRange: $dateRange) {
      unprocessedOrderSummaryData {
        dateField
        unprocessedGarmentValue
        unprocessedGarmentCount
        unprocessedOrderCount
        totalValue
        orderCount
      }
    }
  }
`;

export const useUnprocessedOrders = makeQuery(unprocessedOrders);
