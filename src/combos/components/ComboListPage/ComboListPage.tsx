import Button from "@material-ui/core/Button";
import Card from "@material-ui/core/Card";
import { ComboListQuery_combos_edges_node } from "@saleor/combos/types/ComboListQuery";
import { Container } from "@saleor/components/Container";
import FilterBar from "@saleor/components/FilterBar";
import PageHeader from "@saleor/components/PageHeader";
import { sectionNames } from "@saleor/intl";
import {
  FilterPageProps,
  ListActions,
  PageListProps,
  TabPageProps
} from "@saleor/types";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";

import ComboList from "../ComboList/ComboList";
import {
  ComboFilterKeys,
  ComboListFilterOpts,
  createFilterStructure
} from "./filters";

export interface ComboListPageProps
  extends PageListProps,
    ListActions,
    FilterPageProps<ComboFilterKeys, ComboListFilterOpts>,
    TabPageProps {
  combos: ComboListQuery_combos_edges_node[];
}

const ComboListPage: React.FC<ComboListPageProps> = ({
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

  return (
    <Container>
      <PageHeader title={intl.formatMessage(sectionNames.combos)}>
        <Button
          color="primary"
          disabled={disabled}
          variant="contained"
          onClick={onAdd}
        >
          <FormattedMessage
            defaultMessage="Create Combo"
            description="button"
          />
        </Button>
      </PageHeader>
      <Card>
        <FilterBar
          allTabLabel={intl.formatMessage({
            defaultMessage: "All Combos",
            description: "tab name"
          })}
          currencySymbol={currencySymbol}
          currentTab={currentTab}
          filterStructure={structure}
          initialSearch={initialSearch}
          searchPlaceholder={intl.formatMessage({
            defaultMessage: "Search Combo"
          })}
          tabs={tabs}
          onAll={onAll}
          onFilterChange={onFilterChange}
          onSearchChange={onSearchChange}
          onTabChange={onTabChange}
          onTabDelete={onTabDelete}
          onTabSave={onTabSave}
        />
        <ComboList disabled={disabled} {...listProps} />
      </Card>
    </Container>
  );
};
ComboListPage.displayName = "ComboListPage";
export default ComboListPage;
