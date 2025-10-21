import Drawer from "@material-ui/core/Drawer";
import Hidden from "@material-ui/core/Hidden";
import { makeStyles } from "@material-ui/core/styles";
import React from "react";

import {
  drawerWidth,
  drawerWidthExpanded,
  drawerWidthExpandedMobile
} from "./consts";

const useStyles = makeStyles(
  theme => ({
    drawerDesktop: {
      // background:"#F9FAFB",
      border: "none",
      height: "100%",
      overflowX: "hidden",
      overflowY: "auto",
      padding: 0,
      position: "fixed" as "fixed",
      transition: "width 0.3s ease",
      width: "262px",
      borderRight: "2px solid #EAEAEA "
    },
    drawerDesktopSmall: {
      overflow: "hidden",
      overflowY: "hidden",
      transition: "width 0.2s ease",
      width: drawerWidth
    },
    drawerMobile: {
      width: drawerWidthExpandedMobile
    }
  }),
  { name: "ResponsiveDrawer" }
);

interface ResponsiveDrawerProps {
  children?: React.ReactNode;
  open: boolean;
  small: boolean;
  onClose?();
}

const ResponsiveDrawer: React.FC<ResponsiveDrawerProps> = props => {
  const { children, onClose, open, small } = props;

  const classes = useStyles(props);

  return (
    <>
      <Hidden smDown>
        <Drawer
          variant="persistent"
          open
          classes={{
            paper: small ? classes.drawerDesktop : classes.drawerDesktopSmall
          }}
        >
          {children}
        </Drawer>
      </Hidden>
      <Hidden mdUp>
        <Drawer
          variant="temporary"
          onClose={onClose}
          open={open}
          classes={{ paper: classes.drawerMobile }}
        >
          {children}
        </Drawer>
      </Hidden>
    </>
  );
};
export default ResponsiveDrawer;
