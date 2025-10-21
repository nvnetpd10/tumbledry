/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { ReportingPeriodV2 } from "./../../types/globalTypes";

// ====================================================
// GraphQL query operation: HomeStatistics
// ====================================================

export interface HomeStatistics_salesAmount_gross {
  __typename: "Money";
  /**
   * Amount of money.
   */
  amount: number;
  /**
   * Currency code.
   */
  currency: string;
}

export interface HomeStatistics_salesAmount {
  __typename: "TaxedMoney";
  /**
   * Amount of money including taxes.
   */
  gross: HomeStatistics_salesAmount_gross;
}

export interface HomeStatistics_ordersTotal {
  __typename: "OrderCountableConnection";
  /**
   * A total count of items in the collection.
   */
  totalCount: number | null;
}

export interface HomeStatistics {
  /**
   * Return the total sales amount from a specific period.
   */
  salesAmount: HomeStatistics_salesAmount | null;
  /**
   * List of orders and their count.
   */
  ordersTotal: HomeStatistics_ordersTotal | null;
}

export interface HomeStatisticsVariables {
  period?: ReportingPeriodV2 | null;
}
