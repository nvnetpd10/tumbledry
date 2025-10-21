import Button from "@material-ui/core/Button";
import Card from "@material-ui/core/Card";
import Container from "@saleor/components/Container";
import FilterBar from "@saleor/components/FilterBar";
// import PageHeader from "@saleor/components/PageHeader";
// import { CustomerListUrlSortField } from "@saleor/customers/urls";
import { sectionNames } from "@saleor/intl";
// import CardMenu from "@saleor/components/CardMenu";
// import {
//   FilterPageProps,
//   ListActions,
//   PageListProps,
//   SortPage,
//   TabPageProps
// } from "@saleor/types";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";

// import { ListCustomers_customers_edges_node } from "../../types/ListCustomers";
// import CustomerList from "../CustomerList/CustomerList";
// import {
//   createFilterStructure,
//   CustomerFilterKeys,
//   CustomerListFilterOpts
// } from "./filters";
import { CircularProgress, makeStyles } from "@material-ui/core";
import { StoreCreditFilterKeys, StoreCreditFilterOpts, createFilterStructure } from "./filters";
import StoreCreditList from "../StoreCreditList/StoreCreditList";
import { CustomerFilterKeys, CustomerListFilterOpts } from "../../../customers/components/CustomerListPage";
import { ListCustomers_customers_edges_node } from "../../../customers/types/ListCustomers";
import { CustomerListUrlSortField } from "../../../customers/urls";
import { PageListProps, ListActions, FilterPageProps, SortPage, TabPageProps } from "../../../types";
import CustomerList from "../../../customers/components/CustomerList/CustomerList";
import { StoreCreditWalletVariables, StoreCreditWallet_wallet_logs, StoreCreditWallet_wallet_logs_edges_node } from "../../types/StoreCreditWallet";
import { StoreCreditListUrlSortField } from "../../urls";
import { Page } from "./TransactionLogsNewUi/List";

const useStyles = makeStyles(
  theme => ({
    fileField: {
      display: "none"
    },
    colSpinner: {
      "& svg": {
        textAlign: "right",
        margin: "0"
      },
      marginBottom: "-6px"
    },
    btn: {
      marginRight: "1rem"
    }
  }),
  { name: "StoreCreditPage" }
);

export interface StoreCreditListPageProps
  extends PageListProps,
  ListActions,
  FilterPageProps<StoreCreditFilterKeys, StoreCreditFilterOpts>,
  SortPage<StoreCreditListUrlSortField>,
  TabPageProps {
  customers: StoreCreditWallet_wallet_logs_edges_node[];
  onExport: () => void;
  totalCount: number;
  uploadRtoCustomer: (file) => void;
  removeRtoCustomer: (file) => void;
  uploadWalletData: (file) => void;
}


