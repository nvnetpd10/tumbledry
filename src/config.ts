import packageInfo from "../package.json";
import { SearchVariables } from "./hooks/makeSearch";
import { ListSettings, ListViews, Pagination } from "./types";
export const APP_MOUNT_URI = process.env.APP_MOUNT_URI;
export const API_URI = process.env.API_URI;
export const CLIENT_TYPE = process.env.REACT_APP_CLIENT_TYPE;
export const GET_URI = process.env.REACT_APP_GET_URI;
export const BASE_URI = process.env.REACT_APP_BASE_URI;
export const MAPKEY = process.env.REACT_APP_GOOGLE_MAP_API;
export const DEFAULT_INITIAL_SEARCH_DATA: SearchVariables = {
  after: null,
  first: 20,
  query: ""
};

export const DEFAULT_INITIAL_PAGINATION_DATA: Pagination = {
  after: undefined,
  before: undefined
};

export const PAGINATE_BY = 20;
export type SectionListColumns = "name" | "isPublished";
export type ProductListColumns = "productType" | "isPublished" | "price";
export type FileListColumns = "image" | "imageUrl";
export type ProductReviewListColumns =
  | "thumbnail"
  | "imageById"
  | "created"
  | "product"
  | "review"
  | "userName"
  | "rating"
  | "verified"
  | "isPublished";
export interface AppListViewSettings {
  [ListViews.APPS_LIST]: ListSettings;
  [ListViews.CATEGORY_LIST]: ListSettings;
  [ListViews.CHECKOUT_LIST]: ListSettings;
  [ListViews.COLLECTION_LIST]: ListSettings;
  [ListViews.CUSTOMER_LIST]: ListSettings;
  [ListViews.CUSTOMER_WALLET]: ListSettings;
  [ListViews.DRAFT_LIST]: ListSettings;
  [ListViews.NAVIGATION_LIST]: ListSettings;
  [ListViews.ORDER_LIST]: ListSettings;
  [ListViews.PAGES_LIST]: ListSettings;
  [ListViews.PLUGINS_LIST]: ListSettings;
  [ListViews.PRODUCT_LIST]: ListSettings<ProductListColumns>;
  [ListViews.FILE_LIST]: ListSettings<FileListColumns>;
  [ListViews.REVIEW_LIST]: ListSettings<ProductReviewListColumns>;
  [ListViews.SALES_LIST]: ListSettings;
  [ListViews.SECTION_LIST]: ListSettings<SectionListColumns>;
  [ListViews.SHIPPING_METHODS_LIST]: ListSettings;
  [ListViews.STAFF_MEMBERS_LIST]: ListSettings;
  [ListViews.PERMISSION_GROUP_LIST]: ListSettings;
  [ListViews.VOUCHER_LIST]: ListSettings;
  [ListViews.WAREHOUSE_LIST]: ListSettings;
  [ListViews.WEBHOOK_LIST]: ListSettings;
  [ListViews.ADMIN_LOG_LIST]: ListSettings;
  [ListViews.EXPORT_LIST]: ListSettings;
  [ListViews.TEMPLATE_LIST]: ListSettings;
  [ListViews.PERIODIC_TASK_LIST]: ListSettings;
  [ListViews.GIFT_CARD_LIST]: ListSettings;
  [ListViews.BULK_LOGS_LIST]: ListSettings;
  [ListViews.BANNER_LIST]: ListSettings;
}
export const defaultListSettings: AppListViewSettings = {
  [ListViews.APPS_LIST]: {
    rowNumber: 10
  },
  [ListViews.CATEGORY_LIST]: {
    rowNumber: PAGINATE_BY
  },
  [ListViews.CHECKOUT_LIST]: {
    rowNumber: PAGINATE_BY
  },
  [ListViews.COLLECTION_LIST]: {
    rowNumber: PAGINATE_BY
  },
  [ListViews.CUSTOMER_LIST]: {
    rowNumber: PAGINATE_BY
  },
  [ListViews.DRAFT_LIST]: {
    rowNumber: PAGINATE_BY
  },
  [ListViews.NAVIGATION_LIST]: {
    rowNumber: PAGINATE_BY
  },
  [ListViews.ORDER_LIST]: {
    rowNumber: PAGINATE_BY
  },
  [ListViews.PAGES_LIST]: {
    rowNumber: PAGINATE_BY
  },
  [ListViews.PLUGINS_LIST]: {
    rowNumber: PAGINATE_BY
  },
  [ListViews.PRODUCT_LIST]: {
    columns: ["isPublished", "price", "productType"],
    rowNumber: PAGINATE_BY
  },
  [ListViews.ADMIN_LOG_LIST]: {
    rowNumber: PAGINATE_BY
  },
  [ListViews.EXPORT_LIST]: {
    rowNumber: PAGINATE_BY
  },
  [ListViews.TEMPLATE_LIST]: {
    rowNumber: PAGINATE_BY
  },
  [ListViews.PERIODIC_TASK_LIST]: {
    rowNumber: PAGINATE_BY
  },
  [ListViews.GIFT_CARD_LIST]: {
    rowNumber: PAGINATE_BY
  },
  [ListViews.BANNER_LIST]: {
    rowNumber: PAGINATE_BY
  },
  [ListViews.BULK_LOGS_LIST]: {
    rowNumber: PAGINATE_BY
  },
  [ListViews.FILE_LIST]: {
    columns: ["image", "imageUrl"],
    rowNumber: PAGINATE_BY
  },
  [ListViews.REVIEW_LIST]: {
    columns: [
      "created",
      "review",
      "rating",
      "userName",
      "product",
      "thumbnail",
      "isPublished",
      "verified"
    ],
    rowNumber: PAGINATE_BY
  },
  [ListViews.SALES_LIST]: {
    rowNumber: PAGINATE_BY
  },
  [ListViews.SECTION_LIST]: {
    columns: ["name", "isPublished"],
    rowNumber: PAGINATE_BY
  },
  [ListViews.SHIPPING_METHODS_LIST]: {
    rowNumber: PAGINATE_BY
  },
  [ListViews.STAFF_MEMBERS_LIST]: {
    rowNumber: PAGINATE_BY
  },
  [ListViews.PERMISSION_GROUP_LIST]: {
    rowNumber: PAGINATE_BY
  },
  [ListViews.VOUCHER_LIST]: {
    rowNumber: PAGINATE_BY
  },
  [ListViews.WAREHOUSE_LIST]: {
    rowNumber: PAGINATE_BY
  },
  [ListViews.WEBHOOK_LIST]: {
    rowNumber: PAGINATE_BY
  },
  [ListViews.CUSTOMER_WALLET]: {
    rowNumber: 5
  }
};

