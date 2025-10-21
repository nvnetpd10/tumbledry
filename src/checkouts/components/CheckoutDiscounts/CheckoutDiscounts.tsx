import {
  Card,
  TableBody,
  TableCell,
  TableHead,
  TableRow
} from "@material-ui/core";
import { useCheckoutDiscountsQuery } from "@saleor/checkouts/queries";
import CardTitle from "@saleor/components/CardTitle";
import Money, { IMoney } from "@saleor/components/Money";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
import { maybe } from "@saleor/misc";
import { toNumber } from "lodash";
import React from "react";
import { FormattedMessage } from "react-intl";

export interface CheckoutDiscountsProps {
  token: any;
  voucherCode?: string;
}

const CheckoutDiscounts: React.FC<CheckoutDiscountsProps> = props => {
  const { token } = props;
  const { data } = useCheckoutDiscountsQuery({ variables: { token } });
  //   console.log(maybe(() => data.checkoutDiscounts.prepaidDiscount));
  const prepaidDiscount: IMoney = {
    amount: toNumber(maybe(() => data.checkoutDiscounts.prepaidDiscount, 0)),
    currency: "INR"
  };
  const couponDiscount: IMoney = {
    amount: toNumber(maybe(() => data.checkoutDiscounts.couponDiscount, 0)),
    currency: "INR"
  };
  const cashbackDiscount: IMoney = {
    amount: toNumber(maybe(() => data.checkoutDiscounts.cashbackDiscount, 0)),
    currency: "INR"
  };

  return (
    <>
      <Card>
        <CardTitle title="Discounts" />
        {/* <ResponsiveTable>
          <TableHead>
            <TableRow>
              <TableCell>
                <span>
                  <FormattedMessage
                    defaultMessage="Type"
                    description="discount type"
                  />
                </span>
              </TableCell>
              <TableCell>
                <span>
                  <FormattedMessage
                    defaultMessage="Amount"
                    description="amount"
                  />
                </span>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell>
                <span>
                  <FormattedMessage
                    defaultMessage="Prepaid Discount"
                    description="Prepaid Discount"
                  />
                </span>
              </TableCell>
              <TableCell>
                <Money money={prepaidDiscount} />
              </TableCell>
            </TableRow>

            <TableRow>
              <TableCell>
                <span>
                  <FormattedMessage
                    defaultMessage="Coupon Discount"
                    description="Coupon Discount"
                  />
                </span>
              </TableCell>
              <TableCell>
                <Money money={couponDiscount} />
              </TableCell>
            </TableRow>

            <TableRow>
              <TableCell>
                <span>
                  <FormattedMessage
                    defaultMessage="Cashback Discount"
                    description="Cashback Discount"
                  />
                </span>
              </TableCell>
              <TableCell>
                <Money money={cashbackDiscount} />
              </TableCell>
            </TableRow>
          </TableBody>
        </ResponsiveTable> */}

        <ResponsiveTable>
          <TableHead>
            <TableRow>
              {props?.voucherCode && (
                <TableCell>
                  <span>
                    <FormattedMessage
                      defaultMessage="Voucher Code"
                      description="Voucher Code"
                      id="voucher-code"
                    />
                  </span>
                </TableCell>
              )}
              <TableCell>
                <span>
                  <FormattedMessage
                    defaultMessage="Prepaid Discount"
                    description="Prepaid Discount"
                    id="prepaid-discount"
                  />
                </span>
              </TableCell>
              <TableCell>
                <span>
                  <FormattedMessage
                    defaultMessage="Coupon Discount"
                    description="Coupon Discount"
                    id="coupon-discount"
                  />
                </span>
              </TableCell>
              <TableCell>
                <span>
                  <FormattedMessage
                    defaultMessage="Cashback Discount"
                    description="Cashback Discount"
                    id="cashback-discount"
                  />
                </span>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              {props?.voucherCode && (
                <TableCell>
                  <span>{props.voucherCode}</span>
                </TableCell>
              )}
              <TableCell>
                <Money money={prepaidDiscount} />
              </TableCell>
              <TableCell>
                <Money money={couponDiscount} />
              </TableCell>
              <TableCell>
                <Money money={cashbackDiscount} />
              </TableCell>
            </TableRow>
          </TableBody>
        </ResponsiveTable>
      </Card>
    </>
  );
};

CheckoutDiscounts.displayName = "CheckoutDiscounts";
export default CheckoutDiscounts;
