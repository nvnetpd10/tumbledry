import { GoogleMapsProvider } from "@saleor/components/GoogleMapsProvider/GoogleMapsProvider";
import CustomerTableContainer from "@saleor/customer/views/components/CustomerTableContainer";
import CustomerContainer from "@saleor/customer/views/CustomerContainer";
import useAppState from "@saleor/hooks/useAppState";
import MobileAppContentContainer from "@saleor/mobileAppContent/MobileAppContentContainer";
import OrderManagementContainer from "@saleor/order/OrderManagementContainer";
import * as Sentry from "@sentry/react";
import React, { useContext, useEffect } from "react";
import { ApolloProvider } from "react-apollo";
import { createRoot } from "react-dom/client";
import ErrorBoundary from "react-error-boundary";
import TagManager from "react-gtm-module";
import { useIntl } from "react-intl";
import { BrowserRouter, Redirect, Route, Switch } from "react-router-dom";

import HomePage from "./_NayePages/HomePage/index";
import OnboardingPage from "./_NayePages/onboarding/index";
import StoreCredit from "./_NayePages/StoreCredit/index";
import AdminComponent from "./admin";
import AdminLog from "./AdminLog";
import Auth from "./auth";
import AuthProvider, { useAuth } from "./auth/AuthProvider";
import LoginLoading from "./auth/components/LoginLoading/LoginLoading";
import SectionRoute from "./auth/components/SectionRoute";
import { onboardingPathUrl } from "./auth/urls";
import CashManagement from "./cashManagement";
import AppBreadcrumbs from "./components/AppBreadcrumbs/AppBreadcrumbs";
import AppLayout from "./components/AppLayout";
import { DateProvider } from "./components/Date";
import LoadScript from "./components/LoadScript";
import { LocaleProvider } from "./components/Locale";
import MessageManagerProvider from "./components/messages";
import { ShopProvider } from "./components/Shop";
import ThemeProvider from "./components/Theme";
import UrlProvider, { UrlContext } from "./components/UrlAndLogo";
import { WindowTitle } from "./components/WindowTitle";
import { APP_MOUNT_URI, GTM_ID } from "./config";
import AppStateProvider from "./containers/AppState";
import BackgroundTasksProvider from "./containers/BackgroundTasks";
import LocalStateProvider from "./containers/LocalState/LocalState";
import BannerSection from "./content";
import { RouteMetaProvider } from "./contexts/RouteMetaContext";
import { useRouteMeta } from "./contexts/RouteMetaContext";
import CreateOrderSection from "./CreateOrder";
import DashboardSection from "./dashboard";
import drop from "./Drop";
import GuideListPage from "./guide/views/GuideListPage";
import { commonMessages } from "./intl";
import MasterDataSection from "./MasterData";
import { NotFound } from "./NotFound";
import Packages from "./packages";
import PermissionGroupSection from "./permissionGroups";
import PickupNDropOff from "./pickup&dropoff";
import ProductTypesSection from "./productTypes";
import ReportsSection from "./reports";
import Revenue from "./revenue";
import SettingsSection from "./Settings";
import StaffSection from "./staff";
import StoreManagement from "./StoreManagement";
import buildBreadcrumbMap from "./utils/buildBreadcrumbMap";
import { PageChanger } from "./_CommonComponents/PageChanger/PageChanger";
import PaymentSuccessful from "./paymentSuccessful";
if (process.env.GTM_ID !== undefined) {
  TagManager.initialize({ gtmId: GTM_ID });
}

const App: React.FC = () => {
  const isDark = localStorage.getItem("theme") === "true";
  const { loader, apolloClient } = useContext(UrlContext);
  // useEffect(() => {
  //   LoadScript("/scripts/relic-script.js")
  //     .then(() => {})
  //     .catch(error => console.error(error));
  // }, []);
  return (
    <ApolloProvider client={apolloClient}>
      <BrowserRouter basename={APP_MOUNT_URI}>
        <ThemeProvider isDefaultDark={isDark}>
          {loader ? (
            <LoginLoading />
          ) : (
            <DateProvider>
              <LocaleProvider>
                <MessageManagerProvider>
                  <BackgroundTasksProvider>
                    <AppStateProvider>
                      <ShopProvider>
                        <AuthProvider>
                          <LocalStateProvider>
                            <GoogleMapsProvider>
                              <RouteMetaProvider>
                                <PageChanger />
                                <Routes />
                              </RouteMetaProvider>
                            </GoogleMapsProvider>
                          </LocalStateProvider>
                        </AuthProvider>
                      </ShopProvider>
                    </AppStateProvider>
                  </BackgroundTasksProvider>
                </MessageManagerProvider>
              </LocaleProvider>
            </DateProvider>
          )}
        </ThemeProvider>
      </BrowserRouter>
    </ApolloProvider>
  );
};

