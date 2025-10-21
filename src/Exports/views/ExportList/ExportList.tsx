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
import createSortHandler from "@saleor/utils/handlers/sortHandler";
import { getSortParams } from "@saleor/utils/sort";
import React from "react";

import ExportListPage from "../../components/ExportListPage";
import { useExportListQuery } from "../../queries";
import {
  // exportUrl,
  ExportDialog,
  exportListUrl,
  ExportQueryParams
} from "../../urls";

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

interface ArchiveListProps {
  params: ExportQueryParams;
  // params?: any;
}

export const ExportList: React.FC<ArchiveListProps> = ({ params }) => {
  const paginate = usePaginator();
  const navigate = useNavigator();
  const shop = useShop();
  const { updateListSettings, settings } = useListSettings(
    ListViews.EXPORT_LIST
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
    createUrl: exportListUrl,
    getFilterQueryParam,
    navigate,
    params
  });

  const [openModal, closeModal] = createDialogActionHandlers<
    ExportDialog,
    ExportQueryParams
  >(navigate, exportListUrl, params);

  const handleTabChange = (tab: number) =>
    navigate(
      exportListUrl({
        activeTab: tab.toString(),
        ...getFilterTabs()[tab - 1].data
      })
    );

  const handleFilterTabDelete = () => {
    deleteFilterTab(currentTab);
    navigate(exportListUrl());
  };

  const handleFilterTabSave = (data: SaveFilterTabDialogFormData) => {
    saveFilterTab(data.name, getActiveFilters(params));
    handleTabChange(tabs.length + 1);
  };

  const { data, loading } = useExportListQuery({
    displayLoader: true,
    variables: queryVariables
  });
  const { loadNextPage, loadPreviousPage, pageInfo } = paginate(
    maybe(() => data.exportFiles.pageInfo),
    paginationState,
    params
  );
  const handleSort = createSortHandler(navigate, exportListUrl, params);

  const createCheckout = () => {
    // ToDo
    // create a createChecout mutation and get this method (Mutation) from there
  };

  return (
    <>
      <ExportListPage
        exportList={maybe(() => data.exportFiles.edges.map(edge => edge.node))}
        totalCount={maybe(() => data.exportFiles.totalCount)}
        disabled={loading}
        sort={getSortParams(params)}
        onSort={handleSort}
        onNextPage={loadNextPage}
        onPreviousPage={loadPreviousPage}
        pageInfo={pageInfo}
        onAdd={createCheckout}
        // onRowClick={id => () => navigate(exportUrl(id))}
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
        showFilterTab={false}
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
export default ExportList;
