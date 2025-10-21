import { useTheme } from "@material-ui/core";
import { Button, ButtonProps, styled } from "@mui/material";
import React, { ReactNode } from "react";

// Define iconProps type
interface IconProps {
  icon?: ReactNode;
  position?: "start" | "end";
}

// Define component props
interface ButtonMuiProps extends ButtonProps {
  buttonType: "primary" | "secondary" | "tertiary";
  iconProps?: IconProps;
  children: ReactNode;
}

// Tertiary Button (Orange Border + Text, White BG)
const BootstrapButtonTertiary = styled(Button)(() => {
  return {
    boxShadow: "none",
    textTransform: "none",
    fontSize: "14px",
    padding: "8px 14px",
    border: `1px solid black`,
    lineHeight: 1.5,
    fontWeight: "700 !important",
    borderRadius: "12px",
    backgroundColor: "white",
    color: `black !important`,
    fontFamily: "Poppins",
    "&:hover": {
      // backgroundColor: "rgba(255, 165, 0, 0.1)",
      boxShadow: "none"
    },
    "&:active": {
      boxShadow: "none",
      padding: "8px 14px",
      borderColor: "black"
    },
    "&:focus": {
      boxShadow: "unset"
    }
  };
});

// Main Component

const BootstrapButtonFilled = styled(Button)(() => {
  const theme = useTheme();
  return {
    boxShadow: "none",
    textTransform: "none",
    fontSize: "14px",
    padding: "8px 14px",
    border: "1px solid",
    lineHeight: 1.5,
    fontWeight: 700,
    borderColor: theme.palette.primary.main,
    fontFamily: "Poppins",
    backgroundColor: theme.palette.primary.main,
    borderRadius: "12px",
    color: "white",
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

const BootstrapButton = styled(Button)({
  boxShadow: "none",
  textTransform: "none",
  fontSize: "14px",
  padding: "8px 14px",
  fontFamily: "Poppins",
  lineHeight: 1.5,
  borderColor: "#000",
  fontWeight: 700,
  borderRadius: "12px",
  backgroundColor: "rgba(220, 223, 228, 1)",
  color: "#000",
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
const ButtonMui: React.FC<ButtonMuiProps> = ({
  buttonType = "primary",
  children,
  ...props
}) => {
  if (buttonType === "primary") {
    return <BootstrapButtonFilled {...props}>{children}</BootstrapButtonFilled>;
  } else if (buttonType === "secondary") {
    return <BootstrapButton {...props}>{children}</BootstrapButton>;
  } else if (buttonType === "tertiary") {
    return (
      <BootstrapButtonTertiary {...props}>{children}</BootstrapButtonTertiary>
    );
  }

  return null;
};

export default ButtonMui;
