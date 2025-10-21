import smsIcon from "@assets/images/email.svg";
import configureIcon from "@assets/images/menu-configure-icon.svg";
import { makeStyles } from "@material-ui/core/styles";
import SettingsNewIcon from "@assets/images/settingsNew.svg";
import Typography from "@material-ui/core/Typography";
import { User } from "@saleor/fragments/types/User";
import useTheme from "@saleor/hooks/useTheme";
import { sectionNames } from "@saleor/intl";
import classNames from "classnames";
import React from "react";
import SVG from "react-inlinesvg";
import { FormattedMessage, useIntl } from "react-intl";
import { matchPath } from "react-router";
import { useLocation } from "react-router";
import {
  configurationMenuUrl,
  createConfigurationMenu,
  smsMenuUrl
} from "../../configuration";
import { createHref } from "../../misc";
import { orderDraftListUrl, orderListUrl } from "../../orders/urls";
import MenuItem from "./MenuItem";
import { IMenuItem } from "./menuStructure";
import { Stack } from "@mui/material";

const useStyles = makeStyles(
  theme => ({
    menuIcon: {
      "& svg": {
        height: 32,
        width: 32
      },
      display: "inline-block",
      position: "relative",
      top: 8
    },
    menuIconNew: {
      "& svg": {
        height: 20,
        width: 20
      },
      display: "inline-block",
      position: "relative",
      top: 8
    },
    // sms_Icon: {
    //   marginBottom: theme.spacing(5)
    // },
    menuIconDark: {
      "& path": {
        fill: theme.palette.common.white
      }
    },
    menuIconSmall: {
      left: -5
    },
    menuIsActive: {
      boxShadow: "0px 0px 12px 1px rgba(0,0,0,0.2)"
    },
    menuItemHover: {
      "& p": {
        fontSize: 14,
        transition: "color 0.5s ease, opacity 0.3s ease-out"
      },
      "& path": {
        transition: "fill 0.5s ease"
      },
      "&:hover": {
        "& p": {
          color: theme.palette.primary.main
        },
        "& path": {
          fill: theme.palette.primary.main
        },
        "&:before": {
          borderLeft: `solid 2px ${theme.palette.grey[400]}`,
          content: "''",
          height: 33,
          left: -20,
          position: "absolute",
          top: 8
        },
        color: theme.palette.primary.main
      },
      cursor: "pointer",
      position: "relative"
    },
    menuItemHoverNew: {
      height: "34px",
      lineHeight: "40px",
      "& p": {
        fontSize: 14,
        transition: "color 0.5s ease, opacity 0.3s ease-out"
      },
      "& path": {
        transition: "fill 0.5s ease"
      },
      "&:hover": {
        "& p": {
          color: theme.palette.primary.main
        },
        "& path": {
          fill: theme.palette.primary.main
        },
        "&:before": {
          borderLeft: `solid 2px ${theme.palette.grey[400]}`,
          content: "''",
          height: 33,
          left: -20,
          position: "absolute",
          top: 8
        },
        color: theme.palette.primary.main
      },
      cursor: "pointer",
      position: "relative"
    },
    menuListItem: {
      alignItems: "center",
      display: "block",
      marginBottom: "19px",
      paddingLeft: 0,
      textDecoration: "none",
      transition: theme.transitions.duration.standard + "ms"
    },
    menuListItemText: {
      "&:hover": {
        color: theme.palette.primary.main
      },
      bottom: 0,
      cursor: "pointer",
      fontSize: "1rem",
      fontWeight: 500,
      left: 30,
      opacity: 1,
      // paddingLeft: 23,
      position: "absolute",
      // textTransform: "uppercase",
      transition: "opacity 0.5s ease"
    },
    smsListItemText: {
      // marginBottom: theme.spacing(5)
    },
    menuListItemTextHide: {
      bottom: 0,
      left: 30,
      opacity: 0,
      position: "absolute"
    },
    configMenu: {
      alignItems: "center",
      display: "block",
      paddingBottom: theme.spacing(5),
      paddingLeft: 0,
      textDecoration: "none",
      transition: theme.transitions.duration.standard + "ms"
    },
    configMenuItemActive: {
      "& $menuListItemText": {
        color: theme.palette.primary.main
      },
      "& path": {
        color: theme.palette.primary.main,
        fill: theme.palette.primary.main
      }
    }
  }),
  { name: "MenuList" }
);

interface MenuListProps {
  className?: string;
  menuItems: IMenuItem[];
  isMenuSmall: boolean;
  location: string;
  user: User;
  renderConfigure: boolean;
  onMenuItemClick: (url: string, event: React.MouseEvent<any>) => void;
  setSubmenuOpen: (val: boolean) => void;
  hideNestedNavItem: any;
}

export interface IActiveSubMenu {
  isActive: boolean;
  label: string | null;
}

