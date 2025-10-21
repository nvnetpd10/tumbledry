import { Checkbox, FormControlLabel, TextField } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import Link from "@saleor/components/Link";
import Money from "@saleor/components/Money";
import Skeleton from "@saleor/components/Skeleton";
import React, { useState } from "react";
import { FormattedMessage } from "react-intl";

import useNotifier from "../../../hooks/useNotifier";
import { getMetaDataValue, maybe } from "../../../misc";
// import { TypedMutation } from "../../../mutations";
import {
  useDraftOrderApplyCOD,
  useDraftOrderApplyPrepaid,
  useDraftOrderApplyWallet,
  useDraftOrderRemoveCOD,
  useDraftOrderRemoveCode,
  useDraftOrderRemovePrepaid,
  useDraftOrderRemoveWallet
  // useUpdatePaymentMethod
} from "../../mutations";
import { OrderDetails_order } from "../../types/OrderDetails";

const useStyles = makeStyles(
  theme => ({
    root: {
      ...theme.typography.body1,
      lineHeight: 1.9,
      width: "100%"
    },
    textRight: {
      textAlign: "right"
    },
    addDiscount: {
      textDecoration: "underline",
      cursor: "pointer",
      "&:hover": {
        textDecoration: "none"
      }
    },
    checkBoxContainer: {
      display: "flex",
      flexDirection: "column"
    },
    textInput: {
      margin: "8px 0"
    }
  }),
  { name: "OrderDraftDetailsSummary" }
);

interface OrderDraftDetailsSummaryProps {
  order: OrderDetails_order;
  onShippingMethodEdit: () => void;
  onAddDiscount: () => void;
  recall: any;
  setPaymentId: any;
  paymentId: any;
  disabled: boolean;
  checkPrepaid: boolean;
  setCheckPrepaid: any;
  prepaidDiscount: any;
  checkCod: boolean;
  setCheckCod: any;
  CODCharge: string;
  walletBalance: number;
  recallWallet: () => void;
  checkWallet: any;
  setCheckWallet: any;
  walletDiscount: any;
}

