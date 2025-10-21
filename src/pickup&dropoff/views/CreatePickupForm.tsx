import { makeStyles } from "@material-ui/core";
import { Opacity } from "@material-ui/icons";
import {
  Box,
  Button,
  Checkbox,
  Collapse,
  Dialog,
  DialogTitle,
  FormControl,
  FormControlLabel,
  Grid,
  IconButton,
  Radio,
  RadioGroup,
  Stack,
  Switch,
  Typography,
  useTheme
} from "@mui/material";
import CircularProgress from "@mui/material/CircularProgress";
import {
  CalendarBlank,
  CaretLeft,
  CaretRight,
  X,
  X as XIcon
} from "@phosphor-icons/react";
import { CaretDown } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomDatePicker from "@saleor/components/CustomDatePicker/CustomDatePicker";
import CustomSelectNew from "@saleor/components/CustomSelect/CustomSelectNew";
import CustomTimePicker from "@saleor/components/CustomTimePicker/CustomTimePicker";
import useFormValidate from "@saleor/hooks/useFormValidate";
import useNotifier from "@saleor/hooks/useNotifier";
import useUser from "@saleor/hooks/useUser";
import { isUserAdmin } from "@saleor/misc";
import { globalFonts } from "@saleor/theme.ts";
import {
  PickUpSourceInputEnum,
  UserSortField
} from "@saleor/types/globalTypes";
import { DaysOfWeek, MODES } from "@saleor/types/globalTypes";
import { createGetSortQueryVariables } from "@saleor/utils/sort";
import apolloClient from "apollo-client";
import { max } from "lodash";
import debounce from "lodash-es/debounce";
import moment from "moment-timezone";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";
import { useIntl } from "react-intl";

import SearchBarCreateOrder from "../../CreateOrder/SearchBarCreateOrder";
import { dummyCustomers } from "../pickupNDropoffJson";
import {
  useDeliveryScheduleSlots,
  usePickupDetails,
  usePickupFrequency,
  userCustomerList
} from "../queries";
import {
  useCreateFrequencyForPickup,
  useCreatePickup,
  usePickUpUpdate,
  useUpdatePickupFrequency
} from "./mutations";

const useStyles = makeStyles(
  theme => ({
    form: {
      [theme.breakpoints.down("sm")]: {
        minWidth: "100% !important"
      }
    },
    dialogTitle: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "12px 0px !important"
    },
    inputDescription: {
      border: "1.6px solid rgba(209, 209, 209, 1) !important",
      borderRadius: 12,
      width: "100%",
      backgroundColor: theme.palette.common.white,
      fontSize: "0.9rem",
      fontWeight: "400",
      height: "2.7rem",
      outline: "none",
      padding: "0.5rem 0.5rem",
      color: "#737373",
      fontFamily: `${globalFonts.poppins} !important`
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
    inputBox: {
      marginBottom: "1rem",
      "& input": {
        padding: "0.7rem 1.2rem !important",
        color: "#737373 !important"
      },
      "& textarea": {
        height: "6rem !important",
        width: "100% !important",
        resize: "none",
        border: "1.6px solid rgba(209, 209, 209, 1)",
        borderRadius: "12px"
      }
    },
    inputSearch: {
      marginTop: 0,
      "& input": {
        padding: "0 0.5rem !important",
        height: "2.7rem"
      }
    },
    dateLabel: {
      fontWeight: 700,
      marginLeft: "1rem",
      "& span": {
        fontWeight: 400
      }
    },
    switch: {
      padding: "0px !important",
      borderRadius: "24px !important",
      width: "56px !important",
      height: "32px !important",
      "& .MuiSwitch-root": {
        width: "65px !important"
      },
      "& .MuiSwitch-switchBase": {
        "& .MuiSwitch-thumb": {
          width: "24px",
          height: "24px"
        },
        padding: "4px",
        "& .MuiSwitch-input": {
          width: "100% !important"
        },
        "& + .MuiSwitch-track": {
          opacity: 1,
          backgroundColor: "rgba(210, 214, 219, 1)"
        },
        "&.Mui-checked": {
          color: "#fff",
          padding: "4px",
          transform: "translateX(24px)",
          "& + .MuiSwitch-track": {
            opacity: 1,
            backgroundColor: "#E77A50",
            padding: 0
          },
          "& .MuiSwitch-track": {
            opacity: 0.3
          },
          "& .MuiSwitch-thumb": {
            width: "24px",
            height: "24px"
          }
        }
      },

      "& .MuiSwitch-thumb": {
        boxShadow: "0 2px 4px 0 rgb(0 35 11 / 20%)",
        width: 22,
        height: 22,
        borderRadius: "50%",
        transition: theme.transitions.create(["width"], {
          duration: 200
        })
      }
    },
    calendarGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(7, 1fr)",
      gap: "0.5rem",
      marginTop: "0.5rem"
    },
    calendarCell: {
      fontSize: "14.64px",
      lineHeight: "17.67px",
      padding: "10px",
      textAlign: "center",
      borderRadius: "24px",
      fontFamily: `${globalFonts.poppins} !important`
    },
    highlighted: {
      backgroundColor: "#f97316",
      color: "white",
      fontWeight: "bold"
    },
    empty: {
      backgroundColor: "transparent"
    },
    calendarWeekdays: {
      display: "grid",
      gridTemplateColumns: "repeat(7, 1fr)",
      textAlign: "center",
      fontWeight: "bold",
      textTransform: "uppercase"
    },
    header: {
      fontSize: "9.64px",
      letterSpacing: "0.03px",
      fontWeight: "500",
      textTransform: "uppercase"
    },
    modes: {
      display: "flex",
      justifyContent: "space-between",
      gap: "1rem",
      marginBottom: "1rem",
      marginTop: "1rem"
    },
    dayButtons: {
      display: "flex",
      gap: "0.5rem",
      flexWrap: "wrap",
      marginBottom: "1rem"
    },
    calendarWrapper: {
      marginTop: "1rem"
    },
    monthnav: {
      display: "flex",
      justifyContent: "space-between"
    },
    weekButton: {
      fontFamily: `${globalFonts.poppins} !important`,
      lineHeight: "20px",
      fontWeight: "500",
      letterSpacing: "0.2px",
      fontSize: "12px !important",
      borderRadius: "16px !important",
      padding: "4px 24px !important",
      textTransform: "capitalize !important",
      color: "rgba(24, 24, 27, 1)",
      "&.MuiButton-contained": {
        backgroundColor: "#E77A50",
        color: "#fff",
        "&:hover": {
          backgroundColor: "#E77A50"
        }
      },
      "&.MuiButton-outlined": {
        color: "#000",
        border: "1px solid #E5E7EB",
        "&:hover": {
          backgroundColor: "rgba(231, 122, 80, 0.1)",
          border: "1px solid #E77A50"
        }
      }
    },
    grid: {
      width: "100% !important",
      marginLeft: "0px !important",
      marginTop: "0px !important",
      alignItems: "center",
      gap: "12px"
    },
    radioGroup: {
      flexDirection: "row !important",
      justifyContent: "space-between",
      marginBottom: "1rem"
    },
    formControl: {
      width: "100%"
    },
    gridItem: {
      paddingTop: "0px !important",
      maxWidth: "49% !important",
      [theme.breakpoints.down("sm")]: {
        maxWidth: "100% !important"
      }
    },
    radio: {
      color: "#E77A50 !important",
      "&.Mui-checked": {
        color: "#E77A50 !important"
      }
    },
    dialogTiitle: {
      padding: "16px 0px",
      fontWeight: "600",
      fontFamily: `${globalFonts.jkarta} !important`
    },
    radioLabel: {
      "& .MuiFormControlLabel-label": {
        fontFamily: `${globalFonts.poppins} !important`,
        fontWeight: "500 !important"
      }
    },
    label: {
      marginBottom: "0.5rem !important"
    }
  }),
  { name: "CreatePickupForm" }
);

