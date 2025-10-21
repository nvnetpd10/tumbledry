import { makeStyles, useTheme } from "@material-ui/core";
import { Box, Checkbox, Stack, Tooltip, Typography } from "@mui/material";
import {
  base64Decode,
  convertTo12HourFormat,
  extractDateFromTimeStamp,
  extractTimeFromTimeStamp
} from "@saleor/auth/utils";
import { getAddress } from "@saleor/misc";
import { DropOffStatus } from "@saleor/types/globalTypes";
import { last } from "lodash";
import { parse as parseQs } from "qs";
import React, { useEffect, useState } from "react";

import { DROPOFFFILTERS } from "../constant";
import {
  allDropList,
  assignedDropList,
  deliveredDropList,
  pendingDeliveryDropList,
  unassignedDropList
} from "../pickupNDropoffJson";
import { dropOffList, dropOffList_dropOffs_edges } from "../types/dropoffList";
import { getDecodedPickupNumber } from "../utils";
import { DeliveredActions, DropOffActions } from "./DropOffActionModal";
import DropOffTable from "./DropOffTable";

interface UnassignedDropItemInterface {
  id: number;
  dropOffNo: string;
  orderNo: string;
  orderStatus: string;
  customerName: string;
  address: string;
  mobile: string;
  pincode: string;
  dropOffDate: string;
  dropOffTime: string;
  specialInstruction: string;
  actions: string;
  node?: any;
}

interface AssignedDropItemInterface {
  id: number;
  dropOffNo: string;
  orderNo: string;
  orderStatus: string;
  customerName: string;
  address: string;
  mobile: string;
  pincode: string;
  dropOffDate: string;
  dropOffTime: string;
  runnerName: string;
  specialInstruction: string;
  actions: string;
  node?: any;
}

interface DeliveredDropItemInterface {
  dropOffStatus: any;
  id: number;
  dropOffNo: string;
  orderNo: string;
  orderStatus: string;
  customerName: string;
  address: string;
  mobile: string;
  pincode: string;
  dropOffDate: string;
  dropOffTime: string;
  runnerName: string;
  specialInstruction: string;
  actions: string;
  status: string;
  node?: any;
}

interface DeliveredDropItemInterface {
  id: number;
  dropOffNo: string;
  orderNo: string;
  orderStatus: string;
  customerName: string;
  address: string;
  mobile: string;
  pincode: string;
  dropOffDate: string;
  dropOffTime: string;
  runnerName: string;
  specialInstruction: string;
  actions: string;
  status: string;
  node?: any;
}

interface DropOffStatus {
  status: string;
  overdue: string;
}

interface PendingDeliveryDropItemInterface {
  id: number;
  dropOffNo: string;
  pickupNo: string;
  orderNo: string;
  dropOffStatus: DropOffStatus;
  customerName: string;
  address: string;
  mobile: string;
  runnerName: string;
  pincode: string;
  dropOffDate: string;
  dropOffTime: string;
  specialInstruction: string;
  node?: any;
  actions: string;
}

const useStyles = makeStyles(
  {
    truncateTwoLines: {
      display: "-webkit-box",
      WebkitLineClamp: 2,
      WebkitBoxOrient: "vertical",
      overflow: "hidden",
      textOverflow: "ellipsis"
    }
  },
  {
    name: "DropOffTableContainer"
  }
);

