import { attributeListUrl } from "@saleor/attributes/urls";
import { WindowTitle } from "@saleor/components/WindowTitle";
import useNavigator from "@saleor/hooks/useNavigator";
import AppHeader from "@saleor/components/AppHeader";
import useUser from "@saleor/hooks/useUser";
import Attributes from "@saleor/icons/Attributes";
import Navigation from "@saleor/icons/Navigation";
import Pages from "@saleor/icons/Pages";
import PermissionGroups from "@saleor/icons/PermissionGroups";
import Plugins from "@saleor/icons/Plugins";
import ProductTypes from "@saleor/icons/ProductTypes";
import ShippingMethods from "@saleor/icons/ShippingMethods";
import SiteSettings from "@saleor/icons/SiteSettings";
import StaffMembers from "@saleor/icons/StaffMembers";
import Taxes from "@saleor/icons/Taxes";
import Warehouses from "@saleor/icons/Warehouses";
import { sectionNames } from "@saleor/intl";
import { maybe } from "@saleor/misc";
import { menuListUrl } from "@saleor/navigation/urls";
import { pageListUrl } from "@saleor/pages/urls";
import { permissionGroupListUrl } from "@saleor/permissionGroups/urls";
import { pluginListUrl } from "@saleor/plugins/urls";
import { productTypeListUrl } from "@saleor/productTypes/urls";
import { shippingZonesListUrl } from "@saleor/shipping/urls";
import { siteSettingsUrl } from "@saleor/siteSettings/urls";
import { staffListUrl } from "@saleor/staff/urls";
import { taxSection } from "@saleor/taxes/urls";
import { PermissionEnum } from "@saleor/types/globalTypes";
import { warehouseSection } from "@saleor/warehouses/urls";
import React from "react";
import { IntlShape, useIntl } from "react-intl";
import Sales from "../icons/Sales";
import { salesSection } from "../salesAndRevenue/urls";

import ConfigurationPage, { MenuSection } from "./ConfigurationPage";
import BillingSection from "../billing/views";
import SettingsPage from "./Settings";
import { onboardingPathUrl } from "../auth/urls";





export function createSettingsMenu(intl: IntlShape): MenuSection[] {
  return [
    {
      label: intl.formatMessage({
        defaultMessage: "Billing Settings",
        id:"billing_settings"
      }),
      menuItems: [
        {
          description: intl.formatMessage({
            defaultMessage: "Manage how your store billing is done",
            id: "settingsMenuTaxes"
          }),
          icon: <SiteSettings fontSize="inherit" viewBox="0 0 44 44" />,
          permission: PermissionEnum.MANAGE_SETTINGS,
          title: intl.formatMessage(sectionNames.billing),
          url: "/settings/billing"
        }
      ]
    },
    {
      label: intl.formatMessage({
        defaultMessage: "Staff Settings"
      }),
      menuItems: [
        {
          description: intl.formatMessage({
            defaultMessage: "Manage your employees and their permissions",
            id: "configurationMenuStaff"
          }),
          icon: <StaffMembers fontSize="inherit" viewBox="0 0 44 44" />,
          permission: PermissionEnum.MANAGE_STAFF,
          title: intl.formatMessage(sectionNames.staff),
          url: localStorage.getItem("client-fully-onboarded") === "false" ? `${onboardingPathUrl}` : staffListUrl()
        },
        {
          description: intl.formatMessage({
            defaultMessage:
              "Manage your permission groups and their permissions",
            id: "configurationMenuPermissionGroups"
          }),
          icon: <PermissionGroups fontSize="inherit" viewBox="0 0 44 44" />,
          permission: PermissionEnum.MANAGE_STAFF,
          title: intl.formatMessage(sectionNames.permissionGroups),
          url: localStorage.getItem("client-fully-onboarded") === "false" ? `${onboardingPathUrl}` : permissionGroupListUrl()
        }
      ]
    },
    // {
    //   label: intl.formatMessage({
    //     defaultMessage: "Api Setting"
    //   }),
    //   menuItems: [
    //     {
    //       description: intl.formatMessage({
    //         defaultMessage: "Manage your employees and their permissions",
    //         id: "configurationMenuStaff"
    //       }),
    //       icon: <>he</>,
    //       // icon: <StaffMembers fontSize="inherit" viewBox="0 0 44 44" />,
    //       permission: PermissionEnum.MANAGE_STAFF,
    //       title: intl.formatMessage(sectionNames.staff),
    //       url: staffListUrl()
    //     },
        
    //   ]
    // }
  ];
}

export const SettingsMenuUrl = "/settings/";
export const analyticsMenuUrl = "/analytics/";
export const smsMenuUrl = "/sms/";

export const SettingsSection: React.FC = () => {
  const navigate = useNavigator();
  const user = useUser();
  const intl = useIntl();

  const handleBack = () => localStorage.getItem("client-fully-onboarded") === "false" ? navigate(`${onboardingPathUrl}`) : navigate("/");

  return (
    <>
      <AppHeader onBack={handleBack}>Settings</AppHeader>
      <WindowTitle title={intl.formatMessage(sectionNames.billing)} />
      <SettingsPage
        menu={createSettingsMenu(intl)}
        user={maybe(() => user.user)}
        onSectionClick={navigate}
      />
    </>
  );
};
export default SettingsSection;
