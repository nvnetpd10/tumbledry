import { CardContent, makeStyles } from "@material-ui/core";
import FilterBar from "@saleor/components/FilterBar";
import { FilterPageProps, PageListProps, SortPage } from "@saleor/types";
import React from "react";
import { useIntl } from "react-intl";
import { BulkLogsListUrlSortField } from "../../urls";
import BulkLogsList from "../BulkLogsList/BulkLogsList";

import {
  BulkLogsFilterKeys,
  BulkLogsListFilterOpts,
  createFilterStructure
} from "./filters";

const useStyles = makeStyles(
  {
    cardContent: {
      padding: 0
    }
  },
  { name: "BulkLogsListPage" }
);

export interface BulkLogsListPageProps
  extends PageListProps,
    FilterPageProps<BulkLogsFilterKeys, BulkLogsListFilterOpts>,
    SortPage<BulkLogsListUrlSortField> {
  bulkLogs: any;
}

const BulkLogsListPage: React.FC<BulkLogsListPageProps> = props => {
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
  const classes = useStyles(props);
  const filterStructure = createFilterStructure(intl, filterOpts);

  return (
    <CardContent className={classes.cardContent}>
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
          defaultMessage: "All Logs",
          description: "tab name",
          id: "tab_name"
        })}
        filterStructure={filterStructure}
        searchPlaceholder={intl.formatMessage({
          defaultMessage: "Search Logs...",
          id: "Search Logs"
        })}
      />
      <BulkLogsList {...props} />
    </CardContent>
  );
};

BulkLogsListPage.displayName = "BulkLogsListPage";
export default BulkLogsListPage;
