import { getCustomerEmail } from "@saleor/customers/components/CustomerList";
import { customerUrl } from "@saleor/customers/urls";
import { UseNavigatorResult } from "@saleor/hooks/useNavigator";
import { SearchCustomers_search_edges_node } from "@saleor/searches/types/SearchCustomers";
import { IntlShape } from "react-intl";

import { QuickSearchAction } from "../types";
import messages from "./messages";
import { ordersManagement } from "@saleor/order/urls";

export function searchInCustomers(
  intl: IntlShape,
  navigate: UseNavigatorResult,
  customers: any
): QuickSearchAction[] {
  return customers.map(item => {
    const order = item?.node;
    const customer = order.user;
    return {
      caption: getCustomerEmail(customer),
      label: `${customer.firstName}${customer.lastName}`,
      phone: customer.phone,
      storeCode: null,
      orderNo: order.number,
      city: customer.defaultShippingAddress?.city,
      address: customer.defaultShippingAddress?.streetAddress1
        ? [
            customer.defaultShippingAddress.streetAddress1?.trim(),
            customer.defaultShippingAddress.streetAddress2?.trim(),
            customer.defaultShippingAddress.postalCode?.trim()
          ]
            .filter(Boolean)
            .join(" ") || "Address not available"
        : "Address not available",
      onClick: () => {
        navigate(`${ordersManagement}order-details/${order.id}`);
        return false;
      },
      score: 1,
      type: "customer"
    };
  });
}

function getCustomersModeActions(
  intl: IntlShape,
  navigate: UseNavigatorResult,
  customers: SearchCustomers_search_edges_node[]
): QuickSearchAction[] {
  return searchInCustomers(intl, navigate, customers);
}

export default getCustomersModeActions;
