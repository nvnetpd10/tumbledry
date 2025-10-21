import { makeStyles, useTheme } from "@material-ui/core";
import {
  Box,
  Checkbox,
  CircularProgress,
  FormControl,
  MenuItem,
  Select,
  Stack,
  TextareaAutosize,
  Typography
} from "@mui/material";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import {
  ArrowCounterClockwise,
  CalendarDot,
  CheckFat,
  CheckSquare,
  CurrencyInr,
  Eye,
  Truck,
  User,
  XCircle
} from "@phosphor-icons/react";
import AssignToRunnerDialog from "../components/AssignToRunnerDialog";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomDatePicker from "@saleor/components/CustomDatePicker/CustomDatePicker";
import CustomSelect from "@saleor/components/CustomSelect/CustomSelect";
import DialogMui from "@saleor/components/DialogMui/DialogMui";
import HtmlViewer from "@saleor/components/HtmlViewer/HtmlViewer";
import InputTextMui from "@saleor/components/InputTextMui/InputTextMui";
import NoResultFoundBox from "@saleor/components/NoResultsFoundBox/NoResultsFoundBox";
import { CreateOrderPath } from "@saleor/CreateOrder/constant";
import useFormValidate from "@saleor/hooks/useFormValidate";
import useNotifier from "@saleor/hooks/useNotifier";
import useRunner from "@saleor/hooks/useRunner";
import useUser from "@saleor/hooks/useUser";
import { parseJson } from "@saleor/misc";
import moment from "moment-timezone";
import React, { useRef, useState } from "react";
import { useIntl } from "react-intl";
import useRouter from "use-react-router";

import { useCmsBlockData, useDeliveryScheduleSlots } from "../queries";
import { usePickUpUpdate } from "./mutations";

const useStyles = makeStyles(
  theme => ({
    inputDescription: {
      border: "1px solid rgba(209, 209, 216, 1)",
      lineHeight: "normal",
      borderRadius: 8,
      width: "100%",
      backgroundColor: theme.palette.common.white,
      fontSize: "12px",
      fontWeight: "400",
      outline: "none",
      padding: "0.5rem",
      minHeight: "5.25rem",
      resize: "none",
      fontFamily: "inherit"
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
    },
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
      // display:"none",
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
    inputContainer: {
      position: "relative"
    },
    inputSuffix: {
      position: "absolute",
      top: "0.9rem",
      left: "0.8rem"
    },
    selectedText: {
      fontWeight: "700"
    },
    inputPaymentNotes: {
      border: "1px solid rgba(209, 209, 216, 1)",
      borderRadius: 8,
      width: "100%",
      backgroundColor: theme.palette.common.white,
      fontSize: "12px",
      fontWeight: "400",
      height: "2.7rem",
      outline: "none",
      padding: "0 0.5rem"
    }
  }),
  { name: "PickupActionModal" }
);

export const PickupCompleted = ({
  handleClose,
  row,
  refetch,
  pickupMetricsRefetch,
  runnersRefetch
}) => {
  const { history } = useRouter();
  const theme = useTheme();

  const handleCreateOrder = () => {
    const customerId = row?.node?.customer?.id;
    const pickupId = row?.node?.id;
    history.push(`${CreateOrderPath}/${customerId}/${pickupId}`);
    handleClose();
  };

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
      <img
        src={CheckSvg}
        alt="Check"
        style={{ height: "5rem", width: "5rem", margin: "0 0 1rem" }}
      />
      <Stack
        direction={"row"}
        alignItems={"center"}
        justifyContent={"center"}
        spacing={2}
        sx={{ width: "80%" }}
        marginTop={4}
      >
        <ButtonMui
          onClick={handleCreateOrder}
          fullWidth
          buttonType={"primary"}
          sx={{ color: "#fff", marginTop: "2rem" }}
        >
          Create Order
        </ButtonMui>
        <ButtonMui
          onClick={() => {
            handleClose();
            refetch();
            pickupMetricsRefetch();
            runnersRefetch();
          }}
          fullWidth
          buttonType={"secondary"}
          sx={{ color: "#fff", marginTop: "2rem" }}
        >
          Close
        </ButtonMui>
      </Stack>
    </Box>
  );
};

