import { Typography, Box, Checkbox, Stack } from "@mui/material";
import moment from "moment-timezone";
import React, { useRef, useState } from "react";
import { makeStyles, useTheme } from "@material-ui/core";
import useNotifier from "@saleor/hooks/useNotifier";
import { useDeliveryScheduleSlots } from "../queries";
import { usePickUpUpdate } from "./mutations";
import useFormValidate from "@saleor/hooks/useFormValidate";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomSelect from "@saleor/components/CustomSelect/CustomSelect";
import CustomDatePicker from "@saleor/components/CustomDatePicker/CustomDatePicker";
import { useIntl } from "react-intl";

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
      fontFamily: "inherit",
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

const RescheduledPickup = ({
  handleClose,
  row,
  refetch,
  pickupMetricsRefetch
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
        handleClose();
      }
    }
  });

  const { data: slots, loading: slotsLoading } = useDeliveryScheduleSlots({
    displayLoader: true,
    variables: { storeId: storeId }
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

export default RescheduledPickup;