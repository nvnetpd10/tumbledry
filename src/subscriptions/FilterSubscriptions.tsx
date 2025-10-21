import FilterBar from "@saleor/components/FilterBar";
import useNavigator from "@saleor/hooks/useNavigator";
import useShop from "@saleor/hooks/useShop";
import { maybe } from "@saleor/misc";
import createFilterHandlers from "@saleor/utils/handlers/filterHandlers";
import React from "react";
import { useIntl } from "react-intl";

import {
  areFiltersApplied,
  createFilterStructure,
  getFilterOpts,
  getFilterQueryParam,
  getFilterTabs
} from "./filters";
import { IAdditionalFilterProps } from "./SubscriptionsListingPage";
import { subscriptionsListUrl, SubscriptionsListUrlQueryParams } from "./urls";

export interface IFilterSubscriptions {
  params: SubscriptionsListUrlQueryParams;
  additionalProps: IAdditionalFilterProps;
}

export const FilterSubscriptions: React.FC<IFilterSubscriptions> = ({
  params,
  additionalProps
}) => {
  const shop = useShop();
  const intl = useIntl();
  // const paginate = usePaginator();
  const navigate = useNavigator();
  const { handleSearchDelete, handleSearchSave } = additionalProps;

  // const { updateListSettings, settings } = useListSettings(
  //   ListViews.ORDER_LIST
  // );
  // const paginationState = createPaginationState(settings.rowNumber, params);

  const currencySymbol = maybe(() => shop.defaultCurrency, "USD");
  const filterStructure = createFilterStructure(intl, getFilterOpts(params));
  const tabs = getFilterTabs();

  const currentTab =
    params.activeTab === undefined
      ? areFiltersApplied(params)
        ? tabs.length + 1
        : 0
      : parseInt(params.activeTab, 0);

  const handleTabChange = (tab: number) =>
    navigate(
      subscriptionsListUrl({
        activeTab: tab.toString(),
        ...tabs[tab - 1].data
      })
    );

  const [
    changeFilters,
    resetFilters,
    handleSearchChange
  ] = createFilterHandlers({
    createUrl: subscriptionsListUrl,
    getFilterQueryParam,
    navigate,
    params
  });

  return (
    <>
      <FilterBar
        currencySymbol={currencySymbol}
        currentTab={currentTab}
        initialSearch={params.status || ""}
        onAll={resetFilters}
        onFilterChange={changeFilters}
        onSearchChange={handleSearchChange}
        onTabChange={handleTabChange}
        onTabDelete={handleSearchDelete}
        onTabSave={handleSearchSave}
        tabs={tabs.map(tab => tab.name)}
        allTabLabel={intl.formatMessage({
          defaultMessage: "All Subscriptions",
          description: "tab name"
        })}
        filterStructure={filterStructure}
        searchPlaceholder={intl.formatMessage({
          defaultMessage: "Search Subscriptions..."
        })}
      />
    </>
  );
};
