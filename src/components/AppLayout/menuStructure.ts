// import { isUrl } from "is-url";
import adminIcon from "@assets/images/adminIcon.svg";
import analyticsIcon2 from "@assets/images/analyticsIcon2.svg";
import cashMngMentIcon from "@assets/images/cashMngMentIcon.svg";
import contentIcon from "@assets/images/content.svg";
import contactIcon from "@assets/images/contract.svg";
import customerIcon from "@assets/images/customerIcon.svg";
import customerIcon2 from "@assets/images/customerIcon2.svg";
import dashboardIcon from "@assets/images/DashboardIcon.svg";
import dropIcon from "@assets/images/dropIcon.svg";
import engagementIcon from "@assets/images/engagement.svg";
import genericFormIcon from "@assets/images/genericForm.svg";
import homeIcon2 from "@assets/images/homeIcon2.svg";
import homeIcon3 from "@assets/images/homeIcon3.svg";
// import HomeSvg from "../../_assets/svgIcons/HomeSvg";
import adminlogIcon from "@assets/images/menu-adminlog-icon.svg";
import analyticsIcon from "@assets/images/menu-analytics-icon.svg";
import appsIcon from "@assets/images/menu-apps-icon.svg";
import catalogIcon from "@assets/images/menu-catalog-icon.svg";
import SingleCustomer from "@assets/images/menu-customers-icon.svg";
// import customerIcon from "@assets/images/menu-customers-icon.svg";
import discountsIcon from "@assets/images/menu-discounts-icon.svg";
import exportsIcon from "@assets/images/menu-exports-icon.svg";
import guideIcon from "@assets/images/menu-guide-icon.svg";
import homeIcon from "@assets/images/menu-home-icon.svg";
import marketingIcon from "@assets/images/menu-marketing-icon.svg";
import periodicTasksIcon from "@assets/images/menu-periodicTasks-icon.svg";
// import ordersIcon from "@assets/images/menu-orders-icon.svg";
// import ordersIcon from "@assets/images/menu-orders-icon.svg";
import reviewIcon from "@assets/images/menu-review-icon.svg";
import settingsIcon from "@assets/images/menu-settings.svg";
import templatesIcon from "@assets/images/menu-templates-icon.svg";
import translationIcon from "@assets/images/menu-translation-icon.svg";
import triggercronIcon from "@assets/images/menu-triggercron-icon.svg";
import mobileIcon from "@assets/images/mobile.svg";
// import homeIcon2 from "@assets/images/homeIcon2.svg";
// import homeIcon from "@assets/images/homeIcon";
import orderIcon from "@assets/images/orderSVG.svg";
// import homeIcon from "@assets/images/homeIcon";
import pickupIcon from "@assets/images/pickupIcon.svg";
import programflowIcon from "@assets/images/programFlow.svg";
import reportsIcon from "@assets/images/reportsIcon.svg";
import revenueIcon from "@assets/images/revenueIcon.svg";
import SettingsNewIcon from "@assets/images/settingsNew.svg";
import storeManagementIcon from "@assets/images/store-management.svg";
import storecreditIcon from "@assets/images/storeCredit.svg";
import storefrontIcon from "@assets/images/storeFront.svg";
import templatesIcon2 from "@assets/images/templates.svg";
import { DeviceMobile } from "@phosphor-icons/react";
import { checkoutListUrl } from "@saleor/checkouts/urls";
import { comboListUrl } from "@saleor/combos/urls";
import { companyListPath } from "@saleor/company/urls";
import { IS_B2B } from "@saleor/config";
import { commonMessages, sectionNames } from "@saleor/intl";
import { sectionListUrl } from "@saleor/section/urls";
import { subscriptionsListUrl } from "@saleor/subscriptions/urls";
import { Children } from "react";
import { IntlShape } from "react-intl";