const OrderDraftDetailsSummary: React.FC<OrderDraftDetailsSummaryProps> = props => {
  const {
    order,
    onShippingMethodEdit,
    onAddDiscount,
    recall,
    setPaymentId,
    paymentId,
    disabled,
    checkPrepaid,
    setCheckPrepaid,
    prepaidDiscount,
    checkCod,
    setCheckCod,
    CODCharge,
    walletBalance,
    recallWallet,
    checkWallet,
    setCheckWallet,
    walletDiscount
  } = props;
  const notify = useNotifier();
  const meta = order?.metadata;
  const couponDiscount = meta && getMetaDataValue(meta, "coupon_discount");


  const isVoucherCodelengthMax = order?.voucher?.code && order?.voucher?.code.length >= 30 ? true : false;

  const [applyWallet] = useDraftOrderApplyWallet({
    onCompleted: (data: any) => {
      const errors = data.draftOrderApplyWallet.orderErrors;
      if (!errors.length) {
        recall();
        recallWallet();
        notify({
          status: "success",
          text: "Wallet Applied Successfully!"
        });
      } else {
        notify({
          status: "error",
          text: errors[0].message
        });
      }
    }
  });

  const [removeWallet] = useDraftOrderRemoveWallet({
    onCompleted: (data: any) => {
      const errors = data.draftOrderRemoveWallet.orderErrors;
      if (!errors.length) {
        recall();
        recallWallet();
        notify({
          status: "success",
          text: "Wallet Removed Successfully!"
        });
      } else {
        notify({
          status: "error",
          text: errors[0].message
        });
      }
    }
  });

  const [removeCode] = useDraftOrderRemoveCode({
    onCompleted: (data: any) => {
      if (!data.draftOrderRemovePromoCode.orderErrors.length) {
        recall();
        notify({
          status: "success",
          text: "Removed Successfully!"
        });
      } else {
        notify({
          status: "error",
          text: "Failed!"
        });
      }
    }
  });

  const [applyPrepaid] = useDraftOrderApplyPrepaid({
    onCompleted: (data: any) => {
      const errors = data.draftOrderApplyPrepaid.orderErrors;
      if (!errors.length) {
        recall();
        notify({
          status: "success",
          text: "Prepaid Applied Successfully!"
        });
      } else {
        notify({
          status: "error",
          text: errors[0].message
        });
      }
    }
  });

  const [removePrepaid] = useDraftOrderRemovePrepaid({
    onCompleted: (data: any) => {
      const errors = data.draftOrderRemovePrepaid.orderErrors;
      if (!errors.length) {
        recall();
        notify({
          status: "success",
          text: "Prepaid Removed Successfully!"
        });
      } else {
        notify({
          status: "error",
          text: errors[0].message
        });
      }
    }
  });

  const [applyCod] = useDraftOrderApplyCOD({
    onCompleted: (data: any) => {
      const errors = data.draftOrderApplyCod.orderErrors;
      if (!errors.length) {
        recall();
        notify({
          status: "success",
          text: "COD Applied Successfully!"
        });
      } else {
        notify({
          status: "error",
          text: errors[0].message
        });
      }
    }
  });

  const [removeCod] = useDraftOrderRemoveCOD({
    onCompleted: (data: any) => {
      const errors = data.draftOrderRemoveCod.orderErrors;
      if (!errors.length) {
        recall();
        notify({
          status: "success",
          text: "COD Removed Successfully!"
        });
      } else {
        notify({
          status: "error",
          text: errors[0].message
        });
      }
    }
  });

  const codHandler = () => {
    if (!checkCod) {
      applyCod({
        variables: {
          orderId: order.id
        }
      });
    } else {
      removeCod({
        variables: {
          orderId: order.id
        }
      });
    }
  };

  const walletHandler = () => {
    if (!checkWallet) {
      applyWallet({
        variables: {
          orderId: order.id
        }
      });
    } else {
      removeWallet({
        variables: {
          orderId: order.id
        }
      });
    }
  };

  const prepaidHandler = () => {
    if (!checkPrepaid) {
      applyPrepaid({
        variables: {
          orderId: order.id
        }
      });
    } else {
      removePrepaid({
        variables: {
          orderId: order.id
        }
      });
    }
  };

  const classes = useStyles(props);
  return (
    <table className={classes.root}>
      <tbody>
        <tr>
          {maybe(() => order.subtotal) ? (
            <>
              <td>
                <FormattedMessage
                  defaultMessage="Subtotal"
                  description="subtotal price or an order"
                  id="subtotal-price"
                />
              </td>
              <td className={classes.textRight}>
                <Money money={order.subtotal.gross} />
              </td>
            </>
          ) : (
            <td colSpan={2}>
              <Skeleton />
            </td>
          )}
        </tr>

        {maybe(() => order.user) ? (
          <>
            <td>
              <FormattedMessage
                defaultMessage="Available wallet balance"
                description="balance available"
                id="balance_available"
              />
            </td>
            <td className={classes.textRight}>
              {(walletBalance !== null && walletBalance !== undefined) ? (
                <Money money={{ amount: walletBalance, currency: "INR" }} />
              ) : ""}
            </td>
          </>
        ) : (
          <td colSpan={2}>
            <Skeleton />
          </td>
        )}

        <tr>
          <td>
            <div className={classes.checkBoxContainer}>
              <div>
                <FormControlLabel
                  control={
                    <Checkbox
                      disabled={disabled || (!checkWallet && walletBalance === 0)}
                      checked={checkWallet}
                      onChange={e => {
                        setCheckWallet(e.target.checked);
                        walletHandler();
                      }}
                    />
                  }
                  label="Apply Wallet"
                />
              </div>
            </div>
          </td>
          <td className={classes.textRight}>
            {checkWallet && (walletDiscount ? `- ₹${walletDiscount}` : "")}
          </td>
        </tr>

        <tr>
          {!order?.voucher && (
            <td className={classes.addDiscount}>
              <Link onClick={onAddDiscount}>
                <FormattedMessage
                  defaultMessage="Add Coupon"
                  description="add-coupon"
                  id="add-coupon-link"
                />
              </Link>
            </td>
          )}
          {order?.voucher?.id && (
            <td>
              {isVoucherCodelengthMax ? <></> : <>
                <FormattedMessage
                  defaultMessage={`${order.voucher.code}`}
                  description="coupon"
                  id="coupon-applied"
                />
              </>}

              <Link
                onClick={() =>
                  removeCode({
                    variables: {
                      orderId: order.id
                    }
                  })
                }
                className={classes.addDiscount}
              >
                {isVoucherCodelengthMax ? <FormattedMessage
                  defaultMessage="Remove Discount"
                  description="remove-coupon"
                  id="remove-coupon-link"
                /> : <FormattedMessage
                  defaultMessage="Remove"
                  description="remove-coupon"
                  id="remove-coupon-link"
                />}

              </Link>
            </td>
          )}
          <td className={classes.textRight}>
            {couponDiscount
              ? `- ₹${parseFloat(couponDiscount).toFixed(2)}`
              : " "}
          </td>
        </tr>
        <tr>
          {order &&
            order.shippingMethod !== undefined &&
            order.shippingMethodName !== undefined ? (
            order.shippingMethod === null ? (
              order.availableShippingMethods &&
                order.availableShippingMethods.length > 0 ? (
                <td>
                  <Link onClick={onShippingMethodEdit}>
                    <FormattedMessage
                      defaultMessage="Add shipping carrier"
                      description="button"
                      id="shipping-carrier"
                    />
                  </Link>
                </td>
              ) : (
                <td>
                  <FormattedMessage defaultMessage="No applicable shipping carriers" />
                </td>
              )
            ) : (
              <>
                <td>
                  <Link onClick={onShippingMethodEdit}>
                    {order.shippingMethodName}
                  </Link>
                </td>
                <td className={classes.textRight}>
                  {maybe(() => order.shippingPrice) ? (
                    <Money money={order.shippingPrice.gross} />
                  ) : (
                    "---"
                  )}
                </td>
              </>
            )
          ) : (
            <td colSpan={2}>
              <Skeleton />
            </td>
          )}
        </tr>
        <tr>
          <td>
            <div className={classes.checkBoxContainer}>
              <div>
                <FormControlLabel
                  control={
                    <Checkbox
                      disabled={checkPrepaid || disabled}
                      checked={checkCod}
                      onChange={e => {
                        setCheckCod(e.target.checked);
                        codHandler();
                      }}
                    />
                  }
                  label="COD Order"
                />
              </div>
            </div>
          </td>
          <td className={classes.textRight}>
            {checkCod && (CODCharge ? `+ ₹${CODCharge}` : "")}
          </td>
        </tr>
        <tr>
          <td>
            <div className={classes.checkBoxContainer}>
              <div>
                <FormControlLabel
                  control={
                    <Checkbox
                      disabled={checkCod || disabled}
                      checked={checkPrepaid}
                      onChange={e => {
                        setCheckPrepaid(e.target.checked);
                        prepaidHandler();
                      }}
                    />
                  }
                  label="Prepaid Order"
                />
              </div>
              {checkPrepaid && (
                <TextField
                  id="outlined-textarea"
                  label="Payment Id"
                  className={classes.textInput}
                  // variant="outlined"
                  value={paymentId}
                  onChange={({ target: { value } }) => setPaymentId(value)}
                // fullWidth
                />
              )}
            </div>
          </td>
          <td className={classes.textRight}>
            {prepaidDiscount &&
              (prepaidDiscount ? `- ₹${prepaidDiscount}` : "")}
          </td>
        </tr>
        <tr>
          {maybe(() => order.total.tax) !== undefined ? (
            <>
              <td>
                <FormattedMessage defaultMessage="Taxes (VAT included)" />
              </td>
              <td className={classes.textRight}>
                <Money money={order.total.tax} />
              </td>
            </>
          ) : (
            <td colSpan={2}>
              <Skeleton />
            </td>
          )}
        </tr>
        <tr>
          {maybe(() => order.total.gross) !== undefined ? (
            <>
              <td>
                <FormattedMessage
                  defaultMessage="Total"
                  description="total price of an order"
                />
              </td>
              <td className={classes.textRight}>
                <Money money={order.total.gross} />
              </td>
            </>
          ) : (
            <td colSpan={2}>
              <Skeleton />
            </td>
          )}
        </tr>
      </tbody>
    </table>
  );
};
OrderDraftDetailsSummary.displayName = "OrderDraftDetailsSummary";
export default OrderDraftDetailsSummary;