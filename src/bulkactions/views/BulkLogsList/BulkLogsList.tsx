import DeleteFilterTabDialog from "@saleor/components/DeleteFilterTabDialog";
import SaveFilterTabDialog, {
  SaveFilterTabDialogFormData
} from "@saleor/components/SaveFilterTabDialog";
import useListSettings from "@saleor/hooks/useListSettings";
import useNavigator from "@saleor/hooks/useNavigator";
import usePaginator, {
  createPaginationState
} from "@saleor/hooks/usePaginator";
import { getStringOrPlaceholder, maybe } from "@saleor/misc";
import { ListViews } from "@saleor/types";
import createDialogActionHandlers from "@saleor/utils/handlers/dialogActionHandlers";
import createFilterHandlers from "@saleor/utils/handlers/filterHandlers";
import React from "react";
import { useBulkLogsListQuery } from "../../queries";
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
import BulkLogsListPage from "../../components/BulkLogsListPage";
import {
  bulkLogsListUrl,
  BulkLogsListUrlDialog,
  BulkLogsListUrlQueryParams,
  BulkLogsListUrlSortField
} from "../../urls";
import { getSortUrlVariables } from "@saleor/utils/sort";
import { getSortQueryVariables } from "./sort";
import { DEFAULT_INITIAL_PAGINATION_DATA } from "../../../config";

interface BulkLogsListProps {
  params: BulkLogsListUrlQueryParams;
}

export const BulkLogsList: React.FC<BulkLogsListProps> = ({ params }) => {
  const paginate = usePaginator();
  const navigate = useNavigator();

  const { updateListSettings, settings } = useListSettings(
    ListViews.BULK_LOGS_LIST
  );
  const paginationState = createPaginationState(settings?.rowNumber, params);
  const filter = getFilterVariables(params);
  const sort = getSortQueryVariables(params); // getting sort query variables from Sort

  const queryVariables = React.useMemo(
    () => ({
      ...paginationState,
      filter,
      sort // sort field
    }),
    [params, settings?.rowNumber]
  );

  const tabs = getFilterTabs();

  const currentTab =
    params?.activeTab === undefined
      ? areFiltersApplied(params)
        ? tabs.length + 1
        : 0
      : parseInt(params?.activeTab, 0);

  const [
    changeFilters,
    resetFilters,
    handleSearchChange
  ] = createFilterHandlers({
    createUrl: bulkLogsListUrl,
    getFilterQueryParam,
    navigate,
    params
  });

  const [openModal, closeModal] = createDialogActionHandlers<
    BulkLogsListUrlDialog,
    BulkLogsListUrlQueryParams
  >(navigate, bulkLogsListUrl, params);

  const handleTabChange = (tab: number) =>
    navigate(
      bulkLogsListUrl({
        activeTab: tab.toString(),
        ...getFilterTabs()[tab - 1].data
      })
    );

  const handleFilterTabDelete = () => {
    deleteFilterTab(currentTab);
    navigate(bulkLogsListUrl());
  };

  const handleFilterTabSave = (data: SaveFilterTabDialogFormData) => {
    saveFilterTab(data.name, getActiveFilters(params));
    handleTabChange(tabs.length + 1);
  };

  const { data, loading } = useBulkLogsListQuery({
    displayLoader: true,
    variables: queryVariables
  });

  const { loadNextPage, loadPreviousPage, pageInfo } = paginate(
    maybe(() => data.bulkAction.pageInfo),
    paginationState,
    params
  );

  const handleSort = (
    field: BulkLogsListUrlSortField // function to handle sorting on clicking field
  ) =>
    navigate(
      bulkLogsListUrl({
        ...params,
        ...getSortUrlVariables(field, params),
        ...DEFAULT_INITIAL_PAGINATION_DATA
      })
    );

  return (
    <>
      <BulkLogsListPage
        bulkLogs={maybe(() => data.bulkAction.edges.map(edge => edge.node))}
        disabled={loading}
        onNextPage={loadNextPage}
        onPreviousPage={loadPreviousPage}
        pageInfo={pageInfo}
        onAdd={() => {}}
        sort={{
          asc: params?.asc,
          sort: params?.sort
        }}
        onSort={handleSort}
        // onRowClick={}
        settings={settings}
        onUpdateListSettings={updateListSettings}
        // currencySymbol={currencySymbol}
        currentTab={currentTab}
        filterOpts={getFilterOpts(params)}
        initialSearch={params.query || ""}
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
export default BulkLogsList;
