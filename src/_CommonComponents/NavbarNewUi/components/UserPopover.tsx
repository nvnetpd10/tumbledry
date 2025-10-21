import * as React from "react";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import ListItemIcon from "@mui/material/ListItemIcon";
import MenuItem from "@mui/material/MenuItem";
import Popover from "@mui/material/Popover";
import Typography from "@mui/material/Typography";
import { CreditCard as CreditCardIcon } from "@phosphor-icons/react/dist/ssr/CreditCard";
import { LockKey as LockKeyIcon } from "@phosphor-icons/react/dist/ssr/LockKey";
import { User as UserIcon } from "@phosphor-icons/react/dist/ssr/User";
import Avatar from "@mui/material/Avatar";
import Badge from "@mui/material/Badge";
import { BsChevronUp } from "react-icons/bs";
import SignOut from "@assets/images/signOut.svg";
import { SlLogin } from "react-icons/sl";
import { IoIosHelpCircleOutline } from "react-icons/io";
import IconButton from "@mui/material/IconButton";
import userIcon from "@assets/images/userIcon.svg";
export interface UserPopoverProps {
  anchorEl?: null | Element;
  onClose?: () => void;
  open?: boolean;
  user?: any;
  handleLogout?: () => void;
  handleViewerProfile?: () => void;
  isAdmin?: boolean;
}

