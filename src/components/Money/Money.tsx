import React from "react";

import { LocaleConsumer } from "../Locale";

export interface IMoney {
  amount: number;
  currency: string;
}
export interface MoneyProps {
  money: IMoney;
}

export const Money: React.FC<MoneyProps> = ({ money }) => {
  // console.log("moneyAmount==", money.amount);
  // console.log("is it NaN? = ", isNaN(money.amount));
  if (isNaN(money.amount)) {
    money.amount = 0.0;
  }

  return (
    <LocaleConsumer>
      {({ locale }) =>
        money.amount.toLocaleString(locale, {
          currency: money.currency,
          style: "currency"
        })
      }
    </LocaleConsumer>
  );
};

Money.displayName = "Money";
export default Money;
