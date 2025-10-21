import { Button, DialogContentText } from "@material-ui/core";
import ActionDialog from "@saleor/components/ActionDialog";
import DeleteFilterTabDialog from "@saleor/components/DeleteFilterTabDialog";
import SaveFilterTabDialog, {
  SaveFilterTabDialogFormData
} from "@saleor/components/SaveFilterTabDialog";
import useBulkActions from "@saleor/hooks/useBulkActions";
import useListSettings from "@saleor/hooks/useListSettings";
import useNavigator from "@saleor/hooks/useNavigator";
import useNotifier from "@saleor/hooks/useNotifier";
import usePaginator, {
  createPaginationState
} from "@saleor/hooks/usePaginator";
import { parseJwt } from "@saleor/auth/utils";
import useShop from "@saleor/hooks/useShop";
import { getStringOrPlaceholder, maybe } from "@saleor/misc";
import { ListViews } from "@saleor/types";
import createDialogActionHandlers from "@saleor/utils/handlers/dialogActionHandlers";
import createFilterHandlers from "@saleor/utils/handlers/filterHandlers";
import createSortHandler from "@saleor/utils/handlers/sortHandler";
import { getSortParams } from "@saleor/utils/sort";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";
import { Link } from "react-router-dom";
import { usePluginDetailQuery } from "../../../plugins/queries";
import ExportOrders from "../../components/ExportOrders";
import useBackgroundTask from "@saleor/hooks/useBackgroundTask";
import OrderListPage from "../../components/OrderListPage/OrderListPage";
import {
  useBluedartShipmentCreate,
  useExportInvoice,
  useOrderBulkCaptureMutation,
  useOrderBulkFulfillCsv,
  useOrderDraftCreateMutation,
  useOrdersExport
} from "../../mutations";
import { useOrderListQuery } from "../../queries";
import { OrderDraftCreate } from "../../types/OrderDraftCreate";
import {
  orderListUrl,
  OrderListUrlDialog,
  OrderListUrlQueryParams,
  orderUrl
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
import { OrderFieldEnum } from "../../../types/globalTypes";
import InvoiceExport from "../../components/InvoiceExport";

interface OrderListProps {
  params: OrderListUrlQueryParams;
}

export const OrderList: React.FC<OrderListProps> = ({ params }) => {
  const navigate = useNavigator();
  const notify = useNotifier();
  const paginate = usePaginator();
  const shop = useShop();
  const { isSelected, listElements, reset, toggle, toggleAll } = useBulkActions();

  const handleBlueDartShippmentCreation = () => {
    // console.log(data);
    notify({
      status: "success",
      text: intl.formatMessage({
        defaultMessage: "BlueDart Shipment Successfully created"
      })
    });
    refetch();
  };
  const [blueDartShipmentCreate] = useBluedartShipmentCreate({
    onCompleted: handleBlueDartShippmentCreation
  });

  const [
    orderBulkCapture,
    orderBulkCaptureOpts
  ] = useOrderBulkCaptureMutation({
    onCompleted: data => {
      const errors = data?.orderBulkCapture?.orderErrors;
      if (errors?.length === 0) {
        closeModal();
        notify({
          status: "success",
          text: <>
            <FormattedMessage
              defaultMessage="{counter,plural,one{Order captured successfully} other{{displayQuantity} orders captured successfully}}"
              description="text content"
              id="text_content"
              values={{
                counter: maybe(() => data?.orderBulkCapture?.count),
                displayQuantity: maybe(() => data?.orderBulkCapture?.count)
              }}
            />
          </>
        });
        reset();
        refetch();
      } else {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "bulk capture cod failed",
            id: "bulk_capture_cod_failed"
          })
        });
      }
    }
  });

  const { updateListSettings, settings } = useListSettings(
    ListViews.ORDER_LIST
  );
  const intl = useIntl();

  const handleCreateOrderCreateSuccess = (data: OrderDraftCreate) => {
    notify({
      status: "success",
      text: intl.formatMessage({
        defaultMessage: "Order draft successfully created"
      })
    });
    navigate(orderUrl(data.draftOrderCreate.order.id));
  };

  const [createOrder] = useOrderDraftCreateMutation({
    onCompleted: handleCreateOrderCreateSuccess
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
    createUrl: orderListUrl,
    getFilterQueryParam,
    navigate,
    params
  });

  const [openModal, closeModal] = createDialogActionHandlers<
    OrderListUrlDialog,
    OrderListUrlQueryParams
  >(navigate, orderListUrl, params);

  const handleTabChange = (tab: number) =>
    navigate(
      orderListUrl({
        activeTab: tab.toString(),
        ...getFilterTabs()[tab - 1].data
      })
    );

  const handleFilterTabDelete = () => {
    deleteFilterTab(currentTab);
    navigate(orderListUrl());
  };

  const handleFilterTabSave = (data: SaveFilterTabDialogFormData) => {
    saveFilterTab(data.name, getActiveFilters(params));
    handleTabChange(tabs.length + 1);
  };

  const paginationState = createPaginationState(settings.rowNumber, params);
  const currencySymbol = maybe(() => shop.defaultCurrency, "USD");

  const queryVariables = React.useMemo(
    () => ({
      ...paginationState,
      filter: getFilterVariables(params),
      sort: getSortQueryVariables(params)
    }),
    [params, settings.rowNumber]
  );
  const { data, loading, refetch } = useOrderListQuery({
    displayLoader: true,
    variables: queryVariables
  });

  const { data: pluginData } = usePluginDetailQuery({
    displayLoader: true,
    variables: { id: "plugin.blued" }
  });

  const { loadNextPage, loadPreviousPage, pageInfo } = paginate(
    maybe(() => data.orders.pageInfo),
    paginationState,
    params
  );

  const { queue } = useBackgroundTask();

  const orderFields = [
    {
      label: "Created",
      value: OrderFieldEnum.CREATED
    },
    {
      label: "Status",
      value: OrderFieldEnum.STATUS
    },
    {
      label: "User",
      value: OrderFieldEnum.USER
    },
    {
      label: "Shipping address",
      value: OrderFieldEnum.SHIPPING_ADDRESS
    },
    {
      label: "Currency",
      value: OrderFieldEnum.CURRENCY
    },
    {
      label: "Shipping method",
      value: OrderFieldEnum.SHIPPING_METHOD
    },
    {
      label: "Total net amount",
      value: OrderFieldEnum.TOTAL_NET_AMOUNT
    },
    {
      label: "Voucher",
      value: OrderFieldEnum.VOUCHER
    },
    {
      label: "Discount amount",
      value: OrderFieldEnum.DISCOUNT_AMOUNT
    },
    {
      label: "Variant",
      value: OrderFieldEnum.VARIANT
    },
    {
      label: "Product",
      value: OrderFieldEnum.PRODUCT
    },
    {
      label: "Variant name",
      value: OrderFieldEnum.VARIANT_NAME
    },
    {
      label: "Product sku",
      value: OrderFieldEnum.PRODUCT_SKU
    },
    {
      label: "Quantity",
      value: OrderFieldEnum.QUANTITY
    },
    {
      label: "Gross price",
      value: OrderFieldEnum.GROSS_PRICE
    },
    {
      label: "Tax rate",
      value: OrderFieldEnum.TAX_RATE
    },
    {
      label: "Payment id",
      value: OrderFieldEnum.PAYMENT_ID
    }
  ];

  const [orderBulkFulfillCsv, orderBulkFulfillCsvOpts] = useOrderBulkFulfillCsv({
    onCompleted: (data: any) => {
      const response = data?.orderBulkFulfillCsv;
      if (response?.orderErrors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: response?.orderErrors[0]?.message,
            description: "csv file error",
            id: "upload_failed"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: response?.message,
            description: "csv file success",
            id: "csv_file_success"
          })
        });
      }
    }
  });

  const [exportOrders, exportOrdersOpts] = useOrdersExport({
    onCompleted: (data: any) => {
      const errors = data.exportOrders.errors;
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
          id: data.exportOrders.exportFile.id
        });
        closeModal();
      } else {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "export order failed",
            id: "order_export_error"
          })
        });
      }
    }
  });

  const [exportInvoice, exportInvoiceOpts] = useExportInvoice({
    onCompleted: (data: any) => {
      const errors = data.bulkInvoiceExport.errors;
      if (errors.length === 0) {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Invoice exported successfully",
            description: "export order success",
            id: "export_invoice_in_progress"
          }),
        });
        closeModal();
      } else {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "export order failed",
            id: "order_export_error"
          })
        });
      }
    }
  });

  const handleSubmitExport = (data, orderFields, gte, lte) => {
    const tagList = data?.tags ? data?.tags?.split(",")?.map(tag => tag.trim()) : []

    exportOrders({
      variables: {
        input: {
          exportInfo: {
            fields: [...orderFields]
          },
          filter: {
            created: data?.isDateJoined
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

  const handleInvoiceExport = (data, gte, lte) => {
    exportInvoice({
      variables: {
        created: data?.scope === "FILTER"
          ? { gte, lte: data?.dateChoice === "equalTo" ? gte : lte }
          : null,
        orderIDs: listElements.length && data?.scope === "IDS" ? listElements : null,
      }
    });
  };

  const handleBulkFulfillOrder = (file) => {
    orderBulkFulfillCsv({
      variables: {
        csvFile: file
      }
    });
  };

  const handleSort = createSortHandler(navigate, orderListUrl, params);

  const selectedOrders = params.ids ? Object.values(params.ids) : []
  const token = localStorage.getItem("auth");
  let CLIENT_ID = parseJwt(token)?.client_id
  return (
    <>
      <OrderListPage
        currencySymbol={currencySymbol}
        settings={settings}
        currentTab={currentTab}
        disabled={loading}
        filterOpts={getFilterOpts(params)}
        orders={CLIENT_ID ? maybe(() => data.orders.edges.map(edge => edge.node)) : []}
        totalCount={maybe(() => data.orders.totalCount)}
        pageInfo={pageInfo}
        sort={getSortParams(params)}
        onAdd={createOrder}
        onNextPage={loadNextPage}
        onPreviousPage={loadPreviousPage}
        onUpdateListSettings={updateListSettings}
        onRowClick={id => () => navigate(orderUrl(id))}
        onSort={handleSort}
        onSearchChange={handleSearchChange}
        onFilterChange={changeFilters}
        onInvoiceExport={() => openModal("invoice-export")}
        onTabSave={() => openModal("save-search")}
        onTabDelete={() => openModal("delete-search")}
        onTabChange={handleTabChange}
        initialSearch={params.query || ""}
        tabs={getFilterTabs().map(tab => tab.name)}
        onAll={resetFilters}
        toolbar={
          <>
            <Button
              color="primary"
              onClick={() =>
                openModal("capture-cod", {
                  ids: listElements
                })
              }
            >
              <FormattedMessage
                defaultMessage="Capture COD"
                description="capture code"
                id="capture_cod"
              />
            </Button>
            {pluginData?.plugin?.active && (
              <Button
                color="primary"
                onClick={() =>
                  openModal("sync", {
                    ids: listElements
                  })
                }
              >
                <FormattedMessage
                  defaultMessage="Create Shipment"
                  description="Sync with Bluedart"
                  id="bluedart_shipment"
                />
              </Button>
            )}
            <Link
              to={{
                pathname: "/printLables",
                search: `?ids=${listElements}`
              }}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                textDecoration: "none"
              }}
            >
              <Button color="primary">
                <FormattedMessage
                  defaultMessage="Print Label"
                  description="print label Bluedart"
                />
              </Button>
            </Link>
          </>
        }
        onExportOrder={() => openModal("export-order")}
        bulkFulfillOrder={handleBulkFulfillOrder}
        menuItemStatus={orderBulkFulfillCsvOpts.loading}
        isChecked={isSelected}
        selected={listElements.length}
        toggle={toggle}
        toggleAll={toggleAll}
      />
      <ExportOrders
        open={params.action === "export-order"}
        onClose={closeModal}
        confirmButtonState={exportOrdersOpts.status}
        errors={exportOrdersOpts.data?.exportOrders.errors || []}
        selectedOrders={listElements.length}
        orderQuantity={{
          all: data?.orders?.totalCount
        }}
        orderFields={orderFields}
        onSubmit={handleSubmitExport}
      />
      <InvoiceExport
        open={params.action === "invoice-export"}
        onClose={closeModal}
        confirmButtonState={exportInvoiceOpts.status}
        errors={exportInvoiceOpts.data?.bulkInvoiceExport.errors || []}
        selectedOrders={listElements.length}
        onSubmit={handleInvoiceExport}
      />
      <SaveFilterTabDialog
        open={params.action === "save-search"}
        confirmButtonState="default"
        onClose={closeModal}
        onSubmit={handleFilterTabSave}
      />
      <DeleteFilterTabDialog
        open={params.action === "delete-search"}
        confirmButtonState="default"
        onClose={closeModal}
        onSubmit={handleFilterTabDelete}
        tabName={getStringOrPlaceholder(tabs[currentTab - 1]?.name)}
      />

      <ActionDialog
        open={params.action === "sync" && maybe(() => params.ids.length > 0)}
        onClose={closeModal}
        confirmButtonState="default"
        onConfirm={() => {
          // collectionBulkPublish({
          //   variables: {
          //     ids: params.ids,
          //     isPublished: false
          //   }
          // })

          // console.log(params.ids);
          blueDartShipmentCreate({ variables: { orders: params.ids } });
          closeModal();
          reset();
        }}
        variant="default"
        title={intl.formatMessage({
          defaultMessage: "Sync Orders",
          description: "dialog title"
        })}
      >
        <DialogContentText>
          <FormattedMessage
            defaultMessage="{counter,plural,one{Are you sure you want to sync this order?} other{Are you sure you want to sync {displayQuantity} orders?}}"
            values={{
              counter: maybe(() => params.ids.length),
              displayQuantity: <strong>{maybe(() => params.ids.length)}</strong>
            }}
          />
        </DialogContentText>
      </ActionDialog>

      <ActionDialog
        open={params.action === "capture-cod" && selectedOrders?.length}
        confirmButtonState={orderBulkCaptureOpts.status}
        onClose={closeModal}
        onConfirm={() =>
          orderBulkCapture({
            variables: { ids: selectedOrders }
          })
        }
        title={intl.formatMessage({
          defaultMessage: "Capture COD",
          description: "dialog header",
          id: "capture_cod"
        })}
        variant="default"
      >
        <DialogContentText>
          <FormattedMessage
            defaultMessage="{counter,plural,one{Are you sure you want to capture cod for this order?} other{Are you sure you want to capture cod for {displayQuantity} orders?}}"
            description="dialog content"
            id="dialog_content"
            values={{
              counter: maybe(() => selectedOrders?.length),
              displayQuantity: <strong>{selectedOrders?.length}</strong>
            }}
          />
        </DialogContentText>
      </ActionDialog>
    </>
  );
};

export default OrderList;