import { appsListPath } from "../../apps/urls";
import { archiveListUrl } from "../../archiveOrders/urls";
import { bulkActionUrl } from "../../bulkactions/urls";
import { categoryListUrl } from "../../categories/urls";
import { collectionListUrl } from "../../collections/urls";
import { bannerListUrl } from "../../content/url";
import { customerListUrl } from "../../customers/urls";
import {
  giftCardListUrl,
  saleListUrl,
  voucherListUrl
} from "../../discounts/urls";
import { memberListUrl } from "../../members/urls";
import { orderDraftListUrl, orderListUrl } from "../../orders/urls";
import { productListUrl } from "../../products/urls";
import { languageListUrl } from "../../translations/urls";
import { PermissionEnum } from "../../types/globalTypes";
// import { StoreCreditListUrl } from "../../StoreCredit/urls";

export interface IMenuItem {
  ariaLabel: string;
  children?: IMenuItem[];
  icon?: any;
  id: string;
  label: string;
  permission?: PermissionEnum;
  testingContextId: string;
  url?: string;
  name: string;
  image: {
    url: string;
  };
  featureLabel?: string;
  // isUrl?: boolean;
}

function createMenuStructure(intl: IntlShape): IMenuItem[] {
  return [
    {
      ariaLabel: "home",
      label: intl.formatMessage(sectionNames.home),
      icon: homeIcon,
      testingContextId: "home",
      featureLabel: "FARZIWALLET",
      url: "/",
      children: []
    },
    {
      ariaLabel: "Master Data",
      label: intl.formatMessage(sectionNames.masterData),
      icon: SingleCustomer,
      testingContextId: "Master Data",
      featureLabel: "FARZIWALLET",
      url: "#",
      children: [
        {
          ariaLabel: "storeInformation",
          label: intl.formatMessage(sectionNames.storeInformation),
          // icon: homeicon2,
          testingContextId: "storeInformation",
          url: "/master-data/store-Information"
        },
        {
          ariaLabel: "garmentsManagement",
          label: intl.formatMessage(sectionNames.garmentManagement),
          // icon: homeicon2,
          testingContextId: "garmentsManagement",
          url: "/master-data/garments-management"
        },
        {
          ariaLabel: "allCustomer",
          label: intl.formatMessage(sectionNames.setGarmentSequence),
          // icon: homeicon2,
          testingContextId: "setGarmentSequence",
          url: "/master-data/set-garment-sequence"
        },
        {
          ariaLabel: "priceList",
          label: intl.formatMessage(sectionNames.priceList),
          // icon: homeicon2,
          testingContextId: "priceList",
          url: "/master-data/price-list"
        },
        {
          ariaLabel: "brand",
          label: intl.formatMessage(sectionNames.brand),
          // icon: homeicon2,
          testingContextId: "brand",
          url: "/master-data/brand"
        },
        {
          ariaLabel: "colours",
          label: intl.formatMessage(sectionNames.colours),
          // icon: homeicon2,
          testingContextId: "colours",
          url: "/master-data/colours"
        },
        {
          ariaLabel: "garmentReturnCause",
          label: intl.formatMessage(sectionNames.garmentReturnCause),
          // icon: homeicon2,
          testingContextId: "garmentReturnCause",
          url: "/master-data/garment-return-cause"
        },
        {
          ariaLabel: "holidayManagement",
          label: intl.formatMessage(sectionNames.holidayManagement),
          // icon: homeicon2,
          testingContextId: "holidayManagement",
          url: "/master-data/holiday-management"
        },
        {
          ariaLabel: "qrTagConfigurations",
          label: intl.formatMessage(sectionNames.qrTagConfigurations),
          // icon: homeicon2,
          testingContextId: "qrTagConfigurations",
          url: "/master-data/qr-tag-configurations"
        },
        {
          ariaLabel: "challanConfigurations",
          label: intl.formatMessage(sectionNames.challanConfigurations),
          testingContextId: "challanConfigurations",
          url: "/master-data/challan-configurations"
        }
      ]
    },
    {
      ariaLabel: "dashboard",
      label: intl.formatMessage(sectionNames.dashboard),
      icon: homeIcon3,
      testingContextId: "dashboard",
      featureLabel: "FARZIWALLET",
      url: "/dash-board",
      children: []
    },
    {
      ariaLabel: "order management",
      label: intl.formatMessage(sectionNames.orderManagement),
      icon: orderIcon,
      testingContextId: "orderManagement",
      featureLabel: "FARZIWALLET",
      url: "/orders",
      children: []
    },
    {
      ariaLabel: "pickups&dropoffs",
      label: intl.formatMessage(sectionNames.pickupsDropOffs),
      icon: pickupIcon,
      testingContextId: "pickupsDropOffs",
      featureLabel: "FARZIWALLET",
      url: "/runner/",
      children: []
    },
    {
      ariaLbel: "packages",
      label: intl.formatMessage(sectionNames.packages),
      icon: pickupIcon,
      testingContextId: "packages",
      featureLabel: "FARZIWALLET",
      url: "/packages",
      children: []
    },
    {
      ariaLabel: "reports",
      label: intl.formatMessage(sectionNames.reports),
      icon: reportsIcon,
      testingContextId: "reports",
      featureLabel: "FARZIWALLET",
      url: "/reports",
      children: [
        {
          ariaLabel: "categroyWiseSummaryReport",
          label: intl.formatMessage(sectionNames.categoryWiseSummary),
          // icon: homeicon2,
          testingContextId: "categoryWiseSummary",
          url: "/reports/categorySummaryReport/"
        },
        {
          ariaLabel: "dailyCustomerAddition",
          label: intl.formatMessage(sectionNames.dailyCustomerAddition),
          testingContextId: "dailyCustomerAddition",
          url: "/reports/dailyCustomerAddition"
        },
        {
          ariaLabel: "serviceAndGarments",
          label: intl.formatMessage(sectionNames.serviceAndGarments),
          testingContextId: "serviceAndGarments",
          url: "/reports"
        },
        {
          ariaLabel: "loginHistory",
          label: intl.formatMessage(sectionNames.loginHistory),
          testingContextId: "loginHistory",
          url: "/reports/login-history"
        },
        {
          ariaLabel: "salesReturn",
          label: intl.formatMessage(sectionNames.salesReturn),
          testingContextId: "salesReturn",
          url: "/reports/sales-return"
        },
        {
          ariaLabel: "orderReport",
          label: intl.formatMessage(sectionNames.orderReport),
          testingContextId: "orderReport",
          url: "/reports/order-report"
        },
        {
          ariaLabel: "pendingStocks",
          label: intl.formatMessage(sectionNames.pendingStocks),
          testingContextId: "pendingStocks",
          url: "/reports/pending-stocks"
        },
        {
          ariaLabel: "customerFeedback",
          label: intl.formatMessage(sectionNames.customerFeedback),
          testingContextId: "customerFeedback",
          url: "/reports/customer-feedback"
        },
        {
          ariaLabel: "customerAtRisk",
          label: intl.formatMessage(sectionNames.customerAtRisk),
          testingContextId: "customerAtRisk",
          url: "/reports/customer-at-risk"
        },
        {
          ariaLabel: "garmentWise",
          label: intl.formatMessage(sectionNames.garmentWise),
          testingContextId: "garmentWise",
          url: "/reports/garment-wise"
        },
        {
          ariaLabel: "garmentDetails",
          label: intl.formatMessage(sectionNames.garmentDetails),
          testingContextId: "garmentDetails",
          url: "/reports/garment-details"
        },
        {
          ariaLabel: "returnGarments",
          label: intl.formatMessage(sectionNames.returnGarments),
          testingContextId: "returnGarments",
          url: "/reports/return-garments"
        },
        {
          ariaLabel: "serviceWise",
          label: intl.formatMessage(sectionNames.serviceWise),
          testingContextId: "serviceWise",
          url: "/reports/service-wise"
        },
        {
          ariaLabel: "cancelOrder",
          label: intl.formatMessage(sectionNames.cancelOrder),
          testingContextId: "cancelOrder",
          url: "/reports/cancel-order"
        },
        {
          ariaLabel: "localityOrder",
          label: intl.formatMessage(sectionNames.localityOrder),
          testingContextId: "localityOrder",
          url: "/reports/locality-order"
        }
      ]
    },
    {
      ariaLabel: "customers",
      label: intl.formatMessage(sectionNames.customers),
      icon: customerIcon,
      testingContextId: "customers",
      featureLabel: "FARZIWALLET",
      url: "/customers",

      children: [
        {
          ariaLabel: "addNew",
          label: intl.formatMessage(sectionNames.addNew),
          // icon: homeicon2,
          testingContextId: "addNew",
          url: "/customer/add"
        },
        {
          ariaLabel: "allCustomer",
          label: intl.formatMessage(sectionNames.allCustomer),
          // icon: homeicon2,
          testingContextId: "allCustomers",
          url: "/customers"
        },
        {
          ariaLabel: "sendPromoSMS",
          label: intl.formatMessage(sectionNames.sendPromoSMS),
          // icon: homeicon2,
          testingContextId: "sendPromoSMS",
          url: "/sms"
        },
        {
          ariaLabel: "customerRating",
          label: intl.formatMessage(sectionNames.customerRating),
          // icon: homeicon2,
          testingContextId: "customerRating",
          url: "/customer/rating"
        }
      ]
    },
    {
      ariaLabel: "revenue",
      label: intl.formatMessage(sectionNames.revenue),
      icon: revenueIcon,
      testingContextId: "revenue",
      featureLabel: "FARZIWALLET",
      url: "#",
      children: [
        {
          ariaLabel: "revenue-discount",
          label: intl.formatMessage(sectionNames.revenueDiscount),
          testingContextId: "revenue",
          url: "/revenue/revenue-discount"
        },
        {
          ariaLabel: "revenueLeakage",
          label: intl.formatMessage(sectionNames.revenueLeakage),
          testingContextId: "revenueLeakage",
          url: "/revenue/revenue-leakage"
        }
      ]
    },
    {
      ariaLabel: "admin",
      label: intl.formatMessage(sectionNames.admin),
      icon: adminIcon,
      testingContextId: "admin",
      featureLabel: "FARZIWALLET",
      // url: "/admin",
      children: [
        {
          ariaLabel: "roles&permissions",
          label: intl.formatMessage(sectionNames.rolesNPermissions),
          // icon: homeicon2,
          testingContextId: "permissions",
          url: "/admin/roles-permissions"
        },
        {
          ariaLabel: "configureKPI",
          label: intl.formatMessage(sectionNames.configureKPI),
          // icon: homeicon2,
          testingContextId: "configureKPI",
          url: "/admin/configure/kpi"
        }
      ]
    },
    {
      ariaLabel: "cashManagement",
      label: intl.formatMessage(sectionNames.cashManagement),
      icon: cashMngMentIcon,
      testingContextId: "customers",
      featureLabel: "FARZIWALLET",
      url: "/cash-management/",
      children: [
        {
          ariaLabel: "detailedCashbook",
          label: intl.formatMessage(sectionNames.cashbook),
          // icon: homeicon2,
          testingContextId: "DetailedCashBook",
          url: "/cash-management/detailed-cashbook/"
        },
        {
          ariaLabel: "paymentType",
          label: intl.formatMessage(sectionNames.paymentType),
          // icon: homeicon2,
          testingContextId: "paymentType",
          url: "/cash-management/payment-type/"
        },
        {
          ariaLabel: "accountReceivable",
          label: intl.formatMessage(sectionNames.receivable),
          // icon: homeicon2,
          testingContextId: "accountReceivable",
          url: "/cash-management/receivable/"
        }
      ]
    },
    {
      ariaLabel: "Store Management",
      label: intl.formatMessage(sectionNames.storeManagement),
      icon: storeManagementIcon,
      testingContextId: "store-management",
      featureLabel: "FARZIWALLET",
      url: "/store-management/",
      children: [
        {
          ariaLabel: "AddStore",
          label: intl.formatMessage(sectionNames.AddStore),
          // icon: homeicon2,
          testingContextId: "addStore",
          url: "/store-management/store/add"
        },
        {
          ariaLabel: "subscriptionDetails",
          label: intl.formatMessage(sectionNames.subscriptionDetails),
          // icon: homeicon2,
          testingContextId: "subscriptionDetails",
          url: "/store-management/subscription-details/"
        },
        {
          ariaLabel: "territoryMap",
          label: intl.formatMessage(sectionNames.territoryMap),
          // icon: homeicon2,
          testingContextId: "territoryMap",
          url: "/store-management/store/map"
        }
      ]
    },
    {
      ariaLabel: "Drop",
      label: intl.formatMessage(sectionNames.drop),
      icon: dropIcon,
      testingContextId: "drop",
      featureLabel: "FARZIWALLET",
      url: "/drop/",
      children: []
    },
    {
      ariaLabel: "Mobile App",
      label: intl.formatMessage(sectionNames.mobileApp),
      icon: mobileIcon,
      testingContextId: "mobileApp",
      featureLabel: "FARZIWALLET",
      url: "/mobile-app-content",
      children: []
    },
    {
      ariaLabel: "Settings",
      label: intl.formatMessage(sectionNames.settings),
      icon: SettingsNewIcon,
      testingContextId: "settings-data",
      featureLabel: "FARZIWALLET",
      url: "/settings", // "/settings",
      children: []
    }

    // {
    //   ariaLabel: "tumbledry dashboard",
    //   // icon: dashboardIcon,
    //   label: intl.formatMessage(sectionNames.loyaltyDashboard),
    //   testingContextId: "tumbledry dashboard",
    //   featureLabel:"FARZIWALLET",
    //   url: "/",

    //   children: [
    //     {
    //       ariaLabel: "home",
    //       label: intl.formatMessage(sectionNames.home),
    //       icon: homeicon2,
    //       testingContextId: "home",
    //       url: "/"
    //     },
    //     {
    //       ariaLabel: "analytics",
    //       icon: analyticsIcon2,
    //       label: intl.formatMessage(sectionNames.analytics),
    //       testingContextId: "analytics",
    //       url: "/loyalty/cashbackanalytics"
    //     },
    // {
    //   ariaLabel: "customers",
    //   label: intl.formatMessage(sectionNames.customers),
    //   icon: customerIcon2,
    //   testingContextId: "customers",
    //   url: customerListUrl()
    // },
    // {
    //   ariaLabel: "transactionlogs",
    //   label: intl.formatMessage(sectionNames.storecredit),
    //   icon: storecreditIcon,
    //   testingContextId: "storecredit",
    //   url: "/storecredit"
    // },
    // {
    //   ariaLabel: "engagement",
    //   label: intl.formatMessage(sectionNames.engagement),
    //   icon: engagementIcon,
    //   testingContextId: "engagement",
    //   url: "/engagement"
    // },
    // {
    //   ariaLabel: "program flow",
    //   label: intl.formatMessage(sectionNames.programflow),
    //   icon: programflowIcon,
    //   testingContextId: "program flow",
    //   url: "/programFlow"
    // },
    // {
    //   ariaLabel: "templates",
    //   icon: templatesIcon2,
    //   label: intl.formatMessage(sectionNames.templates),
    //   testingContextId: "templates",
    //   url: "/templates/?tab=Whatsapp%20Templates"
    // },
    // {
    //   ariaLabel: "store front",
    //   label: intl.formatMessage(sectionNames.storefront),
    //   icon: storefrontIcon,
    //   testingContextId: "store front",
    //   url: "/storefront"
    // },
    // {
    //   ariaLabel: "Settings",
    //   label: "Settings",
    //   icon: SettingsNewIcon,
    //   testingContextId: "settings-data",
    //   url: "/settings"
    // },
    // {
    //   ariaLabel: "orders",
    //   url: orderListUrl(),
    //   icon: storefrontIcon,
    //   label: intl.formatMessage(sectionNames.orders),
    //   permission: PermissionEnum.MANAGE_ORDERS,
    //   testingContextId: "orders"
    // }
    //   ]
    // }
    // {
    //   ariaLabel: "Forms",
    //   icon: genericFormIcon,
    //   label: intl.formatMessage(sectionNames.genericForm),
    //   testingContextId: "generic-forms",
    //   featureLabel: "GENERIC_FORM",
    //   url: "/genericform",
    //   children: [
    //     {
    //       ariaLabel: "FormsList",
    //       label: intl.formatMessage(sectionNames.home),
    //       // icon: homeicon2,
    //       testingContextId: "generic-forms-list",
    //       url: "/genericform"
    //     },
    //   ]
    // },
    // {
    //   ariaLabel: "reviews",
    //   icon: reviewIcon,
    //   label: intl.formatMessage(sectionNames.productReview),
    //   testingContextId: "reviews",
    //   url: "/productReview"
    // },
    // {
    //   ariaLabel: "content",
    //   children: [
    //     {
    //       ariaLabel: "Banner",
    //       label: "Banners",
    //       testingContextId: "banners",
    //       url: bannerListUrl()
    //     },
    //     {
    //       ariaLabel: "Header",
    //       label: "Header",
    //       testingContextId: "headerOfferString",
    //       url: "/content/header"
    //     },
    //     {
    //       ariaLabel: "file upload",
    //       label: "File Upload",
    //       testingContextId: "fileUpload",
    //       url: "/content/file"
    //     },
    //     {
    //       ariaLabel: "shop meta",
    //       label: "Shop Meta",
    //       testingContextId: "shopMeta",
    //       url: "/meta"
    //     },
    //     {
    //       ariaLabel: "Sections",
    //       label: "Sections",
    //       testingContextId: "Sections",
    //       url: sectionListUrl()
    //     },
    //     {
    //       ariaLabel: "links",
    //       label: intl.formatMessage(sectionNames.links),
    //       testingContextId: " links",
    //       url: "/link"
    //     }
    //   ],
    //   url: bannerListUrl(),
    //   icon: contentIcon,
    //   label: intl.formatMessage(sectionNames.content),
    //   testingContextId: "content"
    // },
    // {
    //   ariaLabel: "catalogue",
    //   children: [
    //     {
    //       ariaLabel: "products",
    //       label: intl.formatMessage(sectionNames.products),
    //       testingContextId: "products",
    //       url: productListUrl()
    //     },
    //     {
    //       ariaLabel: "product",
    //       // icon: reviewIcon,
    //       label: intl.formatMessage(sectionNames.productReview),
    //       testingContextId: " product",
    //       url: "/productReview"
    //     },
    //     {
    //       ariaLabel: "combos",
    //       label: intl.formatMessage(sectionNames.combos),
    //       testingContextId: "combos",
    //       url: comboListUrl()
    //     },
    //     {
    //       ariaLabel: "categories",
    //       label: intl.formatMessage(sectionNames.categories),
    //       testingContextId: "categories",
    //       url: categoryListUrl()
    //     },
    //     {
    //       ariaLabel: "collections",
    //       label: intl.formatMessage(sectionNames.collections),
    //       testingContextId: "collections",
    //       url: collectionListUrl()
    //     },
    //     {
    //       ariaLabel: "bulkactions",
    //       label: intl.formatMessage(sectionNames.bulkActions),
    //       testingContextId: "bulkactions",
    //       url: bulkActionUrl()
    //     }
    //   ],
    //   url: productListUrl(),
    //   icon: storecreditIcon,
    //   label: intl.formatMessage(commonMessages.catalog),
    //   permission: PermissionEnum.MANAGE_PRODUCTS,
    //   testingContextId: "catalogue"
    // },
    // {
    //   ariaLabel: "analytics",
    //   icon: reviewIcon,
    //   label: intl.formatMessage(sectionNames.analytics),
    //   testingContextId: "analytics",
    //   url: "/analytics"
    // }
    // {
    //   ariaLabel: "orders",
    //   children: [
    //     {
    //       ariaLabel: "orders",
    //       label: intl.formatMessage(sectionNames.orders),
    //       permission: PermissionEnum.MANAGE_ORDERS,
    //       testingContextId: "orders",
    //       url: orderListUrl()
    //     },
    //     {
    //       ariaLabel: "order drafts",
    //       label: intl.formatMessage(commonMessages.drafts),
    //       permission: PermissionEnum.MANAGE_ORDERS,
    //       testingContextId: "order drafts",
    //       url: orderDraftListUrl()
    //     },
    //     {
    //       ariaLabel: "incomplete checkouts",
    //       label: intl.formatMessage(sectionNames.checkouts),
    //       permission: PermissionEnum.MANAGE_ORDERS,
    //       testingContextId: "checkouts",
    //       url: checkoutListUrl()
    //     },
    //     {
    //       ariaLabel: "archive orders",
    //       label: intl.formatMessage(sectionNames.archives),
    //       permission: PermissionEnum.MANAGE_ORDERS,
    //       testingContextId: "archives",
    //       url: archiveListUrl()
    //     },
    //     {
    //       ariaLabel: "subscriptions list",
    //       label: intl.formatMessage(sectionNames.subscriptions),
    //       permission: PermissionEnum.MANAGE_ORDERS,
    //       testingContextId: "subscriptions",
    //       url: subscriptionsListUrl()
    //     }
    //   ],
    //   url: orderListUrl(),
    //   icon: ordersIcon,
    //   label: intl.formatMessage(sectionNames.orders),
    //   permission: PermissionEnum.MANAGE_ORDERS,
    //   testingContextId: "orders"
    // },
    // IS_B2B && {
    //   ariaLabel: "b2b",
    //   children: [
    //     {
    //       ariaLabel: "companies",
    //       label: "Companies",
    //       testingContextId: "companies",
    //       url: companyListPath
    //     },
    //     {
    //       ariaLabel: "dispatches",
    //       label: "Dispatches",
    //       testingContextId: "dispatches",
    //       url: dispatchListPath
    //     }
    //   ],
    //   url: companyListPath,
    //   icon: homeIcon,
    //   label: intl.formatMessage(sectionNames.b2b),
    //   testingContextId: "b2b"
    // },
    // {
    //   ariaLabel: "exports",
    //   icon: exportsIcon,
    //   label: intl.formatMessage(sectionNames.exports),
    //   testingContextId: "exports",
    //   url: "/exports/"
    // },
    // {
    //   ariaLabel: "customers",
    //   icon: customerIcon,
    //   label: intl.formatMessage(sectionNames.customers),
    //   permission: PermissionEnum.MANAGE_USERS,
    //   testingContextId: "customers",
    //   url: customerListUrl()
    // },

    // {
    //   ariaLabel: "discounts",
    //   children: [
    //     {
    //       ariaLabel: "sales",
    //       label: intl.formatMessage(sectionNames.sales),
    //       testingContextId: "sales",
    //       url: saleListUrl()
    //     },
    //     {
    //       ariaLabel: "vouchers",
    //       label: intl.formatMessage(sectionNames.vouchers),
    //       testingContextId: "vouchers",
    //       url: voucherListUrl()
    //     },
    //     {
    //       ariaLabel: "giftCards",
    //       label: intl.formatMessage(sectionNames.giftCards),
    //       testingContextId: "giftCards",
    //       url: giftCardListUrl()
    //     }
    //     // {
    //     //   ariaLabel: "members",
    //     //   label: intl.formatMessage(sectionNames.members),
    //     //   testingContextId: "members",
    //     //   url: memberListUrl()
    //     // }
    //   ],
    //   url: saleListUrl(),
    //   icon: discountsIcon,
    //   label: intl.formatMessage(commonMessages.discounts),
    //   permission: PermissionEnum.MANAGE_DISCOUNTS,
    //   testingContextId: "discounts"
    // },

    // // {
    // //   ariaLabel: "menu",
    // //   icon: reviewIcon,
    // //   label: intl.formatMessage(sectionNames.menu),
    // //   testingContextId: " menu",
    // //   url: "/menu"
    // // },

    // {
    //   ariaLabel: "Settings",
    //   icon: settingsIcon,
    //   label: "Settings",
    //   testingContextId: "settings-data",
    //   url: "/marketing/",
    //   children: [
    //     {
    //       ariaLabel: "marketing",

    //       icon: marketingIcon,

    //       label: intl.formatMessage(sectionNames.marketing),
    //       testingContextId: "marketing",
    //       url: "/marketing/"
    //     },
    //     {
    //       ariaLabel: "genericform",
    //       icon: genericFormIcon,
    //       label: intl.formatMessage(sectionNames.genericForm),
    //       testingContextId: "genericform",
    //       url: "/genericform"
    //     },
    //     {
    //       ariaLabel: "contactus",

    //       icon: contactIcon,

    //       label: intl.formatMessage(sectionNames.contactUs),
    //       testingContextId: "contactus",
    //       url: "/contactus"
    //     },
    //     {
    //       ariaLabel: "templates",

    //       icon: templatesIcon,

    //       label: intl.formatMessage(sectionNames.templates),
    //       testingContextId: "templates",
    //       url: "/templates/"
    //     },
    //     {
    //       ariaLabel: "triggercron",
    //       icon: triggercronIcon,
    //       label: intl.formatMessage(sectionNames.triggerCron),
    //       testingContextId: "triggercron",
    //       url: "/triggercron"
    //     },
    //     {
    //       ariaLabel: "translations",
    //       icon: translationIcon,
    //       label: intl.formatMessage(sectionNames.translations),
    //       permission: PermissionEnum.MANAGE_TRANSLATIONS,
    //       testingContextId: "translations",
    //       url: languageListUrl
    //     },
    //     {
    //       ariaLabel: "guide",
    //       icon: guideIcon,
    //       label: intl.formatMessage(sectionNames.guide),
    //       testingContextId: " guide",
    //       url: "/guide"
    //     },
    //     {
    //       ariaLabel: "periodic tasks",

    //       icon: periodicTasksIcon,

    //       label: intl.formatMessage(sectionNames.periodicTasks),
    //       testingContextId: "periodicTasks",
    //       url: "/periodicTasks/"
    //     }
    //   ]
    // },
    // {
    //   ariaLabel: "apps",
    //   icon: appsIcon,
    //   label: intl.formatMessage(sectionNames.apps),
    //   permission: PermissionEnum.MANAGE_APPS,
    //   testingContextId: "apps",
    //   url: appsListPath
    // },
    // // {
    // //   ariaLabel: "menu",
    // //   icon: reviewIcon,
    // //   label: intl.formatMessage(sectionNames.menu),
    // //   testingContextId: " menu",
    // //   url: "/menu"
    // // },

    // {
    //   ariaLabel: "adminlogs",
    //   icon: adminlogIcon,
    //   label: intl.formatMessage(sectionNames.adminLogs),
    //   testingContextId: "adminlog",
    //   url: "/adminlogs"
    // }
  ].filter(menuItem => menuItem);
}

export default createMenuStructure;