const DropOffTableContainer = ({
  location,
  dropoffList,
  loading,
  loadMore,
  refetchDropOffs,
  date,
  handleDateChange,
  dropOffFilter,
  handleRunnerFilter,
  isFilterasUnassigned,
  dropOffMetricsRefetch,
  runnersRefetch,
  searchDropoff,
  exportFilters
}) => {
  const render = (
    screen,
    dropoffList,
    loading,
    loadMore,
    date,
    handleDateChange,
    dropOffFilter,
    handleRunnerFilter,
    isFilterasUnassigned,
    searchDropoff,
    exportFilters
  ) => {
    const theme = useTheme();
    const [allSelected, setAllSelected] = React.useState<boolean>(false);
    const [selected, setSelected] = React.useState<any[]>([]);
    const rows = dropoffList?.dropOffs?.edges || [];
    const pagination = dropoffList?.dropOffs?.pageInfo || {};
    const totalCount = dropoffList?.dropOffs?.totalCount || 0;
    const title: string = "Unassigned & Assigned List";
    const DROPOFF_STATUS_STYLES = {
      [DropOffStatus.PENDING]: {
        border: "2px solid #911BB5",
        background: "#FBEEFF"
      },
      [DropOffStatus.SCHEDULED]: {
        border: "2px solid #2782C9",
        background: "#EFF8FF"
      },
      [DropOffStatus.COMPLETED]: {
        border: "2px solid #23C15B",
        background: "#EFFDF4"
      },
      [DropOffStatus.CANCELLED]: {
        border: "2px solid #B93A1E",
        background: "#FEF0ED"
      }
    };
    // const handleCheckboxToggle = (rowId: string | number) => {
    //   setSelected(prevSelected => {
    //     const isSelected = prevSelected.includes(rowId);
    //     if (isSelected) {
    //       return prevSelected.filter(id => id !== rowId);
    //     } else {
    //       return [...prevSelected, rowId];
    //     }
    //   });
    // };
    // const handleSelectAll = checked => {
    //   if (checked) {
    //     setSelected(rows.map(row => row.node.id));
    //   } else {
    //     setSelected([]);
    //   }
    // };
    function toTitleCase(str) {
      return str.toLowerCase().replace(/\b\w/g, char => char.toUpperCase());
    }
    const classes = useStyles();
    const unassignedColumn = [
      // {
      //   formatter: (row: AssignedDropItemInterface): React.ReactNode => (
      //     <Stack
      //       direction="row"
      //       spacing={2}
      //       sx={{ alignItems: "center", justifyContent: "center" }}
      //     >
      //       <Checkbox
      //         color="primary"
      //         checked={selected.includes(row?.node?.id)}
      //         onChange={event => {
      //           event.stopPropagation();
      //           handleCheckboxToggle(row?.node?.id);
      //         }}
      //         sx={{
      //           "& .MuiSvgIcon-root": {
      //             color: "rgba(102, 112, 133, 1)" // light gray
      //           },
      //           "&.Mui-checked .MuiSvgIcon-root": {
      //             color: theme.palette.primary.main
      //           }
      //         }}
      //       />
      //     </Stack>
      //   ),
      //   name: (
      //     <Checkbox
      //       color="primary"
      //       checked={allSelected}
      //       onChange={event => {
      //         if (event.target.checked) {
      //           setAllSelected(true);
      //         } else {
      //           setAllSelected(false);
      //         }
      //         handleSelectAll(event.target.checked);
      //       }}
      //       sx={{
      //         "& .MuiSvgIcon-root": {
      //           // Unchecked state icon color (border)
      //           color: "rgba(102, 112, 133, 1)" // light gray
      //         },
      //         "&.Mui-checked .MuiSvgIcon-root": {
      //           // Checked state icon color (border and fill)
      //           color: theme.palette.primary.main
      //         }
      //       }}
      //     />
      //   ),
      //   width: "26px",
      //   border: "unset",
      //   align: "center",
      //   paddingLeft: "0",
      //   stylesHead: {
      //     // border: "1.5px solid rgba(220, 223, 228, 1)",
      //     textAlign: "center !important",
      //     // fontSize: "0.688rem !important",
      //     padding: "0px !important",
      //     background: theme.palette.grey[200]
      //   },
      //   stylesBody: {
      //     // border: "1.5px solid rgba(220, 223, 228, 1)",
      //     background: "rgba(249, 250, 251, 1)"
      //   }
      // },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "900",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {getDecodedPickupNumber(row?.node?.id)}
            </Typography>
          </Stack>
        ),
        name: "Dropoff No.",
        width: "100px",
        // key: "id",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          // border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {getDecodedPickupNumber(row?.node?.order?.id)}
            </Typography>
          </Stack>
        ),
        name: "Order No.",
        width: "120px",
        // key: "orderId",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          // border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "600",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {row?.node?.order?.statusDisplay}
            </Typography>
          </Stack>
        ),
        name: "Order Status",
        width: "100px",
        key: "status",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => {
          const { border = "2px solid green", background = "transparent" } =
            DROPOFF_STATUS_STYLES[row?.node?.status] || {};
          return (
            <Stack
              direction="row"
              spacing={2}
              sx={{ alignItems: "center", justifyContent: "center" }}
            >
              <Typography
                variant="body2"
                minWidth={"7rem"}
                sx={{
                  fontSize: "0.8rem",
                  fontWeight: "600",
                  padding: "0 0.5rem",
                  border,
                  background,
                  borderRadius: "5px"
                }}
                marginLeft="5px"
              >
                {toTitleCase(row?.node?.status)}
              </Typography>
            </Stack>
          );
        },
        name: "Dropoff Status",
        width: "150px",
        key: "status",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {row?.node?.order?.user
                ? row?.node?.order?.user?.firstName +
                  " " +
                  row?.node?.order?.user?.lastName
                : ""}
            </Typography>
          </Stack>
        ),
        name: "Customer Name",
        width: "150px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Tooltip
              title={getAddress(row?.node?.order?.shippingAddress)}
              arrow
              placement="top"
            >
              <Typography
                variant="body2"
                sx={{
                  fontSize: "0.8rem",
                  fontWeight: "500",
                  padding: "0 0.5rem"
                }}
                marginLeft="5px"
              >
                {getAddress(row?.node?.order?.shippingAddress)}
              </Typography>
            </Tooltip>
          </Stack>
        ),
        name: "Address",
        width: "120px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {row?.node?.order?.user?.phone} 
            </Typography>
          </Stack>
        ),
        name: "Mobile",
        width: "100px",
        // key: "phone",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {row?.node?.order?.shippingAddress?.postalCode || "N/A"}
            </Typography>
          </Stack>
        ),
        name: "Pincode",
        width: "100px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <DropOffActions
            row={row}
            refetchDropOffs={refetchDropOffs}
            dropOffMetricsRefetch={dropOffMetricsRefetch}
            runnersRefetch={runnersRefetch}
          />
        ),
        name: "Actions",
        width: "120px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {extractDateFromTimeStamp(row?.node?.dropOffDate)}
            </Typography>
          </Stack>
        ),
        name: "Drop Off Date",
        width: "120px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        key: "dropOffDate",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {convertTo12HourFormat(
                extractTimeFromTimeStamp(row?.node?.dropOffDate)
              )}
            </Typography>
          </Stack>
        ),
        name: "Drop Off Time",
        width: "120px",
        key: "dropOffTime",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {row?.node?.additionalNotes?.edges?.length > 0
                ? row?.node?.additionalNotes?.edges[0]?.node?.note
                : ""}
            </Typography>
          </Stack>
        ),
        name: "Special Instruction",
        width: "150px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      }
    ];

    const assignedColumn = [
      // {
      //   formatter: (row: AssignedDropItemInterface): React.ReactNode => (
      //     <Stack
      //       direction="row"
      //       spacing={2}
      //       sx={{ alignItems: "center", justifyContent: "center" }}
      //     >
      //       <Checkbox
      //         color="primary"
      //         checked={selected.includes(row?.node?.id)}
      //         onChange={event => {
      //           event.stopPropagation();
      //           handleCheckboxToggle(row?.node?.id);
      //         }}
      //         sx={{
      //           "& .MuiSvgIcon-root": {
      //             color: "rgba(102, 112, 133, 1)" // light gray
      //           },
      //           "&.Mui-checked .MuiSvgIcon-root": {
      //             color: theme.palette.primary.main
      //           }
      //         }}
      //       />
      //     </Stack>
      //   ),
      //   name: (
      //     <Checkbox
      //       color="primary"
      //       checked={allSelected}
      //       onChange={event => {
      //         if (event.target.checked) {
      //           setAllSelected(true);
      //         } else {
      //           setAllSelected(false);
      //         }
      //         handleSelectAll(event.target.checked);
      //       }}
      //       sx={{
      //         "& .MuiSvgIcon-root": {
      //           // Unchecked state icon color (border)
      //           color: "rgba(102, 112, 133, 1)" // light gray
      //         },
      //         "&.Mui-checked .MuiSvgIcon-root": {
      //           // Checked state icon color (border and fill)
      //           color: theme.palette.primary.main
      //         }
      //       }}
      //     />
      //   ),
      //   width: "26px",
      //   border: "unset",
      //   align: "center",
      //   paddingLeft: "0",
      //   stylesHead: {
      //     // border: "1.5px solid rgba(220, 223, 228, 1)",
      //     textAlign: "center !important",
      //     // fontSize: "0.688rem !important",
      //     padding: "0px !important",
      //     background: theme.palette.grey[200]
      //   },
      //   stylesBody: {
      //     // border: "1.5px solid rgba(220, 223, 228, 1)",
      //     background: "rgba(249, 250, 251, 1)"
      //   }
      // },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "900",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {getDecodedPickupNumber(row?.node?.id)}
            </Typography>
          </Stack>
        ),
        name: "Dropoff No.",
        width: "100px",
        // key: "id",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          // border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {getDecodedPickupNumber(row?.node?.order?.id)}
            </Typography>
          </Stack>
        ),
        name: "Order No.",
        width: "120px",
        // key: "orderId",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          // border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "600",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {row?.node?.order?.statusDisplay}
            </Typography>
          </Stack>
        ),
        name: "Order Status",
        width: "100px",
        key: "status",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => {
          const { border = "2px solid green", background = "transparent" } =
            DROPOFF_STATUS_STYLES[row?.node?.status] || {};
          return (
            <Stack
              direction="row"
              spacing={2}
              sx={{ alignItems: "center", justifyContent: "center" }}
            >
              <Typography
                variant="body2"
                minWidth={"7rem"}
                sx={{
                  fontSize: "0.8rem",
                  fontWeight: "600",
                  padding: "0 0.5rem",
                  border,
                  background,
                  borderRadius: "5px"
                }}
                marginLeft="5px"
              >
                {toTitleCase(row?.node?.status)}
              </Typography>
            </Stack>
          );
        },
        name: "Dropoff Status",
        width: "150px",
        key: "status",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {row?.node?.order?.user
                ? row?.node?.order?.user?.firstName +
                  " " +
                  row?.node?.order?.user?.lastName
                : ""}
            </Typography>
          </Stack>
        ),
        name: "Customer Name",
        width: "150px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Tooltip
              title={getAddress(row?.node?.order?.shippingAddress)}
              arrow
              placement="top"
            >
              <Typography
                variant="body2"
                sx={{
                  fontSize: "0.8rem",
                  fontWeight: "500",
                  padding: "0 0.5rem"
                }}
                marginLeft="5px"
              >
                {getAddress(row?.node?.order?.shippingAddress)}
              </Typography>
            </Tooltip>
          </Stack>
        ),
        name: "Address",
        width: "120px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {row?.node?.runner
                ? row?.node?.runner?.firstName +
                  " " +
                  row?.node?.runner?.lastName
                : ""}
            </Typography>
          </Stack>
        ),
        name: "Runner Name",
        width: "140px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {row?.node?.order?.user?.phone}
            </Typography>
          </Stack>
        ),
        name: "Mobile",
        width: "100px",
        // key: "phone",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <DropOffActions
            row={row}
            refetchDropOffs={refetchDropOffs}
            dropOffMetricsRefetch={dropOffMetricsRefetch}
            runnersRefetch={runnersRefetch}
          />
        ),
        name: "Actions",
        width: "120px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {row?.node?.order?.shippingAddress?.postalCode || "N/A"}
            </Typography>
          </Stack>
        ),
        name: "Pincode",
        width: "100px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {extractDateFromTimeStamp(row?.node?.dropOffDate)}
            </Typography>
          </Stack>
        ),
        name: "Drop Off Date",
        width: "120px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        key: "dropOffDate",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {convertTo12HourFormat(
                extractTimeFromTimeStamp(row?.node?.dropOffDate)
              )}
            </Typography>
          </Stack>
        ),
        name: "Drop Off Time",
        width: "120px",
        key: "dropOffTime",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {row?.node?.additionalNotes?.edges?.length > 0
                ? row?.node?.additionalNotes?.edges[0]?.node?.note
                : ""}
            </Typography>
          </Stack>
        ),
        name: "Special Instruction",
        width: "150px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      }
    ];

    const deliveredColumn = [
      // {
      //   formatter: (row: AssignedDropItemInterface): React.ReactNode => (
      //     <Stack
      //       direction="row"
      //       spacing={2}
      //       sx={{ alignItems: "center", justifyContent: "center" }}
      //     >
      //       <Checkbox
      //         color="primary"
      //         checked={selected.includes(row?.node?.id)}
      //         onChange={event => {
      //           event.stopPropagation();
      //           handleCheckboxToggle(row?.node?.id);
      //         }}
      //         sx={{
      //           "& .MuiSvgIcon-root": {
      //             color: "rgba(102, 112, 133, 1)" // light gray
      //           },
      //           "&.Mui-checked .MuiSvgIcon-root": {
      //             color: theme.palette.primary.main
      //           }
      //         }}
      //       />
      //     </Stack>
      //   ),
      //   name: (
      //     <Checkbox
      //       color="primary"
      //       checked={allSelected}
      //       onChange={event => {
      //         if (event.target.checked) {
      //           setAllSelected(true);
      //         } else {
      //           setAllSelected(false);
      //         }
      //         handleSelectAll(event.target.checked);
      //       }}
      //       sx={{
      //         "& .MuiSvgIcon-root": {
      //           // Unchecked state icon color (border)
      //           color: "rgba(102, 112, 133, 1)" // light gray
      //         },
      //         "&.Mui-checked .MuiSvgIcon-root": {
      //           // Checked state icon color (border and fill)
      //           color: theme.palette.primary.main
      //         }
      //       }}
      //     />
      //   ),
      //   width: "26px",
      //   border: "unset",
      //   align: "center",
      //   paddingLeft: "0",
      //   stylesHead: {
      //     // border: "1.5px solid rgba(220, 223, 228, 1)",
      //     textAlign: "center !important",
      //     // fontSize: "0.688rem !important",
      //     padding: "0px !important",
      //     background: theme.palette.grey[200]
      //   },
      //   stylesBody: {
      //     // border: "1.5px solid rgba(220, 223, 228, 1)",
      //     background: "rgba(249, 250, 251, 1)"
      //   }
      // },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "900",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {getDecodedPickupNumber(row?.node?.id)}
            </Typography>
          </Stack>
        ),
        name: "Dropoff No.",
        width: "100px",
        // key: "id",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          // border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {getDecodedPickupNumber(row?.node?.order?.id)}
            </Typography>
          </Stack>
        ),
        name: "Order No.",
        width: "120px",
        // key: "orderId",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          // border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "600",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {row?.node?.order?.statusDisplay}
            </Typography>
          </Stack>
        ),
        name: "Order Status",
        width: "100px",
        key: "status",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => {
          const { border = "2px solid green", background = "transparent" } =
            DROPOFF_STATUS_STYLES[row?.node?.status] || {};
          return (
            <Stack
              direction="row"
              spacing={2}
              sx={{ alignItems: "center", justifyContent: "center" }}
            >
              <Typography
                variant="body2"
                minWidth={"7rem"}
                sx={{
                  fontSize: "0.8rem",
                  fontWeight: "600",
                  padding: "0 0.5rem",
                  border,
                  background,
                  borderRadius: "5px"
                }}
                marginLeft="5px"
              >
                {toTitleCase(row?.node?.status)}
              </Typography>
            </Stack>
          );
        },
        name: "Dropoff Status",
        width: "150px",
        key: "status",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {row?.node?.order?.user
                ? row?.node?.order?.user?.firstName +
                  " " +
                  row?.node?.order?.user?.lastName
                : ""}
            </Typography>
          </Stack>
        ),
        name: "Customer Name",
        width: "150px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Tooltip
              title={getAddress(row?.node?.order?.shippingAddress)}
              arrow
              placement="top"
            >
              <Typography
                variant="body2"
                sx={{
                  fontSize: "0.8rem",
                  fontWeight: "500",
                  padding: "0 0.5rem"
                }}
                marginLeft="5px"
              >
                {getAddress(row?.node?.order?.shippingAddress)}
              </Typography>
            </Tooltip>
          </Stack>
        ),
        name: "Address",
        width: "120px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {row?.node?.order?.user?.phone}
            </Typography>
          </Stack>
        ),
        name: "Mobile",
        width: "100px",
        // key: "phone",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {row?.node?.order?.shippingAddress?.postalCode || "N/A"}
            </Typography>
          </Stack>
        ),
        name: "Pincode",
        width: "100px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: DeliveredDropItemInterface): React.ReactNode => (
          <DropOffActions
            row={row}
            refetchDropOffs={refetchDropOffs}
            dropOffMetricsRefetch={dropOffMetricsRefetch}
            runnersRefetch={runnersRefetch}
          />
        ),
        name: "Actions",
        width: "120px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {extractDateFromTimeStamp(row?.node?.dropOffDate)}
            </Typography>
          </Stack>
        ),
        name: "Drop Off Date",
        width: "120px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        key: "dropOffDate",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {convertTo12HourFormat(
                extractTimeFromTimeStamp(row?.node?.dropOffDate)
              )}
            </Typography>
          </Stack>
        ),
        name: "Drop Off Time",
        width: "120px",
        key: "dropOffTime",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {row?.node?.additionalNotes?.edges?.length > 0
                ? row?.node?.additionalNotes?.edges[0]?.node?.note
                : ""}
            </Typography>
          </Stack>
        ),
        name: "Special Instruction",
        width: "150px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {row?.node?.runner
                ? row?.node?.runner?.firstName +
                  " " +
                  row?.node?.runner?.lastName
                : ""}
            </Typography>
          </Stack>
        ),
        name: "Runner Name",
        width: "140px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      }
    ];

    const pendingDeliveryColumn = [
      // {
      //   formatter: (row: PendingDeliveryDropItemInterface): React.ReactNode => (
      //     <Stack
      //       direction="row"
      //       spacing={2}
      //       sx={{ alignItems: "center", justifyContent: "center" }}
      //     >
      //       <Checkbox
      //         color="primary"
      //         checked={selected.includes(row?.node?.id)}
      //         onChange={event => {
      //           event.stopPropagation();
      //           handleCheckboxToggle(row?.node?.id);
      //         }}
      //         sx={{
      //           "& .MuiSvgIcon-root": {
      //             color: "rgba(102, 112, 133, 1)" // light gray
      //           },
      //           "&.Mui-checked .MuiSvgIcon-root": {
      //             color: theme.palette.primary.main
      //           }
      //         }}
      //       />
      //     </Stack>
      //   ),
      //   name: (
      //     <Checkbox
      //       color="primary"
      //       checked={allSelected}
      //       onChange={event => {
      //         if (event.target.checked) {
      //           setAllSelected(true);
      //         } else {
      //           setAllSelected(false);
      //         }
      //         handleSelectAll(event.target.checked);
      //       }}
      //       sx={{
      //         "& .MuiSvgIcon-root": {
      //           // Unchecked state icon color (border)
      //           color: "rgba(102, 112, 133, 1)" // light gray
      //         },
      //         "&.Mui-checked .MuiSvgIcon-root": {
      //           // Checked state icon color (border and fill)
      //           color: theme.palette.primary.main
      //         }
      //       }}
      //     />
      //   ),
      //   width: "26px",
      //   border: "unset",
      //   align: "center",
      //   paddingLeft: "0",
      //   stylesHead: {
      //     // border: "1.5px solid rgba(220, 223, 228, 1)",
      //     textAlign: "center !important",
      //     // fontSize: "0.688rem !important",
      //     padding: "0px !important",
      //     background: theme.palette.grey[200]
      //   },
      //   stylesBody: {
      //     // border: "1.5px solid rgba(220, 223, 228, 1)",
      //     background: "rgba(249, 250, 251, 1)"
      //   }
      // },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "900",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {getDecodedPickupNumber(row?.node?.id)}
            </Typography>
          </Stack>
        ),
        name: "Dropoff No.",
        width: "100px",
        // key: "id",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          // border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {getDecodedPickupNumber(row?.node?.order?.id)}
            </Typography>
          </Stack>
        ),
        name: "Order No.",
        width: "120px",
        // key: "orderId",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          // border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "600",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {row?.node?.order?.statusDisplay}
            </Typography>
          </Stack>
        ),
        name: "Order Status",
        width: "100px",
        key: "status",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => {
          const { border = "2px solid green", background = "transparent" } =
            DROPOFF_STATUS_STYLES[row?.node?.status] || {};
          return (
            <Stack
              direction="row"
              spacing={2}
              sx={{ alignItems: "center", justifyContent: "center" }}
            >
              <Typography
                variant="body2"
                minWidth={"7rem"}
                sx={{
                  fontSize: "0.8rem",
                  fontWeight: "600",
                  padding: "0 0.5rem",
                  border,
                  background,
                  borderRadius: "5px"
                }}
                marginLeft="5px"
              >
                {toTitleCase(row?.node?.status)}
              </Typography>
            </Stack>
          );
        },
        name: "Dropoff Status",
        width: "150px",
        key: "status",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {row?.node?.order?.user
                ? row?.node?.order?.user?.firstName +
                  " " +
                  row?.node?.order?.user?.lastName
                : ""}
            </Typography>
          </Stack>
        ),
        name: "Customer Name",
        width: "150px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Tooltip
              title={getAddress(row?.node?.order?.shippingAddress)}
              arrow
              placement="top"
            >
              <Typography
                variant="body2"
                sx={{
                  fontSize: "0.8rem",
                  fontWeight: "500",
                  padding: "0 0.5rem"
                }}
                marginLeft="5px"
              >
                {getAddress(row?.node?.order?.shippingAddress)}
              </Typography>
            </Tooltip>
          </Stack>
        ),
        name: "Address",
        width: "120px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {row?.node?.order?.user?.phone}
            </Typography>
          </Stack>
        ),
        name: "Mobile",
        width: "100px",
        // key: "phone",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {row?.node?.runner
                ? row?.node?.runner?.firstName +
                  " " +
                  row?.node?.runner?.lastName
                : ""}
            </Typography>
          </Stack>
        ),
        name: "Runner Name",
        width: "140px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <DropOffActions
            row={row}
            refetchDropOffs={refetchDropOffs}
            dropOffMetricsRefetch={dropOffMetricsRefetch}
            runnersRefetch={runnersRefetch}
          />
        ),
        name: "Actions",
        width: "120px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {row?.node?.order?.shippingAddress?.postalCode || "N/A"}
            </Typography>
          </Stack>
        ),
        name: "Pincode",
        width: "100px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {extractDateFromTimeStamp(row?.node?.dropOffDate)}
            </Typography>
          </Stack>
        ),
        name: "Drop Off Date",
        width: "120px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        key: "dropOffDate",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {convertTo12HourFormat(
                extractTimeFromTimeStamp(row?.node?.dropOffDate)
              )}
            </Typography>
          </Stack>
        ),
        name: "Drop Off Time",
        width: "120px",
        key: "dropOffTime",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: AssignedDropItemInterface): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {row?.node?.additionalNotes?.edges?.length > 0
                ? row?.node?.additionalNotes?.edges[0]?.node?.note
                : ""}
            </Typography>
          </Stack>
        ),
        name: "Special Instruction",
        width: "150px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      }
    ];

    React.useEffect(() => {
      if (allSelected) {
        setSelected(rows.map(row => row.node.id));
      }
    }, [rows]);

    React.useEffect(() => {
      setAllSelected(false);
      setSelected([]);
    }, [screen]);

    switch (screen) {
      case "unassigned":
        return (
          <DropOffTable
            isFilterasUnassigned={isFilterasUnassigned}
            handleRunnerFilter={handleRunnerFilter}
            title={"Unassigned Drop Off"}
            rows={rows}
            columns={unassignedColumn}
            loading={loading}
            pagination={pagination}
            setAllSelected={setAllSelected}
            totalCount={totalCount}
            date={date}
            handleDateChange={handleDateChange}
            loadMore={loadMore}
            dropOffFilter={dropOffFilter}
            searchDropoff={searchDropoff}
            selectedRows={selected}
            setSelectedRows={setSelected}
            setSelected={setSelected}
            dropOffRefetch={refetchDropOffs}
            dropOffMetricsRefetch={dropOffMetricsRefetch}
            screen={screen}
            exportFilters={exportFilters}
          />
        );

      case "total-received":
        return (
          <DropOffTable
            isFilterasUnassigned={isFilterasUnassigned}
            handleRunnerFilter={handleRunnerFilter}
            title={"All Drop Offs"}
            rows={rows}
            columns={pendingDeliveryColumn}
            loading={loading}
            pagination={pagination}
            totalCount={totalCount}
            date={date}
            handleDateChange={handleDateChange}
            loadMore={loadMore}
            dropOffFilter={dropOffFilter}
            searchDropoff={searchDropoff}
            selectedRows={selected}
            setSelectedRows={setSelected}
            dropOffRefetch={refetchDropOffs}
            dropOffMetricsRefetch={dropOffMetricsRefetch}
            setSelected={setSelected}
            exportFilters={exportFilters}
          />
        );

      case "assigned":
        return (
          <DropOffTable
            isFilterasUnassigned={isFilterasUnassigned}
            handleRunnerFilter={handleRunnerFilter}
            title={"Assigned Drop Off"}
            rows={rows}
            columns={assignedColumn}
            loading={loading}
            pagination={pagination}
            totalCount={totalCount}
            date={date}
            handleDateChange={handleDateChange}
            setAllSelected={setAllSelected}
            loadMore={loadMore}
            dropOffFilter={dropOffFilter}
            searchDropoff={searchDropoff}
            selectedRows={selected}
            setSelectedRows={setSelected}
            setSelected={setSelected}
            dropOffRefetch={refetchDropOffs}
            dropOffMetricsRefetch={dropOffMetricsRefetch}
            screen={screen}
            exportFilters={exportFilters}
          />
        );

      case "pending-delivery":
        return (
          <DropOffTable
            isFilterasUnassigned={isFilterasUnassigned}
            handleRunnerFilter={handleRunnerFilter}
            title={"Pending Deliveries"}
            rows={rows}
            columns={pendingDeliveryColumn}
            loading={loading}
            date={date}
            handleDateChange={handleDateChange}
            pagination={pagination}
            totalCount={totalCount}
            loadMore={loadMore}
            dropOffFilter={dropOffFilter}
            dropOffRefetch={refetchDropOffs}
            dropOffMetricsRefetch={dropOffMetricsRefetch}
            searchDropoff={searchDropoff}
            selectedRows={selected}
            setSelectedRows={setSelected}
            setSelected={setSelected}
            exportFilters={exportFilters}
          />
        );

      case "delivered":
        return (
          <DropOffTable
            isFilterasUnassigned={isFilterasUnassigned}
            handleRunnerFilter={handleRunnerFilter}
            title={"Delivered Drop Off"}
            rows={rows}
            columns={deliveredColumn}
            loading={loading}
            date={date}
            handleDateChange={handleDateChange}
            pagination={pagination}
            totalCount={totalCount}
            loadMore={loadMore}
            dropOffFilter={dropOffFilter}
            searchDropoff={searchDropoff}
            exportFilters={exportFilters}
            dropOffRefetch={refetchDropOffs}
            dropOffMetricsRefetch={dropOffMetricsRefetch}
            selectedRows={selected}
            setSelectedRows={setSelected}
            setSelected={setSelected}
          />
        );
      default:
        return (
          <DropOffTable
            isFilterasUnassigned={isFilterasUnassigned}
            handleRunnerFilter={handleRunnerFilter}
            title={
              screen === DROPOFFFILTERS.DUE_DELIVERIES_TILL_DATE
                ? "Due Drop-offs Till Date"
                : screen === DROPOFFFILTERS.EXPRESS
                ? "Express Drop-offs"
                : "Unassigned & Assigned Drop-offs"
            }
            rows={rows}
            columns={assignedColumn}
            date={date}
            handleDateChange={handleDateChange}
            loading={loading}
            pagination={pagination}
            totalCount={totalCount}
            loadMore={loadMore}
            dropOffFilter={dropOffFilter}
            dropOffRefetch={refetchDropOffs}
            dropOffMetricsRefetch={dropOffMetricsRefetch}
            searchDropoff={searchDropoff}
            exportFilters={exportFilters}
            selectedRows={selected}
            setSelectedRows={setSelected}
            setSelected={setSelected}
          />
        );
    }
  };
  const qs = parseQs(location.search.substr(1));
  return (
    <Box sx={{ marginBottom: "2rem" }}>
      {render(
        qs.screen,
        dropoffList,
        loading,
        loadMore,
        date,
        handleDateChange,
        dropOffFilter,
        handleRunnerFilter,
        isFilterasUnassigned,
        searchDropoff,
        exportFilters
      )}
    </Box>
  );
};

export default DropOffTableContainer;