export const RunnerList = ({
  handleClose,
  row,
  refetch,
  pickupMetricsRefetch,
  runnersRefetch
}) => {
  const notify = useNotifier();
  const intl = useIntl();
  const { runnerListing } = useRunner();
  const { data, loading, error } = runnerListing;
  const theme = useTheme();
  const { store } = useUser();

  const [selectedRunner, setSelectedRunner] = React.useState(null);

  const [pickUpUpdate, { loading: updateLoading }] = usePickUpUpdate({
    onCompleted: data => {
      const errors = data?.pickUpUpdate?.pickUpErrors;
      if (errors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0]?.message || "An unknown error occurred",
            description: "Runner assign error",
            id: "runner_assign_error"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Runner assigned successfully",
            description: "Runner assign success",
            id: "runner_assign_success"
          })
        });
        refetch();
        pickupMetricsRefetch();
        runnersRefetch();
      }
      setSelectedRunner(null);
      handleClose();
    },
    onError: error => {
      setSelectedRunner(null);
      handleClose();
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

  const handleRunnerAssign = runner => {
    setSelectedRunner(runner.runnerId);
    pickUpUpdate({
      variables: {
        id: row.node.id,
        input: {
          // orders: row.node.orders,
          runner: runner.runnerId,
          client: store?.id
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
        {runners?.map(runner => (
          <ButtonMui
            key={runner.runnerId}
            onClick={() => handleRunnerAssign(runner)}
            fullWidth
            buttonType={"primary"}
            sx={{ fontSize: "1rem", fontWeight: 700, marginTop: "1rem" }}
            disabled={updateLoading}
          >
            {updateLoading && selectedRunner === runner.runnerId
              ? "Assigning..."
              : runner.fullName}
          </ButtonMui>
        ))}
      </Box>
    </Box>
  );
};

export const CancelPickup = ({
  handleClose,
  row,
  refetch,
  pickupMetricsRefetch,
  runnersRefetch
}) => {
  const { data: cmsBlockData, loading: cmsBlockDataLoading } = useCmsBlockData({
    displayLoader: true,
    variables: {
      first: 10,
      filter: {
        groupsName: "cancelPickupReason"
      }
    }
  });

  const cancelPickupReasons = cmsBlockData?.cmsBlocks?.edges?.[0]?.node
    ?.cmsContent?.edges?.[0]?.node?.value
    ? parseJson(
        cmsBlockData.cmsBlocks.edges[0].node.cmsContent.edges[0].node.value
      )
    : [];

  const classes = useStyles();
  const theme = useTheme();
  const [customCancelReason, setCustomCancelReason] = useState<string>("");
  const [formValue, setFormValue] = useState({
    status: "CANCELLED",
    cancelReason: "",
    remarks: ""
  });

  const notify = useNotifier();
  const intl = useIntl();

  const [pickUpUpdate, { loading }] = usePickUpUpdate({
    onCompleted: data => {
      const errors = data?.pickUpUpdate?.pickUpErrors;
      if (errors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0]?.message || "An unknown error occurred",
            description: "Cancel pickup error",
            id: "cancel_pickup_error"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Pickup cancelled successfully",
            description: "Cancel pickup success",
            id: "cancel_pickup_success"
          })
        });
        refetch();
        pickupMetricsRefetch();
        runnersRefetch();
      }
      handleClose();
    },
    onError: error => {
      handleClose();
    }
  });

  const { errors, validate } = useFormValidate(formValue, [
    { key: "cancelReason", title: "Cancel Reason" }
  ]);

  const handleConfirm = row => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      if (!row || !row.node) {
        return;
      }
      pickUpUpdate({
        variables: {
          id: row.node.id,
          input: {
            ...formValue,
            cancelReason: customCancelReason
              ? customCancelReason
              : formValue?.cancelReason
          }
        }
      });
    }
  };

  return (
    <Box
      sx={{
        padding: "0.5rem 1rem 1rem 1rem",
        minWidth: "35rem",
        [theme.breakpoints.down("sm")]: {
          minWidth: "18.75rem"
        }
      }}
    >
      <Typography
        variant="h2"
        sx={{
          color: "#FCBC0C",
          fontSize: "22px",
          fontWeight: 700,
          width: "90%"
        }}
      >
        Are you sure you want to cancel pickup?
      </Typography>

      <Typography
        sx={{ fontSize: "0.875rem", marginTop: "1rem", fontWeight: 500 }}
        variant="body2"
      >
        Select Cancel Reason *
      </Typography>

      <Select
        labelId="source-select-label"
        required
        value={formValue.cancelReason}
        onChange={values => {
          errors.cancelReason = "";
          setFormValue({
            ...formValue,
            cancelReason: values.target.value
          });
        }}
        displayEmpty
        sx={{
          borderRadius: "8px",
          width: "100%",
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "rgba(220, 223, 228, 1)"
          },
          "& .MuiSelect-select": {
            padding: "10px"
          },
          "& .MuiPaper-root": {
            border: "1px solid rgba(220, 223, 228, 1) !important",
            borderRadius: "12px !important",
            overflow: "hidden"
          },
          "& .MuiMenu-paper": {
            border: "1px solid rgba(220, 223, 228, 1)",
            borderRadius: "12px"
          }
        }}
      >
        {cmsBlockDataLoading ? (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center"
            }}
          >
            <CircularProgress sx={{ color: "#000", marginY: "2" }} size={20} />
          </Box>
        ) : (
          cancelPickupReasons.map((reason: string) => (
            <MenuItem value={reason}>
              <Typography>{reason}</Typography>
            </MenuItem>
          ))
        )}
      </Select>

      {errors.cancelReason ? (
        <Typography color="error">{errors.cancelReason}</Typography>
      ) : (
        <></>
      )}

      {formValue?.cancelReason?.toLowerCase() === "other" && (
        <Box>
          <Typography
            sx={{
              fontSize: "0.875rem",
              marginTop: "1.5rem",
              fontWeight: 500
            }}
            variant="body2"
          >
            Enter Your Cancellation Reason
          </Typography>
          <TextareaAutosize
            className={classes.inputDescription}
            value={customCancelReason}
            placeholder=""
            onChange={event => setCustomCancelReason(event.target.value)}
          />
        </Box>
      )}

      <Box>
        <Typography
          sx={{
            fontSize: "0.875rem",
            marginTop: "1.5rem",
            fontWeight: 500
          }}
          variant="body2"
        >
          Detail Remark
        </Typography>
        <TextareaAutosize
          className={classes.inputDescription}
          placeholder=""
          value={formValue.remarks}
          onChange={event =>
            setFormValue({ ...formValue, remarks: event.target.value })
          }
        />
      </Box>

      <Stack
        direction={"row"}
        spacing={2}
        justifyContent={"center"}
        alignItems={"center"}
        sx={{ margin: "1.5rem auto auto auto", maxWidth: "80%" }}
      >
        <ButtonMui
          onClick={() => handleConfirm(row)}
          fullWidth
          buttonType={"primary"}
          sx={{ color: "#fff" }}
          disabled={loading}
        >
          Yes
        </ButtonMui>
        <ButtonMui onClick={handleClose} fullWidth buttonType={"secondary"}>
          No
        </ButtonMui>
      </Stack>
    </Box>
  );
};

