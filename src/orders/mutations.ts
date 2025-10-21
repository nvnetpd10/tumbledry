import {
  invoiceErrorFragment,
  orderErrorFragment
} from "@saleor/fragments/errors";
// import {
//   fragmentOrderDetails,
//   fragmentOrderEvent,
//   invoiceFragment
// } from "@saleor/fragments/orders";
import makeMutation from "@saleor/hooks/makeMutation";
import gql from "graphql-tag";

// import { TypedMutation } from "../mutations";
// import {
//   BluedartShipmentCreate,
//   BluedartShipmentCreateVariables
// } from "./types/BluedartShipmentCreate";
// import { FulfillOrder, FulfillOrderVariables } from "./types/FulfillOrder";
// import {
//   InvoiceEmailSend,
//   InvoiceEmailSendVariables
// } from "./types/InvoiceEmailSend";
// import {
//   InvoiceRequest,
//   InvoiceRequestVariables
// } from "./types/InvoiceRequest";
// import { OrderAddNote, OrderAddNoteVariables } from "./types/OrderAddNote";
// import { OrderCancel, OrderCancelVariables } from "./types/OrderCancel";
// import { OrderCapture, OrderCaptureVariables } from "./types/OrderCapture";
// import {
//   OrderDraftBulkCancel,
//   OrderDraftBulkCancelVariables
// } from "./types/OrderDraftBulkCancel";
// import {
//   OrderDraftCancel,
//   OrderDraftCancelVariables
// } from "./types/OrderDraftCancel";
import { OrderDraftCreate } from "./types/OrderDraftCreate";
// import {
//   OrderDraftFinalize,
//   OrderDraftFinalizeVariables
// } from "./types/OrderDraftFinalize";
// import {
//   OrderDraftUpdate,
//   OrderDraftUpdateVariables
// } from "./types/OrderDraftUpdate";
// import {
//   OrderFulfillmentCancel,
//   OrderFulfillmentCancelVariables
// } from "./types/OrderFulfillmentCancel";
// import {
//   OrderFulfillmentUpdateTracking,
//   OrderFulfillmentUpdateTrackingVariables
// } from "./types/OrderFulfillmentUpdateTracking";
// import {
//   OrderLineDelete,
//   OrderLineDeleteVariables
// } from "./types/OrderLineDelete";
// import { OrderLinesAdd, OrderLinesAddVariables } from "./types/OrderLinesAdd";
// import {
//   OrderLineUpdate,
//   OrderLineUpdateVariables
// } from "./types/OrderLineUpdate";
// import {
//   OrderMarkAsPaid,
//   OrderMarkAsPaidVariables
// } from "./types/OrderMarkAsPaid";
// import { OrderRefund, OrderRefundVariables } from "./types/OrderRefund";
// import {
//   OrderShippingMethodUpdate,
//   OrderShippingMethodUpdateVariables
// } from "./types/OrderShippingMethodUpdate";
// import { OrderUpdate, OrderUpdateVariables } from "./types/OrderUpdate";
// import { OrderVoid, OrderVoidVariables } from "./types/OrderVoid";

// export const ordersExportMutation = gql`
//   mutation OrdersExport($input: ExportOrdersInput!) {
//     exportOrders(input: $input) {
//       exportFile {
//         id
//         status
//         url
//       }
//       errors: exportErrors {
//         code
//         field
//         message
//       }
//     }
//   }
// `;
// export const useOrdersExport = makeMutation<{}>(ordersExportMutation);

// export const exportInvoiceMutation = gql`
//   mutation BulkInvoiceExport($created: DateRangeInput, $orderIDs: [String]) {
//     bulkInvoiceExport(created: $created, orderIDs: $orderIDs) {
//       message
//       errors: invoiceErrors {
//         code
//         field
//         message
//       }
//     }
//   }
// `;
// export const useExportInvoice = makeMutation<{}>(exportInvoiceMutation);
// // OrdersExport,
// // OrdersExportVariables

// const orderCancelMutation = gql`
//   ${fragmentOrderDetails}
//   ${orderErrorFragment}
//   mutation OrderCancel($id: ID!) {
//     orderCancel(id: $id) {
//       errors: orderErrors {
//         ...OrderErrorFragment
//       }
//       order {
//         ...OrderDetailsFragment
//       }
//     }
//   }
// `;
// export const TypedOrderCancelMutation = TypedMutation<
//   OrderCancel,
//   OrderCancelVariables
// >(orderCancelMutation);

