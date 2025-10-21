import { useMutation } from "@apollo/react-hooks";
import {
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle
} from "@material-ui/core";
import Button from "@material-ui/core/Button";
import Card from "@material-ui/core/Card";
import makeStyles from "@material-ui/styles/makeStyles";
import Container from "@saleor/components/Container";
import FilterBar from "@saleor/components/FilterBar";
import PageHeader from "@saleor/components/PageHeader";
import Skeleton from "@saleor/components/Skeleton";
import useNotifier from "@saleor/hooks/useNotifier";
import { sectionNames } from "@saleor/intl";
import { maybe } from "@saleor/misc";
import {
  getAllOrdersQuery,
  getOrdersByDateQuery,
  getOrdersByStatusQuery
} from "@saleor/orders/queries";
import { OrderListUrlSortField } from "@saleor/orders/urls";
import { TypedPluginsDetailsQuery } from "@saleor/plugins/queries";
import {
  FilterPageProps,
  ListActions,
  PageListProps,
  SortPage
} from "@saleor/types";
import { OrderFilterInput } from "@saleor/types/globalTypes";
import axios from "axios";
import gql from "graphql-tag";
import React, { useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";
import { usePushRiskOrders } from "../../mutations";

import {
  OrderList_orders_edges_node,
  OrderList_orders_edges_node_metadata
} from "../../types/OrderList";
import OrderList from "../OrderList";
import {
  createFilterStructure,
  OrderFilterKeys,
  OrderListFilterOpts
} from "./filters";
import CardMenu from "../../../components/CardMenu";
import { inputFileHandler } from "../../../misc";
import { usePluginDetailQuery } from "../../../plugins/queries";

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
    pushOrder: {
      width: "11rem"
    },
    headerContainer: {
      display: "flex",
      gap: "10px"
    }
  }),
  { name: "OrderListPage" }
);

export interface OrderListPageProps
  extends PageListProps,
  ListActions,
  FilterPageProps<OrderFilterKeys, OrderListFilterOpts>,
  SortPage<OrderListUrlSortField> {
  orders: OrderList_orders_edges_node[];
  toolbar: any;
  totalCount: number;
  onExportOrder: () => void;
  onInvoiceExport: () => void;
  bulkFulfillOrder: (file) => void;
  menuItemStatus: boolean;
}

