import { parseJwt } from "@saleor/auth/utils";
import DeleteFilterTabDialog from "@saleor/components/DeleteFilterTabDialog";
import { IFilterElement } from "@saleor/components/Filter";
import SaveFilterTabDialog, {
  SaveFilterTabDialogFormData
} from "@saleor/components/SaveFilterTabDialog";
import  getClientFromToken from "@saleor/hooks/clientFromLocalStorage"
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
import SmsTemplateListPage from "../../components/SmsTemplateListPage";
import { useSmsTemplateListQuery } from "../../queries";
import {smstemplateListUrl,SmsTemplateListUrlDialog,SmsListUrlQueryParams, smsTemplateUrl } from "../../urls";
// import TemplateListPage from "../../components/Template
import { getSortQueryVariables } from "../SmsTemplateList/sort";
import {areFiltersApplied, deleteFilterTab, getActiveFilters, getFilterOpts ,getFilterQueryParam,getFilterTabs, getFilterVariables,saveFilterTab } from "./filter";
interface SmsTemplateListProps {
    params: SmsListUrlQueryParams;
  }
  
  export const SmsTemplateList: React.FC<SmsTemplateListProps> = ({ params }) => {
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

    const { data, loading } = useSmsTemplateListQuery({
      displayLoader: true,
      variables: queryVariables
    });  
    const { loadNextPage, loadPreviousPage, pageInfo } = paginate(
      maybe(() => data.smsTemplates.pageInfo),
      paginationState,
      params
    );
    const handleSort = createSortHandler(navigate, smstemplateListUrl, params);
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
    createUrl: smstemplateListUrl,
    getFilterQueryParam,
    navigate,
    params
  });
  const handleTabChange = (tab: number) =>
  navigate(
    smstemplateListUrl({
      activeTab: tab.toString(),
      ...getFilterTabs()[tab - 1].data
    })
  );

  const handleFilterTabDelete = () => {
    deleteFilterTab(currentTab);
    navigate(smstemplateListUrl());
  };
  
  const handleFilterTabSave = (data: SaveFilterTabDialogFormData) => {
    saveFilterTab(data.name, getActiveFilters(params));
    handleTabChange(tabs.length + 1);
  };

  const [openModal, closeModal] = createDialogActionHandlers<
  SmsTemplateListUrlDialog,
  SmsListUrlQueryParams
>(navigate, smstemplateListUrl, params);
const {clientId, encodedClientId }=getClientFromToken();
return (
  <>
    <SmsTemplateListPage
      smstemplateList={clientId ? maybe(() =>
        data.smsTemplates.edges.map(edge => edge.node)) 
       : []}
      totalCount={maybe(() => data.smsTemplates.totalCount)}
      disabled={loading}
      sort={getSortParams(params)}
      onSort={handleSort}
      onNextPage={loadNextPage}
      onPreviousPage={loadPreviousPage}
      pageInfo={pageInfo}
      onAdd={() => navigate(smsTemplateUrl)}
      settings={settings}
      onUpdateListSettings={updateListSettings}
      currencySymbol={currencySymbol}
      onRowClick={id => () => navigate(smsTemplateUrl(id))}
      filterOpts={getFilterOpts(params)}
      currentTab={currentTab}
      initialSearch={params.isEnabled || ""}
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
}

export default SmsTemplateList;
