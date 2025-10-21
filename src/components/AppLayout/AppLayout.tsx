// import Logo from "@assets/images/ikkai-logo-big.png";
// import lotusFavicon from "@assets/images/ikkai-logo.png";
import logoL from "@assets/images/logoLSvg.svg";
import menuArrowIcon from "@assets/images/menu-arrow-icon.svg";
import { IconButton, Typography } from "@material-ui/core";
import {
  Checkbox,
  FormControl,
  FormControlLabel,
  InputLabel,
  Portal,
  Select,
  TextField
} from "@material-ui/core";
import Avatar from "@material-ui/core/Avatar";
import Chip from "@material-ui/core/Chip";
import ClickAwayListener from "@material-ui/core/ClickAwayListener";
import Grow from "@material-ui/core/Grow";
import Hidden from "@material-ui/core/Hidden";
import LinearProgress from "@material-ui/core/LinearProgress";
import MenuItem from "@material-ui/core/MenuItem";
import Menu from "@material-ui/core/MenuList";
import Paper from "@material-ui/core/Paper";
import Popper from "@material-ui/core/Popper";
import { makeStyles } from "@material-ui/core/styles";
import EditIcon from "@material-ui/icons/Edit";
import { Box, Divider } from "@mui/material";
import { useTheme as useThemeMui } from "@mui/material/styles";
import { XCircle } from "@phosphor-icons/react";
import { Logo } from "@saleor/_assets/Logo/Logo";
import SvgLogo from "@saleor/_assets/svgIcons/SvgLogo";
import { Navbar } from "@saleor/_CommonComponents/NavbarNewUi/NavbarNewUi";
import { parseJwt } from "@saleor/auth/utils";
import { DEFAULT_SHOP_LOGO } from "@saleor/config";
import { createConfigurationMenu } from "@saleor/configuration";
import { useLocalState } from "@saleor/containers/LocalState/LocalState";
import useAppState from "@saleor/hooks/useAppState";
import useLocalStorage from "@saleor/hooks/useLocalStorage";
import useNavigator from "@saleor/hooks/useNavigator";
import useNotifier from "@saleor/hooks/useNotifier";
import useTheme from "@saleor/hooks/useTheme";
import useUser from "@saleor/hooks/useUser";
import ArrowDropdown from "@saleor/icons/ArrowDropdown";
import { getMetaDataValue, parseJson, setLocalItem } from "@saleor/misc";
import { staffMemberDetailsUrl } from "@saleor/staff/urls";
import {
  HomePageUrl,
  HomeUrlDialog,
  HomeUrlDialogUrlQueryParams
} from "@saleor/urls";
import createDialogActionHandlers from "@saleor/utils/handlers/dialogActionHandlers";
import classNames from "classnames";
import { parse as parseQs } from "qs";
import React, { useEffect } from "react";
import { useApolloClient } from "react-apollo";
import SVG from "react-inlinesvg";
import { FormattedMessage, useIntl } from "react-intl";
import useRouter from "use-react-router";

// import { useShopMeta } from "@saleor/shopMeta/queries";
import Container from "../Container";
import ErrorPage from "../ErrorPage";
import GlobalSearch from "../GlobalSearch";
import Navigator from "../Navigator";
import NavigatorButton from "../NavigatorButton/NavigatorButton";
import Skeleton from "../Skeleton";
import { useUrlContext } from "../UrlAndLogo";
import AppActionContext from "./AppActionContext";
import AppHeaderContext from "./AppHeaderContext";
import AppLayoutPopUpContainer from "./AppLayoutPopUpContainer";
import AppLayoutSkeleton from "./AppLayoutSkeleton";
import { appLoaderHeight, drawerWidth, drawerWidthExpanded } from "./consts";
import MenuList from "./MenuList";
import createMenuStructure from "./menuStructure";
import {
  requestFarzioneTokenCreate,
  useRequestFarzioneTokenCreate
} from "./mutations";
import { clientsList, useClientListQuery, useMenuQuery } from "./queries";
import ResponsiveDrawer from "./ResponsiveDrawer";
import ThemeSwitch from "./ThemeSwitch";
import zIndex from "@mui/material/styles/zIndex";

