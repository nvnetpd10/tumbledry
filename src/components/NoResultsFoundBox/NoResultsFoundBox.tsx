import { Box, Typography, useTheme } from "@mui/material";
import { MagnifyingGlass } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui";
import React from "react";
interface NoResultsFoundBoxProps {
  onRetry?: () => void;
  icon?: React.ReactNode;
  message?: string;
  subtitle?: string;
  noIcon?: boolean;
  noMessage?: boolean;
  noSubtitle?: boolean;
  sx?: object;
}
const NoResultsFoundBox: React.FC<NoResultsFoundBoxProps> = ({
  onRetry,
  icon,
  message = "No results found",
  subtitle = "Try adjusting your search or filter criteria.",
  noIcon = false,
  noMessage = false,
  noSubtitle = false,
  sx = {}
}) => {
  const theme = useTheme();
  const handleRetry = React.useCallback(() => {
    if (typeof onRetry === "function") {
      onRetry();
    }
  }, [onRetry]);
  return (
    <Box
      sx={{
        border: "1.11px solid rgba(220, 223, 228, 1)",
        borderRadius: "22px",
        backgroundColor: theme.palette.common.white,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: 250,
        color: theme.palette.text.secondary,
        textAlign: "center",
        px: 2,
        ...sx
      }}
      aria-label="No results container"
    >
      {!noIcon &&
        (icon || (
          <MagnifyingGlass size={60} weight="duotone" color="#A0AEC0" />
        ))}
      {!noMessage && (
        <Typography
          variant="h6"
          mt={2}
          fontWeight="bold"
          aria-label="No results message"
        >
          {message}
        </Typography>
      )}
      {!noSubtitle && (
        <Typography
          variant="body2"
          mt={1}
          color="text.secondary"
          aria-label="No results subtitle"
        >
          {subtitle}
        </Typography>
      )}
      {onRetry && (
        <ButtonMui
          buttonType="primary"
          sx={{ mt: 2 }}
          onClick={handleRetry}
          aria-label="Retry search"
        >
          Retry
        </ButtonMui>
      )}
    </Box>
  );
};
export default NoResultsFoundBox;
