import { ThemeContext } from "@emotion/react";
import { makeStyles, useTheme } from "@material-ui/core";
import { Box, Checkbox, Stack, Typography } from "@mui/material";
import Tooltip from "@mui/material/Tooltip";
import {
  convertTo12HourFormat,
  extractDateFromTimeStamp,
  extractTimeFromTimeStamp
} from "@saleor/auth";
import { getAddress } from "@saleor/misc";
import moment from "moment-timezone";
import { parse as parseQs } from "qs";
import React from "react";

import { PickUpStatus } from "../../types/globalTypes";
import {
  billGeneratedList,
  cancelledPickupList,
  unassignedList
} from "../pickupNDropoffJson";
import { pickupsList_pickUps_edges } from "../types/pickupsList";
import { getDecodedPickupNumber } from "../utils";
import {
  // AssignedPickupActions,
  // BillGeneratePickupActions,
  PickupActions
} from "./PickupActionModal";
import PickupTable from "./PickupTable";
import { PICKUPFILTERS } from "../constant";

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
    name: "PickupTableContainer"
  }
);

export interface unassignedColumn {
  id: number;
  address: string;
  pickup: string;
  customerName: string;
  mobile: string;
  pickupDate: string;
  pickupTime: string;
  urgent: string;
  status: string;
  source: string;
  created: {
    time: string;
    date: string;
  };
  customerType: string;
  actions: string;
}

export interface billGenerateColumnType {
  id: number;
  address: string;
  pickup: string;
  customerName: string;
  mobile: string;
  pickupDate: string;
  pickupTime: string;
  urgent: string;
  status: string;
  source: string;
  created: {
    time: string;
    date: string;
  };
  customerType: string;
  actions: string;
  runner: string;
}

export interface cancelledPickupColumnType {
  id: number;
  address: string;
  pickup: string;
  customerName: string;
  mobile: string;
  pickupDate: string;
  pickupTime: string;
  urgent: string;
  status: string;
  source: string;
  specialInstruction: string;
  created: {
    time: string;
    date: string;
  };
  reasonforCancellation: string;
}

