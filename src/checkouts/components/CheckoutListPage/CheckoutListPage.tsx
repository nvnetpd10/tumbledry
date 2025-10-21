import { Card } from "@material-ui/core";
import { CheckoutListQuery_filterCheckouts_edges_node } from "@saleor/checkouts/types/CheckoutListQuery";
import Container from "@saleor/components/Container";
import FilterBar from "@saleor/components/FilterBar";
import PageHeader from "@saleor/components/PageHeader";
import { sectionNames } from "@saleor/intl";
import { FilterPageProps, PageListProps } from "@saleor/types";
import React from "react";
import { useIntl } from "react-intl";

import CheckoutList from "../CheckoutList/CheckoutList";
import {
  CheckoutFilterKeys,
  CheckoutListFilterOpts,
  createFilterStructure
} from "./filters";

export interface CheckoutListPageProps
  extends PageListProps,
    FilterPageProps<CheckoutFilterKeys, CheckoutListFilterOpts> {
  // extends PageListProps,
  //   FilterPageProps<OrderFilterKeys, OrderListFilterOpts>,
  //   SortPage<OrderListUrlSortField> {
  checkouts: CheckoutListQuery_filterCheckouts_edges_node[];
}

const CheckoutListPage: React.FC<CheckoutListPageProps> = props => {
  const {
    currencySymbol,
    currentTab,
    initialSearch,
    onAll,
    onFilterChange,
    onSearchChange,
    onTabChange,
    onTabDelete,
    onTabSave,
    tabs,
    filterOpts
  } = props;
  const intl = useIntl();
  const filterStructure = createFilterStructure(intl, filterOpts);

  return (
    <Container>
      <PageHeader
        title={intl.formatMessage(sectionNames.checkouts)}
      ></PageHeader>
      <Card>
        <FilterBar
          currencySymbol={currencySymbol}
          currentTab={currentTab}
          initialSearch={initialSearch}
          onAll={onAll}
          onFilterChange={onFilterChange}
          onSearchChange={onSearchChange}
          onTabChange={onTabChange}
          onTabDelete={onTabDelete}
          onTabSave={onTabSave}
          tabs={tabs}
          allTabLabel={intl.formatMessage({
            defaultMessage: "Abandoned Carts",
            description: "tab name"
          })}
          filterStructure={filterStructure}
          searchPlaceholder={intl.formatMessage({
            defaultMessage: "Search Checkouts..."
          })}
        />
        <CheckoutList {...props} />
      </Card>
    </Container>
  );
};

CheckoutListPage.displayName = "CheckoutListPage";
export default CheckoutListPage;