const CreatePickupForm = ({
  open,
  close,
  tableRefetch,
  pickupMetricsRefetch,
  isUpdate,
  setOpen,
  setIsUpdate
}) => {
  const classes = useStyles();
  const theme = useTheme();
  const notify = useNotifier();
  const intl = useIntl();
  const { user, store } = useUser();
  const isAdmin = isUserAdmin(user) || false;
  const storeId = store?.id || null;
  const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const [alreadyExistDialog, setAlreadyExistDialog] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState([]);
  const [openDialog, setOpenDialog] = useState({
    open: false,
    close: () => {
      setOpenDialog(prev => ({ ...prev, open: false }));
    },
    message: ""
  });
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const [mode, setMode] = useState(null);
  const [selectedDays, setSelectedDays] = useState([]); // stores day indexes (0-6)
  const [currentMonth, setCurrentMonth] = useState(moment());
  const [showFrequencyBox, setShowFrequencyBox] = useState(false);

  const [formData, setFormData] = React.useState<{
    customer: { name: string; id: string } | {};
    date: Date | null;
    instruction: string;
    time: any | null;
    isExpress: boolean;
    client?: string;
  }>(
    isUpdate
      ? {
          customer: {},
          date: null,
          instruction: "",
          time: null,
          isExpress: false
        }
      : {
          customer: {},
          date: null,
          instruction: "",
          time: null,
          isExpress: false
        }
  );

  useEffect(
    () => () => {
      // Cleanup function called on unmount
      setFormData({
        customer: {},
        date: null,
        instruction: "",
        time: null,
        isExpress: false
      });
      setSelectedCustomer([]);
      setSelectedDays([]);
      setMode(null);
    },
    []
  );

  const { data: pickupDetails } = usePickupDetails({
    displayLoader: true,
    skip: !(formData.customer && "id" in formData.customer),
    variables: {
      userId: (formData.customer as { id: string }).id
    },
    onCompleted: data => {
      const errors = data?.pickups?.errors;
      if (errors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "Pickup details error",
            id: "pickup_details_errot"
          })
        });
      }
    },
    onError: error => {
      console.error("pickup details error", error);
    }
  });

  const {
    data: frequencyData,
    loading: pickuFrequencyLoading
  } = usePickupFrequency({
    displayLoader: true,
    skip: !formData.customer?.id,
    variables: {
      customerId: (formData.customer as {
        id: string;
      }).id
    },
    onCompleted: result => {
      {
        const errors = result?.pickupFrequency?.errors;
        if (errors?.length > 0) {
          notify({
            status: "error",
            text: intl.formatMessage({
              defaultMessage: errors[0].message,
              description: "pickup frequency error",
              id: "pickup_freq_error"
            })
          });
        } else if (result?.pickUpFrequency?.status != "CANCELLED") {
          result?.pickUpFrequency?.frequencyType &&
            setMode(result?.pickUpFrequency?.frequencyType);
          result?.pickUpFrequency?.daysOfWeek &&
            setSelectedDays(result?.pickUpFrequency?.daysOfWeek);
        }
      }
    },
    onError: error => {
      console.error("pickup frequency error", error);
    }
  });

  const toggleDay = dayIndex => {
    if (mode === MODES.ONCE_IN_A_WEEK) {
      setSelectedDays([dayIndex]);
    } else if (mode === MODES.ALTERNATE_DAYS) {
      // const newSelection = [];
      // let i = dayIndex ;
      // while(newSelection.length<=2){
      //   newSelection.push(i);
      //   i = (i+2)%7;
      // }
      const weekdays = [0, 1, 2, 3, 4, 5, 6];
      let newSelection = weekdays.filter((_, index) => {
        const diff = Math.abs(index - dayIndex);
        return diff % 2 === 0;
      });

      // Remove conflicting days based on the selected day
      if (WEEK_DAYS[dayIndex] === "Mon") {
        newSelection = newSelection.filter(day => WEEK_DAYS[day] !== "Sun");
      } else if (WEEK_DAYS[dayIndex] === "Fri") {
        newSelection = newSelection.filter(day => WEEK_DAYS[day] !== "Sun");
      } else if (WEEK_DAYS[dayIndex] === "Wed") {
        newSelection = newSelection.filter(day => WEEK_DAYS[day] !== "Mon");
      } else if (WEEK_DAYS[dayIndex] === "Sun") {
        newSelection = newSelection.filter(day => WEEK_DAYS[day] !== "Mon");
      } else if (WEEK_DAYS[dayIndex] === "Sat") {
        newSelection = newSelection.filter(day => WEEK_DAYS[day] !== "Sun");
      }

      setSelectedDays(newSelection);
    } else if (mode === MODES.TWICE_IN_A_WEEK) {
      if (selectedDays.includes(dayIndex)) {
        setSelectedDays(selectedDays.filter(d => d !== dayIndex));
      } else if (selectedDays.length < 2) {
        setSelectedDays([...selectedDays, dayIndex]);
      } else {
        setSelectedDays([selectedDays[1], dayIndex]);
      }
    }
  };

  const isHighlighted = date => {
    const today = moment().startOf("day");
    const maxDate = today
      .clone()
      .add(30, "days")
      .endOf("day");

    // Only highlight if date is after today and within 30 days
    if (date.isBefore(today, "day") || date.isAfter(maxDate, "day")) {
      return false;
    }

    const dayIndex = (date.day() + 6) % 7;

    if (mode === MODES.ONCE_IN_A_WEEK) {
      return selectedDays.includes(dayIndex);
    }

    if (mode === MODES.ALTERNATE_DAYS) {
      if (!selectedDays.length) {
        return false;
      }
      const highlightDates = [];
      selectedDays.forEach(selectedDate => {
        const startOfMonth = currentMonth.clone().startOf("month");
        const endOfMonth = currentMonth.clone().endOf("month");
        const current = startOfMonth.clone();
        const matchIndex = 0;

        while (current.isSameOrBefore(endOfMonth)) {
          if (
            (current.day() + 6) % 7 === selectedDate &&
            current.isSameOrAfter(today, "day") &&
            current.isSameOrBefore(maxDate, "day")
          ) {
            highlightDates.push(current.format("YYYY-MM-DD"));
          }
          current.add(1, "day");
        }
      });

      return highlightDates.includes(date.format("YYYY-MM-DD"));
    }

    if (mode === MODES.TWICE_IN_A_WEEK) {
      return selectedDays.includes(dayIndex);
    }

    return false;
  };

  const renderCalendar = () => {
    const startDate = currentMonth
      .clone()
      .startOf("month")
      .startOf("day");
    const endDate = currentMonth
      .clone()
      .endOf("month")
      .endOf("day");

    const calendarCells = [];
    const current = startDate.clone();

    // Fill the first row with blanks until the first day
    const blanks = (startDate.day() + 6) % 7;
    for (let i = 0; i < blanks; i++) {
      calendarCells.push(
        <div
          key={`empty-${i}`}
          className={`${classes.calendarCell} ${classes.empty}`}
        />
      );
    }

    while (current.isSameOrBefore(endDate)) {
      const highlighted = isHighlighted(current);
      calendarCells.push(
        <div
          key={current.format("YYYY-MM-DD")}
          className={`${classes.calendarCell} ${
            highlighted ? classes.highlighted : ""
          }`}
        >
          {current.date()}
        </div>
      );
      current.add(1, "day");
    }

    return <div className={classes.calendarGrid}>{calendarCells}</div>;
  };

  const AlreadyExistingPickup = ({ pickup }) => {
    const handleClose = () => {
      setFormData({
        customer: {},
        date: null,
        instruction: "",
        time: null,
        isExpress: false
      });
      setSelectedCustomer([]);
      setSelectedDays([]);
      setMode(null);
      setAlreadyExistDialog(false);
    };

    return (
      <>
        <Dialog
          open={alreadyExistDialog}
          onClose={handleClose}
          fullWidth
          maxWidth="sm"
          sx={{
            "& .MuiDialog-container": {
              "& .MuiPaper-root": {
                width: "100%",
                maxWidth: "600px",
                borderRadius: "24px",
                padding: "24px"
              }
            }
          }}
        >
          <DialogTitle className={classes.dialogTitle}>
            <Typography></Typography>
            <IconButton
              onClick={handleClose}
              sx={{ color: "black", fontWeight: "bold" }}
            >
              <XIcon size={14} />
            </IconButton>
          </DialogTitle>
          <form
            onSubmit={() => {
              setAlreadyExistDialog(false);
              setIsUpdate(true);
              setOpen(true);
            }}
          >
            <Box sx={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <Box
                sx={{
                  border: "1px solid #E77A50",
                  background: "#E77A501A",
                  padding: "16px",
                  borderRadius: "12px",
                  textAlign: "center",
                  fontSize: "16px"
                }}
              >
                <Typography
                  component="span"
                  sx={{ color: "#F57242", fontWeight: 600 }}
                >
                  Pickup details :
                </Typography>{" "}
                <Typography component="span" sx={{ fontWeight: 600 }}>
                  Pickup date
                </Typography>{" "}
                <Typography component="span">
                  ({moment(pickup?.slot?.date).format("DD-MM-YYYY")}),{" "}
                </Typography>
                <br />
                <Typography component="span" sx={{ fontWeight: 600 }}>
                  Pickup Time
                </Typography>{" "}
                <Typography component="span">
                  ({pickup?.slot?.startTime} - {pickup?.slot?.endTime})
                </Typography>
                {/* <Typography sx={{textAlign: 'center', fontSize: '16px'} }>Pickup Detail: Pickup Date ({moment(pickup?.createdOn).format("DD-MM-YYYY")}), Pickup Time ({moment(pickup?.createdOn).format("hh:mm A")})</Typography> */}
              </Box>
              <Typography
                sx={{
                  textAlign: "center",
                  fontWeight: "700",
                  lineHeight: "1.5",
                  fontSize: "24px"
                }}
              >
                You already have existing pickup, Choose to continue scheduling
                your pickup ?
              </Typography>

              <Stack
                sx={{ marginTop: "0.5rem" }}
                direction={"row"}
                spacing={1}
                justifyContent={"space-between"}
              >
                <ButtonMui
                  sx={{
                    color: "#B0B0B0",
                    border: "1px solid #B0B0B0",
                    background: "transparent",
                    [theme.breakpoints.down("sm")]: {
                      fontSize: "0.75rem"
                    }
                  }}
                  buttonType="secondary"
                  onClick={handleClose}
                >
                  Cancel
                </ButtonMui>
                <ButtonMui
                  sx={{
                    color: "#fff",
                    [theme.breakpoints.down("sm")]: {
                      fontSize: "0.75rem"
                    }
                  }}
                  type="submit"
                  buttonType="primary"
                >
                  {createPickupResult?.loading ? (
                    <CircularProgress size={16} sx={{ color: "#FFF" }} />
                  ) : (
                    <>Reschedule</>
                  )}
                </ButtonMui>
              </Stack>
            </Box>
          </form>
        </Dialog>
      </>
    );
  };

  const WarningDialog = ({ openDialog }) => (
    <Dialog
      disableEnforceFocus
      disableAutoFocus
      open={openDialog.open}
      onClose={openDialog.close}
      sx={{
        "& .MuiDialog-container": {
          "& .MuiPaper-root": {
            width: "100%",
            maxWidth: "500px",
            borderRadius: "24px",
            padding: "24px"
          }
        }
      }}
    >
      <Typography sx={{ marginBottom: "1rem" }}>
        {openDialog.message}
      </Typography>
      <ButtonMui
        sx={{
          color: "#FFFFFF",
          border: "1px solid #B0B0B0",
          [theme.breakpoints.down("sm")]: {
            fontSize: "0.75rem"
          }
        }}
        buttonType="primary"
        onClick={openDialog.close}
      >
        Ok
      </ButtonMui>
    </Dialog>
  );

  const handlePrevMonth = () => {
    const prevMonth = currentMonth.clone().subtract(1, "month");
    if (prevMonth.isSameOrAfter(moment().startOf("month"), "month")) {
      setCurrentMonth(prevMonth);
    }
  };

  const handleNextMonth = () => {
    const today = moment().startOf("day");
    const maxDate = today.clone().add(30, "days");
    const nextMonth = currentMonth.clone().add(1, "month");
    // Only allow next month if its start is within 30 days from today
    if (nextMonth.startOf("month").isSameOrBefore(maxDate, "day")) {
      setCurrentMonth(nextMonth);
    }
  };

  const queryVariables = {
    filter: {
      search: "",
      store: [store?.id]
    },
    first: 10,
    sortBy: {
      direction: "ASC"
    }
  };

  moment.tz.setDefault("Asia/Kolkata");

  const { errors, validate } = useFormValidate(formData, [
    {
      key: "customer",
      title: "Customer"
    },
    {
      key: "date",
      title: "Date"
    },
    {
      key: "time",
      title: "Time"
    }
  ]);

  const customerQuery = userCustomerList({
    displayLoader: true,
    variables: { ...queryVariables }
  });

  const {
    data: customerList,
    loading: customerLoading,
    loadMore
  } = customerQuery;

  const slotsQuery = useDeliveryScheduleSlots({
    displayLoader: true,
    variables: {
      first: 10,
      storeId
    },
    onCompleted: result => {
      const errors = result?.deliverySchedulesByPolygon?.errors;
      if (errors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "pickup frequncy error",
            id: "pickup_freq_error"
          })
        });
      }
    },
    onError: error => {
      console.error("pickup slots error", error);
    }
  });
  const { data: slots, loading: slotsLoading } = slotsQuery;

  // Q2xpZW50OjIz might be useful later

  const [createFrequency, createFrequencyResult] = useCreateFrequencyForPickup({
    onCompleted: result => {
      const errors =
        result?.createFrequencyForPickup?.errors ||
        result?.createFrequencyForPickup?.pickUpErrors;
      if (errors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "pickup frequncy error",
            id: "pickup_freq_error"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Pickup Frequency Created",
            description: "pickup frequency created",
            id: "pickup_freq_success"
          })
        });
      }
      // setFormData({
      //   customer: {},
      //   date: null,
      //   instruction: "",
      //   time: null,
      //   isExpress: false,
      //   client: undefined
      // })
    },
    onError: error => {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: error.message || "An unexpected error occurred",
          description: "pickup frequency error",
          id: "pickup_freq_error"
        })
      });
    }
  });
  const [updateFrequency, updateFrequencyResult] = useUpdatePickupFrequency({
    onCompleted: result => {
      const errors = result?.pickupFrquency?.errors;
      if (errors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "pickup frequncy error",
            id: "pickup_error"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Pickup Frequency Updated",
            description: "pickup frequency updated",
            id: "pickup_success"
          })
        });
      }
      // setFormData({
      //   customer: {},
      //   date: null,
      //   instruction: "",
      //   time: null,
      //   isExpress: false,
      //   client: undefined
      // })
    },
    onError: error => {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: error.message || "An unexpected error occurred",
          description: "pickup frequency error",
          id: "pickup_error"
        })
      });
    }
  });

  const [createPickup, createPickupResult] = useCreatePickup({
    onCompleted: result => {
      const errors = result?.pickUpCreate?.errors;
      if (errors?.length > 0) {
        if (
          errors[0]?.message ==
          "Customer already has an active Pick Up Scheduled."
        ) {
          close();
          setAlreadyExistDialog(true);
        } else {
          notify({
            status: "error",
            text: intl.formatMessage({
              defaultMessage: errors[0].message,
              description: "pickup error",
              id: "pickup_error"
            })
          });
        }
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Pickup  Created",
            description: "pickup created",
            id: "pickup_success"
          })
        });
        setFormData({
          customer: {},
          date: null,
          instruction: "",
          time: null,
          isExpress: false,
          client: undefined
        });
        setSelectedCustomer([]);
        pickupMetricsRefetch();
        tableRefetch();
        close();
      }
    },
    onError: error => {
      console.error("Crate Pickup Error", error);
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: error.message || "An unexpected error occurred",
          description: "pickup error",
          id: "pickup_error"
        })
      });
    }
  });

  const [updatePickup, updatePickupResult] = usePickUpUpdate({
    onCompleted: result => {
      const errors = result?.pickUpCreate?.errors;
      if (errors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "pickup error",
            id: "pickup_error"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Pickup Rescheduled",
            description: "pickup updated",
            id: "pickup_success"
          })
        });
        setFormData({
          customer: {},
          date: null,
          instruction: "",
          time: null,
          isExpress: false,
          client: undefined
        });
        setSelectedCustomer([]);
        pickupMetricsRefetch();
        tableRefetch();
        close();
      }
    },
    onError: error => {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: error.message || "An unexpected error occurred",
          description: "pickup error",
          id: "pickup_error"
        })
      });
    }
  });

  const customers = useMemo(() => {
    const list =
      customerList?.customers?.edges?.map(item => ({
        key: `${item?.node?.firstName || "Anonymous"} ${item?.node?.lastName}`,
        value: item?.node?.id
      })) || [];
    return list;
  }, [customerList]);

  const handleTimeChange = event => {
    const time = event.target.value;
    setFormData({
      ...formData,
      time
    });
  };

  const handleSearch = useCallback(
    debounce((value: string) => {
      loadMore(
        (prevResult, newResult) => ({
          ...newResult
        }),
        {
          ...queryVariables,
          filter: {
            search: value,
            client: store?.id ? store?.clientCode : null
          }
        }
      );
    }, 500),
    [queryVariables, store?.id, store?.clientCode]
  );

  const availableDates = useMemo(
    () =>
      slots?.deliverySchedulesByPolygon?.map(
        schedule => schedule.deliveryDate
      ) || [],
    [slots]
  );

  const availableSlots = useMemo(() => {
    if (slotsLoading) {
      return ["Loading..."];
    }
    if (!formData.date) {
      return [];
    }
    const selectedDate = moment(formData.date).format("YYYY-MM-DD");
    const selectedDaySlots = slots?.deliverySchedulesByPolygon?.find(
      schedule => schedule.deliveryDate === selectedDate
    )?.slots;

    return selectedDaySlots
      ? selectedDaySlots.map(slot => `${slot.startTime}-${slot.endTime}`)
      : [];
  }, [formData.date, slotsLoading]);

  const isDateDisabled = date => {
    const formattedDate = moment(date).format("YYYY-MM-DD");
    return !availableDates.includes(formattedDate);
  };

  const getWeekdayNames = (indices: number[]): string[] => {
    const WEEKDAY_NAMES = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ];
    return indices.map(index => WEEKDAY_NAMES[index]);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();

    if (mode === MODES.TWICE_IN_A_WEEK && selectedDays.length != 2) {
      setOpenDialog(prev => ({
        ...prev,
        message: "Select two days",
        open: true
      }));
    }

    if (
      (mode === MODES.ONCE_IN_A_WEEK && selectedDays.length != 1) ||
      (mode === MODES.ALTERNATE_DAYS && selectedDays.length != 3)
    ) {
      setOpenDialog(prev => ({ ...prev, message: "Select Day", open: true }));
    }

    if (
      (mode === null ||
        (mode === MODES.TWICE_IN_A_WEEK && selectedDays.length == 2) ||
        (mode === MODES.ONCE_IN_A_WEEK && selectedDays.length == 1) ||
        (mode === MODES.ALTERNATE_DAYS && selectedDays.length == 3)) &&
      Object.keys(validationErrors).length === 0
    ) {
      // Proceed with form submission if no errors
      if (!isUpdate) {
        createPickup({
          variables: {
            date: formData?.date
              ? moment(formData.date).format("YYYY-MM-DD")
              : null,
            startTime: formData?.time?.split("-")[0],
            endTime: formData?.time?.split("-")[1],
            source: !isAdmin
              ? PickUpSourceInputEnum.STORE_MANAGER
              : PickUpSourceInputEnum.SUPER_ADMIN,
            customer: (formData.customer as {
              value: string;
            }).value,
            ...(formData?.instruction
              ? {
                  additionalNotesInput: [
                    {
                      note: formData?.instruction
                    }
                  ]
                }
              : {}),
            isExpress: formData?.isExpress,
            client: storeId
          }
        });
      } else {
        updatePickup({
          variables: {
            id: pickupDetails?.pickUp?.id,
            input: {
              status: "RESCHEDULED",
              slot: {
                date: formData?.date
                  ? moment(formData.date).format("YYYY-MM-DD")
                  : null,
                startTime: formData?.time?.split("-")[0],
                endTime: formData?.time?.split("-")[1]
              },

              // customer: (formData.customer as {
              //   id: string;
              // }).id,
              ...(formData?.instruction
                ? {
                    additionalNotesInput: [
                      {
                        note: formData?.instruction
                      }
                    ]
                  }
                : {}),
              isExpress: formData?.isExpress,
              client: storeId
            }
          }
        });
      }

      if (frequencyData?.pickUpFrequency == null && selectedDays.length > 0) {
        createFrequency({
          variables: {
            input: {
              frequencyType: mode,
              daysOfWeek: getWeekdayNames(selectedDays),
              startDate: moment()
                .startOf("day")
                .format("YYYY-MM-DD"),
              endDate: moment()
                .startOf("day")
                .add(30, "days")
                .format("YYYY-MM-DD"),
              customer: (formData.customer as {
                id: string;
              }).id,
              isExpress: formData?.isExpress,
              status: "ACTIVE",
              slot: {
                date: formData?.date
                  ? moment(formData.date).format("YYYY-MM-DD")
                  : null,
                startTime: formData?.time?.split("-")[0],
                endTime: formData?.time?.split("-")[1]
              }
            }
          }
        });
      } else if (
        frequencyData?.pickUpFrequency != null &&
        !(
          frequencyData?.pickUpFrequency?.frequencyType === mode &&
          JSON.stringify(frequencyData?.pickUpFrequency?.daysOfWeek?.sort()) ===
            JSON.stringify(selectedDays.sort())
        ) &&
        selectedDays.length > 0
      ) {
        updateFrequency({
          variables: {
            id: frequencyData?.pickUpFrequency?.id,
            input: {
              frequencyType: mode,
              daysOfWeek: getWeekdayNames(selectedDays),
              startDate: moment()
                .startOf("day")
                .format("YYYY-MM-DD"),
              endDate: moment()
                .startOf("day")
                .add(30, "days")
                .format("YYYY-MM-DD"),
              customer: (formData.customer as {
                id: string;
              }).id,
              isExpress: formData?.isExpress,
              status: "ACTIVE",
              slot: {
                date: formData?.date
                  ? moment(formData.date).format("YYYY-MM-DD")
                  : null,
                startTime: formData?.time?.split("-")[0],
                endTime: formData?.time?.split("-")[1]
              }
            }
          }
        });
      }
    }
  };

  const handleSearchChange = (inputValue: string) => {
    handleSearch(inputValue);
  };

  // const handleOnSearchClose = () => {
  //   loadMore((prevResult, newResult) => ({ ...newResult }), {
  //     // Using loadMore because refetch calls twice
  //     ...queryVariables,
  //     filter: { search: "" }
  //   });
  // };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      close();
    }
  };

  const handleCustomerChange = (
    event: React.ChangeEvent<{ value: unknown }>
  ) => {
    const selectedValues = event.target.value as string[];
    const allOptions = event.options || [];
    const selectedOptions = allOptions?.filter(opt =>
      selectedValues.includes(opt.value)
    );
    setSelectedCustomer(selectedOptions);
    setFormData(prev => ({
      ...prev,
      customer: selectedOptions.map(customer => ({
        ...customer,
        id: customer.value
      }))[0]
    }));
    setMode(null);
    setSelectedDays([]);
  };
  return (
    <>
      {alreadyExistDialog && (
        <AlreadyExistingPickup pickup={pickupDetails?.pickUp} />
      )}
      {openDialog.open && <WarningDialog openDialog={openDialog} />}

      <Dialog
        open={open}
        onClose={() => {
          setFormData({
            customer: {},
            date: null,
            instruction: "",
            time: null,
            isExpress: false,
            client: undefined
          });
          setSelectedCustomer([]);
          setSelectedDays([]);
          setMode(null);
          close();
        }}
        fullWidth
        maxWidth="sm"
        sx={{
          "& .MuiDialog-container": {
            "& .MuiPaper-root": {
              width: "100%",
              maxWidth: "800px",
              borderRadius: "24px",
              padding: "24px"
            }
          }
        }}
      >
        <DialogTitle
          className={classes.dialogTiitle}
          sx={{
            padding: "16px 0px",
            fontWeight: "600"
          }}
        >
          {isUpdate ? "Update Pickup" : "Create Pickup"}
          <IconButton
            onClick={() => {
              setFormData({
                customer: {},
                date: null,
                instruction: "",
                time: null,
                isExpress: false,
                client: undefined
              });
              setSelectedCustomer([]);
              setSelectedDays([]);
              setMode(null);
              close();
            }}
            sx={{ color: "black", fontWeight: "bold", float: "right" }}
          >
            <X size={14} />
          </IconButton>
        </DialogTitle>

        <Box onKeyDown={handleKeyDown}>
          <form
            className={classes.form}
            ref={formRef}
            onSubmit={handleSubmit}
            style={{
              background: "#fff",
              minWidth: "29.37rem"
            }}
          >
            <Grid
              container
              spacing={2}
              className={classes.grid}
              sx={{ marginBottom: "1rem" }}
            >
              <Grid
                item
                xs={12}
                xl={6}
                md={6}
                sx={{
                  position: "relative",
                  paddingTop: "0px !important",
                  paddingLeft: "0px !important",
                  maxWidth: { md: "49% !important", xs: "100%" },
                  minHeight: "98.4px"
                }}
                className={classes.inputBox}
              >
                <Typography
                  sx={{
                    fontSize: "0.875rem",
                    fontWeight: 500,
                    fontFamily: `${globalFonts.poppins} !important`
                  }}
                  variant="body1"
                  className={classes.label}
                >
                  Select Customer
                </Typography>
                <CustomSelectNew
                  options={customers}
                  inputLabel=""
                  value={selectedCustomer.map(customer => ({
                    key: customer.key,
                    value: customer.value
                  }))}
                  queryObject={customerQuery}
                  searchable
                  // onSearchChange={handleSearchChange}
                  infiniteScroll
                  isRadio
                  handleChange={handleCustomerChange}
                />
                {errors.customer && (
                  <Typography color="error">{errors.customer}</Typography>
                )}
              </Grid>
              <Grid
                item
                xs={12}
                xl={6}
                md={6}
                sx={{
                  position: "relative",
                  paddingTop: "0px !important",
                  paddingLeft: "0px !important",
                  maxWidth: { md: "49% !important", xs: "100%" },
                  minHeight: "98.4px"
                }}
                className={classes.inputBox}
              >
                <Typography
                  sx={{
                    fontSize: "0.875rem",
                    fontWeight: 500,
                    fontFamily: `${globalFonts.poppins} !important`
                  }}
                  variant="body1"
                  className={classes.label}
                >
                  Select Pickup Date
                </Typography>
                <CustomDatePicker
                  value={formData?.date}
                  onChange={newValue => {
                    errors.date = "";
                    setFormData({
                      ...formData,
                      date: newValue
                    });
                    setDatePickerOpen(false);
                  }}
                  inputFormat="DD-MM-YYYY"
                  // minDate={moment().startOf("day")}
                  shouldDisableDate={isDateDisabled}
                  onOpen={() => setDatePickerOpen(true)}
                  onClose={() => setDatePickerOpen(false)}
                  // sx={{ border: "1.6px solid rgba(209, 209, 209, 1)" }}
                />
                {errors.date && (
                  <Typography color="error">{errors.date}</Typography>
                )}
              </Grid>
            </Grid>
            {/* <Box className={classes.inputBox}>
          <Typography
            sx={{ fontSize: "0.875rem", fontWeight: 500 }}
            variant="body1"
          >
            Select Pickup Time
          </Typography>
          <CustomTimePicker
            onChange={newValue => {
              errors.time = "";
              handleTimeChange(newValue);
            }}
            minDateTime={moment()}
            minTime={moment()}
            value={formData?.time}
          />
          {errors.time && <Typography color="error">{errors.time}</Typography>}
        </Box> */}
            <Box className={classes.inputBox}>
              <Typography
                sx={{
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  fontFamily: `${globalFonts.poppins} !important`
                }}
                variant="body1"
                className={classes.label}
              >
                Select Pickup Time
              </Typography>
              <CustomSelectNew
                // type="text"
                fullWidth
                options={availableSlots}
                value={formData.time || ""}
                isRadio
                queryObject={slotsQuery}
                infiniteScroll
                sx={{
                  ".MuiSelect-select": {
                    padding: "10px 12px !important",
                    border: "1.6px solid rgba(209, 209, 209, 1)",
                    borderRadius: "12px"
                  }
                }}
                handleChange={event => {
                  errors.time = "";
                  handleTimeChange(event);
                }}
              />
              {errors.time && (
                <Typography color="error">{errors.time}</Typography>
              )}
            </Box>
            <Box className={classes.inputBox}>
              <Typography
                sx={{
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  fontFamily: `${globalFonts.poppins} !important`
                }}
                variant="body1"
                className={classes.label}
              >
                Special Instruction
              </Typography>
              <textarea
                rows={3}
                onChange={event => {
                  const value = event.target.value;
                  if (value.trim() !== "" || value === "") {
                    errors.instruction = "";
                    setFormData(prev => ({
                      ...prev,
                      instruction: value
                    }));
                  }
                }}
                value={formData?.instruction || ""}
                className={classes.inputDescription}
                placeholder=""
              />
              {errors.instruction && (
                <Typography color="error">{errors.instruction}</Typography>
              )}
            </Box>

            <Grid
              spacing={2}
              columnSpacing={2}
              container
              className={classes.grid}
            >
              <Grid
                item
                xs={12}
                xl={6}
                md={6}
                className={classes.gridItem}
                sx={{
                  paddingTop: "0px !important",
                  paddingLeft: "0px !important"
                }}
              >
                <Box
                  display={"flex"}
                  justifyContent="space-between"
                  alignItems="center"
                  sx={{
                    mb: 2,
                    padding: "12px",
                    background: "#F7F7F7",
                    borderRadius: "12px",
                    marginBottom: "0px"
                  }}
                >
                  <Box>
                    <Typography
                      fontWeight={600}
                      sx={{ fontFamily: `${globalFonts.poppins} !important` }}
                    >
                      Add Express Service
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        color: "#969696",
                        fontFamily: `${globalFonts.poppins} !important`
                      }}
                    >
                      Get your order within 24 hours for an extra 50% charge
                    </Typography>
                  </Box>
                  <FormControlLabel
                    control={
                      <Switch
                        onChange={(
                          event: React.ChangeEvent<HTMLInputElement>
                        ) => {
                          const checked = event.target.checked;
                          setFormData({
                            ...formData,
                            isExpress: checked
                          });
                        }}
                        className={classes.switch}
                        sx={{
                          "&.Mui-checked": {
                            color: "rgba(168, 200, 32, 1)"
                          }
                        }}
                      />
                    }
                    label=""
                    sx={{ marginLeft: "0px" }}
                  />
                </Box>
              </Grid>
              <Grid
                item
                xs={12}
                xl={6}
                md={6}
                className={classes.gridItem}
                sx={{
                  paddingTop: "0px !important",
                  paddingLeft: "0px !important"
                }}
              >
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  sx={{
                    backgroundColor: "rgba(231, 122, 80, 0.1)",
                    padding: "1rem",
                    borderRadius: "0.5rem",
                    cursor: "pointer"
                  }}
                  onClick={() => setShowFrequencyBox(prev => !prev)}
                >
                  <Box display="flex" alignItems="center" gap="1rem">
                    <CalendarBlank size={32} color={"#E77A50"} />
                    <Typography
                      fontWeight={600}
                      gutterBottom
                      color={"#E77A50"}
                      sx={{ fontFamily: `${globalFonts.poppins} !important` }}
                    >
                      Set Frequency
                    </Typography>
                  </Box>
                  <CaretRight size={32} color={"#E77A50"} />
                </Box>
              </Grid>
            </Grid>

            <Collapse in={showFrequencyBox} sx={{ marginTop: "16px" }}>
              <Box>
                <FormControl
                  component="fieldset"
                  className={classes.formControl}
                >
                  <RadioGroup
                    className={classes.radioGroup}
                    value={mode}
                    onChange={e => {
                      const value = e.target.value as MODES;
                      setMode(value);
                      setSelectedDays([]);
                    }}
                  >
                    <FormControlLabel
                      value={MODES.ONCE_IN_A_WEEK}
                      control={<Radio className={classes.radio} />}
                      className={classes.radioLabel}
                      label="Once in a Week"
                    />
                    <FormControlLabel
                      value={MODES.ALTERNATE_DAYS}
                      control={<Radio className={classes.radio} />}
                      className={classes.radioLabel}
                      label="Alternate Days"
                    />
                    <FormControlLabel
                      value={MODES.TWICE_IN_A_WEEK}
                      control={<Radio className={classes.radio} />}
                      className={classes.radioLabel}
                      label="Twice in a Week"
                    />
                  </RadioGroup>
                </FormControl>

                <Box className={classes.dayButtons}>
                  {WEEK_DAYS.map((day, idx) => (
                    <Button
                      key={day}
                      variant={
                        selectedDays.includes(idx) ? "contained" : "outlined"
                      }
                      onClick={() => toggleDay(idx)}
                      className={classes.weekButton}
                    >
                      {day}
                    </Button>
                  ))}
                </Box>

                <Box
                  className={classes.monthnav}
                  display="flex"
                  alignItems="center"
                  justifyContent="space-between"
                  mt={2}
                >
                  <IconButton
                    disabled={currentMonth.isSame(moment(), "month")}
                    onClick={handlePrevMonth}
                  >
                    <CaretLeft size={19} color={"#000000"} />
                  </IconButton>
                  <Typography
                    variant="h6"
                    sx={{
                      borderBottom: "0.8px solid #BDBDBD",
                      width: "40%",
                      paddingBottom: "8px",
                      textAlign: "center",
                      fontFamily: `${globalFonts.poppins} !important`,
                      color: "#828282",
                      fontSize: "1rem"
                    }}
                  >
                    {currentMonth.format("MMMM YYYY")}
                  </Typography>
                  <IconButton onClick={handleNextMonth}>
                    <CaretRight size={19} color={"#000000"} />
                  </IconButton>
                </Box>

                <Box className={classes.calendarWrapper}>
                  <Box className={classes.calendarWeekdays}>
                    {WEEK_DAYS.map(day => (
                      <Box
                        key={day}
                        className={`${classes.calendarCell} ${classes.header}`}
                        sx={{ fontFamily: `${globalFonts.poppins} !important` }}
                      >
                        {day}
                      </Box>
                    ))}
                  </Box>
                  {renderCalendar()}
                </Box>
              </Box>
            </Collapse>

            <Stack
              sx={{ marginTop: "2rem" }}
              direction={"row"}
              spacing={1}
              justifyContent={"space-between"}
            >
              <ButtonMui
                sx={{
                  color: "#B0B0B0",
                  border: "1px solid #B0B0B0",
                  background: "transparent",
                  [theme.breakpoints.down("sm")]: {
                    fontSize: "0.75rem"
                  },
                  fontFamily: `${globalFonts.poppins} !important`
                }}
                buttonType="secondary"
                disabled={createPickupResult?.loading}
                onClick={() => {
                  setFormData({
                    customer: {},
                    date: null,
                    instruction: "",
                    time: null,
                    isExpress: false,
                    client: undefined
                  });
                  setSelectedCustomer([]);
                  setSelectedDays([]);
                  setMode(null);
                  close();
                }}
              >
                Cancel
              </ButtonMui>
              {isUpdate ? (
                <ButtonMui
                  sx={{
                    color: "#fff",
                    [theme.breakpoints.down("sm")]: {
                      fontSize: "0.75rem"
                    },
                    fontFamily: `${globalFonts.poppins} !important`,
                    minWidth: "188px"
                  }}
                  type="submit"
                  buttonType="primary"
                  disabled={updatePickupResult?.loading}
                >
                  {updatePickupResult?.loading ? (
                    <CircularProgress size={16} sx={{ color: "#FFF" }} />
                  ) : (
                    <>Reschedule Pickup</>
                  )}
                </ButtonMui>
              ) : (
                <ButtonMui
                  sx={{
                    color: "#fff",
                    [theme.breakpoints.down("sm")]: {
                      fontSize: "0.75rem"
                    },
                    fontFamily: `${globalFonts.poppins} !important`,
                    minWidth: "145px"
                  }}
                  type="submit"
                  buttonType="primary"
                  disabled={createPickupResult?.loading}
                >
                  {createPickupResult?.loading ? (
                    <CircularProgress size={16} sx={{ color: "#FFF" }} />
                  ) : (
                    <>Create Pickup</>
                  )}
                </ButtonMui>
              )}
            </Stack>
          </form>
        </Box>
      </Dialog>
    </>
  );
};

export default CreatePickupForm;
