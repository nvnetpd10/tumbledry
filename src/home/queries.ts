import makeQuery from "@saleor/hooks/makeQuery";
import gql from "graphql-tag";

import { TypedQuery } from "../queries";
import { Home } from "./types/Home";
import {
  HomeStatistics,
  HomeStatisticsVariables
} from "./types/HomeStatistics";

const home = gql`
  query Home {
    # ordersToFulfill: orders(status: READY_TO_FULFILL) {
    #   totalCount
    # }
    mediumRiskOrders: orders(
      filter: { tags: { filterType: AND, tagsList: ["med_risk"] } }
    ) {
      totalCount
    }
    highRiskOrders: orders(
      filter: { tags: { filterType: AND, tagsList: ["high_risk"] } }
    ) {
      totalCount
    }
    # ordersToCapture: orders(status: READY_TO_CAPTURE) {
    #   totalCount
    # }
    productsOutOfStock: products(stockAvailability: OUT_OF_STOCK) {
      totalCount
    }
    activities: homepageEvents(last: 10) {
      edges {
        node {
          amount
          composedId
          date
          email
          emailType
          id
          message
          orderNumber
          oversoldItems
          quantity
          type
          user {
            id
            email
          }
        }
      }
    }
  }
`;
export const HomePageQuery = TypedQuery<Home, {}>(home);

const ordersToFulfill = gql`
  query OrdersToFulfill {
    ordersToFulfill: orders(status: READY_TO_FULFILL) {
      totalCount
    }
  }
`;
export const useOrdersToFulfillQuery = makeQuery<any, any>(
  ordersToFulfill,
  false
);

const HomeStatisticsQuery = gql`
  query HomeStatistics($period: ReportingPeriodV2) {
    salesAmount: ordersTotalv2(period: $period) {
      gross {
        amount
        currency
      }
    }
    ordersTotal: ordersV2(created: $period) {
      totalCount
    }
  }
`;

export const useStatisticsQuery = makeQuery<
  HomeStatistics,
  HomeStatisticsVariables
>(HomeStatisticsQuery);