// const orderDraftCancelMutation = gql`
//   ${fragmentOrderDetails}
//   ${orderErrorFragment}
//   mutation OrderDraftCancel($id: ID!) {
//     draftOrderDelete(id: $id) {
//       errors: orderErrors {
//         ...OrderErrorFragment
//       }
//       order {
//         ...OrderDetailsFragment
//       }
//     }
//   }
// `;
// export const TypedOrderDraftCancelMutation = TypedMutation<
//   OrderDraftCancel,
//   OrderDraftCancelVariables
// >(orderDraftCancelMutation);

// const orderDraftBulkCancelMutation = gql`
//   ${orderErrorFragment}
//   mutation OrderDraftBulkCancel($ids: [ID]!) {
//     draftOrderBulkDelete(ids: $ids) {
//       errors: orderErrors {
//         ...OrderErrorFragment
//       }
//     }
//   }
// `;
// export const TypedOrderDraftBulkCancelMutation = TypedMutation<
//   OrderDraftBulkCancel,
//   OrderDraftBulkCancelVariables
// >(orderDraftBulkCancelMutation);

// const orderDraftFinalizeMutation = gql`
//   ${fragmentOrderDetails}
//   ${orderErrorFragment}
//   mutation OrderDraftFinalize($id: ID!) {
//     draftOrderComplete(id: $id) {
//       errors: orderErrors {
//         ...OrderErrorFragment
//       }
//       order {
//         ...OrderDetailsFragment
//       }
//     }
//   }
// `;
// export const TypedOrderDraftFinalizeMutation = TypedMutation<
//   OrderDraftFinalize,
//   OrderDraftFinalizeVariables
// >(orderDraftFinalizeMutation);

// const orderRefundMutation = gql`
//   ${fragmentOrderDetails}
//   ${orderErrorFragment}
//   mutation OrderRefund($id: ID!, $amount: PositiveDecimal!) {
//     orderRefund(id: $id, amount: $amount) {
//       errors: orderErrors {
//         ...OrderErrorFragment
//       }
//       order {
//         ...OrderDetailsFragment
//       }
//     }
//   }
// `;
// export const TypedOrderRefundMutation = TypedMutation<
//   OrderRefund,
//   OrderRefundVariables
// >(orderRefundMutation);

// const orderVoidMutation = gql`
//   ${fragmentOrderDetails}
//   ${orderErrorFragment}
//   mutation OrderVoid($id: ID!) {
//     orderVoid(id: $id) {
//       errors: orderErrors {
//         ...OrderErrorFragment
//       }
//       order {
//         ...OrderDetailsFragment
//       }
//     }
//   }
// `;
// export const TypedOrderVoidMutation = TypedMutation<
//   OrderVoid,
//   OrderVoidVariables
// >(orderVoidMutation);

// const orderMarkAsPaidMutation = gql`
//   ${fragmentOrderDetails}
//   ${orderErrorFragment}
//   mutation OrderMarkAsPaid($id: ID!) {
//     orderMarkAsPaid(id: $id) {
//       errors: orderErrors {
//         ...OrderErrorFragment
//       }
//       order {
//         ...OrderDetailsFragment
//       }
//     }
//   }
// `;
// export const TypedOrderMarkAsPaidMutation = TypedMutation<
//   OrderMarkAsPaid,
//   OrderMarkAsPaidVariables
// >(orderMarkAsPaidMutation);

// const orderCaptureMutation = gql`
//   ${fragmentOrderDetails}
//   ${orderErrorFragment}
//   mutation OrderCapture($id: ID!, $amount: PositiveDecimal!) {
//     orderCapture(id: $id, amount: $amount) {
//       errors: orderErrors {
//         ...OrderErrorFragment
//       }
//       order {
//         ...OrderDetailsFragment
//       }
//     }
//   }
// `;
// export const TypedOrderCaptureMutation = TypedMutation<
//   OrderCapture,
//   OrderCaptureVariables
// >(orderCaptureMutation);

// const orderFulfillmentUpdateTrackingMutation = gql`
//   ${fragmentOrderDetails}
//   ${orderErrorFragment}
//   mutation OrderFulfillmentUpdateTracking(
//     $id: ID!
//     $input: FulfillmentUpdateTrackingInput!
//   ) {
//     orderFulfillmentUpdateTracking(id: $id, input: $input) {
//       errors: orderErrors {
//         ...OrderErrorFragment
//       }
//       order {
//         ...OrderDetailsFragment
//       }
//     }
//   }
// `;
// export const TypedOrderFulfillmentUpdateTrackingMutation = TypedMutation<
//   OrderFulfillmentUpdateTracking,
//   OrderFulfillmentUpdateTrackingVariables
// >(orderFulfillmentUpdateTrackingMutation);

