import React from "react";
import {
  Truck,
  CurrencyInr,
  CheckFat,
  ArrowCounterClockwise,
  QrCode,
  Pencil,
  XCircle
} from "@phosphor-icons/react";
import {
  Box,
  Stack,
  Tooltip,
  IconButton
} from "@mui/material";

const CustomerBillingHistoryActions = ({ row }) => {
  return (
    <Box>
      <Stack direction={"row"} justifyContent={"flext-start"} spacing={0.2}>
        <Tooltip title="Mark Deliver">
          <IconButton>
            <Truck size={22} color="#000000" style={{ cursor: "pointer" }} />
          </IconButton>
        </Tooltip>
        <Tooltip title="Accept Payment">
          <IconButton>
            <CurrencyInr
              size={22}
              color="#000000"
              style={{ cursor: "pointer" }}
            />
          </IconButton>
        </Tooltip>
        <Tooltip title="Mark Ready">
          <IconButton>
            <CheckFat
              size={22}
              color="#000000"
              style={{ cursor: "pointer" }}
            />
          </IconButton>
        </Tooltip>
        <Tooltip title="Return">
          <IconButton>
            <ArrowCounterClockwise
              size={22}
              color="#000000"
              style={{ cursor: "pointer" }}
            />
          </IconButton>
        </Tooltip>
      </Stack>
      <Stack direction={"row"} justifyContent={"flext-start"} spacing={1}>
        <Tooltip title="Print QR">
          <IconButton>
            <QrCode
              size={22}
              color="#000000"
              style={{ cursor: "pointer" }}
            />
          </IconButton>
        </Tooltip>
        <Tooltip title="Edit">
          <IconButton>
            <Pencil
              size={22}
              color="#000000"
              style={{ cursor: "pointer" }}
            />
          </IconButton>
        </Tooltip>
        <Tooltip title="Cancel">
          <IconButton>
            <XCircle
              size={22}
              color="#000000"
              style={{ cursor: "pointer" }}
            />
          </IconButton>
        </Tooltip>
      </Stack>
    </Box>
  );
};

export default CustomerBillingHistoryActions;