const OrderListPage: React.FC<OrderListPageProps> = (props) => {
  const {
    currencySymbol,
    currentTab,
    initialSearch,
    filterOpts,
    tabs,
    onAdd,
    onAll,
    onSearchChange,
    onFilterChange,
    onTabChange,
    onTabDelete,
    onTabSave,
    onExportOrder,
    onInvoiceExport,
    bulkFulfillOrder,
    menuItemStatus,
    ...listProps
  } = props
  const intl = useIntl();
  const notify = useNotifier();
  const classes = useStyles(props);
  const filterStructure = createFilterStructure(intl, filterOpts);
  const [exportDialogOpen, setExportDialogOpen] = useState(false);
  const [wareIqDialogOpen, setWareIqDialogOpen] = useState(false);
  const [wareIqFailedOrders, setWareIqFailedOrders] = useState("");
  const [wareIqPushedOrders, setWareIqPushedOrders] = useState("");
  const pushToWareIqMutation = gql`
    mutation PushAllToWareIQ {
      pushAllToWareiq {
        pushedOrders {
          id
          number
        }
        failedOrders {
          id
          number
        }
      }
    }
  `;
  const pushOrdersAnchor = React.createRef<any>();
  const bulkFulfillOrderAnchor = React.createRef<any>();

  const { data: pluginData } = usePluginDetailQuery({
    displayLoader: true,
    variables: { id: "plugin.fraud_check" }
  });

  const handlePushOrdersAnchor = () => pushOrdersAnchor.current.click();

  const handleBulkFulfillAnchor = () => bulkFulfillOrderAnchor.current.click();

  const pushHighRiskOrder = pluginData && pluginData?.plugin.active

  const [pushRiskOrders, pushRiskOrdersOpts] = usePushRiskOrders({
    onCompleted: (data: any) => {
      const response = data?.pushRiskOrdersCsv;
      if (response?.sectionErrors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: response?.sectionErrors[0].message,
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
  // @ts-ignore
  const [pushToWareIq, data] = useMutation(pushToWareIqMutation);
  const notifyDownloadingStarted = () => {
    notify({
      status: "success",
      text: "Your download will begin shortly."
    });
  };

  const notifyDownloadSuccess = () => {
    notify({
      status: "success",
      text: "CSV was downloaded successfully."
    });
  };

  const notifyDownloadError = () => {
    notify({
      status: "error",
      text: "Downloading failed! Please try again."
    });
  };

  const downloadCsv = (
    choice: string,
    filter: OrderFilterInput,
    orders: OrderList_orders_edges_node[],
    count: number
  ) => {
    notifyDownloadingStarted();
    switch (choice) {
      case "currentPage": {
        parseArrayAndDownload(orders);
        // window.location.assign(window.location.href);
        break;
      }
      case "allOrders": {
        const ordersQuery = getAllOrdersQuery(count);
        axios
          .post(
            process.env.API_URI,
            {
              query: ordersQuery
            },
            {
              headers: {
                authorization: `JWT ${sessionStorage.getItem("auth")}`
              }
            }
          )
          .then(res => {
            if (res.data?.data?.exportOrders?.edges?.length === 0) {
              notify({
                status: "error",
                text: "No orders found! Try changing the filter"
              });
            } else {
              parseArrayAndDownload(
                res.data?.data?.exportOrders?.edges?.map(edge => edge.node)
              );
            }
          })
          // @ts-ignore
          .catch(err => notifyDownloadError());
        break;
      }
      case "ordersByDate": {
        const gte = new Date(filter?.created?.gte);
        const lte = new Date(filter?.created?.lte);
        if (filter?.created?.gte === filter?.created?.lte) {
          gte.setHours(0);
          lte.setHours(24);
        }
        const ordersQuery = getOrdersByDateQuery(
          gte.toISOString(),
          lte.toISOString(),
          count
        );
        axios
          .post(
            process.env.API_URI,
            {
              query: ordersQuery
            },
            {
              headers: {
                authorization: `JWT ${sessionStorage.getItem("auth")}`
              }
            }
          )
          .then(res => {
            if (res.data?.data?.exportOrders?.edges?.length === 0) {
              notify({
                status: "error",
                text: "No orders found! Try changing the filter"
              });
            } else {
              parseArrayAndDownload(
                res.data?.data?.exportOrders?.edges?.map(edge => edge.node)
              );
            }
          })
          // @ts-ignore
          .catch(err => notifyDownloadError());
        break;
      }
      case "ordersByStatus": {
        const ordersQuery = getOrdersByStatusQuery(filter?.status?.[0], count);
        axios
          .post(
            process.env.API_URI,
            {
              query: ordersQuery
            },
            {
              headers: {
                authorization: `JWT ${sessionStorage.getItem("auth")}`
              }
            }
          )
          .then(res => {
            if (res.data?.data?.exportOrders?.edges?.length === 0) {
              notify({
                status: "error",
                text: "No orders found! Try changing the filter"
              });
            } else {
              parseArrayAndDownload(
                res.data?.data?.exportOrders?.edges?.map(edge => edge.node)
              );
            }
          })
          // @ts-ignore
          .catch(err => notifyDownloadError());
        break;
      }
    }
    setExportDialogOpen(false);
  };

  const getFormattedDate = (date: string) => {
    const formattedDate = new Date(date);
    const ye = new Intl.DateTimeFormat("en", { year: "numeric" }).format(
      formattedDate
    );
    const mo = new Intl.DateTimeFormat("en", { month: "short" }).format(
      formattedDate
    );
    const da = new Intl.DateTimeFormat("en", { day: "2-digit" }).format(
      formattedDate
    );
    const hh = new Intl.DateTimeFormat("en", { hour: "numeric" })
      .format(formattedDate)
      .split(" ");
    const mm = new Intl.DateTimeFormat("en", { minute: "2-digit" }).format(
      formattedDate
    );
    return `${da}-${mo}-${ye} ${hh[0]}:${mm} ${hh[1]}`;
  };

  const getWareIqStatus = (
    metadata: OrderList_orders_edges_node_metadata[]
  ) => {
    const status = metadata?.find(data => data?.key === "wareiq_status");
    if (status) {
      return status?.value;
    }
    return "-";
  };

  const getAwbNumber = (metadata: OrderList_orders_edges_node_metadata[]) => {
    const awb = metadata?.find(data => data?.key === "awb");
    if (awb) {
      return awb?.value;
    }
    return "-";
  };

  const getPartnerName = (metadata: OrderList_orders_edges_node_metadata[]) => {
    const partner = metadata?.find(data => data?.key === "partner_name");
    if (partner) {
      return partner?.value;
    }
    return "-";
  };

  const getDate = (item: OrderList_orders_edges_node) => {
    const created = item?.metadata?.find(data => data?.key === "created_at");
    if (created) {
      return created?.value;
    } else {
      return getFormattedDate(item?.created);
    }
  };

  const getOrderId = (item: OrderList_orders_edges_node) => {
    const orderid = item?.metadata?.find(data => data?.key === "order_id");
    if (orderid) {
      return `LO-${orderid?.value}`;
    } else {
      return `LO-${item.number}`;
    }
  };

  const parseArrayAndDownload = (orders: OrderList_orders_edges_node[]) => {
    const billingAddress = [];
    const userEmail = [];
    const created = [];
    const number = [];
    const metadata = [];
    const privateMetadata = [];
    const voucher = [];
    const total = [];
    const id = [];
    const paymentStatus = [];
    const status = [];
    const payments = [];
    let items = orders.map(item => {
      item["Order Id"] = getOrderId(item);
      // @ts-ignore
      item.Name = `${item.billingAddress?.firstName} ${item.billingAddress?.lastName}`;
      // @ts-ignore
      item.Email = item.userEmail;
      // @ts-ignore
      item.State = item.billingAddress?.countryArea;
      // @ts-ignore
      item.City = item.billingAddress?.city;
      // @ts-ignore
      item.Pincode = item.billingAddress?.postalCode;
      // @ts-ignore
      item.Total = item.total?.gross?.amount;
      item["Order status"] = getWareIqStatus(
        item.privateMetadata !== null ? item.privateMetadata : ""
      );
      item["Payment status"] =
        item?.paymentStatus === "NOT_CHARGED" ? "Pending" : "Paid";
      // @ts-ignore
      item.Date = getDate(item);
      item["Payment method"] =
        item?.payments?.[0]?.gateway === "mirumee.payments.razorpay"
          ? "Online"
          : "COD";
      item["AWB No."] = getAwbNumber(
        item.privateMetadata !== null ? item.privateMetadata : ""
      );
      // @ts-ignore
      item.Partner = getPartnerName(item?.metadata);
      item["Coupon code"] =
        item?.voucher && item?.voucher?.code ? item?.voucher?.code : "-";
      billingAddress.push(item.billingAddress);
      delete item.billingAddress;
      created.push(item.created);
      delete item.created;
      number.push(item.number);
      delete item.number;
      metadata.push(item.metadata);
      delete item.metadata;
      voucher.push(item.voucher);
      delete item.voucher;
      privateMetadata.push(privateMetadata);
      delete item.privateMetadata;
      paymentStatus.push(item.paymentStatus);
      delete item.paymentStatus;
      payments.push(item.payments);
      delete item.payments;
      status.push(item.status);
      delete item.status;
      total.push(item.total);
      delete item.total;
      userEmail.push(item.userEmail);
      delete item.userEmail;
      id.push(item.id);
      delete item.id;
      delete item.__typename;
      return item;
    });
    let csv: string = "";
    const keysLength = Object.keys(items[0]).length;
    let keyCounter = 0;
    for (const key in items[0]) {
      csv += key + (keyCounter + 1 < keysLength ? "," : "\r\n");
      keyCounter++;
    }
    for (let row = 0; row < items.length; row++) {
      const keysAmount = Object.keys(items[row]).length;
      let keysCounter = 0;

      // if (row === 0) {
      //   for (const key in items[row]) {
      //     csv += key + (keysCounter + 1 < keysAmount ? "," : "\r\n");
      //     keysCounter++;
      //   }
      // } else {
      for (const key in items[row]) {
        let field: string = items?.[row]?.[key]?.toString();
        if (field?.includes(",")) {
          field = field?.replace(",", " ");
        }
        csv += field + (keysCounter + 1 < keysAmount ? "," : "\r\n");
        keysCounter++;
      }
      // }

      // keysCounter = 0;
    }
    const formattedDate = new Date();
    const ye = new Intl.DateTimeFormat("en", { year: "numeric" }).format(
      formattedDate
    );
    const mo = new Intl.DateTimeFormat("en", { month: "short" }).format(
      formattedDate
    );
    const da = new Intl.DateTimeFormat("en", { day: "2-digit" }).format(
      formattedDate
    );
    const hh = new Intl.DateTimeFormat("en", { hour: "numeric" })
      .format(formattedDate)
      .split(" ");
    const mm = new Intl.DateTimeFormat("en", { minute: "2-digit" }).format(
      formattedDate
    );
    const date = `${da}-${mo}-${ye}-${hh[0]}-${mm}-${hh[1]}`;
    const link = document.createElement("a");
    link.id = "download-csv";
    link.setAttribute(
      "href",
      "data:text/csv;charset=utf-8,%EF%BB%BF" + encodeURI(csv)
    );
    link.setAttribute("download", `Orders-${date}.csv`);
    document.body.appendChild(link);
    // @ts-ignore
    document.querySelector("#download-csv").click();
    link.remove();
    notifyDownloadSuccess();
    items = orders.map((item, index) => {
      item.billingAddress = billingAddress[index];
      item.created = created[index];
      item.number = number[index];
      item.id = id[index];
      item.metadata = metadata[index];
      item.total = total[index];
      item.paymentStatus = paymentStatus[index];
      item.voucher = voucher[index];
      item.status = status[index];
      item.userEmail = userEmail[index];
      item.payments = payments[index];
      item.privateMetadata = privateMetadata[index];
      return item;
    });
  };

  const syncWithWareIq = () => {
    pushToWareIq()
      // @ts-ignore
      .then(res => {
        setWareIqDialogOpen(true);
        setWareIqFailedOrders(
          res.data?.pushAllToWareiq?.failedOrders?.map(o => o.number).join(", ")
        );
        setWareIqPushedOrders(
          res.data?.pushAllToWareiq?.pushedOrders?.map(o => o.number).join(", ")
        );
        // notify({ status: "success", text: "All orders synced with wareIQ" });
      })
      // @ts-ignore
      .catch(err =>
        notify({ status: "error", text: "Syncing failed! Please try agaain." })
      );
  };

  const changeHandler = e => {
    const file = e.target.files[0];
    if (!file) {
      return;
    }
    pushRiskOrders({
      variables: {
        csvFile: file
      }
    });
    e.target.value = "";
  };

  let hideOrderBtn = JSON.parse(localStorage.getItem("isCustomerCare"));
  hideOrderBtn =
    hideOrderBtn.length > 0 &&
    hideOrderBtn[0].name.toLowerCase() === "Customer Care".toLowerCase();

  return (
    <>
      <Container>
        <PageHeader
          title={intl.formatMessage(sectionNames.orders)}
        >
          <div className={classes.headerContainer}>
            <Button
              color="secondary"
              variant="outlined"
              onClick={onExportOrder}
            >
              <FormattedMessage defaultMessage="Order Export" description="export" id="order_export" />
            </Button>

            <TypedPluginsDetailsQuery variables={{ id: "plugin.wareiq" }}>
              {({ data, loading }) => {
                if (loading) {
                  return <Skeleton />;
                }
                if (data && data.plugin && data.plugin.active) {
                  return (
                    <Button
                      color="secondary"
                      variant="outlined"
                      onClick={syncWithWareIq}
                    >
                      <FormattedMessage
                        defaultMessage="Sync with WareIQ"
                        description="wareiq"
                      />
                    </Button>
                  );
                }
              }}
            </TypedPluginsDetailsQuery>
            {pushHighRiskOrder && (
              <Button
                color="secondary"
                variant="outlined"
                onClick={handlePushOrdersAnchor}
                className={classes.pushOrder}
              >
                {pushRiskOrdersOpts.loading ? (
                  <div className={classes.colSpinner}>
                    <CircularProgress size={22} />
                  </div>
                ) : (
                  <FormattedMessage
                    defaultMessage="Push risk Orders"
                    description="button"
                    id="push_orders_to_shopify"
                  />
                )}
              </Button>
            )}
            <input
              className={classes.fileField}
              id="fileUploadPrice"
              onChange={changeHandler}
              type="file"
              ref={pushOrdersAnchor}
            />
            {maybe(() => hideOrderBtn === true) ? (
              <Skeleton />
            ) : (
              <Button color="primary" variant="contained" onClick={onAdd}>
                <FormattedMessage
                  defaultMessage="Create order"
                  description="button"
                />
              </Button>
            )}

            {menuItemStatus ? (
              <div className={classes.colSpinner}>
                <CircularProgress size={36} />
              </div>
            ) : (
              <CardMenu
                menuItems={[
                  {
                    label: intl.formatMessage({
                      defaultMessage: "Invoice export",
                      description: "export invoices for orders",
                      id: "invoice_export"
                    }),
                    onSelect: onInvoiceExport,
                    testId: "export_invoice"
                  },
                  {
                    label: intl.formatMessage({
                      defaultMessage: "Bulk fulfilment via CSV",
                      description: "bulk fulfilment via csv",
                      id: "bulk_fulfilment_via_csv"
                    }),
                    onSelect: handleBulkFulfillAnchor,
                    testId: "bulk_fulfilment_via_csv"
                  }
                ]}
                data-test="menu"
              />
            )}

          </div>

        </PageHeader>
        <input
          className={classes.fileField}
          id="fileBulkFulfillOrder"
          onChange={(e) => inputFileHandler(e, bulkFulfillOrder)}
          type="file"
          ref={bulkFulfillOrderAnchor}
        />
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
              defaultMessage: "All Orders",
              description: "tab name"
            })}
            filterStructure={filterStructure}
            searchPlaceholder={intl.formatMessage({
              defaultMessage: "Search Orders..."
            })}
          />
          <OrderList {...listProps} />
        </Card>

        <Dialog
          open={wareIqDialogOpen}
          onClose={() => setWareIqDialogOpen(false)}
        >
          <DialogTitle>{"Synced with WareIQ"}</DialogTitle>
          <DialogContent>
            <h4>Synced Orders:</h4>
            {wareIqPushedOrders?.length === 0 ? (
              "None"
            ) : (
              <p>{wareIqPushedOrders}</p>
            )}
            <br />
            <h4>Failed Orders:</h4>
            {wareIqFailedOrders?.length === 0 ? (
              "None"
            ) : (
              <p>{wareIqFailedOrders}</p>
            )}
          </DialogContent>
          <DialogActions>
            <Button
              color="primary"
              onClick={() => {
                setWareIqDialogOpen(false);
              }}
            >
              Close
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </>
  );
};
OrderListPage.displayName = "OrderListPage";
export default OrderListPage;
