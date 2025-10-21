import CheckoutListPage from "@saleor/checkouts/components/CheckoutListPage";
import { useCheckoutListQuery } from "@saleor/checkouts/queries";
import { CheckoutListQueryVariables } from "@saleor/checkouts/types/CheckoutListQuery";
import {
  checkoutListUrl,
  CheckoutListUrlDialog,
  CheckoutListUrlQueryParams,
  checkoutUrl
} from "@saleor/checkouts/urls";
import DeleteFilterTabDialog from "@saleor/components/DeleteFilterTabDialog";
import SaveFilterTabDialog, {
  SaveFilterTabDialogFormData
} from "@saleor/components/SaveFilterTabDialog";
import useListSettings from "@saleor/hooks/useListSettings";
import useNavigator from "@saleor/hooks/useNavigator";
import usePaginator, {
  createPaginationState
} from "@saleor/hooks/usePaginator";
import useShop from "@saleor/hooks/useShop";
import { getStringOrPlaceholder, maybe } from "@saleor/misc";
import { ListViews } from "@saleor/types";
import createDialogActionHandlers from "@saleor/utils/handlers/dialogActionHandlers";
import createFilterHandlers from "@saleor/utils/handlers/filterHandlers";
import React from "react";

import {
  areFiltersApplied,
  deleteFilterTab,
  getActiveFilters,
  getFilterOpts,
  getFilterQueryParam,
  getFilterTabs,
  getFilterVariables,
  saveFilterTab
} from "./filters";

interface CheckoutListProps {
  params: CheckoutListUrlQueryParams;
  // params?: any;
}

export const CheckoutList: React.FC<CheckoutListProps> = ({ params }) => {
  const paginate = usePaginator();
  const navigate = useNavigator();
  const shop = useShop();
  const { updateListSettings, settings } = useListSettings(
    ListViews.ORDER_LIST
  );
  const paginationState = createPaginationState(settings.rowNumber, params);

  const queryVariables: CheckoutListQueryVariables = React.useMemo(() => {
    const filterVariables = getFilterVariables(paginationState, params);
    return filterVariables;
  }, [params, settings.rowNumber]);

  const currencySymbol = maybe(() => shop.defaultCurrency, "INR");
  const tabs = getFilterTabs();

  const currentTab =
    params.activeTab === undefined
      ? areFiltersApplied(params)
        ? tabs.length + 1
        : 0
      : parseInt(params.activeTab, 0);

  const [
    changeFilters,
    resetFilters,
    handleSearchChange
  ] = createFilterHandlers({
    createUrl: checkoutListUrl,
    getFilterQueryParam,
    navigate,
    params
  });

  const [openModal, closeModal] = createDialogActionHandlers<
    CheckoutListUrlDialog,
    CheckoutListUrlQueryParams
  >(navigate, checkoutListUrl, params);

  const handleTabChange = (tab: number) =>
    navigate(
      checkoutListUrl({
        activeTab: tab.toString(),
        ...getFilterTabs()[tab - 1].data
      })
    );

  const handleFilterTabDelete = () => {
    deleteFilterTab(currentTab);
    navigate(checkoutListUrl());
  };

  const handleFilterTabSave = (data: SaveFilterTabDialogFormData) => {
    saveFilterTab(data.name, getActiveFilters(params));
    handleTabChange(tabs.length + 1);
  };

  const { data, loading } = useCheckoutListQuery({
    displayLoader: true,
    variables: queryVariables
  });
  const { loadNextPage, loadPreviousPage, pageInfo } = paginate(
    maybe(() => data.filterCheckouts.pageInfo),
    paginationState,
    params
  );

  const createCheckout = () => {
    // ToDo
    // create a createChecout mutation and get this method (Mutation) from there
  };

  return (
    <>
      <CheckoutListPage
        checkouts={maybe(() =>
          data.filterCheckouts.edges
            .filter(
              edge => edge.node.email && !edge.node.email.includes("@dummy.com")
            )
            .map(edge => edge.node)
        )}
        disabled={loading}
        onNextPage={loadNextPage}
        onPreviousPage={loadPreviousPage}
        pageInfo={pageInfo}
        onAdd={createCheckout}
        onRowClick={token => () => navigate(checkoutUrl(token))}
        settings={settings}
        onUpdateListSettings={updateListSettings}
        currencySymbol={currencySymbol}
        currentTab={currentTab}
        filterOpts={getFilterOpts(params)}
        initialSearch={params.email || ""}
        onAll={resetFilters}
        onFilterChange={changeFilters}
        onSearchChange={handleSearchChange}
        onTabChange={handleTabChange}
        onTabDelete={() => openModal("delete-search")}
        onTabSave={() => openModal("save-search")}
        tabs={getFilterTabs().map(tab => tab.name)}
      />

      <SaveFilterTabDialog
        open={params.action === "save-search"}
        confirmButtonState="default"
        onClose={closeModal}
        onSubmit={handleFilterTabSave}
      />
      <DeleteFilterTabDialog
        open={params.action === "delete-search"}
        confirmButtonState="default"
        onClose={closeModal}
        onSubmit={handleFilterTabDelete}
        tabName={getStringOrPlaceholder(tabs[currentTab - 1]?.name)}
      />
    </>
  );
};
export default CheckoutList;
export const MemoizedCheckoutList = React.memo(CheckoutList);
