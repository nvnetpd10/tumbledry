import Button from "@material-ui/core/Button";
import Card from "@material-ui/core/Card";
import { Skeleton } from "@material-ui/lab";
import Container from "@saleor/components/Container";
import FilterBar from "@saleor/components/FilterBar";
import PageHeader from "@saleor/components/PageHeader";
import { sectionNames } from "@saleor/intl";
import { getMetaDataValue, maybe } from "@saleor/misc";
import { OrderDraftListUrlSortField } from "@saleor/orders/urls";
import { useShopMeta } from "@saleor/shopMeta/queries";
import {
  FilterPageProps,
  ListActions,
  PageListProps,
  SortPage,
  TabPageProps
} from "@saleor/types";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";

import { OrderDraftList_draftOrders_edges_node } from "../../types/OrderDraftList";
import OrderDraftList from "../OrderDraftList";
import {
  createFilterStructure,
  OrderDraftFilterKeys,
  OrderDraftListFilterOpts
} from "./filters";

export interface OrderDraftListPageProps
  extends PageListProps,
    ListActions,
    FilterPageProps<OrderDraftFilterKeys, OrderDraftListFilterOpts>,
    SortPage<OrderDraftListUrlSortField>,
    TabPageProps {
  orders: OrderDraftList_draftOrders_edges_node[];
  isChecked:  (data: string) => boolean;
  selected: any;
  toggle: (data: string) => void;
  toggleAll: any;
  toolbar: any;
}

const OrderDraftListPage: React.FC<OrderDraftListPageProps> = ({
  currencySymbol,
  currentTab,
  disabled,
  filterOpts,
  initialSearch,
  onAdd,
  onAll,
  onFilterChange,
  onSearchChange,
  onTabChange,
  onTabDelete,
  onTabSave,
  tabs,
  ...listProps
}) => {
  const intl = useIntl();

  const structure = createFilterStructure(intl, filterOpts);

  let hideOrderBtn = JSON.parse(localStorage.getItem("isCustomerCare"));
  hideOrderBtn =
    hideOrderBtn.length > 0 &&
    hideOrderBtn[0].name.toLowerCase() === "Customer Care".toLowerCase();
  return (
    <Container>
      <PageHeader title={intl.formatMessage(sectionNames.draftOrders)}>
        {maybe(() => hideOrderBtn === true) ? (
          <Skeleton />
        ) : (
          <Button
            color="primary"
            variant="contained"
            disabled={disabled}
            onClick={onAdd}
          >
            <FormattedMessage
              defaultMessage="Create order"
              description="button"
            />
          </Button>
        )}
      </PageHeader>
      <Card>
        <FilterBar
          allTabLabel={intl.formatMessage({
            defaultMessage: "All Drafts",
            description: "tab name"
          })}
          currencySymbol={currencySymbol}
          currentTab={currentTab}
          filterStructure={structure}
          initialSearch={initialSearch}
          searchPlaceholder={intl.formatMessage({
            defaultMessage: "Search Draft"
          })}
          tabs={tabs}
          onAll={onAll}
          onFilterChange={onFilterChange}
          onSearchChange={onSearchChange}
          onTabChange={onTabChange}
          onTabDelete={onTabDelete}
          onTabSave={onTabSave}
        />
        <OrderDraftList disabled={disabled} {...listProps} />
      </Card>
    </Container>
  );
};
OrderDraftListPage.displayName = "OrderDraftListPage";
export default OrderDraftListPage;
