import * as React from "react";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Popover from "@mui/material/Popover";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { ChatText as ChatTextIcon } from "@phosphor-icons/react/dist/ssr/ChatText";
import { EnvelopeSimple as EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/ssr/EnvelopeSimple";
import { User as UserIcon } from "@phosphor-icons/react/dist/ssr/User";
import { X as XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { Divider } from "@mui/material";

// import { dayjs } from '@/lib/dayjs';

export type Notification = { id: string; createdAt: string; read: boolean } & (
  | { type: "new_feature"; description: string }
  | {
      type: "new_company";
      author: { name: string; avatar?: string };
      company: { name: string };
    }
  | {
      type: "new_job";
      author: { name: string; avatar?: string };
      job: { title: string };
    }
);

export interface NotificationsPopoverProps {
  anchorEl: null | Element;
  onClose?: () => void;
  onMarkAllAsRead?: () => void;
  onRemoveOne?: (id: string) => void;
  open?: boolean;
}

export function NotificationsPopover({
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
        <Typography variant="h5">Notifications</Typography>
        <Tooltip title="Mark all as read">
          <IconButton edge="end" onClick={onMarkAllAsRead}>
            <EnvelopeSimpleIcon />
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

interface NotificationItemProps {
  divider?: boolean;
  notification: Notification;
  onRemove?: () => void;
}

function NotificationItem({
  divider,
  notification,
  onRemove
}: NotificationItemProps): React.JSX.Element {
  return (
    <ListItem
      divider={divider}
      sx={{ alignItems: "flex-start", justifyContent: "space-between" }}
    >
      <NotificationContent notification={notification} />
      <Tooltip title="Remove">
        <IconButton edge="end" onClick={onRemove} size="small">
          <XIcon />
        </IconButton>
      </Tooltip>
    </ListItem>
  );
}

interface NotificationContentProps {
  notification: Notification;
}

function NotificationContent({
  notification
}: NotificationContentProps): React.JSX.Element {

  if (notification.type === "new_feature") {
    return (
      <Stack direction="row" spacing={2} sx={{ alignItems: "flex-start" }}>
        <Avatar>
          <ChatTextIcon fontSize="var(--Icon-fontSize)" />
        </Avatar>
        <div>
          <Typography variant="subtitle2">New feature!</Typography>
          <Typography variant="body2">{notification.description}</Typography>
          <Typography color="text.secondary" variant="caption">
            {notification.createdAt}
          </Typography>
        </div>
      </Stack>
    );
  }

  if (notification.type === "new_company") {
    return (
      <Stack direction="row" spacing={2} sx={{ alignItems: "flex-start" }}>
        <Avatar src={notification?.author?.avatar}>
          <UserIcon />
        </Avatar>
        <div>
          <Typography variant="body2">
            <Typography component="span" variant="subtitle2">
              {notification?.author?.name}
            </Typography>{" "}
            created{" "}
            <Link
              underline="always"
              variant="body2"
            >
              {notification?.company?.name}
            </Link>{" "}
            company
          </Typography>
          <Typography color="text.secondary" variant="caption">
            {notification?.createdAt}
          </Typography>
        </div>
      </Stack>
    );
  }

  if (notification?.type === "new_job") {
    return (
      <Stack direction="row" spacing={2} sx={{ alignItems: "flex-start" }}>
        <Avatar src={notification?.author?.avatar}>
          <UserIcon />
        </Avatar>
        <div>
          <Typography variant="body2">
            <Typography component="span" variant="subtitle2">
              {notification?.author?.name}
            </Typography>{" "}
            added a new job{" "}
            <Link
              underline="always"
              variant="body2"
            >
              {notification?.job?.title}
            </Link>
          </Typography>
          <Typography color="text.secondary" variant="caption">
            {notification?.createdAt}
          </Typography>
        </div>
      </Stack>
    );
  }

  return <div />;
}
