import CheckSvg from "@assets/images/Check.svg";
import { makeStyles, useTheme } from "@material-ui/core";
import {
  Box,
  Checkbox,
  CircularProgress,
  Grid,
  Stack,
  Typography
} from "@mui/material";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import {
  CalendarDot,
  CheckSquare,
  Motorcycle,
  User
} from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomDatePicker from "@saleor/components/CustomDatePicker/CustomDatePicker";
import CustomTimePicker from "@saleor/components/CustomTimePicker/CustomTimePicker";
import DialogMui from "@saleor/components/DialogMui/DialogMui";
import useNotifier from "@saleor/hooks/useNotifier";
import useRunner from "@saleor/hooks/useRunner";
import useUser from "@saleor/hooks/useUser";
import { DropOffActionsEnum } from "@saleor/types/globalTypes";
import { onError } from "apollo-link-error";
import moment from "moment-timezone";
import React, { useEffect, useRef, useState } from "react";
import { useIntl } from "react-intl";
import useRouter from "use-react-router";

import { getDecodedPickupNumber } from "../utils";
import { useUpdateDropOff } from "./mutations";
import AssignToRunnerDialog from "../components/AssignToRunnerDialog";

const useStyles = makeStyles(
  theme => ({
    inputBox: {
      marginBottom: "1rem",
      "& input": {
        padding: "0.7rem 1.2rem !important"
      }
    },
    dateLabel: {
      fontWeight: 700,
      marginLeft: "1rem",
      "& span": {
        fontWeight: 400
      }
    },
    dateInput: {
      position: "absolute",
      left: 0,
      width: 0,
      height: 0,
      border: "none",
      "&:focus": {
        border: "none"
      },
      "&::-webkit-inner-spin-button": {
        display: "none",
        "-webkit-appearance": "none"
      },
      "&::-webkit-calendar-picker-indicator": {
        display: "none",
        "-webkit-appearance": "none"
      },
      "&[type='date']": {
        accentColor: "black" // Changes highlight color
      }
    },
    inputInstruction: {
      border: "1px solid rgba(209, 209, 216, 1)",
      borderRadius: 8,
      width: "100%",
      backgroundColor: theme.palette.common.white,
      fontSize: "12px",
      fontWeight: 400,
      height: "2.7rem",
      outline: "none",
      padding: "0 0.5rem"
    }
  }),
  { name: "dropOffActionModal" }
);

export const DropOffCompleted = ({
  handleClose,
  row,
  refetchDropOffs,
  dropOffMetricsRefetch,
  runnersRefetch
}) => {
  const notify = useNotifier();
  const { history } = useRouter();
  const intl = useIntl();
  const theme = useTheme();

  const [updateDropOff, { loading, error }] = useUpdateDropOff<any, any>({
    onCompleted: (data: any) => {
      const errors = data?.updateDropOff?.clientErrors;
      if (errors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0]?.message || "An unknown error occurred",
            description: "Dropoff update error",
            id: "dropoff_update_error"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Dropoff completed successfully",
            description: "Dropoff update success",
            id: "dropoff_update_success"
          })
        });

        refetchDropOffs();
        dropOffMetricsRefetch();
        runnersRefetch();
      }
    },
    onError: error => {
      handleClose();
    }
  });

  useEffect(() => {
    if (!row || !row.node || !row.node.id) {
      return;
    }
    updateDropOff({
      variables: {
        id: row.node.id,
        input: { order: row.node.order?.id, status: "COMPLETED" }
      }
    });
  }, []);

  return (
    <Box
      sx={{
        padding: "0.5rem 1rem 1rem 1rem",
        minWidth: "34.2rem",
        display: "flex",
        justifyContent: "center",
        flexDirection: "column",
        alignItems: "center",
        [theme.breakpoints.down("sm")]: {
          minWidth: "18.75rem"
        }
      }}
    >
      {loading ? (
        <CircularProgress
          sx={{
            color: theme.palette.primary.main,
            marginBottom: "2rem"
          }}
        />
      ) : (
        <img
          src={CheckSvg}
          style={{
            height: "5rem",
            width: "5rem",
            margin: "2rem 0 1rem 0"
          }}
        />
      )}
      <Typography
        variant="h2"
        sx={{
          color: "#FCBC0C",
          fontSize: "1.5rem",
          fontWeight: 800,
          width: "100%",
          textAlign: "center",
          fontFamily: "Inter"
        }}
      >
        {loading ? "Updating Dropoff..." : "Drop Off Completed Successfully"}
      </Typography>
      {error && (
        <Typography color="error" variant="body2">
          {error.message}
        </Typography>
      )}
      <ButtonMui
        onClick={() => {
          handleClose;
          refetchDropOffs();
          dropOffMetricsRefetch();
          runnersRefetch();
        }}
        fullWidth
        buttonType={"primary"}
        sx={{ color: "#fff", marginTop: "2rem" }}
      >
        Ok
      </ButtonMui>
    </Box>
  );
};

