import useNavigator from "@saleor/hooks/useNavigator";
import useUser from "@saleor/hooks/useUser";
import React from "react";

import { getUserName, maybe } from "../../misc";
import { orderListUrl } from "../../orders/urls";
import { getFilterTabs } from "../../orders/views/OrderList/filters";
import { productListUrl, productVariantEditUrl } from "../../products/urls";
import { OrderStatusFilter, StockAvailability } from "../../types/globalTypes";
import HomePage from "../components/HomePage";
import { HomePageQuery, useOrdersToFulfillQuery } from "../queries";
import { onboardingPathUrl } from "../../auth/urls";

const HomeSection = () => {
  const navigate = useNavigator();
  const { user } = useUser();
  if(localStorage.getItem('client-fully-onboarded') === 'false'){
    navigate(`${onboardingPathUrl}`)
  }
  const tabs = getFilterTabs();

  const findFilterTab = (tagName) => {
    for (let i = 0; i < tabs.length; i++) {
      if (tabs[i].data.tags === tagName) {
        return i + 1;
      }
    }
    return tabs.length + 1;
  }

  const mediumTab = findFilterTab("med_risk")
  const highTab = findFilterTab("high_risk")
  const { data: ordersToFulfill } = useOrdersToFulfillQuery({});

  return (
    <HomePageQuery displayLoader>
      {({ data }) => (
        <HomePage
          activities={maybe(() =>
            data.activities.edges.map(edge => edge.node).reverse()
          )}
          // topProducts={maybe(() =>
          //   data.productTopToday.edges.map(edge => edge.node)
          // )}
          onProductClick={(productId, variantId) =>
            navigate(productVariantEditUrl(productId, variantId))
          }
          // onOrdersToCaptureClick={() =>
          //   navigate(
          //     orderListUrl({
          //       status: [OrderStatusFilter.READY_TO_CAPTURE]
          //     })
          //   )
          // }
          onOrdersToFulfillClick={() =>
            navigate(
              orderListUrl({
                status: [OrderStatusFilter.READY_TO_FULFILL]
              })
            )
          }
          onMediumRiskOrdersClick={() =>
            orderListUrl({
              activeTab: String(mediumTab),
              tags: "med_risk"
            })
          }
          onHighRiskOrdersClick={() =>
            orderListUrl({
              activeTab: String(highTab),
              tags: "high_risk"
            })
          }
          onProductsOutOfStockClick={() =>
            navigate(
              productListUrl({
                stockStatus: StockAvailability.OUT_OF_STOCK
              })
            )
          }
          // ordersToCapture={maybe(() => data.ordersToCapture.totalCount)}
          ordersToFulfill={maybe(() => ordersToFulfill?.ordersToFulfill?.totalCount)}
          mediumRiskOrders={maybe(() => data.mediumRiskOrders.totalCount)}
          highRiskOrders={maybe(() => data.highRiskOrders.totalCount)}
          productsOutOfStock={maybe(() => data.productsOutOfStock.totalCount)}
          userName={getUserName(user, true)}
          userPermissions={user?.userPermissions || []}
        />
      )}
    </HomePageQuery>
  );
};

export default HomeSection;
