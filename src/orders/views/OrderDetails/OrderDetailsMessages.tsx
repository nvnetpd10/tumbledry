import messages from "@saleor/containers/BackgroundTasks/messages";
import useNavigator from "@saleor/hooks/useNavigator";
import useNotifier from "@saleor/hooks/useNotifier";
import createDialogActionHandlers from "@saleor/utils/handlers/dialogActionHandlers";
import React from "react";
import { useIntl } from "react-intl";

import { InvoiceEmailSend } from "../../types/InvoiceEmailSend";
import { InvoiceRequest } from "../../types/InvoiceRequest";
import { OrderAddNote } from "../../types/OrderAddNote";
import { OrderCancel } from "../../types/OrderCancel";
import { OrderCapture } from "../../types/OrderCapture";
import { OrderDraftCancel } from "../../types/OrderDraftCancel";
import { OrderDraftFinalize } from "../../types/OrderDraftFinalize";
import { OrderDraftUpdate } from "../../types/OrderDraftUpdate";
import { OrderFulfillmentCancel } from "../../types/OrderFulfillmentCancel";
import { OrderFulfillmentUpdateTracking } from "../../types/OrderFulfillmentUpdateTracking";
import { OrderLineDelete } from "../../types/OrderLineDelete";
import { OrderLinesAdd } from "../../types/OrderLinesAdd";
import { OrderLineUpdate } from "../../types/OrderLineUpdate";
import { OrderMarkAsPaid } from "../../types/OrderMarkAsPaid";
import { OrderRefund } from "../../types/OrderRefund";
import { OrderShippingMethodUpdate } from "../../types/OrderShippingMethodUpdate";
import { OrderUpdate } from "../../types/OrderUpdate";
import { OrderVoid } from "../../types/OrderVoid";
import { orderUrl, OrderUrlQueryParams } from "../../urls";

interface OrderDetailsMessages {
  children: (props: {
    handleDraftCancel: (data: OrderDraftCancel) => void;
    handleDraftFinalize: (data: OrderDraftFinalize) => void;
    handleDraftUpdate: (data: OrderDraftUpdate) => void;
    handleNoteAdd: (data: OrderAddNote) => void;
    handleOrderCancel: (data: OrderCancel) => void;
    handleOrderFulfillmentCancel: (data: OrderFulfillmentCancel) => void;
    handleOrderFulfillmentUpdate: (
      data: OrderFulfillmentUpdateTracking
    ) => void;
    handleOrderLinesAdd: (data: OrderLinesAdd) => void;
    handleOrderLineDelete: (data: OrderLineDelete) => void;
    handleOrderLineUpdate: (data: OrderLineUpdate) => void;
    handleOrderMarkAsPaid: (data: OrderMarkAsPaid) => void;
    handleOrderVoid: (data: OrderVoid) => void;
    handlePaymentCapture: (data: OrderCapture) => void;
    handlePaymentRefund: (data: OrderRefund) => void;
    handleShippingMethodUpdate: (data: OrderShippingMethodUpdate) => void;
    handleUpdate: (data: OrderUpdate) => void;
    handleInvoiceGeneratePending: (data: InvoiceRequest) => void;
    handleInvoiceGenerateFinished: (data: InvoiceRequest) => void;
    handleInvoiceSend: (data: InvoiceEmailSend) => void;
  }) => React.ReactElement;
  id: string;
  params: OrderUrlQueryParams;
}

