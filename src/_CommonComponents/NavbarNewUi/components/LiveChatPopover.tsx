import * as React from "react";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Popover from "@mui/material/Popover";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { ChatText as ChatTextIcon } from "@phosphor-icons/react/dist/ssr/ChatText";
import { Divider } from "@mui/material";


export interface NotificationsPopoverProps {
  anchorEl: null | Element;
  onClose?: () => void;
  onMarkAllAsRead?: () => void;
  onRemoveOne?: (id: string) => void;
  open?: boolean;
}

export function LiveChatPopover({
  anchorEl,
  onClose,
  onMarkAllAsRead,
  onRemoveOne,
  open = false
}: NotificationsPopoverProps): React.JSX.Element {

  return (
    <Popover
      anchorEl={anchorEl}
      anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      onClose={onClose}
      open={open}
      slotProps={{ paper: { sx: { width: "380px" } } }}
      transformOrigin={{ horizontal: "right", vertical: "top" }}
    >
      <Stack
        direction="row"
        spacing={2}
        sx={{
          alignItems: "center",
          justifyContent: "space-between",
          px: 3,
          pt: 2,
          borderRadius:"20px"
        }}
      >
        <Typography variant="h6">Live Chat</Typography>
        <Tooltip title="Mark all as read">
          <IconButton edge="end">
            <ChatTextIcon />
          </IconButton>
        </Tooltip>
      </Stack>
      <Divider/>
      <Box sx={{ p: 3 }}>
      <Typography variant="h6">Coming Soon...</Typography>
          <Typography variant="subtitle2">We are working hard to bring you something amazing!</Typography>

      </Box>
    </Popover>
  );
}