export const RescheduledPickup = ({
  handleClose,
  row,
  refetchDropOffs,
  dropOffMetricsRefetch,
  runnersRefetch
}) => {
  const classes = useStyles();
  const [date, setDate] = React.useState(null);
  const [time, setTime] = React.useState(null);

  const notify = useNotifier();
  const intl = useIntl();

  const [updateDropOff, { loading: updateLoading }] = useUpdateDropOff<
    any,
    any
  >({
    onCompleted: (data: any) => {
      const errors = data?.updateDropOff?.dropOff?.dropOffErrors;
      if (errors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0]?.message || "An unknown error occurred",
            description: "Dropoff Reschedule error",
            id: "dropoff_reschedule_error"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Dropoff Rescheduled successfully",
            description: "Dropoff Reschedule success",
            id: "dropoff_reschedule_success"
          })
        });
      }
      refetchDropOffs();
      handleClose();
      dropOffMetricsRefetch();
      runnersRefetch();
    }
  });

  moment.tz.setDefault("Asia/Kolkata");
  const inputDateRef = useRef(null);
  const inputTimeRef = useRef(null);

  const handleDateChange = date => {
    setDate(date);
  };

  const handleTimeChange = time => {
    setTime(time);
  };

  const combinedDateTime = moment(date)
    .set({
      hour: moment(time).hour(),
      minute: moment(time).minute(),
      second: moment(time).second()
    })
    .format("YYYY-MM-DDTHH:mm:ssZ");

  const formatDateWithSuffix = date => {
    const day = moment(date).date();
    const suffix =
      day >= 11 && day <= 13
        ? "th"
        : ["st", "nd", "rd"][(day % 10) - 1] || "th";
    const month = moment(date).format("MMM");
    const year = moment(date).format("YYYY");
    return `${day}${suffix} ${month} ${year}`;
  };

  const handleDropOffReschedule = row => {
    updateDropOff({
      variables: {
        id: row?.node?.id,
        input: {
          order: row?.node?.order?.id,
          status: "SCHEDULED",
          dropOffDate: combinedDateTime
        }
      }
    });
  };
  return (
    <form
      style={{
        background: "#fff",
        padding: "0 1rem 1rem 1rem"
      }}
    >
      <Box>
        <Typography
          variant="body1"
          sx={{ fontSize: "1.2rem", fontWeight: 500, fontFamily: "Poppins" }}
        >
          Order Details
        </Typography>
        <Grid container justifyContent={"space-between"} my={2}>
          <Grid item md={5}>
            <Typography component="span" width={"15rem"}>
              Order Number : {getDecodedPickupNumber(row?.node?.order?.id)}
            </Typography>
          </Grid>
          <Grid
            item
            md={5}
            sx={{
              justifyContent: "end",
              display: "flex"
            }}
          >
            <Typography
              component="span"
              width={"15rem"}
              justifyContent={"end"}
              display={"flex"}
            >
              Drop off Number : {getDecodedPickupNumber(row?.node?.id)}
            </Typography>
          </Grid>
        </Grid>
        {/* <Box sx={{ display: "flex", justifyContent: "space-between", my: 2 }}>
          <Typography
            component="span"
            width={"15rem"}
            border={"1px solid black"}
          >
            {row.node.order?.user?.firstName +
              " " +
              row.node.order?.user?.lastName}{" "}
            Order Details
          </Typography>
          <Typography
            component="span"
            width={"15rem"}
            border={"1px solid black"}
          >
            Drop off Number : {getDecodedPickupNumber(row?.node?.id)}
          </Typography>
        </Box> */}
      </Box>
      <Box className={classes.inputBox}>
        <Typography
          sx={{
            fontSize: "0.875rem",
            fontWeight: 500,
            color: "rgba(55, 65, 81, 1)",
            fontFamily: "inter"
          }}
          variant="body1"
        >
          Select Drop Off Date
        </Typography>
        <CustomDatePicker
          value={date}
          onChange={newValue => handleDateChange(newValue)}
          inputFormat="DD-MM-YYYY"
          minDate={moment().startOf("day")}
        />
      </Box>
      <Box className={classes.inputBox}>
        <Typography
          sx={{
            fontSize: "0.875rem",
            fontWeight: 500,
            color: "rgba(55, 65, 81, 1)",
            fontFamily: "inter"
          }}
          variant="body1"
        >
          Select Drop Off Time
        </Typography>
        <CustomTimePicker
          onChange={handleTimeChange}
          value={time}
          minTime={
            date && moment(date).isSame(moment(), "day")
              ? moment()
              : moment().startOf("day")
          }
        />
      </Box>
      <Stack
        sx={{ marginTop: "1rem" }}
        direction={"row"}
        spacing={1}
        justifyContent={"space-between"}
      >
        <ButtonMui
          sx={{ color: "#fff" }}
          onClick={() => {
            handleDropOffReschedule(row);
          }}
          buttonType="primary"
          fullWidth
        >
          {updateLoading ? (
            <CircularProgress size={20} sx={{ color: "#fff" }} />
          ) : (
            <>Update</>
          )}
        </ButtonMui>
        <ButtonMui
          buttonType="secondary"
          onClick={() => {
            handleClose();
          }}
          fullWidth
        >
          Cancel
        </ButtonMui>
      </Stack>
    </form>
  );
};