export const OrderDetailsMessages: React.FC<OrderDetailsMessages> = ({
  children,
  id,
  params
}) => {
  const navigate = useNavigator();
  const pushMessage = useNotifier();
  const intl = useIntl();

  const [, closeModal] = createDialogActionHandlers(
    navigate,
    params => orderUrl(id, params),
    params
  );

  const handlePaymentCapture = (data: OrderCapture) => {
    const errs = data?.orderCapture?.errors;
    if (errs?.length === 0) {
      pushMessage({
        status: "success",
        text: intl.formatMessage({
          defaultMessage: "Payment successfully captured",
          id: "Payment_capture_success"
        })
      });
      closeModal();
    } else {
      pushMessage({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: errs[0].message,
          description: "payment capture failed",
          id: "payment_capture_failed"
        })
      });
    }
  };
  const handlePaymentRefund = (data: OrderRefund) => {
    const errs = data.orderRefund?.errors;
    if (errs?.length === 0) {
      pushMessage({
        status: "success",
        text: intl.formatMessage({
          defaultMessage: "Payment successfully refunded",
          id: "payment_refund_success"
        })
      });
      closeModal();
    } else {
      pushMessage({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: errs[0].message,
          description: "payment refund failed",
          id: "payment_refund_failed"
        })
      });
    }
  };
  const handleOrderMarkAsPaid = (data: OrderMarkAsPaid) => {
    const errs = data.orderMarkAsPaid?.errors;
    if (errs?.length === 0) {
      pushMessage({
        status: "success",
        text: intl.formatMessage({
          defaultMessage: "Order marked as paid",
          id: "order_mark_success"
        })
      });
      closeModal();
    } else {
      pushMessage({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: errs[0].message,
          description: "order mark failed",
          id: "order_mark_failed"
        })
      });
    }
  };
  const handleOrderCancel = (data: OrderCancel) => {
    const errs = data.orderCancel?.errors;
    if (errs?.length === 0) {
      pushMessage({
        status: "success",
        text: intl.formatMessage({
          defaultMessage: "Order successfully cancelled",
          id: "order_cancel_success"
        })
      });
      closeModal();
    } else {
      pushMessage({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: errs[0].message,
          description: "order cancel failed",
          id: "order_cancel_failed"
        })
      });
    }
  };
  const handleDraftCancel = (data: OrderDraftCancel) => {
    const errs = data.draftOrderDelete?.errors;
    if (errs?.length === 0) {
      pushMessage({
        status: "success",
        text: intl.formatMessage({
          defaultMessage: "Order successfully cancelled",
          id: "draft_cancel_success"
        })
      });
      closeModal();
    } else {
      pushMessage({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: errs[0].message,
          description: "draft cancel failed",
          id: "draft_cancel_failed"
        })
      });
    }
  };
  const handleOrderVoid = (data: OrderVoid) => {
    const errs = data.orderVoid?.errors;
    if (errs?.length === 0) {
      pushMessage({
        status: "success",
        text: intl.formatMessage({
          defaultMessage: "Order payment successfully voided",
          id: "order_void_success"
        })
      });
      closeModal();
    } else {
      pushMessage({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: errs[0].message,
          description: "order void failed",
          id: "order_void_failed"
        })
      });
    }
  };
  const handleNoteAdd = (data: OrderAddNote) => {
    const errs = data.orderAddNote?.errors;
    if (errs?.length === 0) {
      pushMessage({
        status: "success",
        text: intl.formatMessage({
          defaultMessage: "Note successfully added",
          id: "note_add_success"
        })
      });
    } else {
      pushMessage({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: errs[0].message,
          description: "note add failed",
          id: "note_add_failed"
        })
      });
    }
  };
  const handleUpdate = (data: OrderUpdate) => {
    const errs = data.orderUpdate?.errors;
    if (errs?.length === 0) {
      pushMessage({
        status: "success",
        text: intl.formatMessage({
          defaultMessage: "Order successfully updated",
          id: "order_update_success"
        })
      });
      closeModal();
    } else {
      pushMessage({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: errs[0].message,
          description: "order update failed",
          id: "order_update_failed"
        })
      });
    }
  };
  const handleDraftUpdate = (data: OrderDraftUpdate) => {
    const errs = data.draftOrderUpdate?.errors;
    if (errs?.length === 0) {
      pushMessage({
        status: "success",
        text: intl.formatMessage({
          defaultMessage: "Order successfully updated",
          id: "draft_update_success"
        })
      });
    } else {
      pushMessage({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: errs[0].message,
          description: "draft update failed",
          id: "draft_update_failed"
        })
      });
    }
    closeModal();
  };
  const handleShippingMethodUpdate = (data: OrderShippingMethodUpdate) => {
    const errs = data.orderUpdateShipping?.errors;
    if (errs?.length === 0) {
      pushMessage({
        status: "success",
        text: intl.formatMessage({
          defaultMessage: "Shipping method successfully updated",
          id: "shipping_update_seccess"
        })
      });
      closeModal();
    } else {
      pushMessage({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: errs[0].message,
          description: "shipping update failed",
          id: "shipping_update_failed"
        })
      });
    }
  };
  const handleOrderLineDelete = (data: OrderLineDelete) => {
    const errs = data.draftOrderLineDelete?.errors;
    if (errs?.length === 0) {
      pushMessage({
        status: "success",
        text: intl.formatMessage({
          defaultMessage: "Order line deleted",
          id: "order_line_delete_success"
        })
      });
    } else {
      pushMessage({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: errs[0].message,
          description: "order line delete failed",
          id: "order_line_delete_failed"
        })
      });
    }
  };
  const handleOrderLinesAdd = (data: OrderLinesAdd) => {
    const errs = data.draftOrderLinesCreate?.errors;
    if (errs?.length === 0) {
      pushMessage({
        status: "success",
        text: intl.formatMessage({
          defaultMessage: "Order line added",
          id: "order_line_add_success"
        })
      });
      closeModal();
    } else {
      pushMessage({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: errs[0].message,
          description: "order line add failed",
          id: "order_line_add_failed"
        })
      });
    }
  };
  const handleOrderLineUpdate = (data: OrderLineUpdate) => {
    const errs = data.draftOrderLineUpdate?.errors;
    if (errs?.length === 0) {
      pushMessage({
        status: "success",
        text: intl.formatMessage({
          defaultMessage: "Order line updated",
          id: "order_line_update_success"
        })
      });
    } else {
      pushMessage({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: errs[0].message,
          description: "order line update failed",
          id: "order_line_update_success"
        })
      });
    }
  };
  const handleOrderFulfillmentCancel = (data: OrderFulfillmentCancel) => {
    const errs = data.orderFulfillmentCancel?.errors;
    if (errs?.length === 0) {
      pushMessage({
        status: "success",
        text: intl.formatMessage({
          defaultMessage: "Fulfillment successfully cancelled",
          id: "Fulfillment_cancel_success"
        })
      });
      closeModal();
    } else {
      pushMessage({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: errs[0].message,
          description: "Fulfillment cancel failed",
          id: "Fulfillment_cancel_failed"
        })
      });
    }
  };
  const handleOrderFulfillmentUpdate = (
    data: OrderFulfillmentUpdateTracking
  ) => {
    const errs = data.orderFulfillmentUpdateTracking?.errors;
    if (errs?.length === 0) {
      pushMessage({
        status: "success",
        text: intl.formatMessage({
          defaultMessage: "Fulfillment successfully updated",
          id: "Fulfillment_update_success"
        })
      });
      closeModal();
    } else {
      pushMessage({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: errs[0].message,
          description: "Fulfillment update failed",
          id: "Fulfillment_update_failed"
        })
      });
    }
  };
  const handleDraftFinalize = (data: OrderDraftFinalize) => {
    const errs = data.draftOrderComplete?.errors;
    if (errs?.length === 0) {
      pushMessage({
        status: "success",
        text: intl.formatMessage({
          defaultMessage: "Draft order successfully finalized",
          id: "draft_finalize_success"
        })
      });
    } else {
      pushMessage({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: errs[0].message,
          description: "draft finalize failed",
          id: "draft_finalize_failed"
        })
      });
    }
  };
  const handleInvoiceGeneratePending = (data: InvoiceRequest) => {
    const errs = data.invoiceRequest?.errors;
    if (errs?.length === 0) {
      pushMessage({
        text: intl.formatMessage({
          defaultMessage:
            "We’re generating the invoice you requested. Please wait a couple of moments",
          id: "generating_invoice"
        }),
        title: intl.formatMessage({
          defaultMessage: "Invoice is Generating",
          id: "invoice_generate_pending_success"
        })
      });
      closeModal();
    } else {
      pushMessage({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: errs[0].message,
          description: "invoice generate pending failed",
          id: "invoice_generate_pending_failed"
        })
      });
    }
  };
  const handleInvoiceGenerateFinished = (data: InvoiceRequest) => {
    const errs = data.invoiceRequest?.errors;
    if (errs?.length === 0) {
      pushMessage({
        status: "success",
        text: intl.formatMessage(messages.invoiceGenerateFinishedText),
        title: intl.formatMessage(messages.invoiceGenerateFinishedTitle)
      });
      closeModal();
    } else {
      pushMessage({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: errs[0].message,
          description: "invoice generate finish failed",
          id: "invoice_generate_finish_failed"
        })
      });
    }
  };
  const handleInvoiceSend = (data: InvoiceEmailSend) => {
    const errs = data.invoiceSendEmail?.errors;
    if (errs?.length === 0) {
      pushMessage({
        text: intl.formatMessage({
          defaultMessage: "Invoice email sent",
          id: "invoice_email_success"
        })
      });
      closeModal();
    } else {
      pushMessage({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: errs[0].message,
          description: "invoice email failed",
          id: "invoice_email_failed"
        })
      });
    }
  };

  return children({
    handleDraftCancel,
    handleDraftFinalize,
    handleDraftUpdate,
    handleInvoiceGenerateFinished,
    handleInvoiceGeneratePending,
    handleInvoiceSend,
    handleNoteAdd,
    handleOrderCancel,
    handleOrderFulfillmentCancel,
    handleOrderFulfillmentUpdate,
    handleOrderLineDelete,
    handleOrderLineUpdate,
    handleOrderLinesAdd,
    handleOrderMarkAsPaid,
    handleOrderVoid,
    handlePaymentCapture,
    handlePaymentRefund,
    handleShippingMethodUpdate,
    handleUpdate
  });
};