export const RescheduledPickup = ({
  handleClose,
  row,
  refetch,
  pickupMetricsRefetch,
  runnersRefetch
}) => {
  const classes = useStyles();
  const notify = useNotifier();
  const intl = useIntl();
  const { user, store } = useUser();
  const storeId = store?.id || null;

  // Set default timezone
  moment.tz.setDefault("Asia/Kolkata");

  const [formData, setFormData] = React.useState<{
    date: Date | null;
    instruction: string;
    time: string | null;
    isExpress: boolean;
  }>({
    date: null,
    instruction: "",
    time: null,
    isExpress: false
  });

  const { errors, validate } = useFormValidate(formData, [
    { key: "date", title: "Date" },
    { key: "time", title: "Time" }
  ]);

  const [pickUpUpdate, { loading }] = usePickUpUpdate({
    onCompleted: data => {
      const errors = data?.pickUpUpdate?.pickUpErrors;
      if (errors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0]?.message || "An unknown error occurred",
            description: "Reschedule pickup error",
            id: "reschedule_pickup_error"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Pickup rescheduled successfully",
            description: "Reschedule pickup success",
            id: "reschedule_pickup_success"
          })
        });
        refetch({ first: 11 });
        pickupMetricsRefetch();
        runnersRefetch();
        handleClose();
      }
    }
  });

  const { data: slots, loading: slotsLoading } = useDeliveryScheduleSlots({
    displayLoader: true,
    variables: { storeId }
  });

  const availableDates = React.useMemo(
    () =>
      slots?.deliverySchedulesByPolygon?.map(
        schedule => schedule.deliveryDate
      ) || [],
    [slots]
  );

  const availableSlots = React.useMemo(() => {
    if (slotsLoading || !formData.date) {
      return [];
    }
    const selectedDate = moment(formData.date).format("YYYY-MM-DD");
    const selectedDaySlots = slots?.deliverySchedulesByPolygon?.find(
      schedule => schedule.deliveryDate === selectedDate
    )?.slots;
    return selectedDaySlots
      ? selectedDaySlots?.map(slot => `${slot.startTime}-${slot.endTime}`)
      : [];
  }, [formData.date, slots, slotsLoading]);

  const isDateDisabled = date => {
    const formattedDate = moment(date).format("YYYY-MM-DD");
    return !availableDates.includes(formattedDate);
  };

  const handleTimeChange = event => {
    const time = event.target.value;
    setFormData({
      ...formData,
      time
    });
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0 && formData.time) {
      const [startTime, endTime] = formData.time.split("-");
      const variables = {
        id: row.node.id,
        input: {
          status: "RESCHEDULED",
          slot: {
            date: moment(formData.date).format("YYYY-MM-DD"),
            startTime,
            endTime
          },
          additionalNotesInput: [{ note: formData.instruction }],
          isExpress: formData.isExpress
        }
      };
      pickUpUpdate({ variables });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ background: "#fff", padding: "2rem 1rem 1rem 1rem" }}
    >
      <Box className={classes.inputBox}>
        <Typography
          sx={{ fontSize: "0.875rem", fontWeight: 500 }}
          variant="body1"
        >
          Select Pickup Date
        </Typography>
        <CustomDatePicker
          value={formData.date}
          onChange={newValue => {
            errors.date = "";
            setFormData({
              ...formData,
              date: newValue
            });
            errors.date = "";
            setFormData({ ...formData, date: newValue, time: null });
          }}
          inputFormat="DD-MM-YYYY"
          shouldDisableDate={isDateDisabled}
        />
        {errors.date && <Typography color="error">{errors.date}</Typography>}
      </Box>
      <Box className={classes.inputBox}>
        <Typography
          sx={{ fontSize: "0.875rem", fontWeight: 500 }}
          variant="body1"
        >
          Available Slots
        </Typography>
        <CustomSelect
          type="text"
          fullWidth
          value={formData.time}
          options={availableSlots}
          sx={{
            ".MuiSelect-select": { padding: "10px 12px !important" }
          }}
          onChange={handleTimeChange}
        />
        {errors.time && <Typography color="error">{errors.time}</Typography>}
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
          Special Instruction
        </Typography>
        <input
          onChange={event => {
            setFormData({
              ...formData,
              instruction: event.target.value
            });
          }}
          value={formData.instruction}
          className={classes.inputInstruction}
          placeholder=""
        />
        {/* {errors.instruction && (
          <Typography color="error">{errors.instruction}</Typography>
        )} */}
      </Box>
      <Box>
        <Checkbox
          size="medium"
          onChange={event =>
            setFormData({ ...formData, isExpress: event.target.checked })
          }
          sx={{
            color: "rgba(168, 200, 32, 1)",
            "&.Mui-checked": { color: "rgba(168, 200, 32, 1)" },
            "&.MuiCheckbox-root": { padding: "0 !important" }
          }}
        />
        <span
          style={{
            fontSize: "0.75rem",
            fontWeight: 600,
            marginLeft: "0.5rem"
          }}
        >
          Express Service
        </span>
      </Box>
      <Stack
        sx={{ marginTop: "1rem" }}
        direction={"row"}
        spacing={1}
        justifyContent={"space-between"}
      >
        <ButtonMui
          sx={{ color: "#fff" }}
          buttonType="primary"
          type="submit"
          fullWidth
          disabled={loading}
        >
          {loading ? "Updating..." : "Reschedule"}
        </ButtonMui>
        <ButtonMui
          buttonType="secondary"
          onClick={handleClose}
          fullWidth
          disabled={loading}
        >
          Cancel
        </ButtonMui>
      </Stack>
    </form>
  );
};

