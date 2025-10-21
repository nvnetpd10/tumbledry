import Collapse from "@material-ui/core/Collapse";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import { User } from "@saleor/fragments/types/User";
import useTheme from "@saleor/hooks/useTheme";
import classNames from "classnames";
import React from "react";
import SVG from "react-inlinesvg";
import { matchPath } from "react-router";
import ToggleIcon from "@material-ui/icons/ArrowDropDown";
import { createHref, getRouteFromURI } from "../../misc";
import { orderDraftListUrl, orderListUrl } from "../../orders/urls";
import MenuDropdown from "./MenuDropdown";
import { IActiveSubMenu } from "./MenuList";
import { IMenuItem } from "./menuStructure";
import { IconButton } from "@material-ui/core";
// import ExpandLessIcon from "@material-ui/icons/ExpandLess";
// import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import { useLocalState } from "@saleor/containers/LocalState/LocalState";
import { Link as RouterLink } from "react-router-dom";
import { Link as MuiLink } from "@mui/material";
import { useTheme as MuiTheme } from "@material-ui/core";
import { Car, CaretDown, CaretUp } from "@phosphor-icons/react";

const useStyles = makeStyles(
  () => {
    const theme = MuiTheme();
    return {
      menuIcon: {
        color: "#212636",
        "& svg": {
          color: "white",
          height: 21,
          width: 45,
          "&:focus": {
            color: "white"
          },
          "&:active": {
            color: "white"
          }
        },
        "&:focus": {
          color: "white"
        },
        "&:active": {
          color: "white"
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
            // fill: "transparent",
          },
          "&:before": {
            borderLeft: `solid 2px ${theme.palette.primary.main}`,
            content: "''",
            height: 33,
            left: -20,
            position: "absolute",
            top: 8
          },
          color: theme.palette.primary.main
        },
        cursor: "pointer",
        position: "relative",
        left: -5,
        padding: "9px",
        pointerEvents: "none",
        display: "flex"
      },
      menuListItem: {
        alignItems: "center",
        display: "block",
        // marginBottom: "10px",
        marginTop: "7px",
        width: "230px",
        borderRadius: "8px",
        color: "black",
        fontFamily: "Poppins",
        // fontSize: "7px",
        // padding: "6px 0px px 0px",
        // paddingBottom: "4px",
        textDecoration: "none",
        transition: theme.transitions.duration.standard + "ms",
        "&:focus": {
          backgroundColor: theme.palette.grey[400]
        }
        // "&:active":{
        //   backgroundColor: theme.palette.primary.main
        // },
      },
      menuListItemActive: {
        backgroundColor: theme.palette.primary.main,
        color: "white",
        "&:focus": {
          backgroundColor: theme.palette.primary.main
        },
        "& $menuListItemText": {
          color: "white"
          // menu item color
        },

        "& path": {
          color: "transparent",
          fill: "white",
          "&:focus": {
            //  fill:"white"
          },
          "&:active": {
            // fill:"white"
          }
        },
        "& path:focus": {
          // fill:"white"
        }
      },
      menuListItemOpen: {
        "&:after": {
          borderBottom: `10px solid transparent`,
          // borderLeft: `10px solid ${theme.palette.background.paper}`,
          borderTop: `10px solid transparent`,
          content: "''",
          height: 0,
          position: "absolute",
          right: -30,
          top: 15,
          width: 0
        },
        "&:before": {
          // borderLeft: `solid 2px ${theme.palette.primary.main}`,
          content: "''",
          height: 33,
          left: -20,
          position: "absolute",
          top: 8
        },
        position: "relative"
      },
      menuListItemText: {
        "&:hover": {
          // color: theme.palette.primary.main
        },
        bottom: 8,
        cursor: "pointer",
        fontSize: "14px",
        // fontWeight: 500,
        left: 53,
        lineHeight: "24px",
        opacity: 1,
        // paddingLeft: 16,
        position: "absolute",
        // textTransform: "uppercase",
        transition: "opacity 0.5s ease",
        fontFamily: "Poppins"
      },
      menuListItemTextHide: {
        bottom: -8,
        left: 21,
        opacity: 0,
        position: "absolute"
      },
      subMenuDrawer: {
        background: "#000",
        cursor: "pointer",
        height: "100vh",
        left: 0,
        opacity: 0.2,
        position: "absolute",
        top: 0,
        width: 0,
        zIndex: -2
      },
      subMenuDrawerOpen: {
        width: `100vw`
      }
    };
  },
  { name: "MenuItem" }
);

interface MenuItemProps {
  className?: string;
  menuItem: IMenuItem;
  isMenuSmall: boolean;
  location: string;
  user: User;
  activeSubMenu: IActiveSubMenu;
  onMenuItemClick: (url: string, event: React.MouseEvent<any>) => void;
  setActiveSubMenu: ({ isActive, label }: IActiveSubMenu) => void;
  hideNestedNavItem: any;
  activeSubMenuItem;
  setActiveSubMenuItem: React.Dispatch<React.SetStateAction<string | null>>;
}

