import { ListItem } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import useTheme from "@saleor/hooks/useTheme";
import classNames from "classnames";
import React from "react";
import SVG from "react-inlinesvg";
import { IActiveSubMenu } from "./MenuList";
import { IMenuItem } from "./menuStructure";
import { useLocalState } from "@saleor/containers/LocalState/LocalState";
import { getRouteFromURI } from "../../misc";
import { useLocation } from "react-router";
import { useTheme as MuiTheme } from "@material-ui/core";

const useStyles = makeStyles(
  () => {
    const theme = MuiTheme();
    return {
      subMenuBox: {
        // margin: "0px 0px 0px -9px",
        width: 230,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: theme.palette.background.paper
      },
      menuIcon: {
        color: "#212636",
        "& svg": {
          fill: "#212636",
          height: 22,
          width: 40,
          "&:focus": {
            fill: "white"
          }
        },
        "&:focus": {
          fill: "white"
        },
        "&:active": {
          fill: "white"
        },
        display: "inline-block",
        position: "relative",
        top: 3
      },
      menuIconDark: {
        "& path": {
          fill: theme.palette.common.white
        }
      },
      menuIconSmall: {
        left: -5
      },
      menuListNestedItem: {
        "& .MuiListItem-gutters": {
          // paddingLeft:"0px"
        },
        "& .MuiListItem-button": {
          background: "none",
          boxShadow: "none"
          // paddingLeft: "15px",
          // marginLeft: "-3px"
        },
        "&:hover": {
          "& p": {
            //  color: theme.palette.primary.main
          }
        },
        display: "block",
        // borderLeft: "1px solid #6D6D6D",
        textDecoration: "none",
        // marginLeft: "33px",
        paddingLeft: "20px",
        borderRadius: "8px",
        color: "black",
        width: "100%"
      },

      subMenuItem: {
        // marginLeft: "5px",
        fontSize: "13px",
        // fontWeight: 500,
        lineHeight: "20px",
        // width: "100%",
        color: "#717171",
        fontFamily: "Poppins, sans-serif"
      },
      menuListItemActive: {
        // borderLeft: `3px solid #E77A4F`,
        // backgroundColor: "rgb(249, 233, 226)",
        "& $subMenuItem": {
          color: theme.palette.primary.main,
          fontWeight: 700,
          fontFamily: "Poppins, sans-serif",
          fontSize: "13px"
        },
        "& path": {
          fill: theme.palette.common.white
        }
      }
    };
  },
  { name: "MenuDropdown" }
);

export interface MenuNestedProps {
  activeItem: IActiveSubMenu;
  ariaLabel: string;
  closeSubMenu: ({ isActive, label }: IActiveSubMenu) => void;
  icon?: any;
  isMenuSmall: boolean;
  menuItem: IMenuItem;
  title: string;
  onMenuItemClick: (url: string, event: React.MouseEvent<any>) => void;
  hideNestedNavItem: any;
  setOpen: (val: boolean) => void;
  activeSubMenuItem;
  setActiveSubMenuItem: React.Dispatch<React.SetStateAction<string | null>>;
  isActive;
  isAnyChildActive;
}

