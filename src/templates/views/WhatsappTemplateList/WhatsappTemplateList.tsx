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
import WhatsappTemplateListPage from "../../components/WhatsappTemplateListPage";
import { useWhatsappTemplateListQuery } from "../../queries";
import {whatsapptemplateListUrl,WhatsappTemplateListUrlDialog,WhatsappTemplateListUrlQueryParams, whatsappTemplateUrl } from "../../urls";
// import TemplateListPage from "../../components/Template
import { getSortQueryVariables } from "../WhatsappTemplateList/sort";
import {areFiltersApplied, deleteFilterTab, getActiveFilters, getFilterOpts ,getFilterQueryParam,getFilterTabs, getFilterVariables,saveFilterTab } from "./filter";
interface WhatsappTemplateListProps {
    params: WhatsappTemplateListUrlQueryParams;
  }
  
  export const WhatsappTemplateList: React.FC<WhatsappTemplateListProps> = ({ params }) => {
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

    const { data, loading } = useWhatsappTemplateListQuery({
      displayLoader: true,
      variables: queryVariables
    });  
    const { loadNextPage, loadPreviousPage, pageInfo } = paginate(
      maybe(() => data.whatsappTemplates.pageInfo),
      paginationState,
      params
    );
    const handleSort = createSortHandler(navigate, whatsapptemplateListUrl, params);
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
    createUrl: whatsapptemplateListUrl,
    getFilterQueryParam,
    navigate,
    params
  });
  const handleTabChange = (tab: number) =>
  navigate(
    whatsapptemplateListUrl({
      activeTab: tab.toString(),
      ...getFilterTabs()[tab - 1].data
    })
  );

  const handleFilterTabDelete = () => {
    deleteFilterTab(currentTab);
    navigate(whatsapptemplateListUrl());
  };
  
  const handleFilterTabSave = (data: SaveFilterTabDialogFormData) => {
    saveFilterTab(data.name, getActiveFilters(params));
    handleTabChange(tabs.length + 1);
  };

  const [openModal, closeModal] = createDialogActionHandlers<
  WhatsappTemplateListUrlDialog,
  WhatsappTemplateListUrlQueryParams
>(navigate, whatsapptemplateListUrl, params);
const {clientId, encodedClientId }=getClientFromToken();
return (
  <>
    <WhatsappTemplateListPage
      whatsapptemplateList={clientId ? maybe(() =>
        data.whatsappTemplates.edges.map(edge => edge.node)) 
       : []}
      totalCount={maybe(() => data.whatsappTemplates.totalCount)}
      disabled={loading}
      sort={getSortParams(params)}
      onSort={handleSort}
      onNextPage={loadNextPage}
      onPreviousPage={loadPreviousPage}
      pageInfo={pageInfo}
      onAdd={() => navigate(whatsappTemplateUrl)}
      settings={settings}
      onUpdateListSettings={updateListSettings}
      currencySymbol={currencySymbol}
      onRowClick={id => () => navigate(whatsappTemplateUrl(id))}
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

export default WhatsappTemplateList;