// const orderFulfillmentCancelMutation = gql`
//   ${fragmentOrderDetails}
//   ${orderErrorFragment}
//   mutation OrderFulfillmentCancel($id: ID!, $input: FulfillmentCancelInput!) {
//     orderFulfillmentCancel(id: $id, input: $input) {
//       errors: orderErrors {
//         ...OrderErrorFragment
//       }
//       order {
//         ...OrderDetailsFragment
//       }
//     }
//   }
// `;
// export const TypedOrderFulfillmentCancelMutation = TypedMutation<
//   OrderFulfillmentCancel,
//   OrderFulfillmentCancelVariables
// >(orderFulfillmentCancelMutation);

// const orderAddNoteMutation = gql`
//   ${fragmentOrderEvent}
//   ${orderErrorFragment}
//   mutation OrderAddNote($order: ID!, $input: OrderAddNoteInput!) {
//     orderAddNote(order: $order, input: $input) {
//       errors: orderErrors {
//         ...OrderErrorFragment
//       }
//       order {
//         id
//         events {
//           ...OrderEventFragment
//         }
//       }
//     }
//   }
// `;
// export const TypedOrderAddNoteMutation = TypedMutation<
//   OrderAddNote,
//   OrderAddNoteVariables
// >(orderAddNoteMutation);

// const orderUpdateMutation = gql`
//   ${fragmentOrderDetails}
//   ${orderErrorFragment}
//   mutation OrderUpdate($id: ID!, $input: OrderUpdateInput!) {
//     orderUpdate(id: $id, input: $input) {
//       errors: orderErrors {
//         ...OrderErrorFragment
//       }
//       order {
//         ...OrderDetailsFragment
//       }
//     }
//   }
// `;
// export const TypedOrderUpdateMutation = TypedMutation<
//   OrderUpdate,
//   OrderUpdateVariables
// >(orderUpdateMutation);

// const orderDraftUpdateMutation = gql`
//   ${fragmentOrderDetails}
//   ${orderErrorFragment}
//   mutation OrderDraftUpdate($id: ID!, $input: DraftOrderInput!) {
//     draftOrderUpdate(id: $id, input: $input) {
//       errors: orderErrors {
//         ...OrderErrorFragment
//       }
//       order {
//         ...OrderDetailsFragment
//       }
//     }
//   }
// `;

// export const useOrderDraftUpdate = makeMutation(orderDraftUpdateMutation);

// export const TypedOrderDraftUpdateMutation = TypedMutation<
//   OrderDraftUpdate,
//   OrderDraftUpdateVariables
// >(orderDraftUpdateMutation);

// const orderShippingMethodUpdateMutation = gql`
//   ${orderErrorFragment}
//   mutation OrderShippingMethodUpdate(
//     $id: ID!
//     $input: OrderUpdateShippingInput!
//   ) {
//     orderUpdateShipping(order: $id, input: $input) {
//       errors: orderErrors {
//         ...OrderErrorFragment
//       }
//       order {
//         availableShippingMethods {
//           id
//           name
//         }
//         id
//         shippingMethod {
//           id
//           name
//           price {
//             amount
//             currency
//           }
//         }
//         shippingMethodName
//         shippingPrice {
//           gross {
//             amount
//             currency
//           }
//         }
//       }
//     }
//   }
// `;
// export const TypedOrderShippingMethodUpdateMutation = TypedMutation<
//   OrderShippingMethodUpdate,
//   OrderShippingMethodUpdateVariables
// >(orderShippingMethodUpdateMutation);

const orderDraftCreateMutation = gql`
  ${orderErrorFragment}
  mutation OrderDraftCreate {
    draftOrderCreate(input: {}) {
      errors: orderErrors {
        ...OrderErrorFragment
      }
      order {
        id
      }
    }
  }
`;
export const useOrderDraftCreateMutation = makeMutation<OrderDraftCreate, {}>(
  orderDraftCreateMutation
);

// const orderLineDeleteMutation = gql`
//   ${fragmentOrderDetails}
//   ${orderErrorFragment}
//   mutation OrderLineDelete($id: ID!) {
//     draftOrderLineDelete(id: $id) {
//       errors: orderErrors {
//         ...OrderErrorFragment
//       }
//       order {
//         ...OrderDetailsFragment
//       }
//     }
//   }
// `;
// export const TypedOrderLineDeleteMutation = TypedMutation<
//   OrderLineDelete,
//   OrderLineDeleteVariables
// >(orderLineDeleteMutation);