const MenuDropdown: React.FC<MenuNestedProps> = props => {
  const {
    ariaLabel,
    isMenuSmall,
    hideNestedNavItem,
    closeSubMenu,
    menuItem,
    onMenuItemClick,
    setOpen,
    activeSubMenuItem,
    isActive,
    setActiveSubMenuItem,
    isAnyChildActive
  } = props;

  const classes = useStyles(props);
  const { handleOpenNav } = useLocalState();
  const { isDark } = useTheme();

  const menuItems = menuItem?.children;

  // const menuItems = menuItem?.children?.filter(
  //   item =>
  //     item.label === (hideNestedNavItem?.hideHeader === true ? "" : "Header") ||
  //     item.label === (hideNestedNavItem?.hideBanners === true ? "" : "Banners") ||
  //     //item.label === (hideNestedNavItem?.hideCombos === true ? "" : "Combos") ||
  //     item.label ===
  //     (hideNestedNavItem?.hideSubscriptions === true ? "" : "Subscriptions") ||
  //     //item.label === (hideNestedNavItem?.hideCategories === true ? "" : "Categories") ||
  //     item.label === (hideNestedNavItem?.hideFileUpload === true ? "" : "File Upload") ||
  //     item.label === "Shop Meta" ||
  //     item.label === (hideNestedNavItem?.hideSections === true ? "" : "Sections") ||
  //     //item.label === (hideNestedNavItem?.hideProducts === true ? "" : "Products") ||
  //     // item.label ===
  //     // (hideNestedNavItem?.hideCollections === true ? "" : "Collections") ||
  //     // item.label ===
  //     // (hideNestedNavItem?.hideBulkActions === true ? "" : "Bulk Actions (βeta)") ||
  //     item.label === (hideNestedNavItem?.hideOrders === true ? "" : "Orders") ||
  //     item.label === (hideNestedNavItem?.hideDrafts === true ? "" : "Drafts") ||
  //     item.label === (hideNestedNavItem?.hideCheckouts === true ? "" : "Checkouts") ||
  //     item.label === (hideNestedNavItem?.hideArchives === true ? "" : "Archives") ||
  //     item.label === (hideNestedNavItem?.hideSales === true ? "" : "Sales") ||
  //     item.label === (hideNestedNavItem?.hideVouchers === true ? "" : "Vouchers") ||
  //     item.label === (hideNestedNavItem?.hideCompanies === true ? "" : "Companies") ||
  //     item.label === (hideNestedNavItem?.hideDispatches === true ? "" : "Dispatches") ||
  //     item.label ===
  //     (hideNestedNavItem?.hideReviews === true ? "" : "Reviews (βeta)") ||
  //     item.label === (hideNestedNavItem?.hideBookMark === true ? "" : "BookMark") ||
  //     item.label === (hideNestedNavItem?.hideMembers === true ? "" : "Members") ||
  //     item.label === (hideNestedNavItem?.hideGiftCards === true ? "" : "Gift Cards") ||
  //     item.label === (hideNestedNavItem?.hideMarketing === true ? "" : "Marketing") ||
  //     item.label === (hideNestedNavItem?.hideForms === true ? "" : "Forms") ||
  //     item.label === (hideNestedNavItem?.hideContactUs === true ? "" : "Contact Us") ||
  //     item.label === (hideNestedNavItem?.hidePeriodicTasks === true ? "" : "Periodic Tasks") ||
  //     item.label === (hideNestedNavItem?.hideTriggerCron === true ? "" : "Trigger Cron") ||
  //     item.label === (hideNestedNavItem?.hideTranslations === true ? "" : "Translations") ||
  //     item.label === (hideNestedNavItem?.hideStoreSetup === true ? "" : "Store Setup") ||
  //     item.label === (hideNestedNavItem?.hideTemplates === true ? "" : "Templates") ||
  //     item.label === (hideNestedNavItem?.hideAnalytics === true ? "" : "Analytics") ||
  //     item.label === (hideNestedNavItem?.hideDraftOrders === true ? "" : "Draft Orders") ||
  //     item.label === (hideNestedNavItem?.hideCustomers === true ? "" : "Customers") ||
  //     item.label === (hideNestedNavItem?.hideStoreFront === true ? "" : "Store Front") ||
  //     item.label === (hideNestedNavItem?.hideStoreCredit === true ? "" : "Transaction Logs") ||
  //     item.label === (hideNestedNavItem?.hideEngagement === true ? "" : "Communication") ||
  //     item.label === (hideNestedNavItem?.hideProgramFlow === true ? "" : "Program Flow") ||
  //     item.label === (hideNestedNavItem?.hideHome === true ? "" : "Home") ||
  //     item.label === (hideNestedNavItem?.hideaddNew === true ? "" : "Add New") ||
  //     item.label === (hideNestedNavItem?.hideallCustomer === true ? "" : "All Customer") ||
  //     item.label === (hideNestedNavItem?.hidesendPromoSMS === true ? "" : "Send Promotional SMS") ||
  //     item.label === (hideNestedNavItem?.hidecustomerRating === true ? "" : "Customer Rating") ||

  //     item.label === (hideNestedNavItem?.hideSettings === true ? "" : "Settings") ||
  //     item.label === (hideNestedNavItem?.hideAnalyticsReport === true ? "" : "Report") ||
  //     item.label === (hideNestedNavItem?.hideAnalyticsLiveView === true ? "" : "Live View")
  // );

  const closeMenu = (menuItemUrl, event) => {
    setActiveSubMenuItem(menuItemUrl);
    onMenuItemClick(menuItemUrl, event);
    closeSubMenu({
      isActive: false,
      label: null
    });
    //setOpen(false);
    event.stopPropagation();
    event.preventDefault();
    handleOpenNav(false);
  };

  return (
    <>
      <div className={classes.subMenuBox}>
        {menuItems?.map(item => {
          return (
            <a
              className={classNames(classes.menuListNestedItem, {
                [classes.menuListItemActive]:
                  // activeSubMenuItem === item?.path ||
                  isActive(item)
              })}
              href={item?.path || ""}
              data-test={ariaLabel}
              onClick={event => closeMenu(item?.path || "", event)}
              key={item?.id}
            >
              <ListItem button disableRipple>
                <SVG
                  className={classNames(classes.menuIcon, {
                    [classes.menuIconDark]: isDark,
                    [classes.menuIconSmall]: !isMenuSmall
                  })}
                  src={item.image?.url}
                />
                <Typography
                  aria-label={item.id}
                  className={classes.subMenuItem}
                >
                  {item.name}
                </Typography>
              </ListItem>
            </a>
          );
        })}
      </div>
    </>
  );
};

MenuDropdown.displayName = "MenuDropdown";
export default MenuDropdown;
