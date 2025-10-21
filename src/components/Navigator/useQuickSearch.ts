import { DEFAULT_INITIAL_SEARCH_DATA } from "@saleor/config";
import { ChangeEvent, FormChange } from "@saleor/hooks/useForm";
import useModalDialogOpen from "@saleor/hooks/useModalDialogOpen";
import useNavigator from "@saleor/hooks/useNavigator";
import { maybe } from "@saleor/misc";
import { useOrderDraftCreateMutation } from "@saleor/orders/mutations";
import { orderUrl } from "@saleor/orders/urls";
import useCustomerSearch from "@saleor/searches/useCustomerSearch";
import { RefObject, useEffect, useRef, useState } from "react";
import { useIntl } from "react-intl";

import getModeActions from "./modes";
import { getGqlOrderId, isQueryValidOrderNumber } from "./modes/orders";
import { getMode } from "./modes/utils";
import useSearchCatalog from "./queries/useCatalogSearch";
import useCheckIfOrderExists from "./queries/useCheckIfOrderExists";
import { QuickSearchAction, QuickSearchMode } from "./types";
import { useRestQuery } from "@saleor/hooks/useRestQuery";
import { customerSearchApi } from "@saleor/_NayePages/HomePage/Components/HomeHeader/constant";
import useUser from "@saleor/hooks/useUser";
import { useCustomerOrderSearch } from "./queries/queries";
import debounce from "lodash/debounce";

type UseQuickSearch = [
  string,
  QuickSearchMode,
  FormChange,
  QuickSearchAction[],
  loading: boolean,
];
function useQuickSearch(
  open: boolean,
  input: RefObject<HTMLInputElement>
): UseQuickSearch {
  const [query, setQuery] = useState("");
  const [searchCustomerOrders, setSearchCustomerOrders] = useState<string | null>(null);
  const [mode, setMode] = useState<QuickSearchMode>("customers");
  const intl = useIntl();
  const { store } = useUser();
  const navigate = useNavigator();
  const clientId = store?.id;
  const [{ data: orderData }, getOrderData] = useCheckIfOrderExists();
  // const { data: customers, loading, refetch, reset } = useRestQuery();
  // const { result: customers, search: searchCustomers } = useCustomerSearch({
  //   variables: {
  //     ...DEFAULT_INITIAL_SEARCH_DATA,
  //     first: 5
  //   }
  // });

  const { data: customersOrder, loading } = useCustomerOrderSearch({
    skip: !(open && searchCustomerOrders),
    displayLoader: false,
    variables: {
      first: 5,
      filter: {
        searchById: searchCustomerOrders,
        ...(clientId ? { store: [clientId] } : {})
      }
    }
  })
  const [{ data: catalog }, searchCatalog] = useSearchCatalog(5);
  const [createOrder] = useOrderDraftCreateMutation({
    onCompleted: result => {
      if (result.draftOrderCreate.errors.length === 0) {
        navigate(orderUrl(result.draftOrderCreate.order.id));
      }
    }
  });

  useModalDialogOpen(open, {
    onClose: () => {
      setMode("customers");
      // reset();
      setQuery("");
      setSearchCustomerOrders("")
    }
  });

  const handleBack = (event: KeyboardEvent) => {
    // `any` type because of poorly typed `KeyboardEvent.EventTarget` which
    // has no `value` key. Which it would have if `KeyboardEvent` and
    // `EventTarget` would be generic types accepting HTMLDOM element types.
    if ((event.target as any).value === "" && event.keyCode === 8) {
      setMode("customers");
    }
  };

  useEffect(() => {
    setQuery("");
    setSearchCustomerOrders("")
    // reset();
    if (mode !== "default" && input.current) {
      input.current.addEventListener("keyup", handleBack);

      return () => {
        if (input.current) {
          input.current.removeEventListener("keyup", handleBack);
        }
      };
    }
  }, [mode, open]);

  // Create the debounced function once and reuse it
  const debouncedSetSearchCustomerOrders = useRef(
    debounce((value: string) => setSearchCustomerOrders(value), 300)
  ).current;

  const change = (event: ChangeEvent) => {
    const value = event.target.value;

    if (mode === "default" || mode === "help") {
      const newMode = getMode(value);
      if (newMode) {
        setMode(newMode);
      }
    }
    if (mode === "orders" && isQueryValidOrderNumber(value)) {
      getOrderData(getGqlOrderId(value));
    }
    if (mode === "catalog") {
      searchCatalog(value);
    }
    if (mode === "customers") {
      if (value.trim().length !== 0) {
        debouncedSetSearchCustomerOrders(value);
      }
    }

    setQuery(value);
  };

  return [
    query,
    mode,
    change,
    getModeActions(
      mode,
      query,
      intl,
      {
        catalog,
        customers: maybe(() => customersOrder?.orders?.edges, []),
        order: maybe(() => orderData.order)
      },
      {
        createOrder,
        navigate,
        setMode
      }
    ),
    loading
  ];
}

export default useQuickSearch;
