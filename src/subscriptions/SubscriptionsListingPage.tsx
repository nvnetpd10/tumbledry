import Card from "@material-ui/core/Card";
import Container from "@saleor/components/Container";
import DeleteFilterTabDialog from "@saleor/components/DeleteFilterTabDialog";
import PageHeader from "@saleor/components/PageHeader";
import SaveFilterTabDialog, {
  SaveFilterTabDialogFormData
} from "@saleor/components/SaveFilterTabDialog";
import useBulkActions from "@saleor/hooks/useBulkActions";
import useNavigator from "@saleor/hooks/useNavigator";
import { sectionNames } from "@saleor/intl";
import { getStringOrPlaceholder } from "@saleor/misc";
import createDialogActionHandlers from "@saleor/utils/handlers/dialogActionHandlers";
import React from "react";
import { useIntl } from "react-intl";

import {
  areFiltersApplied,
  deleteFilterTab,
  getActiveFilters,
  getFilterTabs,
  saveFilterTab
} from "./filters";
import { FilterSubscriptions } from "./FilterSubscriptions";
import { SubscriptionsList } from "./SubscriptionsList";
import {
  subscriptionsListUrl,
  SubscriptionsListUrlDialog,
  SubscriptionsListUrlQueryParams
} from "./urls";

export interface ISubscriptions {
  params: SubscriptionsListUrlQueryParams;
}

export interface IAdditionalFilterProps {
  handleSearchSave: () => void;
  handleSearchDelete: () => void;
}

const SubscriptionsListingPage: React.FC<ISubscriptions> = ({ params }) => {
  const intl = useIntl();
  const navigate = useNavigator();
  const tabs = getFilterTabs();

  const currentTab =
    params.activeTab === undefined
      ? areFiltersApplied(params)
        ? tabs.length + 1
        : 0
      : parseInt(params.activeTab, 0);

  const [openModal, closeModal] = createDialogActionHandlers<
    SubscriptionsListUrlDialog,
    SubscriptionsListUrlQueryParams
  >(navigate, subscriptionsListUrl, params);

  const { isSelected, listElements, reset, toggle, toggleAll } = useBulkActions(
    params.ids
  );

  const handleFilterTabDelete = () => {
    deleteFilterTab(currentTab);
    reset();
    navigate(subscriptionsListUrl());
  };

  const handleFilterTabSave = (data: SaveFilterTabDialogFormData) => {
    saveFilterTab(data.name, getActiveFilters(params));
    handleTabChange(tabs.length + 1);
  };

  const handleTabChange = (tab: number) => {
    reset();
    navigate(
      subscriptionsListUrl({
        activeTab: tab.toString(),
        ...tabs[tab - 1].data
      })
    );
  };

  const filterProps: IAdditionalFilterProps = {
    handleSearchDelete: () => openModal("delete-search"),
    handleSearchSave: () => openModal("save-search")
  };

  const listingProps = {
    isSelected,
    listElements,
    toggle,
    toggleAll
  };

  return (
    <>
      <Container>
        <PageHeader title={intl.formatMessage(sectionNames.subscriptions)} />
        <Card>
          <FilterSubscriptions params={params} additionalProps={filterProps} />
          <SubscriptionsList params={params} additionalProps={listingProps} />
        </Card>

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
      </Container>
    </>
  );
};

SubscriptionsListingPage.displayName = "SubscriptionsListingPage";
export { SubscriptionsListingPage };
