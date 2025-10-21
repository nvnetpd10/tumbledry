import { useTheme } from "@material-ui/core";
import { Box, Stack, Typography } from "@mui/material";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import {
  CalendarDot,
  CheckSquare,
  Notebook,
  Truck,
  XCircle
} from "@phosphor-icons/react";
import DataTable from "@saleor/components/DataTable";
import DialogMui from "@saleor/components/DialogMui/DialogMui";
import React from "react";

import { dropOffHistory } from "../pickupNDropoffJson";
import {
  CancelPickup,
  PickupCompleted,
  RescheduledPickup,
  RunnerList
} from "./PickupActionModal";
export interface dropoffHistoryType {
  eventDate: string;
  eventTime: string;
  message: {
    dropOffDate: string;
    dropOffTime: string;
  };
}

export const DropOffHistory = ({ handleClose }) => {
  const theme = useTheme();
  const dropoffHistoryColumn = [
    {
      formatter: (row: dropoffHistoryType): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "0.688rem", fontWeight: "600" }}
            marginLeft="5px"
          >
            {row?.eventDate}
          </Typography>
        </Stack>
      ),
      name: "Event Date",
      width: "150px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        color: "#000 !important",
        fontSize: "0.8rem !important",
        fontWeight: "700 !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: dropoffHistoryType): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "0.688rem", fontWeight: "600" }}
            marginLeft="5px"
          >
            {row?.eventTime}
          </Typography>
        </Stack>
      ),
      name: "Event Time",
      width: "150px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        color: "#000 !important",
        fontSize: "0.8rem !important",
        fontWeight: "700 !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: dropoffHistoryType): React.ReactNode => (
        <Stack
          direction="column"
          spacing={2}
          sx={{
            alignItems: "start",
            justifyContent: "center",
            padding: "0.5rem 1rem 0.5rem 0.5rem"
          }}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "0.688rem", fontWeight: "600" }}
            marginLeft="5px"
          >
            Drop off date: <span>{row?.message?.dropOffDate}</span>
          </Typography>
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              marginTop: "0 !important"
            }}
            marginLeft="5px"
          >
            Drop off time: <span>{row?.message?.dropOffTime}</span>
          </Typography>
        </Stack>
      ),
      name: "Message",
      width: "350px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        background: "rgba(249, 250, 251, 1)",
        color: "#000 !important",
        fontSize: "0.8rem !important",
        fontWeight: "700 !important"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    }
  ];
  return (
    <Box>
      <Typography
        variant="h2"
        sx={{
          color: theme.palette.secondary.light,
          fontSize: "1.5rem",
          fontWeight: 700,
          width: "fit-content",
          textAlign: "center",
          marginBottom: "0.5rem"
        }}
      >
        History Details of Drop off Number : TSO-2924
      </Typography>
      <DataTable rows={dropOffHistory} columns={dropoffHistoryColumn} />
    </Box>
  );
};

export const AllPickupDropOffActions = ({ row }) => {
  const theme = useTheme();
  const [openDialog, setOpenDialog] = React.useState({
    enable: false,
    dialog: ""
  });

  const handleClose = () => {
    setOpenDialog({
      enable: false,
      dialog: ""
    });
  };

  function DialogBox(openDialog, handleClose) {
    switch (openDialog?.dialog) {
      case "cancel":
        return <CancelPickup handleClose={handleClose} />;
      case "delivered":
        return <RunnerList handleClose={handleClose} />;
      case "rescheduled":
        return <RescheduledPickup handleClose={handleClose} />;
      case "payment":
        return <PickupCompleted handleClose={handleClose} />;
      case "history":
        return <DropOffHistory handleClose={handleClose} />;
      default:
        return <></>;
    }
  }

  return (
    <Stack
      direction="row"
      spacing={0.5}
      sx={{
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer"
      }}
    >
      <DialogMui
        openDialog={openDialog?.enable}
        sx={{
          "& .MuiDialogContent-root ": {
            padding:
              openDialog?.dialog === "history"
                ? "0.5rem 2.5rem 2rem !important"
                : "",
            [theme.breakpoints.down("sm")]: {
              padding:
                openDialog?.dialog === "history"
                  ? "0.5rem 0.5rem 2rem !important"
                  : ""
            }
          },
          "& .MuiDialog-paper": {
            [theme.breakpoints.down("sm")]: {
              minWidth:
                openDialog?.dialog === "history"
                  ? "20rem !important"
                  : "fit-content"
            }
          }
        }}
        onClose={handleClose}
      >
        {DialogBox(openDialog, handleClose)}
      </DialogMui>
      <Tooltip title="Assign Runner">
        <IconButton
          onClick={() => {
            setOpenDialog({
              enable: true,
              dialog: "delivered"
            });
          }}
        >
          <Truck size={16} color="#6D6D6D" weight="fill" />{" "}
        </IconButton>
      </Tooltip>
      <Tooltip title="Complete Pickup">
        <IconButton
          onClick={() => {
            setOpenDialog({
              enable: true,
              dialog: "payment"
            });
          }}
        >
          <CheckSquare size={16} color="#6D6D6D" weight="bold" />
        </IconButton>
      </Tooltip>
      <Tooltip title="Reschedule Pickup">
        <IconButton
          onClick={() => {
            setOpenDialog({
              enable: true,
              dialog: "rescheduled"
            });
          }}
        >
          <CalendarDot size={16} color="#6D6D6D" weight="bold" />
        </IconButton>
      </Tooltip>
      <Tooltip title="Drop Off History">
        <IconButton
          onClick={() => {
            setOpenDialog({
              enable: true,
              dialog: "history"
            });
          }}
        >
          <Notebook size={16} color="#6D6D6D" weight="fill" />
        </IconButton>
      </Tooltip>
      <Tooltip title="Cancel Pickup">
        <IconButton
          onClick={() => {
            setOpenDialog({
              enable: true,
              dialog: "cancel"
            });
          }}
        >
          <XCircle size={16} color="#6D6D6D" weight="fill" />
        </IconButton>
      </Tooltip>
    </Stack>
  );
};