const useStyles = makeStyles(
  theme => ({
    appAction: {
      [theme.breakpoints.down("sm")]: {
        left: 0,
        width: "100%"
      },
      bottom: 0,
      gridColumn: 2,
      position: "sticky",
      zIndex: 10
    },
    appActionDocked: {
      position: "static"
      // backgroundColor:"#E0E0E0"
    },
    appLoader: {
      position: "fixed",
      top: "0",
      width: "100%",
      height: appLoaderHeight,
      marginBottom: theme.spacing(2),
      zIndex: 1201
    },
    appLoaderPlaceholder: {
      // height: appLoaderHeight,
      // marginBottom: "16px"
    },
    arrow: {
      marginLeft: theme.spacing(2),
      transition: theme.transitions.duration.standard + "ms"
    },
    avatar: {
      "&&": {
        height: 32,
        width: 32
      }
    },
    content: {
      [theme.breakpoints.down(1350)]: {
        paddingLeft: 0,
        width: "100%"
      },
      // paddingLeft: "250px",
      // left:"18%",
      // position:"absolute",
      transition: "padding-left 0.5s ease",
      marginLeft: "auto",
      width: `calc(100% - 262px)`,
      backgroundColor: "#eeeeee",
      paddingLeft: "12px",
      height: "fit-content"
    },
    contentToggle: {
      [theme.breakpoints.down("sm")]: {
        paddingLeft: 0
      },
      paddingLeft: drawerWidth
    },
    darkThemeSwitch: {
      [theme.breakpoints.down("sm")]: {
        marginRight: -theme.spacing(1.5)
      },
      marginRight: theme.spacing(2)
    },
    header: {
      [theme.breakpoints.down("sm")]: {
        height: 88,
        marginBottom: 0
      },
      display: "flex",
      // height: 40,
      paddingBottom: "17px",
      paddingTop: "13px",
      backgroundColor: "#ffffff"
    },
    isMenuSmall: {
      "& path": {
        fill: theme.palette.primary.main
      },
      "& span": {
        margin: "0 8px"
      },
      "& svg": {
        marginTop: 8,
        transform: "rotate(180deg)"
      },
      "&:hover": {
        background: "#E6F3F3"
      },
      background: theme.palette.background.paper,
      border: `solid 1px ${theme.palette.grey}`,
      borderRadius: "50%",
      cursor: "pointer",
      height: 32,
      position: "absolute",
      right: 5,
      top: 104,
      transition: `background ${theme.transitions.duration.shorter}ms`,
      width: 32,
      zIndex: 99
    },
    isMenuSmallDark: {
      "&:hover": {
        background: `linear-gradient(0deg, rgba(25, 195, 190, 0.1), rgba(25, 195, 190, 0.1)), ${theme.palette.background.paper}`
      },
      border: `solid 1px #252728`,
      transition: `background  ${theme.transitions.duration.shorter}ms`
    },
    isMenuSmallHide: {
      "& svg": {
        marginLeft: "3px",
        transform: "rotate(0deg)"
      }
    },
    logo: {
      "& svg": {
        height: 45,
        left: "47%",
        position: "absolute",
        top: "30px",
        paddingLeft: "6px",
        transform: "translate(-50%,-50%)"
      },
      background: "white",
      display: "block",
      height: 60,
      paddingLeft: "5px",
      paddingRight: "5px",
      width: "100%"
    },
    logoDark: {
      // background: theme.palette.primary.main
    },
    logoSmall: {
      "& img": {
        height: 50
      },
      "& svg": {
        margin: 0,
        padding: 0,
        width: "80px"
      },
      paddingLeft: "15px",
      paddingRight: "15px"
    },
    menu: {
      background: theme.palette.background.paper,
      // backgroundColor: "#F9FAFB",
      position: "relative",
      height: "100%",
      overflowY: "scroll",
      marginTop: "1px",
      padding: "14px 14px",
      scrollbarWidth: "none"
    },

    menuIcon: {
      "& span": {
        "&:nth-child(1)": {
          top: 15
        },
        "&:nth-child(2), &:nth-child(3)": {
          top: 20
        },
        "&:nth-child(4)": {
          top: 25
        },
        background: theme.palette.secondary.light,
        display: "block",
        height: 1,
        left: "20%",
        opacity: 1,
        position: "absolute",
        transform: "rotate(0deg)",
        transition: ".25s ease-in-out",
        width: "60%"
      },
      [theme.breakpoints.up("md")]: {
        display: "none"
      },
      [theme.breakpoints.down("sm")]: {
        left: 0
      },
      background: theme.palette.background.paper,
      borderRadius: "50%",
      cursor: "pointer",
      height: 42,
      left: theme.spacing(),
      marginRight: theme.spacing(2),
      position: "relative",
      transform: "rotate(0deg)",
      transition: `${theme.transitions.duration.shorter}ms ease-in-out`,
      width: 42
    },
    menuIconDark: {
      "& span": {
        background: theme.palette.common.white
      }
    },
    menuIconOpen: {
      "& span": {
        "&:nth-child(1), &:nth-child(4)": {
          left: "50%",
          top: 20,
          width: 0
        },
        "&:nth-child(2)": {
          transform: "rotate(45deg)"
        },
        "&:nth-child(3)": {
          transform: "rotate(-45deg)"
        }
      },
      left: 280,
      position: "absolute",
      zIndex: 1999
    },
    menuSmall: {
      background: "#F9FAFB",
      height: "100vh",
      // overflow: "hidden",
      padding: 25
    },
    popover: {
      zIndex: 9
    },
    root: {
      width: `100%`,
      position: "relative",
      display: "flex",
      height: "100%",
      minHeight: "100vh",
      backgroundColor: "#eeeeee",
      overflowY: "scroll",
      scrollbarWidth: "none",
      "&::-webkit-scrollbar": {
        // Hides scrollbars in WebKit browsers
        display: "none"
      }
    },
    rotate: {
      transform: "rotate(180deg)"
    },
    sideBar: {
      [theme.breakpoints.down(1350)]: {
        padding: 0,
        position: "fixed",
        left: 0,
        top: 0,
        overflowY: "auto",
        overflowX: "hidden",
        height: "100%",
        zIndex: 1270
      },
      [theme.breakpoints.up(1350)]: {
        padding: 0,
        position: "fixed",
        overflowY: "auto",
        left: 0,
        top: 0,
        height: "100%",
        zIndex: 1270,
        scrollbarWidth: "none",
        "&::-webkit-scrollbar": {
          // Hides scrollbars in WebKit browsers
          display: "none"
        }
      },
      background: theme.palette.background.paper
      // borderRight: "2px solid #EAEAEA"
      // padding: `0 ${theme.spacing(4)}px`
    },
    sideBarHide: {
      [theme.breakpoints.down(1350)]: {
        display: "none"
      }
    },
    spacer: {
      flex: 1
    },
    userBar: {
      // [theme.breakpoints.down("sm")]: {
      //   alignItems: "flex-end",
      //   flexDirection: "column-reverse",
      //   overflow: "hidden",
      // },
      // width: `calc(100% - 262px)`,
      position: "relative",
      right: "0",
      display: "flex",
      alignItems: "center",
      paddingRight: "230px"
      // justifyContent: "space-between"
    },
    userChip: {
      backgroundColor: theme.palette.background.paper,
      borderRadius: 24,
      color: theme.palette.text.primary,
      height: 40,
      padding: theme.spacing(0.5)
    },
    userMenuContainer: {
      position: "relative",
      paddingRight: "20px"
    },
    userMenuItem: {
      textAlign: "right"
    },
    view: {
      // backgroundColor: theme.palette.background.default,
      // backgroundColor:"#E0E0E0",
      flex: 1,
      flexGrow: 1,
      marginLeft: 0,
      padding: "24px",

      [theme.breakpoints.down("sm")]: {
        paddingBottom: "1.8rem",
        paddingRight: "0.9rem",
        paddingLeft: "0.9rem",
        marginTop: "0.5rem"
      }
    },
    viewHome: {
      // backgroundColor: theme.palette.background.default,
      // backgroundColor:"#E0E0E0",
      flex: 1,
      flexGrow: 1,
      marginLeft: 0,
      padding: "24px",
      paddingLeft: "8px",
      paddingTop: "0px",
      paddingBottom: "0px",
      [theme.breakpoints.down("sm")]: {
        paddingBottom: "1.8rem",
        paddingRight: "0.9rem",
        paddingLeft: "0.9rem",
        marginTop: "0.5rem"
      }
    },

    viewContainer: {
      minHeight: "fit-content",
      backgroundColor: "#FFFFFF",
      marginTop: "65px",
      border: "2px solid rgba(231, 231, 231, 1)",
      borderRadius: "24px",
      paddingBottom: "0px !important",
      marginRight: "14px",
      marginBottom: "16px",
      "@media (min-width:768px) and (max-width:1290px)": {
        marginLeft: "14px"
      },
      "@media (min-width:230px) and (max-width:932px)": {
        marginLeft: "14px"
      }
    },

    viewContainerHome: {
      backgroundColor: "transparent",
      marginTop: "59px",
      border: "none",
      borderRadius: 0,
      marginRight: 0,

      // Tablet Portrait (768x1024, 820x1180)
      [theme.breakpoints.down("md")]: {
        marginTop: "55px"
      },

      // Mobile/Small Tablets (below 768px)
      [theme.breakpoints.down("sm")]: {
        marginTop: "50px"
      },

      // Large Desktop (1920px and above)
      [theme.breakpoints.up("xl")]: {
        marginTop: "63px"
      },

      // Extra Large Desktop (2560x1600)
      "@media (min-width: 2560px)": {
        marginTop: "68px"
      }
    },
    imageContainer: {
      "&:hover, &.dragged": {
        "& $logoImageOverlay": {
          display: "block"
        }
      },
      position: "relative"
    },
    logoImageOverlay: {
      background: "rgba(50, 49, 49, 0.6)",
      cursor: "move",
      display: "none",
      height: 83,
      left: 0,
      position: "absolute",
      top: 0,
      width: "100%",
      cursor: "auto"
    },
    viewContainerDashboard: {
      backgroundColor: "transparent", // no white box
      border: "none",
      borderRadius: 0,
      margin: 0,
      marginTop: "66px",
      marginBottom: "18px"
    },
    viewDashboard: {
      padding: "0px",
      marginRight: "12px",
      marginLeft: "-4px",
      "@media (min-width:768px) and (max-width:1180px)": {
        marginLeft: "11px"
      }
    },

    svgBtn: {
      padding: theme.spacing(0.75),
      position: "absolute",
      right: 0,
      paddingRight: "1rem",
      paddingTop: "0.5rem",
      "& svg": {
        fontSize: "1.25rem"
      }
    },
    loadingSkeleton: {
      height: 63,
      position: "absolute",
      top: "9px",
      width: "8rem"
    },
    NavbarContainer: {
      position: "fixed",
      zIndex: 1260,
      width: "calc(100% - 262px)",
      top: 0,
      [theme.breakpoints.down(1350)]: {
        width: "100%",
        zIndex: 1200
      }
    },
    viewContainerStoreConfig: {
      minHeight: "50px",
      backgroundColor: "#FFFFFF",
      marginTop: "65px",
      border: "2px solid rgba(231, 231, 231, 1)",
      borderRadius: "24px",
      paddingBottom: "0px !important",
      marginRight: "14px",
      marginBottom: "-47px",
      "@media (min-width:768px) and (max-width:1290px)": {
        marginLeft: "14px"
      },
      "@media (min-width:230px) and (max-width:932px)": {
        marginLeft: "14px"
      }
    },

    viewStoreConfig: {
      flex: 1,
      flexGrow: 1,
      marginLeft: 0,
      padding: "24px",
      paddingBottom: "2px !important",
      marginBottom: "-42px",

      minHeight: "50px",
      [theme.breakpoints.down("sm")]: {
        paddingBottom: "1.8rem",
        paddingRight: "0.9rem",
        paddingLeft: "0.9rem",
        marginTop: "0.5rem"
      }
    },
    viewRest: {
      minHeight: "50px",
      backgroundColor: "#FFFFFF",
      marginTop: "65px",
      border: "2px solid rgba(231, 231, 231, 1)",
      borderRadius: "24px",
      paddingBottom: "0px !important",
      marginRight: "14px",
      marginBottom: "-47px",
      "@media (min-width:768px) and (max-width:1290px)": {
        marginLeft: "14px"
      },
      "@media (min-width:230px) and (max-width:932px)": {
        marginLeft: "14px"
      }
    },

    viewSRest: {
      flex: 1,
      flexGrow: 1,
      marginLeft: 0,
      padding: "24px",
      paddingBottom: "2px !important",
      marginBottom: "-2px",

      minHeight: "50px",
      [theme.breakpoints.down("sm")]: {
        paddingBottom: "1.8rem",
        paddingRight: "0.9rem",
        paddingLeft: "0.9rem",
        marginTop: "0.5rem"
      }
    },
    viewMore: {
      minHeight: "50px",
      backgroundColor: "#FFFFFF",
      marginTop: "65px",
      border: "2px solid rgba(231, 231, 231, 1)",
      borderRadius: "24px",
      paddingBottom: "0px !important",
      marginRight: "14px",
      marginBottom: "-47px",
      "@media (min-width:768px) and (max-width:1290px)": {
        marginLeft: "14px"
      },
      "@media (min-width:230px) and (max-width:932px)": {
        marginLeft: "14px"
      }
    },

    viewSMore: {
      flex: 1,
      flexGrow: 1,
      marginLeft: 0,
      padding: "24px",
      paddingBottom: "2px !important",
      marginBottom: "-37px",

      minHeight: "50px",
      [theme.breakpoints.down("sm")]: {
        paddingBottom: "1.8rem",
        paddingRight: "0.9rem",
        paddingLeft: "0.9rem",
        marginTop: "0.5rem"
      }
    },

    viewLast: {
      minHeight: "50px",
      backgroundColor: "#FFFFFF",
      marginTop: "65px",
      border: "2px solid rgba(231, 231, 231, 1)",
      borderRadius: "24px",
      paddingBottom: "2px !important",
      marginRight: "14px",
      marginBottom: "-47px",
      "@media (min-width:768px) and (max-width:1290px)": {
        marginLeft: "14px"
      },
      "@media (min-width:230px) and (max-width:932px)": {
        marginLeft: "14px"
      }
    },

    viewSLast: {
      flex: 1,
      flexGrow: 1,
      marginLeft: 0,
      padding: "24px",
      paddingBottom: "2px !important",
      marginBottom: "-25px",

      minHeight: "50px",
      [theme.breakpoints.down("sm")]: {
        paddingBottom: "1.8rem",
        paddingRight: "0.9rem",
        paddingLeft: "0.9rem",
        marginTop: "0.5rem"
      }
    },

    closeIconMob: {
      [theme.breakpoints.down(1350)]: {
        display: "block",
        position: "absolute",
        top: 4,
        right: "1rem",
        padding: "0.5rem",
        backgroundColor: "#fff",
        cursor: "pointer",
        zIndex: 100
      },
      [theme.breakpoints.up("md")]: {
        right: "0rem !important"
      },
      display: "none"
    }
  }),
  {
    name: "AppLayout"
  }
);

