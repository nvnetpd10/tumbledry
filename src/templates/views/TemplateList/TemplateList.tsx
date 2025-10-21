import { parseJwt } from "@saleor/auth/utils";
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
import { maybe } from "@saleor/misc";
import { ListViews } from "@saleor/types";
import createDialogActionHandlers from "@saleor/utils/handlers/dialogActionHandlers";
import createFilterHandlers from "@saleor/utils/handlers/filterHandlers";
import createSortHandler from "@saleor/utils/handlers/sortHandler";
import { getSortParams } from "@saleor/utils/sort";
import React from "react";

import { getStringOrPlaceholder } from "../../../misc";
import TemplateListPage from "../../components/TemplateListPage";
import { useTemplateListQuery } from "../../queries";
import {
  templateAddUrl,
  templateListUrl,
  TemplateListUrlDialog,
  TemplateListUrlQueryParams,
  templateUrl
} from "../../urls";
import { areFiltersApplied, deleteFilterTab, getActiveFilters, getFilterOpts, getFilterQueryParam, getFilterTabs, getFilterVariables, saveFilterTab } from "./filters";
import { getSortQueryVariables } from "./sort";

  interface TemplateListProps {
    params: TemplateListUrlQueryParams;
  }

export const TemplateList: React.FC<TemplateListProps> = ({ params }) => {
  const paginate = usePaginator();
  const navigate = useNavigator();
  const shop = useShop();
  const { updateListSettings, settings } = useListSettings(
    ListViews.TEMPLATE_LIST
  );
  const paginationState = createPaginationState(settings?.rowNumber, params);
  const sort = getSortQueryVariables(params);
  const filter = getFilterVariables(params);

  const queryVariables = React.useMemo(
    () => ({
      ...paginationState,
      sort,
      filter
    }),
    [params, settings?.rowNumber]
  );

  const currencySymbol = maybe(() => shop.defaultCurrency, "INR");

  const { data, loading } = useTemplateListQuery({
    displayLoader: true,
    variables: queryVariables
  });
  const { loadNextPage, loadPreviousPage, pageInfo } = paginate(
    maybe(() => data.emailTemplates.pageInfo),
    paginationState,
    params
  );
  console.log("data",data)
  const handleSort = createSortHandler(navigate, templateListUrl, params);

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
    createUrl: templateListUrl,
    getFilterQueryParam,
    navigate,
    params
  });

  const handleTabChange = (tab: number) =>
    navigate(
      templateListUrl({
        activeTab: tab.toString(),
        ...getFilterTabs()[tab - 1].data
      })
    );

  const handleFilterTabDelete = () => {
    deleteFilterTab(currentTab);
    navigate(templateListUrl());
  };

  const handleFilterTabSave = (data: SaveFilterTabDialogFormData) => {
    saveFilterTab(data.name, getActiveFilters(params));
    handleTabChange(tabs.length + 1);
  };

  const [openModal, closeModal] = createDialogActionHandlers<
    TemplateListUrlDialog,
    TemplateListUrlQueryParams
  >(navigate, templateListUrl, params);
  const token = localStorage.getItem("auth");
  const CLIENT_ID = parseJwt(token)?.client_id
  console.log("template client",CLIENT_ID)
  return (
    <>
      <TemplateListPage
        templateList={CLIENT_ID ? maybe(() =>
          data.emailTemplates.edges.map(edge => edge.node)) 
         : []}
        totalCount={maybe(() => data.emailTemplates.totalCount)}
        disabled={loading}
        sort={getSortParams(params)}
        onSort={handleSort}
        onNextPage={loadNextPage}
        onPreviousPage={loadPreviousPage}
        pageInfo={pageInfo}
        onAdd={() => navigate(templateAddUrl)}
        settings={settings}
        onUpdateListSettings={updateListSettings}
        currencySymbol={currencySymbol}
        onRowClick={id => () => navigate(templateUrl(id))}
        filterOpts={getFilterOpts(params)}
        currentTab={currentTab}
        initialSearch={params.sender || ""}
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
export default TemplateList;