export const APP_VERSION = packageInfo.version;
export const DEMO_MODE = process.env.DEMO_MODE === "true";
export const GTM_ID = process.env.GTM_ID;

export const META_TITLE = process.env.REACT_APP_META_TITLE;
export const SHOW_PRINT_LABEL =
  process.env.REACT_APP_SHOW_PRINT_LABEL === "true";

export const DEFAULT_NOTIFICATION_SHOW_TIME = 3000;
export const IS_B2B = process.env.REACT_APP_B2B;
export const SHOWCONTACTUS = process.env.REACT_APP_CONTACT_US === "true";
export const SHOWDISCOUNTS = process.env.REACT_APP_DISCOUNTS === "true";
export const SHOWBANNER = process.env.REACT_APP_CONTENT_BANNERS === "true";
export const SHOWCOMBOS = process.env.REACT_APP_CATALOG_COMBOS === "true";
export const SHOWHEADER = process.env.REACT_APP_CONTENT_HEADER === "true";
export const SHOWSUBSCRIPTIONS =
  process.env.REACT_APP_ORDERS_SUBSCRIPTIONS === "true";
export const SHOWCATEGORIES =
  process.env.REACT_APP_CATALOG_CATEGORIES === "true";

export const DEFAULT_SHOP_LOGO =
  "https://media.farziengineer.co/farziwallet/imag_1.png";

export const phoneRegex = {
  IN: /^[1-9]\d{9}$/
};

export const SITE_TITLE_META_DESCRIPTION_KEYS = {
  description: "siteDescription",
  title: "siteTitle"
};