const StoreCreditPage: React.FC<StoreCreditListPageProps> = ({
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
  totalCount,
  pageInfo,
  onNextPage,
  onUpdateListSettings,
  onPreviousPage,
  customers,
  uploadWalletData,
  onExport,
  uploadRtoCustomer,
  removeRtoCustomer,
  settings,
  ...creditListProps
}) => {
  const intl = useIntl();
  const classes = useStyles({});
  const structure = createFilterStructure(intl, filterOpts);
  //   const csvWalletUpdateAnchor = React.createRef<HTMLInputElement>();
  //   const csvRtoUploadAnchor = React.useRef<any>(null);
  //   const csvRtoRemoveAnchor = React.useRef<any>(null);
  //   const handleWalletUpdateAnchor = () => csvWalletUpdateAnchor.current.click();
  //   const handlePrepaidAccess = () => csvRtoUploadAnchor.current.click();
  //   const unblockCodHandler = () => csvRtoRemoveAnchor.current.click();

  //   const inputFieldHandler = (e, inputTypeCallback) => {
  //     const file = e?.target?.files[0]
  //     if (file) {
  //       inputTypeCallback(file);
  //       e.target.value = "";
  //     }
  //     return;
  //   }

  return (
    <Container>
      {/* <PageHeader title={intl.formatMessage(sectionNames.storecredit)}> */}
        {/* <Button
          color="secondary"
          variant="outlined"
          style={{ marginRight: "10px" }}
          onClick={onExport}
        >
          <FormattedMessage
            defaultMessage="Customer Export"
            description="export customers"
            id="export_customers"
          />
        </Button> */}
        {/* <Button
          color="primary"
          variant="contained"
        //   onClick={onAdd}
          className={classes.btn}
        >
          <FormattedMessage
            defaultMessage="Create customer"
            description="button"
            id="create_customer"
          />
        </Button> */}
        {/* {isLoading ? (
          <div className={classes.colSpinner}>
            <CircularProgress size={36} />
          </div>
        ) : (
          <CardMenu
            menuItems={[
              {
                label: intl.formatMessage({
                  defaultMessage: "Update Wallet Data",
                  description: "Update Wallet Data, button",
                  id: "update_wallet_data"
                }),
                onSelect: handleWalletUpdateAnchor,
                testId: "update_wallet"
              },
              {
                label: intl.formatMessage({
                  defaultMessage: "Block Cash On Delivery",
                  description: "Block Cash On Delivery, button",
                  id: "block_cash_on_delivery"
                }),
                onSelect: handlePrepaidAccess,
                testId: "block-cash-on-delivery"
              },
              {
                label: intl.formatMessage({
                  defaultMessage: "Unblock Cash On Delivery",
                  description: "Unblock Cash On Delivery, button",
                  id: "unblock_cash_on_delivery"
                }),
                onSelect: unblockCodHandler,
                testId: "unblock-cash-on-delivery"
              },
            ]}
            data-test="menu"
          />
        )} */}
      {/* </PageHeader> */}
      {/* <input
        className={classes.fileField}
        id="fileUpdateWallet"
        onChange={(e) => inputFieldHandler(e, uploadWalletData)}
        type="file"
        ref={csvWalletUpdateAnchor}
      />
      <input
        className={classes.fileField}
        id="fileUploadRto"
        onChange={(e) => inputFieldHandler(e, uploadRtoCustomer)}
        type="file"
        ref={csvRtoUploadAnchor}
      />
      <input
        className={classes.fileField}
        id="fileUploadRto"
        onChange={(e) => inputFieldHandler(e, removeRtoCustomer)}
        type="file"
        ref={csvRtoRemoveAnchor}
      /> */}
      <Card style={{borderStyle:"hidden"}}>

        {/* <FilterBar
          allTabLabel={intl.formatMessage({
            defaultMessage: "All Credits ",
            description: "tab name"
          })}
          totalCount={totalCount}
          currencySymbol={currencySymbol}
          currentTab={currentTab}
          filterStructure={structure}
          initialSearch={initialSearch}
          searchPlaceholder={intl.formatMessage({
            defaultMessage: "Search Credits"
          })}
          tabs={tabs}
          // onAll={onAll}
          onFilterChange={onFilterChange}
          onSearchChange={onSearchChange}
          onTabChange={onTabChange}
          onTabDelete={onTabDelete}
          onTabSave={onTabSave}
        /> */}
        {/* <CustomerList {...customerListProps} /> */}
        {/* <StoreCreditList
          totalCount={totalCount}
          pageInfo={pageInfo}
          onNextPage={onNextPage}
          onPreviousPage={onPreviousPage}
          onUpdateListSettings={onUpdateListSettings}
          settings={settings}
          customers={customers}
          {...creditListProps}
        /> */}

          {/* {  console.log({customers})} */}
          <Page customers={customers}
          {...creditListProps}
          totalCount={totalCount}
          pageInfo={pageInfo}
          onNextPage={onNextPage}
          onPreviousPage={onPreviousPage}
          onUpdateListSettings={onUpdateListSettings}
          settings={settings}
          />
          
      </Card>
    </Container>
  );
};
StoreCreditPage.displayName = "StoreCreditPage";
export default StoreCreditPage;
