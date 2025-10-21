import { Card } from "@material-ui/core";
import Container from "@saleor/components/Container";
import FilterBar from "@saleor/components/FilterBar";
import PageHeader from "@saleor/components/PageHeader";
import { sectionNames } from "@saleor/intl";
import { FilterPageProps, PageListProps } from "@saleor/types";
import React from "react";
import { useIntl } from "react-intl";

import ArchiveList from "../ArchiveList/ArchiveList";
import {
  ArchiveFilterKeys,
  ArchiveListFilterOpts,
  createFilterStructure
} from "./filters";

export interface CheckoutListPageProps
  extends PageListProps,
    FilterPageProps<ArchiveFilterKeys, ArchiveListFilterOpts> {
  archives: any;
}

const ArchiveListPage: React.FC<CheckoutListPageProps> = props => {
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
        title={intl.formatMessage(sectionNames.archives)}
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
            defaultMessage: "Archive Orders",
            description: "tab name",
            id: "tab_name"
          })}
          filterStructure={filterStructure}
          searchPlaceholder={intl.formatMessage({
            defaultMessage: "Search Archvies...",
            id: "search_archives"
          })}
        />
        <ArchiveList {...props} />
      </Card>
    </Container>
  );
};

ArchiveListPage.displayName = "ArchiveListPage";
export default ArchiveListPage;