const Routes: React.FC = () => {
  const intl = useIntl();

  const {
    hasToken,
    isAuthenticated,
    tokenAuthLoading,
    tokenVerifyLoading
  } = useAuth();
  const [, dispatchAppState] = useAppState();
  const { routeMeta, loading, data } = useRouteMeta();

  return (
    <>
      <WindowTitle title={intl.formatMessage(commonMessages.home)} />
      <Switch>
        {/* Routes you can access without authentication */}
        <Route path={"/payment-successful"} component={PaymentSuccessful} />
        {isAuthenticated && !tokenAuthLoading && !tokenVerifyLoading ? (
          <AppLayout data={data} loading={loading}>
            <ErrorBoundary
              onError={error => {
                dispatchAppState({
                  payload: {
                    error: "unhandled"
                  },
                  type: "displayError"
                });
                Sentry.captureException(error);
              }}
            >
              <AppBreadcrumbs
                breadcrumbNameMap={buildBreadcrumbMap(routeMeta)}
              />
              <Switch>
                {/* Routes that required authentication */}
                <SectionRoute
                  path={onboardingPathUrl}
                  component={OnboardingPage}
                />
                <SectionRoute path="/signup">
                  <Redirect to="/" />
                </SectionRoute>
                <SectionRoute path="/login">
                  <Redirect to="/" />
                </SectionRoute>
                <SectionRoute
                  menuId={routeMeta.Home?.id}
                  exact
                  path="/"
                  component={HomePage}
                />
                <Route path="/guide" component={GuideListPage} />
                <SectionRoute
                  menuId={routeMeta["Add New"]?.id}
                  path="/customers/:id"
                  component={CustomerContainer}
                />
                <SectionRoute
                  menuId={routeMeta["All Customer"]?.id}
                  path="/customers"
                  component={CustomerTableContainer}
                />
                <SectionRoute
                  menuId={routeMeta["Order Management"]?.id}
                  path="/order/edit/:id"
                  component={CreateOrderSection}
                />

                <SectionRoute
                  menuId={routeMeta["Order Management"]?.id}
                  path="/create-orders"
                  component={CreateOrderSection}
                />
                <SectionRoute
                  menuId={routeMeta["Cash Management"]?.id}
                  path="/cash-management"
                  component={CashManagement}
                />
                <SectionRoute
                  menuId={routeMeta["Order Management"]?.id}
                  path="/orders"
                  component={OrderManagementContainer}
                />
                <SectionRoute
                  menuId={routeMeta.Admin?.id}
                  path="/admin"
                  component={AdminComponent}
                />
                <SectionRoute
                  menuId={routeMeta["Store Management"]?.id}
                  path="/store-management"
                  component={StoreManagement}
                />
                <SectionRoute
                  menuId={routeMeta.Dashboard?.id}
                  path="/dash-board"
                  component={DashboardSection}
                />
                <SectionRoute
                  menuId={routeMeta.Drop?.id}
                  path="/drop"
                  component={drop}
                />
                <SectionRoute
                  menuId={routeMeta["Pickups & Dropoffs"]?.id}
                  path="/runner"
                  component={PickupNDropOff}
                />
                <SectionRoute
                  menuId={routeMeta["Mobile App"]?.id}
                  path="/mobile-app-content"
                  component={MobileAppContentContainer}
                />
                <SectionRoute
                  menuId={routeMeta.Dashboard?.id}
                  path="/product-types"
                  component={ProductTypesSection}
                />
                <SectionRoute
                  menuId={routeMeta.Dashboard?.id}
                  path="/settings/staff"
                  component={StaffSection}
                />
                <SectionRoute
                  menuId={routeMeta.Dashboard?.id}
                  path="/settings/permission-groups"
                  component={PermissionGroupSection}
                />
                <SectionRoute
                  menuId={routeMeta.Dashboard?.id}
                  path="/adminlogs"
                  component={AdminLog}
                />
                <SectionRoute
                  exact
                  menuId={routeMeta.Settings?.id}
                  path="/settings"
                  component={SettingsSection}
                />
                <Route path="/banners/" component={BannerSection} />
                <Route exact path="/storecredit" component={StoreCredit} />
                <SectionRoute
                  menuId={routeMeta["Master Data"]?.id}
                  path={"/master-data"}
                  component={MasterDataSection}
                />
                <SectionRoute
                  menuId={routeMeta.Packages?.id}
                  path={"/packages"}
                  component={Packages}
                />
                <SectionRoute
                  menuId={routeMeta.Revenue?.id}
                  path={"/revenue"}
                  component={Revenue}
                />
                <SectionRoute
                  menuId={routeMeta.Reports?.id}
                  path={"/reports"}
                  component={ReportsSection}
                />
                <Route component={NotFound} />
              </Switch>
            </ErrorBoundary>
          </AppLayout>
        ) : hasToken && tokenVerifyLoading ? (
          <LoginLoading />
        ) : (
          <Auth />
        )}
      </Switch>
    </>
  );
};

Sentry.init({
  dsn:
    "https://eeb0942031bba10d9b187eeb752a9a43@o4509281376403456.ingest.de.sentry.io/4509328551247952",
  // Setting this option to true will send default PII data to Sentry.
  // For example, automatic IP address collection on events
  sendDefaultPii: true
});

const root = createRoot(document.getElementById("dashboard-app")!);
root.render(
  <UrlProvider>
    <App />
  </UrlProvider>
);
