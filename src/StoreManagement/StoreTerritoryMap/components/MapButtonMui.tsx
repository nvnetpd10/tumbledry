import { useTheme } from "@material-ui/core";
import { Button, ButtonProps, styled } from "@mui/material";
import React, { ReactNode } from "react";

// Define iconProps type
interface IconProps {
  icon?: ReactNode;
  position?: "start" | "end";
}

// Define component props
interface MapButtonMuiProps extends ButtonProps {
  buttonType: "primary" | "secondary" | "tertiary";
  iconProps?: IconProps;
  children: ReactNode;
}

// Primary Button
const BootstrapButtonFilled = styled(Button)(() => {
  const theme = useTheme();
  return {
    boxShadow: "none",
    textTransform: "none",
    fontSize: 14,
    height: "2rem",
    border: `1px solid ${theme.palette.primary.main}`,
    fontWeight: 500,
    borderColor: theme.palette.primary.main,
    backgroundColor: theme.palette.primary.main,
    borderRadius: "10px",
    color: "white !important",
    "&:hover": {
      borderColor: theme.palette.primary.main,
      backgroundColor: theme.palette.primary.main,
      boxShadow: "none"
    },
    "&:active": {
      boxShadow: "none",
      borderColor: theme.palette.primary.main
    },
    "&:focus": {
      boxShadow: "unset"
    }
  };
});

// Secondary Button
const BootstrapButton = styled(Button)({
  boxShadow: "none",
  textTransform: "none",
  fontSize: 14,
  height: "2rem",
  border: "1px solid black",
  fontWeight: 500,
  borderRadius: "10px",
  backgroundColor: "white",
  color: "black !important",
  "&:hover": {
    borderColor: "#000",
    backgroundColor: "rgba(220, 223, 228, 1)",
    boxShadow: "none"
  },
  "&:active": {
    boxShadow: "none",
    borderColor: "#000"
  },
  "&:focus": {
    boxShadow: "unset"
  }
});

// Tertiary Button (Orange Border + Text, White BG)
const BootstrapButtonTertiary = styled(Button)(() => {
  const theme = useTheme();
  return {
    boxShadow: "none",
    textTransform: "none",
    fontSize: 14,
    height: "2rem",
    border: `1px solid ${theme.palette.primary.main}`,
    fontWeight: 500,
    borderRadius: "10px",
    backgroundColor: "white",
    color: `${theme.palette.primary.main} !important`,
    "&:hover": {
      backgroundColor: "rgba(255, 165, 0, 0.1)",
      boxShadow: "none"
    },
    "&:active": {
      boxShadow: "none",
      borderColor: theme.palette.primary.main
    },
    "&:focus": {
      boxShadow: "unset"
    }
  };
});

// Main Component
const MapButtonMui: React.FC<MapButtonMuiProps> = ({
  buttonType,
  children,
  iconProps,
  ...props
}) => {
  const { icon, position = "start" } = iconProps || {};

  const content = (
    <>
      {icon && position === "start" && (
        <span style={{ marginRight: 2 }}>{icon}</span>
      )}
      {children}
      {icon && position === "end" && (
        <span style={{ marginLeft: 2 }}>{icon}</span>
      )}
    </>
  );

  if (buttonType === "primary") {
    return <BootstrapButtonFilled {...props}>{content}</BootstrapButtonFilled>;
  } else if (buttonType === "secondary") {
    return <BootstrapButton {...props}>{content}</BootstrapButton>;
  } else if (buttonType === "tertiary") {
    return (
      <BootstrapButtonTertiary {...props}>{content}</BootstrapButtonTertiary>
    );
  }

  return null;
};

export default MapButtonMui;