const MenuItem: React.FC<MenuItemProps> = props => {
  const {
    menuItem,
    isMenuSmall,
    location,
    user,
    activeSubMenu,
    onMenuItemClick,
    setActiveSubMenu,
    hideNestedNavItem,
    activeSubMenuItem,
    setActiveSubMenuItem
  } = props;

  const classes = useStyles(props);

  const { isDark } = useTheme();
  const [open, setOpen] = React.useState(false);
  const { handleOpenNav } = useLocalState();

  const handleSubMenu = () => {
    setOpen(!open);
  };

  const closeSubMenu = (menuItem, event) => {
    setActiveSubMenu({
      isActive: false,
      label: null
    });
    setOpen(!open);
    if (menuItem?.path?.length && event) {
      onMenuItemClick(menuItem?.path, event);
      event.stopPropagation();
      event.preventDefault();
    }

    if (!menuItem?.children?.length) {
      handleOpenNav(false);
    }
  };

  const isActive = (menuItem: IMenuItem) => {
    const cleanedPath = menuItem?.path?.split("?")[0];
    if (!cleanedPath) return false;

    return !!matchPath(location.split("?")[0], {
      path: cleanedPath,
      exact: true // Force exact match
    });
  };

  if (
    menuItem.permission &&
    !user.userPermissions.map(perm => perm.code).includes(menuItem.permission)
  ) {
    return null;
  }

  const isAnyChildActive = menuItem?.children?.reduce(
    (acc, child) => acc || isActive(child),
    false
  );

  React.useEffect(() => {
    if (isActive(menuItem) || isAnyChildActive) {
      setOpen(true);
    }
  }, []);

  React.useEffect(() => {
    if (!(isActive(menuItem) || isAnyChildActive)) {
      setOpen(false);
    }
  }, [location]);

  return (
    <>
      {/* {JSON.stringify(menuItem.path)} */}
      <MuiLink
        component={RouterLink}
        to={menuItem?.path?.length ? menuItem?.path : "#"}
        onClick={event => closeSubMenu(menuItem, event)}
        className={classNames(classes.menuListItem, {
          [classes.menuListItemActive]: isAnyChildActive || isActive(menuItem)
        })}
        sx={{ color: "black" }}
        key={menuItem.id}
        underline="none"
        data-testid={menuItem.testingContextId}
        data-test="menuItemEntry"
      >
        <div
          className={classNames(classes.menuItemHover, {
            [classes.menuListItemOpen]:
              menuItem.id === activeSubMenu.id && activeSubMenu.isActive
          })}
          onClick={handleSubMenu}
        >
          <SVG
            className={classNames(classes.menuIcon, {
              [classes.menuIconDark]: isDark,
              [classes.menuIconSmall]: !isMenuSmall
            })}
            style={{ fill: activeSubMenu.isActive ? "white" : undefined }} // Inline style for fill color
            src={menuItem.image?.url}
          />
          <Typography
            aria-label={menuItem.id}
            className={classNames(classes.menuListItemText, {
              [classes.menuListItemTextHide]: !isMenuSmall
            })}
          >
            {menuItem.name}
          </Typography>

          {menuItem?.children && menuItem.children?.length > 0 && (
            <IconButton
              style={{
                padding: "0px",
                left: "150px"
                // paddingLeft: "4px"
              }}
              data-test="expand"
              //  onClick={() => setExpanded(!expanded)}
            >
              {open ? <CaretUp size={20} /> : <CaretDown size={20} />}
            </IconButton>
          )}
        </div>
      </MuiLink>
      <Collapse in={open} timeout="auto" unmountOnExit>
        <MenuDropdown
          activeItem={activeSubMenu}
          closeSubMenu={setActiveSubMenu}
          menuItem={menuItem}
          isMenuSmall={isMenuSmall}
          onMenuItemClick={onMenuItemClick}
          isActive={isActive}
          title={menuItem.name}
          icon={menuItem.image?.url}
          ariaLabel={menuItem.id}
          isAnyChildActive={isAnyChildActive}
          hideNestedNavItem={hideNestedNavItem}
          setOpen={setOpen}
          activeSubMenuItem={activeSubMenuItem}
          setActiveSubMenuItem={setActiveSubMenuItem}
        />
        <div
          onClick={event => {
            closeSubMenu(null, event);
          }}
          className={classNames(classes.subMenuDrawer, {
            [classes.subMenuDrawerOpen]: activeSubMenu.isActive
          })}
        />
      </Collapse>
    </>
  );
};

MenuItem.displayName = "MenuItem";
export default MenuItem;
