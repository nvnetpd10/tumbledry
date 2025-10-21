import { makeStyles } from "@material-ui/core";
import { Box, Checkbox, Stack, Typography } from "@mui/material";
import Tooltip from "@mui/material/Tooltip";
import { getAddress } from "@saleor/misc";
import moment from "moment-timezone";
import { parse as parseQs } from "qs";
import React, { useState } from "react";

import {
  allDropList,
  allPickupDropOff,
  billGeneratedList,
  cancelledPickupList,
  unassignedList
} from "../pickupNDropoffJson";
import { getDecodedPickupNumber } from "../utils";
import AllPickupTable from "./AllPickDropTable";
import { DropOffActions } from "./DropOffActionModal";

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

export interface appPickupDropOffType {
  id: number;
  dropOff: string;
  pickup: string;
  created: {
    time: string;
    date: string;
  };
  orderNo: string;
  orderStatus: string;
  customerName: string;
  address: string;
  mobile: string;
  pickupDate: string;
  pickupTime: string;
  dropOffDate: string;
  dropOffTime: string;
  urgent: string;
  specialInstruction: string;
  status: string;
  source: string;
  reasonforCancellation: string;
  customerType: string;
  runner: string;
  actions: string;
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
  { name: "AllPickupDropOffTableContainer" }
);

