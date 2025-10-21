import ArchiveListPage from "../../components/ArchiveListPage";
import { useArchiveListQuery } from "../../queries";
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
  archiveListUrl,
  ArchiveQueryParams,
  archiveUrl,
  ArchiveDialog
} from "../../urls";

import createSortHandler from "@saleor/utils/handlers/sortHandler";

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
import { getSortQueryVariables } from "./sort";
import { getSortParams } from "@saleor/utils/sort";

interface ArchiveListProps {
  params: ArchiveQueryParams;
}

export const ArchiveList: React.FC<ArchiveListProps> = ({ params }) => {
  const paginate = usePaginator();
  const navigate = useNavigator();
  const shop = useShop();
  const { updateListSettings, settings } = useListSettings(
    ListViews.ORDER_LIST
  );
  const paginationState = createPaginationState(settings?.rowNumber, params);
  const filter = getFilterVariables(params);
  const sort = getSortQueryVariables(params);

  const queryVariables = React.useMemo(
    () => ({
      ...paginationState,
      filter,
      sort
    }),
    [params, settings?.rowNumber]
  );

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
    createUrl: archiveListUrl,
    getFilterQueryParam,
    navigate,
    params
  });

  const [openModal, closeModal] = createDialogActionHandlers<
    ArchiveDialog,
    ArchiveQueryParams
  >(navigate, archiveListUrl, params);

  const handleTabChange = (tab: number) =>
    navigate(
      archiveListUrl({
        activeTab: tab.toString(),
        ...getFilterTabs()[tab - 1].data
      })
    );

  const handleFilterTabDelete = () => {
    deleteFilterTab(currentTab);
    navigate(archiveListUrl());
  };

  const handleFilterTabSave = (data: SaveFilterTabDialogFormData) => {
    saveFilterTab(data.name, getActiveFilters(params));
    handleTabChange(tabs.length + 1);
  };

  const { data, loading } = useArchiveListQuery({
    displayLoader: true,
    variables: queryVariables
  });
  const { loadNextPage, loadPreviousPage, pageInfo } = paginate(
    maybe(() => data.archiveOrders.pageInfo),
    paginationState,
    params
  );
  const handleSort = createSortHandler(navigate, archiveListUrl, params);

  const createCheckout = () => {
    // ToDo
    // create a createChecout mutation and get this method (Mutation) from there
  };

  return (
    <>
      <ArchiveListPage
        archives={maybe(() =>
          data.archiveOrders.edges
            // .filter(
            //   edge => edge.node.email && !edge.node.email.includes("@dummy.com")
            // )
            .map(edge => edge.node)
        )}
        disabled={loading}
        sort={getSortParams(params)}
        onSort={handleSort}
        onNextPage={loadNextPage}
        onPreviousPage={loadPreviousPage}
        pageInfo={pageInfo}
        onAdd={createCheckout}
        onRowClick={id => () => navigate(archiveUrl(id))}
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
export default ArchiveList;