export const DropOffActions = ({
  row,
  refetchDropOffs,
  dropOffMetricsRefetch,
  runnersRefetch,
dropOffCountRefetch, 
  dropOffAssignedRefetch, 
  dropOffPendingRefetch}) => {
  const [openDialog, setOpenDialog] = useState({
    enable: false,
    dialog: ""
  });

  const [selectedOrders, setSelectedOrders] = useState<any[]>([]); 
  const [allSelected, setAllSelected] = useState(false);

  const notify = useNotifier();
  const intl = useIntl();

  const [updateDropOff, {}] = useUpdateDropOff<any, any>({
    onCompleted: (data: any) => {
      const errors = data?.updateDropOff?.clientErrors;
      if (errors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0]?.message || "An unknown error occurred",
            description: "Dropoff update error",
            id: "dropoff_update_error"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Dropoff completed successfully",
            description: "Dropoff update success",
            id: "dropoff_update_success"
          })
        });
      }
      refetchDropOffs();
      dropOffMetricsRefetch();
      runnersRefetch();
      if (dropOffCountRefetch) dropOffCountRefetch();
      if (dropOffAssignedRefetch) dropOffAssignedRefetch(); 
      if (dropOffPendingRefetch) dropOffPendingRefetch();
    }
  });

  const handleClose = () => {
    setOpenDialog({
      enable: false,
      dialog: ""
    });
    setSelectedOrders([]); 
    setAllSelected(false); 
  };

  const handleOpen = (dialog) => {
    setOpenDialog({
      enable: true,
      dialog
    });
  };

  function DialogBox() {
    switch (openDialog?.dialog) {
      case "delivered":
        return (
          <AssignToRunnerDialog
            open={true}
            handleClose={handleClose}
            selectedOrders={selectedOrders}  
            setSelectedOrders={setSelectedOrders}
            setAllSelected={setAllSelected}
            row={row}
            refetch={refetchDropOffs} 
            pickupMetricsRefetch={dropOffMetricsRefetch} 
            runnersRefetch={runnersRefetch}
            dropOffListRefetch={refetchDropOffs} 
            dropOffMetricsRefetch={dropOffMetricsRefetch} 
            pickupCountRefetch={dropOffCountRefetch} 
            dropOffAssignedRefetch={dropOffAssignedRefetch} 
            dropOffPendingRefetch={dropOffPendingRefetch}
          />
        );
      case "rescheduled":
        return (
          <RescheduledPickup
            handleClose={handleClose}
            row={row}
            refetchDropOffs={refetchDropOffs}
            dropOffMetricsRefetch={dropOffMetricsRefetch}
            runnersRefetch={runnersRefetch}
          />
        );
      case "payment":
        return (
          <DropOffCompleted
            handleClose={handleClose}
            refetchDropOffs={refetchDropOffs}
            row={row}
            dropOffMetricsRefetch={dropOffMetricsRefetch}
            runnersRefetch={runnersRefetch}
          />
        );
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
        justifyContent: "space-around",
        cursor: "pointer"
      }}
    >
      <DialogMui openDialog={openDialog?.enable} onClose={handleClose}>
        {DialogBox()}
      </DialogMui>
      
      {row?.node?.actionables.includes(DropOffActionsEnum.ASSIGN_RUNNER) && (
        <Tooltip title="Assign Runner">
          <IconButton
            onClick={() => {
              setSelectedOrders([row?.node?.id]); 
              handleOpen("delivered");
            }}
          >
            <Motorcycle size={20} color="black" />
          </IconButton>
        </Tooltip>
      )}
      
      {row?.node?.actionables.includes(DropOffActionsEnum.REASSIGN_RUNNER) && (
        <Tooltip title="Reassign Runner">
          <IconButton
            onClick={() => {
              setSelectedOrders([row?.node?.id]); 
              handleOpen("delivered");
            }}
          >
            <Motorcycle size={20} color="black" />
          </IconButton>
        </Tooltip>
      )}

      {row?.node?.actionables.includes(DropOffActionsEnum.COMPLETE) && (
        <Tooltip title="Complete Dropoff">
          <IconButton
            onClick={() => {
              handleOpen("payment");
            }}
          >
            <CheckSquare size={20} color="black" />
          </IconButton>
        </Tooltip>
      )}
      
      {row?.node?.actionables.includes(DropOffActionsEnum.RESCHEDULE) && (
        <Tooltip title="Reschedule Dropoff">
          <IconButton
            onClick={() => {
              handleOpen("rescheduled");
            }}
          >
            <CalendarDot size={20} color="black" />
          </IconButton>
        </Tooltip>
      )}
      
      {row?.node?.actionables.includes(DropOffActionsEnum.VIEW_CUSTOMER) && (
        <DeliveredActions row={row} />
      )}
      
      {row?.node?.actionables?.length === 0 && (
        <>
          <Typography variant="body2">N/A</Typography>
        </>
      )}
    </Stack>
  );
};