const render = (
  screen,
  pickupList,
  loading,
  loadMore,
  refetch,
  date,
  handleDateChange,
  handleRunnerFilter,
  pickupFilter,
  handleSearchPickup,
  exportFilters,
  pickupMetricsRefetch,
  runnersRefetch,
  searchValue,
  selected,
  setSelected
) => {
  const theme = useTheme();
  const [allSelected, setAllSelected] = React.useState<boolean>(false);
  const rows = pickupList?.pickUps?.edges || [];
  const totalCount = pickupList?.pickUps?.totalCount || 0;
  const pagination = pickupList?.pickUps?.pageInfo || {};

  const getPickupAddress = row => {
    const orderShippingAddress =
      row?.node?.orders?.edges?.[0]?.node?.shippingAddress;

    if (orderShippingAddress) {
      return getAddress(orderShippingAddress);
    }

    return getAddress(row?.node?.customer?.defaultShippingAddress);
  };
  
  const PICKUP_STATUS_STYLES = {
    [PickUpStatus.PICKED]: {
      border: "2px solid lightgreen",
      background: "#E0FAE2"
    },
    [PickUpStatus.RESCHEDULED]: {
      border: "2px solid #CC8725",
      background: "#FEF7ED"
    },
    [PickUpStatus.SCHEDULED]: {
      border: "2px solid #2782C9",
      background: "#EFF8FF"
    },
    [PickUpStatus.COMPLETED]: {
      border: "2px solid #23C15B",
      background: "#EFFDF4"
    },
    [PickUpStatus.CANCELLED]: {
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

  const cancelledPickupColum = () => {
    const classes = useStyles();

    return [
      // {
      //   formatter: (row: pickupsList_pickUps_edges): React.ReactNode => (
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
      //   width: "50px",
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
      //     border: "1.5px solid rgba(220, 223, 228, 1)",
      //     background: "rgba(249, 250, 251, 1)"
      //   }
      // },
      // {
      //   formatter: (
      //     row: pickupsList_pickUps_edges,
      //     index: number
      //   ): React.ReactNode => (
      //     <Stack
      //       direction="row"
      //       spacing={2}
      //       sx={{ alignItems: "center", justifyContent: "center", marginLeft: 1 }}
      //     >
      //       <Typography
      //         variant="body2"
      //         sx={{ fontSize: "0.688rem", fontWeight: "600" }}
      //       >
      //         {index + 1}
      //       </Typography>
      //     </Stack>
      //   ),
      //   name: "S.No.",
      //   width: "50px",
      //   border: "unset",
      //   align: "center",
      //   paddingLeft: "0",
      //   stylesHead: {
      //     border: "1.5px solid rgba(220, 223, 228, 1)",
      //     textAlign: "center !important",
      //     fontSize: "0.688rem !important",
      //     background: "rgba(249, 250, 251, 1)"
      //   },
      //   stylesBody: {
      //     border: "1.5px solid rgba(220, 223, 228, 1)",
      //     background: "rgba(249, 250, 251, 1)"
      //   }
      // },
      {
        formatter: (row: pickupsList_pickUps_edges): React.ReactNode => (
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
        name: "Pickup No.",
        width: "80px",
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
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: pickupsList_pickUps_edges): React.ReactNode => (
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
              {row?.node?.customer?.firstName
                ? `${row?.node?.customer?.firstName} ${row?.node?.customer?.lastName}`
                : "Anonymous"}
            </Typography>
          </Stack>
        ),
        name: "Customer Name",
        width: "140px",
        border: "unset",
        // key: "customerName",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: pickupsList_pickUps_edges): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Tooltip title={getPickupAddress(row)} arrow placement="top">
              <Typography
                variant="body2"
                sx={{
                  fontSize: "0.8rem",
                  fontWeight: "500",
                  padding: "0 0.5rem"
                }}
                marginLeft="5px"
                className={classes.truncateTwoLines}
              >
                {getPickupAddress(row)}
              </Typography>
            </Tooltip>
          </Stack>
        ),
        name: "Address",
        width: "100px",
        border: "unset",
        // key: "defaultShippingAddress",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: pickupsList_pickUps_edges): React.ReactNode => (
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
              {row?.node?.customer?.phone || "+919999999999"}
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
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: pickupsList_pickUps_edges): React.ReactNode => (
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
              {row?.node?.slot?.date && moment(row?.node?.slot?.date).isValid()
                ? moment(row?.node?.slot?.date).format("DD-MM-YYYY")
                : "NA"}
            </Typography>
          </Stack>
        ),
        name: "Pickup Date",
        width: "100px",
        key: "pickupDate",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: pickupsList_pickUps_edges): React.ReactNode => (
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
              {`${convertTo12HourFormat(row?.node?.slot?.startTime)} -
              ${convertTo12HourFormat(row?.node?.slot?.endTime)}`}
            </Typography>
          </Stack>
        ),
        name: "Pickup Time",
        width: "100px",
        border: "unset",
        key: "pickupTime",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: pickupsList_pickUps_edges): React.ReactNode => (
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
              {row?.node?.isExpress
                ? "Create Express Service"
                : "No Express Service"}
            </Typography>
          </Stack>
        ),
        name: "Urgent",
        width: "109px",
        key: "isExpress",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: pickupsList_pickUps_edges): React.ReactNode => {
          const { border = "2px solid green", background = "transparent" } =
            PICKUP_STATUS_STYLES[row?.node?.status] || {};
          return (
            <Stack
              direction="row"
              minWidth={"7rem"}
              spacing={2}
              sx={{ alignItems: "center", justifyContent: "center" }}
            >
              <Typography
                variant="body2"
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
        name: "Pickup Status",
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
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: pickupsList_pickUps_edges): React.ReactNode => {
          const additionalNotes = row?.node?.additionalNotes?.edges;
          const notes =
            (additionalNotes &&
              additionalNotes?.length &&
              additionalNotes[0]?.node?.note) ||
            "";
          return (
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
                {notes}
              </Typography>
            </Stack>
          );
        },
        name: "Special Instruction",
        width: "150px",
        border: "unset",
        // key: "specialInstruction",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: pickupsList_pickUps_edges): React.ReactNode => (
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
              {row?.node.source || "NA"}
            </Typography>
          </Stack>
        ),
        name: "Source",
        width: "100px",
        key: "source",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: pickupsList_pickUps_edges): React.ReactNode => (
          <Stack
            direction="column"
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{ fontSize: "0.8rem", fontWeight: "500" }}
            >
              {row?.node?.createdOn && moment(row?.node?.createdOn).isValid()
                ? moment(row?.node?.createdOn).format("DD-MM-YYYY")
                : "NA"}
            </Typography>
            <Typography
              variant="body2"
              sx={{ fontSize: "0.8rem", fontWeight: "500" }}
            >
              {row?.node?.createdOn && moment(row?.node?.createdOn).isValid()
                ? moment(row?.node?.createdOn).format("hh:mm A")
                : "NA"}
            </Typography>
          </Stack>
        ),
        name: "Created Date/Time",
        width: "150px",
        border: "unset",
        align: "center",
        // key: "createDateTime",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: pickupsList_pickUps_edges): React.ReactNode => (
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
              {row?.node?.cancelReason || "---"}
            </Typography>
          </Stack>
        ),
        name: "Reason of Cancellation",
        width: "160px",
        // key: "reasonOfCancellation",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      }
    ];
  };
  const unassignedColumn = () => {
    const classes = useStyles();
    return [
      // {
      //   formatter: (row: pickupsList_pickUps_edges): React.ReactNode => (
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
      //     border: "1.5px solid rgba(220, 223, 228, 1)",
      //     background: "rgba(249, 250, 251, 1)"
      //   }
      // },
      {
        formatter: (row: pickupsList_pickUps_edges): React.ReactNode => (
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
        name: "Pickup No.",
        width: "100px",
        // key: "pickupNo",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: pickupsList_pickUps_edges): React.ReactNode => (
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
              {row?.node?.customer?.firstName
                ? `${row?.node?.customer?.firstName} ${row?.node?.customer?.lastName}`
                : "Anonymous"}
            </Typography>
          </Stack>
        ),
        name: "Customer Name",
        // key: "customerName",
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
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: pickupsList_pickUps_edges): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Tooltip title={getPickupAddress(row)} arrow placement="top">
              <Typography
                variant="body2"
                sx={{
                  fontSize: "0.8rem",
                  fontWeight: "500",
                  padding: "0 0.5rem"
                }}
                marginLeft="5px"
                className={classes.truncateTwoLines}
              >
                {getPickupAddress(row)}
              </Typography>
            </Tooltip>
          </Stack>
        ),
        name: "Address",
        width: "100px",
        // key: "defaultShippingAddress",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: pickupsList_pickUps_edges): React.ReactNode => (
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
              {row?.node?.customer?.phone || "+919999999999"}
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
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: pickupsList_pickUps_edges): React.ReactNode => (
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
              {row?.node?.slot?.date && moment(row?.node?.slot?.date).isValid()
                ? moment(row?.node?.slot?.date).format("DD-MM-YYYY")
                : "NA"}
            </Typography>
          </Stack>
        ),
        name: "Pickup Date",
        width: "120px",
        key: "pickupDate",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: pickupsList_pickUps_edges): React.ReactNode => (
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
              {`${convertTo12HourFormat(row?.node?.slot?.startTime)} -
              ${convertTo12HourFormat(row?.node?.slot?.endTime)}`}
            </Typography>
          </Stack>
        ),
        name: "Pickup Time",
        width: "120px",
        key: "pickupTime",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: pickupsList_pickUps_edges): React.ReactNode => (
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
              {row?.node?.isExpress
                ? "Create Express Service"
                : "No Express Service"}
            </Typography>
          </Stack>
        ),
        name: "Urgent",
        width: "109px",
        key: "isExpress",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: pickupsList_pickUps_edges): React.ReactNode => {
          const { border = "2px solid green", background = "transparent" } =
            PICKUP_STATUS_STYLES[row?.node?.status] || {};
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
        name: "Pickup Status",
        width: "150px",
        border: "unset",
        key: "status",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: pickupsList_pickUps_edges): React.ReactNode => (
          <PickupActions
            refetch={refetch}
            row={row}
            pickupMetricsRefetch={pickupMetricsRefetch}
            runnersRefetch={runnersRefetch}
          />
        ),
        name: "Actions",
        width: "90px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: pickupsList_pickUps_edges): React.ReactNode => (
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
              {row?.node.source || "NA"}
            </Typography>
          </Stack>
        ),
        name: "Source",
        width: "90px",
        key: "source",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: pickupsList_pickUps_edges): React.ReactNode => (
          <Stack
            direction="column"
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{ fontSize: "0.8rem", fontWeight: "500" }}
            >
              {row?.node?.createdOn && moment(row?.node?.createdOn).isValid()
                ? moment(row?.node?.createdOn).format("DD-MM-YYYY")
                : "NA"}
            </Typography>
            <Typography
              variant="body2"
              sx={{ fontSize: "0.8rem", fontWeight: "500" }}
            >
              {row?.node?.createdOn && moment(row?.node?.createdOn).isValid()
                ? moment(row?.node?.createdOn).format("hh:mm A")
                : "NA"}
            </Typography>
          </Stack>
        ),
        name: "Created Date/Time",
        width: "150px",
        key: "createdDateTime",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row: pickupsList_pickUps_edges): React.ReactNode => (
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
              {row?.node?.customer?.customerType}
            </Typography>
          </Stack>
        ),
        name: "Customer Type",
        width: "120px",
        key: "customerType",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      }
    ];
  };
  const assignedColumn = () => {
    const classes = useStyles();
    return [
      // {
      //   formatter: (
      //     row: pickupsList_pickUps_edges,
      //     index: number
      //   ): React.ReactNode => (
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
        formatter: (row: pickupsList_pickUps_edges): React.ReactNode => (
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
        name: "Pickup No.",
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
        formatter: (
          row: pickupsList_pickUps_edges,
          index: number
        ): React.ReactNode => (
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
              {row?.node?.slot?.date && moment(row?.node?.slot?.date).isValid()
                ? moment(row?.node?.slot?.date).format("DD-MM-YYYY")
                : "NA"}
            </Typography>
          </Stack>
        ),
        name: "Pickup Date",
        width: "120px",
        border: "unset",
        key: "DATE",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",

          // border: "1.5px solid rgba(220, 223, 228, 1)",
          // paddingTop: "20px !important",
          // paddingBottom: "20px !important",

          background: theme.palette.grey[200]
        },
        stylesBody: {
          // border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (
          row: pickupsList_pickUps_edges,
          index: number
        ): React.ReactNode => (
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
              {`${convertTo12HourFormat(row?.node?.slot?.startTime)} -
              ${convertTo12HourFormat(row?.node?.slot?.endTime)}`}
            </Typography>
          </Stack>
        ),
        name: "Pickup Time",
        width: "100px",
        border: "unset",
        key: "time",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",

          // border: "1.5px solid rgba(220, 223, 228, 1)",
          // paddingTop: "20px !important",
          // paddingBottom: "20px !important",

          background: theme.palette.grey[200]
        },
        stylesBody: {
          // border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (
          row: pickupsList_pickUps_edges,
          index: number
        ): React.ReactNode => (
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
              {row?.node?.customer?.firstName
                ? `${row?.node?.customer?.firstName} ${row?.node?.customer?.lastName}`
                : "Anonymous"}
            </Typography>
          </Stack>
        ),
        name: "Customer Name",
        width: "140px",
        // key: "customerName",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",

          // border: "1.5px solid rgba(220, 223, 228, 1)",
          // paddingTop: "20px !important",
          // paddingBottom: "20px !important",

          background: theme.palette.grey[200]
        },
        stylesBody: {
          // border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (
          row: pickupsList_pickUps_edges,
          index: number
        ): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Tooltip title={getPickupAddress(row)} arrow placement="top">
              <Typography
                variant="body2"
                sx={{
                  fontSize: "0.8rem",
                  fontWeight: "500",
                  padding: "0 0.5rem"
                }}
                marginLeft="5px"
                className={classes.truncateTwoLines}
              >
                {getPickupAddress(row)}
              </Typography>
            </Tooltip>
          </Stack>
        ),
        name: "Address",
        width: "100px",
        border: "unset",
        // key: "defaultShippingAddress",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",

          // border: "1.5px solid rgba(220, 223, 228, 1)",
          // paddingTop: "20px !important",
          // paddingBottom: "20px !important",

          background: theme.palette.grey[200]
        },
        stylesBody: {
          // border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (
          row: pickupsList_pickUps_edges,
          index: number
        ): React.ReactNode => (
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
              {row?.node?.customer?.phone || "+919999999999"}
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

          // border: "1.5px solid rgba(220, 223, 228, 1)",
          // paddingTop: "20px !important",
          // paddingBottom: "20px !important",

          background: theme.palette.grey[200]
        },
        stylesBody: {
          // border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (
          row: pickupsList_pickUps_edges,
          index: number
        ): React.ReactNode => {
          const { border = "2px solid green", background = "transparent" } =
            PICKUP_STATUS_STYLES[row?.node?.status] || {};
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
        name: "Status",
        width: "150px",
        border: "unset",
        key: "status",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",

          // border: "1.5px solid rgba(220, 223, 228, 1)",
          // paddingTop: "20px !important",
          // paddingBottom: "20px !important",

          background: theme.palette.grey[200]
        },
        stylesBody: {
          // border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (
          row: pickupsList_pickUps_edges,
          index: number
        ): React.ReactNode => (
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
              {row?.node?.runner?.firstName
                ? `${row?.node?.runner?.firstName} ${row?.node?.runner?.lastName}`
                : "Anonymous"}
            </Typography>
          </Stack>
        ),
        name: "Runner",
        width: "130px",
        border: "unset",
        // key: "runner",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",

          // border: "1.5px solid rgba(220, 223, 228, 1)",
          // paddingTop: "20px !important",
          // paddingBottom: "20px !important",

          background: theme.palette.grey[200]
        },
        stylesBody: {
          // border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (
          row: pickupsList_pickUps_edges,
          index: number
        ): React.ReactNode => (
          <PickupActions
            refetch={refetch}
            row={row}
            pickupMetricsRefetch={pickupMetricsRefetch}
            runnersRefetch={runnersRefetch}
          />
        ),
        name: "Actions",
        width: "90px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",

          // border: "1.5px solid rgba(220, 223, 228, 1)",
          // paddingTop: "20px !important",
          // paddingBottom: "20px !important",

          background: theme.palette.grey[200]
        },
        stylesBody: {
          // border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (
          row: pickupsList_pickUps_edges,
          index: number
        ): React.ReactNode => (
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
              {row?.node?.isExpress
                ? "Create Express Service"
                : "No Express Service"}
            </Typography>
          </Stack>
        ),
        name: "Urgent",
        width: "109px",
        border: "unset",
        key: "isExpress",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",

          // border: "1.5px solid rgba(220, 223, 228, 1)",
          // paddingTop: "20px !important",
          // paddingBottom: "20px !important",

          background: theme.palette.grey[200]
        },
        stylesBody: {
          // border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (
          row: pickupsList_pickUps_edges,
          index: number
        ): React.ReactNode => (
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
              {row?.node.source || "NA"}
            </Typography>
          </Stack>
        ),
        name: "Source",
        width: "70px",
        key: "store",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",

          // border: "1.5px solid rgba(220, 223, 228, 1)",
          // paddingTop: "20px !important",
          // paddingBottom: "20px !important",

          background: theme.palette.grey[200]
        },
        stylesBody: {
          // border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (
          row: pickupsList_pickUps_edges,
          index: number
        ): React.ReactNode => (
          <Stack
            direction="column"
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{ fontSize: "0.8rem", fontWeight: "500" }}
            >
              {row?.node?.createdOn && moment(row?.node?.createdOn).isValid()
                ? moment(row?.node?.createdOn).format("DD-MM-YYYY")
                : "NA"}
            </Typography>
            <Typography
              variant="body2"
              sx={{ fontSize: "0.8rem", fontWeight: "500" }}
            >
              {row?.node?.createdOn && moment(row?.node?.createdOn).isValid()
                ? moment(row?.node?.createdOn).format("hh:mm A")
                : "NA"}
            </Typography>
          </Stack>
        ),
        name: "Created Date/Time",
        width: "150px",
        border: "unset",
        key: "createdOn",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",

          // border: "1.5px solid rgba(220, 223, 228, 1)",
          // paddingTop: "20px !important",
          // paddingBottom: "20px !important",

          background: theme.palette.grey[200]
        },
        stylesBody: {
          // border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (
          row: pickupsList_pickUps_edges,
          index: number
        ): React.ReactNode => (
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
              {row?.node?.customer?.customerType}
            </Typography>
          </Stack>
        ),
        name: "Customer Type",
        width: "150px",
        border: "unset",
        key: "customerType",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",

          // border: "1.5px solid rgba(220, 223, 228, 1)",
          // paddingTop: "20px !important",
          // paddingBottom: "20px !important",

          background: theme.palette.grey[200]
        },
        stylesBody: {
          // border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      }
    ];
  };
  const billGenerateColumn = () => {
    const classes = useStyles();
    return [
      // {
      //   formatter: (
      //     row: pickupsList_pickUps_edges,
      //     index: number
      //   ): React.ReactNode => (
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
      //     border: "1.5px solid rgba(220, 223, 228, 1)",
      //     background: "rgba(249, 250, 251, 1)"
      //   }
      // },

      {
        formatter: (row: pickupsList_pickUps_edges): React.ReactNode => (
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
        name: "Pickup No.",
        width: "100px",
        // key: "pickupNo",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (
          row: pickupsList_pickUps_edges,
          index: number
        ): React.ReactNode => (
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
              {row?.node?.customer?.firstName
                ? `${row?.node?.customer?.firstName} ${row?.node?.customer?.lastName}`
                : "Anonymous"}
            </Typography>
          </Stack>
        ),
        name: "Customer Name",
        width: "140px",
        // key: "customerName",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (
          row: pickupsList_pickUps_edges,
          index: number
        ): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Tooltip title={getPickupAddress(row)} arrow placement="top">
              <Typography
                variant="body2"
                sx={{
                  fontSize: "0.8rem",
                  fontWeight: "500",
                  padding: "0 0.5rem"
                }}
                marginLeft="5px"
                className={classes.truncateTwoLines}
              >
                {getPickupAddress(row)}
              </Typography>
            </Tooltip>
          </Stack>
        ),
        name: "Address",
        width: "120px",
        // key: "address",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (
          row: pickupsList_pickUps_edges,
          index: number
        ): React.ReactNode => (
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
              {row?.node?.customer?.phone || "+919999999999"}
            </Typography>
          </Stack>
        ),
        name: "Mobile",
        width: "100px",
        // key: "mobile",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (
          row: pickupsList_pickUps_edges,
          index: number
        ): React.ReactNode => (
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
              {row?.node?.slot?.date && moment(row?.node?.slot?.date).isValid()
                ? moment(row?.node?.slot?.date).format("DD-MM-YYYY")
                : "NA"}
            </Typography>
          </Stack>
        ),
        name: "Pickup Date",
        width: "120px",
        key: "pickupDate",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (
          row: pickupsList_pickUps_edges,
          index: number
        ): React.ReactNode => (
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
              {`${convertTo12HourFormat(row?.node?.slot?.startTime)} -
              ${convertTo12HourFormat(row?.node?.slot?.endTime)}`}
            </Typography>
          </Stack>
        ),
        name: "Pickup Time",
        width: "120px",
        key: "pickupTime",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (
          row: pickupsList_pickUps_edges,
          index: number
        ): React.ReactNode => (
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
              {row?.node?.isExpress
                ? "Create Express Service"
                : "No Express Service"}
            </Typography>
          </Stack>
        ),
        name: "Urgent",
        width: "109px",
        key: "isExpress",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (
          row: pickupsList_pickUps_edges,
          index: number
        ): React.ReactNode => {
          const { border = "2px solid green", background = "transparent" } =
            PICKUP_STATUS_STYLES[row?.node?.status] || {};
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
        name: "Pickup Status",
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
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (
          row: pickupsList_pickUps_edges,
          index: number
        ): React.ReactNode => (
          <PickupActions
            row={row}
            refetch={refetch}
            pickupMetricsRefetch={pickupMetricsRefetch}
            runnersRefetch={runnersRefetch}
          />
        ),
        name: "Actions",
        width: "90px",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (
          row: pickupsList_pickUps_edges,
          index: number
        ): React.ReactNode => (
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
              {row?.node.source || "NA"}
            </Typography>
          </Stack>
        ),
        name: "Source",
        width: "80px",
        key: "source",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (
          row: pickupsList_pickUps_edges,
          index: number
        ): React.ReactNode => (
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
              {row?.node?.runner?.firstName
                ? `${row?.node?.runner?.firstName} ${row?.node?.runner?.lastName}`
                : "Anonymous"}
            </Typography>
          </Stack>
        ),
        name: "Runner",
        width: "130px",
        // key: "runner",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (
          row: pickupsList_pickUps_edges,
          index: number
        ): React.ReactNode => (
          <Stack
            direction="column"
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{ fontSize: "0.8rem", fontWeight: "500" }}
            >
              {row?.node?.createdOn && moment(row?.node?.createdOn).isValid()
                ? moment(row?.node?.createdOn).format("DD-MM-YYYY")
                : "NA"}
            </Typography>
            <Typography
              variant="body2"
              sx={{ fontSize: "0.8rem", fontWeight: "500" }}
            >
              {row?.node?.createdOn && moment(row?.node?.createdOn).isValid()
                ? moment(row?.node?.createdOn).format("hh:mm A")
                : "NA"}
            </Typography>
          </Stack>
        ),
        name: "Created Date/Time",
        width: "150px",
        key: "createDateTime",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (
          row: pickupsList_pickUps_edges,
          index: number
        ): React.ReactNode => (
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
              {row?.node?.customer?.customerType}
            </Typography>
          </Stack>
        ),
        name: "Customer Type",
        width: "120px",
        key: "customerType",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.75rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200]
        },
        stylesBody: {
          border: "1.5px solid rgba(220, 223, 228, 1)",
          padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      }
    ];
  };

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
    case "unassigned": {
      return (
        <>
          <PickupTable
            handleSearchPickup={handleSearchPickup}
            title={"Unassigned List"}
            type={"unassigned"}
            rows={rows}
            setAllSelected={setAllSelected}
            date={date}
            columns={unassignedColumn()}
            loading={loading}
            pagination={pagination}
            loadMore={loadMore}
            totalCount={totalCount}
            handleDateChange={handleDateChange}
            handleRunnerFilter={handleRunnerFilter}
            pickupFilter={pickupFilter}
            exportFilters={exportFilters}
            searchValue={searchValue}
            selectedRows={selected}
            setSelected={setSelected}
            setSelectedRows={setSelected}
            pickupListRefetch={refetch}
            pickupMetricsRefetch={pickupMetricsRefetch}
            screen={screen}
          />
        </>
      );
    }
    case "total-received":
      return (
        <>
          <PickupTable
            exportFilters={exportFilters}
            handleSearchPickup={handleSearchPickup}
            title={"All Pickups"}
            rows={rows}
            type={"total-received"}
            date={date}
            columns={unassignedColumn()}
            loading={loading}
            pagination={pagination}
            loadMore={loadMore}
            totalCount={totalCount}
            handleDateChange={handleDateChange}
            handleRunnerFilter={handleRunnerFilter}
            pickupFilter={pickupFilter}
            searchValue={searchValue}
            setSelected={setSelected}
            pickupListRefetch={refetch}
            pickupMetricsRefetch={pickupMetricsRefetch}
            selectedRows={selected}
            setSelectedRows={setSelected}
            screen={screen}
          />
        </>
      );

    case "assigned":
      return (
        <>
          <PickupTable
            exportFilters={exportFilters}
            handleSearchPickup={handleSearchPickup}
            title={"Assigned List"}
            type={"assigned"}
            setAllSelected={setAllSelected}
            rows={rows}
            date={date}
            loading={loading}
            columns={assignedColumn()}
            pagination={pagination}
            loadMore={loadMore}
            totalCount={totalCount}
            handleDateChange={handleDateChange}
            handleRunnerFilter={handleRunnerFilter}
            pickupFilter={pickupFilter}
            searchValue={searchValue}
            selectedRows={selected}
            setSelectedRows={setSelected}
            setSelected={setSelected}
            pickupListRefetch={refetch}
            pickupMetricsRefetch={pickupMetricsRefetch}
            screen={screen}
          />
        </>
      );

    case "bill-generated":
      return (
        <>
          <PickupTable
            exportFilters={exportFilters}
            handleSearchPickup={handleSearchPickup}
            title={"Bill Generated Pickup List"}
            type={"bill-generated"}
            rows={rows}
            date={date}
            loading={loading}
            columns={billGenerateColumn()}
            pagination={pagination}
            loadMore={loadMore}
            totalCount={totalCount}
            setSelected={setSelected}
            handleDateChange={handleDateChange}
            handleRunnerFilter={handleRunnerFilter}
            pickupFilter={pickupFilter}
            pickupListRefetch={refetch}
            pickupMetricsRefetch={pickupMetricsRefetch}
            searchValue={searchValue}
            selectedRows={selected}
            setSelectedRows={setSelected}
            screen={screen}
          />
        </>
      );

    case "cancelled":
      return (
        <>
          <PickupTable
            exportFilters={exportFilters}
            handleSearchPickup={handleSearchPickup}
            title={"Cancelled Pickup List"}
            type={"cancelled"}
            rows={rows}
            date={date}
            loading={loading}
            columns={cancelledPickupColum()}
            pagination={pagination}
            loadMore={loadMore}
            totalCount={totalCount}
            selectedRows={selected}
            setSelected={setSelected}
            setSelectedRows={setSelected}
            handleDateChange={handleDateChange}
            handleRunnerFilter={handleRunnerFilter}
            pickupFilter={pickupFilter}
            searchValue={searchValue}
            pickupListRefetch={refetch}
            pickupMetricsRefetch={pickupMetricsRefetch}
            screen={screen}
          />
        </>
      );

    default:
      return (
        <>
          <PickupTable
            exportFilters={exportFilters}
            handleSearchPickup={handleSearchPickup}
            title={
              screen === PICKUPFILTERS.PENDING_PICKUPS
                ? "Pending Pickups"
                : "Unassigned & Assigned List"
            }
            type="unassigned&assigned"
            rows={rows}
            date={date}
            loading={loading}
            columns={billGenerateColumn()}
            pagination={pagination}
            loadMore={loadMore}
            selectedRows={selected}
            setSelected={setSelected}
            setSelectedRows={setSelected}
            totalCount={totalCount}
            handleDateChange={handleDateChange}
            handleRunnerFilter={handleRunnerFilter}
            pickupFilter={pickupFilter}
            searchValue={searchValue}
            pickupListRefetch={refetch}
            pickupMetricsRefetch={pickupMetricsRefetch}
            screen={screen}
          />
        </>
      );
  }
};

const PickupTableContainer = ({
  location,
  pickupList,
  date,
  loading,
  loadMore,
  refetch,
  handleDateChange,
  handleRunnerFilter,
  pickupFilter,
  handleSearchPickup,
  exportFilters,
  pickupMetricsRefetch,
  runnersRefetch,
  searchValue
}) => {
  const qs = parseQs(location.search.substr(1));
  const [selected, setSelected] = React.useState<any[]>([]);

  React.useEffect(() => {
    setSelected([]);
  }, [pickupFilter]);

  return (
    <Box sx={{ marginBottom: "2rem" }}>
      {render(
        qs.screen,
        pickupList,
        loading,
        loadMore,
        refetch,
        date,
        handleDateChange,
        handleRunnerFilter,
        pickupFilter,
        handleSearchPickup,
        exportFilters,
        pickupMetricsRefetch,
        runnersRefetch,
        searchValue,
        selected,
        setSelected
      )}
    </Box>
  );
};

export default PickupTableContainer;
