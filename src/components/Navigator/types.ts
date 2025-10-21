export type QuickSearchActionType = "action" | "catalog" | "customer" | "view";

export interface QuickSearchAction extends QuickCustomerSearchAction {
  caption?: string;
  extraInfo?: string;
  label: string;
  price?: number;
  symbol?: string;
  type: QuickSearchActionType;
  onClick: () => boolean;
}
 interface QuickCustomerSearchAction {
  phone?: string;
  storeCode?: string;
  orderNo?: string;
  address?: string;
  city?: string;
}

export interface QuickSearchActionInput extends QuickSearchAction {
  score: number;
  text: string;
}

export type QuickSearchMode =
  | "default"
  | "catalog"
  | "commands"
  | "customers"
  | "help"
  | "orders";
