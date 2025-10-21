import { Card, Typography } from "@material-ui/core";
import Container from "@saleor/components/Container";
import FilterBar from "@saleor/components/FilterBar";
import PageHeader from "@saleor/components/PageHeader";
import { sectionNames } from "@saleor/intl";
import { FilterPageProps, PageListProps } from "@saleor/types";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";

import ExportList from "../ExportList/ExportList";
import {
  createFilterStructure,
  ExportFilterKeys,
  ExportListFilterOpts
} from "./filters";
export interface ExportListPageProps
  extends PageListProps,
  FilterPageProps<ExportFilterKeys, ExportListFilterOpts> {
  exportList: any;
  showFilterTab: boolean;
  totalCount: number;
}

const ExportListPage: React.FC<ExportListPageProps> = props => {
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
    filterOpts,
    showFilterTab
  } = props;
  const intl = useIntl();
  const filterStructure = createFilterStructure(intl, filterOpts);

  return (
    <Container>
      <PageHeader title={intl.formatMessage(sectionNames.exports)}></PageHeader>
      <Card>
        {showFilterTab && (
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
              defaultMessage: "All Exports",
              description: "tab name",
              id: "tab_name"
            })}
            filterStructure={filterStructure}
            searchPlaceholder={intl.formatMessage({
              defaultMessage: "Search Exports...",
              id: "search_exports"
            })}
          />
        )}
        {!showFilterTab && (
          <div
            style={{
              display: "flex",
              borderBottom: "1px solid #e2e2e2",
              paddingLeft: "2rem"
            }}
          >
            <div style={{ borderBottom: "2px solid #06847B", padding: "10px" }}>
              <Typography variant="subtitle1">
                <FormattedMessage
                  defaultMessage="All Exports"
                  id="all_exports"
                />
              </Typography>
            </div>
          </div>
        )}
        <ExportList {...props} />
      </Card>
    </Container>
  );
};

ExportListPage.displayName = "ExportListPage";
export default ExportListPage;
