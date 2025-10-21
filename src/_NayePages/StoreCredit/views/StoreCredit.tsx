import AppHeader from "@saleor/components/AppHeader";
import Container from "@saleor/components/Container";
// import Metadata from "@saleor/components/Metadata";
import PageHeader from "@saleor/components/PageHeader";
// import SaveButtonBar from "@saleor/components/SaveButtonBar";
import useNavigator from "@saleor/hooks/useNavigator";
import createDialogActionHandlers from "@saleor/utils/handlers/dialogActionHandlers";
import createFilterHandlers from "@saleor/utils/handlers/filterHandlers";
import { sectionNames } from "@saleor/intl";
import { parseJwt } from "@saleor/auth/utils";
import { stringify as stringifyQs } from "qs";
import ActionDialog from "@saleor/components/ActionDialog";
import DeleteFilterTabDialog from "@saleor/components/DeleteFilterTabDialog";
import SaveFilterTabDialog, {
  SaveFilterTabDialogFormData
} from "@saleor/components/SaveFilterTabDialog";
import React from "react";
import { useIntl } from "react-intl";
import {
  customerAddUrl,
  customerListUrl,
  CustomerListUrlDialog,
  CustomerListUrlQueryParams,
  customerUrl
} from "../../../customers/urls";

// import { useShopMeta } from "../queries";
import { StoreCreditListUrlDialog, StoreCreditListUrlQueryParams, StoreCreditUrlQueryParams, storeCreditListUrl, storeCreditUrl } from "../urls";
// import StandardCampaign from "../component/StandardCampaign/StandardCampaign";
import StoreCreditPage from "../component/StoreCreditPage/StoreCreditPage";
// import { areFiltersApplied, getFilterOpts } from "../../customers/views/CustomerList/filters";

import { maybe } from "../../../misc";
import useShop from "@saleor/hooks/useShop";
import { ListViews } from "@saleor/types";

import { areFiltersApplied, deleteFilterTab, getActiveFilters, getFilterOpts, getFilterQueryParam, getFilterTabs, getFilterVariables, saveFilterTab } from "./filters";
import useBulkActions from "@saleor/hooks/useBulkActions";
import { useStoreCreditWallet } from "../queries";
// import { ListViews } from "../../types";
import useListSettings from "@saleor/hooks/useListSettings";
import usePaginator, {
  createPaginationState
} from "@saleor/hooks/usePaginator";
import { useCustomerListQuery,useCustomerWallet } from "../../../customers/queries";


interface StoreCreditProps {
  params: StoreCreditUrlQueryParams;
}

