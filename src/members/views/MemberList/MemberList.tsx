import IconButton from "@material-ui/core/IconButton";
import DeleteIcon from "@material-ui/icons/Delete";
import useBulkActions from "@saleor/hooks/useBulkActions";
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
import React, { useState } from "react";
import MemberListPage from "../../components/MemberListPage";
import {
  memberListUrl,
  CustomerListUrlDialog,
  CustomerListUrlQueryParams,
  memberAddUrl
  // customerUrl
} from "../../urls";
import {
  areFiltersApplied,
  getFilterOpts,
  getFilterQueryParam,
  getFilterTabs,
  getFilterVariables
} from "./filters";
import { getSortQueryVariables } from "./sort";
import { useCustomerListQuery } from "../../../customers/queries";
import { usePluginDetailQuery } from "../../../plugins/queries";
import ActionDialog from "@saleor/components/ActionDialog";
import DialogContentText from "@material-ui/core/DialogContentText";
import { FormattedMessage, useIntl } from "react-intl";
import { useRemoveTags } from "../../../components/Tags/mutation";
import useNotifier from "../../../hooks/useNotifier";

interface MemberListProps {
  params: CustomerListUrlQueryParams;
}

export const MemberList: React.FC<MemberListProps> = ({ params }) => {
  const { data: pluginData } = usePluginDetailQuery({
    displayLoader: true,
    variables: { id: "plugin.membership" }
  });
  const intl = useIntl();
  const notify = useNotifier();
  const initialTag =
    pluginData?.plugin?.configuration?.find(x => x.name === "membership_tag")
      .value || "";
  const isTagActive = pluginData?.plugin?.active
  const navigate = useNavigator();
  const paginate = usePaginator();
  const [isLoading, setIsLoading] = useState(false);
  const {
    isSelected,
    listElements,
    reset,
    toggle,
    toggleAll
  } = useBulkActions();
  const { updateListSettings, settings } = useListSettings(
    ListViews.CUSTOMER_LIST
  );
  const shop = useShop();

  const paginationState = createPaginationState(settings.rowNumber, params);
  const queryVariables = React.useMemo(
    () => ({
      ...paginationState,
      filter: initialTag
        ? {
          tags: {
            filterType: "AND",
            tagsList: [initialTag]
          }
        }
        : getFilterVariables(params),
      sort: getSortQueryVariables(params)
    }),
    [params, settings.rowNumber]
  );
  const { data, loading, refetch } = useCustomerListQuery({
    displayLoader: true,
    variables: queryVariables
  });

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
    cleanupFn: reset,
    createUrl: memberListUrl,
    getFilterQueryParam,
    navigate,
    params
  });

  const [removeMember, removeMemberOpts] = useRemoveTags({
    onCompleted: (data: any) => {
      const response = data?.removeTags;
      if (response?.tagErrors?.length) {
        notify({
          status: "error",
          text: response?.message
        });
      } else {
        closeModal();
        refetch();
        notify({
          status: "success",
          text: "Member removed successfully"
        });
      }
    }
  })

  const [openModal, closeModal] = createDialogActionHandlers<
    CustomerListUrlDialog,
    CustomerListUrlQueryParams
  >(navigate, memberListUrl, params);

  const handleTabChange = (tab: number) => {
    reset();
    navigate(
      memberListUrl({
        activeTab: tab.toString(),
        ...getFilterTabs()[tab - 1].data
      })
    );
  };

  // const handleTabDelete = () => {
  //   deleteFilterTab(currentTab);
  //   reset();
  //   navigate(memberListUrl());
  // };

  // const handleTabSave = (data: SaveFilterTabDialogFormData) => {
  //   saveFilterTab(data.name, getActiveFilters(params));
  //   handleTabChange(tabs.length + 1);
  // };

  const { loadNextPage, loadPreviousPage, pageInfo } = paginate(
    maybe(() => data.customers.pageInfo),
    paginationState,
    params
  );

  const handleSort = createSortHandler(navigate, memberListUrl, params);
  const currencySymbol = maybe(() => shop.defaultCurrency, "USD");

  return (
    <>
      <MemberListPage
        currencySymbol={currencySymbol}
        currentTab={currentTab}
        filterOpts={getFilterOpts(params)}
        initialSearch={params.query || ""}
        onSearchChange={handleSearchChange}
        onFilterChange={changeFilters}
        onAll={resetFilters}
        onTabChange={handleTabChange}
        onTabDelete={() => openModal("delete-search")}
        onTabSave={() => openModal("save-search")}
        tabs={tabs.map(tab => tab.name)}
        customers={maybe(() => data.customers.edges.map(edge => edge.node))}
        settings={settings}
        disabled={loading}
        pageInfo={pageInfo}
        onAdd={() => navigate(memberAddUrl)}
        onNextPage={loadNextPage}
        onPreviousPage={loadPreviousPage}
        onUpdateListSettings={updateListSettings}
        // onRowClick={id => () => navigate(customerUrl(id))}
        onSort={handleSort}
        toolbar={
          <IconButton
            color="primary"
            onClick={() =>
              openModal("remove", {
                ids: listElements
              })
            }
          >
            <DeleteIcon />
          </IconButton>
        }
        onDeleteMember={(id: string) => {
          openModal("remove", {
            ids: id
          })
        }}
        isChecked={isSelected}
        selected={listElements.length}
        sort={getSortParams(params)}
        toggle={toggle}
        toggleAll={toggleAll}
        // uploadWalletData={handleUpdateWalletUpload}
        isLoading={isLoading}
        setIsLoading={setIsLoading}
        onExport={() => openModal("export")}
        hideFilter={true}
      />
      <ActionDialog
        confirmButtonState={removeMemberOpts.status}
        onClose={closeModal}
        onConfirm={() => {
          if (isTagActive) {
            removeMember({
              variables: {
                id: params?.ids,
                tags: [initialTag]
              }
            })
          } else {
            notify({
              status: "error",
              text: "membership plugin is off"
            });
            closeModal();
          }
        }
        }
        open={params.action === "remove"}
        title={intl.formatMessage({
          defaultMessage: "Delete member",
          description: "dialog title",
          id: "delete_member"
        })}
        variant="delete"
      >
        <DialogContentText>
          <FormattedMessage
            defaultMessage="Are you sure you want to delete this member?"
            id="warning"
          />
        </DialogContentText>
      </ActionDialog>
      {/* <SaveFilterTabDialog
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
      /> */}
    </>
  );
};
export default MemberList;
