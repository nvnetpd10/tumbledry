import { useContext } from "react";
import { CheckoutContext } from "@saleor/containers/CheckoutState";

function useCheckout() {
  const checkoutInfo = useContext(CheckoutContext);
  return checkoutInfo;
}
export default useCheckout;
