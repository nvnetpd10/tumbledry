import React from "react";
import AdminLogPage from "../../components/AdminLogPage";
import { useAdminLoginListQuery } from "../../queries";
import useListSettings from "@saleor/hooks/useListSettings";
import { ListViews } from "@saleor/types";
import { maybe } from "@saleor/misc";
import { useIntl } from "react-intl";
import usePaginator, {
  createPaginationState
} from "@saleor/hooks/usePaginator";
import useBulkActions from "@saleor/hooks/useBulkActions";
import { AdminLogListUrlQueryParams } from "../../urls";
import { Container } from "@material-ui/core";
import PageHeader from "@saleor/components/PageHeader";
import { getSortUrlVariables } from "@saleor/utils/sort";
import { sectionNames } from "@saleor/intl";
import { getSortQueryVariables } from "./sort";
import {
  adminLogDetailsPath,
  AdminLogListUrlDialog,
  AdminLogListUrlFilters,
  AdminLogListUrlSortField,
  adminLogUrl
} from "../../url";
import useNavigator from "@saleor/hooks/useNavigator";
import { DEFAULT_INITIAL_PAGINATION_DATA } from "@saleor/config";
import createDialogActionHandlers from "@saleor/utils/handlers/dialogActionHandlers";
import {
  areFiltersApplied,
  deleteFilterTab,
  getActiveFilters,
  getFilterTabs,
  getFilterVariables,
  saveFilterTab
} from "./filters";
import SaveFilterTabDialog, {
  SaveFilterTabDialogFormData
} from "@saleor/components/SaveFilterTabDialog";
import DeleteFilterTabDialog from "@saleor/components/DeleteFilterTabDialog";
import { AdminLogListVariables } from "../../types/AdminLogList";

interface AdminLogProps {
  params: AdminLogListUrlQueryParams;
}

export const AdminLog: React.FC<AdminLogProps> = ({ params }) => {
  const { isSelected, listElements, reset, toggle, toggleAll } = useBulkActions(
    params.ids
  );
  const paginate = usePaginator();
  const navigate = useNavigator();
  const intl = useIntl();

  const { updateListSettings, settings } = useListSettings(
    ListViews.ADMIN_LOG_LIST
  );
  const paginationState = createPaginationState(settings?.rowNumber, params);

  const [openModal, closeModal] = createDialogActionHandlers<
    AdminLogListUrlDialog,
    AdminLogListUrlQueryParams
  >(navigate, adminLogUrl, params);

  const handleSort = (field: AdminLogListUrlSortField) =>
    navigate(
      adminLogUrl({
        ...params,
        ...getSortUrlVariables(field, params),
        ...DEFAULT_INITIAL_PAGINATION_DATA
      })
    );
  const filter = getFilterVariables(params);
  const sort = getSortQueryVariables(params);
  const queryVariables = React.useMemo<AdminLogListVariables>(
    () => ({
      ...paginationState,
      sort,
      filter
    }),
    [params, settings?.rowNumber]
  );

  const handleTabChange = (tab: number) => {
    reset();
    navigate(
      adminLogUrl({
        activeTab: tab.toString(),
        ...getFilterTabs()[tab - 1].data
      })
    );
  };

  const { data, loading } = useAdminLoginListQuery({
    displayLoader: true,
    variables: queryVariables
  });
  const { loadNextPage, loadPreviousPage, pageInfo } = paginate(
    maybe(() => data.apiCalls.pageInfo),
    paginationState,
    params
  );

  const tabs = getFilterTabs();

  const currentTab =
    params.activeTab === undefined
      ? areFiltersApplied(params)
        ? tabs.length + 1
        : 0
      : parseInt(params.activeTab, 0);

  const changeFilterField = (filter: AdminLogListUrlFilters) => {
    reset();
    navigate(
      adminLogUrl({
        ...getActiveFilters(params),
        ...filter,
        activeTab: undefined
      })
    );
  };

  const handleTabSave = (data: SaveFilterTabDialogFormData) => {
    saveFilterTab(data.name, getActiveFilters(params));
    handleTabChange(tabs.length + 1);
  };

  const handleTabDelete = () => {
    deleteFilterTab(currentTab);
    reset();
    navigate(adminLogUrl());
  };

  return (
    <>
      <Container>
        <PageHeader
          title={intl.formatMessage(sectionNames.adminLogs)}
        ></PageHeader>
      </Container>
      <AdminLogPage
        settings={settings}
        currentTab={currentTab}
        initialSearch={params.query || ""}
        sort={{
          asc: params.asc,
          sort: params.sort
        }}
        onAll={() => navigate(adminLogUrl())}
        onTabChange={handleTabChange}
        onSearchChange={query => changeFilterField({ query })}
        onTabDelete={() => openModal("delete-search")}
        onTabSave={() => openModal("save-search")}
        tabs={tabs.map(tab => tab.name)}
        onSort={handleSort}
        disabled={loading}
        apiCalls={maybe(() => data.apiCalls.edges.map(edge => edge.node))}
        pageInfo={pageInfo}
        onPreviousPage={loadPreviousPage}
        onNextPage={loadNextPage}
        onUpdateListSettings={updateListSettings}
        isChecked={isSelected}
        selected={listElements.length}
        toggle={toggle}
        toggleAll={toggleAll}
        showSearchBar={true}
        onRowClick={id => () => navigate(adminLogDetailsPath(id))}
      />

      <SaveFilterTabDialog
        open={params.action === "save-search"}
        confirmButtonState="default"
        onClose={closeModal}
        onSubmit={handleTabSave}
      />
      <DeleteFilterTabDialog
        open={params.action === "delete-search"}
        confirmButtonState="default"
        onClose={closeModal}
        onSubmit={handleTabDelete}
        tabName={maybe(() => tabs[currentTab - 1].name, "...")}
      />
    </>
  );
};

AdminLog.displayName = "AdminLog";
export default AdminLog;