export function UserPopover({
  anchorEl,
  onClose,
  open,
  user,
  handleLogout,
  handleViewerProfile,
  isAdmin
}: UserPopoverProps): React.JSX.Element {
  // {console.log({user:user})}

  const [navSuccess, setNavSuccess] = React.useState(false);

  const handleCloseAfterNavigate = () => {
    handleViewerProfile && handleViewerProfile();
    setNavSuccess(true);
  };

  React.useEffect(() => {
    if (navSuccess) {
      onClose && onClose();
      setNavSuccess(false);
    }
  }, [navSuccess, onClose]);
  const profilePicture = user?.avatar?.url || "";
  const storeCode = user?.client?.clientCode || "";
  const storeName = user?.client?.clientName || "";
  return (
    <Popover
      anchorEl={anchorEl}
      anchorOrigin={{ horizontal: "right", vertical: "top" }}
      transformOrigin={{ horizontal: "right", vertical: "top" }}
      onClose={onClose}
      open={Boolean(open)}
      slotProps={{
        paper: {
          sx: {
            width: 300,
            borderRadius: "16px",
            overflow: "hidden",
            mt: "-8px",
            ml: { xs: 0, sm: 0, md: "20px", lg: "60px" },
            position: "absolute",
            top: "15px !important"
          }
        }
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          p: 2,
          paddingTop: 1
        }}
      >
        {/* Left: Avatar */}
        <Badge>
          <Avatar
            sx={{
              backgroundColor: "#DCDFE4",
              width: "44.44px",
              height: "44.44px",
              borderRadius: "50%"
            }}
            src={profilePicture}
          />
        </Badge>
        {/* Center: Texts */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            flex: 1, // take up available space
            ml: "10px", // gap between avatar and texts
            mt: "10px"
          }}
        >
          <Typography
            sx={{
              color: "#000000",
              fontFamily: "Poppins",
              fontWeight: 500,
              fontStyle: "Medium",
              fontSize: "16px",
              lineHeight: "150%",
              letterSpacing: "0%",
              mt: "2px"
            }}
          >
            {user.firstName}&nbsp;{user.lastName}
          </Typography>
          <Typography
            color="text.secondary"
            variant="body2"
            sx={{
              color: "#000000",
              fontFamily: "Poppins",
              fontWeight: 400,
              fontStyle: "Regular",
              fontSize: "12px",
              lineHeight: "130%",
              letterSpacing: "0%",
              mt: "2px"
            }}
          >
            {user.email}
          </Typography>
          {isAdmin ? (
            <Typography
              sx={{
                fontFamily: "Poppins",
                fontSize: "12px",
                fontWeight: 500,
                letterSpacing: "0",
                lineHeight: "130%",
                color: "#212636",
                mt: "5px"
              }}
            >
              Super Admin
            </Typography>
          ) : (
            <Typography
              sx={{
                fontFamily: "Poppins",
                fontSize: "12px",
                fontWeight: 500,
                letterSpacing: "0",
                lineHeight: "130%",
                color: "#212636",
                mt: "5px"
              }}
            >
              {storeCode} <Box component="span">-</Box> {storeName}
            </Typography>
          )}
        </Box>
        {/* Right: Chevron */}
        <IconButton size="small" onClick={onClose} sx={{ marginTop: "-20px" }}>
          <BsChevronUp size={20} />
        </IconButton>{" "}
      </Box>

      <Divider />
      <List
        sx={{
          "& .MuiMenuItem-root": {
            paddingTop: "15px",
            paddingBottom: "15px"
          }
        }}
      >
        {" "}
        <MenuItem
          onClick={handleCloseAfterNavigate}
          sx={{
            "&:hover": {
              backgroundColor: "#FDF2ED",
              "& .MuiListItemIcon-root svg, & .MuiTypography-root": {
                fill: "#E77A50",
                color: "#E77A50"
              }
            }
          }}
        >
          <ListItemIcon
            sx={{
              "& img": {
                transition: "filter 0.2s"
              },
              ".MuiMenuItem-root:hover & img": {
                filter:
                  "invert(54%) sepia(74%) saturate(749%) hue-rotate(338deg) brightness(97%) contrast(92%)"
              }
            }}
          >
            <img
              src={userIcon}
              alt="User Icon"
              style={{ width: 22, height: 22 }}
            />
          </ListItemIcon>
          <Typography
            sx={{
              color: "#000000",
              fontFamily: "Poppins",
              fontWeight: 400,
              fontStyle: "Regular",
              fontSize: "14px",
              lineHeight: "24px",
              letterSpacing: "0%"
            }}
          >
            Change Password
          </Typography>
        </MenuItem>
        {/* <MenuItem component={RouterLink} href={paths.dashboard.settings.security} onClick={onClose}>
    <ListItemIcon>
      <LockKeyIcon />
    </ListItemIcon>
    Security
  </MenuItem> */}
        {/* <MenuItem component={RouterLink} href={paths.dashboard.settings.billing} onClick={onClose}>
    <ListItemIcon>
      <CreditCardIcon />
    </ListItemIcon>
    Billing
  </MenuItem> */}{" "}
        <MenuItem
          // onClick={console.log("clicked")}
          sx={{
            "&:hover": {
              backgroundColor: "#FDF2ED",
              "& .MuiListItemIcon-root svg, & .MuiTypography-root": {
                fill: "#E77A50",
                color: "#E77A50"
              }
            }
          }}
        >
          <ListItemIcon>
            <IoIosHelpCircleOutline size={22} color="black" />{" "}
            {/* removed color="black" */}
          </ListItemIcon>
          <Typography
            sx={{
              color: "#000000",
              fontFamily: "Poppins",
              fontWeight: 400,
              fontStyle: "Regular",
              fontSize: "14px",
              lineHeight: "24px",
              letterSpacing: "0%"
            }}
          >
            Help
          </Typography>
        </MenuItem>
        <MenuItem
          onClick={handleLogout}
          sx={{
            "&:hover": {
              backgroundColor: "#FDF2ED",
              "& .MuiListItemIcon-root svg, & .MuiTypography-root": {
                fill: "#E77A50",
                color: "#E77A50"
              }
            }
          }}
        >
          <ListItemIcon
            sx={{
              "& img": {
                filter:
                  "brightness(0) saturate(100%) invert(0%) sepia(0%) saturate(0%) hue-rotate(0deg)" // makes it black
              },
              ".MuiMenuItem-root:hover & img": {
                filter:
                  "invert(54%) sepia(74%) saturate(749%) hue-rotate(338deg) brightness(97%) contrast(92%)"
              }
            }}
          >
            <img
              src={SignOut}
              alt="Sign Out"
              style={{ width: 22, height: 22 }}
            />
          </ListItemIcon>
          <Typography
            sx={{
              color: "#000000",
              fontFamily: "Poppins",
              fontWeight: 400,
              fontStyle: "Regular",
              fontSize: "14px",
              lineHeight: "24px",
              letterSpacing: "0%"
            }}
          >
            Log Out
          </Typography>
        </MenuItem>
      </List>

      {/* <Box sx={{ p: 1 }}>
        {config.auth.strategy === AuthStrategy.CUSTOM ? <CustomSignOut /> : null}
        {config.auth.strategy === AuthStrategy.AUTH0 ? <Auth0SignOut /> : null}
        {config.auth.strategy === AuthStrategy.COGNITO ? <CognitoSignOut /> : null}
        {config.auth.strategy === AuthStrategy.FIREBASE ? <FirebaseSignOut /> : null}
        {config.auth.strategy === AuthStrategy.SUPABASE ? <SupabaseSignOut /> : null}
        <MenuItem
          component="div"
          sx={{ justifyContent: "start" }}
          onClick={handleLogout}
        >
          <ListItemIcon>
            <SlLogin color="black" size={20} />
          </ListItemIcon>
          Sign out
        </MenuItem>
      </Box> */}
    </Popover>
  );
}