export const StoreCreditComponent: React.FC<StoreCreditProps> = ({ params }) => {
  const intl = useIntl();
  const shop = useShop();

  const navigate = useNavigator();
  // const [
  //   updateMetadataV2,
  //   { called: metaCalled, loading: metaLoading, data: metaData }
  // ] = useMetadataUpdateV2({});
  // const { data } = useShopMeta({
  //   displayLoader: true
  // });
  // const d = {
  //   id: "",
  //   metadata: [],
  //   privateMetadata: []
  // };
  // const { id, metadata, privateMetadata } = maybe(
  //   () => data.shopmeta.edges[0].node,
  //   d
  // );

  // const [
  //   updatePrivateMetadataV2,
  //   {
  //     called: privateMetaCalled,
  //     loading: privateMetaLoading,
  //     data: privateMetaData
  //   }
  // ] = usePrivateMetadataUpdateV2({});

  // const handleSubmit = createMetadataUpdateHandlerV2(
  //   {
  //     id,
  //     metadata,
  //     privateMetadata
  //   },
  //   () => Promise.resolve([]),
  //   variables =>
  //     updateMetadataV2({
  //       variables: {
  //         keysToDelete: variables.keysToDelete,
  //         id,
  //         input: variables.input
  //           .filter(item => item.value !== "")
  //           .map(item => ({ key: item.key, value: item.value }))
  //         // [
  //         //   { key: variables.input[0].key, value: variables.input[0].value }
  //         // ],
  //       }
  //     }),
  //   variables =>
  //     updatePrivateMetadataV2({
  //       variables: {
  //         keysToDelete: variables.keysToDelete,
  //         id,
  //         input: variables.input
  //           .filter(item => item.value !== "")
  //           .map(item => ({ key: item.key, value: item.value }))
  //       }
  //     })
  // );
  // // const props = useShopMetaForm({ metadata, privateMetadata }, handleSubmit);
  const {
    isSelected,
    listElements,
    reset,
    toggle,
    toggleAll
  } = useBulkActions();
  const [
    changeFilters,
    resetFilters,
    handleSearchChange
  ] = createFilterHandlers({
    cleanupFn: reset,
    createUrl: storeCreditListUrl,
    getFilterQueryParam,
    navigate,
    params
  });

  const tabs = getFilterTabs();
  const paginate = usePaginator();
  const currentTab =
    params.activeTab === undefined
      ? areFiltersApplied(params)
        ? tabs.length + 1
        : 0
      : parseInt(params.activeTab, 0);

  const handleBack = () => navigate("/");

  // const formTransitionState = getMutationState(
  //   metaCalled || privateMetaCalled,
  //   metaLoading || privateMetaLoading,
  //   maybe(() => metaData?.updateMetadataV2.errors),
  //   maybe(() => metaData?.deleteMetadataV2.errors),
  //   maybe(() => privateMetaData?.deletePrivateMetadataV2.errors),
  //   maybe(() => privateMetaData?.updatePrivateMetadataV2.errors)
  // );
  // const disableFormSave = metaLoading || privateMetaLoading;
  const currencySymbol = maybe(() => shop.defaultCurrency, "USD");
  const handleTabChange = (tab: number) => {
    reset();
    navigate(
      storeCreditListUrl({
        activeTab: tab.toString(),
        ...getFilterTabs()[tab - 1].data
      })
    );
  };
  const { updateListSettings, settings } = useListSettings(
    ListViews.ORDER_LIST
  );
  const paginationState = createPaginationState(settings.rowNumber, params);
  const queryVariables = React.useMemo(
    () => ({
      ...paginationState,
      filter: getFilterVariables(params),
      // sort: getSortQueryVariables(params)
    }),
    [settings.rowNumber, params]
  );

  const { data, loading, refetch, error } = useStoreCreditWallet({
    displayLoader: true,
    variables: queryVariables
  });
  const { loadNextPage, loadPreviousPage, pageInfo } = paginate(
    maybe(() => data.walletLogs.pageInfo),
    paginationState,
    params
  );
  // const handleTabDelete = () => {
  //   deleteFilterTab(currentTab);
  //   reset();
  //   navigate(storeCreditListUrl());
  // };

  const handleTabSave = (data: SaveFilterTabDialogFormData) => {
    saveFilterTab(data.name, getActiveFilters(params));
    handleTabChange(tabs.length + 1);
  };

  
  const [openModal, closeModal] = createDialogActionHandlers<
    StoreCreditListUrlDialog,
    StoreCreditListUrlQueryParams
  >(navigate, storeCreditListUrl, params);
  const token = localStorage.getItem("auth");
  let CLIENT_ID = parseJwt(token)?.client_id
  return (
    <>
      <Container>
        <AppHeader onBack={handleBack}>
          {/* {intl.formatMessage(sectionNames.programFlow)} */}
          Transaction Logs
        </AppHeader>
        {/* <div style={{fontSize:"30px" , marginLeft:"10px"}}>StoreCredit</div> */}
        <StoreCreditPage
          //currencySymbol={currencySymbol}
          pageInfo={pageInfo}
          onNextPage={loadNextPage}
          onPreviousPage={loadPreviousPage}
          onUpdateListSettings={updateListSettings}
          settings={settings}
          currentTab={currentTab}
          filterOpts={getFilterOpts(params)}
          initialSearch={params.query || ""}
          onSearchChange={handleSearchChange}
          onFilterChange={changeFilters}
          onAll={resetFilters}
          onRowClick={id => () => navigate(customerUrl(id))}
          onTabChange={handleTabChange}
          onTabDelete={() => openModal("delete-search")}
          onTabSave={() => openModal("save-search")}
          tabs={tabs.map(tab => tab.name)}
          customers={maybe(() => data?.walletLogs?.edges?.map(user => user?.node))}
          totalCount={maybe(() => data?.walletLogs?.totalCount)}
        />
        {/* <form onSubmit={props.submitHandler}>
          <Metadata
            data={props.data}
            onChange={props.handlers.changeMetadata}
          />
        </form>
        <SaveButtonBar
          onCancel={handleBack}
          onSave={props.submitHandler}
          state={formTransitionState}
          disabled={disableFormSave || !props.hasChanged}
        /> */}

        <SaveFilterTabDialog
            // open={params.action === "save-search"}
            confirmButtonState="default"
            onClose={closeModal}
            onSubmit={handleTabSave}
          />
      </Container>
    </>
  );
};

StoreCreditComponent.displayName = "StoreCreditComponent";
export default StoreCreditComponent;
