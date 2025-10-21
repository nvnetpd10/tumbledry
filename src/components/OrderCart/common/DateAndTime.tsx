import { Box, Stack, Typography } from "@mui/material";
import { CalendarBlank, Clock } from "@phosphor-icons/react";
import CustomDatePicker from "@saleor/components/CustomDatePicker/CustomDatePicker";
import CustomTimePicker from "@saleor/components/CustomTimePicker/CustomTimePicker";
import useCheckout from "@saleor/hooks/useCheckout";
import useNotifier from "@saleor/hooks/useNotifier";
import moment, { Moment } from "moment-timezone";
import React, { useCallback, useEffect, useRef, useState } from "react";
import debounce from "lodash/debounce";

const DateAndTime = ({ serviceSlug }: { serviceSlug: string }) => {
  const { checkout: checkouts, updateCheckoutData, Holidays } = useCheckout();
  const [updateDate] = updateCheckoutData;
  const notify = useNotifier();

  const { data: holidayData } = Holidays;

  const disabledDates:
    | string[]
    | undefined = holidayData?.holidayDeclaredList?.edges?.reduce(
    (dates: string[], edge: any) => {
      const fromDate = moment(edge.node.fromDate);
      const toDate = moment(edge.node.toDate);
      const range: string[] = [];
      let current = fromDate.clone();
      while (current.isSameOrBefore(toDate, "day")) {
        range.push(current.format("YYYY-MM-DD"));
        current.add(1, "day");
      }
      return dates.concat(range);
    },
    []
  );

  const isDateDisabled = (date: Date): boolean =>
    !!disabledDates?.includes(moment(date).format("YYYY-MM-DD"));

  const checkout = checkouts[serviceSlug];
  const deliveryDate = checkout?.deliveryDate;

  const initialDate = deliveryDate
    ? moment(deliveryDate).format("YYYY-MM-DD")
    : moment().format("YYYY-MM-DD");

  const initialTime = deliveryDate
    ? moment(deliveryDate).format("HH:mm")
    : moment().format("HH:mm");

  const [date, setDate] = useState<string>(initialDate);
  const [openTimer, setOpenTimer] = useState(false);

  const [time, setTime] = useState<Moment>(moment(initialTime, "HH:mm"));

  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [draftDate, setDraftDate] = useState<Moment | null>(
    moment(initialDate, "YYYY-MM-DD")
  );

  useEffect(() => {
    setDate(initialDate);
    setTime(moment(initialTime, "HH:mm"));
    setDraftDate(moment(initialDate, "YYYY-MM-DD"));
  }, [deliveryDate]);

  const setDateTime = useCallback(
    debounce((combinedDateTime: string, changedDate: string) => {
      updateDate({
        variables: {
          checkoutId: checkout?.id,
          input: { deliveryDateTime: combinedDateTime }
        }
      }).then(({ data }: any) => {
        const nextCheckout = data.checkoutUpdateData?.checkout;
        if (nextCheckout) {
          const deliveryDate = nextCheckout?.deliveryDate;
          const nextTime = deliveryDate
            ? moment(deliveryDate).format("HH:mm")
            : moment().format("HH:mm");

          // ✅ update UI states
          setDate(changedDate);
          setTime(moment(nextTime, "HH:mm"));

          // ✅ auto-close pickers after success
          setDatePickerOpen(false);
          setOpenTimer(false);
        }
      });
    }, 300),
    []
  );

  const formatDateWithSuffix = (isoDate: string) => {
    const day = moment(isoDate).date();
    const suffix =
      day >= 11 && day <= 13
        ? "th"
        : (["st", "nd", "rd"] as const)[(day % 10) - 1] || "th";
    const month = moment(isoDate).format("MMM");
    return `${day}${suffix} ${month}`;
  };

  const handleTimeChange = (t: Moment | null) => {
    if (!t) return;
    setTime(t);
  };

  const commitDateSelection = (m: Moment | null) => {
    setDatePickerOpen(false);
    if (!m || !m.isValid()) return;

    const changedDate = m.startOf("day").format("YYYY-MM-DD");

    if (isDateDisabled(m.toDate())) {
      notify({
        status: "error",
        text: "Holiday is declared on this date, please select another date."
      });
      return;
    }

    const combinedDateTime = moment(
      `${changedDate} ${time.format("HH:mm")}`,
      "YYYY-MM-DD HH:mm"
    ).format("YYYY-MM-DDTHH:mm:ssZ");

    setDateTime(combinedDateTime, changedDate);
  };

  return (
    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems="center"
      spacing={1}
      flexWrap={{ xs: "wrap", sm: "nowrap" }}
    >
      <Box
        onClick={() => setDatePickerOpen(true)}
        sx={{
          display: "flex",
          alignItems: "center",
          border: "2px solid #ddd",
          borderRadius: "12px",
          overflow: "hidden",
          width: "fit-content",
          cursor: "pointer",
          position: "relative"
        }}
      >
        <Box
          sx={{
            backgroundColor: "#FFF7ED",
            px: 1.2,
            py: 1.2,
            display: "flex",
            alignItems: "center",
            gap: "4px"
          }}
        >
          <Typography sx={{ fontWeight: "bold", fontSize: "0.875rem" }}>
            Delivery Date
          </Typography>
          <CalendarBlank size={14} />
        </Box>
        <Box sx={{ px: 1, py: 0.5 }}>
          <Typography
            sx={{ fontWeight: 500, color: "#6B7280", fontSize: "0.875rem" }}
          >
            {formatDateWithSuffix(date)}
          </Typography>
        </Box>

        <Box
          sx={{
            position: "absolute",
            width: 0,
            height: 0,
            opacity: 0,
            pointerEvents: "none"
          }}
        >
          <CustomDatePicker
            open={datePickerOpen}
            value={draftDate}
            onChange={(newVal: Moment | null) => {
              setDraftDate(newVal);
            }}
            onAccept={(newVal: Moment | null) => {
              commitDateSelection(newVal);
            }}
            onClose={() => {
              setDatePickerOpen(false);
              setDraftDate(moment(date, "YYYY-MM-DD"));
            }}
            disablePast
            shouldDisableDate={(day: Moment | null) =>
              day ? isDateDisabled(day.toDate()) : false
            }
            iconProps={{ icon: <CalendarBlank size={14} /> }}
            componentsProps={{
              actionBar: { actions: ["clear"] },
              popper: {
                sx: {
                  "& .MuiPaper-root": {
                    borderRadius: "12px",
                    boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
                    backgroundColor: "#fff",
                    padding: "12px",
                    minWidth: 320
                  }
                }
              }
            }}
            closeOnSelect
            onMonthChange={() => {}}
            PopperProps={{
              modifiers: [
                {
                  name: "offset",
                  options: {
                    offset: [0, -30] // 👈 moves the calendar UP by 20px
                  }
                }
              ]
            }}
          />
        </Box>
      </Box>

      {/* Time */}
      <Box
        onClick={() => setOpenTimer(true)}
        sx={{
          display: "flex",
          alignItems: "center",
          border: "2px solid #ddd",
          borderRadius: "12px",
          overflow: "hidden",
          width: "fit-content",
          cursor: "pointer",
          position: "relative"
        }}
      >
        <Box
          sx={{
            backgroundColor: "#FFF7ED",
            px: 1.2,
            py: 1.2,
            display: "flex",
            alignItems: "center",
            gap: "4px"
          }}
        >
          <Typography sx={{ fontWeight: "bold", fontSize: "0.875rem" }}>
            Time
          </Typography>
          <Clock size={14} />
        </Box>
        <Box sx={{ px: 1, py: 0.5 }}>
          <Typography
            sx={{ fontWeight: 500, color: "#6B7280", fontSize: "0.875rem" }}
          >
            {moment(time, "HH:mm").format("hh:mm A")}
          </Typography>
        </Box>

        {/* hidden time picker */}
        <Box
          sx={{
            position: "absolute",
            "& .MuiFormControl-root": { opacity: 0, width: 0, height: 0 },
            "& input, & .MuiInputBase-root": { padding: 0, height: 0 },
            "& button, & fieldset": { display: "none" }
          }}
        >
          <CustomTimePicker
  id="time"
  value={time}
  open={openTimer}
  onChange={newVal => {
    if (!newVal) return;
    setTime(newVal);

    const combinedDateTime = moment(
      `${date} ${newVal.format("HH:mm")}`,
      "YYYY-MM-DD HH:mm"
    ).format("YYYY-MM-DDTHH:mm:ssZ");

    setDateTime(combinedDateTime, date);
  }}
  onClose={() => setOpenTimer(false)}
  minDateTime={moment(date).isSame(moment(), "day") ? moment() : undefined}
  minTime={moment(date).isSame(moment(), "day") ? moment() : undefined}
  PopperProps={{
    modifiers: [
      {
        name: "offset",
        options: { offset: [0, 35] }
      }
    ]
  }}
/>

        </Box>
      </Box>
    </Stack>
  );
};

export default DateAndTime;