interface AppLayoutProps {
  featuresList?: string[];
  children: React.ReactNode;
  action?: string;
  data: any;
  loading: any;
  onClose?: () => void;
}

const AppLayout: React.FC<AppLayoutProps> = ({
  children,
  action,
  onClose,
  data,
  loading,
  featuresList
}) => {
  const classes = useStyles({});
  const { isDark, toggleTheme } = useTheme();
  const { logo } = useUrlContext();
  const { openNav, handleOpenNav } = useLocalState();
  const [isMenuSmall, setMenuSmall] = useLocalStorage("isMenuSmall", false);
  const [isDrawerOpened, setDrawerState] = React.useState(false);
  const [isMenuOpened, setMenuState] = React.useState(false);
  const [isClientsMenuOpened, setClientsMenuState] = React.useState(false);
  const [clientDetails, setClientDetails] = React.useState({
    clientId: [],
    clientNames: []
  });

  const [isSubmenuOpen, setIsSubmenuOpen] = React.useState(false);
  const appActionAnchor = React.useRef<HTMLDivElement>();
  const appHeaderAnchor = React.useRef<HTMLDivElement>();
  const anchor = React.useRef<HTMLDivElement>();
  const anchorEl = React.useRef<HTMLDivElement>();
  const { logout, user } = useUser();
  const navigate = useNavigator();
  const intl = useIntl();
  const [appState, dispatchAppState] = useAppState();
  const { location, history } = useRouter();
  const isHome = location.pathname === "/";
  const isDashboard = location.pathname === "/dash-board";
  const isStoreConfig =
    location.pathname === "/store-management/Store-Configuration";
  const isRest = [
    "/revenue/revenue-discount",
    "/revenue/revenue-leakage"
  ].includes(location.pathname);

  const isMore = [
    "/store-management/add-new-store",
    "/store-management/store-setup"
  ].includes(location.pathname);

  const isLast = ["/settings", "/drop", "/mobile-app-content"].includes(
    location.pathname
  );

  const qs = parseQs(location.search.substr(1));
  const params: HomeUrlDialogUrlQueryParams = qs;
  const [openModal, closeModal] = createDialogActionHandlers<
    HomeUrlDialog,
    HomeUrlDialogUrlQueryParams
  >(navigate, params => HomePageUrl("", params), params);
  const [isNavigatorVisible, setNavigatorVisibility] = React.useState(false);
  const [docked, setDocked] = React.useState(true);

  const menuStructure = createMenuStructure(intl);
  const configurationMenu = createConfigurationMenu(intl);
  const userPermissions = user?.userPermissions || [];
  // shopmeta for toggling navitem
  // const { data, loading } = useShopMeta({
  //   displayLoader: true
  // });
  const metaData: any = [];
  const finalMetaData: any = [];
  const metaDataId = "";
  if (finalMetaData?.length && getMetaDataValue(finalMetaData, "baseUrl")) {
    const result = parseJson(getMetaDataValue(finalMetaData, "baseUrl"));
    // localStorage.setItem("baseUrl", result);
    setLocalItem("baseUrl", result);
  }

  const logoMeta: string =
    metaData &&
    getMetaDataValue(metaData, "logo") &&
    parseJson(getMetaDataValue(metaData, "logo"));

  const LogoValue = logoMeta || DEFAULT_SHOP_LOGO;

  const finalMenuStructure = data?.menuV2?.items;

  // if (finalMetaData?.length && getMetaDataValue(finalMetaData, "hideNavItem")) {
  //   const result = getMetaDataValue(finalMetaData, "hideNavItem");
  //   finalMetaData = parseJson(result);

  //   finalMenuStructure = menuStructure.filter(
  //     item =>
  //       item.label === (finalMetaData?.hideHome ? "" : "Home") ||
  //       item.label ===
  //         (finalMetaData?.loyaltyDashboard ? "" : "Loyalty Dashboard") ||
  //       item.label === (finalMetaData?.hideContactUs ? "" : "Contact Us") ||
  //       item.label === (finalMetaData?.hideGuide ? "" : "Guide") ||
  //       item.label === (finalMetaData?.hideReviews ? "" : "Reviews") ||
  //       item.label === (finalMetaData?.hideForm ? "" : "Forms") ||
  //       item.label === (finalMetaData?.hideLink ? "" : "Link") ||
  //       item.label === (finalMetaData?.hideContent ? "" : "Content") ||
  //       item.label === (finalMetaData?.hideCatalog ? "" : "Catalog") ||
  //       item.label === (finalMetaData?.hideAnalytics ? "" : "Analytics") ||
  //       item.label === (finalMetaData?.hideOrders ? "" : "Orders") ||
  //       item.label === (finalMetaData?.hideB2B ? "" : "B2B") ||
  //       item.label === (finalMetaData?.hideCustomers ? "" : "Customers") ||
  //       item.label === (finalMetaData?.hideCampaign ? "" : "Campaign") ||
  //       item.label === (finalMetaData?.hideSegment ? "" : "Segment") ||
  //       item.label === (finalMetaData?.hideProgramFlow ? "" : "Program Flow") ||
  //       item.label === (finalMetaData?.hideDiscounts ? "" : "Discounts") ||
  //       item.label === (finalMetaData?.hideApps ? "" : "Apps") ||
  //       item.label ===
  //         (finalMetaData?.hideTranslations ? "" : "Translations") ||
  //       item.label === (finalMetaData?.hideExports ? "" : "Exports") ||
  //       item.label === (finalMetaData?.hideAdminLogs ? "" : "Admin Logs") ||
  //       item.label === (finalMetaData?.hideSettings ? "" : "Settings") ||
  //       item.label === (finalMetaData?.hideAnalytics ? "" : "Analytics (Beta)")
  //   );
  // } else {
  //   finalMenuStructure = menuStructure;
  // }

  // console.log("Final Menu Structure today 1",finalMenuStructure)

  // finalMenuStructure = finalMenuStructure?.filter(item => {
  //   console.log("Item today 2" , item)
  //   return featuresList?.includes(item?.featureLabel);
  // });

  // console.log("Final Menu Structure today 2",finalMenuStructure)
  // console.log("FeatureList today 2 and item",featuresList)

  // const isCustomerCare = JSON.parse(localStorage.getItem("isCustomerCare"));
  // if (
  //   isCustomerCare?.length > 0 &&
  //   isCustomerCare[0].name.toLowerCase() === "Customer Care".toLowerCase()
  // ) {
  //   finalMenuStructure = finalMenuStructure
  //     .filter(item => item.ariaLabel !== "content")
  //     .filter(item => item.ariaLabel !== "catalogue");
  // }

  const renderConfigure = configurationMenu.some(section =>
    section.menuItems.some(
      menuItem =>
        !!userPermissions.find(
          userPermission => userPermission.code === menuItem.permission
        )
    )
  );

  const [userOnboarded, setUserOnboarded] = React.useState({
    clientId: "",
    isFullyOnboarded: false
  });

  const handleLogout = () => {
    setMenuState(false);
    history.push("/");
    logout();
  };

  const handleViewerProfile = () => {
    setMenuState(false);
    navigate(staffMemberDetailsUrl(user.id));
  };

  const handleMenuItemClick = (url: string, event: React.MouseEvent<any>) => {
    event.stopPropagation();
    event.preventDefault();
    setDrawerState(false);
    navigate(url);
  };

  const handleIsMenuSmall = () => {
    setMenuSmall(!isMenuSmall);
  };

  const handleErrorBack = () => {
    navigate("/");
    dispatchAppState({
      payload: {
        error: null
      },
      type: "displayError"
    });
  };

  const apolloClient = useApolloClient();

  // useEffect(() => {
  //   const getClients = async () => {
  //     const slugResponse = await apolloClient.query<any, any>({
  //       query: clientsList,
  //       fetchPolicy: "no-cache",
  //       variables: {
  //         first: 100,
  //         userId: user?.id
  //       }
  //     });
  //     return slugResponse;
  //   };
  //   const getClientsData = async () => {
  //     if (user?.id) {
  //       const clientData = await getClients();
  //       // console.log("clientData", clientData?.data);

  //       const fullyOnBoardedArray = clientData?.data?.userClients?.edges?.map(
  //         item => ({
  //           clientId: item.node.clientId.id,
  //           isFullyOnboarded: item.node.clientId.fullyOnBoarded
  //         })
  //       );
  //       // console.log("fullyOnBoardedArray", fullyOnBoardedArray);

  //       const token = localStorage.getItem("auth");
  //       const CLIENT_ID = btoa(`Client:${parseJwt(token)?.client_id}`);
  //       // console.log("encodedCLientId", CLIENT_ID);

  //       const filteredOnboardedUser = fullyOnBoardedArray.find(
  //         item => item.clientId === CLIENT_ID
  //       );
  //       // console.log("filteredOnboardedUser", filteredOnboardedUser?.isFullyOnboarded);
  //       setUserOnboarded(filteredOnboardedUser);
  //       // Set the state with the extracted data
  //       // console.log("fullyONboarded", clientData?.data?.userClients?.edges);

  //       const clientIdArray =
  //         clientData.data.userClients?.edges?.map(
  //           edge => edge?.node?.clientId?.id
  //         ) || [];
  //       // console.log("clientIdArray", clientIdArray);

  //       const clientNamesArray =
  //         clientData.data.userClients?.edges?.map(
  //           edge => edge?.node?.clientId?.clientName
  //         ) || [];
  //       // console.log("clientNamesArray", clientNamesArray);
  //       localStorage.setItem(
  //         "client-fully-onboarded",
  //         userOnboarded?.isFullyOnboarded
  //       );
  //       setClientDetails({
  //         clientId: clientIdArray,
  //         clientNames: clientNamesArray
  //       });
  //     }
  //   };
  //   getClientsData();
  // }, [user?.id, userOnboarded?.isFullyOnboarded]);

  const notify = useNotifier();
  const token = localStorage.getItem("auth");
  const CLIENT_NAME = parseJwt(token)?.client_name;

  const handleSuccess = data => {
    const errors = data?.farzioneTokenCreate?.accountErrors;
    if (errors?.length === 0) {
      const token = data?.farzioneTokenCreate?.token;
      localStorage.setItem("auth", token.toString());
      window.location.reload();
      // notify({
      //   status: "success",
      //   text: intl.formatMessage({
      //     defaultMessage: "Client Changed"
      //   })
      // });
    } else {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: accountErrors[1].message,
          description: "Client Change failed",
          id: "Client_Change_failed"
        })
      });
    }
  };

  const [createToken, createTokenResult] = useRequestFarzioneTokenCreate({
    onCompleted: handleSuccess
  });

  const handleTokenCreate = async value => {
    const clientid = atob(value);
    const id = clientid.split(":");
    const result = await createToken({
      variables: {
        email: user.email,
        client: id[1]
      }
    });
    setClientsMenuState(false);
    return result.data?.farzioneTokenCreate?.token;
  };

  const [state, setState] = React.useState({
    left: false
  });

  const toggleDrawer = (open: boolean) => (
    event: React.KeyboardEvent | React.MouseEvent
  ) => {
    if (
      event &&
      event.type === "keydown" &&
      ((event as React.KeyboardEvent).key === "Tab" ||
        (event as React.KeyboardEvent).key === "Shift")
    ) {
      return;
    }

    setState({ left: open });
  };

  return (
    <>
      <Navigator
        visible={isNavigatorVisible}
        setVisibility={setNavigatorVisibility}
      />
      <AppHeaderContext.Provider value={appHeaderAnchor}>
        <AppActionContext.Provider
          value={{
            anchor: appActionAnchor,
            docked,
            setDocked
          }}
        >
          <div className={classes.root}>
            <div
              className={`${!openNav ? classes.sideBarHide : ""} ${
                classes.sideBar
              }`}
            >
              {/* <ResponsiveDrawer
                onClose={() => setDrawerState(false)}
                open={isDrawerOpened}
                small={!isMenuSmall}
              > */}
              <Box sx={{ position: "relative" }}>
                <div
                  className={classNames(
                    classes.logo,
                    // classes.imageContainer,
                    {
                      [classes.logoSmall]: isMenuSmall,
                      [classes.logoDark]: isDark
                    }
                  )}
                >
                  <a
                    href="/"
                    style={{
                      textDecoration: "none",
                      color: "inherit"
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        textAlign: "center"
                      }}
                    >
                      <SVG src={logoL} />
                      <Typography
                        style={{
                          marginTop: "50px",
                          marginRight: "5px",
                          fontSize: "8px",
                          lineHeight: "9.68px",
                          fontWeight: 700,
                          letterSpacing: "2px",
                          fontFamily: "Inter, Arial, sans-serif"
                        }}
                      >
                        LAUNDRY | DRY CLEAN
                      </Typography>
                    </div>
                  </a>
                  <div
                    onClick={() => {
                      handleOpenNav(false);
                    }}
                    className={classes.closeIconMob}
                  >
                    <XCircle size={40} weight="regular" />
                  </div>
                  {/* <SVG
                  src={isMenuSmall ? saleorDarkLogoSmall : saleorDarkLogo}
                /> */}
                  {/* {!loading ? (
                    <div className={classNames(classes.logoImageOverlay)}>
                      <IconButton
                        className={classes.svgBtn}
                        color="primary"
                        onClick={() => openModal("edit-logo")}
                        disabled={false}
                      >
                        <EditIcon />
                      </IconButton>
                    </div>
                  ) : (
                    <></>
                  )} */}
                </div>
                {/* <div
                    className={classNames(classes.isMenuSmall, {
                      [classes.isMenuSmallHide]: isMenuSmall,
                      [classes.isMenuSmallDark]: isDark
                    })}
                    onClick={handleIsMenuSmall}
                  >
                    <SVG src={menuArrowIcon} />
                </div> */}
                {loading ? (
                  <AppLayoutSkeleton />
                ) : (
                  <MenuList
                    className={isMenuSmall ? classes.menuSmall : classes.menu}
                    menuItems={finalMenuStructure}
                    isMenuSmall={!isMenuSmall}
                    location={location.pathname}
                    user={user}
                    renderConfigure={renderConfigure}
                    onMenuItemClick={handleMenuItemClick}
                    setSubmenuOpen={setIsSubmenuOpen}
                    hideNestedNavItem={finalMetaData}
                  />
                )}
              </Box>

              {/* </ResponsiveDrawer> */}
            </div>

            <div
              className={classNames(classes.content, {
                [classes.contentToggle]: isMenuSmall
              })}
            >
              <div className={classes.NavbarContainer}>
                <Divider />
                {/* <Container style={{backgroundColor:"white", width:"1440px"}}> */}
                <Navbar
                  clientDetails={clientDetails}
                  user={user}
                  handleLogout={handleLogout}
                  handleViewerProfile={handleViewerProfile}
                  handleTokenCreate={handleTokenCreate}
                />

                {/* </Container> */}
              </div>

              {appState.loading ? (
                <LinearProgress className={classes.appLoader} color="primary" />
              ) : (
                <div className={classes.appLoaderPlaceholder} />
              )}

              {/* <div
                className={classNames(classes.viewContainer, {
                  [classes.viewContainerHome]: isHome
                })}
              >
                <main
                  className={classNames(classes.view, {
                    [classes.viewHome]: isHome
                  })}
                >
                  {appState.error
                    ? appState.error === "unhandled" && (
                        <ErrorPage onBack={handleErrorBack} />
                      )
                    : children}
                </main>
              </div> */}

              <div
                className={classNames(classes.viewContainer, {
                  [classes.viewContainerHome]: isHome,
                  [classes.viewContainerDashboard]: isDashboard,
                  [classes.viewContainerStoreConfig]: isStoreConfig,
                  [classes.viewRest]: isRest,
                  [classes.viewMore]: isMore,
                  [classes.viewSLast]: isLast
                })}
              >
                <main
                  className={classNames(classes.view, {
                    [classes.viewHome]: isHome,
                    [classes.viewDashboard]: isDashboard,
                    [classes.viewStoreConfig]: isStoreConfig,
                    [classes.viewSRest]: isRest,
                    [classes.viewSMore]: isMore,
                    [classes.viewSLast]: isLast
                  })}
                >
                  {appState.error
                    ? appState.error === "unhandled" && (
                        <ErrorPage onBack={handleErrorBack} />
                      )
                    : children}
                </main>
              </div>

              <div
                className={classNames(classes.appAction, {
                  [classes.appActionDocked]: docked
                })}
                ref={appActionAnchor}
              />
            </div>
            <AppLayoutPopUpContainer
              data={metaData}
              onClose={closeModal}
              action={params.action}
              shopmetaID={metaDataId}
            />
          </div>
        </AppActionContext.Provider>
      </AppHeaderContext.Provider>
    </>
  );
};

export default AppLayout;