export const AcceptPayment = ({ handleClose }) => {
  const classes = useStyles();
  const theme = useTheme();
  const [amount, setAmount] = useState("");
  const [mode, setMode] = useState("online");

  const handleChange = e => {
    const value = e.target.value;
    setAmount(value);
  };

  const handleModeChange = e => {
    const value = e.target.value;
    setMode(value);
  };
  return (
    <Box
      sx={{
        padding: "0.5rem 1rem 1rem 1rem",
        minWidth: "35rem",
        [theme.breakpoints.down("sm")]: {
          minWidth: "18.75rem"
        }
      }}
    >
      <Typography
        variant="h2"
        sx={{
          color: "#FCBC0C",
          fontSize: "1.375rem",
          fontWeight: 700,
          width: "90%"
        }}
      >
        Accept Payment
      </Typography>
      <Box sx={{ marginTop: "2rem" }}>
        <Stack direction={"row"} justifyContent={"space-between"}>
          <Typography
            sx={{ fontSize: "1.125rem", fontWeight: 600 }}
            variant="body1"
          >
            # T14787
          </Typography>
          <Typography
            sx={{ fontSize: "0.75rem", fontWeight: 600 }}
            variant="body1"
          >
            Order Delivered on 21st June 2024
          </Typography>
        </Stack>
        <Typography
          sx={{ fontSize: "0.75rem", fontWeight: 600 }}
          variant="body1"
        >
          Ananya Sharma
        </Typography>
        <Typography
          sx={{ fontSize: "0.75rem", fontWeight: 600 }}
          variant="body1"
        >
          Due Date: 08 Jul 2024
        </Typography>
        <Typography
          sx={{ fontSize: "0.75rem", fontWeight: 600 }}
          variant="body1"
        >
          Due Date: 08 Jul 2024
        </Typography>
        <Typography
          sx={{ fontSize: "0.75rem", fontWeight: 600 }}
          variant="body1"
        >
          Order Amount: 850.00
        </Typography>
        <Typography
          sx={{ fontSize: "0.75rem", fontWeight: 600 }}
          variant="body1"
        >
          Advance Paid: 500
        </Typography>
      </Box>
      <Box>
        <Typography
          sx={{
            fontSize: "0.875rem",
            fontWeight: 500,
            color: "#FF0000",
            width: "100%",
            textAlign: "end"
          }}
          variant="body1"
        >
          Due Amount : 350
        </Typography>
        <Box>
          <Typography
            variant="body1"
            sx={{
              fontSize: "0.875rem",
              fontWeight: 500,
              textAlign: "start",
              marginBottom: "2px",
              color: "#212636",
              fontFamily: "inter"
            }}
          >
            Amount
          </Typography>
          <div className={classes.inputContainer}>
            <InputTextMui
              sx={{
                padding: "0 1.5rem",
                fontSize: "0.813rem",
                fontWeight: 600,
                "& input": {
                  padding: "0.7rem 0.5rem"
                }
              }}
              type="number"
              fullWidth
              value={amount}
              onChange={handleChange}
            />
            <span className={classes.inputSuffix}>
              <CurrencyInr size={16} weight="bold" />
            </span>
          </div>
        </Box>
        <Box>
          <FormControl fullWidth>
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.875rem",
                fontWeight: 500,
                textAlign: "start",
                marginBottom: "2px",
                color: "#212636",
                fontFamily: "inter",
                marginTop: "1.5rem"
              }}
            >
              Payment Mode
            </Typography>
            <Select
              labelId="source-select-label"
              value={mode}
              onChange={handleModeChange}
              displayEmpty
              sx={{
                borderRadius: "8px",
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "rgba(220, 223, 228, 1)" // Focus border color (on click)
                },
                "& .MuiSelect-select": {
                  padding: "10px"
                },
                "& .MuiPaper-root": {
                  border: "1px solid rgba(220, 223, 228, 1) !important", // Dropdown border color
                  borderRadius: "12px !important", // Dropdown border radius
                  overflow: "hidden"
                },
                "& .MuiMenu-paper": {
                  border: "1px solid rgba(220, 223, 228, 1)", // Dropdown border color
                  borderRadius: "12px" // Dropdown border radius
                }
              }}
            >
              <MenuItem value="online">
                <Typography
                  className={mode === "online" ? classes.selectedText : ""}
                >
                  Online
                </Typography>
              </MenuItem>
              <MenuItem value="cash">
                <Typography
                  className={mode === "cash" ? classes.selectedText : ""}
                >
                  Cash
                </Typography>
              </MenuItem>
            </Select>
          </FormControl>
        </Box>
        <Box className={classes.inputBox}>
          <Typography
            sx={{
              fontSize: "0.875rem",
              fontWeight: 500,
              textAlign: "start",
              marginBottom: "2px",
              color: "#212636",
              fontFamily: "inter",
              marginTop: "1.5rem"
            }}
            variant="body1"
          >
            Payment Notes
          </Typography>
          <InputTextMui
            type="text"
            sx={{
              fontSize: "0.813rem",
              fontWeight: 600,
              "& input": {
                padding: "0.7rem 0.5rem"
              }
            }}
            fullWidth
          />
        </Box>
        <Stack sx={{ display: "flex", justifyContent: "center" }}>
          <ButtonMui
            buttonType="primary"
            sx={{
              fontSize: "0.973rem",
              fontWeight: 500,
              minWidth: "16.25rem",
              margin: "0 auto"
            }}
            onClick={() => {
              handleClose();
            }}
          >
            Accept Payment
          </ButtonMui>
        </Stack>
      </Box>
    </Box>
  );
};