const MenuList: React.FC<MenuListProps> = props => {
  const {
    className,
    menuItems,
    isMenuSmall,
    location,
    user,
    renderConfigure,
    onMenuItemClick,
    hideNestedNavItem
  } = props;

  const classes = useStyles(props);

  const { isDark } = useTheme();
  const [activeSubMenu, setActiveSubMenu] = React.useState<IActiveSubMenu>({
    isActive: false,
    label: null
  });

  const [activeSubMenuItem, setActiveSubMenuItem] = React.useState<
    string | null
  >(null);

  const intl = useIntl();

  const configurationMenu = createConfigurationMenu(intl).map(menu => {
    menu.menuItems.map(item =>
      user.userPermissions.map(perm => perm.code).includes(item.permission)
    );
  });

  const isConfigActive = () =>
    location.split("?")[0] === orderDraftListUrl().split("?")[0] &&
    configurationMenuUrl?.split("?")[0] === orderListUrl().split("?")[0]
      ? false
      : !!matchPath(location.split("?")[0], {
          exact: configurationMenuUrl?.split("?")[0] === "/",
          path: configurationMenuUrl?.split("?")[0]
        });

  const closeSubMenu = (menuItemUrl, event) => {
    setActiveSubMenu({
      isActive: false,
      label: null
    });
    // setSubmenuOpen(true);
    if (menuItemUrl && event) {
      onMenuItemClick(menuItemUrl, event);
      event.stopPropagation();
      event.preventDefault();
    }
  };

  return (
    <>
      <div
        className={classNames(className, {
          [classes.menuIsActive]: activeSubMenu.isActive
        })}
        data-test="mainMenu"
      >
        {/* {JSON.stringify(activeSubMenu)} */}
        {/* {JSON.stringify(activeSubMenuItem)} */}
        {/* FIXME: this .split("?")[0] looks gross */}
        <Stack spacing={0.5}>
          {menuItems?.map(menuItem => (
            <MenuItem
              menuItem={menuItem}
              location={location}
              user={user}
              isMenuSmall={isMenuSmall}
              onMenuItemClick={onMenuItemClick}
              hideNestedNavItem={hideNestedNavItem}
              setActiveSubMenu={setActiveSubMenu}
              activeSubMenu={activeSubMenu}
              activeSubMenuItem={activeSubMenuItem}
              setActiveSubMenuItem={setActiveSubMenuItem}
              key={menuItem.id}
            />
          ))}
        </Stack>
        {/* {renderConfigure && configurationMenu.length > 0 && (
        <a
          className={classNames(classes.configMenu, {
            [classes.configMenuItemActive]: isConfigActive()
          })}
          href={createHref(configurationMenuUrl)}
          onClick={event => closeSubMenu(configurationMenuUrl, event)}
        >
          <div className={classes.menuItemHover}>
            <SVG
              className={classNames(classes.menuIcon,classes.sms_Icon, {
                [classes.menuIconDark]: isDark,
                [classes.menuIconSmall]: !isMenuSmall
              })}
              src={configureIcon}
            />
            <Typography
              aria-label="configuration"
              className={classNames(classes.menuListItemText, classes.smsListItemText, {
                [classes.menuListItemTextHide]: !isMenuSmall
              })}
            >
              <FormattedMessage {...sectionNames.configuration} />
            </Typography>
          </div>
        </a>
      )} */}
        {/* <a
        className={classes.menuListItem}
        href={createHref(analyticsMenuUrl)}
        onClick={event => closeSubMenu(analyticsMenuUrl, event)}
      >
        <div className={classes.menuItemHover}>
          <SVG
            className={classNames(classes.menuIcon, {
              [classes.menuIconDark]: isDark,
              [classes.menuIconSmall]: !isMenuSmall
            })}
            src={analyticsIcon}
          />
          <Typography
            aria-label="analytics"
            className={classNames(classes.menuListItemText, {
              [classes.menuListItemTextHide]: !isMenuSmall
            })}
          >
            <FormattedMessage defaultMessage="Analytics" />
          </Typography>
        </div>
      </a> */}
        {/* <a
        className={classes.menuListItem}
        href={createHref(smsMenuUrl)}
        onClick={event => closeSubMenu(smsMenuUrl, event)}
      >
        <div className={classNames(classes.menuItemHover)}>
          <SVG
            className={classNames(classes.menuIcon, classes.sms_Icon, {
              [classes.menuIconDark]: isDark,
              [classes.menuIconSmall]: !isMenuSmall
            })}
            src={smsIcon}
            style={{ color: "white" }}
          />
          <Typography
            aria-label="sms"
            className={classNames(
              classes.menuListItemText,
              classes.smsListItemText,
              {
                [classes.menuListItemTextHide]: !isMenuSmall
              }
            )}
          >
            <FormattedMessage defaultMessage="SMS" />
          </Typography>
        </div>
      </a> */}
      </div>

      {/* <div style={{ backgroundColor: "#F9FAFB", padding: "3px 20px" }}>
        <a
          href={"/settings"}
          onClick={event => closeSubMenu("/settings", event)}
        >
          <div className={classes.menuItemHoverNew}>
            <SVG
              className={classNames(classes.menuIconNew, {
                [classes.menuIconDark]: isDark,
                [classes.menuIconSmall]: !isMenuSmall
              })}
              src={SettingsNewIcon}
            />
            <Typography
              aria-label="configuration"
              className={classNames(
                classes.menuListItemText,
                classes.smsListItemText,
                {
                  [classes.menuListItemTextHide]: !isMenuSmall
                }
              )}
            >
              <FormattedMessage {...sectionNames.settings} />
            </Typography>
          </div>
        </a>
      </div> */}
    </>
  );
};

MenuList.displayName = "MenuList";
export default MenuList;