// const orderLinesAddMutation = gql`
//   ${fragmentOrderDetails}
//   ${orderErrorFragment}
//   mutation OrderLinesAdd($id: ID!, $input: [OrderLineCreateInput]!) {
//     draftOrderLinesCreate(id: $id, input: $input) {
//       errors: orderErrors {
//         ...OrderErrorFragment
//       }
//       order {
//         ...OrderDetailsFragment
//       }
//     }
//   }
// `;
// export const TypedOrderLinesAddMutation = TypedMutation<
//   OrderLinesAdd,
//   OrderLinesAddVariables
// >(orderLinesAddMutation);

// const orderLineUpdateMutation = gql`
//   ${fragmentOrderDetails}
//   ${orderErrorFragment}
//   mutation OrderLineUpdate($id: ID!, $input: OrderLineInput!) {
//     draftOrderLineUpdate(id: $id, input: $input) {
//       errors: orderErrors {
//         ...OrderErrorFragment
//       }
//       order {
//         ...OrderDetailsFragment
//       }
//     }
//   }
// `;
// export const TypedOrderLineUpdateMutation = TypedMutation<
//   OrderLineUpdate,
//   OrderLineUpdateVariables
// >(orderLineUpdateMutation);

// const fulfillOrder = gql`
//   ${fragmentOrderDetails}
//   ${orderErrorFragment}
//   mutation FulfillOrder($orderId: ID!, $input: OrderFulfillInput!) {
//     orderFulfill(order: $orderId, input: $input) {
//       errors: orderErrors {
//         ...OrderErrorFragment
//         warehouse
//         orderLine
//       }
//       order {
//         ...OrderDetailsFragment
//       }
//     }
//   }
// `;
// export const useOrderFulfill = makeMutation<
//   FulfillOrder,
//   FulfillOrderVariables
// >(fulfillOrder);

// const invoiceRequestMutation = gql`
//   ${invoiceErrorFragment}
//   ${invoiceFragment}
//   mutation InvoiceRequest($orderId: ID!) {
//     invoiceRequest(orderId: $orderId) {
//       errors: invoiceErrors {
//         ...InvoiceErrorFragment
//       }
//       invoice {
//         ...InvoiceFragment
//       }
//       order {
//         id
//         invoices {
//           ...InvoiceFragment
//         }
//       }
//     }
//   }
// `;
// export const TypedInvoiceRequestMutation = TypedMutation<
//   InvoiceRequest,
//   InvoiceRequestVariables
// >(invoiceRequestMutation);

// const invoiceEmailSendMutation = gql`
//   ${invoiceErrorFragment}
//   ${invoiceFragment}
//   mutation InvoiceEmailSend($id: ID!) {
//     invoiceSendEmail(id: $id) {
//       errors: invoiceErrors {
//         ...InvoiceErrorFragment
//       }
//       invoice {
//         ...InvoiceFragment
//       }
//     }
//   }
// `;
// export const TypedInvoiceEmailSendMutation = TypedMutation<
//   InvoiceEmailSend,
//   InvoiceEmailSendVariables
// >(invoiceEmailSendMutation);

// const bluedartShipmentCreate = gql`
//   mutation BluedartShipmentCreate($orders: [ID]) {
//     bluedartShipmentCreate(orders: $orders) {
//       __typename
//     }
//   }
// `;

// export const useBluedartShipmentCreate = makeMutation<
//   BluedartShipmentCreate,
//   BluedartShipmentCreateVariables
// >(bluedartShipmentCreate);

// export const orderBulkCaptureMutation = gql`
//   mutation OrderBulkCapture($ids: [ID!]!) {
//     orderBulkCapture(ids: $ids) {
//       count
//       orderErrors {
//         field
//         message
//         code
//       }
//       errors {
//         field
//         message
//       }
//     }
//   }
// `;
// export const useOrderBulkCaptureMutation = makeMutation(
//   orderBulkCaptureMutation
// );

// export const draftOrderAddPromoCode = gql`
//   mutation DraftOrderAddPromoCode($input: SaleorVoucherInput!) {
//     draftOrderAddPromoCode(input: $input) {
//       order {
//         id
//       }
//       orderErrors {
//         field
//         message
//         code
//       }
//     }
//   }
// `;

// export const useDraftOrderAddCode = makeMutation(draftOrderAddPromoCode);

// export const draftOrderRemovePromoCode = gql`
//   mutation DraftOrderRemovePromoCode($orderId: ID!) {
//     draftOrderRemovePromoCode(orderId: $orderId) {
//       order {
//         id
//       }
//       orderErrors {
//         field
//         message
//         code
//       }
//     }
//   }
// `;

// export const useDraftOrderRemoveCode = makeMutation<{}>(
//   draftOrderRemovePromoCode
// );