const render = (
  screen,
  date,
  allPickupDropOffList,
  allPickupDropOffloading,
  loadMore,
  handleDateChange,
  handleRunnerFilter,
  handleSearchAllPickupDropOff,
  refetch,
  allMetricsRefetch,
  runnersRefetch,
  allPickupDropOffFilter,
  exportFilters
) => {
  const [selectedOrders, setSelectedOrders] = useState([]);
  const rows = allPickupDropOffList?.allPickupsOrders?.edges || [];
  const totalCount = allPickupDropOffList?.allPickupsOrders?.totalCount || 0;
  const pagination = allPickupDropOffList?.allPickupsOrders?.pageInfo || {};
  const getRowId = rows?.map(item => item.node.id);

  const classes = useStyles();

  const unassignedColumn = [
    // {
    //   formatter: (row: unassignedColumn): React.ReactNode => (
    //     <Stack
    //       direction="row"
    //       spacing={2}
    //       sx={{ alignItems: "center", justifyContent: "center" }}
    //     >
    //       <Checkbox
    //         color="primary"
    //         checked={selectedOrders.includes(row.node.id)}
    //         onChange={() => {
    //           if (selectedOrders.includes(row.node.id)) {
    //             setSelectedOrders(
    //               selectedOrders.filter(id => id !== row.node.id)
    //             );
    //           } else {
    //             setSelectedOrders([...selectedOrders, row.node.id]);
    //           }
    //         }}
    //         sx={{
    //           color: "#000",
    //           "&  svg": {
    //             color: "rgba(102, 112, 133, 1)"
    //           }
    //         }}
    //       />
    //     </Stack>
    //   ),
    //   name: "",
    //   width: "26px",
    //   border: "unset",
    //   align: "center",
    //   paddingLeft: "0",
    //   stylesHead: {
    //     border: "1.5px solid rgba(220, 223, 228, 1)",
    //     textAlign: "center !important",
    //     fontSize: "0.688rem !important",
    //     padding: "0px !important",
    //     background: "rgba(249, 250, 251, 1)"
    //   },
    //   stylesBody: {
    //     border: "1.5px solid rgba(220, 223, 228, 1)",
    //     background: "rgba(249, 250, 251, 1)"
    //   }
    // },
    {
      formatter: (row: unassignedColumn): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {getDecodedPickupNumber(row?.node?.pickup?.id) ?? "NA"}
          </Typography>
        </Stack>
      ),
      name: "Pickup No.",
      width: "62px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: unassignedColumn): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row?.node?.user?.firstName
              ? `${row?.node?.user?.firstName} ${row?.node?.user?.lastName}`
              : "Anonymous"}
          </Typography>
        </Stack>
      ),
      name: "Customer Name",
      width: "100px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: unassignedColumn): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Tooltip
            title={getAddress(row.node.user?.defaultShippingAddress)}
            arrow
            placement="top"
          >
            <Typography
              variant="body2"
              className={classes.truncateTwoLines}
              sx={{
                fontSize: "0.688rem",
                fontWeight: "600",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {getAddress(row.node.user?.defaultShippingAddress)}
            </Typography>
          </Tooltip>
        </Stack>
      ),
      name: "Address",
      width: "80px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: unassignedColumn): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row.node.user?.phone && row.node.user?.phone.length > 0
              ? row.node.user?.phone
              : "NA"}
          </Typography>
        </Stack>
      ),
      name: "Mobile",
      width: "81px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: unassignedColumn): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row?.node?.pickup?.createdOn &&
            moment(row?.node?.pickup?.createdOn).isValid()
              ? moment(row?.node?.pickup?.createdOn).format("DD-MM-YYYY")
              : "NA"}
          </Typography>
        </Stack>
      ),
      name: "Pickup Date",
      width: "100px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: unassignedColumn): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row?.node?.pickup?.createdOn &&
            moment.isDuration(row?.node?.pickup?.createdOn)
              ? moment(row?.node?.pickup?.createdOn).format("hh:mm A")
              : "NA"}
          </Typography>
        </Stack>
      ),
      name: "Pickup Time",
      width: "88px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: unassignedColumn): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row?.node?.isExpress
              ? "Create Express Service"
              : "Create Normal Service"}
          </Typography>
        </Stack>
      ),
      name: "Urgent",
      width: "109px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: unassignedColumn): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row?.node?.pickup?.status || "NA"}
          </Typography>
        </Stack>
      ),
      name: "Status",
      width: "84px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: unassignedColumn): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row?.node?.pickup?.source || "NA"}
          </Typography>
        </Stack>
      ),
      name: "Source",
      width: "70px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: unassignedColumn): React.ReactNode => (
        <Stack
          direction="column"
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row?.node?.created && moment(row?.node?.created).isValid()
              ? moment(row?.node?.created).format("hh:mm A")
              : "NA"}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row?.node?.created && moment(row?.node?.created).isValid()
              ? moment(row?.node?.created).format("DD-MM-YYYY")
              : "NA"}
          </Typography>
        </Stack>
      ),
      name: "Created Date/Time",
      width: "100px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: unassignedColumn): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row?.node?.user?.customerType || "NA"}
          </Typography>
        </Stack>
      ),
      name: "Customer Type",
      width: "90px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: unassignedColumn): React.ReactNode => (
        <DropOffActions
          row={
            Array.isArray(row?.node?.dropOffs[0]?.actionables) && {
              node: { ...row?.node?.dropOffs[0] }
            }
          }
          refetchDropOffs={refetch}
          dropOffMetricsRefetch={allMetricsRefetch}
          runnersRefetch={runnersRefetch}
        />
      ),
      name: "Actions",
      width: "90px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    }
  ];
  const allPickupDropOffColumn = [
    // {
    //   formatter: (row: appPickupDropOffType): React.ReactNode => (
    //     <Stack
    //       direction="row"
    //       spacing={2}
    //       sx={{ alignItems: "center", justifyContent: "center" }}
    //     >
    //       <Checkbox
    //         color="primary"
    //         checked={selectedOrders.includes(row.node.id)}
    //         onChange={() => {
    //           if (selectedOrders.includes(row.node.id)) {
    //             setSelectedOrders(
    //               selectedOrders.filter(id => id !== row.node.id)
    //             );
    //           } else {
    //             setSelectedOrders([...selectedOrders, row.node.id]);
    //           }
    //         }}
    //         sx={{
    //           color: "#000",
    //           "&  svg": {
    //             color: "rgba(102, 112, 133, 1)"
    //           }
    //         }}
    //       />
    //     </Stack>
    //   ),
    //   name: "",
    //   width: "26px",
    //   border: "unset",
    //   align: "center",
    //   paddingLeft: "0",
    //   stylesHead: {
    //     border: "1.5px solid rgba(220, 223, 228, 1)",
    //     textAlign: "center !important",
    //     fontSize: "0.688rem !important",
    //     padding: "0px !important",
    //     background: "rgba(249, 250, 251, 1)"
    //   },
    //   stylesBody: {
    //     border: "1.5px solid rgba(220, 223, 228, 1)",
    //     background: "rgba(249, 250, 251, 1)"
    //   }
    // },
    {
      formatter: (row: appPickupDropOffType): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {(row?.node?.pickup?.id &&
              atob(row?.node?.pickup?.id).split(":")[1]) ??
              "NA"}
          </Typography>
        </Stack>
      ),
      name: "Pickup No.",
      width: "62px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: appPickupDropOffType): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {(row?.node?.dropOffs[0]?.id &&
              atob(row?.node?.dropOffs[0]?.id).split(":")[1]) ||
              "NA"}
          </Typography>
        </Stack>
      ),
      name: "Drop Off No.",
      width: "75px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: appPickupDropOffType): React.ReactNode => (
        <Stack
          direction="column"
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row?.node?.created && moment(row?.node?.created).isValid()
              ? moment(row?.node?.created).format("hh:mm A")
              : "NA"}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row?.node?.created && moment(row?.node?.created).isValid()
              ? moment(row?.node?.created).format("DD-MM-YYYY")
              : "NA"}
          </Typography>
        </Stack>
      ),
      name: "Created Date/Time",
      width: "100px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: appPickupDropOffType): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row?.node?.number}
          </Typography>
        </Stack>
      ),
      name: "Order No.",
      width: "70px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: appPickupDropOffType): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row?.node?.statusDisplay}
          </Typography>
        </Stack>
      ),
      name: "Order Status",
      width: "80px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: appPickupDropOffType): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row?.node?.user?.firstName
              ? `${row?.node?.user?.firstName} ${row?.node?.user?.lastName}`
              : "Anonymous"}
          </Typography>
        </Stack>
      ),
      name: "Customer Name",
      width: "80px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: appPickupDropOffType): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Tooltip
            title={getAddress(row.node.user?.defaultShippingAddress)}
            arrow
            placement="top"
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.688rem",
                fontWeight: "600",
                padding: "0 0.5rem"
              }}
              className={classes.truncateTwoLines}
              marginLeft="5px"
            >
              {getAddress(row.node.user?.defaultShippingAddress)}
            </Typography>
          </Tooltip>
        </Stack>
      ),
      name: "Address",
      width: "80px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: appPickupDropOffType): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row.node.user?.phone && row.node.user?.phone.length > 0
              ? row.node.user?.phone
              : "NA"}
          </Typography>
        </Stack>
      ),
      name: "Mobile",
      width: "81px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: appPickupDropOffType): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {/* {extractDateFromTimeStamp(row?.node?.pickup?.createdOn)? extractDateFromTimeStamp(row?.node?.pickup?.createdOn): "NA"} */}
            {/* {moment.isDate(row?.node?.pickup?.createdOn) ? moment(row?.node?.pickup?.createdOn).format("DD-MM-YYYY"): "NA"} */}

            {row.node.pickup?.slot?.date &&
            moment(row.node.pickup?.slot?.date).isValid()
              ? moment(row.node.pickup?.slot?.date).format("DD-MM-YYYY")
              : "NA"}
          </Typography>
        </Stack>
      ),
      name: "Pickup Date",
      width: "100px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: appPickupDropOffType): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row.node.pickup?.createdOn &&
            moment(row.node.pickup?.createdOn).isValid()
              ? moment(row.node.pickup?.createdOn).format("hh:mm A")
              : "NA"}
          </Typography>
        </Stack>
      ),
      name: "Pickup Time",
      width: "88px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: appPickupDropOffType): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row.node.dropOffs[0]?.dropOffDate &&
            moment(row.node.dropOffs[0]?.dropOffDate).isValid()
              ? moment(row.node.dropOffs[0]?.dropOffDate).format("DD-MM-YYYY")
              : "NA"}
          </Typography>
        </Stack>
      ),
      name: "Drop Off Date",
      width: "100px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: appPickupDropOffType): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row?.node?.dropOffs[0]?.dropOffDate &&
            moment(row?.node?.dropOffs[0]?.dropOffDate).isValid()
              ? moment(row?.node?.dropOffs[0]?.dropOffDate).format("hh:mm A")
              : "NA"}
            {/* {convertTo12HourFormat(row?.node?.dropOffs[0]?.dropOffDate)? convertTo12HourFormat(row?.node?.dropOffs[0]?.dropOffDate): "NA"} */}
          </Typography>
        </Stack>
      ),
      name: "Drop Off Time",
      width: "88px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: appPickupDropOffType): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row?.node?.isExpress
              ? "Create Express Service"
              : "Create Normal Service"}
          </Typography>
        </Stack>
      ),
      name: "Urgent",
      width: "109px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: appPickupDropOffType): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row?.node?.pickup?.remarks || "NA"}
          </Typography>
        </Stack>
      ),
      name: "Special Instruction",
      width: "84px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: appPickupDropOffType): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row?.node?.pickup?.status || "NA"}
          </Typography>
        </Stack>
      ),
      name: "Status",
      width: "84px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: appPickupDropOffType): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row?.node?.pickup?.source || "NA"}
          </Typography>
        </Stack>
      ),
      name: "Source",
      width: "70px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: appPickupDropOffType): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row?.node?.pickup?.cancelReason || "NA"}
          </Typography>
        </Stack>
      ),
      name: "Reason Of Cancellation",
      width: "100px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: appPickupDropOffType): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row?.node?.user?.customerType || "NA"}
          </Typography>
        </Stack>
      ),
      name: "Customer Type",
      width: "90px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: appPickupDropOffType): React.ReactNode => (
        <DropOffActions
          row={
            Array.isArray(row?.node?.dropOffs[0]?.actionables) && {
              node: { ...row?.node?.dropOffs[0] }
            }
          }
          refetchDropOffs={refetch}
          dropOffMetricsRefetch={allMetricsRefetch}
          runnersRefetch={runnersRefetch}
        />
      ),
      name: "Actions",
      width: "110px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    }
  ];
  const cancelledPickupColum = [
    // {
    //   formatter: (row: cancelledPickupColumnType): React.ReactNode => (
    //     <Stack
    //       direction="row"
    //       spacing={2}
    //       sx={{ alignItems: "center", justifyContent: "center" }}
    //     >
    //       <Checkbox
    //         color="primary"
    //         checked={selectedOrders.includes(row.node.id)}
    //         onChange={() => {
    //           if (selectedOrders.includes(row.node.id)) {
    //             setSelectedOrders(
    //               selectedOrders.filter(id => id !== row.node.id)
    //             );
    //           } else {
    //             setSelectedOrders([...selectedOrders, row.node.id]);
    //           }
    //         }}
    //         sx={{
    //           color: "#000",
    //           "&  svg": {
    //             color: "rgba(102, 112, 133, 1)"
    //           }
    //         }}
    //       />
    //     </Stack>
    //   ),
    //   name: "",
    //   width: "26px",
    //   border: "unset",
    //   align: "center",
    //   paddingLeft: "0",
    //   stylesHead: {
    //     border: "1.5px solid rgba(220, 223, 228, 1)",
    //     textAlign: "center !important",
    //     fontSize: "0.688rem !important",
    //     padding: "0px !important",
    //     background: "rgba(249, 250, 251, 1)"
    //   },
    //   stylesBody: {
    //     border: "1.5px solid rgba(220, 223, 228, 1)",
    //     background: "rgba(249, 250, 251, 1)"
    //   }
    // },
    {
      formatter: (row: cancelledPickupColumnType): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {(row?.node?.pickup?.id &&
              atob(row?.node?.pickup?.id).split(":")[1]) ??
              "NA"}
          </Typography>
        </Stack>
      ),
      name: "Pickup No.",
      width: "62px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: cancelledPickupColumnType): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row?.node?.user?.firstName
              ? `${row?.node?.user?.firstName} ${row?.node?.user?.lastName}`
              : "Anonymous"}
          </Typography>
        </Stack>
      ),
      name: "Customer Name",
      width: "100px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: cancelledPickupColumnType): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Tooltip
            title={getAddress(row.node.user?.defaultShippingAddress)}
            arrow
            placement="top"
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.688rem",
                fontWeight: "600",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {getAddress(row.node.user?.defaultShippingAddress)}
            </Typography>
          </Tooltip>
        </Stack>
      ),
      name: "Address",
      width: "80px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: cancelledPickupColumnType): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row.node.user?.phone && row.node.user?.phone.length > 0
              ? row.node.user?.phone
              : "NA"}
          </Typography>
        </Stack>
      ),
      name: "Mobile",
      width: "81px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: cancelledPickupColumnType): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {/* {extractDateFromTimeStamp(row?.node?.pickup?.createdOn)? extractDateFromTimeStamp(row?.node?.pickup?.createdOn): "NA"} */}
            {/* {moment.isDate(row?.node?.pickup?.createdOn) ? moment(row?.node?.pickup?.createdOn).format("DD-MM-YYYY"): "NA"} */}
            {row.node.pickup?.createdOn &&
            moment(row.node.pickup?.createdOn).isValid()
              ? moment(row.node.pickup?.createdOn).format("DD-MM-YYYY")
              : "NA"}
          </Typography>
        </Stack>
      ),
      name: "Pickup Date",
      width: "100px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: cancelledPickupColumnType): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row.node.pickup?.createdOn &&
            moment(row.node.pickup?.createdOn).isValid()
              ? moment(row.node.pickup?.createdOn).format("hh:mm A")
              : "NA"}
          </Typography>
        </Stack>
      ),
      name: "Pickup Time",
      width: "80px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: cancelledPickupColumnType): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row.node.isExpress
              ? "Create Express Service"
              : "Create Normal Service"}
          </Typography>
        </Stack>
      ),
      name: "Urgent",
      width: "109px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: cancelledPickupColumnType): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row?.node?.pickup?.status || "NA"}
          </Typography>
        </Stack>
      ),
      name: "Status",
      width: "84px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: cancelledPickupColumnType): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row.node.pickup?.remarks || "NA"}
          </Typography>
        </Stack>
      ),
      name: "Special Instruction",
      width: "84px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: cancelledPickupColumnType): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row.node?.pickup?.source || "NA"}
          </Typography>
        </Stack>
      ),
      name: "Source",
      width: "70px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: cancelledPickupColumnType): React.ReactNode => (
        <Stack
          direction="column"
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row.node?.created && moment(row.node?.created).isValid()
              ? moment(row?.node?.created).format("hh:mm A")
              : "NA"}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row.node?.created && moment(row.node?.created).isValid()
              ? moment(row.node?.created).format("DD-MM-YYYY")
              : "NA"}
          </Typography>
        </Stack>
      ),
      name: "Created Date/Time",
      width: "100px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row: cancelledPickupColumnType): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.688rem",
              fontWeight: "600",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row.node.pickup?.cancelReason || "NA"}
          </Typography>
        </Stack>
      ),
      name: "Reason of Cancellation",
      width: "90px",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "20px !important",
        paddingBottom: "20px !important",
        fontSize: "0.688rem !important",
        background: "rgba(249, 250, 251, 1)"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1)",
        padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    }
  ];
  switch (screen) {
    case "unassigned":
      return (
        <>
          <AllPickupTable
            selectedRows={selectedOrders}
            setSelectedRows={setSelectedOrders}
            getRowId={getRowId}
            handleSearchPickup={handleSearchAllPickupDropOff}
            title={"Unassigned list"}
            type={"unassigned"}
            rows={rows}
            date={date}
            columns={unassignedColumn}
            loading={allPickupDropOffloading}
            pagination={pagination}
            loadMore={loadMore}
            totalCount={totalCount}
            handleDateChange={handleDateChange}
            handleRunnerFilter={handleRunnerFilter}
            pickupFilter={allPickupDropOffFilter}
            exportFilters={exportFilters}
          />
        </>
      );

    case "total-received":
      return (
        <>
          <AllPickupTable
            selectedRows={selectedOrders}
            setSelectedRows={setSelectedOrders}
            getRowId={getRowId}
            date={date}
            handleDateChange={handleDateChange}
            title={"All Pickups List"}
            columns={allPickupDropOffColumn}
            handleSearchPickup={handleSearchAllPickupDropOff}
            type={"total-received"}
            rows={rows}
            loading={allPickupDropOffloading}
            pagination={pagination}
            loadMore={loadMore}
            totalCount={totalCount}
            handleRunnerFilter={handleRunnerFilter}
            pickupFilter={allPickupDropOffFilter}
            exportFilters={exportFilters}
          />
        </>
      );

    case "assigned":
      return (
        <>
          <AllPickupTable
            selectedRows={selectedOrders}
            setSelectedRows={setSelectedOrders}
            getRowId={getRowId}
            date={date}
            handleDateChange={handleDateChange}
            title={"Assigned list"}
            columns={allPickupDropOffColumn}
            handleSearchPickup={handleSearchAllPickupDropOff}
            type={"assigned"}
            rows={rows}
            loading={allPickupDropOffloading}
            pagination={pagination}
            loadMore={loadMore}
            totalCount={totalCount}
            handleRunnerFilter={handleRunnerFilter}
            pickupFilter={allPickupDropOffFilter}
            exportFilters={exportFilters}
          />
        </>
      );

    case "cancelled":
      return (
        <>
          <AllPickupTable
            selectedRows={selectedOrders}
            setSelectedRows={setSelectedOrders}
            getRowId={getRowId}
            date={date}
            handleDateChange={handleDateChange}
            title={"Cancelled Pickup List"}
            columns={cancelledPickupColum}
            handleSearchPickup={handleSearchAllPickupDropOff}
            type={"unassigned"}
            rows={rows}
            loading={allPickupDropOffloading}
            pagination={pagination}
            loadMore={loadMore}
            totalCount={totalCount}
            handleRunnerFilter={handleRunnerFilter}
            pickupFilter={allPickupDropOffFilter}
            exportFilters={exportFilters}
          />
        </>
      );

    default:
      return (
        <>
          <AllPickupTable
            selectedRows={selectedOrders}
            setSelectedRows={setSelectedOrders}
            getRowId={getRowId}
            date={date}
            handleDateChange={handleDateChange}
            title={"All Pickups & Drop Offs List"}
            columns={allPickupDropOffColumn}
            handleSearchPickup={handleSearchAllPickupDropOff}
            type={"unassigned&assigned"}
            rows={rows}
            loading={allPickupDropOffloading}
            pagination={pagination}
            loadMore={loadMore}
            totalCount={totalCount}
            handleRunnerFilter={handleRunnerFilter}
            pickupFilter={allPickupDropOffFilter}
            exportFilters={exportFilters}
          />
        </>
      );
  }
};

const AllPickupDropOffTableContainer = ({
  location,
  date,
  allPickupDropOffList,
  allPickupDropOffloading,
  loadMore,
  handleDateChange,
  handleRunnerFilter,
  handleSearchAllPickupDropOff,
  refetch,
  allMetricsRefetch,
  runnersRefetch,
  allPickupDropOffFilter,
  exportFilters
}) => {
  const qs = parseQs(location.search.substr(1));
  return (
    <Box sx={{ marginBottom: "2rem" }}>
      {render(
        qs.screen,
        date,
        allPickupDropOffList,
        allPickupDropOffloading,
        loadMore,
        handleDateChange,
        handleRunnerFilter,
        handleSearchAllPickupDropOff,
        refetch,
        allMetricsRefetch,
        runnersRefetch,
        allPickupDropOffFilter,
        exportFilters
      )}
    </Box>
  );
};

export default AllPickupDropOffTableContainer;
