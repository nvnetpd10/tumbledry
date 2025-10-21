import { WindowTitle } from "@saleor/components/WindowTitle";
import { sectionNames } from "@saleor/intl";
import React from "react";
import { useIntl } from "react-intl";
import { Route, Switch } from "react-router-dom";
import urljoin from "url-join";

import NotFound from "../NotFound";
import CancelOrder from "./CancelOrder/CancelOrder";
import categorySummaryReport from "./CategoryWiseSummaryReport/categorySummaryReport";
import CustomerAtRisk from "./CustomerAtRisk/CustomerAtRisk";
import CustomerFeedback from "./CustomerFeedback/CustomerFeedback";
import DailyCustomerAddition from "./DailyCustomerAddition/DailyCustomerAddittion";
import GarmentDetails from "./GarmentDetails/garmentDetails";
import GarmentWise from "./GarmentWise/GarmentWise";
import LocalityOrder from "./LocalityOrder/LocalityOrder";
import LoginHistory from "./LoginHistory/LoginHistory";
import OrderReport from "./OrderReport/OrderReport";
import PendingStocks from "./PendingStocks/PendingStocks";
import ReturnedGarments from "./ReturnedGarments/returnedGarments";
import SalesReturnNote from "./SalesReturnNote/SalesReturnNote";
import ServiceAndGarments from "./ServiceAndGarments/ServiceAndGarments";
import ServiceWise from "./ServiceWise/ServiceWise";

const ReportsSection = () => {
  const reports = "/reports/";
  const intl = useIntl();
  const customerPath = (id: string) => urljoin(reports, id);
  return (
    <>
      <WindowTitle title={intl.formatMessage(sectionNames.reports)} />
      <Switch>
        <Route
          exact
          path={"/reports/daily-customer-addition"}
          component={DailyCustomerAddition}
        />
        <Route
          exact
          path={"/reports/service-and-garments"}
          component={ServiceAndGarments}
        />
        <Route
          exact
          path={"/reports/service-and-garments/"}
          component={categorySummaryReport}
        />
        <Route exact path={"/reports/login-history"} component={LoginHistory} />
        <Route
          exact
          path={"/reports/sales-return"}
          component={SalesReturnNote}
        />
        <Route exact path={"/reports/garment-wise"} component={GarmentWise} />
        <Route exact path={"/reports/order-report"} component={OrderReport} />
        <Route exact path={"/reports/service-wise"} component={ServiceWise} />
        <Route exact path={"/reports/cancel-order"} component={CancelOrder} />
        <Route
          exact
          path={"/reports/pending-stocks"}
          component={PendingStocks}
        />

        <Route
          path={customerPath("/customer-feedback")}
          component={CustomerFeedback}
        />
        <Route
          path={customerPath("/customer-at-risk")}
          component={CustomerAtRisk}
        />
        <Route
          exact
          path={"/reports/garment-details"}
          component={GarmentDetails}
        />
        <Route
          exact
          path={"/reports/return-garments"}
          component={ReturnedGarments}
        />
        <Route
          exact
          path={"/reports/locality-order"}
          component={LocalityOrder}
        />
        <Route component={NotFound} />
      </Switch>
    </>
  );
};

export default ReportsSection;
