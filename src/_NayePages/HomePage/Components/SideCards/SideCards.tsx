import * as React from "react";
import Box from "@mui/material/Box";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import Button from "@mui/material/Button";
import ActionableInfo from "./ActionableInfo";
import StoreRating from "./ReviewsCard";
import ProfileCard from "./ProfileCard";
import { Avatar, Badge, Typography } from "@mui/material";
import { UserPopover } from "@saleor/_CommonComponents/NavbarNewUi/components/UserPopover";
import { usePopover } from "@saleor/_CommonComponents/NavbarNewUi/hooks/usePopover";
import { isUserAdmin } from "@saleor/misc";
import useNavigator from "@saleor/hooks/useNavigator";
import { staffMemberDetailsUrl } from "@saleor/staff/urls";
import useUser from "@saleor/hooks/useUser";



export interface User {
  id: string;
  name?: string;
  avatar?: string;
  email?: string;

  [key: string]: unknown;
}

function UserButton({ clientDetails, handleLogout }): React.JSX.Element {
  const popover = usePopover<HTMLButtonElement>();
  const getInitials = (firstName: string, lastName: string) => {
    const firstInitial = firstName.charAt(0).toUpperCase();
    const lastInitial = lastName.charAt(0).toUpperCase();
    return `${firstInitial}${lastInitial}`;
  };
  const{ user } = useUser();
  const navigate = useNavigator();
  const handleViewerProfile = () => {
    navigate(staffMemberDetailsUrl(user.id));
  };

  const isAdmin = isUserAdmin(user) || false;
  
  const address = `${user.client?.storeAddress?.city ?? ""}, ${user.client
    ?.storeAddress?.countryArea ?? ""}`;
  const pinCode = user.client?.storeAddress?.postalCode || "";
  const gst = user.client?.GSTNumber || "NA";
  const profilePicture = user.avatar?.url || "";

  return (
    <>
      <Box
        component="button"
        onClick={popover.handleOpen}
        ref={popover.anchorRef}
        sx={{
          border: "none",
          background: "transparent",
          cursor: "pointer",
          p: 0
        }}
      >
        <Badge
          color="success"
          overlap="circular"
          badgeContent=" "
          variant="dot"
        >
          <Avatar
            sx={{
              backgroundColor: "#DCDFE4",
              width: "44.44px",
              height: "44.44px",
              gap: "0px",
              borderRadius: "111.11px "
            }}
            src={profilePicture}
          >
           
          </Avatar>
        </Badge>
      </Box>
      <Typography
        variant="body1"
        sx={{
          display: { xs: "none", sm: "block" },
          fontFamily: "Inter",
          fontSize: "10px",
          fontWeight: 600,
          lineHeight: "14px",
          width: "150px",
          whiteSpace: "pre-line"
        }}
      >
        {isAdmin ? `` : `${address}\n${pinCode}\nGST: ${gst}`}
      </Typography>

      {/* <UserPopover
        anchorEl={popover.anchorRef.current}
        onClose={popover.handleClose}
        open={popover.open}
        user={user}
        handleLogout={handleLogout}
        handleViewerProfile={handleViewerProfile}
      /> */}
    </>
  );
}

export default function SwipeableTemporaryDrawer() {
  const [state, setState] = React.useState({
    right: false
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

    setState({ right: open });
  };

  

  return (
    <div>
      <React.Fragment>
        <div onClick={toggleDrawer(true)} style={{ cursor: "pointer" }}>
          <UserButton 
            clientDetails={{}} 
            handleLogout={{}} 
          />
        </div>
        <SwipeableDrawer
          anchor="right"
          open={state.right}
          onClose={toggleDrawer(false)}
          onOpen={toggleDrawer(true)}
          PaperProps={{
            sx: {
              width: 300
            }
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              padding: "1rem",
              gap: "1rem"
            }}
          >
            <ActionableInfo  isDrawerOpen={true}/>
            <StoreRating />
            <ProfileCard />
          </Box>
        </SwipeableDrawer>
      </React.Fragment>
    </div>
  );
}