export const RunnerList = ({
  handleClose,
  dropOffId,
  orderId,
  refetchDropOffs,
  dropOffMetricsRefetch,
  runnersRefetch
}) => {
  const notify = useNotifier();
  const intl = useIntl();
  const user = useUser();
  const { runnerListing } = useRunner();
  const { data, loading, error } = runnerListing;
  const theme = useTheme();
  // Track which runner is currently being assigned.
  const [selectedRunner, setSelectedRunner] = React.useState(null);

  const [updateDropOff, { loading: updateLoading }] = useUpdateDropOff<
    any,
    any
  >({
    onCompleted: (data: any) => {
      const errors = data?.updateDropOff?.dropOff?.dropOffErrors;
      if (errors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0]?.message || "An unknown error occurred",
            description: "Dropoff Runner Update error",
            id: "dropoff_reschedule_error"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Runner Updated successfully",
            description: "Runner Update success",
            id: "runner_update_success"
          })
        });
      }
      refetchDropOffs();
      handleClose();
      dropOffMetricsRefetch();
      runnersRefetch();
    }
  });

  if (loading) {
    return (
      <Box sx={{ padding: "1rem", textAlign: "center" }}>
        <Typography variant="body1">Loading...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ padding: "1rem", textAlign: "center" }}>
        <Typography variant="body1" color="error">
          Error loading runners.
        </Typography>
      </Box>
    );
  }

  const runners = data?.runners || [];

  const handleRunnerAssign = async (dropOffId, orderId, runner) => {
    setSelectedRunner(runner.runnerId);
    updateDropOff({
      variables: {
        id: dropOffId,
        input: {
          order: orderId,
          runner: runner?.runnerId,
          status: "PENDING"
        }
      }
    });
  };

  return (
    <Box
      sx={{
        padding: "0.5rem 1rem 1rem 1rem",
        minWidth: "28rem",
        display: "flex",
        justifyContent: "center",
        flexDirection: "column",
        alignItems: "center",
        [theme.breakpoints.down("sm")]: { minWidth: "18.75rem" }
      }}
    >
      <Typography
        variant="h2"
        sx={{
          color: "#FCBC0C",
          fontSize: "1.375rem",
          fontWeight: 800,
          width: "100%",
          textAlign: "start",
          fontFamily: "Inter",
          marginBottom: "1.5rem"
        }}
      >
        Assign to Runner
      </Typography>
      <Box sx={{ width: "100%" }}>
        {runners.map(runner => (
          <ButtonMui
            key={runner?.runnerId}
            onClick={() => handleRunnerAssign(dropOffId, orderId, runner)}
            fullWidth
            buttonType={"primary"}
            sx={{ fontSize: "1rem", fontWeight: 700, marginTop: "1rem" }}
            disabled={updateLoading}
          >
            {updateLoading && selectedRunner === runner?.runnerId
              ? "Assigning..."
              : runner?.fullName}
          </ButtonMui>
        ))}
      </Box>
    </Box>
  );
};

export const DeliveredActions = ({ row }) => {
  const { history } = useRouter();

  return (
    <Stack
      direction="row"
      spacing={1}
      sx={{
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer"
      }}
    >
      <Tooltip title="View Customer">
        <IconButton
          onClick={() => {
            history.push("/customers/profile/" + row?.node?.order?.user?.id);
          }}
        >
          <User size={20} color="black" />
        </IconButton>
      </Tooltip>
    </Stack>
  );
};