// export const draftOrderApplyPrepaid = gql`
//   mutation DraftOrderApplyPrePaid($orderId: ID!) {
//     draftOrderApplyPrepaid(orderId: $orderId) {
//       order {
//         id
//       }
//       orderErrors {
//         field
//         message
//         code
//       }
//     }
//   }
// `;

// export const useDraftOrderApplyPrepaid = makeMutation(draftOrderApplyPrepaid);

// export const draftOrderApplyWallet = gql`
//   mutation DraftOrderApplyWallet($orderId: ID!) {
//     draftOrderApplyWallet(orderId: $orderId) {
//       order {
//         id
//         discount {
//           amount
//         }
//       }
//       orderErrors {
//         field
//         message
//         code
//       }
//     }
//   }
// `;

// export const useDraftOrderApplyWallet = makeMutation(draftOrderApplyWallet);

// export const draftOrderRemoveWallet = gql`
//   mutation DraftOrderRemoveWallet($orderId: ID!) {
//     draftOrderRemoveWallet(orderId: $orderId) {
//       order {
//         id
//         discount {
//           amount
//         }
//       }
//       orderErrors {
//         field
//         message
//         code
//       }
//     }
//   }
// `;

// export const useDraftOrderRemoveWallet = makeMutation(draftOrderRemoveWallet);

// export const draftOrderRemovePrepaid = gql`
//   mutation DraftOrderRemovePrePaid($orderId: ID!) {
//     draftOrderRemovePrepaid(orderId: $orderId) {
//       order {
//         id
//       }
//       orderErrors {
//         field
//         message
//         code
//       }
//     }
//   }
// `;

// export const useDraftOrderRemovePrepaid = makeMutation(draftOrderRemovePrepaid);

// export const draftOrderApplyCod = gql`
//   mutation DraftOrderApplyCOD($orderId: ID!) {
//     draftOrderApplyCod(orderId: $orderId) {
//       order {
//         id
//       }
//       orderErrors {
//         field
//         message
//         code
//       }
//     }
//   }
// `;

// export const useDraftOrderApplyCOD = makeMutation(draftOrderApplyCod);

// export const draftOrderRemoveCod = gql`
//   mutation DraftOrderRemoveCOD($orderId: ID!) {
//     draftOrderRemoveCod(orderId: $orderId) {
//       order {
//         id
//       }
//       orderErrors {
//         field
//         message
//         code
//       }
//     }
//   }
// `;

// export const useDraftOrderRemoveCOD = makeMutation(draftOrderRemoveCod);

// export const sendOrderEmail = gql`
//   mutation SendOrderEmail($orderId: ID!) {
//     sendOrderEmail(orderId: $orderId) {
//       order {
//         id
//       }
//       orderErrors {
//         field
//         message
//         code
//       }
//     }
//   }
// `;

// export const useSendOrderEmail = makeMutation(sendOrderEmail);

// export const cloneOrder = gql`
//   mutation DraftOrderCreateFromOrderId($orderId: ID!) {
//     draftOrderCreateFromOrderId(orderId: $orderId) {
//       order {
//         id
//         metadata {
//           key
//           value
//         }
//       }
//       orderErrors {
//         field
//         message
//         code
//       }
//     }
//   }
// `;

// export const useCloneOrder = makeMutation(cloneOrder);

// export const DRAFT_ORDER_LINES_BULK_DELETE = gql`
//   mutation draftOrderLinesBulkDelete($ids: [ID]!) {
//     draftOrderLinesBulkDelete(ids: $ids) {
//       count
//       orderErrors {
//         field
//         message
//         code
//         warehouse
//         orderLine
//       }
//     }
//   }
// `;

// export const usedraftOrderLinesBulkDelete = makeMutation(
//   DRAFT_ORDER_LINES_BULK_DELETE
// );

// export const pushRiskOrders = gql`
//   mutation PushRiskOrderCSV($csvFile: Upload!) {
//     pushRiskOrdersCsv(csvFile: $csvFile) {
//       message
//       sectionErrors {
//         field
//         message
//         code
//       }
//     }
//   }
// `;

// export const usePushRiskOrders = makeMutation(pushRiskOrders);

// export const orderBulkFulfillCsv = gql`
//   mutation OrderBulkFulfillCSV($csvFile: Upload!) {
//     orderBulkFulfillCsv(csvFile: $csvFile) {
//       message
//       orderErrors {
//         field
//         message
//         code
//       }
//     }
//   }
// `;

// export const useOrderBulkFulfillCsv = makeMutation(orderBulkFulfillCsv);
