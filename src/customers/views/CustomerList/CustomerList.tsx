import DialogContentText from "@material-ui/core/DialogContentText";
import IconButton from "@material-ui/core/IconButton";
import DeleteIcon from "@material-ui/icons/Delete";
import ActionDialog from "@saleor/components/ActionDialog";
import DeleteFilterTabDialog from "@saleor/components/DeleteFilterTabDialog";
import SaveFilterTabDialog, {
  SaveFilterTabDialogFormData
} from "@saleor/components/SaveFilterTabDialog";
import useBulkActions from "@saleor/hooks/useBulkActions";
import { parseJwt } from "@saleor/auth/utils";
import useListSettings from "@saleor/hooks/useListSettings";
import useNavigator from "@saleor/hooks/useNavigator";
import useNotifier from "@saleor/hooks/useNotifier";
import usePaginator, {
  createPaginationState
} from "@saleor/hooks/usePaginator";
import useShop from "@saleor/hooks/useShop";
import { commonMessages } from "@saleor/intl";
import { maybe } from "@saleor/misc";
import { ListViews } from "@saleor/types";
import createDialogActionHandlers from "@saleor/utils/handlers/dialogActionHandlers";
import createFilterHandlers from "@saleor/utils/handlers/filterHandlers";
import createSortHandler from "@saleor/utils/handlers/sortHandler";
import { getSortParams } from "@saleor/utils/sort";
import React, { useEffect, useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";
import CustomerExportDialog from "../../components/CustomerExportDialog";
import useBackgroundTask from "@saleor/hooks/useBackgroundTask";
import CustomerListPage from "../../components/CustomerListPage";
import {
  TypedBulkRemoveCustomers,
  useCustomersExport,
  useRemoveRtoCustomers,
  useUpdateWalletData,
  useUploadRtoCustomers
} from "../../mutations";
import { useCustomerListQuery } from "../../queries";
import { BulkRemoveCustomers } from "../../types/BulkRemoveCustomers";
import {
  customerAddUrl,
  customerListUrl,
  CustomerListUrlDialog,
  CustomerListUrlQueryParams,
  customerUrl
} from "../../urls";
import {
  areFiltersApplied,
  deleteFilterTab,
  getActiveFilters,
  getFilterOpts,
  getFilterQueryParam,
  getFilterTabs,
  getFilterVariables,
  saveFilterTab
} from "./filters";
import { getSortQueryVariables } from "./sort";
import { Task } from "@saleor/containers/BackgroundTasks/types";
import { CustomerFieldEnum } from "../../../types/globalTypes";
import { ApolloError } from "apollo-client";
import getClientFromToken from "../../../utils/getClientFromLocalStorage";

interface CustomerListProps {
  params: CustomerListUrlQueryParams;
}

export const CustomerList: React.FC<CustomerListProps> = ({ params }) => {
  const navigate = useNavigator();
  const notify = useNotifier();
  const paginate = usePaginator();
  const [isLoading, setIsLoading] = useState(false);
  const {
    isSelected,
    listElements,
    reset,
    toggle,
    toggleAll
  } = useBulkActions();
  const selectedCustomers =
    params.ids &&
    (Array.isArray(params.ids) ? params?.ids : Object.values(params?.ids));
  const canOpenBulkActionDialog = maybe(
    () => selectedCustomers && selectedCustomers?.length > 0
  );
  const { queue } = useBackgroundTask();
  const { updateListSettings, settings } = useListSettings(
    ListViews.CUSTOMER_LIST
  );
  const intl = useIntl();
  const shop = useShop();

  const paginationState = createPaginationState(settings.rowNumber, params);
  const {clientId, encodedClientId }=getClientFromToken()

  const queryVariables = React.useMemo(
    () => ({
      ...paginationState,
      filter: getFilterVariables(params,clientId),
      sort: getSortQueryVariables(params)
    }),
    [params, settings.rowNumber]
  );  

  const { data, loading, refetch } = useCustomerListQuery({
    displayLoader: true,
    variables: queryVariables
  });

  const tabs = getFilterTabs();

  const currentTab =
    params.activeTab === undefined
      ? areFiltersApplied(params)
        ? tabs.length + 1
        : 0
      : parseInt(params.activeTab, 0);

  const [
    changeFilters,
    resetFilters,
    handleSearchChange
  ] = createFilterHandlers({
    cleanupFn: reset,
    createUrl: customerListUrl,
    getFilterQueryParam,
    navigate,
    params
  });

  const [openModal, closeModal] = createDialogActionHandlers<
    CustomerListUrlDialog,
    CustomerListUrlQueryParams
  >(navigate, customerListUrl, params);

  const handleTabChange = (tab: number) => {
    reset();
    navigate(
      customerListUrl({
        activeTab: tab.toString(),
        ...getFilterTabs()[tab - 1].data
      })
    );
  };

  const handleTabDelete = () => {
    deleteFilterTab(currentTab);
    reset();
    navigate(customerListUrl());
  };

  const handleTabSave = (data: SaveFilterTabDialogFormData) => {
    saveFilterTab(data.name, getActiveFilters(params));
    handleTabChange(tabs.length + 1);
  };

  const { loadNextPage, loadPreviousPage, pageInfo } = paginate(
    maybe(() => data.customers.pageInfo),
    paginationState,
    params
  );

  const handleBulkCustomerDelete = (data: BulkRemoveCustomers) => {
    if (data.customerBulkDelete.errors.length === 0) {
      notify({
        status: "success",
        text: intl.formatMessage(commonMessages.savedChanges)
      });
      reset();
      refetch();
      closeModal();
    }
  };

  const [walletBalanceAddCsv] = useUpdateWalletData({
    onCompleted: (data: any) => {
      setIsLoading(false);
      const errors = data?.walletBalanceAddCsv?.WalletErrors;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "csv file error",
            id: "upload_failed"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Wallet data updated successfully",
            description: "csv file success",
            id: "csv_file_success"
          })
        });
      }
      setIsLoading(false);
    },
    onError: (err: any) => {
      setIsLoading(false);
    }
  });

  const handleUpdateWalletUpload = file => {
    setIsLoading(true);
    walletBalanceAddCsv({
      variables: {
        input: {
          csv: file
        }
      }
    });
  };

  const [uploadRtoCustomersList] = useUploadRtoCustomers({
    onCompleted: (data: any) => {
      const errors = data?.uploadRtoCustomersList?.errors;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "csv file error",
            id: "upload_failed"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: data?.uploadRtoCustomersList?.message,
            description: "csv file success",
            id: "csv_file_success"
          })
        });
      }
      setIsLoading(false);
    },
    onError: (err: ApolloError) => {
      setIsLoading(false);
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: `Upload failed: ${err.graphQLErrors[0].message}`,
          description: "csv file error",
          id: "upload_failed"
        })
      });
    }
  });

  const handleUploadRtoCustomer = (file) => {
    setIsLoading(true);
    uploadRtoCustomersList({
      variables: {
        csvFile: file
      }
    });
  };

  const [removeRtoCustomersList] = useRemoveRtoCustomers({
    onCompleted: (data: any) => {
      const errors = data?.removeRtoCustomersList?.errors;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "csv file error",
            id: "upload_failed"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: data?.removeRtoCustomersList?.message,
            description: "csv file success",
            id: "csv_file_success"
          })
        });
      }
      setIsLoading(false);
    },
    onError: (err: ApolloError) => {
      setIsLoading(false);
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: `Upload failed: ${err.graphQLErrors[0].message}`,
          description: "csv file error",
          id: "upload_failed"
        })
      });
    }
  });

  const handleRemoveRtoCustomer = (file) => {
    setIsLoading(true);
    removeRtoCustomersList({
      variables: {
        csvFile: file
      }
    });
  };

  const customerFields = [
    {
      label: "Email",
      value: CustomerFieldEnum.EMAIL
    },
    {
      label: "Date joined",
      value: CustomerFieldEnum.DATE_JOINED
    },
    {
      label: "Phone",
      value: CustomerFieldEnum.PHONE
    },
    {
      label: "First name",
      value: CustomerFieldEnum.FIRST_NAME
    },
    {
      label: "Last name",
      value: CustomerFieldEnum.LAST_NAME
    },
    {
      label: "Is staff",
      value: CustomerFieldEnum.IS_STAFF
    },
    {
      label: "Is active",
      value: CustomerFieldEnum.IS_ACTIVE
    },
    {
      label: "Street address 1",
      value: CustomerFieldEnum.STREET_ADDRESS_1
    },
    {
      label: "Street address 2",
      value: CustomerFieldEnum.STREET_ADDRESS_2
    },
    {
      label: "City",
      value: CustomerFieldEnum.CITY
    },
    {
      label: "State",
      value: CustomerFieldEnum.STATE
    },
    {
      label: "Postal code",
      value: CustomerFieldEnum.POSTAL_CODE
    },
    {
      label: "Country",
      value: CustomerFieldEnum.COUNTRY
    }
  ];

  const [exportCustomers, exportCustomersOpts] = useCustomersExport({
    onCompleted: (data: any) => {
      const errors = data.exportCustomer.errors;
      if (errors.length === 0) {
        notify({
          text: intl.formatMessage({
            defaultMessage:
              "We are currently exporting your requested CSV. As soon as it is available it will be sent to your email address",
            id: "export_order_in_progress"
          }),
          title: intl.formatMessage({
            defaultMessage: "Exporting CSV",
            description: "waiting for export to end, header",
            id: "exporting_csv"
          })
        });
        queue(Task.EXPORT, {
          id: data.exportCustomer.exportFile.id
        });
        closeModal();
      } else {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "export customer failed!",
            id: "customer_export_error"
          })
        });
      }
    }
  });

  const handleSubmitExport = (data, customerFields, gte, lte) => {
    const tagList = data?.tags ? data?.tags?.split(",")?.map(tag => tag.trim()) : []

    exportCustomers({
      variables: {
        input: {
          exportInfo: {
            fields: [...customerFields]
          },
          filter: {
            dateJoined:
              data?.isDateJoined
                ? { gte, lte: data?.dateChoice === "equalTo" ? gte : lte }
                : null,
            tags: tagList?.length ? {
              tagsList: tagList,
              filterType: "AND"
            } : null
          },
          fileType: data?.fileType,
          ids: listElements ? listElements : null,
          scope: data?.scope
        }
      }
    });
  };

  const handleSort = createSortHandler(navigate, customerListUrl, params);
  const currencySymbol = maybe(() => shop.defaultCurrency, "USD");
  const token = localStorage.getItem("auth");
  let CLIENT_ID = parseJwt(token)?.client_id
  return (
    <TypedBulkRemoveCustomers onCompleted={handleBulkCustomerDelete}>
      {(bulkRemoveCustomers, bulkRemoveCustomersOpts) => (
        <>
          <CustomerListPage
            currencySymbol={currencySymbol}
            currentTab={currentTab}
            filterOpts={getFilterOpts(params)}
            initialSearch={params.query || ""}
            onSearchChange={handleSearchChange}
            onFilterChange={changeFilters}
            onAll={resetFilters}
            onTabChange={handleTabChange}
            onTabDelete={() => openModal("delete-search")}
            onTabSave={() => openModal("save-search")}
            tabs={tabs.map(tab => tab.name)}
            customers={CLIENT_ID ? maybe(() => data.customers.edges.map(edge => edge.node)) : []}
            totalCount={maybe(() => data.customers.totalCount)}
            settings={settings}
            disabled={loading}
            pageInfo={pageInfo}
            onAdd={() => navigate(customerAddUrl)}
            onNextPage={loadNextPage}
            onPreviousPage={loadPreviousPage}
            onUpdateListSettings={updateListSettings}
            onRowClick={id => () => navigate(customerUrl(id))}
            onSort={handleSort}
            toolbar={
              <IconButton
                color="primary"
                onClick={() =>
                  openModal("remove", {
                    ids: listElements
                  })
                }
              >
                <DeleteIcon />
              </IconButton>
            }
            isChecked={isSelected}
            selected={listElements.length}
            sort={getSortParams(params)}
            toggle={toggle}
            toggleAll={toggleAll}
            uploadWalletData={handleUpdateWalletUpload}
            uploadRtoCustomer={handleUploadRtoCustomer}
            removeRtoCustomer={handleRemoveRtoCustomer}
            isLoading={isLoading}
            setIsLoading={setIsLoading}
            onExport={() => openModal("export")}
          />
          <ActionDialog
            open={params.action === "remove" && canOpenBulkActionDialog}
            onClose={closeModal}
            confirmButtonState={bulkRemoveCustomersOpts.status}
            onConfirm={() =>
              bulkRemoveCustomers({
                variables: {
                  ids: selectedCustomers
                }
              })
            }
            variant="delete"
            title={intl.formatMessage({
              defaultMessage: "Delete Customers",
              description: "dialog header"
            })}
          >
            {canOpenBulkActionDialog && (
              <DialogContentText>
                <FormattedMessage
                  defaultMessage="{counter,plural,one{Are you sure you want to delete this customer?} other{Are you sure you want to delete {displayQuantity} customers?}}"
                  values={{
                    counter: params?.ids?.length,
                    displayQuantity: (
                      <strong>{selectedCustomers?.length}</strong>
                    )
                  }}
                />
              </DialogContentText>
            )}
          </ActionDialog>
          <CustomerExportDialog
            open={params.action === "export"}
            onClose={closeModal}
            errors={exportCustomersOpts.data?.exportCustomer.errors || []}
            confirmButtonState={exportCustomersOpts.status}
            selectedCustomers={listElements.length}
            customerQuantity={{
              all: data?.customers?.totalCount
            }}
            customerFields={customerFields}
            onSubmit={handleSubmitExport}
          />
          <SaveFilterTabDialog
            open={params.action === "save-search"}
            confirmButtonState="default"
            onClose={closeModal}
            onSubmit={handleTabSave}
          />
          <DeleteFilterTabDialog
            open={params.action === "delete-search"}
            confirmButtonState="default"
            onClose={closeModal}
            onSubmit={handleTabDelete}
            tabName={maybe(() => tabs[currentTab - 1].name, "...")}
          />
        </>
      )}
    </TypedBulkRemoveCustomers>
  );
};
export default CustomerList;
