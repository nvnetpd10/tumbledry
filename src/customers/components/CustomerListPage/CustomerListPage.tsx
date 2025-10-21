import Button from "@material-ui/core/Button";
import Card from "@material-ui/core/Card";
import Container from "@saleor/components/Container";
import FilterBar from "@saleor/components/FilterBar";
import PageHeader from "@saleor/components/PageHeader";
import { CustomerListUrlSortField } from "@saleor/customers/urls";
import { sectionNames } from "@saleor/intl";
import CardMenu from "@saleor/components/CardMenu";
import {
  FilterPageProps,
  ListActions,
  PageListProps,
  SortPage,
  TabPageProps
} from "@saleor/types";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";

import { ListCustomers_customers_edges_node } from "../../types/ListCustomers";
import CustomerList from "../CustomerList/CustomerList";
import {
  createFilterStructure,
  CustomerFilterKeys,
  CustomerListFilterOpts
} from "./filters";
import { CustomersTable } from "./CustomerNewUi/CustomersTable";
import { CustomersFilters } from "./CustomerNewUi/CustomersFilters";
import { CustomersSelectionProvider } from "./CustomerNewUi/CustomersSelectionContext";
import { Page } from "./CustomerNewUi/List";

export interface CustomerListPageProps
  extends PageListProps,
    ListActions,
    FilterPageProps<CustomerFilterKeys, CustomerListFilterOpts>,
    SortPage<CustomerListUrlSortField>,
    TabPageProps {
  customers: ListCustomers_customers_edges_node[];
  onExport: () => void;
  totalCount: number;
  uploadRtoCustomer: (file) => void;
  removeRtoCustomer: (file) => void;
  uploadWalletData: (file) => void;
}

const CustomerListPage: React.FC<CustomerListPageProps> = ({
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
  uploadRtoCustomer,
  removeRtoCustomer,
  customers,
  searchPlaceholder,
  ...customerListProps
}) => {
  const intl = useIntl();

  const structure = createFilterStructure(intl, filterOpts);
  const csvWalletUpdateAnchor = React.createRef<HTMLInputElement>();
  const csvRtoUploadAnchor = React.useRef<any>(null);
  const csvRtoRemoveAnchor = React.useRef<any>(null);
  const handleWalletUpdateAnchor = () => csvWalletUpdateAnchor.current.click();
  const handlePrepaidAccess = () => csvRtoUploadAnchor.current.click();
  const unblockCodHandler = () => csvRtoRemoveAnchor.current.click();

  const inputFieldHandler = (e, inputTypeCallback) => {
    const file = e?.target?.files[0];
    if (file) {
      inputTypeCallback(file);
      e.target.value = "";
    }
    return;
  };

  return (
    <Container sx={{ maxWidth: "100%" }}>
      {/* <HeaderNewUi
        title={intl.formatMessage(sectionNames.customers)}
        description={"View Customers Details"}
      />
      <Tiles /> */}

      <input
        style={{ display: "none" }}
        id="fileUpdateWallet"
        onChange={e => inputFieldHandler(e, uploadWalletData)}
        type="file"
        ref={csvWalletUpdateAnchor}
      />
      <input
        style={{ display: "none" }}
        id="fileUploadRto"
        onChange={e => inputFieldHandler(e, uploadRtoCustomer)}
        type="file"
        ref={csvRtoUploadAnchor}
      />
      <input
        style={{ display: "none" }}
        id="fileUploadRto"
        onChange={e => inputFieldHandler(e, removeRtoCustomer)}
        type="file"
        ref={csvRtoRemoveAnchor}
      />
      <Card style={{ borderStyle: "hidden" , color:"transparnt"}}>
        {/* <FilterBar
          allTabLabel={intl.formatMessage({
            defaultMessage: "All Customers",
            description: "tab name",
            id: "tab_name"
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
        /> */}
        {/* <CustomerList {...customerListProps} /> */}

        <Page
          customers={customers}
          {...customerListProps}
          initialSearch={initialSearch}
          placeholder={intl.formatMessage({
            defaultMessage: "Search",
            id: "search_customer"
          })}
          onSearchChange={onSearchChange}
        />
      </Card>
    </Container>
  );
};

CustomerListPage.displayName = "CustomerListPage";
export default CustomerListPage;