export const PickupActions = ({
  row,
  refetch,
  pickupMetricsRefetch,
  runnersRefetch,
  pickupCountRefetch // Add this new prop
}) => {
  const { history } = useRouter();
  const theme = useTheme();
  const [openDialog, setOpenDialog] = React.useState({
    enable: false,
    dialog: ""
  });
  const [selectedOrders, setSelectedOrders] = React.useState<any[]>([]);
  const [allSelected, setAllSelected] = React.useState(false);

  const handleClose = () => {
    setOpenDialog({ enable: false, dialog: "" });
    setSelectedOrders([]);
    setAllSelected(false);
  };

  const handleOpen = dialog => {
    setOpenDialog({ enable: true, dialog });
  };

  const handleCreateOrder = () => {
    const customerId = row?.node?.customer?.id;
    const pickupId = row?.node?.id;
    history.push(`${CreateOrderPath}/${customerId}/${pickupId}`);
    handleClose();
  };

  function DialogBox() {
    switch (openDialog?.dialog) {
      case "cancel":
        return (
          <CancelPickup
            handleClose={handleClose}
            row={row}
            refetch={refetch}
            pickupMetricsRefetch={pickupMetricsRefetch}
            runnersRefetch={runnersRefetch}
          />
        );
      case "delivered":
        return (
          <AssignToRunnerDialog
            open={true}
            handleClose={handleClose}
            selectedOrders={selectedOrders}
            setSelectedOrders={setSelectedOrders}
            setAllSelected={setAllSelected}
            row={row}
            refetch={refetch}
            runnersRefetch={runnersRefetch}
            pickupListRefetch={refetch} 
            pickupMetricsRefetch={pickupMetricsRefetch}
            pickupCountRefetch={pickupCountRefetch} 
          />
        );
      case "rescheduled":
        return (
          <RescheduledPickup
            refetch={refetch}
            handleClose={handleClose}
            row={row}
            pickupMetricsRefetch={pickupMetricsRefetch}
            runnersRefetch={runnersRefetch}
          />
        );
      case "payment":
        return (
          <PickupCompleted
            handleClose={handleClose}
            row={row}
            refetch={refetch}
            pickupMetricsRefetch={pickupMetricsRefetch}
            runnersRefetch={runnersRefetch}
          />
        );
      case "invoice":
        return (
          <Stack direction="column" justifyContent="center" alignItems="center">
            {row?.node?.orders?.edges.map((order, index) => (
              <React.Fragment key={index}>
                {order.node?.invoiceTemplate ? (
                  <HtmlViewer
                    htmlTemplate={order.node?.invoiceTemplate || ""}
                    sx={{
                      mb: 6,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "center"
                    }}
                  />
                ) : (
                  <NoResultFoundBox
                    message={`No Invoice found for ${atob(order.node?.id)}`}
                    noSubtitle
                    sx={{ width: "100%", mb: 2 }}
                  />
                )}
              </React.Fragment>
            ))}
          </Stack>
        );
      default:
        return <></>;
    }
  }

  return (
    <Stack
      direction="row"
      sx={{
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer"
      }}
    >
      <DialogMui openDialog={openDialog?.enable} onClose={handleClose}>
        {DialogBox()}
      </DialogMui>

      {row?.node?.actionables?.includes("assign_runner") && (
        <Tooltip title="Assign Runner">
          <IconButton
            onClick={() => {
              setSelectedOrders([row?.node?.id]); // Set the selected order
              handleOpen("delivered");
            }}
          >
            <Truck size={20} color="black" />
          </IconButton>
        </Tooltip>
      )}

      {row?.node?.actionables?.includes("reassign_runner") && (
        <Tooltip title="Reassign Runner">
          <IconButton
            onClick={() => {
              setSelectedOrders([row?.node?.id]); // Set the selected order
              handleOpen("delivered");
            }}
          >
            <Truck size={20} color="black" />
          </IconButton>
        </Tooltip>
      )}

      {row?.node?.actionables?.includes("complete_pickup") && (
        <Tooltip title="Create Order">
          <IconButton onClick={handleCreateOrder}>
            <CheckFat size={20} color="black" />
          </IconButton>
        </Tooltip>
      )}
      
      {row?.node?.actionables?.includes("reschedule") && (
        <Tooltip title="Reschedule Pickup">
          <IconButton onClick={() => handleOpen("rescheduled")}>
            <ArrowCounterClockwise size={20} color="black" />
          </IconButton>
        </Tooltip>
      )}
      
      {row?.node?.actionables?.includes("cancel") && (
        <Tooltip title="Cancel Pickup">
          <IconButton onClick={() => handleOpen("cancel")}>
            <XCircle size={20} color="black" />
          </IconButton>
        </Tooltip>
      )}
      
      {row?.node?.actionables?.includes("view_invoice") && (
        <Tooltip title="View Invoice">
          <IconButton onClick={() => handleOpen("invoice")}>
            <Eye size={20} color="black" />
          </IconButton>
        </Tooltip>
      )}
      
      {row?.node?.actionables?.includes("view_customer") && (
        <Tooltip title="View Customer">
          <IconButton
            onClick={() =>
              history.push(`/customers/profile/${row.node.customer.id}`)
            }
          >
            <User size={20} color="black" />
          </IconButton>
        </Tooltip>
      )}

      {row?.node?.actionables?.length === 0 && (
        <>
          <Typography variant="body2">N/A</Typography>
        </>
      )}
    </Stack>
  );
};