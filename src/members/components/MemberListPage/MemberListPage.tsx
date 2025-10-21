import Card from "@material-ui/core/Card";
import Container from "@saleor/components/Container";
import FilterBar from "@saleor/components/FilterBar";
import PageHeader from "@saleor/components/PageHeader";
import { CustomerListUrlSortField } from "@saleor/customers/urls";
import { sectionNames } from "@saleor/intl";
import {
  FilterPageProps,
  ListActions,
  PageListProps,
  SortPage,
  TabPageProps
} from "@saleor/types";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";

// import { ListCustomers_customers_edges_node } from "../../types/ListCustomers";
import MemberList from "../MemberList/MemberList";
import {
  createFilterStructure,
  CustomerFilterKeys,
  CustomerListFilterOpts
} from "./filters";
import { Button, makeStyles, Typography } from "@material-ui/core";
import { ListCustomers_customers_edges_node } from "../../../customers/types/ListCustomers";

const useStyles = makeStyles(
  theme => ({
    root: {
      display: "flex",
      borderBottom: "1px solid #e2e2e2",
      paddingLeft: "2rem"
    },
    header: {
      borderBottom: "2px solid #06847B",
      padding: "10px"
    }
  }),
  { name: "MemberListPage" }
);

export interface MemberListPageProps
  extends PageListProps,
  ListActions,
  FilterPageProps<CustomerFilterKeys, CustomerListFilterOpts>,
  SortPage<CustomerListUrlSortField>,
  TabPageProps {
  customers: ListCustomers_customers_edges_node[];
  onExport: () => void;
  onDeleteMember: (id) => void;
  hideFilter: boolean;
}

const MemberListPage: React.FC<MemberListPageProps> = ({
  currencySymbol,
  currentTab,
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
  uploadWalletData,
  isLoading,
  setIsLoading,
  onExport,
  hideFilter,
  ...memberListProps
}) => {
  const intl = useIntl();
  const classes = useStyles({});

  const structure = createFilterStructure(intl, filterOpts);

  return (
    <Container>
      <PageHeader title={intl.formatMessage(sectionNames.members)}>
        <Button
          color="primary"
          // disabled={disabled}
          variant="contained"
          onClick={onAdd}
        >
          <FormattedMessage
            defaultMessage="Create Member"
            description="button"
            id="create_member"
          />
        </Button>
      </PageHeader>
      <Card>
        {hideFilter ? (
          <div className={classes.root}>
            <div className={classes.header}>
              <Typography variant="subtitle1">
                <FormattedMessage
                  defaultMessage="All Members"
                  id="all_members"
                />
              </Typography>
            </div>
          </div>
        ) : (
          <FilterBar
            allTabLabel={intl.formatMessage({
              defaultMessage: "All Members",
              description: "tab name",
              id: "all_members"
            })}
            currencySymbol={currencySymbol}
            currentTab={currentTab}
            filterStructure={structure}
            initialSearch={initialSearch}
            searchPlaceholder={intl.formatMessage({
              defaultMessage: "Search Customer",
              id: "search_customer"
            })}
            tabs={tabs}
            onAll={onAll}
            onFilterChange={onFilterChange}
            onSearchChange={onSearchChange}
            onTabChange={onTabChange}
            onTabDelete={onTabDelete}
            onTabSave={onTabSave}
          />
        )}
        <MemberList {...memberListProps} />
      </Card>
    </Container>
  );
};
MemberListPage.displayName = "MemberListPage";
export default MemberListPage;
